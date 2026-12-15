#!/usr/bin/env python3
"""5단계 선점 패턴 · 보완 규칙 · 하드 컷을 코드로 판정한다.

규칙 원문(2026-12-08 확정, 2026-12-09 적용)
- 1~5단계: 판 → 통로·인증 → 시스템화 → 정식 양산(PoR)/반복 수주 → 마진 반등+무증자 현금흐름
- 자금: 1~2단계 관찰 0% · 3단계 끝~4단계 초입 소액 30% · 4단계 후반~5단계 초입 풀매수 가능(35%+35%)
- 보완: 순희석(인수·SBC·자사주 상쇄) / PoR 없으면 2연속 공시 증가 / 35+35 / −50% 추가 매수 보류
- 하드 컷: 계속기업 의문 · 단기 부채 대비 현금 부족 · 단일 고객 50%↑ · 증자 남발
             · 오버행(락업·ATM 잔여) · 인수로만 커지는 매출 + 대규모 희석

5단계 보완 규칙(2026-12-14 사용자 확정)
① 고객 컷은 단일 고객 ≥50%만이다. 정부·국방·지리·부문 비중은 컷이 아니며,
   단일 고객 미공시(None)는 컷도 통과도 아니라 소액 30% 상한 + needs_review다.
② 정부·국방 노출이 확인된 종목에만 게이트를 적용한다(컷 아님, 미충족은 관찰 상한):
   ㉠GM≥55% 또는 반복매출≥30% 또는 설치기반·로열티 확인
   ㉡FCF≥0 또는 (확정 funded 백로그 2연속 증가 + capex/매출≤10%
      + 4분기 내 OCF 전환 경로 확인)
   ㉢유기적 순희석≤5%/년(인수 발행분 별도 표기) + 인수 1년 내 영업권 손상 0.
   노출 자체가 확인 불가면 게이트를 걸지 않고 needs_review(gov_share_unknown)로
   남긴다 — 확인 안 된 노출로 전 종목을 관찰에 내리지 않기 위해서다.
③ 5단계 본진 70% = OCF 첫 흑자 35% + [첫 GAAP 흑자 또는 SBC 제외 영업흑자
   (FCF 마진≥5% + SBC/매출 3년 하락)] 35%.
④ FCF 적자의 성질: 운전자본형(capex/매출≤3% + 확정 백로그 2연속 증가·합계
   +20%↑ + GM 유지)은 4단계 소액 30% 허용, capex형(capex/매출≥15%)은
   OCF 흑자까지 관찰 상한이다.
⑤ 요약 금지: 부문·정부 비중을 고객 비중으로 바꿔 쓰지 않고, 하드 컷 사유에는
   10-K 원문 인용(customer_quote 등)을 붙인다. 확인 안 되면 needs_review로
   남기고 숫자를 지어내지 않는다.

이 파일은 숫자와 문구만 본다. 판정에 쓰는 모든 근거는 verdict["evidence"]에 남는다.
"""
from __future__ import annotations

from datetime import date, datetime
from zoneinfo import ZoneInfo
from typing import Any

try:  # 패키지 실행·단독 실행 모두 지원
    from . import sovereign_sectors
except ImportError:  # pragma: no cover - 단독 실행용
    import sovereign_sectors  # type: ignore

RULES_VERSION = "2026-12-08+2026-12-09+2026-12-10+2026-12-11+9axis+audit456+sector_margin_rev+dilution_funded_exception+philosophy_gate+five_stage_20261214"

RANK = {"제외": 0, "관찰": 1, "소액 선점 30%": 2, "풀매수 가능": 3}
CODE = {"제외": "cut", "관찰": "wait", "소액 선점 30%": "small30", "풀매수 가능": "core70"}

# 설정값. 규칙 문서에 숫자가 없거나 실행 환경에서 정해야 하는 것만 모았다.
CFG = {
    "min_quarters_for_yoy": 5,       # YoY에 필요한 분기 수
    "dilution_cut": 0.30,            # 12개월 순희석 30% 이상 → 컷(보완규칙 통과 시 30% 상한)
    # 보완규칙(2026-12-11 확정): 인수 주식으로 몸집을 키웠어도 ① 인수 몫을 뺀 유기 성장
    # 30%↑ ② 수주잔고 2연속 증가 또는 +20%↑ ③ 현금 여력 4분기↑ 이면 하드 컷 대신 30% 상한.
    # 희석률 자체에는 상한을 두지 않는다 — 인수 대가로 발행한 주식은 그 매출이 붙어 오는
    # 값이고, OCF·GPM 상한(low_margin_core·ocf_negative)이 1군 승격을 계속 막는다.
    "dilution_funded_organic_min": 0.30,   # 예외 ① 인수 몫 뺀 유기 성장
    "dilution_funded_backlog_min": 0.20,   # 예외 ② 수주잔고 증가
    "dilution_funded_runway_min": 4,       # 예외 ③ 현금으로 버티는 분기
    "dilution_watch": 0.10,          # 10~30% → 30% 상한
    "customer_cut": 0.50,            # 단일 고객 50% 이상 → 컷
    "runway_cut_quarters": 2,        # 현금으로 2분기 못 버티면 컷
    "runway_watch_quarters": 4,      # 4분기 미만이면 30% 상한
    "atm_cut_pct": 0.25,             # ATM 잔여가 시총 25% 이상 → 컷
    "atm_watch_pct": 0.10,           # 10~25% → 30% 상한
    "lockup_cut_pct": 0.20,          # 90일 내 락업 해제 물량 20% 이상 → 컷
    "ps_watch": 50.0,                # P/S 50배↑ → 관찰 상한(성장 50%↑면 진입 표시만)
    "ps_extreme": 100.0,            # P/S 100배↑ → 관찰 상한 + valuation_extreme 표시
    # P/S 상한은 성장률을 함께 본다. 매출이 50% 넘게 크는 회사는 이익이 아직
    # 작아 P/S가 구조적으로 높다(PLTR 2026: P/S 64배·매출 +96%·마진 83%).
    # 이런 회사를 P/S만으로 관찰에 내리면 '이미 1등인 대장주'가 판정에서 사라진다.
    # 성장 50%↑면 1군을 막지 않고 '나눠 진입' 표시만 남긴다(P/S 100배↑는 그대로 상한).
    "ps_growth_exempt": 0.50,
                                    # RULES.md '랭킹 적정 열'(애널리스트 목표가 ±12%)은
                                    # 파이프라인 facts에 애널리스트 목표가가 없어 적용 불가.
                                    # 목표가 데이터가 들어오면 ±12% 가드를 추가한다.
                                    # 그때까지 P/S 가드가 밸류에이션 가드 역할을 한다.
    "gm_good": 0.30,                 # 5단계 마진 문턱
    # ── 2026-12-10 1군 하한 (WS 사례) ─────────────────────────────
    # 1군·100%는 '실제 매출 규모 + 매출총이익률 + 소버린 병목 섹터'를 모두 본다.
    "gm_core_min": 0.25,             # 매출총이익률 25% 미만 → 1군 차단
    "gm_traditional_min": 0.15,      # 매출총이익률 15% 미만 + 병목 섹터 아님 → 관찰 상한
    # 한국 네이버 재무에는 매출총이익이 없어 영업이익률로 대신한다. 영업이익률은
    # 매출총이익률보다 구조적으로 낮으므로 같은 문턱을 쓰면 한국 종목만 과도하게
    # 걸린다(예: HD현대일렉트릭 영업이익률 24%). 대체 기준은 문턱을 낮춰 잡는다.
    "opm_core_min": 0.15,
    "opm_traditional_min": 0.08,
    "gm_turnaround_pp": 5.0,         # 예외: 5단계 + 마진 1년 대비 +5pp + OCF 흑자
    "revenue_core_min": {"US": 10_000_000.0,      # $1,000만
                          "KR": 10_000_000_000.0},  # 100억 원
    "high_margin_core": 0.40,        # 고마진 우회로: GPM 40%↑
    "high_growth_core": 0.20,        #   + 매출 성장 20%↑ + OCF 흑자
    "philosophy_core_min": 50.0,     # 철학 게이트·우회로: 9축 50점 미만이면 자금 자격 차단(관찰 상한)
    "philosophy_gate_min_axes": 3,   # 확인 3축 미만(미확인 포함)이면 소액 상한
    "stage3_growth": 0.10,
    "stage3late_growth": 0.25,
    "gm_up_pp": 2.0,
    # ── 2026-12-14 5단계 보완 규칙 ─────────────────────────────────
    "gov_gm_min": 0.55,              # ②㉠ 정부·국방 게이트 GM 문턱
    "gov_recurring_min": 0.30,       # ②㉠ 반복매출 문턱
    "gov_capex_rev_max": 0.10,       # ②㉡ funded 백로그 경로 capex/매출 상한
    "gov_dilution_max": 0.05,        # ②㉢ 유기적 순희석 상한(연)
    "fcf_margin_min": 0.05,          # ③ SBC 제외 영업흑자 진입 FCF 마진 문턱
    "wc_capex_rev_max": 0.03,        # ④ 운전자본형 capex/매출 상한
    "wc_backlog_growth_min": 0.20,   # ④ 확정 백로그 2연속 증가 합계 문턱
    "wc_gm_pp_min": -2.0,            # ④ GM 유지: 1년 전 대비 -2pp 안쪽
    "capex_heavy_min": 0.15,         # ④ capex형 capex/매출 문턱
    "moat_core_min": 45,             # 해자 점수 '배지' 기준(컷이 아니라 표시·정렬용)
    "moat_watch_min": 25,            # 낮은 해자도 탈락시키지 않는다. 배지를 달지 않는다.
    "moat_confidence_min": 0.6,      # 배지를 달려면 입력이 이만큼은 확인돼야 한다
}

NEEDS_REVIEW_LABEL = {
    "filing_text_unread": "공시 본문 미확인",
    "customer_concentration_unknown": "단일 고객 비중 미공시",
    "ocf_unknown": "영업현금흐름 미확인",
    "backlog_unknown": "수주잔고 미확인",
    "atm_remaining_unknown": "ATM 잔여 한도 미확인",
    "dart_key_missing": "DART 키 없음(한국 현금흐름)",
    "dart_key_invalid": "DART 키가 거부됨(010·011)",
    "dart_blocked_ip": "DART 요청 IP 차단(012)",
    "dart_corp_mapping_missing": "DART corp_code 매핑 없음(corpCode.xml에 종목코드 없음)",
    "dart_no_data": "DART에 해당 분기 재무 없음(013)",
    "dart_unreachable": "DART 접속 실패(네트워크·응답 없음)",
    "dart_rate_limited": "DART 요청 한도 초과(020·021)",
    "dart_maintenance": "DART 시스템 점검 중(800)",
    "dart_bad_request": "DART 요청 값 오류(100·101)",
    "dart_unchecked": "DART 조회 안 함",
    "dart_error": "DART 기타 오류(900 등)",
    "estimates_excluded": "컨센서스 제외",
    "shares_unknown": "주식수 미확인",
    "revenue_growth_unknown": "매출 성장률 미확인",
    "revenue_unknown": "매출액 미확인(1군 하한 판단 불가)",
    "valuation_unknown": "시가총액 미확인",
    "customer_quote_missing": "단일 고객 컷 원문 인용(customer_quote) 없음",
    "gov_share_unknown": "정부·국방 매출 비중 미확인(노출 신호는 있으나 비중 공시 없음)",
    "gov_gate_data_unknown": "정부·국방 게이트 판정 데이터 미확인",
    "funded_backlog_unknown": "확정 funded 백로그 미확인",
    "goodwill_impairment_unknown": "영업권 손상 여부 미확인",
    "sbc_unknown": "주식보상비용(SBC) 미확인",
    "capex_unknown": "capex 미확인(FCF 계산 불가)",
    "philosophy_unknown": "기업의 힘 판정 미확인(자금 자격과 철학 대조 불가)",
    "philosophy_thin": "기업의 힘 판정 확인 축 부족",
    "philosophy_weak": "기업의 힘 판정 약함(타이밍과 충돌)",
}

CUT_LABEL = {
    "off_sovereign": "소버린 4대 기준 밖",
    "going_concern": "계속기업 의문",
    "cash_vs_debt": "단기 부채 대비 현금 부족",
    "cash_runway": "현금 소진(2분기 미만)",
    "single_customer": "단일 고객 50% 이상",
    "dilution": "대규모 희석(보완규칙 미충족)",
    "serial_raise": "증자 남발",
    "overhang_lockup": "락업 오버행",
    "overhang_atm": "ATM 잔여 오버행",
    "shell": "운영회사 아님",
}

CAP_LABEL = {
    "ocf_negative": "영업현금흐름 적자 → 70% 금지",
    "dilution_watch": "희석 10~30% → 30% 상한",
    "dilution_growth_funded": "성장 목적 희석 → 30% 상한(보완규칙)",
    "cash_runway": "현금 2~4분기 → 30% 상한",
    "atm_watch": "ATM 잔여 10~25% → 30% 상한",
    "valuation_stretched": "시총 선반영(P/S 50배↑) → 관찰 상한",
    "valuation_high_growth": "P/S 높지만 매출 50%↑ 성장 → 나눠 진입(1군 유지)",
    "valuation_extreme": "시총 극단 선반영(P/S 100배↑) → 관찰 상한",
    "data_thin": "자료 부족 → 관찰 상한",
    "net_debt_high": "순부채 3배↑ → 30% 상한",
    "moat_low": "판의 OS 해자 점수 낮음 → 30% 상한",
    "moat_weak": "단일 고객·완성품 의존 → 관찰 상한",
    "revenue_too_small": "매출 규모 미달(1군 하한) → 1군 차단",
    "revenue_unknown": "매출액 미확인 → 1군 차단",
    "low_margin": "저마진(GPM 15% 미만·비병목) → 관찰 상한",
    "low_margin_core": "저마진(GPM 25% 미만) → 1군 차단",
    "gm_unknown": "매출총이익률 미확인 → 1군 차단",
    "off_sovereign_sector": "소버린 병목 섹터·철학 밖 → 1군 차단",
    "philosophy_weak_gate": "기업의 힘 판정 약함(9축 50점 미만) → 관찰 상한(자금 자격 차단)",
    "philosophy_thin_gate": "기업의 힘 판정 확인 부족(3축 미만) → 소액 상한",
    "customer_concentration_unknown": "단일 고객 비중 미공시 → 소액 30% 상한(컷도 통과도 아님)",
    "gov_defense_gate": "정부·국방 게이트 미충족 → 관찰 상한(컷 아님)",
    "fcf_working_capital": "FCF 적자 운전자본형 → 4단계 소액 30%까지 허용",
    "fcf_capex_heavy": "FCF 적자 capex형(capex/매출 15%↑) → OCF 흑자까지 관찰 상한",
}

# 소버린 OS의 병목 섹터. `universe_screener.SECTOR_RX`의 키와 같다.
# 5원칙 ③(국가 전략 필수: 국방·에너지·우주·AI·반도체·통신·핵심 제조)을
# 스크리너 태그로 옮긴 것이고, 2026-12-11에 4대 갈래(sovereign_sectors.CATEGORIES)로
# 쪼罰다. 이 태그가 없고 철학·고마진 근거도 없으면 전통 철강·유통·운송주처럼
# 1군에 들어갈 이유가 없는 종목이다. 태그가 아예 없으면 `off_sovereign`으로 제외된다.
SOVEREIGN_SECTORS = sovereign_sectors.SOVEREIGN_TAGS


# ────────────────────────────────────────────────────────── 작은 계산 도구

def _f(x: Any) -> float | None:
    if x is None or isinstance(x, bool):
        return None
    try:
        v = float(x)
    except (TypeError, ValueError):
        return None
    return v if v == v else None  # NaN 제거


def _pct(n, d) -> float | None:
    n, d = _f(n), _f(d)
    if n is None or d in (None, 0):
        return None
    return n / d


def _series(facts: dict, key: str) -> list[dict]:
    rows = facts.get(key) or []
    out = []
    for r in rows:
        v = _f(r.get("val"))
        if v is not None and r.get("period"):
            out.append({"period": str(r["period"])[:10], "val": v})
    return sorted(out, key=lambda z: z["period"])


def _q(facts: dict, key: str) -> float | None:
    s = _series(facts, key)
    return s[-1]["val"] if s else None


def _sum_last(facts: dict, key: str, n: int = 4) -> float | None:
    s = _series(facts, key)[-n:]
    return sum(z["val"] for z in s) if s else None


def _parse_date(s: str) -> date | None:
    try:
        return date.fromisoformat(str(s)[:10])
    except ValueError:
        return None


# ────────────────────────────────────────────────────────── 사실 계산

def revenue_yoy(facts: dict) -> tuple[float | None, str]:
    s = _series(facts, "revenue_q")
    latest = s[-1] if s else None
    if latest:
        d = _parse_date(latest["period"])
        prior = None
        if d:
            for r in s[:-1]:
                rd = _parse_date(r["period"])
                if rd and abs((d - rd).days - 365) <= 45:
                    prior = r
                    break
        if prior and prior["val"] > 0:
            return latest["val"] / prior["val"] - 1, "분기 YoY"
    fy, fy0 = _f(facts.get("revenue_fy")), _f(facts.get("revenue_fy_prev"))
    if fy and fy0 and fy0 > 0:
        return fy / fy0 - 1, "연간 YoY"
    # 4분기 합 vs 그 앞 4분기 합
    if len(s) >= 8:
        a = sum(z["val"] for z in s[-4:])
        b = sum(z["val"] for z in s[-8:-4])
        if b > 0:
            return a / b - 1, "TTM YoY"
    return None, "확인 못 함"


def revenue_amount(facts: dict) -> dict:
    """실제 매출액과 기준. 1군 규모 하한·미니앱 표시가 이 값 하나를 쓴다.

    순서: 최근 4분기 합(TTM) → 최근 연간(FY) → 최근 분기 ×4(연환산).
    어느 것도 없으면 ttm=None(0으로 채우지 않는다). 금액은 보고 통화 그대로다.
    """
    q = _series(facts, "revenue_q")
    val, basis, as_of, quarters = None, None, None, 0
    if len(q) >= 4:
        val = sum(z["val"] for z in q[-4:])
        basis, as_of, quarters = "TTM(최근 4분기)", q[-1]["period"], 4
    elif q:
        val = q[-1]["val"] * 4
        basis, as_of, quarters = "최근 분기 연환산", q[-1]["period"], 1
    if val is None:
        fy = _f(facts.get("revenue_fy"))
        if fy:
            val, basis, quarters = fy, "최근 연간", 4
    if val is None:
        ytd = facts.get("revenue_ytd")
        ytd = _f(ytd.get("val")) if isinstance(ytd, dict) else _f(ytd)
        if ytd:
            val, basis, quarters = ytd, "누적(YTD)", 0
    currency = (facts.get("currency")
                or ("KRW" if str(facts.get("market") or "").upper().startswith("KR") else "USD"))
    yoy, yoy_basis = revenue_yoy(facts)
    return {"ttm": val, "currency": currency, "basis": basis,
            "as_of": as_of, "quarters": quarters,
            "yoy": yoy, "yoy_basis": yoy_basis}


def revenue_ttm(facts: dict) -> float | None:
    s = _series(facts, "revenue_q")
    if len(s) >= 4:
        return sum(z["val"] for z in s[-4:])
    ytd = _f((facts.get("revenue_ytd") or {}).get("val")) if isinstance(facts.get("revenue_ytd"), dict) else _f(facts.get("revenue_ytd"))
    if ytd:
        return ytd
    fy = _f(facts.get("revenue_fy"))   # 연간만 공시하는 외국 기업(20-F)
    return fy


def _margin_series(facts: dict) -> tuple[list[tuple[str, float]], str]:
    """분기 마진 이력. 매출총이익이 없으면 영업이익률로 대신한다(한국 네이버 재무).

    분기가 아예 없는 외국 기업(20-F, 연간만 공시)은 연간 총이익 ÷ 연간 매출을
    한 점으로 돌려준다 — 마진 수준만이라도 판정에 쓰기 위해서다.
    """
    rev = _series(facts, "revenue_q")
    if not rev:
        fy, gp = _f(facts.get("revenue_fy")), _f(facts.get("gross_profit_fy"))
        if fy and gp is not None and fy > 0:
            return [("FY", gp / fy)], "매출총이익률"
        return [], "없음"
    by = {r["period"]: r["val"] for r in rev if r["val"]}
    for key, basis in (("gross_profit_q", "매출총이익률"), ("operating_income_q", "영업이익률(대체)")):
        s = _series(facts, key)
        out = [(z["period"], z["val"] / by[z["period"]]) for z in s if by.get(z["period"])]
        if out:
            return out, basis
    return [], "없음"


def gross_margin(facts: dict) -> tuple[float | None, float | None, str]:
    """(최근 분기 마진, 1년 전 대비 pp, 기준)."""
    series, basis = _margin_series(facts)
    if not series:
        return None, None, basis
    latest = series[-1]
    d = _parse_date(latest[0])
    if d:
        for period, val in series[:-1]:
            rd = _parse_date(period)
            if rd and abs((d - rd).days - 365) <= 45:
                return latest[1], (latest[1] - val) * 100, basis
    if len(series) >= 4:
        return latest[1], (latest[1] - series[-4][1]) * 100, basis
    return latest[1], None, basis


def _ps_ratio(facts: dict) -> float | None:
    """P/S = 시가총액 / TTM 매출. 둘 중 하나라도 없으면 None(미확인)."""
    mc = _f(facts.get("market_cap"))
    rev = revenue_ttm(facts)
    if mc and rev and rev > 0:
        return mc / rev
    return None


def _analyst_guard(facts: dict) -> tuple[float | None, str]:
    """애널리스트 목표가 ±12% 가드(RULES.md '랭킹 적정 열').

    facts에 analyst_target_price가 들어오면 그때만 적용한다. 지금 파이프라인은
    목표가 소스를 연결하지 않아 항상 (None, "not_applied")이며, 그때까지 P/S
    가드가 밸류에이션 가드 역할을 대신한다. 목표가를 지어내서 넣지 않는다.
    """
    target = _f(facts.get("analyst_target_price"))
    price = _f(facts.get("price"))
    if target is None or price is None or target <= 0:
        return None, "not_applied"
    ratio = price / target - 1
    if abs(ratio) <= 0.12:
        return round(target, 2), "within_12pct"
    return round(target, 2), ("above_12pct" if ratio > 0 else "below_12pct")


def valuation_of(facts: dict) -> dict:
    """밸류에이션 가드 상태. 축이 아니라 상한(cap)이며, verdict마다 보인다.
    tier: unknown(시총·매출 미확인) / normal(P/S 50배 미만)
          / stretched(50~100배) / extreme(100배↑).
    analyst_target: 애널리스트 목표가(없으면 None). target_guard가
    "not_applied"이면 ±12% 가드는 적용되지 않은 것이다."""
    ps = _ps_ratio(facts)
    if ps is None:
        tier, cap = "unknown", None
    elif ps >= CFG["ps_extreme"]:
        tier, cap = "extreme", "valuation_extreme"
    elif ps >= CFG["ps_watch"]:
        tier, cap = "stretched", "valuation_stretched"
    else:
        tier, cap = "normal", None
    target, guard = _analyst_guard(facts)
    return {"ps": None if ps is None else round(ps, 1), "tier": tier, "cap": cap,
            "analyst_target": target, "target_guard": guard}


def exit_review(prev: dict | None, new: dict) -> dict | None:
    """매도/청산 규칙 — 문서화된 규칙 + 플래그 필드. 자동 매도가 아니다.
    - 새 하드 컷 발생 → exit_review(청산 검토)
    - 등급 강등(풀매수→소액/관찰, 소액→관찰) → reduce_review(비중 축소 검토)
    - 그 외 → None. 신규 종목(prev 없음)은 검토 대상이 아니다.
    최종 판단·집행은 사람(중현 님)이 한다."""
    if not prev:
        return None
    prev_cuts = {c.get("code") for c in (prev.get("hard_cuts") or [])}
    new_cuts = {c.get("code") for c in (new.get("hard_cuts") or [])}
    fresh = sorted(new_cuts - prev_cuts)
    if fresh:
        return {"trigger": "hard_cut", "action": "exit_review",
                "from": prev.get("verdict"), "to": new.get("verdict"),
                "detail": fresh,
                "note": "새 하드 컷 발생 → 청산 검토. 자동 매도가 아니다."}
    pr, nr = RANK.get(prev.get("verdict"), 1), RANK.get(new.get("verdict"), 1)
    if nr < pr:
        return {"trigger": "downgrade", "action": "reduce_review",
                "from": prev.get("verdict"), "to": new.get("verdict"),
                "detail": [f"{prev.get('verdict')}→{new.get('verdict')}"],
                "note": "등급 강등 → 비중 축소 검토. 자동 매도가 아니다."}
    return None


def ocf_ttm(facts: dict) -> float | None:
    s = _series(facts, "ocf_q")
    if len(s) >= 4:
        return sum(z["val"] for z in s[-4:])
    ytd = facts.get("ocf_ytd")
    if isinstance(ytd, dict):
        v = _f(ytd.get("val"))
        if v is not None:
            return v
    if s:
        return s[-1]["val"]
    return _f(facts.get("ocf_fy"))   # 연간만 공시하는 외국 기업(20-F)


def ocf_trend(facts: dict) -> str:
    s = _series(facts, "ocf_q")
    if len(s) < 2:
        return "확인 못 함"
    a, b = s[-3]["val"] if len(s) >= 3 else s[0]["val"], s[-1]["val"]
    if b > 0 >= a:
        return "흑자 전환"
    if b > 0 and a > 0:
        return "흑자 유지"
    if a < 0 and b < 0 and b > a:
        return "적자 축소"
    return "적자" if b <= 0 else "확인 못 함"


def shares_one_year_ago(facts: dict) -> float | None:
    s = _series(facts, "shares_series")
    if len(s) < 2:
        return _f(facts.get("shares_1y_ago"))
    latest = _parse_date(s[-1]["period"])
    if not latest:
        return _f(facts.get("shares_1y_ago"))
    best = None
    for r in s[:-1]:
        d = _parse_date(r["period"])
        if not d:
            continue
        gap = abs((latest - d).days - 365)
        if gap <= 120 and (best is None or gap < best[0]):
            best = (gap, r["val"])
    return best[1] if best else _f(facts.get("shares_1y_ago"))


SPLIT_CANDIDATES = (1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 8.0, 10.0, 15.0, 20.0)


def split_factor(ratio: float | None) -> float | None:
    """주식분할비율에 가까우면 그 비율, 아니면 None. (CLMB 4:1·WLFC 3:1 오판 방지)"""
    if ratio is None or ratio <= 1.2:
        return None
    for f in SPLIT_CANDIDATES:
        if abs(ratio - f) / f <= 0.03:
            return f
    if ratio >= 2 and abs(ratio - round(ratio)) / round(ratio) <= 0.02:
        return float(round(ratio))
    return None


def dilution(facts: dict) -> dict:
    """순희석: 인수 대가 주식·자사주 매입을 빼고 본다. 분할은 희석이 아니다."""
    sh, old = _f(facts.get("shares")), shares_one_year_ago(facts)
    if not sh or not old:
        return {"pct": None, "basis": "주식수 확인 못 함", "split": None,
                "acquisition_shares": _f(facts.get("acquisition_shares_12m"))}
    ratio = sh / old
    sp = split_factor(ratio) if not facts.get("shares_verified_no_split") else None
    if sp:
        old_adj = old * sp
        pct = sh / old_adj - 1
        return {"pct": pct, "basis": f"주식분할 {sp:g}:1 반영", "split": sp,
                "acquisition_shares": _f(facts.get("acquisition_shares_12m"))}
    acq = _f(facts.get("acquisition_shares_12m")) or 0.0
    buyback = _f(facts.get("buyback_shares_12m")) or 0.0
    net = (sh - acq + buyback) / old - 1
    return {"pct": net, "gross_pct": ratio - 1, "basis": "인수·자사주 조정 순희석",
            "split": None, "acquisition_shares": acq}


def cash_runway_quarters(facts: dict) -> float | None:
    cash = _f(facts.get("cash"))
    burn_q = _series(facts, "ocf_q")[-1]["val"] if _series(facts, "ocf_q") else None
    if cash is None or burn_q is None or burn_q >= 0:
        return None
    return cash / abs(burn_q)


def top_customer_pct(facts: dict) -> float | None:
    v = _f(facts.get("top_customer_pct"))
    if v is None and isinstance(facts.get("text"), dict):
        v = _f(facts["text"].get("top_customer_pct"))
    if v is None:
        return None
    return v / 100 if v > 1 else v


# ────────────────────────────────────────────────────────── 판의 OS 해자

def _gm_series(facts: dict) -> list[float]:
    return [v for _p, v in _margin_series(facts)[0]][-6:]


def moat_platform_score(facts: dict) -> dict:
    """'판 전체가 그 위에서 돌아가는' 해자 점수 (0~100).

    완성품 1개에 대한 베팅이 아니라, 어떤 완성품·경쟁사가 이겨도 그 판이
    이 회사를 거쳐 가는지를 본다. 네 축과 한 축의 가산:
      ① 여러 고객사에 동시 공급(단일 고객 50%는 하드 컷) 25
      ② 반복·플랫폼 매출(소프트웨어·구독·로열티·설치기반) 20
      ③ 매출총이익률 수준 25
      ④ 매출총이익률 유지(최근 4분기) 15
      ⑤ 표준·OS·설계 채택(설치기반·디자인윈) 15
    """
    role = (facts.get("moat_role") or "unknown").lower()
    comps: list[dict] = []

    cust = top_customer_pct(facts)
    if cust is None:
        pts, known = 12, False
    elif cust < 0.15:
        pts, known = 25, True
    elif cust < 0.30:
        pts, known = 20, True
    elif cust < 0.40:
        pts, known = 13, True
    elif cust < 0.50:
        pts, known = 7, True
    else:
        pts, known = 0, True
    comps.append({"key": "multi_customer", "label": "다수 고객 동시 공급",
                  "points": pts, "max": 25, "known": known,
                  "detail": None if cust is None else f"최대 고객 {cust * 100:.1f}%"})

    rec = _f(facts.get("recurring_revenue_share"))
    if rec is None:
        pts, known = (10 if role == "platform" else 6 if role == "bottleneck" else 3), False
        detail = "반복매출 비중 미확인"
    else:
        pts = 20 if rec >= 0.50 else 14 if rec >= 0.30 else 8 if rec >= 0.15 else 3
        known, detail = True, f"반복매출 {rec * 100:.0f}%"
    comps.append({"key": "recurring", "label": "반복·플랫폼 매출",
                  "points": pts, "max": 20, "known": known, "detail": detail})

    gm, gm_pp, _basis = gross_margin(facts)
    if gm is None:
        pts, known = 8, False
    elif gm >= 0.60:
        pts, known = 25, True
    elif gm >= 0.45:
        pts, known = 20, True
    elif gm >= 0.35:
        pts, known = 16, True
    elif gm >= 0.25:
        pts, known = 10, True
    elif gm >= 0.15:
        pts, known = 5, True
    else:
        pts, known = 2, True
    comps.append({"key": "gross_margin", "label": "매출총이익률 수준",
                  "points": pts, "max": 25, "known": known,
                  "detail": None if gm is None else f"GM {gm * 100:.1f}%"})

    gms = _gm_series(facts)
    if len(gms) >= 4 and gm is not None:
        recent = gms[-4:]
        holds = sum(1 for g in recent if g >= max(0.15, gm - 0.03))
        pts = 15 if holds == 4 else 10 if holds == 3 else 0
        comps.append({"key": "gm_persistence", "label": "매출총이익률 유지",
                      "points": pts, "max": 15, "known": True,
                      "detail": f"최근 4분기 중 {holds}분기 유지"})
    else:
        comps.append({"key": "gm_persistence", "label": "매출총이익률 유지",
                      "points": 7, "max": 15, "known": False, "detail": "분기 마진 이력 부족"})

    if facts.get("platform_verified"):
        pts, known, detail = 15, True, "표준·OS 채택 확인"
    elif _f(facts.get("design_win_share")) is not None or facts.get("installed_base_verified"):
        pts, known, detail = 12, True, "설계 채택·설치기반 확인"
    elif role == "platform":
        pts, known, detail = 7, False, "플랫폼형 이름·사업구조(미확인)"
    elif role == "bottleneck":
        pts, known, detail = 5, False, "핵심 병목 부품(미확인)"
    else:
        pts, known, detail = 0, False, "표준·설치기반 증거 없음"
    comps.append({"key": "standard", "label": "표준·설계 채택",
                  "points": pts, "max": 15, "known": known, "detail": detail})

    total = sum(c["points"] for c in comps)
    confidence = sum(c["max"] for c in comps if c["known"]) / 100
    if total >= 70:
        label = "판의 OS"
    elif total >= 55:
        label = "핵심 병목·표준"
    elif total >= 40:
        label = "부품·고객 분산"
    else:
        label = "단일 고객·완성품 의존"
    return {"score": round(total), "label": label, "confidence": round(confidence, 2),
            "role": role, "components": comps}


def moat_type_and_label(facts: dict, moat: dict) -> tuple[str, str]:
    """미니앱 '발굴 풀' 두 갈래 필터용 값.

    platform_os = 어떤 완성품·경쟁사가 이겨도 그 판이 이 회사를 거쳐 가는 자리
    core_tech   = 특정 분야 압도적 기술을 가진 핵심 기술·부품 기업(정상 통과, 강등 아님)
    """
    comps = {c["key"]: c for c in moat.get("components") or []}
    rec = _f(facts.get("recurring_revenue_share")) or 0.0
    platform = (moat.get("role") == "platform" or rec >= 0.30
                or bool(facts.get("platform_verified"))
                or (comps.get("standard", {}).get("points", 0) >= 12)
                or (comps.get("recurring", {}).get("points", 0) >= 14))
    gm, _pp, basis = gross_margin(facts)
    cust = top_customer_pct(facts)
    bits = []
    if cust is not None:
        bits.append(f"최대 고객 {cust * 100:.0f}%")
    else:
        bits.append("고객 비중 미공시")
    if rec:
        bits.append(f"반복매출 {rec * 100:.0f}%")
    if gm is not None:
        bits.append(f"{'GM' if '총이익' in basis else '영업이익률'} {gm * 100:.0f}%")
    if facts.get("platform_verified") or facts.get("installed_base_verified"):
        bits.append("표준·설치기반 확인")
    head = "판의 OS·멀티 Moat" if platform else "핵심 기술·부품"
    return ("platform_os" if platform else "core_tech"), f"{head} ({' · '.join(bits)})"


def _series_growth(series: list[dict]) -> float | None:
    """처음→마지막 증가율. 점이 2개여도 계산한다(수주잔고 급증 판단)."""
    if len(series) < 2:
        return None
    a, b = series[0]["val"], series[-1]["val"]
    if a <= 0:
        return None
    return b / a - 1


def _consecutive_up(series: list[dict], n: int = 2) -> bool:
    vals = [z["val"] for z in series]
    if len(vals) < n + 1:
        return False
    tail = vals[-(n + 1):]
    return all(tail[i] < tail[i + 1] for i in range(len(tail) - 1))


# ────────────────────────────────────────────────────────── 5단계 보완 규칙 (2026-12-14)

def _norm_share(v: Any) -> float | None:
    """비중 정규화. 1 초과면 % 표기(55 → 0.55), 1 이하면 비율로 본다.

    top_customer_pct와 같은 관례다. *_pct 이름의 필드는 호출자가 100으로
    나눠 넘긴다 — 1% 공시(1.0)를 100%로 오독하지 않기 위해서다.
    """
    f = _f(v)
    if f is None or f < 0:
        return None
    f = f / 100 if f > 1 else f
    return f if f <= 1 else None


def customer_quote_of(facts: dict) -> str | None:
    """단일 고객 비중의 10-K 원문 인용. 없으면 None(요약으로 대신하지 않는다)."""
    text = facts.get("text") or {}
    for v in (facts.get("customer_quote"), text.get("customer_quote")):
        if isinstance(v, str) and v.strip():
            return v.strip()
    return None


def gov_revenue_share(facts: dict) -> float | None:
    """정부·국방 매출 비중(비율). 부문·지리 비중이나 고객 비중으로 대신하지 않는다.

    facts의 gov_revenue_share류(비율 또는 %)와 공시 본문 스캔의
    gov_share_pct(% 표기)만 본다. 확인 안 되면 None이다.
    """
    text = facts.get("text") or {}
    for key in ("gov_revenue_share", "government_revenue_share",
                "defense_revenue_share", "gov_share"):
        v = _norm_share(facts.get(key))
        if v is None:
            v = _norm_share(text.get(key))
        if v is not None:
            return v
    for key in ("gov_share_pct", "government_share_pct", "defense_share_pct"):
        for src in (facts, text):
            f = _f(src.get(key))
            if f is not None and 0 <= f <= 100:
                return f / 100
    return None


def gov_share_quote_of(facts: dict) -> str | None:
    text = facts.get("text") or {}
    for v in (facts.get("gov_share_quote"), text.get("gov_share_quote")):
        if isinstance(v, str) and v.strip():
            return v.strip()
    return None


def _gov_exposure(facts: dict) -> tuple[str, float | None]:
    """정부·국방 노출 상태: confirmed / unknown / not_applicable.

    confirmed는 비중 공시(>0)나 명시적 확인 플래그가 있을 때만이다.
    국방 태그·PoR 같은 신호만 있으면 unknown으로 남겨 needs_review에 올리고
    게이트 상한은 걸지 않는다(② "노출이 확인된 종목에만 적용").
    비중이 0으로 공시됐거나 신호가 전혀 없으면 not_applicable이다.
    """
    share = gov_revenue_share(facts)
    text = facts.get("text") or {}
    if share is not None:
        return ("confirmed", share) if share > 0 else ("not_applicable", share)
    if (facts.get("gov_exposure_verified") or facts.get("defense_exposure_verified")
            or text.get("gov_exposure_verified")):
        return "confirmed", None
    tags = set(facts.get("sector_tags") or [])
    signal = ("defense" in tags or text.get("program_of_record")
              or facts.get("por_verified") or facts.get("procurement_verified")
              or bool(facts.get("gov_evidence")) or gov_share_quote_of(facts) is not None)
    return ("unknown", None) if signal else ("not_applicable", None)


def _ttm_sum(facts: dict, key: str) -> float | None:
    """최근 4분기 합. 4분기가 안 되면 None(연환산으로 지어내지 않는다)."""
    s = _series(facts, key)
    if len(s) < 4:
        return None
    return sum(z["val"] for z in s[-4:])


def capex_ttm(facts: dict) -> float | None:
    """최근 4분기 capex 합(양수). SEC 태그는 양수, Nasdaq 표는 음수라 절댓값을 쓴다."""
    v = _f(facts.get("capex_ttm"))
    if v is not None:
        return abs(v)
    s = _series(facts, "capex_q")
    if len(s) >= 4:
        return sum(abs(z["val"]) for z in s[-4:])
    return None


def fcf_ttm(facts: dict) -> float | None:
    """FCF = OCF - capex. 둘 중 하나라도 미확인이면 None(OCF만으로 대신하지 않는다)."""
    v = _f(facts.get("fcf_ttm"))
    if v is not None:
        return v
    ocf, capex = ocf_ttm(facts), capex_ttm(facts)
    if ocf is None or capex is None:
        return None
    return ocf - capex


def capex_to_revenue(facts: dict) -> float | None:
    v = _norm_share(facts.get("capex_to_revenue"))
    if v is not None:
        return v
    capex, rev = capex_ttm(facts), revenue_ttm(facts)
    if capex is None or not rev or rev <= 0:
        return None
    return capex / rev


def _funded_backlog_series(facts: dict) -> list[dict]:
    """확정 funded 백로그 시계열만. 일반 수주잔고(RPO)로 대신하지 않는다(②㉡)."""
    return _series(facts, "funded_backlog_series")


def _backlog_two_step_growth(series: list[dict]) -> float | None:
    """최근 3점(2연속 증가 구간)의 합계 증가율. 점이 모자라면 None."""
    if len(series) < 3 or series[-3]["val"] <= 0:
        return None
    return series[-1]["val"] / series[-3]["val"] - 1


def _goodwill_ok(facts: dict) -> tuple[bool | None, str]:
    """인수 1년 내 영업권 손상 0인지. (True/False/None=미확인, 근거)

    손상 데이터 자체가 없으면 0으로 채우지 않고 미확인이다. 최근 4분기
    손상이 0으로 공시됐으면 인수 시점과 무관하게 통과다. 손상이 있으면
    인수일(acquisition_date)과의 간격으로만 판단하고, 인수일을 모르면
    미확인으로 남긴다.
    """
    flag = facts.get("goodwill_impairment_within_1y_of_acquisition")
    if isinstance(flag, bool):
        return (not flag), "인수 1년 내 영업권 손상 " + ("있음(확인)" if flag else "없음(확인)")
    amt = _f(facts.get("goodwill_impairment_12m"))
    if amt is not None:
        return (amt <= 0), f"최근 12개월 영업권 손상 {amt:,.0f}"
    s = _series(facts, "goodwill_impairment_q")
    if not s:
        return None, "영업권 손상 데이터 없음"
    recent = s[-4:]
    hits = [z for z in recent if z["val"] > 0]
    if not hits:
        return True, "최근 4분기 영업권 손상 0(공시 확인)"
    acq = _parse_date(str(facts.get("acquisition_date") or facts.get("last_acquisition_date") or ""))
    if acq is None:
        return None, "영업권 손상 있으나 인수일 미확인"
    for z in hits:
        d = _parse_date(z["period"])
        if d and 0 <= (d - acq).days <= 365:
            return False, f"인수 1년 내 영업권 손상 {z['val']:,.0f}({z['period']})"
    return True, "영업권 손상이 인수 1년 밖"


def gov_defense_gate(facts: dict) -> dict:
    """② 정부·국방 게이트. 컷이 아니라 미충족 시 관찰 상한이다.

    status: pass / unmet / unknown_exposure / not_applicable.
    조건별 status는 pass / fail / unknown으로 남기고, unknown은
    needs_review 코드로도 돌려준다. 숫자를 지어내서 통과시키지 않는다.
    """
    exposure, share = _gov_exposure(facts)
    gate: dict[str, Any] = {
        "status": exposure if exposure != "confirmed" else "unmet",
        "exposure": exposure,
        "gov_share": None if share is None else round(share, 4),
        "gov_share_quote": gov_share_quote_of(facts),
        "conditions": {},
        "acquisition_shares": _f(facts.get("acquisition_shares_12m")),
        "review": [],
    }
    if exposure == "unknown":
        gate["review"] = ["gov_share_unknown"]
        return gate
    if exposure == "not_applicable":
        return gate

    review: list[str] = []

    # ㉠ GM≥55% 또는 반복매출≥30% 또는 설치기반·로열티 확인
    gm, _gm_pp, gm_basis = gross_margin(facts)
    gm_real = gm if "총이익" in (gm_basis or "") else None  # 영업이익률 대체는 GM이 아니다
    rec = _norm_share(facts.get("recurring_revenue_share"))
    installed = (facts.get("installed_base_verified") or facts.get("royalty_verified")
                 or facts.get("installed_base_or_royalty_verified"))
    if not installed and facts.get("installed_base_verified") is False:
        installed = False  # 확인해 보니 없음(미확인과 구분)
    if gm_real is not None and gm_real >= CFG["gov_gm_min"]:
        a = ("pass", f"GM {gm_real * 100:.1f}% ≥ {CFG['gov_gm_min'] * 100:.0f}%")
    elif rec is not None and rec >= CFG["gov_recurring_min"]:
        a = ("pass", f"반복매출 {rec * 100:.0f}% ≥ {CFG['gov_recurring_min'] * 100:.0f}%")
    elif installed:
        a = ("pass", "설치기반·로열티 확인")
    elif gm_real is not None and rec is not None and installed is False:
        a = ("fail", f"GM {gm_real * 100:.1f}% · 반복매출 {rec * 100:.0f}% · 설치기반·로열티 없음")
    elif gm_real is not None and rec is not None:
        a = ("unknown", f"GM {gm_real * 100:.1f}% · 반복매출 {rec * 100:.0f}% · 설치기반·로열티 미확인")
        review.append("gov_gate_data_unknown")
    else:
        a = ("unknown", "GM·반복매출·설치기반 중 미확인 항목 있음")
        review.append("gov_gate_data_unknown")
    gate["conditions"]["margin_recurring"] = {"status": a[0], "why": a[1]}

    # ㉡ FCF≥0 또는 (funded 백로그 2연속 증가 + capex/매출≤10% + OCF 전환 경로 확인)
    fcf = fcf_ttm(facts)
    funded = _funded_backlog_series(facts)
    funded_up = _consecutive_up(funded)
    cxr = capex_to_revenue(facts)
    ocf_path = (facts.get("ocf_conversion_path_verified")
                or facts.get("ocf_turnaround_within_4q_verified"))
    if fcf is not None and fcf >= 0:
        b = ("pass", f"FCF {fcf:,.0f} ≥ 0")
    elif funded_up and cxr is not None and cxr <= CFG["gov_capex_rev_max"] and ocf_path:
        b = ("pass", f"funded 백로그 2연속 증가 · capex/매출 {cxr * 100:.1f}% · OCF 전환 경로 확인")
    elif fcf is not None and fcf < 0 and (
            (funded and not funded_up)
            or (cxr is not None and cxr > CFG["gov_capex_rev_max"])
            or ocf_path is False):
        b = ("fail", f"FCF {fcf:,.0f} < 0 · funded 백로그 경로 미충족")
    else:
        bits = []
        if fcf is None:
            bits.append("FCF 미확인")
            if capex_ttm(facts) is None:
                review.append("capex_unknown")
        if not funded:
            bits.append("funded 백로그 미확인")
            review.append("funded_backlog_unknown")
        if ocf_path is None:
            bits.append("OCF 전환 경로 미확인")
        b = ("unknown", " · ".join(bits) or "판정 데이터 미확인")
        if not bits:
            review.append("gov_gate_data_unknown")
    gate["conditions"]["cash"] = {"status": b[0], "why": b[1]}

    # ㉢ 유기적 순희석≤5%/년(인수 발행분 별도 표기) + 인수 1년 내 영업권 손상 0
    d = dilution(facts)  # pct는 인수 대가 주식을 뺀 유기적 순희석이다
    dp = d.get("pct")
    gw_ok, gw_why = _goodwill_ok(facts)
    acq_sh = d.get("acquisition_shares")
    acq_note = f" · 인수 발행분 {acq_sh:,.0f}주 별도" if acq_sh else ""
    if dp is not None and dp > CFG["gov_dilution_max"]:
        c = ("fail", f"유기적 순희석 {dp * 100:+.1f}% > {CFG['gov_dilution_max'] * 100:.0f}%{acq_note}")
    elif gw_ok is False:
        c = ("fail", gw_why + acq_note)
    elif dp is not None and dp <= CFG["gov_dilution_max"] and gw_ok:
        c = ("pass", f"유기적 순희석 {dp * 100:+.1f}% · {gw_why}{acq_note}")
    else:
        bits = []
        if dp is None:
            bits.append("유기적 순희석 미확인")
        if gw_ok is None:
            bits.append(gw_why)
            review.append("goodwill_impairment_unknown")
        c = ("unknown", " · ".join(bits) + acq_note)
    gate["conditions"]["dilution_goodwill"] = {"status": c[0], "why": c[1]}

    if all(cond["status"] == "pass" for cond in gate["conditions"].values()):
        gate["status"] = "pass"
    gate["review"] = sorted(set(review))
    return gate


def fcf_profile(facts: dict) -> dict:
    """④ FCF 적자의 성질. type: positive / working_capital / capex_heavy /
    other_deficit / unknown.

    운전자본형은 확정 백로그(funded 우선, 없으면 수주잔고 RPO) 2연속 증가에
    합계 +20%↑, capex/매출≤3%, GM 유지(1년 전 대비 -2pp 안쪽)를 모두 본다.
    capex형은 capex/매출≥15%다. 데이터가 없으면 unknown으로 남긴다.
    """
    ocf, capex, fcf = ocf_ttm(facts), capex_ttm(facts), fcf_ttm(facts)
    rev = revenue_ttm(facts)
    cxr = capex_to_revenue(facts)
    gm, gm_pp, _basis = gross_margin(facts)
    backlog = _funded_backlog_series(facts) or _series(facts, "backlog_series")
    two_step = _backlog_two_step_growth(backlog)
    prof: dict[str, Any] = {
        "type": "unknown",
        "fcf": fcf,
        "fcf_margin": (fcf / rev) if (fcf is not None and rev and rev > 0) else None,
        "capex_to_revenue": cxr,
        "backlog_two_step_growth": two_step,
        "gm_pp": gm_pp,
    }
    if fcf is None:
        return prof
    if fcf >= 0:
        prof["type"] = "positive"
    elif cxr is not None and cxr >= CFG["capex_heavy_min"]:
        prof["type"] = "capex_heavy"
    elif (cxr is not None and cxr <= CFG["wc_capex_rev_max"]
          and _consecutive_up(backlog)
          and two_step is not None and two_step >= CFG["wc_backlog_growth_min"]
          and gm is not None and gm_pp is not None and gm_pp >= CFG["wc_gm_pp_min"]):
        prof["type"] = "working_capital"
    else:
        prof["type"] = "other_deficit"
    return prof


def _sbc_ttm(facts: dict) -> float | None:
    v = _f(facts.get("sbc_ttm"))
    if v is not None:
        return v
    return _ttm_sum(facts, "sbc_q")


def _sbc_revenue_declining_3y(facts: dict) -> bool | None:
    """SBC/매출 3년 하락. 연도별 비중 목록이나 12분기 시계열(TTM 창 3개)로 본다.

    데이터가 모자라면 None이다 — 하락으로 지어내지 않는다.
    """
    flag = facts.get("sbc_revenue_3y_declining")
    if isinstance(flag, bool):
        return flag
    annual = facts.get("sbc_revenue_share_annual")
    if isinstance(annual, list):
        vals = [x for x in (_norm_share(v) for v in annual) if x is not None]
        if len(vals) >= 3:
            a, b, c = vals[-3], vals[-2], vals[-1]
            return a > b > c
    sbc = _series(facts, "sbc_q")
    rev = _series(facts, "revenue_q")
    if len(sbc) >= 12 and len(rev) >= 12:
        shares = []
        for end in (-9, -5, -1):  # 2년 전·1년 전·최근 TTM 창
            s_win = sbc[end - 3:end + 1] if end != -1 else sbc[-4:]
            r_win = rev[end - 3:end + 1] if end != -1 else rev[-4:]
            r_sum = sum(z["val"] for z in r_win)
            if r_sum <= 0:
                return None
            shares.append(sum(z["val"] for z in s_win) / r_sum)
        return shares[0] > shares[1] > shares[2]
    return None


def second_tranche_condition(facts: dict) -> dict:
    """③ 본진 두 번째 35%: 첫 GAAP 흑자 또는 SBC 제외 영업흑자.

    SBC 제외 영업흑자는 (영업이익+SBC)>0 이면서 FCF 마진≥5%이고
    SBC/매출이 3년 하락할 때만 인정한다. GM 유지로 대신하지 않는다.
    """
    ni = _q(facts, "net_income_q")
    ni_ttm = _ttm_sum(facts, "net_income_q")
    if facts.get("gaap_profitable") is True or (ni is not None and ni > 0) \
            or (ni_ttm is not None and ni_ttm > 0):
        return {"met": True, "basis": "첫 GAAP 흑자 확인", "review": []}
    review: list[str] = []
    sbc = _sbc_ttm(facts)
    if sbc is None:
        review.append("sbc_unknown")
    oi = _f(facts.get("operating_income_ttm"))
    if oi is None:
        oi = _ttm_sum(facts, "operating_income_q")
    prof = fcf_profile(facts)
    declining = _sbc_revenue_declining_3y(facts)
    if (oi is not None and sbc is not None and oi + sbc > 0
            and prof["fcf_margin"] is not None
            and prof["fcf_margin"] >= CFG["fcf_margin_min"]
            and declining):
        return {"met": True,
                "basis": f"SBC 제외 영업흑자(FCF 마진 {prof['fcf_margin'] * 100:.1f}% · SBC/매출 3년 하락)",
                "review": review}
    bits = []
    if oi is None or sbc is None:
        bits.append("영업이익·SBC 미확인")
    elif oi + sbc <= 0:
        bits.append("SBC 제외해도 영업적자")
    if prof["fcf_margin"] is None:
        bits.append("FCF 마진 미확인")
        if capex_ttm(facts) is None:
            review.append("capex_unknown")
    elif prof["fcf_margin"] < CFG["fcf_margin_min"]:
        bits.append(f"FCF 마진 {prof['fcf_margin'] * 100:.1f}% < {CFG['fcf_margin_min'] * 100:.0f}%")
    if declining is None:
        bits.append("SBC/매출 3년 추세 미확인")
    elif not declining:
        bits.append("SBC/매출 3년 하락 아님")
    return {"met": False,
            "basis": "첫 GAAP 흑자·SBC 제외 영업흑자 확인 전 (" + " · ".join(bits) + ")",
            "review": sorted(set(review))}


# ────────────────────────────────────────────────────────── 하드 컷 / 상한

def hard_cuts(facts: dict) -> list[dict]:
    cuts: list[dict] = []
    text = facts.get("text") or {}

    # ── 소버린 4대·병목 섹터 문턱 (2026-12-11 사용자 확정) ─────────────
    # 안보·디지털·인프라·특이점 어디에도 안 들어가면 발굴 풀의 후보가 아니다.
    # (일반 금융·제약·소비재·전통 제조, 태그가 없는 종목)
    _cats, why_not = sovereign_sectors.classify(
        facts.get("ticker"), facts.get("sector_tags"), facts.get("name") or "")
    if why_not:
        cuts.append({"code": "off_sovereign", "why": why_not, "value": None})

    if facts.get("shell") or facts.get("instrument") in {"etf", "spac", "fund", "shell"}:
        cuts.append({"code": "shell", "why": "운영회사가 아님", "value": facts.get("instrument")})

    if text.get("going_concern_doubt") is True or facts.get("going_concern") is True:
        cuts.append({"code": "going_concern", "why": "계속기업 의문 문구 확인",
                     "value": (text.get("form") or "10-Q")})

    cash = _f(facts.get("cash"))
    std = _f(facts.get("short_term_debt"))
    ocf = ocf_ttm(facts)
    if cash is not None and std is not None and std > 0 and cash < std and (ocf is None or ocf < 0):
        cuts.append({"code": "cash_vs_debt", "why": "현금이 단기 부채보다 적고 현금흐름 적자",
                     "value": {"cash": cash, "short_term_debt": std}})

    runway = cash_runway_quarters(facts)
    if runway is not None and runway < CFG["runway_cut_quarters"]:
        cuts.append({"code": "cash_runway", "why": f"현금으로 {runway:.1f}분기",
                     "value": round(runway, 2)})

    # ①·⑤ 고객 컷은 단일 고객 비중만 본다. 정부·국방·지리·부문 비중
    # (gov_revenue_share·segment_share 등)은 여기서 읽지 않으며, 사유에는
    # 10-K 원문 인용(customer_quote)을 붙인다. 인용이 없으면 없다고 적는다.
    cust = top_customer_pct(facts)
    if cust is not None and cust >= CFG["customer_cut"]:
        quote = customer_quote_of(facts)
        why = f"단일 고객 {cust * 100:.1f}%"
        why += f' — "{quote}"' if quote else " (원문 인용 customer_quote 없음)"
        cuts.append({"code": "single_customer", "why": why,
                     "value": round(cust, 4), "quote": quote})

    d = dilution(facts)
    dp = d["pct"]
    if dp is not None and dp >= CFG["dilution_cut"]:
        organic = _f(facts.get("organic_growth_pct"))
        backlog_series = _series(facts, "backlog_series")
        backlog_up = (_consecutive_up(backlog_series) or _consecutive_up(_series(facts, "arr_series"))
                      or (_series_growth(backlog_series) or 0) >= CFG["dilution_funded_backlog_min"]
                      or (_series_growth(_series(facts, "arr_series")) or 0) >= CFG["dilution_funded_backlog_min"]
                      or (_f(facts.get("backlog_growth_pct")) or 0) >= CFG["dilution_funded_backlog_min"]
                      or (_f(facts.get("arr_growth_pct")) or 0) >= CFG["dilution_funded_backlog_min"])
        funded_growth = (organic is not None and organic >= CFG["dilution_funded_organic_min"]
                         and backlog_up
                         and (runway is None or runway >= CFG["dilution_funded_runway_min"]))
        if not funded_growth:
            cuts.append({"code": "dilution", "why": f"12개월 순희석 {dp * 100:+.1f}%", "value": round(dp, 4)})

    raises = facts.get("capital_raises_12m")
    if raises is not None and raises >= 2 and (ocf is None or ocf < 0):
        cuts.append({"code": "serial_raise", "why": f"12개월 자금조달 {raises}회 + 현금흐름 적자",
                     "value": raises})

    lockup = _f(facts.get("lockup_shares_pct"))
    if lockup is None:
        lockup = _f(text.get("lockup_shares_pct"))
    if lockup is not None and lockup >= CFG["lockup_cut_pct"]:
        cuts.append({"code": "overhang_lockup", "why": f"90일 내 락업 {lockup * 100:.1f}%",
                     "value": round(lockup, 4)})

    mc = _f(facts.get("market_cap"))
    atm = _f(facts.get("atm_remaining"))
    if atm is None:
        atm = _f(text.get("atm_remaining"))
    if atm is not None and mc and atm / mc >= CFG["atm_cut_pct"]:
        cuts.append({"code": "overhang_atm", "why": f"ATM 잔여 시총 {atm / mc * 100:.1f}%",
                     "value": round(atm / mc, 4)})
    return cuts


def core_fit(facts: dict, st: dict | None = None, phil: dict | None = None,
             moat: dict | None = None) -> dict:
    """1군·100%의 섹터·철학 문턱. 세 갈래 중 하나면 통과한다.

    ① 병목 섹터: sector_tags가 SOVEREIGN_SECTORS와 하나라도 겹친다.
    ② 철학: 9축이 계산됐고 구간 하한 50↑ + 확인 3축↑.
    ③ 고마진·고성장: GPM 40%↑ + 매출 성장 20%↑ + OCF 흑자.
    WS(철강 가공·GPM 9.6%·태그 없음·철학 0/80)는 셋 다 못 넘는다.
    반대로 태그가 없어도 고마진·고성장(알테오젠 같은 핵심 기술)이나
    9축 확인이 강한 종목은 1군에 남는다.
    """
    st = st or stage_of(facts)
    tags = set(facts.get("sector_tags") or [])
    sector_fit = bool(tags & set(SOVEREIGN_SECTORS))
    gm = st.get("gm")
    growth = st.get("growth")
    ocf = st.get("ocf")
    # 고마진 우회로는 총이익률·영업이익률 대체 모두 40%를 쓴다. 대체 기준 문턱을
    # 낮추면 해운·유틸리티처럼 사이클 고점에 영업이익률만 높은 전통주가 1군에 든다.
    margin_growth_fit = (gm is not None and gm >= CFG["high_margin_core"]
                         and growth is not None and growth >= CFG["high_growth_core"]
                         and ocf is not None and ocf > 0)
    philosophy_fit = bool(phil and phil.get("status") == "computed"
                          and (phil.get("interval_lower") or 0) >= CFG["philosophy_core_min"]
                          and (phil.get("confirmed_count") or 0) >= 3)
    routes = [name for name, ok in (("sector", sector_fit), ("philosophy", philosophy_fit),
                                    ("margin_growth", margin_growth_fit)) if ok]
    return {"sector_fit": sector_fit, "philosophy_fit": philosophy_fit,
            "margin_growth_fit": margin_growth_fit, "routes": routes,
            "tags": sorted(tags & set(SOVEREIGN_SECTORS))}


def _margin_floors(facts: dict) -> tuple[float, float, str]:
    """(1군 마진 하한, 전통주 관찰 하한, 기준 이름). 총이익률과 영업이익률 대체를 나눈다."""
    _gm, _pp, basis = gross_margin(facts)
    if "영업이익률" in (basis or ""):
        return CFG["opm_core_min"], CFG["opm_traditional_min"], "영업이익률"
    return CFG["gm_core_min"], CFG["gm_traditional_min"], "매출총이익률"


def _margin_turnaround(facts: dict, st: dict) -> bool:
    """저마진 1군 차단의 유일한 예외 — 진짜 턴어라운드.

    5단계(마진 유지·반등 + 무증자 현금흐름 흑자)이고 GPM이 1년 전보다
    5pp 이상 올랐으며 OCF가 흑자일 때만. WS(GPM −3.62pp)는 해당하지 않는다.
    병목 섹터 종목도 이 예외 없이는 1군에 못 올라간다(소액·관찰로 남는다).
    """
    gm, gm_pp = st.get("gm"), st.get("gm_pp")
    _core, trad_min, _basis = _margin_floors(facts)
    return (st.get("stage") == 5 and gm is not None and gm >= trad_min
            and gm_pp is not None and gm_pp >= CFG["gm_turnaround_pp"]
            and (st.get("ocf") or 0) > 0)


def philosophy_gate(phil: dict) -> dict | None:
    """철학 게이트(2026-12-13 소유자 승인). 철학 문서 §8 강제.

    - 약함: 9축 계산됐고 점수 < 50 → 관찰 상한. 타이밍이 높아도
      자금 자격(소액·풀매수)을 열지 않는다.
    - 확인 부족: 미계산이거나 확인 축 < 3 → 소액 상한. 재지 않은
      철학으로 1군(풀매수)까지는 열지 않되, 약함이 확인된 것은
      아니므로 소액까지는 허용한다.
    기준값은 기존 philosophy_core_min(50)·확인 3축을 그대로 쓴다.
    가중치·단계 문턱은 바꾸지 않는다.
    """
    if phil.get("status") == "computed" and (phil.get("score") or 0) < CFG["philosophy_core_min"]:
        return {"code": "philosophy_weak_gate",
                "why": f"9축 {phil.get('score')}점 < {CFG['philosophy_core_min']:.0f}점"
                       f" · 확인 {phil.get('confirmed_count')}축",
                "blocked": ("풀매수 가능", "소액 선점 30%")}
    if phil.get("status") != "computed" or (phil.get("confirmed_count") or 0) < CFG["philosophy_gate_min_axes"]:
        why = ("9축 미확인" if phil.get("status") != "computed"
               else f"9축 {phil.get('score')}점 · 확인 {phil.get('confirmed_count')}축"
                    f" < {CFG['philosophy_gate_min_axes']}축")
        return {"code": "philosophy_thin_gate", "why": why,
                "blocked": ("풀매수 가능",)}
    return None


def caps(facts: dict, st: dict | None = None, phil: dict | None = None,
         moat: dict | None = None) -> tuple[list[dict], set[str]]:
    """verdict 상한. (사유 목록, 허용 등급 집합).

    2026-12-10 추가: 실제 매출 규모 하한 · GPM 하한 · 소버린 병목 섹터/철학 문턱.
    이 세 가지는 '풀매수 가능(1군)'만 막는다. 소액 선점 30%는 GPM 15% 미만 +
    병목 섹터 밖일 때만 함께 막는다(전통 저마진주가 소액으로도 남지 않게).
    """
    out: list[dict] = []
    allowed = {"제외", "관찰", "소액 선점 30%", "풀매수 가능"}
    st = st or stage_of(facts)
    text = facts.get("text") or {}

    # ── 1군 하한 ①: 실제 매출 규모 ────────────────────────────────
    rev = revenue_amount(facts)
    floor = CFG["revenue_core_min"].get(str(facts.get("market") or "US").upper()[:2],
                                         CFG["revenue_core_min"]["US"])
    if rev["ttm"] is None:
        out.append({"code": "revenue_unknown", "why": "매출액(4분기 합·연간·연환산) 없음"})
        allowed.discard("풀매수 가능")
    elif rev["ttm"] < floor:
        out.append({"code": "revenue_too_small",
                    "why": f"매출 {_money(rev['ttm'], rev['currency'])} < 하한 {_money(floor, rev['currency'])}"})
        allowed.discard("풀매수 가능")

    # ── 1군 하한 ②: GPM ───────────────────────────────────────────
    gm = st.get("gm")
    gm_core_min, gm_trad_min, gm_basis = _margin_floors(facts)
    tags = set(facts.get("sector_tags") or [])
    sector_fit = bool(tags & set(SOVEREIGN_SECTORS))
    turnover = _margin_turnaround(facts, st)
    if gm is None:
        out.append({"code": "gm_unknown", "why": "매출총이익률(또는 영업이익률 대체) 없음"})
        allowed.discard("풀매수 가능")
    elif gm < gm_trad_min and not sector_fit:
        out.append({"code": "low_margin",
                    "why": f"{gm_basis} {gm * 100:.1f}% · 병목 섹터 아님"})
        allowed.discard("풀매수 가능")
        allowed.discard("소액 선점 30%")
    elif gm < gm_core_min and not turnover:
        out.append({"code": "low_margin_core",
                    "why": f"{gm_basis} {gm * 100:.1f}% < 1군 하한 {gm_core_min * 100:.0f}%"})
        allowed.discard("풀매수 가능")

    # ── 1군 하한 ③: 소버린 병목 섹터 · 철학 ───────────────────────
    if moat is None:
        moat = moat_platform_score(facts)
    if phil is None:
        phil = philosophy_of(facts, moat)
    fit = core_fit(facts, st, phil, moat)
    if not fit["routes"]:
        why = "병목 섹터 태그 없음 · 철학 확인 부족 · 고마진·고성장 아님"
        if phil.get("status") == "computed":
            why += f" (철학 {phil.get('score')}점·확인 {phil.get('confirmed_count')}축)"
        out.append({"code": "off_sovereign_sector", "why": why})
        allowed.discard("풀매수 가능")

    # ── 철학 게이트: 힘 판정이 약하면 자금 자격 차단 (§8 강제) ──────
    gate = philosophy_gate(phil)
    if gate:
        out.append({"code": gate["code"], "why": gate["why"]})
        for v in gate["blocked"]:
            allowed.discard(v)

    # ── ① 단일 고객 미공시: 컷도 통과도 아니라 소액 30% 상한 ────────
    if top_customer_pct(facts) is None:
        out.append({"code": "customer_concentration_unknown",
                    "why": "단일 고객 비중 미공시 — 본진 70% 금지, 소액 30%까지"})
        allowed.discard("풀매수 가능")

    # ── ② 정부·국방 게이트: 노출 확인 종목만, 미충족은 관찰 상한 ────
    gov_gate = gov_defense_gate(facts)
    if gov_gate["status"] == "unmet":
        unmet = [f"{k}:{c['status']}" for k, c in gov_gate["conditions"].items()
                  if c["status"] != "pass"]
        out.append({"code": "gov_defense_gate",
                    "why": "정부·국방 게이트 미충족(" + " · ".join(unmet) + ") — 컷 아님, 관찰 상한"})
        allowed.discard("소액 선점 30%")
        allowed.discard("풀매수 가능")

    # ── ④ FCF 적자의 성질 ──────────────────────────────────────────
    prof = fcf_profile(facts)
    if prof["type"] == "capex_heavy":
        cxr = prof["capex_to_revenue"]
        if (ocf_ttm(facts) or 0) <= 0:
            out.append({"code": "fcf_capex_heavy",
                        "why": f"capex/매출 {cxr * 100:.1f}% · FCF 적자 — OCF 흑자까지 관찰 상한"})
            allowed.discard("소액 선점 30%")
            allowed.discard("풀매수 가능")
        else:
            out.append({"code": "fcf_capex_heavy",
                        "why": f"capex/매출 {cxr * 100:.1f}% · FCF 적자 — OCF 흑자 확인, 본진 70% 금지"})
            allowed.discard("풀매수 가능")
    elif prof["type"] == "working_capital" and st.get("stage", 0) >= 4:
        out.append({"code": "fcf_working_capital",
                    "why": f"운전자본형 FCF 적자(capex/매출 {prof['capex_to_revenue'] * 100:.1f}% · "
                           f"확정 백로그 2연속 +{prof['backlog_two_step_growth'] * 100:.0f}% · GM 유지)"
                           " — 4단계 소액 30% 허용, 본진 70% 금지"})
        allowed.discard("풀매수 가능")

    ocf = ocf_ttm(facts)
    if ocf is not None and ocf <= 0:
        out.append({"code": "ocf_negative", "why": f"TTM 영업현금흐름 {ocf:,.0f}"})
        allowed.discard("풀매수 가능")

    d = dilution(facts)
    dp, gross = d.get("pct"), d.get("gross_pct")
    if dp is not None and dp >= CFG["dilution_cut"]:
        organic = _f(facts.get("organic_growth_pct"))
        backlog = (_f(facts.get("backlog_growth_pct"))
                   or _f(facts.get("arr_growth_pct")))
        bits = [f"순희석 {dp * 100:+.1f}%"]
        if organic is not None:
            bits.append(f"유기 성장 {organic * 100:.0f}%")
        if backlog is not None:
            bits.append(f"수주잔고 {backlog * 100:.0f}%")
        out.append({"code": "dilution_growth_funded", "why": " · ".join(bits) + " (성장 목적 인정)"})
        allowed.discard("풀매수 가능")
    elif (dp if dp is not None else -1) >= CFG["dilution_watch"] or (gross or 0) >= CFG["dilution_cut"]:
        out.append({"code": "dilution_watch", "why": f"12개월 주식수 {(gross if gross is not None else dp) * 100:+.1f}%"})
        allowed.discard("풀매수 가능")

    runway = cash_runway_quarters(facts)
    if runway is not None and CFG["runway_cut_quarters"] <= runway < CFG["runway_watch_quarters"]:
        out.append({"code": "cash_runway", "why": f"현금 {runway:.1f}분기"})
        allowed.discard("풀매수 가능")

    mc = _f(facts.get("market_cap"))
    atm = _f(facts.get("atm_remaining")) if facts.get("atm_remaining") is not None else _f(text.get("atm_remaining"))
    if atm is not None and mc:
        if CFG["atm_watch_pct"] <= atm / mc < CFG["atm_cut_pct"]:
            out.append({"code": "atm_watch", "why": f"ATM 잔여 시총 {atm / mc * 100:.1f}%"})
            allowed.discard("풀매수 가능")
    elif text.get("atm_or_shelf") and facts.get("market") == "US":
        out.append({"code": "atm_watch", "why": "ATM·S-3 문구 확인, 잔여 한도 미확인"})
        allowed.discard("풀매수 가능")

    debt, cash = _f(facts.get("total_debt")), _f(facts.get("cash"))
    ebitda = _f(facts.get("ebitda"))
    if debt is not None and cash is not None and ebitda and ebitda > 0 and (debt - cash) / ebitda >= 3:
        out.append({"code": "net_debt_high", "why": f"순부채/EBITDA {(debt - cash) / ebitda:.1f}배"})
        allowed.discard("풀매수 가능")

    rev = revenue_ttm(facts)
    ps = _ps_ratio(facts)
    if ps is not None and ps >= CFG["ps_extreme"]:
        out.append({"code": "valuation_extreme", "why": f"P/S {ps:.0f}배"})
        allowed.discard("소액 선점 30%")
        allowed.discard("풀매수 가능")
    elif ps is not None and ps >= CFG["ps_watch"]:
        growth = st.get("growth")
        if growth is not None and growth >= CFG["ps_growth_exempt"]:
            out.append({"code": "valuation_high_growth",
                        "why": f"P/S {ps:.0f}배 · 매출 성장 {growth * 100:.0f}% — 나눠 진입"})
        else:
            out.append({"code": "valuation_stretched", "why": f"P/S {ps:.0f}배"})
            allowed.discard("소액 선점 30%")
            allowed.discard("풀매수 가능")

    if rev is None and ocf is None:
        out.append({"code": "data_thin", "why": "핵심 수치(매출·현금흐름) 없음"})
        for k in ("소액 선점 30%", "풀매수 가능"):
            allowed.discard(k)
    return out, allowed


# ────────────────────────────────────────────────────────── 9축(기업의 힘 판정)
# src/app.js의 score8과 같은 산식이다. 가중 W0(합 100):
#   mono 20 · dur 15 · secret 15 · sos 15 · lead 15 · para 5 · network 5 · ai 5 · gov 5
# 상태값: 확인 1.0 · 부분확인 0.5 · 불리 0.0 · 0점 0.0 · not_computed(미확인, 분모에서 제외).
# 0점은 리더 축 전용이다: 판뒤집기 창업자가 아니라는 확인된 0점이지, 확인된
# 약함(불리)이 아니다. 값은 불리와 같은 0.0이고 분모에 들어간다.
# 점수 = 확인된 축의 가중 평균. 구간 = 미확인 축을 0점으로 본 하한 ~ 1점으로 본 상한.
#   하한 = Σ(확인 축 가중×값) / 100 × 100, 상한 = (하한 분자 + 미확인 축 가중) / 100 × 100.
#   하한·상한은 "미확인 축이 전부 0점·전부 1점일 때"의 양극단이지, 오차범위가 아니다.
#   불리는 확인된 약함이라 분모에 들어가고, not_computed는 분모에서 빠진다.
#
# 파이프라인 facts만으로 판정할 수 있는 축은 5개(mono·dur·sos·gov·network)다.
# network는 data/network_n8.json(대시보드 N8 스냅샷)으로 연결했고, 파일에
# 종목이 없으면 수기 스냅샷의 network를 폴백으로 쓴다. 나머지 4개
# (secret·para·lead·ai)는 수기 판정 데이터에서 온다. `pipeline_runner`가
# `manual_axes.json` 스냅샷을 facts["manual_axes"]로 붙이면 philosophy_of가
# 그 값을 쓰고, 스냅샷에 없는 종목·축은 파이프라인에서 not_computed로 남긴다.
# 숫자를 지어내서 채우지 않는다. 스냅샷 원본은 src/lens_data.js의
# SECRET·PARA·FOUNDER·AIACC와 src/scores_snapshot.json의 N8이다. lead의
# "불리"는 확인된 약함이 아니라 리더 0점(판뒤집기 창업자 아님)이다.
# RULES.md 리더 규칙에 따른다.
# 이 philosophy.score는 9축 점수이며, verdict의 score(타이밍 판정 점수:
# 재무 60% + 해자 40%)와는 다른 숫자다. verdict·stage·score 판정은
# philosophy와 무관하게 그대로 계산한다(단, verdict 상한은 철학 게이트가 건다).

AX_WEIGHTS = {"mono": 20, "dur": 15, "secret": 15, "sos": 15, "lead": 15,
              "para": 5, "network": 5, "ai": 5, "gov": 5}
AX_STATUS_VALUE = {"확인": 1.0, "부분확인": 0.5, "불리": 0.0, "0점": 0.0}


def _por_status(facts: dict) -> tuple[str, str]:
    """정부·산업 검증(PoR) 신호. stage_of의 por 판정과 같은 입력이다.
    confirmed: PoR·양산 문구 확인 / partial: 조달 문구·수주 2연속 증가·잔고 +20%↑
    none: 신호 없음(없음이 곧 '정부 검증 없음'이 아니라 미확인이다).

    감사 후속 4번: 공시 스캔이 버리던 PoR 신호를 facts["gov_evidence"]에
    저장해 두면(파이프라인이 채운다) 그걸 먼저 본다. gov_evidence가 없어도
    예전 입력(text.program_of_record·por_verified)은 그대로 쓴다.
    """
    text = facts.get("text") or {}
    gov = facts.get("gov_evidence") or {}
    por = (text.get("program_of_record") or facts.get("por_verified")
           or gov.get("por_verified"))
    if por:
        signals = gov.get("por_signals") or text.get("por_signals") or []
        if signals:
            return "confirmed", "PoR·양산 단계 확인(신호: " + ", ".join(signals[:3]) + ")"
        return "confirmed", "PoR·양산 단계 확인"
    backlog_up = _consecutive_up(_series(facts, "backlog_series"))
    arr_up = _consecutive_up(_series(facts, "arr_series"))
    if (facts.get("procurement_verified") or gov.get("procurement_verified")
            or backlog_up or arr_up
            or (_f(facts.get("backlog_growth_pct")) or 0) >= 0.20):
        return "partial", "조달 문구·수주 증가 확인, PoR 미확인"
    return "none", "정부·산업 검증 신호 없음"


def _backlog_known(facts: dict) -> bool:
    """수주잔고가 어느 형태로든 확인됐는지. 시계열·검증 플래그·본문 금액 중 하나라도 있으면 안다.

    본문 금액(backlog_usd)은 1건이라 증가율은 못 재지만, 잔고 자체가 공시됐다는
    사실은 안다. 증가율 판단(2연속·+20%)에는 시계열만 쓴다.
    """
    if _series(facts, "backlog_series") or _series(facts, "arr_series"):
        return True
    if facts.get("backlog_verified"):
        return True
    if _f(facts.get("backlog_usd")) is not None:
        return True
    return _f((facts.get("text") or {}).get("backlog_usd")) is not None


def _axis(status: str, weight: int, why: str) -> dict:
    return {"status": status, "value": AX_STATUS_VALUE.get(status),
            "weight": weight, "why": why}


def _mono_axis(facts: dict, moat: dict) -> dict:
    """독점·플랫폼 복리 — 해자 점수의 라벨 그대로.
    확인은 moat_badge와 같은 확인 범위(60%)를 요구한다. 해자 입력이 얇으면
    낮은 점수를 '불리'로 단정하지 않고 not_computed로 남긴다."""
    score, conf = moat.get("score"), moat.get("confidence", 0)
    if conf < CFG["moat_confidence_min"]:
        return _axis("not_computed", AX_WEIGHTS["mono"],
                     f"해자 입력 확인 부족(확인 범위 {conf:.0%}, 60% 미만) — "
                     f"해자 {score}점은 참고만")
    if score >= 70:
        return _axis("확인", AX_WEIGHTS["mono"], f"판의 OS 해자 {score}점")
    if score >= 55:
        return _axis("부분확인", AX_WEIGHTS["mono"], f"핵심 병목·표준 해자 {score}점")
    return _axis("불리", AX_WEIGHTS["mono"],
                 f"해자 {score}점 — 단일 고객·완성품 의존")


def _dur_axis(facts: dict, moat: dict) -> dict:
    """10년 내구성 — 파이프라인에서 관측되는 3항만으로 판정한다.
    마진 유지(최근 4분기 유지) · 반복매출 30%↑ · 계약 잔고(PoR·수주 증가).
    전환비용·네트워크 효과·브랜드 등 나머지 내구성 항목은 파이프라인에 없어
    이 규칙에 들어가지 않는다. app.js와 같이 내구성 축에는 '불리'가 없다:
    긍정 근거가 없으면 미확인(not_computed)이지 약함 판정이 아니다."""
    comps = {c["key"]: c for c in moat.get("components") or []}
    gm_p = comps.get("gm_persistence", {})
    rec = comps.get("recurring", {})
    por_status, _why = _por_status(facts)
    backlog_up = (_consecutive_up(_series(facts, "backlog_series"))
                  or _consecutive_up(_series(facts, "arr_series")))
    backlog_known = _backlog_known(facts) or por_status != "none"
    items = [
        ("마진 유지", bool(gm_p.get("known")), gm_p.get("points", 0) == 15),
        ("반복매출", bool(rec.get("known")), rec.get("points", 0) >= 14),
        ("계약 잔고", backlog_known, por_status == "confirmed" or backlog_up),
    ]
    known = [name for name, k, _p in items if k]
    positive = [name for name, k, p in items if k and p]
    if not known:
        return _axis("not_computed", AX_WEIGHTS["dur"],
                     "내구성 관측 항목(마진 유지·반복매출·계약 잔고) 모두 미확인")
    if len(positive) == len(known) and len(known) >= 2:
        return _axis("확인", AX_WEIGHTS["dur"], " · ".join(positive) + " 모두 확인")
    if positive:
        weak = [n for n, k, p in items if k and not p]
        unknown = [n for n, k, _p in items if not k]
        bits = []
        if weak:
            bits.append(" · ".join(weak) + " 미달")
        if unknown:
            bits.append(" · ".join(unknown) + " 미확인")
        return _axis("부분확인", AX_WEIGHTS["dur"],
                     " · ".join(positive) + " 확인, " + ", ".join(bits))
    return _axis("not_computed", AX_WEIGHTS["dur"],
                 " · ".join(known) + " 확인됐으나 긍정 근거 없음")


def _sos_axis(facts: dict, moat: dict) -> dict:
    """시스템 핵심도 — moat_type 그대로. 판의 OS형이면 확인(해자 55↑)·부분,
    핵심 기술·부품형은 해자 40↑일 때만 부분. 그 아래는 '중심 노드가 아님'과
    '모름'을 파이프라인이 구분하지 못해 not_computed로 남긴다."""
    moat_type, _label = moat_type_and_label(facts, moat)
    score = moat.get("score")
    if moat_type == "platform_os":
        if score >= 55:
            return _axis("확인", AX_WEIGHTS["sos"], f"판의 OS형(해자 {score}점)")
        return _axis("부분확인", AX_WEIGHTS["sos"], f"판의 OS형이나 해자 {score}점으로 약함")
    if score >= 40:
        return _axis("부분확인", AX_WEIGHTS["sos"],
                     f"핵심 기술·부품형(해자 {score}점) — 시스템 중심 노드 증거는 약함")
    return _axis("not_computed", AX_WEIGHTS["sos"],
                 "시스템 핵심도 근거 없음(핵심 기술·부품형, 중심 노드 증거 없음)")


def _gov_axis(facts: dict) -> dict:
    """정부·산업 검증 — PoR 신호 그대로. 신호가 없으면 불리가 아니라 미확인:
    공시 본문을 스캔하지 않았을 수 있다."""
    status, why = _por_status(facts)
    if status == "confirmed":
        return _axis("확인", AX_WEIGHTS["gov"], why)
    if status == "partial":
        return _axis("부분확인", AX_WEIGHTS["gov"], why)
    return _axis("not_computed", AX_WEIGHTS["gov"],
                 "정부·산업 검증 신호 없음 — 공시 본문 미스캔일 수 있어 불리로 보지 않음")


def _network_axis(facts: dict) -> dict:
    """네트워크 접근권 — 대시보드 N8을 facts["network_n8"]로 연결한다(감사 후속 4번).

    판정 기준은 docs/philosophy.md §2와 같다: N8≥75 확인, 그 미만 부분확인,
    그래프에서 닿는 경로가 없으면(outside) 미확인, 파일에 종목이 없으면 미확인.
    N8 값 자체는 총점에 따로 더하지 않는다(철학 축에 이미 들어간 값이다).
    """
    entry = facts.get("network_n8") or {}
    n8 = _f(entry.get("n8"))
    if not entry or n8 is None:
        return _axis("not_computed", AX_WEIGHTS["network"],
                     "핵심 8노드 근접도(N8) — 네트워크 그래프 데이터 파일에 해당 종목 없음")
    if entry.get("outside"):
        return _axis("not_computed", AX_WEIGHTS["network"],
                     "그래프에서 핵심 8노드와 닿는 독립 경로 없음 · 네트워크 밖 또는 아직 미조사(정보 부족≠불리)")
    lineage = _f(entry.get("lineage"))
    coalition = _f(entry.get("coalition"))
    why = f"접근권 {n8:.0f}"
    if lineage is not None and coalition is not None:
        why += f" (계보 {lineage:.0f} · 동맹 {coalition:.0f})"
    if n8 >= 75:
        return _axis("확인", AX_WEIGHTS["network"], why)
    return _axis("부분확인", AX_WEIGHTS["network"], why)


# 수기 5축의 파이프라인 기본값. `facts["manual_axes"]`에 해당 축이 있으면
# 그 값을 쓰고, 없으면 이 기본값(not_computed)으로 남긴다. 숫자를 지어내서
# 채우지 않는다. 스냅샷은 `automation/sovereign/manual_axes.json`
# (`extract_manual_axes.py`가 src/lens_data.js 등에서 생성)이다.
# network는 data/network_n8.json으로 먼저 연결하고(_network_axis),
# 파일에 없는 종목은 스냅샷 network를 폴백으로 쓴다.
_AX_NOT_COMPUTED_WHY = {
    "network": "핵심 8노드 근접도(N8) — 네트워크 그래프 데이터 파일에 해당 종목 없음",
    "secret": "숨은 가설 분석은 리포트 §7·§8 수기 분석에만 있음",
    "para": "기술·유통 변화 3칸(PARA)은 수기 판정만 있음. 빠른 성장만으로는 부족",
    "lead": "창업자·리더 수기 판정(FOUNDER) 없음. 희석 데이터만으로 리더를 판정하지 않음",
    "ai": "AI 가속 루프 증거(AIACC) 수집 안 함",
}


def _manual_axis(facts: dict, key: str) -> dict | None:
    """수기 스냅샷에 있는 축 하나. 없거나 상태가 잘못됐으면 None(기본값을 쓴다).
    lead의 '0점'은 확인된 약함(불리)이 아니라 리더 0점(판뒤집기 창업자 아님)
    이다. 값 0.0·분모 포함으로 불리와 수학은 같고, 라벨만 다르다. why에 그
    뜻을 적는다."""
    row = (facts.get("manual_axes") or {}).get(key)
    if not isinstance(row, dict):
        return None
    status = row.get("status")
    if status not in AX_STATUS_VALUE and status != "not_computed":
        return None
    axis = _axis(status, AX_WEIGHTS[key], row.get("why") or _AX_NOT_COMPUTED_WHY[key])
    if isinstance(row.get("src"), str) and row["src"].startswith("http"):
        axis["src"] = row["src"]
    return axis


def _network_axis_merged(facts: dict) -> dict:
    """network 축: 라이브 N8(_network_axis)이 있으면 그걸 쓰고, 파일에
    종목이 없어 not_computed면 수기 스냅샷의 network를 폴백으로 쓴다."""
    live = _network_axis(facts)
    if live["status"] != "not_computed":
        return live
    return _manual_axis(facts, "network") or live


def philosophy_of(facts: dict, moat: dict) -> dict:
    """9축(기업의 힘 판정). src/app.js score8과 같은 가중·상태값·구간 산식.
    status: computed(확인된 축 1개↑) / not_computed(확인된 축 0개).
    score: 확인된 축의 가중 평균(0~100). interval_lower/upper: 미확인 축을
    전부 0점·전부 1점으로 본 양극단. axis_scores: 9축 전부, 증거가 없으면
    status "not_computed"·value null.
    5축(network·secret·para·lead·ai)은 facts["manual_axes"]가 있을 때만
    채우고, 없으면 not_computed로 남긴다."""
    axes = {
        "mono": _mono_axis(facts, moat),
        "dur": _dur_axis(facts, moat),
        "network": _network_axis_merged(facts),
        "sos": _sos_axis(facts, moat),
        "gov": _gov_axis(facts),
        "secret": _manual_axis(facts, "secret") or _axis(
            "not_computed", AX_WEIGHTS["secret"], _AX_NOT_COMPUTED_WHY["secret"]),
        "para": _manual_axis(facts, "para") or _axis(
            "not_computed", AX_WEIGHTS["para"], _AX_NOT_COMPUTED_WHY["para"]),
        "lead": _manual_axis(facts, "lead") or _axis(
            "not_computed", AX_WEIGHTS["lead"], _AX_NOT_COMPUTED_WHY["lead"]),
        "ai": _manual_axis(facts, "ai") or _axis(
            "not_computed", AX_WEIGHTS["ai"], _AX_NOT_COMPUTED_WHY["ai"]),
    }
    confirmed = {k: a for k, a in axes.items() if a["status"] in AX_STATUS_VALUE}
    total_w = sum(AX_WEIGHTS.values())
    kw = sum(a["weight"] for a in confirmed.values())
    weighted = sum(a["weight"] * a["value"] for a in confirmed.values())
    n = len(confirmed)
    if n == 0:
        return {"status": "not_computed", "confirmed_count": 0, "score": None,
                "interval_lower": None, "interval_upper": None,
                "coverage": 0.0, "axis_scores": axes,
                "weights_version": "W0 2026-12-10",
                "reason": "파이프라인 facts로 판정할 수 있는 9축이 하나도 없음"}
    return {"status": "computed", "confirmed_count": n,
            "score": round(weighted / kw * 100, 1),
            "interval_lower": round(weighted / total_w * 100, 1),
            "interval_upper": round((weighted + (total_w - kw)) / total_w * 100, 1),
            "coverage": round(kw / total_w, 2),
            "axis_scores": axes,
            "weights_version": "W0 2026-12-10",
            "reason": None}


# ────────────────────────────────────────────────────────── 단계 판정

def stage_of(facts: dict) -> dict:
    growth, growth_basis = revenue_yoy(facts)
    gm, gm_pp, margin_basis = gross_margin(facts)
    ocf = ocf_ttm(facts)
    d = dilution(facts)
    dp = d["pct"]
    cust = top_customer_pct(facts)
    text = facts.get("text") or {}
    backlog_up = _consecutive_up(_series(facts, "backlog_series"))
    arr_up = _consecutive_up(_series(facts, "arr_series"))
    recurring = _f(facts.get("recurring_revenue_share"))

    evidence = [{"what": "매출 성장률", "value": None if growth is None else round(growth, 4),
                 "basis": growth_basis}]
    if gm is not None:
        evidence.append({"what": margin_basis, "value": round(gm, 4),
                         "delta_pp": None if gm_pp is None else round(gm_pp, 2)})
    if ocf is not None:
        evidence.append({"what": "영업현금흐름(최근 4분기 또는 누적)", "value": ocf, "trend": ocf_trend(facts)})
    if dp is not None:
        evidence.append({"what": "12개월 순희석", "value": round(dp, 4), "basis": d["basis"]})
    if cust is not None:
        ev = {"what": "단일 고객 비중", "value": round(cust, 4)}
        if customer_quote_of(facts):
            ev["quote"] = customer_quote_of(facts)
        evidence.append(ev)
    # ⑤ 정부·국방 비중은 고객 비중과 별도 항목으로만 남긴다(바꿔 쓰지 않는다).
    gov_share = gov_revenue_share(facts)
    if gov_share is not None:
        ev = {"what": "정부·국방 매출 비중", "value": round(gov_share, 4)}
        if gov_share_quote_of(facts):
            ev["quote"] = gov_share_quote_of(facts)
        evidence.append(ev)
    por_status, _por_why = _por_status(facts)
    por = por_status != "none"
    if backlog_up or arr_up:
        evidence.append({"what": "수주잔고·ARR 2연속 증가", "value": True})

    # 5단계: 마진(반등 또는 유지) + 무증자 현금흐름 흑자
    # 5단계: 마진 유지·반등 + 증자 없는 현금흐름 흑자.
    # 고마진(35%↑)은 2pp 안쪽 하락까지 '유지'로 본다(물리 병목 예외, ASML형).
    # 성장·PoR·고마진 중 하나는 있어야 한다 — 성숙 저성장 기업이 자동으로 '풀매수'이 되지 않게.
    margin_holds = (gm is not None and gm >= 0.20
                    and (gm_pp is None or gm_pp >= -2.0 or gm >= 0.35))
    growth_or_orders = ((growth is not None and growth >= 0.10) or (gm is not None and gm >= 0.40)
                        or por)
    stage5 = (margin_holds and ocf is not None and ocf > 0
              and (dp is None or dp <= 0.03) and growth_or_orders)
    if stage5:
        return {"stage": 5, "phase": "5", "why": "마진·현금흐름·무증자 동시 충족", "evidence": evidence,
                "growth": growth, "gm": gm, "gm_pp": gm_pp, "ocf": ocf, "dilution": dp}

    stage4 = por
    if stage4:
        late = (ocf is not None and ocf > 0) or (gm_pp is not None and gm_pp >= CFG["gm_up_pp"]) \
            or ocf_trend(facts) in {"흑자 전환", "적자 축소"}
        return {"stage": 4, "phase": "4-late" if late else "4-early",
                "why": "PoR·반복 수주 또는 잔고 2연속 증가",
                "evidence": evidence, "growth": growth, "gm": gm, "gm_pp": gm_pp, "ocf": ocf, "dilution": dp}

    multi = cust is not None and cust < CFG["customer_cut"]
    if growth is not None and growth >= CFG["stage3_growth"] and (multi or (gm is not None and gm >= 0.25)):
        late = growth >= CFG["stage3late_growth"] and (gm is not None and gm >= 0.20)
        return {"stage": 3, "phase": "3-late" if late else "3-early",
                "why": "성장 + 고객 분산·마진" if multi else "성장 + 높은 마진(고객 비중 미확인)",
                "evidence": evidence, "growth": growth, "gm": gm, "gm_pp": gm_pp, "ocf": ocf, "dilution": dp}

    proc = bool(text.get("program_of_record")) or bool(facts.get("procurement_verified"))
    if proc:
        return {"stage": 2, "phase": "2", "why": "조달·인증 문구만 확인",
                "evidence": evidence, "growth": growth, "gm": gm, "gm_pp": gm_pp, "ocf": ocf, "dilution": dp}
    return {"stage": 1, "phase": "1", "why": "필수 영역이나 진입 증거 없음",
            "evidence": evidence, "growth": growth, "gm": gm, "gm_pp": gm_pp, "ocf": ocf, "dilution": dp}


DART_REVIEW_CODE = {
    "key_missing": "dart_key_missing",
    "key_invalid": "dart_key_invalid",
    "blocked_ip": "dart_blocked_ip",
    "mapping_missing": "dart_corp_mapping_missing",
    "no_data": "dart_no_data",
    "unreachable": "dart_unreachable",
    "rate_limited": "dart_rate_limited",
    "maintenance": "dart_maintenance",
    "bad_request": "dart_bad_request",
    "error": "dart_error",
}


def _dart_review_code(facts: dict) -> str:
    """한국 OCF가 빈 이유를 그대로 드러낸다. 모르면 '키 없음'이 아니라 '조회 안 함'."""
    dart = facts.get("dart") or {}
    status = str(dart.get("status") or "").strip()
    if not status:
        return "dart_unchecked"
    return DART_REVIEW_CODE.get(status, "dart_error")


def _needs_review(facts: dict, st: dict) -> list[str]:
    out: list[str] = []
    text = facts.get("text") or {}
    if facts.get("market") == "US" and not text.get("text_scanned"):
        out.append("filing_text_unread")
    cust = top_customer_pct(facts)
    if cust is None:
        out.append("customer_concentration_unknown")
    elif cust >= CFG["customer_cut"] and customer_quote_of(facts) is None:
        out.append("customer_quote_missing")
    # ②·⑤ 정부·국방 게이트의 미확인 항목은 숫자로 채우지 않고 그대로 올린다.
    out.extend(gov_defense_gate(facts)["review"])
    # ③·④ 본진·FCF 판정에 필요한 SBC·capex가 없으면 미확인으로 남긴다.
    if st.get("stage", 0) >= 4:
        if _sbc_ttm(facts) is None and second_tranche_condition(facts)["met"] is False:
            out.append("sbc_unknown")
        if capex_ttm(facts) is None and ocf_ttm(facts) is not None:
            out.append("capex_unknown")
    if ocf_ttm(facts) is None:
        out.append("ocf_unknown")
        if facts.get("market", "").startswith("KR"):
            out.append(_dart_review_code(facts))
    if not _backlog_known(facts):
        out.append("backlog_unknown")
    atm_remaining = (_f(facts.get("atm_remaining"))
                     if facts.get("atm_remaining") is not None
                     else _f((facts.get("text") or {}).get("atm_remaining")))
    if (facts.get("text") or {}).get("atm_or_shelf") and atm_remaining is None:
        out.append("atm_remaining_unknown")
    if st.get("growth") is None:
        out.append("revenue_growth_unknown")
    if facts.get("shares") is None:
        out.append("shares_unknown")
    if facts.get("market_cap") is None:
        out.append("valuation_unknown")
    return sorted(set(out))


def _money(v: float | None, currency: str = "USD") -> str:
    """1군 하한 문구용 짧은 금액 표기(카드 표시와 같은 규칙)."""
    if v is None:
        return "—"
    if currency == "KRW":
        if abs(v) >= 1e12:
            return f"{v / 1e12:.1f}조원"
        return f"{v / 1e8:,.0f}억원"
    sym = "€" if currency == "EUR" else "$"
    if abs(v) >= 1e9:
        return f"{sym}{v / 1e9:.1f}B"
    if abs(v) >= 1e6:
        return f"{sym}{v / 1e6:,.0f}M"
    return f"{sym}{v / 1e3:,.0f}K"


def _score(facts: dict, st: dict, caps_list: list[dict], moat: dict | None = None) -> int:
    s = st["stage"] * 12
    g = st.get("growth") or 0
    s += max(0, min(20, round(g * 40)))
    gm = st.get("gm") or 0
    s += 10 if gm >= 0.40 else (6 if gm >= 0.25 else 0)
    s += 10 if (st.get("ocf") or 0) > 0 else 0
    cust = top_customer_pct(facts)
    s += 5 if cust is not None and cust < 0.30 else 0
    if (facts.get("total_debt") or 0) < (facts.get("cash") or 0):
        s += 5
    # 고객 미공시 상한은 해자 점수(다수 고객 축 미확인)에 이미 반영돼 있어
    # 타이밍 점수에서 또 깎지 않는다.
    s -= 5 * len([c for c in caps_list
                  if c["code"] not in {"atm_watch", "customer_concentration_unknown"}])
    s = max(0, min(100, s))
    m = (moat or {}).get("score")
    if m is not None:  # 해자는 정렬용 가산점(0.6 재무 + 0.4 해자)
        s = round(0.6 * s + 0.4 * m)
    return max(0, min(100, s))


# ────────────────────────────────────────────────────────── 최종 판정

def philosophy_alignment(verdict: str, phil: dict) -> dict:
    """자금 자격(verdict)과 기업의 힘 판정(9축)의 충돌을 드러낸다.

    철학 문서 §8: 타이밍이 높아도 힘 판정이 낮으면 들어가지 않는다.
    2026-12-13부터 philosophy_gate가 caps에서 verdict 상한으로 강제하므로
    정상 경로에서는 충돌 verdict가 나오지 않는다. 이 진단은 게이트를
    우회하는 경로가 생겨도 충돌이 조용히 묻히지 않게 남기는 안전망이다.
    기준은 게이트와 같다: 철학 50점, 확인 3축.
    """
    if verdict not in ("소액 선점 30%", "풀매수 가능"):
        return {"status": "not_applicable", "reasons": []}
    if phil.get("status") != "computed":
        return {"status": "unknown",
                "reasons": ["9축 미확인인데 자금 자격이 열려 있음"],
                "review_code": "philosophy_unknown"}
    reasons = []
    if (phil.get("score") or 0) < CFG["philosophy_core_min"]:
        reasons.append(f"9축 {phil.get('score')}점 < {CFG['philosophy_core_min']:.0f}점")
        return {"status": "weak", "reasons": reasons,
                "review_code": "philosophy_weak"}
    if (phil.get("confirmed_count") or 0) < 3:
        reasons.append(f"확인 {phil.get('confirmed_count')}축 < 3축"
                       f" (구간 {phil.get('interval_lower')}~{phil.get('interval_upper')})")
        return {"status": "thin", "reasons": reasons,
                "review_code": "philosophy_thin"}
    return {"status": "aligned", "reasons": []}


def score_company(facts: dict, ctx: dict | None = None) -> dict:
    ctx = ctx or {}
    ticker = facts.get("ticker") or "?"
    cuts = hard_cuts(facts)
    moat = moat_platform_score(facts)
    st = stage_of(facts)
    phil = philosophy_of(facts, moat)
    cap_list, allowed = caps(facts, st=st, phil=phil, moat=moat)
    fit = core_fit(facts, st, phil, moat)
    stage, phase = st["stage"], st["phase"]

    # 단계 → 등급 (자금 규칙)
    if stage <= 2:
        base = "관찰"
    elif stage == 3:
        base = "소액 선점 30%" if phase == "3-late" else "관찰"
    elif stage == 4:
        base = "풀매수 가능" if phase == "4-late" else "소액 선점 30%"
    else:
        base = "풀매수 가능"

    verdict = base
    if verdict not in allowed:
        # 허용된 것 중 가장 높은 등급
        for v in ("풀매수 가능", "소액 선점 30%", "관찰"):
            if v in allowed:
                verdict = v
                break
    if cuts:
        verdict = "제외"

    # 자금 집행 계획 — ③ 본진 70% = OCF 첫 흑자 35% + [첫 GAAP 흑자 또는
    # SBC 제외 영업흑자(FCF 마진≥5% + SBC/매출 3년 하락)] 35%.
    tranches: list[dict] = []
    second = second_tranche_condition(facts)
    if verdict == "풀매수 가능":
        ocf = st.get("ocf")
        tranches = [
            {"pct": 35, "status": "buy" if (ocf or 0) > 0 else "pending",
             "basis": "OCF 첫 흑자 확인" if (ocf or 0) > 0 else "OCF 첫 흑자 확인 전 선행 금지"},
            {"pct": 35, "status": "buy" if second["met"] else "pending",
             "basis": second["basis"]},
        ]
    elif verdict == "소액 선점 30%":
        tranches = [{"pct": 30, "status": "buy", "basis": "3단계 끝~4단계 초입 소액 선점"}]

    # −50% 규칙
    entry = _f((ctx.get("entry_prices") or {}).get(ticker))
    price = _f(facts.get("price"))
    add_on_hold = bool(entry and price and price <= entry * 0.5)
    action = "추가 매수 보류(논지 재확인)" if add_on_hold else (
        "매수 계획" if tranches else "관찰·대기")

    alignment = philosophy_alignment(verdict, phil)
    review = _needs_review(facts, st)
    if verdict == "풀매수 가능":
        review = sorted(set(review) | set(second["review"]))
    if alignment.get("review_code"):
        review = sorted(set(review) | {alignment["review_code"]})
    moat_type, moat_label = moat_type_and_label(facts, moat)
    badge = None
    if moat["score"] >= CFG["moat_core_min"] and moat["confidence"] >= CFG["moat_confidence_min"]:
        badge = "판의 OS·멀티 Moat 가점" if moat_type == "platform_os" else "핵심 기술·병목 가점"

    # 9축(기업의 힘 판정). philosophy.score는 9축 점수이며, 이 verdict의
    # score(타이밍 판정 점수: 재무 60% + 해자 40%)와는 다른 숫자다.
    # 미니앱은 philosophy.status가 "computed"일 때만 "확인 N/9·점수 구간"을
    # 표시하고, "not_computed"이면 표시하지 말 것(숫자가 없으면 표시도 없다).
    philosophy = phil
    # 증거 얇음 표시(점수·판정을 바꾸지 않는다). 확인된 입력이 2개 이하면 얇음.
    # 상한/수축(얇은 증명의 점수를 깎는 것)은 소유자 결정이 필요해 아직 적용하지
    # 않는다. philosophy.md §6-⑥ 후속 과제.
    _confirmed = sum([
        st.get("growth") is not None,
        st.get("gm") is not None,
        st.get("ocf") is not None,
        moat.get("confidence", 0) >= CFG["moat_confidence_min"],
    ])
    evidence_thin = _confirmed <= 2

    out = {
        "ticker": ticker,
        "name": facts.get("name") or ticker,
        "market": facts.get("market") or "US",
        "as_of": facts.get("as_of"),
        "stage": stage,
        "phase": phase,
        "stage_why": st["why"],
        "verdict": verdict,
        "verdict_code": CODE[verdict],
        "rank": RANK[verdict],
        "tranches": tranches,
        "action": action,
        "add_on_hold": add_on_hold,
        "price": price,
        "market_cap": _f(facts.get("market_cap")),
        "revenue": revenue_amount(facts),
        "core_fit": fit,
        "valuation": valuation_of(facts),
        "philosophy": philosophy,
        "philosophy_alignment": alignment,
        "evidence_thin": evidence_thin,
        "score": _score(facts, st, cap_list, moat),
        "moat": moat,
        "moat_type": moat_type,
        "moat_label": moat_label,
        "moat_badge": badge,
        "sector_tags": facts.get("sector_tags") or [],
        "sovereign": sovereign_sectors.categories(
            sovereign_sectors.tags_for(ticker, facts.get("sector_tags")), facts.get("name") or ""),
        "customer": {"top_customer_pct": top_customer_pct(facts),
                     "quote": customer_quote_of(facts)},
        "gov_gate": gov_defense_gate(facts),
        "fcf_profile": fcf_profile(facts),
        "hard_cuts": [{"code": c["code"], "label": CUT_LABEL.get(c["code"], c["why"]),
                       "why": c["why"], "value": c.get("value"),
                       "quote": c.get("quote")} for c in cuts],
        "caps": [{"code": c["code"], "label": CAP_LABEL.get(c["code"], c["why"]), "why": c["why"]}
                 for c in cap_list],
        "needs_review": [{"code": r, "label": NEEDS_REVIEW_LABEL.get(r, r)} for r in review],
        "evidence": st["evidence"],
        "facts_source": facts.get("facts_source") or [],
        "sources": facts.get("sources") or [],
        "data_gaps": facts.get("data_gaps") or [],
        "generated_by": "automation/sovereign/sovereign_scorer.py",
        "rules_version": RULES_VERSION,
    }
    # 매도/청산 검토: 직전 판정(previous)이 있을 때만 붙는다. 자동 매도가 아니다.
    prev = (ctx.get("previous") or {}).get(ticker)
    if prev:
        out["exit_review"] = exit_review(prev, out)
    return out


def score_many(rows: list[dict], ctx: dict | None = None) -> dict:
    verdicts = {}
    for f in rows:
        v = score_company(f, ctx)
        verdicts[v["ticker"]] = v
    return verdicts


def summarize(verdicts: dict, as_of: str | None = None) -> dict:
    counts = {"풀매수 가능": 0, "소액 선점 30%": 0, "관찰": 0, "제외": 0}
    for v in verdicts.values():
        counts[v["verdict"]] = counts.get(v["verdict"], 0) + 1
    return {
        "as_of": as_of or datetime.now(ZoneInfo("Asia/Seoul")).date().isoformat(),
        "total": len(verdicts),
        "counts": counts,
        "core": sorted([v["ticker"] for v in verdicts.values() if v["verdict"] == "풀매수 가능"]),
        "small": sorted([v["ticker"] for v in verdicts.values() if v["verdict"] == "소액 선점 30%"]),
        "review_needed": sorted({r["code"] for v in verdicts.values() for r in v["needs_review"]}),
    }


if __name__ == "__main__":  # 간단 수동 확인용
    import json
    import sys

    src = json.load(open(sys.argv[1], encoding="utf-8"))
    rows = src if isinstance(src, list) else src.get("facts", [])
    print(json.dumps({v["ticker"]: {"stage": v["stage"], "verdict": v["verdict"],
                                    "cuts": [c["code"] for c in v["hard_cuts"]]}
                      for v in score_many(rows).values()}, ensure_ascii=False, indent=1))
