#!/usr/bin/env python3
"""ClinicalTrials.gov + openFDA → 바이오 관찰 스냅샷 (키 없음 · 런타임 호출 없음).

철학 8축 확인은 자동으로 올리지 않는다.
시험 단계·승인 제품 사실만 뽑아 src/clinical_auto.js 에 넣는다.
바이오 관찰 덱 배지/한 줄용. 점수·랭킹 미반영.

Usage:
  python3 scripts/fetch_clinical_snapshot.py
  python3 scripts/fetch_clinical_snapshot.py --cached
"""
from __future__ import annotations

import argparse
import json
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(__file__).resolve().parent / "cache" / "clinical_snapshot.json"
OUT_JS = ROOT / "src" / "clinical_auto.js"
UA = {
    "User-Agent": "thiel-network-dashboard research (local; contact: local@localhost)",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

# id → ClinicalTrials sponsor query · openFDA sponsor search (optional)
TARGETS = {
    "naut": {
        "tk": "NAUT",
        "spons": "Nautilus Biotechnology",
        "fda": None,
    },
    "hims": {
        "tk": "HIMS",
        "spons": "Hims",
        "fda": None,
    },
    "rxrx": {
        "tk": "RXRX",
        "spons": "Recursion Pharmaceuticals",
        "fda": None,
    },
    "tem": {
        "tk": "TEM",
        "spons": "Tempus",
        "fda": None,
    },
    "ibrx": {
        "tk": "IBRX",
        "spons": "ImmunityBio",
        "fda": None,
        "fda_brand": "ANKTIVA",
    },
    "abcl": {
        "tk": "ABCL",
        "spons": "AbCellera",
        "fda": None,
    },
    "inkt": {
        "tk": "INKT",
        "spons": "MiNK Therapeutics",
        "fda": None,
    },
    "bfly": {
        "tk": "BFLY",
        "spons": "Butterfly Network",
        "fda": None,
    },
}

ACTIVE = {
    "RECRUITING",
    "ACTIVE_NOT_RECRUITING",
    "ENROLLING_BY_INVITATION",
    "NOT_YET_RECRUITING",
}


def get(url: str, timeout: int = 40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def ct_studies(spons: str, page_size: int = 40):
    q = urllib.parse.urlencode(
        {
            "query.spons": spons,
            "pageSize": str(page_size),
            "fields": "NCTId,BriefTitle,OverallStatus,Phase,LeadSponsorName,PrimaryCompletionDate",
        }
    )
    url = f"https://clinicaltrials.gov/api/v2/studies?{q}"
    j = get(url)
    rows = []
    for s in j.get("studies") or []:
        p = s.get("protocolSection") or {}
        idm = p.get("identificationModule") or {}
        sm = p.get("statusModule") or {}
        dm = p.get("designModule") or {}
        phases = dm.get("phases") or []
        rows.append(
            {
                "nct": idm.get("nctId"),
                "title": (idm.get("briefTitle") or "")[:120],
                "status": sm.get("overallStatus"),
                "phases": phases,
                "sponsor": ((p.get("sponsorCollaboratorsModule") or {}).get("leadSponsor") or {}).get(
                    "name"
                ),
            }
        )
    return {
        "total": j.get("totalCount") if j.get("totalCount") is not None else len(rows),
        "rows": rows,
        "src": f"https://clinicaltrials.gov/search?spons={urllib.parse.quote(spons)}",
    }


def fda_approvals(sponsor: str | None = None, brand: str | None = None, limit: int = 8):
    # openFDA drugsfda — 승인/신청 목록. 키 없음, 분당 제한 있음.
    if brand:
        q = urllib.parse.quote(f'openfda.brand_name:"{brand}"')
    elif sponsor:
        q = urllib.parse.quote(f'sponsor_name:"{sponsor}"')
    else:
        return {"products": [], "src": None, "note": "no query"}
    url = f"https://api.fda.gov/drug/drugsfda.json?search={q}&limit={limit}"
    try:
        j = get(url)
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return {"products": [], "src": url, "note": "0 hits"}
        raise
    products = []
    for res in j.get("results") or []:
        apps = res.get("application_number") or "?"
        # also pull openfda brand if products empty
        of = res.get("openfda") or {}
        for bn in of.get("brand_name") or []:
            products.append(
                {
                    "brand": bn,
                    "active": (of.get("substance_name") or [None])[0],
                    "marketing": None,
                    "app": apps if isinstance(apps, str) else (apps[0] if apps else None),
                }
            )
        for p in res.get("products") or []:
            b = p.get("brand_name") or p.get("brand_name_base")
            if not b:
                continue
            products.append(
                {
                    "brand": b,
                    "active": (p.get("active_ingredients") or [{}])[0].get("name"),
                    "marketing": p.get("marketing_status"),
                    "app": apps if isinstance(apps, str) else (apps[0] if apps else None),
                }
            )
    # unique by brand
    seen = set()
    uniq = []
    for p in products:
        k = (p.get("brand") or "").upper()
        if not k or k in seen:
            continue
        seen.add(k)
        uniq.append(p)
    return {"products": uniq[:6], "src": url}


def phase_rank(phases):
    order = {"PHASE3": 3, "PHASE2": 2, "PHASE1": 1, "EARLY_PHASE1": 0, "NA": -1}
    best = -2
    for ph in phases or []:
        best = max(best, order.get(str(ph).upper(), -1))
    return best


def label_from(ct: dict, fda: dict | None) -> str:
    rows = ct.get("rows") or []
    active = [r for r in rows if (r.get("status") or "") in ACTIVE]
    # phase histogram on active+completed sample
    ph_counts = {}
    for r in rows:
        for ph in r.get("phases") or ["NA"]:
            ph_counts[ph] = ph_counts.get(ph, 0) + 1
    bits = []
    total = ct.get("total")
    if total is not None:
        bits.append(f"CT.gov {total}건")
    if active:
        bits.append(f"진행 {len(active)}")
    # highest phase present
    best_ph = None
    best_r = -2
    for ph, n in ph_counts.items():
        r = phase_rank([ph])
        if r > best_r:
            best_r = r
            best_ph = ph
    if best_ph and best_ph != "NA":
        bits.append(best_ph.replace("PHASE", "P"))
    if fda and fda.get("products"):
        brands = ", ".join(p["brand"] for p in fda["products"][:2])
        bits.append(f"FDA {brands}")
    return " · ".join(bits) if bits else "CT.gov 희소"


def derive_entry(cid: str, meta: dict, raw: dict) -> dict:
    ct = raw.get("ct") or {}
    fda = raw.get("fda")
    rows = ct.get("rows") or []
    active = [r for r in rows if (r.get("status") or "") in ACTIVE]
    top = sorted(
        rows,
        key=lambda r: (phase_rank(r.get("phases")), (r.get("status") or "") in ACTIVE),
        reverse=True,
    )[:5]
    entry = {
        "ticker": meta["tk"],
        "label": label_from(ct, fda),
        "n_total": ct.get("total"),
        "n_active": len(active),
        "top": [
            {
                "nct": t.get("nct"),
                "status": t.get("status"),
                "phases": t.get("phases"),
                "title": t.get("title"),
            }
            for t in top
            if t.get("nct")
        ],
        "src": ct.get("src"),
    }
    if fda and fda.get("products"):
        entry["fda"] = {
            "products": [p["brand"] for p in fda["products"]],
            "src": fda.get("src"),
        }
    return entry


def fetch_all() -> dict:
    snap = {
        "as_of": time.strftime("%Y-%m-%d"),
        "note": "ClinicalTrials.gov + openFDA offline. 관찰만. 철학 확인 자동 금지.",
        "cos": {},
    }
    for i, (cid, meta) in enumerate(TARGETS.items()):
        entry = {"id": cid, "ticker": meta["tk"], "ok": True, "error": None}
        try:
            ct = ct_studies(meta["spons"])
            entry["ct"] = ct
            if meta.get("fda") or meta.get("fda_brand"):
                time.sleep(0.35)
                entry["fda"] = fda_approvals(
                    sponsor=meta.get("fda"), brand=meta.get("fda_brand")
                )
            else:
                entry["fda"] = None
        except Exception as e:  # noqa: BLE001
            entry["ok"] = False
            entry["error"] = str(e)
        snap["cos"][cid] = entry
        print(
            f"  [{i+1}/{len(TARGETS)}] {cid} {meta['tk']}",
            "OK" if entry["ok"] else f"FAIL {str(entry['error'])[:60]}",
            f"n={entry.get('ct', {}).get('total')}" if entry.get("ok") else "",
        )
        time.sleep(0.45)
    return snap


def build_auto(snap: dict) -> dict:
    by_id = {}
    for cid, raw in (snap.get("cos") or {}).items():
        if not raw.get("ok"):
            continue
        meta = TARGETS.get(cid) or {"tk": raw.get("ticker")}
        e = derive_entry(cid, meta, raw)
        if e.get("n_total") or (e.get("fda") or {}).get("products"):
            by_id[cid] = e
    return {
        "as_of": snap.get("as_of"),
        "note": "ClinicalTrials.gov + openFDA offline. 관찰만. 철학 확인 자동 금지 · 점수 미반영.",
        "byId": by_id,
    }


def write_js(auto: dict):
    body = json.dumps(auto, ensure_ascii=False, separators=(",", ":"))
    OUT_JS.write_text(
        "/* ClinicalTrials/openFDA → 바이오 관찰. scripts/fetch_clinical_snapshot.py 생성. 수동 편집 말 것. */\n"
        f"const CLINICAL_AUTO={body};\n"
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cached", action="store_true")
    args = ap.parse_args()
    CACHE.parent.mkdir(parents=True, exist_ok=True)

    if args.cached:
        if not CACHE.exists():
            raise SystemExit(f"no cache at {CACHE}")
        snap = json.loads(CACHE.read_text())
    else:
        print(f"targets: {len(TARGETS)}")
        snap = fetch_all()
        CACHE.write_text(json.dumps(snap, ensure_ascii=False, indent=2))
        print(f"wrote {CACHE.relative_to(ROOT)}")

    auto = build_auto(snap)
    write_js(auto)
    print(f"wrote {OUT_JS.relative_to(ROOT)} · {len(auto['byId'])} cos")
    for cid, e in sorted(auto["byId"].items()):
        print(f"  {cid}: {e.get('label')}")


if __name__ == "__main__":
    main()
