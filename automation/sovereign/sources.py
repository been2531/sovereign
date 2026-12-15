#!/usr/bin/env python3
"""상장사 우주(universe)와 재무 사실(facts)을 무료 공식·공개 소스에서 모은다.

소스 우선순위
- 미국 재무: SEC XBRL companyfacts(1차, CI에서 사용) → 막히면 Nasdaq 재무 API + Yahoo 주식수
- 미국 우주: SEC company_tickers_exchange(1차) → 막히면 Nasdaq 스크리너(시총 포함)
- 한국 우주: 네이버 증권 시총 목록(KOSPI·KOSDAQ 전체)
- 한국 재무: 네이버 분기 재무(매출·영업이익·부채비율). 영업현금흐름은 DART 키가 있을 때만.
- 공시 본문: SEC 10-Q/10-K (계속기업·단일고객·PoR·ATM 문구 스캔)

파서는 순수 함수로 분리해 두어 네트워크 없이 시험한다.
"""
from __future__ import annotations

import io
import json
import os
import re
import time
import xml.etree.ElementTree as ET
import zipfile
from datetime import date
from typing import Any

from . import http

SEC = "https://data.sec.gov"
SEC_WWW = "https://www.sec.gov"
NASDAQ = "https://api.nasdaq.com"
YAHOO = "https://query1.finance.yahoo.com"
NAVER = "https://m.stock.naver.com"
DART = "https://opendart.fss.or.kr"

UA = os.environ.get("SEC_UA") or http.DEFAULT_UA


class SourceUnavailable(RuntimeError):
    """그 소스가 이 환경에서 막혔거나 키가 없음. 다른 소스로 넘어간다."""


# ────────────────────────────────────────────────────────────── 미국: 우주

def parse_sec_tickers(payload: dict) -> list[dict]:
    """company_tickers_exchange.json → [{cik,ticker,name,exchange}]"""
    out = []
    fields = payload.get("fields") or []
    for row in payload.get("data") or []:
        rec = dict(zip(fields, row))
        tk = (rec.get("ticker") or "").strip().upper()
        if not tk:
            continue
        out.append({
            "ticker": tk,
            "name": (rec.get("name") or "").strip(),
            "cik": int(rec.get("cik") or 0),
            "exchange": (rec.get("exchange") or "").strip(),
            "market": "US",
        })
    return out


def sec_tickers() -> list[dict]:
    try:
        data = http.fetch_json(
            f"{SEC_WWW}/files/company_tickers_exchange.json", ua=UA, cache_ttl=86400
        )
    except http.FetchError as e:
        raise SourceUnavailable(f"SEC tickers: {e}") from e
    return parse_sec_tickers(data)


def parse_nasdaq_universe(payload: dict) -> list[dict]:
    rows = (((payload or {}).get("data") or {}).get("table") or {}).get("rows") or []
    out = []
    for r in rows:
        sym = (r.get("symbol") or "").strip().upper()
        if not sym:
            continue
        out.append({
            "ticker": sym,
            "name": (r.get("name") or "").strip(),
            "market": "US",
            "price": _num(r.get("lastsale"), money=True),
            "market_cap": _num(r.get("marketCap")),
            # 업종 문구를 버리지 않는다 — 스크리너 태그가 이름만 보면
            # 반도체 대장주를 놓친다(2026-12-12 병목 레인).
            "sector": (r.get("sector") or "").strip(),
            "industry": (r.get("industry") or "").strip(),
        })
    return out


def nasdaq_universe() -> list[dict]:
    try:
        data = http.fetch_json(
            f"{NASDAQ}/api/screener/stocks?tableonly=true&limit=10000&offset=0",
            headers={"Accept": "application/json"}, cache_ttl=21600,
        )
    except http.FetchError as e:
        raise SourceUnavailable(f"nasdaq universe: {e}") from e
    rows = parse_nasdaq_universe(data)
    if not rows:
        raise SourceUnavailable("nasdaq universe: empty")
    return rows


def us_universe() -> tuple[list[dict], str]:
    """(목록, 출처). SEC가 막히면 Nasdaq으로 내려간다."""
    try:
        rows = sec_tickers()
        caps = {r["ticker"]: r for r in (nasdaq_universe_safe() or [])}
        for r in rows:
            c = caps.get(r["ticker"])
            if c:
                r["market_cap"] = c.get("market_cap")
                r["price"] = c.get("price")
                if c.get("industry"):
                    r["industry"] = c["industry"]
                if c.get("sector"):
                    r["sector"] = c["sector"]
        return rows, "sec+nasdaq"
    except SourceUnavailable:
        return nasdaq_universe(), "nasdaq"


def nasdaq_universe_safe() -> list[dict]:
    try:
        return nasdaq_universe()
    except SourceUnavailable:
        return []


# ────────────────────────────────────────────────────────────── 미국: 재무

def _num(v: Any, *, money: bool = False) -> float | None:
    """'$1,234.5', '1,234', '12.3%', '-' → float"""
    if v is None:
        return None
    if isinstance(v, (int, float)):
        return float(v)
    s = str(v).strip()
    if s in {"", "-", "--", "N/A", "n/a"}:
        return None
    s = s.replace("$", "").replace(",", "").replace("%", "")
    try:
        return float(s)
    except ValueError:
        return None


def _days(start: str | None, end: str | None) -> int | None:
    if not start or not end:
        return None
    try:
        a = date.fromisoformat(start[:10])
        b = date.fromisoformat(end[:10])
    except ValueError:
        return None
    return (b - a).days


def parse_nasdaq_financials(payload: dict, ticker: str, *, units: float = 1_000.0) -> dict:
    """Nasdaq 재무 표(천 달러) → 표준 facts.

    rows: value1=항목, value2..=기간별 값(최신 먼저). headers에 기간이 있다.
    """
    data = (payload or {}).get("data") or {}
    inc = data.get("incomeStatementTable") or {}
    bal = data.get("balanceSheetTable") or {}
    cfs = data.get("cashFlowTable") or {}
    dates = [inc.get("headers", {}).get(f"value{i}") for i in range(2, 7)]

    def rows_of(tab):
        return {r.get("value1"): [r.get(f"value{i}") for i in range(2, 7)] for r in tab.get("rows") or []}

    I, B, C = rows_of(inc), rows_of(bal), rows_of(cfs)

    def series(table, label):
        vals = table.get(label) or []
        out = []
        for i, raw in enumerate(vals):
            if i >= len(dates) or not dates[i]:
                continue
            v = _num(raw)
            if v is None:
                continue
            out.append({"period": _us_date(dates[i]), "val": v * units})
        return list(reversed(out))

    facts = {
        "ticker": ticker,
        "market": "US",
        "as_of": _us_date(dates[0]) if dates else None,
        "revenue_q": series(I, "Total Revenue"),
        "gross_profit_q": series(I, "Gross Profit"),
        "operating_income_q": series(I, "Operating Income"),
        "net_income_q": series(I, "Net Income"),
        "ocf_q": series(C, "Net Cash Flow-Operating"),
        "capex_q": series(C, "Capital Expenditures"),
        # Nasdaq 표에는 SBC·영업권 손상 항목이 없다. 빈 리스트=미확인으로
        # 남겨 scorer가 needs_review로 올리게 한다(0으로 채우지 않는다).
        "sbc_q": [],
        "goodwill_impairment_q": [],
        "stock_issued_q": series(C, "Sale and Purchase of Stock"),
        "depreciation_q": series(C, "Depreciation"),
        "cash_series": series(B, "Cash and Cash Equivalents"),
        "st_investments_series": series(B, "Short-Term Investments"),
        "short_term_debt_series": series(B, "Short-Term Debt / Current Portion of Long-Term Debt"),
        "long_term_debt_series": series(B, "Long-Term Debt"),
        "facts_source": ["nasdaq_financials"],
    }
    facts["cash"] = _last(facts["cash_series"]) + (_last(facts["st_investments_series"]) or 0.0)
    facts["cash_and_sti"] = facts["cash"]
    facts["short_term_debt"] = _last(facts["short_term_debt_series"]) or 0.0
    facts["total_debt"] = facts["short_term_debt"] + (_last(facts["long_term_debt_series"]) or 0.0)
    facts["stock_issued_12m"] = sum(x["val"] for x in facts["stock_issued_q"])
    op = sum(x["val"] for x in facts["operating_income_q"][-4:]) or None
    dep = sum(x["val"] for x in facts["depreciation_q"][-4:]) or 0.0
    facts["ebitda"] = (op + dep) if op is not None else None
    return facts


def _us_date(s: str) -> str:
    s = (s or "").strip()
    m = re.fullmatch(r"(\d{1,2})/(\d{1,2})/(\d{4})", s)
    if m:
        return f"{m.group(3)}-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
    return s[:10]


def _last(series: list[dict]) -> float | None:
    return series[-1]["val"] if series else None


def nasdaq_financials(ticker: str, *, quarterly: bool = True) -> dict:
    freq = 2 if quarterly else 1
    try:
        data = http.fetch_json(
            f"{NASDAQ}/api/company/{ticker}/financials?frequency={freq}",
            headers={"Accept": "application/json"}, cache_ttl=21600,
        )
    except http.FetchError as e:
        raise SourceUnavailable(f"nasdaq financials {ticker}: {e}") from e
    if not ((data or {}).get("data") or {}).get("incomeStatementTable"):
        raise SourceUnavailable(f"nasdaq financials {ticker}: empty")
    return parse_nasdaq_financials(data, ticker)


def parse_yahoo_shares(payload: dict, ticker: str) -> list[dict]:
    res = ((payload or {}).get("timeseries") or {}).get("result") or []
    for item in res:
        arr = item.get("quarterlyOrdinarySharesNumber") or []
        out = []
        for x in arr:
            if not isinstance(x, dict):
                continue
            raw = ((x.get("reportedValue") or {}) or {}).get("raw")
            if raw is None or not x.get("asOfDate"):
                continue
            out.append({"period": x["asOfDate"][:10], "val": float(raw)})
        if out:
            return sorted(out, key=lambda z: z["period"])
    return []


_YAHOO_BLOCK_UNTIL = 0.0


def yahoo_blocked() -> bool:
    import time

    return time.time() < _YAHOO_BLOCK_UNTIL


def yahoo_shares(ticker: str) -> list[dict]:
    types = "quarterlyOrdinarySharesNumber"
    if yahoo_blocked():
        raise SourceUnavailable("yahoo shares: 쿨다운(429)")
    url = (f"{YAHOO}/ws/fundamentals-timeseries/v1/finance/timeseries/{ticker}"
           f"?symbol={ticker}&type={types}&period1=1640995200&period2=1893456000")
    try:
        data = http.fetch_json(url, headers={"Accept": "application/json"}, cache_ttl=86400, retries=1)
    except http.FetchError as e:
        global _YAHOO_BLOCK_UNTIL
        if e.status == 429:
            import time
            _YAHOO_BLOCK_UNTIL = time.time() + 900
        raise SourceUnavailable(f"yahoo shares {ticker}: {e}") from e
    return parse_yahoo_shares(data, ticker)


def nasdaq_profile(ticker: str) -> dict:
    """회사 업종 문구. 이름만으로는 안 잡히는 섹터 태그를 보강한다."""
    try:
        data = http.fetch_json(f"{NASDAQ}/api/quote/{ticker}/summary?assetclass=stocks",
                               headers={"Accept": "application/json"}, cache_ttl=86400)
    except http.FetchError:
        return {}
    sd = ((data or {}).get("data") or {}).get("summaryData") or {}
    return {
        "sector": (sd.get("Sector") or {}).get("value") or "",
        "industry": (sd.get("Industry") or {}).get("value") or "",
        "market_cap": _num((sd.get("MarketCap") or {}).get("value")),
    }


def yahoo_price(ticker: str) -> float | None:
    url = f"{YAHOO}/v8/finance/chart/{ticker}?range=5d&interval=1d"
    try:
        data = http.fetch_json(url, headers={"Accept": "application/json"}, cache_ttl=1800)
        meta = data["chart"]["result"][0]["meta"]
        return float(meta.get("regularMarketPrice"))
    except Exception:
        return None


# SEC XBRL 태그 후보. 위에서부터 먼저 잡히는 값을 쓴다.
T_REV = ["RevenueFromContractWithCustomerExcludingAssessedTax", "RevenueFromContractWithCustomerIncludingAssessedTax",
         "Revenues", "SalesRevenueNet", "SalesRevenueGoodsNet"]
T_GP = ["GrossProfit"]
# 매출총이익 태그를 따로 주지 않고 매출 - 매출원가만 공시하는 회사가 많다
# (VRT·CDNS·GEV·KTOS·MP 등). 태그가 없으면 이 원가 태그로 총이익을 계산한다.
T_COGS = ["CostOfGoodsAndServicesSold", "CostOfRevenue", "CostOfGoodsSold",
          "CostOfServices", "CostOfGoodsAndServiceExcludingDepreciationDepletionAndAmortization"]
T_OI = ["OperatingIncomeLoss"]
T_NI = ["NetIncomeLoss", "ProfitLoss"]
T_OCF = ["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"]
T_CAPEX = ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"]
T_CASH = ["CashAndCashEquivalentsAtCarryingValue"]
T_STI = ["ShortTermInvestments", "MarketableSecuritiesCurrent", "CashCashEquivalentsAndShortTermInvestments"]
T_STD = ["ShortTermBorrowings", "LongTermDebtCurrent", "DebtCurrent"]
T_LTD = ["LongTermDebtNoncurrent", "LongTermDebt", "ConvertibleNotesPayableNoncurrent"]
# 수주잔고(RPO): 시점 잔액이라 _instant()로 읽는다. 태그가 없는 회사가 많아
# 시리즈가 비면 미확인으로 남는다(0으로 채우지 않는다).
T_RPO = ["RemainingPerformanceObligation", "RevenueRemainingPerformanceObligation",
         "RemainingPerformanceObligations"]
# 2026-12-14 5단계 보완 규칙: SBC(③ 본진 진입·② 희석)와 영업권 손상(②㉢).
# 태그가 없으면 빈 리스트로 남긴다 — 0으로 채우면 '손상 없음·SBC 없음'으로
# 지어내는 것이 되므로, scorer가 미확인(needs_review)으로 처리한다.
T_SBC = ["ShareBasedCompensation"]
T_GOODWILL_IMPAIRMENT = ["GoodwillImpairmentLoss"]


CURRENCY_UNITS = ("USD", "EUR", "KRW")


def reporting_unit(facts: dict) -> str:
    """보고 통화 — 매출 태그에 실제로 들어 있는 단위(USD → EUR → KRW 순).

    외국 기업(20-F)은 유로로 보고한다(ASML). 예전에는 USD만 읽어 매출·마진이
    통째로 비었다(2026-12-11).
    """
    gaap = (facts.get("facts") or {}).get("us-gaap") or {}
    for tag in T_REV:
        node = gaap.get(tag) or {}
        units = (node.get("units") or {})
        for cur in CURRENCY_UNITS:
            if units.get(cur):
                return cur
    return "USD"


def _unit_rows(facts: dict, tags: list[str], unit: str = "USD") -> list[dict]:
    gaap = (facts.get("facts") or {}).get("us-gaap") or {}
    rows = []
    for tag in tags:
        node = gaap.get(tag)
        if not node:
            continue
        for row in (node.get("units") or {}).get(unit, []) or []:
            if row.get("val") is None or not row.get("end"):
                continue
            rows.append({
                "tag": tag, "start": row.get("start"), "end": row["end"][:10],
                "val": float(row["val"]), "form": row.get("form"),
                "filed": (row.get("filed") or "")[:10], "fy": row.get("fy"), "fp": row.get("fp"),
            })
    return rows


def _quarterly(rows: list[dict]) -> list[dict]:
    """80~100일 구간만 분기로 인정. 같은 기간은 가장 늦게 접수된 값."""
    best: dict[str, dict] = {}
    for r in rows:
        d = _days(r.get("start"), r["end"])
        if d is None or not 75 <= d <= 105:
            continue
        cur = best.get(r["end"])
        if cur is None or (r.get("filed") or "") > (cur.get("filed") or ""):
            best[r["end"]] = {"period": r["end"], "val": r["val"]}
    return [best[k] for k in sorted(best)]


def _ytd(rows: list[dict]) -> dict | None:
    cand = []
    for r in rows:
        d = _days(r.get("start"), r["end"])
        if d is not None and 240 <= d <= 290:
            cand.append(r)
    if not cand:
        return None
    cand.sort(key=lambda r: (r["end"], r.get("filed") or ""))
    r = cand[-1]
    return {"period": r["end"], "val": r["val"], "days": _days(r["start"], r["end"])}


def _instant(rows: list[dict]) -> list[dict]:
    best: dict[str, dict] = {}
    for r in rows:
        if r.get("start"):
            continue
        cur = best.get(r["end"])
        if cur is None or (r.get("filed") or "") > (cur.get("filed") or ""):
            best[r["end"]] = {"period": r["end"], "val": r["val"]}
    return [best[k] for k in sorted(best)]


def derive_gross_profit(rev_q: list[dict], cogs_q: list[dict]) -> list[dict]:
    """매출 - 매출원가로 분기 매출총이익을 계산한다(GrossProfit 태그가 없을 때).

    같은 기간(end)의 원가가 있을 때만 만든다. 원가가 매출보다 크면 그대로 음수
    총이익이 된다(지어내지 않는다).
    """
    cost = {r["period"]: r["val"] for r in (cogs_q or []) if r.get("period")}
    out = []
    for r in rev_q or []:
        c = cost.get(r.get("period"))
        if c is None or r.get("val") is None:
            continue
        out.append({"period": r["period"], "val": float(r["val"]) - float(c)})
    return out


def parse_sec_companyfacts(cik: int, payload: dict) -> dict:
    facts = payload or {}
    unit = reporting_unit(facts)
    rev_rows = _unit_rows(facts, T_REV, unit)
    rev_q = _quarterly(rev_rows)
    gp_q = _quarterly(_unit_rows(facts, T_GP, unit))
    gp_basis = "GrossProfit 태그"
    if not gp_q:
        gp_q = derive_gross_profit(rev_q, _quarterly(_unit_rows(facts, T_COGS, unit)))
        if gp_q:
            gp_basis = "매출 - 매출원가(계산)"
    facts_out = {
        "ticker": "",  # 호출자가 채운다
        "cik": cik,
        "market": "US",
        "as_of": None,
        "revenue_q": rev_q,
        "gross_profit_q": gp_q,
        "gross_profit_basis": gp_basis,
        "operating_income_q": _quarterly(_unit_rows(facts, T_OI, unit)),
        "net_income_q": _quarterly(_unit_rows(facts, T_NI, unit)),
        "ocf_q": _quarterly(_unit_rows(facts, T_OCF, unit)),
        "capex_q": _quarterly(_unit_rows(facts, T_CAPEX, unit)),
        # SBC·영업권 손상 분기 시계열(2026-12-14). 없으면 빈 리스트=미확인.
        "sbc_q": _quarterly(_unit_rows(facts, T_SBC, unit)),
        "goodwill_impairment_q": _quarterly(_unit_rows(facts, T_GOODWILL_IMPAIRMENT, unit)),
        "currency": unit,
        # 수주잔고(RPO) 시계열 — 감사 후속 5번. 태그가 없는 회사는 빈 리스트다.
        "backlog_series": _instant(_unit_rows(facts, T_RPO, unit)),
        "facts_source": ["sec_companyfacts"],
    }
    ocf_ytd = _ytd(_unit_rows(facts, T_OCF, unit))
    if ocf_ytd:
        facts_out["ocf_ytd"] = ocf_ytd

    # 연간 매출(작년 대비 성장률용)
    annual = []
    for r in rev_rows:
        d = _days(r.get("start"), r["end"])
        if d is not None and 350 <= d <= 380:
            annual.append({"period": r["end"], "val": r["val"]})
    annual = sorted({a["period"]: a for a in annual}.values(), key=lambda z: z["period"])
    if annual:
        facts_out["revenue_fy"] = annual[-1]["val"]
        facts_out["revenue_fy_prev"] = annual[-2]["val"] if len(annual) > 1 else None
    # 연간만 공시하는 외국 기업(20-F)은 분기 총이익이 없다. 연간 총이익을 남겨
    # 마진 계산이 연간 기준으로라도 되게 한다.
    annual_gp = []
    for r in _unit_rows(facts, T_GP, unit):
        d = _days(r.get("start"), r["end"])
        if d is not None and 350 <= d <= 380:
            annual_gp.append({"period": r["end"], "val": r["val"]})
    annual_gp = sorted({a["period"]: a for a in annual_gp}.values(), key=lambda z: z["period"])
    if annual_gp:
        facts_out["gross_profit_fy"] = annual_gp[-1]["val"]
    # 연간 영업현금흐름 — 분기만 있는 회사는 ocf_q·ocf_ytd로 본다. 20-F는 연간뿐이다.
    annual_ocf = []
    for r in _unit_rows(facts, T_OCF, unit):
        d = _days(r.get("start"), r["end"])
        if d is not None and 350 <= d <= 380:
            annual_ocf.append({"period": r["end"], "val": r["val"]})
    annual_ocf = sorted({a["period"]: a for a in annual_ocf}.values(), key=lambda z: z["period"])
    if annual_ocf:
        facts_out["ocf_fy"] = annual_ocf[-1]["val"]

    def last_instant(tags, unit=unit):
        s = _instant(_unit_rows(facts, tags, unit))
        return s[-1]["val"] if s else None

    cash = last_instant(T_CASH) or last_instant(["CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"]) or 0.0
    sti = last_instant(T_STI) or 0.0
    facts_out["cash"] = cash + sti
    facts_out["cash_and_sti"] = facts_out["cash"]
    facts_out["short_term_debt"] = last_instant(T_STD) or 0.0
    facts_out["total_debt"] = (last_instant(T_LTD) or 0.0) + facts_out["short_term_debt"]
    facts_out["stock_issued_12m"] = 0.0

    # 발행주식수: dei 표지 → 없으면 us-gaap
    dei = ((facts.get("facts") or {}).get("dei") or {}).get("EntityCommonStockSharesOutstanding")
    shares = []
    if dei:
        for row in (dei.get("units") or {}).get("shares", []) or []:
            if row.get("val") is not None and row.get("end"):
                shares.append({"period": row["end"][:10], "val": float(row["val"]),
                               "filed": (row.get("filed") or "")[:10]})
    gaap_sh = _instant(_unit_rows(facts, ["CommonStockSharesOutstanding", "CommonStockSharesIssued"], "shares"))
    if not shares:
        shares = [{"period": s["period"], "val": s["val"], "filed": ""} for s in gaap_sh]
    shares.sort(key=lambda z: (z["period"], z.get("filed") or ""))
    facts_out["shares_series"] = shares[-8:]
    facts_out["shares"] = shares[-1]["val"] if shares else None
    if facts_out["as_of"] is None:
        latest = [s["period"] for s in facts_out["revenue_q"]] or [s["period"] for s in shares]
        facts_out["as_of"] = latest[-1] if latest else None
    return facts_out


def sec_companyfacts(cik: int) -> dict:
    url = f"{SEC}/api/xbrl/companyfacts/CIK{cik:010d}.json"
    try:
        data = http.fetch_json(url, ua=UA, cache_ttl=21600)
    except http.FetchError as e:
        raise SourceUnavailable(f"sec companyfacts {cik}: {e}") from e
    return parse_sec_companyfacts(cik, data)


def parse_sec_frames(payload: dict) -> dict[str, float]:
    """frames → {cik: 값}. 한 번의 요청으로 시장 전체 매출을 받는다."""
    out = {}
    for row in (payload or {}).get("data") or []:
        cik = row.get("cik")
        if cik and row.get("val") is not None:
            out[str(int(cik))] = float(row["val"])
    return out


def sec_frame(concept: str, period: str, unit: str = "USD") -> dict[str, float]:
    url = f"{SEC}/api/xbrl/frames/us-gaap/{concept}/{unit}/{period}.json"
    try:
        return parse_sec_frames(http.fetch_json(url, ua=UA, cache_ttl=21600))
    except http.FetchError as e:
        raise SourceUnavailable(f"sec frame {concept}/{period}: {e}") from e


# ────────────────────────────────────────────────────────────── 공시 본문 스캔

GOING_CONCERN = re.compile(r"substantial doubt", re.I)
POR = re.compile(
    r"program(?:me)? of record|full[- ]rate production|firm[- ]fixed[- ]price|"
    r"indefinite[- ]delivery|production award|definitive agreement|purchase order|"
    r"low[- ]rate initial production|LRIP|contract award", re.I)
# 'definitive agreement'는 공급·협력 계약이면 PoR 신호지만, 인수·매각 계약이면
# 정부·산업 검증이 아니다. WS(Worthington Steel) 10-Q의 'definitive agreement to
# sell its Becker operations'가 PoR로 잡혀 4단계·gov 확인이 되던 오탐을 막는다.
MA_RX = re.compile(r"acquir|merger|to sell|divest|disposition|purchase of|sale of|sell its", re.I)
ATM = re.compile(r"at[- ]the[- ]market|shelf registration|S-3ASR|S-3 registration", re.I)
LOCKUP = re.compile(r"lock[- ]up", re.I)
# 단일 고객 비중 — '��� 고객'을 콕 집은 문장만 센다.
# 예전 정규식은 "X% of revenues ... customer" 꼴이면 무엇이든 잡아, 지리·매출 인식
# 문장이 단일 고객 50%↑ 하드 컷으로 둔갑했다(2026-12-11 실측):
#   PLTR "...81% of our revenue from customers in the United States" → 81%
#   POWL "...transferred to customers over time accounted for 96% of revenues" → 96%
#   MTSI "Sales to customers located outside the U.S. accounted for 61.9%" → 61.9%
# 그래서 one/a single/largest customer·client 주어가 있는 문장만 인정한다.
CONC_ONE = re.compile(
    r"(?:one|a single|single|our largest|its largest|largest)\s+(?:customer|client|distributor|reseller)"
    r"[^.]{0,120}?(?:accounted for|represented|comprised|generated|was|were)\s+"
    r"(?:approximately\s+|about\s+|roughly\s+)?(\d{1,3}(?:\.\d+)?)\s*%", re.I)
CONC_OF_ONE = re.compile(
    r"(\d{1,3}(?:\.\d+)?)\s*%[^.]{0,80}?(?:of\s+(?:our\s+|total\s+|consolidated\s+)?(?:net\s+)?revenues?)"
    r"[^.]{0,60}?(?:from|to|with)\s+(?:one|a single)\s+(?:customer|client)", re.I)
CONC_LETTER = re.compile(
    r"\bcustomer\s+(?:a|b|c|no\.?\s*\d+|\d+)\b[^.]{0,80}?"
    r"(?:accounted for|represented)\s+(?:approximately\s+)?(\d{1,3}(?:\.\d+)?)\s*%", re.I)
CONC_NONE = re.compile(r"no\s+(?:single\s+)?customer[^.]{0,80}?(?:more than|greater than)\s+(\d{1,3})\s*%", re.I)
CONC_RX = (CONC_ONE, CONC_OF_ONE, CONC_LETTER)


def customer_concentration_with_quote(text: str) -> tuple[float | None, str | None]:
    """(단일 고객 비중(%) 최댓값, 그 문장의 원문 인용). 없으면 (None, None).

    2026-12-14 ⑤ 요약 금지: 하드 컷 사유는 요약이 아니라 10-K 원문 문장
    (customer_quote)으로 남긴다. 'no single customer accounted for more
    than 10%'는 상한값(10)과 그 문장을 함께 남긴다. 지리·부문·매출 인식
    문장은 위 패턴에 걸리지 않아 하드 컷을 만들지 않는다.
    """
    best: float | None = None
    quote: str | None = None
    for sent in re.split(r"(?<=[.;])\s+|\n+", text or ""):
        if "customer" not in sent.lower() and "client" not in sent.lower():
            continue
        for rx in CONC_RX:
            for m in rx.finditer(sent):
                try:
                    v = float(m.group(1))
                except (TypeError, ValueError):
                    continue
                if 0 < v <= 100 and (best is None or v > best):
                    best = v
                    quote = re.sub(r"\s+", " ", sent.strip())[:400]
    if best is None:
        m = CONC_NONE.search(text or "")
        if m:
            best = float(m.group(1))
            start = max(0, m.start() - 200)
            seg = (text or "")[start:m.end() + 200]
            quote = re.sub(r"\s+", " ", seg.strip())[:400]
    return best, quote


def customer_concentration(text: str) -> float | None:
    """단일 고객 비중(%) 최댓값. '한 고객'을 집은 문장이 없으면 None."""
    return customer_concentration_with_quote(text)[0]


# 정부·국방 매출 비중 문장 — 고객 비중과 별도 필드로만 뽑는다(⑤ 요약 금지).
# 부문(segment) 비중도 따로 뽑아 고객·정부 비중으로 바꿔 쓰지 않는다.
GOV_SHARE_RX = (
    re.compile(
        r"(?:revenues?|sales)\s+(?:from|to)\s+(?:the\s+)?(?:u\.?s\.?\s+)?"
        r"(?:government|department of defense|dod|federal government)"
        r"[^.]{0,100}?(?:accounted for|represented|comprised|were|was)\s+"
        r"(?:approximately\s+|about\s+)?(\d{1,3}(?:\.\d+)?)\s*%", re.I),
    re.compile(
        r"(\d{1,3}(?:\.\d+)?)\s*%\s+of\s+(?:our\s+|total\s+|consolidated\s+)?(?:net\s+)?revenues?"
        r"[^.]{0,80}?(?:from|to)\s+(?:the\s+)?(?:u\.?s\.?\s+)?"
        r"(?:government|department of defense|dod|federal government)", re.I),
    re.compile(
        r"(?:government|defense)\s+(?:contracts?|sales|revenues?|programs?)"
        r"[^.]{0,80}?(?:accounted for|represented|comprised)\s+"
        r"(?:approximately\s+|about\s+)?(\d{1,3}(?:\.\d+)?)\s*%", re.I),
)
SEGMENT_SHARE_RX = re.compile(
    r"([A-Za-z][A-Za-z&/\- ]{1,40}?\ssegment)\b[^.]{0,100}?"
    r"(?:accounted for|represented|comprised)\s+"
    r"(?:approximately\s+|about\s+)?(\d{1,3}(?:\.\d+)?)\s*%", re.I)


def _sentence_around(text: str, start: int, end: int) -> str:
    """매칭을 포함한 문장 원문. 'U.S. government'처럼 약어 마침표가 문장
    안에 있어 단순 문장 분리로는 쪼개지므로, 매칭 양쪽의 '. ' 경계로 자른다."""
    lo = text.rfind(". ", 0, start)
    lo = 0 if lo < 0 else lo + 2
    hi = text.find(". ", end)
    hi = len(text) if hi < 0 else hi + 1
    return re.sub(r"\s+", " ", text[lo:hi].strip())[:400]


def _share_with_quote(text: str, patterns) -> tuple[float | None, str | None]:
    best: float | None = None
    quote: str | None = None
    for rx in patterns:
        for m in rx.finditer(text or ""):
            try:
                v = float(m.group(m.lastindex or 1))
            except (TypeError, ValueError):
                continue
            if 0 < v <= 100 and (best is None or v > best):
                best = v
                quote = _sentence_around(text, m.start(), m.end())
    return best, quote


def government_share(text: str) -> tuple[float | None, str | None]:
    """(정부·국방 매출 비중(%), 원문 인용). 문장이 없으면 (None, None)."""
    return _share_with_quote(text, GOV_SHARE_RX)


def segment_share(text: str) -> tuple[float | None, str | None]:
    """(부문 매출 비중(%) 최댓값, 원문 인용). 고객 비중으로 쓰지 않는다."""
    best: float | None = None
    quote: str | None = None
    for m in SEGMENT_SHARE_RX.finditer(text or ""):
        try:
            v = float(m.group(2))
        except (TypeError, ValueError):
            continue
        if 0 < v <= 100 and (best is None or v > best):
            best = v
            quote = _sentence_around(text, m.start(), m.end())
    return best, quote

# 수주잔고·ATM 잔여 한도: "$1,234 million" 형태의 금액을 키워드 근처에서 찾는다.
# 금액 뒤 단위(million/billion/thousand)가 없으면 달러 그대로 본다.
_MONEY = re.compile(r"\$\s*([\d,]+(?:\.\d+)?)\s*(billion|million|thousand)?", re.I)
_MONEY_MULT = {"billion": 1e9, "million": 1e6, "thousand": 1e3}
BACKLOG_KW = re.compile(r"backlog|remaining performance obligations?|\bRPO\b", re.I)
# 수주잔고 금액은 문장 안에서 'backlog (of|was) $X' 또는 '$X backlog' 꼴만 잡는다.
# 160자 창에서 아무 금액이나 집으면 재무제표의 현금·매출채권 숫자가 잔고로 둔갑한다
# (2026-12-10 재판정에서 40/40이 잔고 확인으로 잡히던 결함).
BACKLOG_AMT = re.compile(
    r"(?:backlog|remaining performance obligations?|\bRPO\b)\s*"
    r"(?:of|was|were|is|totaled|totaling|stood at|approximately|was approximately)?\s*"
    r"\$?\s*([\d][\d,.]*)\s*(million|billion|thousand|trillion)?", re.I)
BACKLOG_PRE = re.compile(
    r"\$\s*([\d][\d,.]*)\s*(million|billion|thousand|trillion)?\s*(?:of|in)?\s*"
    r"(?:total\s+)?(?:backlog|remaining performance obligations?|\bRPO\b)", re.I)
ATM_REMAIN_KW = re.compile(r"at[- ]the[- ]market|ATM\s+(?:offering|program|sales)", re.I)
REMAIN_KW = re.compile(r"remaining|available|aggregate.*offering price", re.I)


def _money_near(text: str, kw_rx: re.Pattern, *, window: int = 160,
                require_rx: re.Pattern | None = None) -> tuple[float | None, str | None]:
    """키워드 근처 window자 안에서 찾은 첫 금액(달러). 없으면 (None, None).

    금액이 키워드보다 앞에 오는 문장("$X of backlog")과 뒤에 오는 문장
    ("backlog of $X")을 둘 다 본다. 스니펫을 함께 돌려줘 사람이 다시 확인할 수 있게 한다.
    """
    for m in kw_rx.finditer(text):
        start = max(0, m.start() - window)
        end = min(len(text), m.end() + window)
        seg = text[start:end]
        if require_rx is not None and not require_rx.search(seg):
            continue
        mm = _MONEY.search(seg)
        if not mm:
            continue
        try:
            val = float(mm.group(1).replace(",", ""))
        except ValueError:
            continue
        mult = _MONEY_MULT.get((mm.group(2) or "").lower(), 1.0)
        snippet = re.sub(r"\s+", " ", seg.strip())
        return val * mult, snippet[:240]
    return None, None


def _backlog_amount(text: str) -> tuple[float | None, str | None]:
    """수주잔고 금액 — 문법이 맞는 문장만. 없으면 (None, None).

    단위가 없으면 달러로 보고, 100만 달러 미만은 잔고로 보지 않는다
    (재무제표의 소액 항목 오탐 방지). 1조 달러 초과도 버린다.
    """
    for rx in (BACKLOG_AMT, BACKLOG_PRE):
        for m in rx.finditer(text):
            try:
                val = float(m.group(1).replace(",", ""))
            except ValueError:
                continue
            mult = _MONEY_MULT.get((m.group(2) or "").lower(), 1.0)
            amount = val * mult
            if not (1_000_000 <= amount <= 1_000_000_000_000):
                continue
            # '(in thousands)' 표의 숫자는 단위를 곱해야 하는데 표 머리글과
            # 떨어져 있어 오독 위험이 크다. 잔고 확인으로 쓰지 않는다.
            if re.search(r"\(in (?:thousands|millions)\)",
                         text[max(0, m.start() - 140):m.start()], re.I):
                continue
            seg = text[max(0, m.start() - 80):m.end() + 80]
            return amount, re.sub(r"\s+", " ", seg.strip())[:240]
    return None, None


# 확정 funded 백로그 — 일반 backlog와 구분한다(②㉡·④). 'funded backlog'가
# 명시된 문장의 금액만 잡고 원문 인용을 함께 남긴다. 없으면 (None, None).
FUNDED_BACKLOG_AMT = re.compile(
    r"funded\s+backlog\s*(?:of|was|were|is|totaled|totaling|stood at|approximately|was approximately)?\s*"
    r"\$?\s*([\d][\d,.]*)\s*(million|billion|thousand|trillion)?", re.I)
FUNDED_BACKLOG_PRE = re.compile(
    r"\$\s*([\d][\d,.]*)\s*(million|billion|thousand|trillion)?\s*(?:of|in)?\s*"
    r"funded\s+backlog", re.I)


def _funded_backlog_amount(text: str) -> tuple[float | None, str | None]:
    for rx in (FUNDED_BACKLOG_AMT, FUNDED_BACKLOG_PRE):
        for m in rx.finditer(text):
            try:
                val = float(m.group(1).replace(",", ""))
            except ValueError:
                continue
            mult = _MONEY_MULT.get((m.group(2) or "").lower(), 1.0)
            amount = val * mult
            if not (1_000_000 <= amount <= 1_000_000_000_000):
                continue
            if re.search(r"\(in (?:thousands|millions)\)",
                         text[max(0, m.start() - 140):m.start()], re.I):
                continue
            seg = text[max(0, m.start() - 80):m.end() + 80]
            return amount, re.sub(r"\s+", " ", seg.strip())[:400]
    return None, None


def html_to_text(html: str) -> str:
    html = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", html)
    text = re.sub(r"(?s)<[^>]+>", " ", html)
    text = (text.replace("&nbsp;", " ").replace("&amp;", "&").replace("&#8217;", "'")
            .replace("&quot;", '"').replace("&lt;", "<").replace("&gt;", ">"))
    return re.sub(r"\s+", " ", text)


def scan_filing_text(raw: str) -> dict:
    """10-Q/10-K 본문에서 규칙에 쓰는 문구만 뽑는다. 판정은 사람이 다시 본다.

    감사 후속 5번: 수주잔고(backlog_usd)·ATM 잔여 한도(atm_remaining)도
    본문에서 뽑는다. 금액은 키워드 근처 첫 매칭 1건만 잡고 스니펫(basis)을
    함께 남긴다. 전기(前期) 잔고를 잡았을 수 있어 시계열 판단에는 쓰지 않고
    "잔고가 공시됐다"는 확인 여부와 하드 컷·상한(ATM) 계산에만 쓴다.
    감사 후속 4번: PoR 매칭 문구(por_signals)도 저장해 gov 축 근거로 남긴다.
    """
    text = html_to_text(raw) if "<" in raw[:2000] else re.sub(r"\s+", " ", raw)
    doubt = [m.start() for m in GOING_CONCERN.finditer(text)]
    gc = False
    for pos in doubt:
        window = text[max(0, pos - 40):pos].lower()
        if "no " in window or "without " in window or "no longer" in window:
            continue
        gc = True
        break
    top_customer, customer_quote = customer_concentration_with_quote(text)
    gov_share_pct, gov_share_quote = government_share(text)
    segment_share_pct, segment_share_quote = segment_share(text)
    funded_backlog_usd, funded_backlog_quote = _funded_backlog_amount(text)
    por_signals = []
    for m in POR.finditer(text):
        s = re.sub(r"\s+", " ", m.group(0)).strip().lower()
        if s == "definitive agreement" and MA_RX.search(text[max(0, m.start() - 160):m.end() + 160]):
            continue  # 인수·매각 계약 → PoR 아님
        if s and s not in por_signals:
            por_signals.append(s)
        if len(por_signals) >= 5:
            break
    backlog_usd, backlog_basis = _backlog_amount(text)
    atm_remaining, atm_basis = _money_near(text, ATM_REMAIN_KW, require_rx=REMAIN_KW)
    return {
        "going_concern_doubt": gc,
        "going_concern_mentions": len(doubt),
        "program_of_record": bool(por_signals),
        "por_signals": por_signals,
        "atm_or_shelf": bool(ATM.search(text)),
        "atm_remaining": atm_remaining,
        "atm_remaining_basis": atm_basis,
        "backlog_usd": backlog_usd,
        "backlog_basis": backlog_basis,
        "lockup_mentioned": bool(LOCKUP.search(text)),
        "top_customer_pct": top_customer,
        # 2026-12-14 ⑤: 원문 인용과 정부·부문 비중은 고객 비중과 분리해 남긴다.
        # 확인 안 된 값은 None이다(0·요약으로 채우지 않는다).
        "customer_quote": customer_quote,
        "gov_share_pct": gov_share_pct,
        "gov_share_quote": gov_share_quote,
        "segment_share_pct": segment_share_pct,
        "segment_share_quote": segment_share_quote,
        "funded_backlog_usd": funded_backlog_usd,
        "funded_backlog_quote": funded_backlog_quote,
        "text_chars": len(text),
        "text_scanned": True,
    }


def sec_latest_filing_text(cik: int, forms: tuple[str, ...] = ("10-Q", "10-K")) -> dict:
    """최신 정기보고서 본문을 받아 문구를 스캔한다."""
    try:
        sub = http.fetch_json(f"{SEC}/submissions/CIK{cik:010d}.json", ua=UA, cache_ttl=21600)
    except http.FetchError as e:
        raise SourceUnavailable(f"sec submissions {cik}: {e}") from e
    recent = (sub.get("filings") or {}).get("recent") or {}
    forms_l = recent.get("form") or []
    for i, form in enumerate(forms_l):
        if form in forms:
            accn = recent["accessionNumber"][i].replace("-", "")
            doc = recent["primaryDocument"][i]
            url = f"{SEC_WWW}/Archives/edgar/data/{cik}/{accn}/{doc}"
            try:
                raw = http.fetch_text(url, ua=UA, cache_ttl=86400)
            except http.FetchError as e:
                raise SourceUnavailable(f"sec filing {cik}: {e}") from e
            flags = scan_filing_text(raw)
            flags["form"] = form
            flags["filed"] = recent.get("filingDate", [None] * (i + 1))[i]
            flags["url"] = url
            return flags
    raise SourceUnavailable(f"sec filing {cik}: no 10-Q/10-K")


# ────────────────────────────────────────────────────────────── 한국

def parse_naver_universe(payload: dict, market: str) -> list[dict]:
    out = []
    for s in (payload or {}).get("stocks") or []:
        code = (s.get("itemCode") or "").strip()
        if not code:
            continue
        mv = _num(s.get("marketValue"))  # 억원
        price = _num(s.get("closePrice"))
        out.append({
            "ticker": code,
            "name": (s.get("stockName") or "").strip(),
            "market": f"KR:{market}",
            "price": price,
            "market_cap": mv * 1e8 if mv is not None else None,
            "currency": "KRW",
        })
    return out


def naver_universe(market: str = "KOSPI", *, max_pages: int = 40) -> list[dict]:
    rows: list[dict] = []
    for page in range(1, max_pages + 1):
        try:
            data = http.fetch_json(
                f"{NAVER}/api/stocks/marketValue/{market}?page={page}&pageSize=100",
                headers={"Accept": "application/json"}, cache_ttl=21600,
            )
        except http.FetchError as e:
            if page == 1:
                raise SourceUnavailable(f"naver universe {market}: {e}") from e
            break
        batch = parse_naver_universe(data, market)
        if not batch:
            break
        rows += batch
        total = data.get("totalCount")
        if total and len(rows) >= int(total):
            break
    return rows


def parse_naver_financials(payload: dict, code: str, name: str = "") -> dict:
    info = (payload or {}).get("financeInfo") or {}
    keys = [t["key"] for t in info.get("trTitleList") or [] if str(t.get("isConsensus")) != "Y"]
    rows = {r.get("title"): r.get("columns") or {} for r in info.get("rowList") or []}

    def series(title: str, unit: float = 1.0) -> list[dict]:
        cols = rows.get(title) or {}
        out = []
        for k in keys:
            cell = cols.get(k)
            v = _num(cell.get("value") if isinstance(cell, dict) else cell)
            if v is None:
                continue
            out.append({"period": f"{k[:4]}-{k[4:6]}-{'30' if k[4:6] in ('06','09') else '31'}",
                        "val": v * unit})
        return out

    rev = series("매출액", 1e8)       # 억원 → 원
    op = series("영업이익", 1e8)
    ni = series("당기순이익", 1e8)
    facts = {
        "ticker": code, "name": name, "market": "KR",
        "as_of": rev[-1]["period"] if rev else None,
        "revenue_q": rev,
        "operating_income_q": op,
        "net_income_q": ni,
        "ocf_q": [],
        "facts_source": ["naver_finance"],
    }
    # 기업 개요(comment1~3)는 업종 문구가 없어 이름만으로 섹터 태그가 비는
    # 한국 종목을 살린다. 예: HD현대일렉트릭 '발전·송전·배전' → grid_power.
    # 개요에 병목 섹터 단어가 없으면(운송·유통·철강 등) 태그는 비어 있고,
    # 그 종목은 1군 섹터 문턱에서 걸린다.
    summary = (payload or {}).get("corporationSummary") or {}
    industry_text = " ".join(str(summary.get(k) or "").strip()
                             for k in ("comment1", "comment2", "comment3")).strip()
    if industry_text:
        facts["industry_text"] = industry_text
    # 부채비율(%), 당좌비율(%)
    def pct_series(title):
        cols = rows.get(title) or {}
        vals = []
        for k in keys:
            cell = cols.get(k)
            v = _num(cell.get("value") if isinstance(cell, dict) else cell)
            if v is not None:
                vals.append(v)
        return vals
    dp = pct_series("부채비율")
    facts["debt_ratio_pct"] = dp[-1] if dp else None
    qr = pct_series("당좌비율")
    facts["quick_ratio_pct"] = qr[-1] if qr else None
    return facts


def naver_financials(code: str, name: str = "") -> dict:
    try:
        data = http.fetch_json(f"{NAVER}/api/stock/{code}/finance/quarter",
                               headers={"Accept": "application/json"}, cache_ttl=21600)
    except http.FetchError as e:
        raise SourceUnavailable(f"naver finance {code}: {e}") from e
    facts = parse_naver_financials(data, code, name)
    if not facts["revenue_q"]:
        raise SourceUnavailable(f"naver finance {code}: no revenue")
    return facts


DART_KEY = os.environ.get("DART_API_KEY", "").strip()

# DART 오류 코드 → (원인 분류, 사람이 읽는 설명). openDART 개발가이드 메시지 표 그대로.
DART_ERROR = {
    "010": ("key_invalid", "등록되지 않은 DART 키(010)"),
    "011": ("key_invalid", "사용할 수 없는 DART 키(011)"),
    "012": ("blocked_ip", "허용되지 않은 IP에서의 DART 요청(012)"),
    "013": ("no_data", "해당 조건의 DART 데이터 없음(013)"),
    "014": ("no_data", "DART 파일 없음(014)"),
    "020": ("rate_limited", "DART 요청 한도 초과(020)"),
    "021": ("rate_limited", "DART 조회 가능 회사 수 초과(021)"),
    "100": ("bad_request", "DART 요청 값 오류(100)"),
    "101": ("bad_request", "부적절한 DART 접근(101)"),
    "800": ("maintenance", "DART 시스템 점검 중(800)"),
    "900": ("error", "정의되지 않은 DART 오류(900)"),
    "901": ("key_invalid", "DART 키 보유기간 만료(901)"),
}

# 보고서 코드 → 보고서가 덮는 기간의 끝(월-일). bsns_year와 함께 쓴다.
DART_REPORT_END = {"11011": "12-31", "11012": "06-30", "11013": "03-31", "11014": "09-30"}


class DartUnavailable(SourceUnavailable):
    """DART가 값을 주지 못한 이유를 나눠서 던진다.

    키 없음·키 거부·매핑 누락·네트워크를 모두 'DART 키 없음'으로 뭉개면
    키를 넣어��� 사람이 왜 비었는지 알 수 없다. status로 원인을 남긴다.
    status: key_missing | key_invalid | blocked_ip | mapping_missing | no_data |
            unreachable | rate_limited | maintenance | bad_request | error
    """

    def __init__(self, status: str, message: str = "", code: str | None = None):
        self.status = status
        self.dart_code = code
        self.dart_message = message
        super().__init__(f"DART {status}: {message}".strip())


def _dart_reason(payload: dict) -> DartUnavailable | None:
    """DART JSON 응답의 status/message → DartUnavailable(정상 '000'이면 None)."""
    st = str((payload or {}).get("status") or "").strip()
    if st in {"000", ""}:
        return None
    status, why = DART_ERROR.get(st, ("error", f"알 수 없는 DART status {st}"))
    msg = str((payload or {}).get("message") or "").strip()
    return DartUnavailable(status, f"{why} {msg}".strip(), code=st)


def _dart_error_xml(raw: bytes) -> DartUnavailable | None:
    """ZIP 대신 XML 오류문서가 오는 경우(키 오류 등)를 읽는다."""
    text = raw.decode("utf-8", errors="replace").strip()
    if not text.startswith("<"):
        return None
    try:
        root = ET.fromstring(text)
    except ET.ParseError:
        return None
    st = (root.findtext("status") or "").strip()
    if not st or st == "000":
        return None
    status, why = DART_ERROR.get(st, ("error", f"알 수 없는 DART status {st}"))
    msg = (root.findtext("message") or "").strip()
    return DartUnavailable(status, f"{why} {msg}".strip(), code=st)


def _zip_xml(raw: bytes) -> str | None:
    """ZIP 안의 첫 XML(CORPCODE.xml)을 UTF-8 문자열로. ZIP이 아니면 None."""
    if not raw[:4].startswith(b"PK"):
        return None
    try:
        with zipfile.ZipFile(io.BytesIO(raw)) as zf:
            names = [n for n in zf.namelist() if n.lower().endswith(".xml")]
            names.sort(key=lambda n: ("corpcode" not in n.lower(), n))
            if not names:
                return None
            return zf.read(names[0]).decode("utf-8", errors="replace")
    except (zipfile.BadZipFile, OSError):
        return None


def parse_corp_code_xml(xml_text: str) -> dict[str, dict]:
    """CORPCODE.xml → {stock_code(6): {corp_code(8), name}}.

    비상장사(stock_code 빈 값)는 담지 않는다. stock_code는 대개 숫자 6자리지만
    우선주·신형 코드는 영문이 섞이므로 영숫자 6자리를 받는다.
    """
    root = ET.fromstring(xml_text)
    out: dict[str, dict] = {}
    for node in root.iter("list"):
        corp = (node.findtext("corp_code") or "").strip()
        stock = (node.findtext("stock_code") or "").strip().upper()
        if not re.fullmatch(r"\d{8}", corp) or not re.fullmatch(r"[0-9A-Z]{6}", stock):
            continue
        out[stock] = {"corp_code": corp, "name": (node.findtext("corp_name") or "").strip()}
    return out


CORP_MAP_PATH = http.CACHE_DIR / "dart_corpcode.json"
CORP_MAP_MAX_AGE = 7 * 86400  # DART 고유번호는 자주 바뀌지 않는다. 일주일에 한 번 새로 받는다.
_CORP_MAP: dict[str, dict] | None = None


def dart_available() -> bool:
    return bool(DART_KEY)


def dart_corp_map(*, refresh: bool = False) -> dict[str, dict]:
    """corpCode.xml ZIP → {stock_code: corp_code} 표. 런 안에서 한 번만 받는다.

    메모리 → 임시파일(파싱 결과 JSON, 키가 들어가지 않는다) → 다운로드 순으로 본다.
    키가 URL에 실리므로 ZIP 자체는 디스크 캐시에 남기지 않는다.
    """
    global _CORP_MAP
    if _CORP_MAP is not None and not refresh:
        return _CORP_MAP
    if not refresh and CORP_MAP_PATH.exists():
        try:
            blob = json.loads(CORP_MAP_PATH.read_text(encoding="utf-8"))
            if blob.get("map") and time.time() - float(blob.get("fetched_at") or 0) < CORP_MAP_MAX_AGE:
                _CORP_MAP = blob["map"]
                return _CORP_MAP
        except (json.JSONDecodeError, OSError, TypeError, ValueError):
            pass
    if not DART_KEY:
        raise DartUnavailable("key_missing", "DART_API_KEY 없음", code=None)
    url = f"{DART}/api/corpCode.xml?crtfc_key={DART_KEY}"
    try:
        raw = http.fetch_bytes(url, cache_ttl=0, timeout=90)
    except http.FetchError as e:
        raise DartUnavailable("unreachable", f"corpCode.xml {e}") from e
    xml_text = _zip_xml(raw)
    if xml_text is None:
        err = _dart_error_xml(raw)
        if err is not None:
            raise err
        raise DartUnavailable("unreachable", "corpCode.xml: ZIP도 오류 XML도 아님")
    try:
        mapping = parse_corp_code_xml(xml_text)
    except ET.ParseError as e:
        raise DartUnavailable("error", f"corpCode.xml 파싱 실패: {e}") from e
    if not mapping:
        raise DartUnavailable("error", "corpCode.xml: 상장사 매핑 0건")
    _CORP_MAP = mapping
    try:
        CORP_MAP_PATH.parent.mkdir(parents=True, exist_ok=True)
        CORP_MAP_PATH.write_text(json.dumps(
            {"fetched_at": time.time(), "count": len(mapping), "map": mapping}, ensure_ascii=False),
            encoding="utf-8")
    except OSError:
        pass
    return _CORP_MAP


def dart_corp_code(stock_code: str) -> str:
    """stock_code(6자리) → corp_code(8자리). company.json은 stock_code를 받지 않는다."""
    if not DART_KEY:
        raise DartUnavailable("key_missing", "DART_API_KEY 없음")
    code = (stock_code or "").strip().upper()
    hit = dart_corp_map().get(code)
    if not hit:
        raise DartUnavailable("mapping_missing",
                              f"{code}가 corpCode.xml 상장사 목록에 없음(비상장·폐지·코드 오기)")
    return hit["corp_code"]


def parse_dart_financials(payload: dict, year: int, reprt_code: str = "11011") -> dict:
    """fnlttSinglAcntAll.json → ocf_ytd·revenue_ytd·cash(원). 없는 항목은 넣지 않는다."""
    period = f"{year}-{DART_REPORT_END.get(reprt_code, '12-31')}"
    out: dict[str, Any] = {}
    for row in (payload or {}).get("list") or []:
        nm = (row.get("account_nm") or "").replace(" ", "")
        amt = _num(row.get("thstrm_amount"))
        if amt is None:
            continue
        if "영업활동" in nm and "현금흐름" in nm:
            out.setdefault("ocf_ytd", {"period": period, "val": amt})
        elif nm in {"매출액", "수익(매출액)", "영업수익", "매출"}:
            out.setdefault("revenue_ytd", amt)
        elif "현금및현금성자산" in nm:
            out.setdefault("cash", amt)
    return out


def _dart_targets(year: int | None, reprt_code: str | None) -> list[tuple[int, str]]:
    """받아볼 (사업연도, 보고서) 후보. 최신 누적치부터 시도한다.

    사업보고서(11011)는 이듬해 3월에 나오므로, 올해 것은 3분기(11014)가 더 최신이다.
    """
    if year and reprt_code:
        return [(int(year), reprt_code)]
    if year:
        return [(int(year), r) for r in ("11011", "11014", "11012", "11013")]
    y = date.today().year
    return [(y, "11014"), (y, "11011"), (y - 1, "11011"), (y, "11012"), (y, "11013")]


def dart_ocf(stock_code: str, year: int | None = None, reprt_code: str | None = None, *,
             fs_divs: tuple[str, ...] = ("CFS", "OFS")) -> dict:
    """DART 단일회사 전체 재무제표 → 영업현금흐름·매출·현금.

    실패는 이유별로 DartUnavailable을 던진다(키 없음/키 거부/매핑 없음/네트워크/데이터 없음).
    연결(CFS)이 없는 회사는 별도(OFS)로 한 번 더 본다.
    """
    corp = dart_corp_code(stock_code)
    targets = _dart_targets(year, reprt_code)
    last: DartUnavailable | None = None
    tried = 0
    for y, report in targets:
        for fs in fs_divs:
            tried += 1
            url = (f"{DART}/api/fnlttSinglAcntAll.json?crtfc_key={DART_KEY}&corp_code={corp}"
                   f"&bsns_year={y}&reprt_code={report}&fs_div={fs}")
            try:
                data = http.fetch_json(url, headers={"Accept": "application/json"}, cache_ttl=0)
            except http.FetchError as e:
                last = DartUnavailable("unreachable", f"fnlttSinglAcntAll {e}")
                break  # 네트워크·과금 장애면 같은 회사의 다른 조합도 실패한다
            err = _dart_reason(data)
            if err is not None:
                last = err
                if err.status == "key_invalid":
                    break  # 키 문제면 더 시도하지 않는다
                continue
            out = parse_dart_financials(data, y, report)
            if out:
                return {**out, "corp_code": corp, "bsns_year": y, "reprt_code": report,
                        "fs_div": fs, "report_period": f"{y}-{DART_REPORT_END.get(report, '12-31')}"}
            last = DartUnavailable("no_data", f"{y} {report} {fs}: 계정 0건")
        else:
            continue  # fs_divs 안쪽 loop가 정상 종료 → 다음 보고서
        break  # 안쪽에서 키 오류·네트워크로 끊겼다
    raise last or DartUnavailable("error", f"DART 재무 조회 실패({tried}회 시도)")


# ────────────────────────────────────────────────────────── DART 공시 목록 (감사 후속 6번)
# 한국 판정 40종에 출처 링크가 0건인 문제를 고친다. list.json으로 최근 공시를
# 받아 rcp_no → DART 원문 링크(https://dart.fss.or.kr/dsaf001/main.do?rcpNo=…)를
# 만든다. 키가 없으면 DartUnavailable(key_missing)을 던지고, 호출자는
# 네이버 증권 종목 페이지로 폴백한다(라벨에 출처를 적는다).

def dart_disclosure_url(rcp_no: str) -> str:
    return f"https://dart.fss.or.kr/dsaf001/main.do?rcpNo={rcp_no}"


def parse_dart_list(payload: dict) -> list[dict]:
    """list.json → [{rcp_no, report_nm, filed, label, url}]. 접수일 내림차순."""
    out = []
    for row in (payload or {}).get("list") or []:
        rcp = (row.get("rcept_no") or "").strip()
        if not re.fullmatch(r"\d{14}", rcp):
            continue
        filed = (row.get("rcept_dt") or "").strip()
        filed = f"{filed[:4]}-{filed[4:6]}-{filed[6:8]}" if len(filed) == 8 else filed
        nm = (row.get("report_nm") or "").strip()
        out.append({"rcp_no": rcp, "report_nm": nm, "filed": filed,
                    "label": f"DART {nm} {filed}".strip(),
                    "url": dart_disclosure_url(rcp)})
    out.sort(key=lambda r: (r["filed"], r["rcp_no"]), reverse=True)
    return out


def dart_latest_disclosures(stock_code: str, *, bgn_de: str | None = None,
                            page_count: int = 10) -> list[dict]:
    """최근 DART 공시 목록. 실패는 dart_ocf와 같은 이유로 DartUnavailable을 던진다."""
    corp = dart_corp_code(stock_code)
    if bgn_de is None:
        today = date.today()
        bgn_de = f"{today.year - 1}{today.month:02d}{today.day:02d}"
    url = (f"{DART}/api/list.json?crtfc_key={DART_KEY}&corp_code={corp}"
           f"&bgn_de={bgn_de}&page_no=1&page_count={page_count}")
    try:
        data = http.fetch_json(url, headers={"Accept": "application/json"}, cache_ttl=0)
    except http.FetchError as e:
        raise DartUnavailable("unreachable", f"list {e}") from e
    err = _dart_reason(data)
    if err is not None:
        raise err
    rows = parse_dart_list(data)
    if not rows:
        raise DartUnavailable("no_data", f"{stock_code}: 최근 1년 공시 0건")
    return rows
