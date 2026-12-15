#!/usr/bin/env python3
"""전시장(우주) 자동 발굴기 — 1차 정량 필터.

미국: SEC company_tickers(XBRL 프레임으로 매출 성장률) 또는 Nasdaq 스크리너.
한국: 네이버 증권 시총 목록(KOSPI·KOSDAQ 전체).

1차 필터는 값싸게 넓게 훑고, 상세 재무는 소수 후보만 받는다(토큰 0, 요청 수 최소).
SPAC·ETF·펀드·금융회사·워런트를 걷어내는 규칙은 단위 시험으로 잠가 둔다.
특히 "Aerospace Corporation"을 SPAC으로 오인하던 정규식(`/ACQ|SPAC|SPACE/`)을
다시 넣지 않도록 경계 있는 패턴만 쓴다.
"""
from __future__ import annotations

import json
import re
import sys
from datetime import date, datetime
from pathlib import Path

from . import core_seed, sources, sovereign_sectors

SCREENER_VERSION = "1.0"

DEFAULT_CFG = {
    "us": {
        "min_market_cap": 150_000_000,      # $1.5억
        # 시총 상한은 2026-12-11에 없앴다. 상한($250억)이 있으면 이미 1등이 된
        # 소버린·병목 대장주(PLTR·ANET·ISRG·NVDA·ASML·VRT 등)가 자동 스캔에서
        # 통째로 빠진다. 작은 회사만 남기는 일은 성장률·규모 하한이 하고,
        # 상한은 두지 않는다. 값을 넣으면 그때만 상한이 걸린다.
        "max_market_cap": None,
        "min_price": 1.0,
        "min_revenue_growth": 0.15,
        "min_revenue_ttm": 10_000_000,      # $1,000만
        "detail_limit": 60,
        # 소버린 4대·병목 섹터(안보·디지털·인프라·특이점) 밖은 상세 판정 전에 뺀다.
        "sovereign_only": True,
    },
    "kr": {
        "min_market_cap": 50_000_000_000,   # 500억 원
        "max_market_cap": None,             # 상한 없음(미국과 같은 이유)
        # 주의: min_revenue_growth(0.10)와 min_revenue_ttm은 한국 스크린 단계에서
        # 지금 쓰이지 않는다. growth_map_for()가 한국에는 빈 지도를 돌려주고,
        # screen_rows()는 growth_map이 있을 때만 성장률 필터를 적용하기 때문이다.
        # 한국 성장률은 상세 재무 단계(revenue_yoy)에서 계산한다. 자세한 기준은
        # docs/sovereign-kr-selection.md를 볼 것.
        "min_revenue_growth": 0.10,
        "min_revenue_ttm": 30_000_000_000,  # 300억 원
        "detail_limit": 60,
        "sovereign_only": True,
    },
    # 상세 판정 후보의 대형주 몫 — 성장률 내림차순만 쓰면 대형주가 다시 밀린다.
    # detail_limit의 1/3(최소 10)을 시총 상위 후보에 먼저 배정한다.
    "detail_big_quota": None,
    "keywords": [],
}

# ────────────────────────────────────────────── 종목 성격 분류 (경계 있는 패턴)

SPAC_RX = [
    re.compile(r"\bblank[ -]check\b", re.I),
    re.compile(r"\bspac\b", re.I),
    re.compile(r"\bspecial purpose acquisition\b", re.I),
    re.compile(r"\bacquisition (?:corp|corporation|company|co|holdings?|partners?)\b", re.I),
    re.compile(r"\b(?:merger|merging) (?:corp|corporation|company|co)\b", re.I),
    # Churchill Capital Corp IX 처럼 'Capital Corp + 로마숫자'로 끝나는 blank check
    re.compile(r"\bcapital (?:corp|corporation|co)\.?\s+(?:[ivx]{1,5}|\d{1,2})\s*$", re.I),
    re.compile(r"스팩|\bSPAC\b"),
]
FUND_RX = [
    re.compile(r"\betf\b", re.I),
    re.compile(r"\bexchange[ -]traded\b", re.I),
    re.compile(r"\bindex fund\b", re.I),
    re.compile(r"\bclosed[ -]end\b", re.I),
    re.compile(r"\broyalty trust\b", re.I),
    re.compile(r"\bincome fund\b", re.I),
    re.compile(r"\bmutual fund\b", re.I),
    re.compile(r"\bunit investment trust\b", re.I),
    re.compile(r"\btrust\b[^,]{0,30}\b(?:fund|income|royalty|index)\b", re.I),
    # 한국 ETF 브랜드·레버리지·인버스
    re.compile(r"^(?:KODEX|TIGER|ARIRANG|KBSTAR|HANARO|SOL|ACE|RISE|PLUS|TIMEFOLIO|히어로즈|마이다스|WOORI)\b"),
    re.compile(r"\bETF\b|레버리지|인버스", re.I),
]
FIN_RX = [
    # 주의: 아래 패턴은 영문 이름 전용이다. 네이버 목록의 한국 종목명은 한글이라
    # (예: 은행·금융지주) 이 정규식에 걸리지 않는다. 그래서 2026-12-10 한국
    # 실행의 financial 통계는 0건이다. 한국에 금융회사 필터가 "없다"는 뜻이
    # 아니라, 이름 언어 때문에 스크린 단계에서 잡히지 않는다는 뜻이다.
    # 한글 금융 패턴을 넣을지는 미결정이다. 자세한 기준은
    # docs/sovereign-kr-selection.md를 볼 것.
    re.compile(r"\bbancorp\b", re.I),
    re.compile(r"\bbancshares?\b", re.I),
    re.compile(r"\bfinancial (?:corp|corporation|group|services|holdings)\b", re.I),
    re.compile(r"\binsurance\b", re.I),
    re.compile(r"\breinsurance\b", re.I),
    re.compile(r"\breit\b", re.I),
    re.compile(r"\bmortgage\b", re.I),
    re.compile(r"\bsavings\b", re.I),
    re.compile(r"\bbank\b", re.I),
    re.compile(r"\bcredit union\b", re.I),
    # 한국 금융·리츠는 한글 이름이라 영문 패턴에 안 걸린다(2026-12-11 보강).
    re.compile(sovereign_sectors.NON_SOVEREIGN_NAME_RX.pattern, re.I),
]
DERIV_RX = [
    re.compile(r"\bwarrants?\b", re.I),
    re.compile(r"\brights?\b", re.I),
    re.compile(r"\bunits?\b", re.I),
    re.compile(r"\bpreferred\b", re.I),
    re.compile(r"(?:우|우B|\d우B?)$"),  # 한국 우선주
]

# ────────────────────────────────────────────── 섹터 태그 · 판의 위치
# "완성품 1개"가 아니라 그 판 전체가 의존하는 자리(OS·표준·핵심 병목)를 먼저 찾는다.
SECTOR_RX = {
    "robotics": re.compile(
        r"robot|robotic|humanoid|automation|actuators?|\bservos?\b|motion control|lidar|autonomous|physical ai|"
        r"\bugv\b|\buav\b|\bdrone(s)?\b|로보|로봇|자동화|구동|액추에이터|정밀|무인", re.I),
    "simulation": re.compile(
        r"simulation|simulate|digital twin|model[- ]based|\bcad\b|\bcae\b|\bplm\b|physics engine|"
        r"시뮬레이션|디지털 ?트윈|설계 ?소프트웨어", re.I),
    "space": re.compile(
        r"\bspace\b|\bspacex\b|satellite|orbital|launch vehicle|aerospace|rocket|satellite constellation|위성|우주|발사체|항공우주", re.I),
    "defense": re.compile(
        r"defen[cs]e|missile|munition|radar|counter[- ]?uas|weapon|armament|국방|방산|방위|유도무기|레이더", re.I),
    "grid_power": re.compile(
        r"\bgrid\b|transformer|switchgear|substation|inverter|transmission|electric|\bpower\b|"
        r"energy storage|utility|전력|변압|송전|배전|전기|에너지저장|전원", re.I),
    "cyber": re.compile(
        r"cyber|network security|zero trust|identity|encryption|endpoint|\bsiem\b|firewall|"
        r"보안|암호|제로트러스트|인증", re.I),
    "ai_infra": re.compile(
        r"artificial intelligence|\bai\b|machine learning|\bgpu\b|data cent(?:er|re)|inference|"
        r"networking|networks?|optical|인공지능|데이터센터|광통신|네트워크", re.I),
    "semiconductor": re.compile(
        r"semiconductor|wafer|\bchip\b|foundry|\bfab\b|반도체|웨이퍼|\b칩\b", re.I),
    # ── 2026-12-11 4대 갈래 보강: 드론·핵심 광물·양자·차세대 에너지·데이터 OS ──
    "drones": re.compile(
        r"\buavs?\b|\bdrone(s)?\b|unmanned (?:air|aerial|surface|system)|무인기|드론", re.I),
    "materials": re.compile(
        r"rare[ -]earth|critical mineral|lithium|nickel|cobalt|graphite|\bcathode|\banode|"
        r"battery material|magnet material|희토류|광물|양극재|음극재|리튬|니켈|코발트", re.I),
    "quantum": re.compile(r"\bquantum\b|양자", re.I),
    "next_energy": re.compile(
        r"small modular reactor|\bsmr\b|nuclear fuel|tritium|\bfusion\b|hydrogen fuel|solid oxide|"
        r"원전|핵연료|수소|연료전지|차세대 ?에너지", re.I),
    "data_os": re.compile(
        r"data (?:platform|operating system|fabric)|decision (?:intelligence|os|platform)|"
        r"데이터 ?플랫폼|의사결정 ?플랫폼", re.I),
}

# 소버린 4대·병목 섹터 — `sovereign_sectors.CATEGORIES`의 태그 합칩니다.
SOVEREIGN_SECTORS = sovereign_sectors.SOVEREIGN_TAGS

PLATFORM_RX = re.compile(
    r"platform|operating system|\bos\b|software|\bsaas\b|cloud|marketplace|ecosystem|standard|"
    r"protocol|middleware|\bsdk\b|\bapi\b|simulation|toolchain|design (?:platform|software)|"
    r"ip core|플랫폼|소프트웨어|표준|생태계|운영체제|클라우드", re.I)
BOTTLENECK_RX = re.compile(
    r"actuators?|\bservos?\b|sensors?|lidar|optic|lens|bearing|connector|controller|\bdrives?\b|motor|valve|pump|"
    r"transformer|switchgear|power supply|power distribution|metrology|anneal|probe|equipment|component|consumable|"
    r"구동|센서|베어링|커넥터|변압기|계측|장비|부품|소모품|케이블", re.I)


def tag_company(name: str, symbol: str = "", industry: str = "") -> dict:
    """섹터 태그와 '판에서의 위치'(platform / bottleneck / finished)를 붙인다.

    industry(야후·나스닥 업종 문구, 한국은 네이버 기업 개요)를 같이 보면
    회사 이름만으로는 안 잡히는 전력·로보틱스·보안 기업을 살린다.
    예: 'HD현대일렉트릭'은 이름만으로는 태그가 없지만 개요의 '발전·송전·배전'
    문구로 grid_power가 되고, 'Worthington Steel'은 'Steel/Iron Ore'라
    어느 병목 섹터에도 들어가지 않는다(1군 섹터 문턱에서 걸린다).
    """
    name = name or ""
    text = f"{name} {industry or ''}".strip()
    sectors = [tag for tag, rx in SECTOR_RX.items() if rx.search(text)]
    if PLATFORM_RX.search(text):
        role, priority = "platform", 3
    elif BOTTLENECK_RX.search(text):
        role, priority = "bottleneck", 2
    else:
        role, priority = "finished", 1
    return {"sector_tags": sectors, "moat_role": role, "moat_priority": priority}


def is_spac(name: str) -> bool:
    return any(rx.search(name or "") for rx in SPAC_RX)


def classify_instrument(name: str, symbol: str = "") -> dict:
    """운영회사 / SPAC / ETF·펀드 / 금융 / 파생(워런트·유닛) 구분."""
    name = name or ""
    sym = (symbol or "").upper()
    if is_spac(name):
        return {"kind": "spac", "reason": "SPAC·blank check 이름"}
    if any(rx.search(name) for rx in FUND_RX):
        return {"kind": "fund", "reason": "ETF·펀드·트러스트 이름"}
    if any(rx.search(name) for rx in FIN_RX):
        return {"kind": "financial", "reason": "은행·보험·REIT 이름"}
    if any(rx.search(name) for rx in DERIV_RX):
        return {"kind": "derivative", "reason": "워런트·유닛·우선주 이름"}
    if len(sym) >= 5 and sym[-1] in {"W", "R", "U"} and sym[-2] == ".":
        return {"kind": "derivative", "reason": "티커 접미사"}
    if len(sym) >= 5 and sym[-2:] in {"WS", "WT", "PR", "UN"}:
        return {"kind": "derivative", "reason": "티커 접미사"}
    return {"kind": "operating", "reason": ""}


# ────────────────────────────────────────────── 1차 필터

def _num(v):
    try:
        return float(v) if v is not None else None
    except (TypeError, ValueError):
        return None


def _match_keywords(name: str, keywords: list[str]) -> bool:
    if not keywords:
        return True
    low = (name or "").lower()
    return any(k.lower() in low for k in keywords)


def screen_rows(
    rows: list[dict],
    market: str = "us",
    cfg: dict | None = None,
    growth_map: dict[str, float] | None = None,
) -> tuple[list[dict], dict]:
    """rows → (후보, 통계). growth_map이 있으면 성장률 필터까지 적용."""
    conf = {**DEFAULT_CFG.get(market, DEFAULT_CFG["us"]), **(cfg or {})}
    keywords = conf.get("keywords") or []
    sectors = conf.get("sectors") or []
    stats = {"input": len(rows), "spac": 0, "fund": 0, "financial": 0, "derivative": 0,
             "no_cap": 0, "size": 0, "price": 0, "growth": 0, "keyword": 0, "sector": 0,
             "non_sovereign": 0, "out": 0, "big_passed": 0}
    keep = []
    for r in rows:
        name = r.get("name") or ""
        cls = classify_instrument(name, r.get("ticker", ""))
        if cls["kind"] != "operating":
            stats[cls["kind"] if cls["kind"] in stats else "fund"] += 1
            continue
        if not _match_keywords(name, keywords):
            stats["keyword"] += 1
            continue
        mc = _num(r.get("market_cap"))
        if not mc:
            stats["no_cap"] += 1
            continue
        cap_max = conf.get("max_market_cap")
        if mc < conf["min_market_cap"] or (cap_max is not None and mc > cap_max):
            stats["size"] += 1
            continue
        price = _num(r.get("price"))
        # 가격 하한(min_price)은 미국에만 적용한다. 한국 DEFAULT_CFG에는
        # min_price가 없어 price 통계가 0건이다.
        if market == "us" and conf.get("min_price") and price is not None and price < conf["min_price"]:
            stats["price"] += 1
            continue
        g = None
        if growth_map:
            g = growth_map.get(r.get("ticker")) or growth_map.get(str(r.get("cik") or ""))
        rec = {**r, "growth": g, "instrument": "operating", "screen_source": r.get("screen_source", "")}
        # 업종 문자열을 같이 넘긴다 — 이름만으로는 반도체 대장주(SNDK·MU 등)가
        # 태그 없이 탈락하던 구멍(2026-12-12). 행에 업종이 없으면 빈 문자열.
        rec.update(tag_company(name, r.get("ticker", ""),
                               r.get("industry") or r.get("industry_text") or ""))
        # 확인 태그(TICKER_TAGS)를 sector_tags에도 합친다. classify()만 보면
        # 통과하는데 상세 판정이 보는 sector_tags는 비어 있는 불일치를 막는다.
        rec["sector_tags"] = list(sovereign_sectors.tags_for(
            rec.get("ticker"), rec.get("sector_tags")))
        if conf.get("sovereign_only", True):
            _cats, why_not = sovereign_sectors.classify(
                rec.get("ticker"), rec.get("sector_tags"), name)
            if why_not:
                stats["non_sovereign"] += 1
                continue
        if sectors and not set(rec["sector_tags"]) & set(sectors):
            stats["sector"] = stats.get("sector", 0) + 1
            continue
        keep.append(rec)

    # 성장률 필터는 growth_map이 있을 때만 적용한다. 한국은 growth_map이 비어
    # 있어 이 단계에서 성장률로 아무것도 자르지 않는다(stats["growth"] = 0).
    if growth_map:
        before = len(keep)
        kept = [r for r in keep if r.get("growth") is not None and r["growth"] >= conf["min_revenue_growth"]]
        stats["growth"] = before - len(kept)
        keep = kept

    # 정렬: 성장률 내림차순 → moat_priority → 시총 내림차순.
    # 한국은 성장률이 전부 None이라 -9로 같아져, 사실상 moat_priority(이름
    # 정규식으로 platform 3 / bottleneck 2 / finished 1) → 시총 순이 된다.
    # 자세한 기준은 docs/sovereign-kr-selection.md를 볼 것.
    keep.sort(key=lambda r: ((r.get("growth") if r.get("growth") is not None else -9),
                             r.get("moat_priority", 1),
                             _num(r.get("market_cap")) or 0), reverse=True)
    # 시총 상한이 없어진 뒤에도 성장률 상위 N개만 뽑으면 대형주는 다시 밀린다.
    # 상세 후보의 일부(기본 1/3, 최소 10)를 시총 상위에 먼저 주고, 나머지를
    # 성장률 순으로 채운다(티커 중복 제거).
    stats["big_passed"] = sum(1 for r in keep if (_num(r.get("market_cap")) or 0) >= 25_000_000_000)
    limit = int(conf.get("detail_limit") or 60)
    quota = conf.get("detail_big_quota")
    if quota is None:
        quota = max(3, limit // 3) if conf.get("max_market_cap") is None else 0
    quota = min(int(quota), max(1, limit // 2))  # 성장률 몫을 항상 절반 이상 남긴다
    final = keep[:limit]
    if quota:
        by_cap = sorted(keep, key=lambda r: _num(r.get("market_cap")) or 0, reverse=True)[:quota]
        seen: set[str] = set()
        final = []
        for r in by_cap + keep:
            t = r.get("ticker")
            if t in seen:
                continue
            seen.add(t)
            final.append(r)
            if len(final) >= limit:
                break
    stats["out"] = min(len(final), limit)
    return final, stats


# ────────────────────────────────────────────── 성장률 지도

def _us_growth_from_frames(as_of: date | None = None) -> tuple[dict[str, float], dict[str, float], str]:
    """SEC XBRL frames로 시장 전체 매출 YoY. (성장률, TTM매출, 출처)"""
    today = as_of or date.today()
    q = (today.month - 1) // 3 + 1
    year = today.year
    # 발표가 끝난 직전 분기부터 거슬러 올라간다.
    candidates = []
    for back in range(1, 5):
        qq, yy = q - back, year
        while qq <= 0:
            qq += 4
            yy -= 1
        candidates.append(f"CY{yy}Q{qq}")
    concepts = ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues"]
    for period in candidates:
        yoy_period = f"CY{int(period[2:6]) - 1}Q{period[-1]}"
        for concept in concepts:
            try:
                cur = sources.sec_frame(concept, period)
                prev = sources.sec_frame(concept, yoy_period)
            except sources.SourceUnavailable:
                continue
            if not cur or not prev:
                continue
            growth, ttm = {}, {}
            for cik, v in cur.items():
                p = prev.get(cik)
                if p and p > 0:
                    growth[cik] = v / p - 1
                    ttm[cik] = v * 4
            if len(growth) > 200:
                return growth, ttm, f"SEC frames {concept} {period} vs {yoy_period}"
    return {}, {}, "SEC frames 없음"


def growth_map_for(rows: list[dict], market: str) -> tuple[dict[str, float], str]:
    """ticker→성장률. 미국은 SEC frames 우선, 실패하면 빈 지도(상세 단계에서 계산).
    한국은 스크린 단계에서 성장률을 계산하지 않아 항상 빈 지도를 돌려준다.
    그래서 한국은 screen_rows()의 성장률 필터·성장률 정렬이 모두 무력화된다.
    자세한 기준은 docs/sovereign-kr-selection.md를 볼 것."""
    if market != "us":
        return {}, "한국은 상세 재무에서 성장률 계산"
    by_cik = {str(r.get("cik")): r.get("ticker") for r in rows if r.get("cik")}
    growth, _ttm, source = _us_growth_from_frames()
    if not growth:
        return {}, source
    out = {by_cik[cik]: g for cik, g in growth.items() if cik in by_cik}
    return out, source


# ────────────────────────────────────────────── 시드 합류

def merge_seeds(
    picked: list[dict],
    rows: list[dict],
    market: str = "us",
    growth_map: dict[str, float] | None = None,
) -> tuple[list[dict], list[str], list[str]]:
    """검증 핵심 시드를 후보에 합친다(티커 중복 제거).

    시드가 우주 목록에 없으면(신규 상장·티커 변경 등) Nasdaq 프로필·야후 시세로
    최소 행을 만든다. 그것도 안 되면 억지로 넣지 않고 seed_missing에 남긴다.
    반환: (후보 목록, 새로 넣은 티커, 못 넣은 티커)
    """
    have = {str(r.get("ticker") or "").upper() for r in picked}
    by_t = {str(r.get("ticker") or "").upper(): r for r in rows}
    added: list[str] = []
    missing: list[str] = []
    for t in core_seed.seeds(market):
        key = str(t).upper()
        if key in have:
            continue
        r = by_t.get(key)
        if r is None and market == "us":
            prof = sources.nasdaq_profile(key)
            px = sources.yahoo_price(key)
            if not prof and px is None:
                missing.append(t)
                continue
            r = {"ticker": key, "name": prof.get("name") or key, "market": "US",
                 "price": px, "market_cap": prof.get("market_cap")}
        if r is None:
            missing.append(t)
            continue
        rec = {**r, "instrument": "operating", "growth": (growth_map or {}).get(key),
               "seed": True, "cap_exempt": True, "screen_source": r.get("screen_source", "seed")}
        rec.update(tag_company(r.get("name") or "", key, r.get("industry") or ""))
        manual = core_seed.seed_tags(key)
        if manual:  # 사람이 확인한 시드 태그가 정본이다(정규식 태그를 대체)
            rec["sector_tags"] = list(manual)
            rec["tag_source"] = "seed_manual"
        picked.append(rec)
        have.add(key)
        added.append(key)
    return picked, added, missing


# ────────────────────────────────────────────── 실행

def build_candidates(market: str = "us", cfg: dict | None = None, *, force: list[str] | None = None) -> dict:
    market = market.lower()
    if market == "us":
        rows, source = sources.us_universe()
    elif market == "kr":
        rows = sources.naver_universe("KOSPI") + sources.naver_universe("KOSDAQ")
        source = "naver 시총 목록(KOSPI+KOSDAQ)"
    else:
        raise ValueError(f"unknown market {market}")

    growth_map, growth_source = growth_map_for(rows, market)
    picked, stats = screen_rows(rows, market, cfg, growth_map or None)

    # 소버린 핵심 시드 — 시총 상한·성장률 순위와 무관하게 항상 상세 판정에 넣는다.
    seed_cfg = (cfg or {}).get("seed_pool", True)
    seed_added: list[str] = []
    seed_missing: list[str] = []
    if seed_cfg:
        picked, seed_added, seed_missing = merge_seeds(picked, rows, market, growth_map)
        stats["seed_added"] = len(seed_added)
        stats["seed_missing"] = len(seed_missing)

    # 사용자가 지정한 티커는 필터와 상관없이 넣는다(회귀·추적용).
    if force:
        have = {r["ticker"] for r in picked}
        by_t = {r["ticker"]: r for r in rows}
        for t in force:
            t = t.upper()
            if t not in have and t in by_t:
                rec = {**by_t[t], "instrument": "operating", "growth": growth_map.get(t),
                       "forced": True, "screen_source": source}
                rec.update(tag_company(rec.get("name") or "", t, rec.get("industry") or ""))
                manual = core_seed.seed_tags(t)
                if manual:
                    rec["sector_tags"] = list(manual)
                    rec["tag_source"] = "seed_manual"
                picked.append(rec)
    return {
        "market": market,
        "as_of": date.today().isoformat(),
        "screener_version": SCREENER_VERSION,
        "cap_upper": (cfg or {}).get("max_market_cap", DEFAULT_CFG.get(market, DEFAULT_CFG["us"]).get("max_market_cap")),
        "seeds": core_seed.seeds(market),
        "seed_added": seed_added,
        "seed_missing": seed_missing,
        "universe_source": source,
        "universe_size": len(rows),
        "growth_source": growth_source,
        "stats": stats,
        "candidates": picked,
    }


def main(argv: list[str] | None = None) -> int:
    import argparse

    ap = argparse.ArgumentParser(description="전시장 자동 발굴기")
    ap.add_argument("--market", default="us", choices=["us", "kr"])
    ap.add_argument("--limit", type=int, default=None)
    ap.add_argument("--min-growth", type=float, default=None)
    ap.add_argument("--keywords", default="")
    ap.add_argument("--tickers", default="")
    ap.add_argument("--out", default="")
    a = ap.parse_args(argv)
    cfg = {}
    if a.limit:
        cfg["detail_limit"] = a.limit
    if a.min_growth is not None:
        cfg["min_revenue_growth"] = a.min_growth
    if a.keywords:
        cfg["keywords"] = [k.strip() for k in a.keywords.split(",") if k.strip()]
    force = [t.strip() for t in a.tickers.split(",") if t.strip()]
    out = build_candidates(a.market, cfg, force=force)
    text = json.dumps(out, ensure_ascii=False, indent=1)
    if a.out:
        Path(a.out).write_text(text, encoding="utf-8")
        print(f"{len(out['candidates'])} candidates → {a.out}")
    else:
        print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
