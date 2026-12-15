#!/usr/bin/env python3
"""네이버 금융 분기 실적 → 오프라인 증명 보강 (한국 상장).

매출 YoY·당기순이익만 뽑아 src/kr_proof.js 에 넣는다.
철학 8축 확인은 자동으로 올리지 않는다.

Usage:
  python3 scripts/fetch_kr_proof.py
"""
from __future__ import annotations

import json
import re
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_JS = ROOT / "src" / "kr_proof.js"
UA = {"User-Agent": "Mozilla/5.0 (compatible; thiel-dashboard/1.0; research@localhost)"}

# id → KRX code (네이버)
KR = {
    "samsung": "005930",
    "skh": "000660",
    "hd": "329180",
    "lges": "373220",
    "hyundai": "005380",
    "naver": "035420",
    "lgcns": "064400",
    "kt": "030200",
    "rotem": "064350",
    "kal": "003490",
}


def get(url: str, timeout: int = 25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def parse_num(s):
    if s is None:
        return None
    t = str(s).strip().replace(",", "").replace("—", "-")
    if t in ("", "-", "N/A"):
        return None
    try:
        return float(t)
    except ValueError:
        return None


def growth_score(pct):
    if pct is None:
        return None
    if pct >= 100:
        return 8
    if pct >= 50:
        return 7
    if pct >= 20:
        return 5
    if pct >= 5:
        return 4
    if pct >= 0:
        return 3
    if pct >= -20:
        return 2
    return 1


def pick_latest_actual(tr_titles, columns):
    """합의(Y) 제외 · 최신 실제 분기 키와 전년 동기 키."""
    actual = [t for t in tr_titles if t.get("isConsensus") != "Y"]
    if not actual:
        return None, None, None, None
    # title "2026.06." key 202606
    latest = actual[-1]
    key = latest["key"]
    # YoY: same month prior year
    if len(key) >= 6:
        yoy_key = str(int(key[:4]) - 1) + key[4:]
    else:
        yoy_key = None
    cur = parse_num((columns.get(key) or {}).get("value"))
    prev = parse_num((columns.get(yoy_key) or {}).get("value")) if yoy_key else None
    return key, yoy_key, cur, prev


def row_by_title(row_list, title):
    for r in row_list:
        if r.get("title") == title:
            return r
    return None


def fetch_one(cid: str, code: str) -> dict:
    url = f"https://m.stock.naver.com/api/stock/{code}/finance/quarter"
    data = get(url)
    info = data["financeInfo"]
    titles = info["trTitleList"]
    sales = row_by_title(info["rowList"], "매출액")
    ni = row_by_title(info["rowList"], "당기순이익")
    out = {"ticker": code, "src": url, "unit": "억원(네이버 금융 분기)"}
    if sales:
        key, yoy_key, cur, prev = pick_latest_actual(titles, sales.get("columns") or {})
        if cur is not None and prev is not None and prev != 0:
            pct = (cur / prev - 1) * 100
            # 억원 → USD 대략(1500원/$). 규모 캡용 분기매출 USD
            q_usd = cur * 1e8 / 1500
            out["growth"] = {
                "v": growth_score(pct),
                "why": (
                    f"네이버 금융 분기 매출 {key} {cur:,.0f}억원 vs {yoy_key} {prev:,.0f}억원 "
                    f"→ YoY {pct:+.1f}%"
                ),
                "qRev": q_usd,
                "qRevKrwEok": cur,
            }
        elif cur is not None:
            out["growth"] = {
                "v": 3,
                "why": f"네이버 금융 분기 매출 {key} {cur:,.0f}억원 · 전년 동기 미확인",
                "qRev": cur * 1e8 / 1500,
                "qRevKrwEok": cur,
            }
    if ni:
        key, _, cur, _ = pick_latest_actual(titles, ni.get("columns") or {})
        if cur is not None and cur < 0:
            out["fin"] = {
                "v": 2,
                "why": f"네이버 금융 당기순이익 {key} {cur:,.0f}억원(적자)",
            }
    return out


def main():
    by_id = {}
    for i, (cid, code) in enumerate(KR.items()):
        try:
            e = fetch_one(cid, code)
            if e.get("growth") or e.get("fin"):
                by_id[cid] = e
                g = e.get("growth", {})
                print(f"  [{i+1}/{len(KR)}] {cid} growth={g.get('v')} fin={e.get('fin',{}).get('v')}")
            else:
                print(f"  [{i+1}/{len(KR)}] {cid} SKIP empty")
        except Exception as ex:  # noqa: BLE001
            print(f"  [{i+1}/{len(KR)}] {cid} FAIL {ex}")
        time.sleep(0.25)
    body = {
        "as_of": time.strftime("%Y-%m-%d"),
        "note": "네이버 금융 분기 실적 offline. 철학 확인 자동 금지. scripts/fetch_kr_proof.py",
        "byId": by_id,
    }
    OUT_JS.write_text(
        "/* 한국 상장 분기 실적 → 증명 보강. scripts/fetch_kr_proof.py 가 생성. 수동 편집 말 것. */\n"
        f"const KR_PROOF={json.dumps(body, ensure_ascii=False, separators=(',', ':'))};\n"
    )
    print(f"wrote {OUT_JS.relative_to(ROOT)} · {len(by_id)} cos")


if __name__ == "__main__":
    main()
