#!/usr/bin/env python3
"""SEC EDGAR companyfacts → 오프라인 증명 보강 (키 없음 · 런타임 호출 없음).

철학 8축(비밀·독점·리더 확인 등)은 자동으로 올리지 않는다.
매출 YoY·유통주식 변화·순손실만 뽑아 src/sec_auto.js 에 넣는다.
app.js 증명 게이트가 수동 GROWTH/DIL 이 없을 때 이 값을 쓴다.

Usage:
  python3 scripts/fetch_sec_snapshot.py           # 네트워크 → cache + src/sec_auto.js
  python3 scripts/fetch_sec_snapshot.py --cached   # cache만으로 sec_auto.js 재생성
"""
from __future__ import annotations

import argparse
import json
import os
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(__file__).resolve().parent / "cache" / "sec_snapshot.json"
OUT_JS = ROOT / "src" / "sec_auto.js"
UA = {
    "User-Agent": "Mozilla/5.0 (compatible; thiel-dashboard/1.0; research@localhost)",
    "Accept": "application/json",
    "Accept-Encoding": "identity",
}

# milestones 에 없는 상장사 보강 (ticker → cik)
# bio 관찰 노드: 성장·재무 증명만 채움. 철학 8축 확인은 자동 금지.
EXTRA = {
    "veri": ("VERI", 1615165),
    "bbai": ("BBAI", 1834585),
    "pdyn": ("PDYN", 1831651),
    "rcat": ("RCAT", 1759783),
    "leu": ("LEU", 1065059),
    "hii": ("HII", 1501585),
    "naut": ("NAUT", 1808805),
    "hims": ("HIMS", 1773751),
    "rxrx": ("RXRX", 1601830),
    "tem": ("TEM", 1717115),
    "ibrx": ("IBRX", 1326110),
    "abcl": ("ABCL", 1703057),
    "inkt": ("INKT", 1840229),
    "bfly": ("BFLY", 1804176),
    "joby": ("JOBY", 1819848),
    "nokia": ("NOK", 924613),
    "micron": ("MU", 723125),
    "tsmc": ("TSM", 1046179),
    "coinbase": ("COIN", 1679788),
    "net": ("NET", 1477333),
    "cohr": ("COHR", 820318),
    "snps": ("SNPS", 883241),
    "lite": ("LITE", 1633978),
    "rxt": ("RXT", 1810019),
    "tmobile": ("TMUS", 1283699),
    "united": ("UAL", 100517),
    "oracle": ("ORCL", 1341439),
    "nebius": ("NBIS", 1513845),
    "asts": ("ASTS", 1780312),
    "apld": ("APLD", 1144879),
    "rklb": ("RKLB", 1819994),
    "amazon": ("AMZN", 1018724),
    "intel": ("INTC", 50863),
    "paypal": ("PYPL", 1633917),
    "coreweave": ("CRWV", 1769628),
    "satl": ("SATL", 1874315),
    # 재무 숫자(주식 수·순이익·부채) 보강 · 2026-10-06
    "lmt": ("LMT", 936468),
    "gd": ("GD", 40533),
    "rtx": ("RTX", 101829),
    "avgo": ("AVGO", 1730168),
    "vrt": ("VRT", 1674101),
    "gev": ("GEV", 1996810),
    "sndk": ("SNDK", 2023554),
    "asml": ("ASML", 937966),
    "ionq": ("IONQ", 1824920),
    "googl": ("GOOGL", 1652044),
    "msft": ("MSFT", 789019),
    "cdns": ("CDNS", 813672),
    "crwd": ("CRWD", 1535527),
    "klac": ("KLAC", 319201),
    "panw": ("PANW", 1327567),
    "arm": ("ARM", 1973237),
    "frog": ("FROG", 1805284),
    "camt": ("CAMT", 1109138),
    "nvmi": ("NVMI", 1109345),
    "pdfs": ("PDFS", 1120914),
    "rmbs": ("RMBS", 917273),
    "form": ("FORM", 1039399),
    "sitm": ("SITM", 1451809),
    "tsem": ("TSEM", 928844),
    "lscc": ("LSCC", 855658),
}



def get(url: str, timeout: int = 25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def load_targets():
    """id → (ticker, cik) from milestones.auto_sources + EXTRA."""
    out = {}
    ms = json.loads((ROOT / "src" / "milestones.json").read_text())
    for c in ms.get("companies") or []:
        cid = c.get("id")
        cik = (c.get("auto_sources") or {}).get("cik")
        tk = (c.get("ticker") or "").split(".")[0].strip()
        if not cid or not cik:
            continue
        # 비상장·비미국 티커 스킵 (숫자 KS 등)
        if not tk or not tk.replace("-", "").isalnum():
            continue
        if any(ch.isdigit() for ch in tk) and len(tk) > 5:
            continue
        try:
            out[cid] = (tk.upper(), int(str(cik).lstrip("0") or "0"))
        except ValueError:
            continue
    for cid, (tk, cik) in EXTRA.items():
        out.setdefault(cid, (tk, cik))
    return {k: v for k, v in out.items() if v[1] > 0}


def fact_rows(facts: dict, tag: str, namespaces=("us-gaap", "ifrs-full")):
    """US-GAAP 우선, 없으면 IFRS(ADR·20-F)도 본다."""
    root = facts.get("facts") or {}
    rows = []
    for ns in namespaces:
        node = root.get(ns, {}).get(tag)
        if not node:
            continue
        for unit, arr in (node.get("units") or {}).items():
            if unit not in ("USD", "shares", "pure", "EUR", "TWD"):
                if "USD" not in unit and unit != "shares":
                    continue
            for x in arr:
                rows.append({**x, "unit": unit, "tag": tag, "ns": ns})
        if rows:
            break  # 한 네임스페이스에서 태그를 찾으면 중단
    return rows


def pick_revenue_tags(facts: dict):
    """분기 YoY가 나오는 태그를 우선. Revenues만 있고 분기가 비면 다음 태그.
    ADR·20-F는 ifrs-full Revenue도 허용."""
    tags = (
        "RevenueFromContractWithCustomerExcludingAssessedTax",
        "Revenues",
        "SalesRevenueNet",
        "RevenueFromContractWithCustomerIncludingAssessedTax",
        "Revenue",  # IFRS
    )
    best = None
    for tag in tags:
        rows = fact_rows(facts, tag)
        if not rows:
            continue
        if yoy_from_quarters(rows) or yoy_from_fy(rows):
            return tag, rows
        if best is None:
            best = (tag, rows)
    return best if best else (None, [])


def _unit_pref_for(rows, prefer=("USD", "EUR", "TWD")):
    have = {r.get("unit") for r in rows}
    return tuple(u for u in prefer if u in have) or ("USD",)


def yoy_from_fy(rows, unit_pref=None, min_end="2022-01-01"):
    """분기 공시가 없을 때 연간(FY) 전년 대비. 20-F ADR용. 억지 비교 금지."""
    if unit_pref is None:
        unit_pref = _unit_pref_for(rows)
    fy = [
        r
        for r in rows
        if r.get("unit") in unit_pref
        and r.get("val") is not None
        and r.get("fp") == "FY"
        and r.get("form") in ("10-K", "10-K/A", "20-F", "20-F/A")
        and (r.get("end") or "") >= min_end
    ]
    best = {}
    for r in fy:
        k = r.get("end")
        try:
            v = float(r["val"])
        except (TypeError, ValueError):
            continue
        # 같은 end에 중복이면 더 최근 filed
        if k not in best or (r.get("filed") or "") > (best[k].get("filed") or ""):
            best[k] = r
    fy = sorted(best.values(), key=lambda x: (x.get("end") or "", x.get("filed") or ""))
    if len(fy) < 2:
        return None
    latest, prev = fy[-1], fy[-2]
    try:
        a, b = float(latest["val"]), float(prev["val"])
    except (TypeError, ValueError):
        return None
    if b == 0:
        return None
    if not (latest["end"][:4].isdigit() and prev["end"][:4].isdigit()):
        return None
    if int(latest["end"][:4]) - int(prev["end"][:4]) != 1:
        return None
    pct = (a - b) / abs(b) * 100
    return {
        "latest": latest["val"],
        "prev": prev["val"],
        "pct": pct,
        "end": latest.get("end"),
        "prev_end": prev.get("end"),
        "fp": "FY",
        "form": latest.get("form"),
        "filed": latest.get("filed"),
        "unit": latest.get("unit"),
    }


def yoy_from_quarters(rows, unit_pref=None, min_end="2023-01-01"):
    """같은 분기(fp) 전년 대비. 최근 공시만. 없으면 None (억지 비교 금지).
    같은 end에 분기·누적(YTD)이 같이 있으면 더 작은 값(분기에 가까움)을 고른다."""
    if unit_pref is None:
        unit_pref = _unit_pref_for(rows)
    q = [
        r
        for r in rows
        if r.get("unit") in unit_pref
        and r.get("val") is not None
        and r.get("fp") in ("Q1", "Q2", "Q3", "Q4")
        and r.get("form") in ("10-Q", "10-K", "10-Q/A", "10-K/A", "20-F", "6-K")
        and (r.get("end") or "") >= min_end
    ]
    # end+fp → 최소 val 행 (YTD 팽창 억제)
    best = {}
    for r in q:
        k = (r.get("end"), r.get("fp"))
        try:
            v = float(r["val"])
        except (TypeError, ValueError):
            continue
        if k not in best or v < float(best[k]["val"]):
            best[k] = r
    q = sorted(best.values(), key=lambda x: (x.get("end") or "", x.get("filed") or ""))
    if len(q) < 2:
        return None
    latest = q[-1]
    prev = None
    for r in reversed(q[:-1]):
        if r.get("fp") != latest.get("fp"):
            continue
        if (r.get("end") or "") >= (latest.get("end") or ""):
            continue
        if not (latest["end"][:4].isdigit() and r["end"][:4].isdigit()):
            continue
        dy = int(latest["end"][:4]) - int(r["end"][:4])
        if dy == 1:
            prev = r
            break
    if not prev:
        return None
    try:
        a, b = float(latest["val"]), float(prev["val"])
    except (TypeError, ValueError):
        return None
    if b == 0 or latest.get("end") == prev.get("end"):
        return None
    pct = (a - b) / abs(b) * 100
    return {
        "latest": latest["val"],
        "prev": prev["val"],
        "pct": pct,
        "end": latest.get("end"),
        "prev_end": prev.get("end"),
        "fp": latest.get("fp"),
        "form": latest.get("form"),
        "filed": latest.get("filed"),
        "unit": latest.get("unit"),
    }


def latest_point(rows, unit_pref=("USD", "shares")):
    cand = [r for r in rows if r.get("unit") in unit_pref and r.get("val") is not None]
    if not cand:
        cand = [r for r in rows if r.get("val") is not None]
    if not cand:
        return None
    cand.sort(key=lambda x: (x.get("end") or "", x.get("filed") or ""))
    x = cand[-1]
    return {
        "val": x.get("val"),
        "end": x.get("end"),
        "filed": x.get("filed"),
        "form": x.get("form"),
        "unit": x.get("unit"),
        "fp": x.get("fp"),
    }


def growth_score(pct):
    """증명 growth 0~10. 통일 규칙(2026-10-16, 봇과 같음): 100%+ 10 · 50%+ 8 · 30%+ 6 · 15%+ 4 · 5%+ 2 · 그 밑 0.
    주당 매출 전환·가이던스 +1은 런타임 src/app.js growthAxis. 규모 캡은 설명만."""
    if pct is None:
        return None
    for cut, v in ((100, 10), (50, 8), (30, 6), (15, 4), (5, 2)):
        if pct >= cut:
            return v
    return 0


def cover_shares_yoy(facts: dict):
    """dei:EntityCommonStockSharesOutstanding(표지 주식 수) 최신 값 vs 약 1년 전(300~430일) 값.
    클래스가 여럿이면 같은 날짜 값을 더한다. 맞는 짝이 없으면 None."""
    node = ((facts.get("facts") or {}).get("dei") or {}).get("EntityCommonStockSharesOutstanding")
    if not node:
        return None
    by_end = {}
    for unit, arr in (node.get("units") or {}).items():
        if unit != "shares":
            continue
        for x in arr:
            if x.get("val") is None or not x.get("end"):
                continue
            k = (x["end"], x.get("accn"))
            by_end.setdefault(x["end"], {})
            # 같은 end·같은 공시(accn) 안 여러 클래스는 합산, 다른 공시 중복은 최신 filed 하나만
            acc = by_end[x["end"]].setdefault(x.get("accn"), {"val": 0.0, "filed": x.get("filed") or "", "form": x.get("form")})
            acc["val"] += float(x["val"])
    pts = []
    for end, accs in by_end.items():
        best = max(accs.values(), key=lambda a: a["filed"])
        pts.append({"end": end, **best})
    pts.sort(key=lambda a: a["end"])
    if len(pts) < 2:
        return None
    from datetime import date
    d = lambda t: date(int(t[:4]), int(t[5:7]), int(t[8:10]))
    latest = pts[-1]
    best = None
    for q in pts[:-1]:
        gap = (d(latest["end"]) - d(q["end"])).days
        if 300 <= gap <= 430 and (best is None or abs(gap - 365) < abs((d(latest["end"]) - d(best["end"])).days - 365)):
            best = q
    if not best or not best["val"]:
        return None
    return {"pct": (latest["val"] - best["val"]) / best["val"] * 100, "latest": latest["val"], "prev": best["val"],
            "end": latest["end"], "prev_end": best["end"], "tag": "dei:EntityCommonStockSharesOutstanding", "form": latest.get("form")}


def debt_ratio(facts: dict):
    """장기부채(유동+비유동) ÷ 총자산 · 같은 날짜 값만. 태그가 없으면 None."""
    assets = fact_rows(facts, "Assets")
    if not assets:
        return None
    a = latest_point(assets, ("USD",))
    if not a:
        return None
    total = None
    for tag in ("LongTermDebt", "LongTermDebtNoncurrent", "LongTermDebtAndCapitalLeaseObligations"):
        rows = [r for r in fact_rows(facts, tag) if r.get("end") == a["end"] and r.get("unit") == "USD"]
        if rows:
            total = float(max(rows, key=lambda r: r.get("filed") or "")["val"])
            if tag == "LongTermDebtNoncurrent":
                cur = [r for r in fact_rows(facts, "LongTermDebtCurrent") if r.get("end") == a["end"] and r.get("unit") == "USD"]
                if cur:
                    total += float(max(cur, key=lambda r: r.get("filed") or "")["val"])
            break
    if total is None or not float(a["val"]):
        return None
    return {"ratio": total / float(a["val"]), "debt": total, "assets": float(a["val"]), "end": a["end"]}


def _days(a: str, b: str):
    from datetime import date
    d = lambda t: date(int(t[:4]), int(t[5:7]), int(t[8:10]))
    return (d(a) - d(b)).days


def fin_numbers(der: dict, as_of: str):
    """점수는 app.js가 낸다. 여기서는 숫자만 넘긴다(없으면 넣지 않음).
    · 주식 수: 표지 주식 수 1년 비교 우선. 대차대조표 주식 수는 두 날짜가 300~430일 떨어질 때만(6개월 비교를 1년으로 쓰지 않음).
    · 최신 값이 기준일보다 400일 넘게 오래되면 버린다."""
    out = {}
    fresh = lambda e: bool(e) and _days(as_of, e) <= 400
    sh = der.get("cover_shares_yoy")
    if not (sh and fresh(sh.get("end"))):
        sh = der.get("shares_yoy")
        if sh and not (sh.get("end") and sh.get("prev_end") and 300 <= _days(sh["end"], sh["prev_end"]) <= 430):
            sh = None
    if sh and sh.get("pct") is not None and fresh(sh.get("end")):
        out["sh"] = {"pct": round(sh["pct"], 2), "end": sh.get("end"), "prev_end": sh.get("prev_end"),
                     "tag": sh.get("tag") or "us-gaap:CommonStockSharesOutstanding"}
    ni = der.get("ni")
    if ni and ni.get("val") is not None and fresh(ni.get("end")):
        out["ni"] = {"val": float(ni["val"]), "end": ni.get("end"), "unit": ni.get("unit")}
    dr = der.get("debt")
    if dr and fresh(dr.get("end")):
        out["debt"] = {"ratio": round(dr["ratio"], 3), "end": dr["end"]}
    return out or None


def fin_from_shares_and_income(shares_yoy, ni):
    """희석·손실만. 안정 재무는 null (억지 채움 금지)."""
    bits = []
    v = 3
    if shares_yoy and shares_yoy.get("pct") is not None:
        p = shares_yoy["pct"]
        if p >= 40:
            bits.append(f"유통주식 YoY {p:+.0f}% (SEC {shares_yoy.get('end')})")
            v = 1
        elif p >= 15:
            bits.append(f"유통주식 YoY {p:+.0f}% (SEC {shares_yoy.get('end')})")
            v = 2
        elif p >= 8:
            bits.append(f"유통주식 YoY {p:+.0f}% (SEC {shares_yoy.get('end')})")
            v = 2
    if ni and ni.get("val") is not None and float(ni["val"]) < 0:
        bits.append(f"순손실 {float(ni['val']):,.0f} {ni.get('unit')} (SEC {ni.get('end')})")
        v = min(v, 2)
    if not bits:
        return None
    return {"v": v, "why": " · ".join(bits) + " · 출처 SEC companyfacts"}


def fmt_pct(p):
    return f"{p:+.1f}%"


def build_auto(snap: dict) -> dict:
    by_id = {}
    for cid, e in (snap.get("cos") or {}).items():
        if not e.get("ok"):
            continue
        facts = e.get("facts_raw")
        # Prefer precomputed derived; else from slim
        der = e.get("derived") or {}
        entry = {"ticker": e.get("ticker"), "cik": e.get("cik")}
        gy = der.get("rev_yoy")
        if gy and gy.get("pct") is not None:
            v = growth_score(gy["pct"])
            entry["growth"] = {
                "v": v,
                "why": (
                    f"SEC companyfacts 매출 {gy.get('fp') or ''} "
                    f"{gy.get('end')} {float(gy['latest']):,.0f} vs {gy.get('prev_end')} "
                    f"{float(gy['prev']):,.0f} → YoY {fmt_pct(gy['pct'])}"
                ),
            }
        sy = der.get("shares_yoy")
        ni = der.get("ni")
        fin = fin_from_shares_and_income(sy, ni)
        if fin:
            entry["fin"] = fin
        num = fin_numbers(der, snap.get("as_of") or time.strftime("%Y-%m-%d"))
        if num:
            entry["num"] = num
        if entry.get("growth") or entry.get("fin") or entry.get("num"):
            entry["src"] = f"https://data.sec.gov/api/xbrl/companyfacts/CIK{int(e['cik']):010d}.json"
            by_id[cid] = entry
    return {
        "as_of": snap.get("as_of"),
        "note": "SEC EDGAR companyfacts offline. 증명(성장·재무)만. 철학 확인 자동 금지. num=재무 숫자(주식 수 YoY·순이익·장기부채/자산), 점수는 app.js finAxis.",
        "byId": by_id,
    }


def derive(facts: dict) -> dict:
    tag, rows = pick_revenue_tags(facts)
    rev_yoy = None
    if rows:
        rev_yoy = yoy_from_quarters(rows) or yoy_from_fy(rows)
    sh_rows = fact_rows(facts, "CommonStockSharesOutstanding")
    if not sh_rows:
        sh_rows = fact_rows(facts, "OrdinaryShares")  # IFRS 일부
    shares_yoy = yoy_from_quarters(sh_rows, ("shares",)) if sh_rows else None
    ni_rows = fact_rows(facts, "NetIncomeLoss")
    if not ni_rows:
        ni_rows = fact_rows(facts, "ProfitLoss")  # IFRS
    ni = latest_point(ni_rows, ("USD", "EUR", "TWD"))
    unit_pref = _unit_pref_for(rows) if rows else ("USD", "EUR", "TWD")
    return {
        "rev_tag": tag,
        "rev_yoy": rev_yoy,
        "shares_yoy": shares_yoy,
        "cover_shares_yoy": cover_shares_yoy(facts),
        "debt": debt_ratio(facts),
        "ni": ni,
        "Assets": latest_point(fact_rows(facts, "Assets"), ("USD", "EUR", "TWD")),
        "Revenues": latest_point(rows, unit_pref),
        "CommonStockSharesOutstanding": latest_point(sh_rows, ("shares",)),
    }


def write_js(auto: dict):
    body = json.dumps(auto, ensure_ascii=False, separators=(",", ":"))
    OUT_JS.write_text(
        "/* SEC companyfacts → 증명 보강. scripts/fetch_sec_snapshot.py 가 생성. 수동 편집 말 것. */\n"
        f"const SEC_AUTO={body};\n"
    )


def fetch_all(targets: dict) -> dict:
    snap = {
        "as_of": time.strftime("%Y-%m-%d"),
        "note": "offline cache for src/sec_auto.js — not fetched at page load",
        "cos": {},
    }
    for i, (cid, (tk, cik)) in enumerate(sorted(targets.items())):
        entry = {"id": cid, "ticker": tk, "cik": cik, "ok": True, "error": None}
        try:
            facts = get(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json")
            der = derive(facts)
            entry["derived"] = der
            # slim facts for humans
            entry["facts"] = {
                k: der.get(k)
                for k in ("Assets", "Revenues", "CommonStockSharesOutstanding")
                if der.get(k)
            }
            if der.get("ni"):
                entry["facts"]["NetIncomeLoss"] = der["ni"]
        except Exception as e:  # noqa: BLE001
            entry["ok"] = False
            entry["error"] = str(e)
        snap["cos"][cid] = entry
        print(
            f"  [{i+1}/{len(targets)}] {cid} {tk}",
            "OK" if entry["ok"] else f"FAIL {entry['error'][:60]}",
        )
        time.sleep(0.4)  # SEC fair access
    return snap


def main():
    ua = os.environ.get("SEC_UA")
    if ua:
        UA["User-Agent"] = ua
    ap = argparse.ArgumentParser()
    ap.add_argument("--cached", action="store_true", help="네트워크 없이 cache → sec_auto.js")
    args = ap.parse_args()
    CACHE.parent.mkdir(parents=True, exist_ok=True)

    if args.cached:
        if not CACHE.exists():
            raise SystemExit(f"no cache at {CACHE}")
        snap = json.loads(CACHE.read_text())
    else:
        targets = load_targets()
        print(f"targets: {len(targets)}")
        snap = fetch_all(targets)
        CACHE.write_text(json.dumps(snap, ensure_ascii=False, indent=2))
        print(f"wrote {CACHE.relative_to(ROOT)}")

    auto = build_auto(snap)
    write_js(auto)
    print(f"wrote {OUT_JS.relative_to(ROOT)} · {len(auto['byId'])} cos with proof bits")
    for cid, e in sorted(auto["byId"].items()):
        g = e.get("growth", {})
        f = e.get("fin", {})
        print(f"  {cid}: growth={g.get('v')} fin={f.get('v')}")


if __name__ == "__main__":
    main()
