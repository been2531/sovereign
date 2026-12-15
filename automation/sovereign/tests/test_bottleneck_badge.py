# -*- coding: utf-8 -*-
"""병목 배지 5조건 수치 판정 회귀 시험 (bottleneck_badge.py).

기존 test_bottleneck.py는 추적 레인(bottleneck.py) 시험이라 이름이 다르다.
"""
from automation.sovereign.bottleneck_badge import (
    FAIL, PASS, UNKNOWN, assess, attach, load_facts)

FACTS = {"source": "10-K fixture", "as_of": "2026-12-12"}


def verdict(gm=0.55, delta=1.0, growth=0.5, backlog=False, cust=None,
            label="부품·고객 분산", code="core70", standard_known=False):
    ev = []
    if gm is not None:
        ev.append({"what": "매출총이익률", "value": gm, "delta_pp": delta})
    if backlog:
        ev.append({"what": "수주잔고·ARR 2연속 증가", "value": True})
    if cust is not None:
        ev.append({"what": "단일 고객 비중", "value": cust})
    return {
        "ticker": "TEST", "name": "Test Co", "verdict_code": code,
        "revenue": {"yoy": growth}, "evidence": ev,
        "moat": {"label": label, "components": [
            {"key": "standard", "known": standard_known, "points": 15 if standard_known else 5,
             "detail": "표준·OS 채택 확인" if standard_known else None}]},
    }


def test_confirmed_needs_c1_c2_and_two_optional():
    r = assess(verdict(), {**FACTS, "qualified_suppliers": 2, "sole_source": True,
                           "kind": "structural"})
    assert r["badge"] == "confirmed" and r["kind"] == "structural"


def test_numeric_only_is_candidate_not_confirmed():
    # ④⑤ pass여도 ①② 미확인이면 확정 배지 금지 (ASML/NVDA 포함 전 종목 공통)
    r = assess(verdict())
    assert r["badge"] == "candidate"
    assert r["conditions"]["c1_substitutability"]["status"] == UNKNOWN
    assert r["conditions"]["c2_downstream_dependency"]["status"] == UNKNOWN


def test_old_moat_label_does_not_create_badge():
    # 라벨이 "핵심 병목·표준"이어도 숫자가 없으면 배지 없음 (FPS/리노공업형)
    r = assess(verdict(gm=0.33, delta=-1.5, growth=0.69, label="핵심 병목·표준"))
    assert r["old_badge_by_label"] is True and r["badge"] == "watch"
    r2 = assess(verdict(gm=None, growth=-0.15, label="핵심 병목·표준"))
    assert r2["badge"] == "none"


def test_label_not_needed_when_numbers_and_facts_pass():
    # 라벨이 "부품·고객 분산"이어도(ASML형) 사실이 확인되면 확정 가능
    r = assess(verdict(gm=0.53, growth=0.16, backlog=True),
               {**FACTS, "market_share_pct": 90, "sole_source": True})
    assert r["badge"] == "confirmed"


def test_c1_fail_blocks_badge():
    r = assess(verdict(), {**FACTS, "qualified_suppliers": 8,
                           "market_share_pct": 10, "requalification_months": 3,
                           "sole_source": True})
    assert r["conditions"]["c1_substitutability"]["status"] == FAIL
    assert r["badge"] == "none"


def test_facts_without_source_ignored():
    r = assess(verdict(), {"qualified_suppliers": 1, "sole_source": True})
    assert r["badge"] == "candidate" and r["warnings"]


def test_customer_concentration_is_not_c2():
    r = assess(verdict(cust=0.42))
    assert r["conditions"]["c2_downstream_dependency"]["status"] == UNKNOWN


def test_standard_component_known_is_not_c1_pass():
    r = assess(verdict(standard_known=True))
    assert r["conditions"]["c1_substitutability"]["status"] == UNKNOWN
    assert "참고" in r["conditions"]["c1_substitutability"]["basis"]


def test_backlog_counts_only_for_c5_not_c3():
    r = assess(verdict(gm=0.30, delta=0.0, growth=0.10, backlog=True))
    assert r["conditions"]["c5_demand_surge"]["status"] == PASS
    assert r["conditions"]["c3_supply_inelasticity"]["status"] == UNKNOWN
    assert r["badge"] == "watch"  # ③④⑤ 중 1개뿐


def test_c4_delta_route_and_base_effect_guard():
    ok = assess(verdict(gm=0.35, delta=3.5, growth=0.33))
    assert ok["conditions"]["c4_pricing_power"]["status"] == PASS
    # GM 음수에서 델타만 큰 경우(기저효과)는 가격 결정력 아님
    bad = assess(verdict(gm=-1.67, delta=333.33, growth=2.0))
    assert bad["conditions"]["c4_pricing_power"]["status"] == FAIL


def test_operating_margin_substitute_not_gm():
    v = verdict(gm=None)
    v["evidence"].append({"what": "영업이익률(대체)", "value": 0.69})
    r = assess(v)
    assert r["conditions"]["c4_pricing_power"]["status"] == UNKNOWN


def test_c5_growth_miss_is_unknown_not_fail():
    # 수주잔고 미확인이 다수라 성장 미달만으로 fail 단정 금지
    r = assess(verdict(growth=0.18))
    assert r["conditions"]["c5_demand_surge"]["status"] == UNKNOWN


def test_kind_not_inferred():
    r = assess(verdict(), {**FACTS, "qualified_suppliers": 2, "sole_source": True})
    assert r["kind"] == "unknown"


def test_c4_facts_parallel_route():
    # ④ 병행 반영(id47): pipeline GM 없을 때만 facts TTM GM을 쓴다.
    facts = {**FACTS, "c4_gm": {"value": 0.835, "delta_pp": None,
                                  "period": "ttm", "source": "fixture",
                                  "as_of": "2026-12-13", "applied": True}}
    r = assess(verdict(gm=None), facts)
    assert r["conditions"]["c4_pricing_power"]["status"] == PASS
    assert "facts(ttm)" in r["conditions"]["c4_pricing_power"]["basis"]
    # pipeline GM이 있으면 facts보다 먼저다.
    r2 = assess(verdict(gm=0.30, delta=0.0), facts)
    assert r2["conditions"]["c4_pricing_power"]["status"] == FAIL
    assert "pipeline" in r2["conditions"]["c4_pricing_power"]["basis"]
    # 기간 미명시 facts GM은 무시한다.
    bad = {**FACTS, "c4_gm": {**facts["c4_gm"], "period": None}}
    assert assess(verdict(gm=None), bad)["conditions"]["c4_pricing_power"]["status"] == UNKNOWN


def test_attach_counts_and_does_not_change_score():
    verdicts = {"TEST": {**verdict(), "score": 77, "verdict_code": "core70"}}
    counts = attach(verdicts, {"TEST": {**FACTS, "qualified_suppliers": 2,
                                         "sole_source": True}})
    assert counts == {"confirmed": 1, "candidate": 0, "watch": 0, "none": 0}
    assert verdicts["TEST"]["score"] == 77
    assert verdicts["TEST"]["bottleneck_badge"]["badge"] == "confirmed"


def test_default_facts_overlay_conservative_decisions():
    # id44 보수 기준 + id47 병행 반영이 오버레이에 그대로 있는지 고정한다.
    facts = load_facts()
    assert facts["STDN"]["qualified_suppliers"] == 3  # Framatome JV 제외
    assert "capacity_lead_months" not in facts["ASML"]  # 엄격 기준: ③ unknown 유지
    for ticker in ("196170", "403870", "080220"):
        c4 = facts[ticker]["c4_gm"]
        assert c4["applied"] is True and c4["period"] == "ttm"
        assert c4["source"] and c4["as_of"] and 0 <= c4["value"] <= 1


def test_load_facts_missing_returns_empty(tmp_path):
    assert load_facts(tmp_path / "nope.json") == {}
