#!/usr/bin/env python3
"""Refresh OPTION_RUNWAY in src/option_gate_data.js from SEC companyfacts.

Liquidity = CashCashEquivalentsAndShortTermInvestments, else
  CashAndCashEquivalents (+ Restricted variant) + ShortTermInvestments /
  MarketableSecuritiesCurrent / AFS debt current.

Runway years = (cash + sti) / annualized operating cash burn when OCF H1 < 0.
"""
from __future__ import annotations

import json
import re
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "src" / "option_gate_data.js"
UA = {
    "User-Agent": "Mozilla/5.0 (compatible; thiel-dashboard/1.0; research@localhost)",
    "Accept": "application/json",
}

# SEC companyfacts gaps — merged after fetch (FACT from filings/IR)
MANUAL_RUNWAY = {
    "rcat": {
        "cash": 325553000,
        "sti": 0,
        "liquidity": 325553000,
        "ocfH1": -78749000,
        "end": "2026-06-30",
        "fp": "Q2",
        "kind": "FACT",
        "src": "https://ir.redcatholdings.com/news-events/press-releases/detail/237/red-cat-reports-q2-2026-revenue-growth-of-527-yy-q2-gross-margins-increase-39-vs-q2-2025-gross-margins-increased-27-sequentially-from-q1-2026",
        "annualBurn": 157498000.0,
        "years": 2.07,
        "label": "~2.1y",
    },
    "pdfs": {
        "cash": 114883000,
        "sti": 0,
        "liquidity": 114883000,
        "ocfH1": 18075000,
        "end": "2026-06-30",
        "fp": "Q2",
        "kind": "FACT",
        "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001120914.json",
        "fcfPositive": True,
        "label": "OCF≥0(기간 Q2)",
        "years": None,
    },
}

EXTRA_CIK = {
    "rcat": 748268,
    "pdfs": 1120914,
    "ondas": 1646188,
    "ionq": 1824920,
    "archer": 1824502,
    "voyager": 1788060,
    "rklb": 1819994,
    "apld": 1144879,
    "tem": 1717115,
    "vrt": 1674101,
    "leu": 1065059,
    "xe": 2088896,
}


def get(url: str, timeout: int = 30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read())


def load_cik_map() -> dict[str, int]:
    ms = json.loads((ROOT / "src/milestones.json").read_text())
    out = {}
    for c in ms.get("companies") or []:
        cid = c.get("id")
        cik = (c.get("auto_sources") or {}).get("cik")
        if cid and cik:
            out[cid] = int(str(cik).lstrip("0") or "0")
    for cid, cik in EXTRA_CIK.items():
        out.setdefault(cid, cik)
    return out


def pick_row(facts: dict, tags: list[str], end: str | None = None):
    us = facts.get("facts", {}).get("us-gaap", {})
    for tag in tags:
        rows = (us.get(tag) or {}).get("units", {}).get("USD", [])
        rows = [
            x
            for x in rows
            if x.get("form") in ("10-Q", "10-K", "10-K/A", "10-Q/A")
            and (end is None or x.get("end") == end)
        ]
        if not rows:
            continue
        rows.sort(key=lambda x: (x.get("filed", ""), x.get("end", "")), reverse=True)
        return rows[0]["val"], rows[0].get("end"), tag, rows[0].get("fp")
    return None, None, None, None


def latest_ocf_end(facts: dict) -> str | None:
    us = facts.get("facts", {}).get("us-gaap", {})
    ends = set()
    for tag in (
        "NetCashProvidedByUsedInOperatingActivities",
        "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
    ):
        for u in (us.get(tag) or {}).get("units", {}).get("USD", []):
            if u.get("form") in ("10-Q", "10-K") and str(u.get("end", "")).startswith("202"):
                ends.add(u["end"])
    return sorted(ends)[-1] if ends else None


def liquidity(facts: dict, end: str):
    combined, _, tag, _ = pick_row(facts, ["CashCashEquivalentsAndShortTermInvestments"], end)
    if combined is not None:
        return combined, 0, combined, tag
    cash, _, ctag, _ = pick_row(
        facts,
        [
            "CashAndCashEquivalentsAtCarryingValue",
            "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
        ],
        end,
    )
    if cash is None:
        return None, None, None, None
    sti = 0
    for st in (
        "ShortTermInvestments",
        "MarketableSecuritiesCurrent",
        "AvailableForSaleSecuritiesDebtSecuritiesCurrent",
    ):
        sv, _, _, _ = pick_row(facts, [st], end)
        if sv:
            sti += sv
    return cash, sti, cash + sti, ctag


def runway_rec(facts: dict, cik: int, src_url: str) -> dict:
    end = latest_ocf_end(facts)
    if not end:
        return {"label": "미확인", "why": "OCF 기간 없음", "kind": "FACT", "src": src_url}
    ocf, _, _, fp = pick_row(
        facts,
        [
            "NetCashProvidedByUsedInOperatingActivities",
            "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
        ],
        end,
    )
    cash, sti, liq, _ = liquidity(facts, end)
    if liq is None:
        return {"label": "미확인", "why": "cash/STI 태그 없음", "kind": "FACT", "src": src_url}
    rec = {
        "cash": int(cash) if cash is not None else 0,
        "sti": int(sti) if sti else 0,
        "liquidity": int(liq),
        "ocfH1": int(ocf) if ocf is not None else None,
        "end": end,
        "fp": fp or "Q2",
        "kind": "FACT",
        "src": src_url,
    }
    if ocf is not None and ocf >= 0:
        rec["fcfPositive"] = True
        rec["label"] = f"OCF≥0(기간 {rec['fp']})"
        rec["years"] = None
        return rec
    if ocf is None or ocf >= 0:
        rec["label"] = "미확인"
        rec["why"] = "OCF 태그 없음"
        return rec
    burn = abs(ocf) * 2
    years = round(liq / burn, 2)
    rec["annualBurn"] = float(burn)
    rec["years"] = years
    rec["label"] = f"~{years:.1f}y" if years < 10 else f"~{years:.0f}y"
    return rec


def main():
    js = OUT.read_text(encoding="utf-8")
    m_asof = re.search(r'OPTION_GATE_AS_OF\s*=\s*"([^"]+)"', js)
    as_of = m_asof.group(1) if m_asof else "2026-10-08"
    block = js.split("const OPTION_RUNWAY = ")[1].split("const OPTION_CATALYST")[0]
    ids = re.findall(r'"([a-z0-9_]+)":\s*\{', block)
    ids = list(dict.fromkeys(ids))
    cmap = load_cik_map()
    runway = {}
    for cid in ids:
        cik = cmap.get(cid)
        src = f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json" if cik else ""
        if not cik:
            old = re.search(rf'"{cid}":\s*(\{{[^}}]*\}})', block)
            if old:
                runway[cid] = json.loads(old.group(1).replace("'", '"'))
            continue
        try:
            facts = get(src)
            runway[cid] = runway_rec(facts, cik, src)
        except urllib.error.HTTPError as e:
            runway[cid] = {"label": "미확인", "why": f"HTTP {e.code}", "kind": "FACT", "src": src}
        except Exception as e:
            runway[cid] = {"label": "미확인", "why": str(e)[:80], "kind": "FACT", "src": src}
    for cid, rec in MANUAL_RUNWAY.items():
        runway[cid] = rec

    cat_raw = js.split("const OPTION_CATALYST = ")[1]
    if "const OPTION_AI_LEVERAGE = " in cat_raw:
        cat_raw = cat_raw.split("const OPTION_AI_LEVERAGE = ")[0]
    cat_block = cat_raw.rsplit("};", 1)[0] + "}"
    catalyst = json.loads(cat_block.strip().rstrip(";"))

    ai_block = ""
    if "const OPTION_AI_LEVERAGE = " in js:
        ai_block = js.split("const OPTION_AI_LEVERAGE = ")[1].rsplit("};", 1)[0] + "};"

    lines = [
        "/* OPTION_GATE — 옵션 picks runway·촉매 스냅샷(SEC companyfacts·수동 촉매). scripts/refresh_option_gate_data.py 로 갱신 가능. */",
        f'const OPTION_GATE_AS_OF = "{as_of}";',
        "const OPTION_RUNWAY = " + json.dumps(runway, indent=2, ensure_ascii=False) + ";",
        "const OPTION_CATALYST = " + json.dumps(catalyst, indent=2, ensure_ascii=False) + ";",
    ]
    if ai_block:
        lines.append("const OPTION_AI_LEVERAGE = " + ai_block.strip())
    lines.append("")
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT} ({len(runway)} runway rows)")


if __name__ == "__main__":
    main()
