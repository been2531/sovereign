"""소버린 병목 배지 — B안 5조건 수치 판정 (2026-12-13).

근거: sovereign-layer-concept-20261213.md §4(관문: 병목 5조건 중
①② 필수 + ③④⑤ 중 2개), sovereign-bottleneck-20261212/docs/
BOTTLENECK_LANE.md §1(5조건 수치 기준), sovereign_config.json
(병목은 층이 아니라 배지).

원칙
- 기존 moat 라벨("핵심 병목·표준" 등)은 판정 입력으로 쓰지 않는다.
  라벨은 변경 목록 비교용으로만 읽는다.
- 각 조건은 pass / fail / unknown 3상태다. 데이터가 없으면 unknown이며,
  unknown을 pass로 메우지 않는다. 특히 ①대체 불가 ②하류 의존은
  현재 verdicts 데이터에 없으므로, 출처(source+as_of)가 붙은 외부
  사실(facts 오버레이)이 들어오기 전에는 누구도 확정 배지를 받지 못한다.
- 같은 증거를 두 조건에 이중 계산하지 않는다(수주잔고 증가는 ⑤만).
- 배지는 우선순위/Top3 순위를 올리지 않는다(BOTTLENECK_LANE §3).
  이 모듈은 순위 입력이 아니라 표시·추적용 등급만 만든다.
- 매수 권유가 아니다. 내부 배분 규칙을 외부에 강요하지 않는다.
- 기존 `bottleneck.py`(추적 레인·시드·상태 기계)와 다른 모듈이다.
  이쪽은 5조건 수치 판정으로 배지 등급만 만든다.
"""
from __future__ import annotations

import json
from collections import Counter
from pathlib import Path

DEFAULT_FACTS_PATH = Path(__file__).resolve().with_name("data") / "bottleneck_facts.json"

# ── 수치 기준 (BOTTLENECK_LANE §1 제안값 그대로) ──────────────────
C1_MAX_QUALIFIED_SUPPLIERS = 3        # 자격 공급자 3곳 이하
C1_MIN_MARKET_SHARE_PCT = 40.0        # 점유율 1위 40% 이상
C1_MIN_REQUAL_MONTHS = 12             # 교체·재자격 기간 12개월 이상
C3_MIN_CAPACITY_LEAD_MONTHS = 18      # 증설 리드타임 18개월 이상
C4_MIN_GM = 0.40                      # GM 40% 이상 유지
C4_MIN_GM_DELTA_PP = 3.0              # 또는 GM 전년比 +3pp 이상 + 물량 증가
C4_DELTA_ROUTE_MIN_GM = 0.20          # 구현 가드: GM이 음수/저수준인 채
                                      # 델타만 큰 경우(기저효과)를 가격
                                      # 결정력으로 보지 않는다. 조정 가능.
C5_MIN_REVENUE_GROWTH = 0.30          # 매출 성장 30% 이상

PASS, FAIL, UNKNOWN = "pass", "fail", "unknown"
ELIGIBLE_CODES = ("core70", "small30")  # 배지 표시 대상 자격(코어/선점)


def _evidence(verdict: dict, what: str) -> dict | None:
    for e in verdict.get("evidence") or []:
        if e.get("what") == what:
            return e
    return None


def _valid_facts(facts: dict | None) -> tuple[dict, list[str]]:
    """출처 없는 사실은 판정에 쓰지 않는다(라벨 문제의 재발 방지)."""
    if not facts:
        return {}, []
    if not facts.get("source") or not facts.get("as_of"):
        return {}, ["facts에 source/as_of가 없어 전부 무시함"]
    return facts, []


def _cond(status: str, basis: str, value=None) -> dict:
    return {"status": status, "basis": basis, "value": value}


def c1_substitutability(verdict: dict, facts: dict) -> dict:
    """① 대체 불가·소수 공급. verdicts에는 해당 데이터가 없다.

    moat 구성요소 standard가 known=True인 경우(94종 중 ANET 1종)도
    '표준 채택 확인'이지 공급자 수·점유율·재자격 기간이 아니므로
    pass로 치지 않고 참고 근거로만 남긴다.
    """
    legs = {
        "qualified_suppliers": facts.get("qualified_suppliers"),
        "market_share_pct": facts.get("market_share_pct"),
        "requalification_months": facts.get("requalification_months"),
    }
    if legs["qualified_suppliers"] is not None and legs["qualified_suppliers"] <= C1_MAX_QUALIFIED_SUPPLIERS:
        return _cond(PASS, f"자격 공급자 {legs['qualified_suppliers']}곳 ≤ {C1_MAX_QUALIFIED_SUPPLIERS}", legs)
    if legs["market_share_pct"] is not None and legs["market_share_pct"] >= C1_MIN_MARKET_SHARE_PCT:
        return _cond(PASS, f"점유율 {legs['market_share_pct']}% ≥ {C1_MIN_MARKET_SHARE_PCT}%", legs)
    if legs["requalification_months"] is not None and legs["requalification_months"] >= C1_MIN_REQUAL_MONTHS:
        return _cond(PASS, f"재자격 {legs['requalification_months']}개월 ≥ {C1_MIN_REQUAL_MONTHS}개월", legs)
    if all(v is not None for v in legs.values()):
        return _cond(FAIL, "공급자 수·점유율·재자격 기간 전부 기준 미달", legs)
    std = next((c for c in (verdict.get("moat") or {}).get("components") or []
                if c.get("key") == "standard"), None)
    note = "공급자 수/점유율/재자격 데이터 없음"
    if std and std.get("known"):
        note += f" (참고: 표준·설계 채택 확인됨 — {std.get('detail')}, 단 ① pass 아님)"
    return _cond(UNKNOWN, note, legs)


def c2_downstream_dependency(verdict: dict, facts: dict) -> dict:
    """② 하류 의존. sole source 등 하류가 묶였다는 공시 증거가 필요하다.

    단일 고객 비중은 공급자가 고객에 의존하는 반대 방향 지표라
    pass 근거로 쓰지 않는다(맥락으로만 기록).
    """
    if facts.get("sole_source") is True or facts.get("downstream_locked") is True:
        return _cond(PASS, "sole source/하류 의존 공시 확인(facts)", True)
    if facts.get("downstream_alternatives_available") is True:
        return _cond(FAIL, "하류가 대체 공급을 확보했다는 사실 확인(facts)", False)
    cust = _evidence(verdict, "단일 고객 비중")
    note = "sole source·하류 의존 공시 데이터 없음"
    if cust is not None:
        note += f" (맥락: 단일 고객 비중 {cust['value']:.1%} — 반대 방향이라 ② 근거 아님)"
    return _cond(UNKNOWN, note, None)


def c3_supply_inelasticity(verdict: dict, facts: dict) -> dict:
    """③ 공급 비탄력. 증설 리드타임/공급<수요 증가율이 필요하다.

    수주잔고 증가는 ⑤에서만 세고 여기서 이중 계산하지 않는다.
    """
    lead = facts.get("capacity_lead_months")
    if lead is not None and lead >= C3_MIN_CAPACITY_LEAD_MONTHS:
        return _cond(PASS, f"증설 리드타임 {lead}개월 ≥ {C3_MIN_CAPACITY_LEAD_MONTHS}개월", lead)
    sg, dg = facts.get("supply_growth_pct"), facts.get("demand_growth_pct")
    if sg is not None and dg is not None:
        if sg < dg:
            return _cond(PASS, f"공급 증가 {sg}% < 수요 증가 {dg}%", [sg, dg])
        return _cond(FAIL, f"공급 증가 {sg}% ≥ 수요 증가 {dg}%", [sg, dg])
    if lead is not None:
        return _cond(FAIL, f"증설 리드타임 {lead}개월 < {C3_MIN_CAPACITY_LEAD_MONTHS}개월", lead)
    return _cond(UNKNOWN, "증설 리드타임/Capex·생산능력 데이터 없음", None)


def _c4_from_gm(gm, delta, growth, label):
    if gm >= C4_MIN_GM:
        return _cond(PASS, f"{label} GM {gm:.1%} ≥ {C4_MIN_GM:.0%}", gm)
    if (delta is not None and delta >= C4_MIN_GM_DELTA_PP
            and growth is not None and growth > 0 and gm >= C4_DELTA_ROUTE_MIN_GM):
        return _cond(PASS, f"{label} GM {gm:.1%} +{delta}pp, 매출 성장 {growth:.1%} (가격 인상 흡수)", gm)
    if delta is None:
        return _cond(UNKNOWN, f"{label} GM {gm:.1%} < {C4_MIN_GM:.0%}이나 GM 변화 데이터 없음", gm)
    return _cond(FAIL, f"{label} GM {gm:.1%} < {C4_MIN_GM:.0%}, 델타 {delta}pp로도 미달", gm)


def c4_pricing_power(verdict: dict, facts: dict) -> dict:
    """④ 가격 결정력 — 병행 반영 (2026-12-13 사용자 결정 id47).

    우선순위: pipeline verdict GM(최근 분기) 먼저, 없을 때만 facts.c4_gm.
    facts 기준: applied=true, 자체 source+as_of 필수, period는
    ttm/fy/quarter 중 명시, value는 분수(0~1). 기간이 섞이지 않게
    basis에 기간을 남긴다. pipeline GM이 생기면 facts는 자동 후순위
    (수명 조건: DART 파이프라인 완성 시 facts GM 폐기).
    영업이익률(대체)은 GM이 아니므로 쓰지 않는다.
    """
    growth = (verdict.get("revenue") or {}).get("yoy")
    gm_ev = _evidence(verdict, "매출총이익률")
    if gm_ev is not None:
        return _c4_from_gm(gm_ev["value"], gm_ev.get("delta_pp"), growth, "pipeline(분기)")
    c4 = facts.get("c4_gm") or {}
    if c4.get("applied") is True:
        if not c4.get("source") or not c4.get("as_of"):
            return _cond(UNKNOWN, "facts GM 출처(source/as_of) 없어 무시", None)
        if c4.get("period") not in ("ttm", "fy", "quarter"):
            return _cond(UNKNOWN, f"facts GM 기간 미명시({c4.get('period')}) — 무시", None)
        v = c4.get("value")
        if v is None or not (0 <= v <= 1):
            return _cond(UNKNOWN, "facts GM 단위 오류(분수 0~1만 인정) — 무시", None)
        return _c4_from_gm(v, c4.get("delta_pp"), growth, f"facts({c4['period']})")
    sub = _evidence(verdict, "영업이익률(대체)")
    note = "GM 데이터 없음" + (" (영업이익률 대체값만 있음 — GM 아님)" if sub else "")
    return _cond(UNKNOWN, note, None)




def c5_demand_surge(verdict: dict, facts: dict) -> dict:
    """⑤ 수요 폭발·수급 타이트: 성장 30%↑ / 수주잔고 2연속 증가 /
    할당·리드타임 연장 공시(facts)."""
    growth = (verdict.get("revenue") or {}).get("yoy")
    backlog = _evidence(verdict, "수주잔고·ARR 2연속 증가")
    if growth is not None and growth >= C5_MIN_REVENUE_GROWTH:
        return _cond(PASS, f"매출 성장 {growth:.1%} ≥ {C5_MIN_REVENUE_GROWTH:.0%}", growth)
    if backlog is not None and backlog.get("value") is True:
        return _cond(PASS, "수주잔고·ARR 2연속 증가", True)
    if facts.get("allocation_or_lead_time_extension") is True:
        return _cond(PASS, "할당/리드타임 연장 공시(facts)", True)
    if growth is None:
        return _cond(UNKNOWN, "매출 성장 데이터 없음", None)
    if facts.get("backlog_declining") is True:
        return _cond(FAIL, f"성장 {growth:.1%} < 30%이고 수주잔고 감소 확인", growth)
    # 수주잔고 미확인(needs_review backlog_unknown)이 다수라, 성장 미달만으로
    # fail로 단정하지 않는다.
    return _cond(UNKNOWN, f"성장 {growth:.1%} < 30%, 수주잔고·할당 신호 미확인", growth)


CONDITIONS = [
    ("c1_substitutability", "① 대체 불가·소수 공급", c1_substitutability),
    ("c2_downstream_dependency", "② 하류 의존", c2_downstream_dependency),
    ("c3_supply_inelasticity", "③ 공급 비탄력", c3_supply_inelasticity),
    ("c4_pricing_power", "④ 가격 결정력", c4_pricing_power),
    ("c5_demand_surge", "⑤ 수요 폭발·수급 타이트", c5_demand_surge),
]


def assess(verdict: dict, facts: dict | None = None) -> dict:
    """종목 1건의 병목 배지 판정.

    badge: confirmed(①② pass + ③④⑤ 중 2개↑) /
           candidate(③④⑤ 중 2개↑이나 ①② 미확인 — 표시 후보) /
           watch(③④⑤ 중 1개, 또는 ①② pass이나 나머지 부족) /
           none(① 또는 ② fail, 또는 수치 신호 없음)
    kind(구조적/순환)는 facts.kind가 있을 때만 정한다. 섹터·라벨로
    추정하지 않는다 — 순환 상한 규칙 적용 여부가 여기 달려 있다.
    """
    facts, warnings = _valid_facts(facts)
    conds = {key: fn(verdict, facts) for key, _label, fn in CONDITIONS}
    required = [conds["c1_substitutability"]["status"],
                conds["c2_downstream_dependency"]["status"]]
    optional_pass = sum(conds[k]["status"] == PASS for k in
                        ("c3_supply_inelasticity", "c4_pricing_power", "c5_demand_surge"))

    if FAIL in required:
        badge = "none"
        why = "필수 조건 ①② 중 fail — 수치 신호와 무관하게 배지 없음"
    elif required == [PASS, PASS] and optional_pass >= 2:
        badge = "confirmed"
        why = "①② pass + ③④⑤ 중 2개 이상 pass"
    elif optional_pass >= 2:
        badge = "candidate"
        why = "③④⑤ 중 2개 이상 pass이나 ①② 미확인 — 후보로만 표기"
    elif optional_pass == 1 or PASS in required:
        badge = "watch"
        why = "수치 신호 1개 또는 ①② 일부 확인 — 추적만"
    else:
        badge = "none"
        why = "수치 신호 없음"

    kind = facts.get("kind") if facts.get("kind") in ("structural", "cyclical") else "unknown"
    return {
        "ticker": verdict.get("ticker"),
        "name": verdict.get("name"),
        "verdict_code": verdict.get("verdict_code"),
        "badge": badge,
        "badge_why": why,
        "kind": kind,
        "display_eligible": verdict.get("verdict_code") in ELIGIBLE_CODES,
        "optional_pass_count": optional_pass,
        "conditions": conds,
        # 비교용으로만 기록. 판정 입력 아님.
        "old_moat_label": (verdict.get("moat") or {}).get("label"),
        "old_badge_by_label": (verdict.get("moat") or {}).get("label") == "핵심 병목·표준",
        "warnings": warnings,
    }


def load_facts(path: str | Path = DEFAULT_FACTS_PATH) -> dict:
    """①②③ 사실 오버레이를 읽는다. 파일이 없으면 빈 dict(파이프라인은
    오버레이 없이도 돈다 — 그 경우 확정 배지는 생기지 않는다).
    내용이 깨졌으면 조용히 넘기지 않고 터뜨린다."""
    p = Path(path)
    if not p.exists():
        return {}
    payload = json.loads(p.read_text(encoding="utf-8"))
    if not isinstance(payload, dict) or not all(
            isinstance(v, dict) for v in payload.values()):
        raise ValueError(f"bottleneck_facts 형식이 아니다: {p}")
    return payload


def attach(verdicts: dict, facts_all: dict | None = None) -> dict:
    """판정 dict의 각 verdict에 `bottleneck_badge`를 붙이고 등급 수를 돌려준다.

    score·verdict_code·순위 입력은 건드리지 않는다(배지는 표시·추적용).
    facts_all을 안 주면 기본 오버레이 파일을 읽는다.
    """
    if facts_all is None:
        facts_all = load_facts()
    for ticker, verdict in verdicts.items():
        verdict["bottleneck_badge"] = assess(verdict, facts_all.get(ticker))
    counts = Counter(v["bottleneck_badge"]["badge"] for v in verdicts.values())
    return {badge: counts.get(badge, 0)
            for badge in ("confirmed", "candidate", "watch", "none")}
