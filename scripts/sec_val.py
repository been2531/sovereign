#!/usr/bin/env python3
"""SEC XBRL → 시총·EV·매출(TTM)·버틸힘 재료 + 가격 교차 확인. 서버 시작 때 startup_refresh.sh 가 부른다.

출력
  src/sec_val.js                         SEC_VAL (min JSON · 생성물 · 손으로 고치지 말 것)
  research-repository/asof/YYYY-MM-DD.jsonl  값이 바뀐 것만 한 줄씩 (as-of 기록)
  scripts/cache/sec_val_facts.json       필요한 태그만 남긴 SEC 캐시 (gitignore)

계산은 숫자 재료만. 시총 = 주식 수 × 시세, EV = 시총 + 차입 − (현금+투자) 는 app.js 가 런타임에 한다(실시간 시세 반영).
Usage: python3 scripts/sec_val.py [--cached]   ·   SEC_UA 필수(없으면 --cached 동작)
"""
from __future__ import annotations

import json, os, re, sys, time, urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRICES = ROOT / "src" / "prices.js"
OUT = ROOT / "src" / "sec_val.js"
ASOF = ROOT / "research-repository" / "asof"
CACHE = ROOT / "scripts" / "cache" / "sec_val_facts.json"
LAST = ROOT / "scripts" / "cache" / "sec_val_last.json"
MIN_GAP = 0.125  # ≤8 req/s (SEC 한도 10)

# 표지 주식 수가 없거나 클래스 합산이 틀린 곳만 손으로 (출처 필수). sym → {sh, end, src}
SHARES_OVERRIDE: dict[str, dict] = {}
# ADR 1주 = 보통주 N주 (표지 주식 수는 보통주 기준). 출처: TSMC 20-F 표지 "each ADS represents five common shares"
ADR_RATIO = {"TSM": 5}
SH_FRESH_DAYS = 200  # 표지 주식 수가 이보다 오래되면 공시 본문(iXBRL) 표지에서 클래스 합산을 다시 읽는다

G, I = "us-gaap", "ifrs-full"
T_SH_GAAP = ["CommonStockSharesOutstanding"]
T_CASH_COMBO = ["CashCashEquivalentsAndShortTermInvestments"]
T_CASH = {G: ["CashAndCashEquivalentsAtCarryingValue", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"], I: ["CashAndCashEquivalents"]}
T_STI = {G: ["ShortTermInvestments", "MarketableSecuritiesCurrent", "AvailableForSaleSecuritiesDebtSecuritiesCurrent", "HeldToMaturitySecuritiesCurrent"], I: ["ShorttermDepositsNotClassifiedAsCashEquivalents", "CurrentInvestments"]}
T_LTI = {G: ["MarketableSecuritiesNoncurrent", "AvailableForSaleSecuritiesDebtSecuritiesNoncurrent", "LongTermInvestments", "HeldToMaturitySecuritiesNoncurrent"], I: ["NoncurrentInvestments"]}
T_DEBT_TOTAL = {G: ["LongTermDebt", "LongTermDebtAndCapitalLeaseObligationsIncludingCurrentMaturities", "DebtInstrumentCarryingAmount"], I: ["Borrowings"]}
T_DEBT_NC = {G: ["LongTermDebtNoncurrent", "ConvertibleNotesPayableNoncurrent", "ConvertibleDebtNoncurrent", "LongTermNotesPayable", "SeniorLongTermNotes", "LongTermDebtAndCapitalLeaseObligations", "SecuredLongTermDebt", "UnsecuredLongTermDebt", "ConvertibleNotesPayable"], I: ["NoncurrentPortionOfNoncurrentBorrowings", "LongtermBorrowings"]}
T_DEBT_C = {G: ["LongTermDebtCurrent", "ConvertibleNotesPayableCurrent", "ConvertibleDebtCurrent"], I: ["CurrentPortionOfLongtermBorrowings"]}
T_STD = {G: ["ShortTermBorrowings", "CommercialPaper"], I: ["ShorttermBorrowings"]}
T_REV = {G: ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet", "RevenueFromContractWithCustomerIncludingAssessedTax"], I: ["Revenue", "RevenueFromContractsWithCustomers"]}
T_OCF = {G: ["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"], I: ["CashFlowsFromUsedInOperatingActivities"]}
# 일회성 비용(재무 축 분기 손실 판단에서 뺌). 주식 보상(SBC)은 반복 비용이라 넣지 않는다. 범주마다 가장 큰 태그 하나만(중복 합산 방지).
T_ONE = {
    "restructuring": ["RestructuringCharges", "RestructuringCosts", "RestructuringAndRelatedCostIncurredCost", "SeveranceCosts1", "RestructuringCostsAndAssetImpairmentCharges"],
    "impairment": ["GoodwillImpairmentLoss", "AssetImpairmentCharges", "GoodwillAndIntangibleAssetImpairment", "ImpairmentOfIntangibleAssetsExcludingGoodwill", "ImpairmentOfIntangibleAssetsFinitelived", "ImpairmentOfIntangibleAssetsIndefinitelivedExcludingGoodwill", "ImpairmentOfLongLivedAssetsHeldForUse", "ImpairmentOfLongLivedAssetsToBeDisposedOf", "OtherAssetImpairmentCharges"],
    "litigation": ["LitigationSettlementExpense", "LossContingencyLossInPeriod"],
    "acquisition": ["BusinessCombinationAcquisitionRelatedCosts", "BusinessCombinationIntegrationRelatedCosts"],
}
NEED = {t for v in T_ONE.values() for t in v} | {t for d in (T_CASH, T_STI, T_LTI, T_DEBT_TOTAL, T_DEBT_NC, T_DEBT_C, T_STD, T_REV, T_OCF) for v in d.values() for t in v} | set(T_SH_GAAP) | set(T_CASH_COMBO)
FORMS = ("10-Q", "10-K", "10-Q/A", "10-K/A", "20-F", "20-F/A", "40-F", "6-K")

_last_t = [0.0]


def http_json(url: str, ua: str, timeout=30):
    gap = time.time() - _last_t[0]
    if gap < MIN_GAP:
        time.sleep(MIN_GAP - gap)
    _last_t[0] = time.time()
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept": "application/json", "Accept-Encoding": "identity"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def us_symbols() -> dict:
    t = PRICES.read_text(encoding="utf-8")
    p = json.loads(re.search(r"const PRICES=(\{[\s\S]*\});\s*$", t).group(1))
    return {k: v for k, v in p.items() if re.fullmatch(r"[A-Z][A-Z.\-]{0,6}", k) and "=" not in k}


def slim(facts: dict) -> dict:
    """필요한 태그만 남긴다(캐시 크기 ↓). 차원 없는 값만 들어 있다(companyfacts 성질)."""
    f = facts.get("facts") or {}
    out = {"dei": {}, G: {}, I: {}}
    sh = (f.get("dei") or {}).get("EntityCommonStockSharesOutstanding")
    if sh:
        out["dei"]["sh"] = [{k: x.get(k) for k in ("end", "val", "accn", "filed", "form")} for x in sh["units"].get("shares", [])]
    for ns in (G, I):
        for tag, node in (f.get(ns) or {}).items():
            if tag not in NEED:
                continue
            rows = []
            for unit, arr in (node.get("units") or {}).items():
                if unit not in ("USD", "shares"):
                    continue  # 원화·유로 등 비USD는 건너뜀(환산 안 함 → Yahoo로)
                for x in arr:
                    if x.get("form") in FORMS and x.get("val") is not None and (x.get("end") or "") >= "2023-01-01":
                        rows.append({k: x.get(k) for k in ("start", "end", "val", "accn", "filed", "form", "fp")})
            if rows:
                out[ns][tag] = rows
    return out


def _d(s):
    return date(int(s[:4]), int(s[5:7]), int(s[8:10]))


def _dur(r):
    return (_d(r["end"]) - _d(r["start"])).days if r.get("start") else None


def _latest(rows, end=None):
    rr = [r for r in rows if end is None or r["end"] == end]
    return max(rr, key=lambda r: (r["end"], r.get("filed") or "")) if rr else None


def first_tag(s, tags: dict, inst=True):
    """(ns, tag, rows): us-gaap 먼저, 없으면 ifrs-full. 가장 최근 end 가 있는 태그."""
    for ns in (G, I):
        best = None
        for tag in tags.get(ns, []):
            rows = [r for r in s.get(ns, {}).get(tag, []) if (r.get("start") is None) == inst]
            if rows:
                e = max(r["end"] for r in rows)
                if best is None or e > best[0]:
                    best = (e, tag, rows)
        if best:
            return ns, best[1], best[2]
    return None, None, []


def val_at(s, tags: dict, end: str, ns_pref=None):
    for ns in ((ns_pref,) if ns_pref else (G, I)):
        for tag in tags.get(ns, []):
            r = _latest([r for r in s.get(ns, {}).get(tag, []) if r.get("start") is None], end)
            if r:
                return float(r["val"]), tag
    return None, None


def ttm(rows):
    """최근 12개월 합. 최신 행이 연간이면 그대로, 아니면 연간 + 올해 누적 − 작년 같은 누적."""
    rows = [r for r in rows if r.get("start") and _dur(r) and _dur(r) <= 380]
    if not rows:
        return None
    end = max(r["end"] for r in rows)
    cur = max((r for r in rows if r["end"] == end), key=lambda r: (_dur(r), r.get("filed") or ""))
    dc = _dur(cur)
    if dc >= 350:
        return {"v": float(cur["val"]), "end": end, "accn": cur.get("accn"), "filed": cur.get("filed"), "form": cur.get("form")}
    prev = [r for r in rows if abs((_d(end) - _d(r["end"])).days - 365) <= 15 and abs(_dur(r) - dc) <= 15]
    fy = [r for r in rows if _dur(r) >= 350 and prev and _d(r["end"]) > _d(prev[0]["end"]) and r["end"] <= end]
    if not prev or not fy:
        return None
    p = _latest(prev)
    f = _latest(fy)
    return {"v": float(f["val"]) + float(cur["val"]) - float(p["val"]), "end": end, "accn": cur.get("accn"), "filed": cur.get("filed"), "form": cur.get("form")}


def compute(s: dict, sym: str) -> dict:
    o: dict = {}
    ov = SHARES_OVERRIDE.get(sym)
    dei = s.get("dei", {}).get("sh") or []
    if ov:
        o.update(sh=ov["sh"], shEnd=ov["end"], shSrc="ovr")
    elif dei:
        e = max(r["end"] for r in dei)
        by_accn: dict = {}
        for r in dei:
            if r["end"] == e:
                by_accn.setdefault(r.get("accn"), []).append(r)
        accn, rr = max(by_accn.items(), key=lambda kv: kv[1][0].get("filed") or "")
        o.update(sh=sum(float(r["val"]) for r in rr), shEnd=e, shN=len(rr), shSrc="dei", shAccn=accn, shFiled=rr[0].get("filed"), shForm=rr[0].get("form"))
    else:
        r = _latest(s.get(G, {}).get("CommonStockSharesOutstanding", []))
        if r:
            o.update(sh=float(r["val"]), shEnd=r["end"], shSrc="gaap", shAccn=r.get("accn"), shFiled=r.get("filed"), shForm=r.get("form"))
    cov = s.get("cover")
    if cov and not ov and (not o.get("sh") or o.get("shSrc") == "gaap" or (o.get("shEnd") or "") < (cov.get("shEnd") or "")):
        o.update(cov, shSrc="cover")
    if o.get("sh") and sym in ADR_RATIO:
        o["sh"] = o["sh"] / ADR_RATIO[sym]
        o["adr"] = ADR_RATIO[sym]
    # 대차 기준일 = 현금 태그의 최신 end
    combo = _latest([r for r in s.get(G, {}).get("CashCashEquivalentsAndShortTermInvestments", [])])
    ns, _, rows = first_tag(s, T_CASH)
    base = _latest(rows) if rows else None
    if combo and (not base or combo["end"] >= base["end"]):
        end = combo["end"]
        o["cash"] = float(combo["val"])
        o["sti"] = 0.0
        ref = combo
        ns = ns or G
    elif base:
        end = base["end"]
        o["cash"] = float(base["val"])
        o["sti"] = val_at(s, T_STI, end, ns)[0] or 0.0
        ref = base
    else:
        end, ref = None, None
    if end:
        o["lti"] = val_at(s, T_LTI, end, ns)[0] or 0.0
        tot = val_at(s, T_DEBT_TOTAL, end, ns)[0]
        if tot is None:
            nc, c = val_at(s, T_DEBT_NC, end, ns)[0], val_at(s, T_DEBT_C, end, ns)[0]
            tot = (nc or 0) + (c or 0) if (nc is not None or c is not None) else None
        std = val_at(s, T_STD, end, ns)[0] or 0.0
        o["debt"] = (tot or 0.0) + std
        if tot is None and not std:
            o["debtNa"] = 1  # 차입 태그 없음 → 0으로 둠
        o.update(end=end, accn=ref.get("accn"), filed=ref.get("filed"), form=ref.get("form"))
        if ns == I:
            o["ifrs"] = 1
    for key, tags in (("rev", T_REV), ("ocf", T_OCF)):
        best = None
        for nsx in (G, I):
            for tag in tags.get(nsx, []):
                t = ttm(s.get(nsx, {}).get(tag, []))
                if t and (best is None or t["end"] > best["end"]):
                    best = t
            if best:
                break
        if best:
            o[key] = best["v"]
            o[key + "End"] = best["end"]
            o[key + "Accn"] = best["accn"]
    ot = one_time(s)
    if ot:
        o["ot"] = ot
    return o


def one_time(s: dict):
    """가장 최근 분기(80~100일)의 일회성 비용 {end, sum, items:[[범주, 값, 태그, 접수번호]]}. 없으면 None."""
    q = {}
    for cat, tags in T_ONE.items():
        for tag in tags:
            for r in s.get(G, {}).get(tag, []):
                d = _dur(r)
                if d and 80 <= d <= 100 and float(r["val"]) > 0:
                    cur = q.setdefault(r["end"], {}).get(cat)
                    if cur is None or float(r["val"]) > cur[1]:
                        q[r["end"]][cat] = [cat, float(r["val"]), tag, r.get("accn")]
    if not q:
        return None
    end = max(q)
    items = list(q[end].values())
    return {"end": end, "sum": sum(i[1] for i in items), "items": items}


def sum_cover(html: str):
    """iXBRL 표지의 dei:EntityCommonStockSharesOutstanding 를 contextRef(클래스)별로 한 번씩 더한다."""
    seen, tot = set(), 0.0
    for m in re.finditer(r"<ix:nonFraction([^>]*?)>(.*?)</ix:nonFraction>", html, re.S | re.I):
        attrs = m.group(1)
        if "dei:EntityCommonStockSharesOutstanding" not in attrs:
            continue
        ctx = re.search(r'contextRef="([^"]+)"', attrs)
        ctx = ctx.group(1) if ctx else str(len(seen))
        if ctx in seen:
            continue
        num = re.sub(r"<[^>]+>", "", m.group(2)).replace(",", "").strip()
        sc = re.search(r'scale="(-?\d+)"', attrs)
        try:
            tot += float(num) * (10 ** int(sc.group(1)) if sc else 1)
        except ValueError:
            continue
        seen.add(ctx)
    return tot, len(seen)


def cover_ixbrl(cik: int, ua: str):
    """최신 10-Q/10-K/20-F 본문(iXBRL) 표지의 dei:EntityCommonStockSharesOutstanding 를 클래스별로 더한다.
    companyfacts 는 클래스(차원) 값을 빼서 Palantir·Datadog 같은 다중 클래스 회사가 비기 때문."""
    sub = http_json(f"https://data.sec.gov/submissions/CIK{cik:010d}.json", ua)
    r = sub["filings"]["recent"]
    for i, form in enumerate(r["form"]):
        if form not in ("10-Q", "10-K", "20-F", "40-F"):
            continue
        acc, doc = r["accessionNumber"][i], r["primaryDocument"][i]
        url = f"https://www.sec.gov/Archives/edgar/data/{cik}/{acc.replace('-', '')}/{doc}"
        gap = time.time() - _last_t[0]
        if gap < MIN_GAP:
            time.sleep(MIN_GAP - gap)
        _last_t[0] = time.time()
        req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept-Encoding": "identity"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            html = resp.read().decode("utf-8", "replace")
        tot, n = sum_cover(html)
        if tot > 0:
            return {"sh": tot, "shN": n, "shAccn": acc, "shFiled": r["filingDate"][i], "shForm": form, "shEnd": r["filingDate"][i]}
        return None
    return None


def alt_prices(syms, prices) -> dict:
    """두 번째 시세 출처(Nasdaq 공개 시세 · 키 없음 · 비공식). 실패하면 빈 값 → 경고 안 띄움."""
    out = {}
    for sym in syms:
        try:
            req = urllib.request.Request(f"https://api.nasdaq.com/api/quote/{sym}/info?assetclass=stocks", headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=10) as r:
                d = json.loads(r.read().decode("utf-8"))
            px = ((d.get("data") or {}).get("primaryData") or {}).get("lastSalePrice")
            v = float(str(px).replace("$", "").replace(",", "")) if px else None
            if v and v > 0:
                out[sym] = v
        except Exception:  # noqa: BLE001
            pass
        time.sleep(0.15)
    return out


def write_outputs(by: dict, alt: dict, prices: dict, as_of: str):
    data = {"as_of": as_of, "by": by, "px2": alt, "px2Src": "nasdaq", "px2At": as_of}
    OUT.write_text("/* SEC_VAL — scripts/sec_val.py 생성물. 주식 수·현금·투자·차입·매출TTM·OCF TTM(SEC XBRL) + 두 번째 시세. 수동 편집 금지. */\n"
                   "const SEC_VAL=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    # as-of: 값이 바뀐 것만 append
    try:
        last = json.loads(LAST.read_text())
    except (OSError, ValueError):
        last = {}
    lines = []
    for sym, o in sorted(by.items()):
        fields = [("sh", o.get("sh"), o.get("shEnd"), o.get("shFiled"), o.get("shAccn"), "sec:" + str(o.get("shSrc"))),
                  ("liq", (o.get("cash") or 0) + (o.get("sti") or 0) + (o.get("lti") or 0) if "cash" in o else None, o.get("end"), o.get("filed"), o.get("accn"), "sec"),
                  ("debt", o.get("debt"), o.get("end"), o.get("filed"), o.get("accn"), "sec"),
                  ("revTTM", o.get("rev"), o.get("revEnd"), None, o.get("revAccn"), "sec"),
                  ("ocfTTM", o.get("ocf"), o.get("ocfEnd"), None, o.get("ocfAccn"), "sec")]  # 시총은 sh × 시세라 따로 남기지 않음
        for f, v, end, filed, accn, src in fields:
            if v is None:
                continue
            k = f"{sym}.{f}"
            if last.get(k) == v:
                continue
            last[k] = v
            row = {"d": as_of, "s": sym, "f": f, "v": v, "src": src, "end": end, "accn": accn}
            if filed:
                row["filed"] = filed
            lines.append(json.dumps(row, separators=(",", ":")))
    if lines:
        ASOF.mkdir(parents=True, exist_ok=True)
        with open(ASOF / f"{as_of}.jsonl", "a", encoding="utf-8") as fh:
            fh.write("\n".join(lines) + "\n")
    LAST.parent.mkdir(parents=True, exist_ok=True)
    LAST.write_text(json.dumps(last, separators=(",", ":")))
    return len(lines)


def main():
    cached = "--cached" in sys.argv
    ua = (os.environ.get("SEC_UA") or "").strip()
    if not ua:
        cached = True
    prices = us_symbols()
    try:
        cache = json.loads(CACHE.read_text())
    except (OSError, ValueError):
        cache = {"cik": {}, "facts": {}}
    if not cached:
        try:
            tick = http_json("https://www.sec.gov/files/company_tickers.json", ua)
            cache["cik"] = {v["ticker"].upper().replace("-", "."): int(v["cik_str"]) for v in tick.values()}
        except Exception as e:  # noqa: BLE001
            print(f"[sec_val] WARN ticker map: {e} — 캐시 사용", file=sys.stderr)
        for sym in sorted(prices):
            cik = cache["cik"].get(sym)
            if not cik:
                continue
            try:
                sl = slim(http_json(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{cik:010d}.json", ua))
                dei = sl["dei"].get("sh") or []
                e = max((r["end"] for r in dei), default="")
                if not e or (date.today() - _d(e)).days > SH_FRESH_DAYS:
                    try:
                        sl["cover"] = cover_ixbrl(cik, ua)
                    except Exception as ce:  # noqa: BLE001
                        print(f"[sec_val] WARN {sym} cover: {ce}", file=sys.stderr)
                cache["facts"][sym] = sl
            except Exception as e:  # noqa: BLE001
                print(f"[sec_val] WARN {sym}: {e} — 이전 값 유지", file=sys.stderr)
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        CACHE.write_text(json.dumps(cache, separators=(",", ":")))
    by = {}
    for sym, s in cache.get("facts", {}).items():
        if sym not in prices:
            continue
        o = compute(s, sym)
        if o:
            o["cik"] = cache["cik"].get(sym)
            by[sym] = o
    if not by:  # 캐시도 없고 받은 것도 없음 → 마지막 저장본(src/sec_val.js) 그대로
        print("[sec_val] 새 값 없음 — 마지막 저장본 유지", file=sys.stderr)
        return
    alt = {} if cached else alt_prices(sorted(by), prices)
    if cached and OUT.exists():  # 캐시 모드: 이전 두 번째 시세 유지
        m = re.search(r"const SEC_VAL=(\{.*\});", OUT.read_text(encoding="utf-8"))
        if m:
            alt = json.loads(m.group(1)).get("px2") or {}
    n = write_outputs(by, alt, prices, date.today().isoformat())
    print(f"[sec_val] {len(by)} 종목 · 두 번째 시세 {len(alt)} · as-of +{n}줄 → {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
