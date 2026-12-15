"""5단계·하드 컷·자금 규칙 판정 시험 (네트워크 없음).

실제 공시 숫자를 넣은 회귀 케이스(ONDS·KRMN·LAES·OUST·POWL·ANET)와
규칙 자체를 고정하는 합성 케이스를 함께 둔다.
"""
import copy

from automation.sovereign import sovereign_scorer as s


def verdict(name):
    return s.score_company(name)


# ────────────────────────────────────────────── 실제 회귀 케이스

def test_onds_small30_not_core_by_ocf(facts):
    v = verdict(facts("onds"))
    assert v["stage"] == 4
    assert v["verdict"] == "소액 선점 30%"
    assert not v["hard_cuts"], v["hard_cuts"]
    codes = {c["code"] for c in v["caps"]}
    assert "ocf_negative" in codes              # OCF 적자인데 70% 금지
    assert "dilution_growth_funded" in codes    # 인수·증자로 커진 주식수는 보완규칙으로 30% 상한
    assert all(t["pct"] != 70 for t in v["tranches"])


def test_krmn_hard_cut_lockup(facts):
    v = verdict(facts("krmn"))
    assert v["verdict"] == "제외"
    assert "overhang_lockup" in {c["code"] for c in v["hard_cuts"]}


def test_laes_hard_cut_dilution(facts):
    v = verdict(facts("laes"))
    assert v["verdict"] == "제외"
    assert "dilution" in {c["code"] for c in v["hard_cuts"]}
    # 12-09 사람 판정은 '관찰'이었다. 자동 규칙은 80% 희석을 더 보수적으로 본다(README 참고).


def test_oust_small30_going_concern_false(facts):
    v = verdict(facts("oust"))
    assert v["verdict"] == "소액 선점 30%"
    assert v["stage"] == 3 and v["phase"] == "3-late"
    assert not v["hard_cuts"]
    assert "ocf_negative" in {c["code"] for c in v["caps"]}


def test_powl_thin_philosophy_caps_at_small(facts):
    # POWL은 9축 62.5점이지만 확인 2축뿐이라 철학 게이트(확인 3축 미만)에
    # 걸려 소액 상한이다. 게이트 전에는 풀매수(35+35)였다.
    v = verdict(facts("powl"))
    assert v["verdict"] == "소액 선점 30%"
    assert v["stage"] == 5
    assert [t["pct"] for t in v["tranches"]] == [30]
    assert "philosophy_thin_gate" in {c["code"] for c in v["caps"]}


def test_anet_platform_badge(facts):
    v = verdict(facts("anet"))
    assert v["verdict"] == "풀매수 가능"
    assert v["moat_type"] == "platform_os"
    assert v["moat_badge"] == "판의 OS·멀티 Moat 가점"
    assert v["moat"]["score"] >= 70


# ────────────────────────────────────────────── 해자는 가산점일 뿐

def test_low_moat_itself_is_not_a_cap(facts):
    f = copy.deepcopy(facts("powl"))
    f.update({"top_customer_pct": 0.45, "recurring_revenue_share": 0.0})
    f.pop("por_verified", None)
    f["text"] = {"text_scanned": True, "going_concern_doubt": False, "program_of_record": True}
    v = s.score_company(f)
    # 해자 자체는 상한 사유가 아니지만, 낮은 해자가 mono 불리(0점)로
    # 들어가 9축이 50점 밑으로 떨어지면 철학 게이트가 자금 자격을 막는다.
    assert not [c for c in v["caps"] if c["code"].startswith("moat")]
    assert v["moat_badge"] is None


def test_core_tech_type_is_normal(facts):
    f = copy.deepcopy(facts("powl"))
    v = s.score_company(f)
    assert v["moat_type"] in {"platform_os", "core_tech"}
    assert v["moat_label"]


# ────────────────────────────────────────────── 규칙 고정

def _base(**kw):
    # 금액은 백만 달러 단위를 곱한 현실 스케일이다(TTM 매출 $520M). 1군 하한
    # (매출 $10M·GPM 25%·병목 섹터)을 실제로 넘는 종목을 기본값으로 둔다.
    # 시총 $1.0B → P/S 1.9는 그대로다.
    f = {
        "ticker": "TEST", "name": "Test Co", "market": "US",
        "sector_tags": ["semiconductor"],
        "revenue_q": [
            {"period": "2025-09-30", "val": 100e6},
            {"period": "2025-12-31", "val": 110e6},
            {"period": "2026-03-31", "val": 120e6},
            {"period": "2026-06-30", "val": 130e6},
            {"period": "2026-09-30", "val": 160e6},
        ],
        "gross_profit_q": [
            {"period": "2025-09-30", "val": 40e6},
            {"period": "2025-12-31", "val": 46e6},
            {"period": "2026-03-31", "val": 52e6},
            {"period": "2026-06-30", "val": 58e6},
            {"period": "2026-09-30", "val": 72e6},
        ],
        "operating_income_q": [{"period": "2026-09-30", "val": 20e6}],
        "net_income_q": [{"period": "2026-09-30", "val": 15e6}],
        "ocf_q": [
            {"period": "2025-12-31", "val": 5e6},
            {"period": "2026-03-31", "val": 8e6},
            {"period": "2026-06-30", "val": 10e6},
            {"period": "2026-09-30", "val": 12e6},
        ],
        "cash": 500e6, "short_term_debt": 10e6, "total_debt": 20e6,
        "shares": 100.0, "shares_1y_ago": 100.0,
        "market_cap": 1000e6, "price": 10.0,
        "text": {"text_scanned": True, "going_concern_doubt": False, "program_of_record": True},
    }
    f.update(kw)
    return f


def test_five_stage_core_with_good_moat():
    # 단일 고객 비중이 공시된 경우다(미공시면 2026-12-14 규칙 ①로 소액 상한).
    v = s.score_company(_base(top_customer_pct=0.10))
    assert v["stage"] == 5 and v["verdict"] == "풀매수 가능"


def test_going_concern_text_hard_cut():
    f = _base(text={"text_scanned": True, "going_concern_doubt": True, "form": "10-Q"})
    v = s.score_company(f)
    assert v["verdict"] == "제외"
    assert {c["code"] for c in v["hard_cuts"]} == {"going_concern"}


def test_single_customer_55pct_hard_cut():
    v = s.score_company(_base(top_customer_pct=0.5508))
    assert v["verdict"] == "제외"
    assert "single_customer" in {c["code"] for c in v["hard_cuts"]}


def test_cash_below_debt_with_burn_hard_cut():
    v = s.score_company(_base(cash=5e6, short_term_debt=100e6,
                              ocf_q=[{"period": "2026-09-30", "val": -10e6}] * 4))
    codes = {c["code"] for c in v["hard_cuts"]}
    assert v["verdict"] == "제외"
    assert "cash_vs_debt" in codes


def test_atm_overhang_hard_cut():
    v = s.score_company(_base(atm_remaining=400e6))  # 시총 1,000의 40%
    assert v["verdict"] == "제외"
    assert "overhang_atm" in {c["code"] for c in v["hard_cuts"]}


def test_stock_split_is_not_dilution():
    f = _base(shares=400.0, shares_1y_ago=100.0, top_customer_pct=0.10)  # 4:1 분할
    v = s.score_company(f)
    assert "dilution" not in {c["code"] for c in v["hard_cuts"]}
    assert v["verdict"] == "풀매수 가능"


def test_funded_dilution_exception_keeps_small30(facts):
    """ONDS 보완규칙(2026-12-11 사용자 확정).

    인수 주식으로 순희석이 커졌어도(픽스처 79%·실판정 160%) ① 인수 몫 뺀 유기 성장 64%
    ② 수주잔고 +36% ③ 현금 $820M(4분기 넘게 버팀) 이면 하드 컷 대신 4단계 · 소액 30%다.
    1군 승격은 막힌다 — GPM 21.8%·OCF 적자라 low_margin_core·ocf_negative 상한이 남는다.
    """
    v = verdict(facts("onds"))
    assert v["stage"] == 4
    assert v["verdict"] == "소액 선점 30%"
    assert "dilution" not in {c["code"] for c in v["hard_cuts"]}
    codes = {c["code"] for c in v["caps"]}
    assert "dilution_growth_funded" in codes
    assert {"low_margin_core", "ocf_negative"} <= codes
    assert [t["pct"] for t in v["tranches"]] == [30]


def test_funded_dilution_without_organic_growth_still_cut():
    """유기 성장이 없으면 예외가 아니다 — 인수로만 커진 매출은 하드 컷."""
    f = _base(organic_growth_pct=0.05, backlog_growth_pct=0.40,
              shares=220.0, shares_1y_ago=100.0)   # 2.2배 — 분할 비율(1.5·2·2.5·3…) 아님
    v = s.score_company(f)
    assert v["verdict"] == "제외"
    assert "dilution" in {c["code"] for c in v["hard_cuts"]}


def test_split_factor_detection():
    assert s.split_factor(4.02) == 4.0
    assert s.split_factor(3.0) == 3.0
    assert s.split_factor(1.79) is None


def test_ocf_negative_caps_core_but_keeps_small(facts):
    f = copy.deepcopy(facts("powl"))
    f["ocf_q"] = [{"period": p, "val": -10e6} for p in ("2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30")]
    v = s.score_company(f)
    assert v["verdict"] == "소액 선점 30%"
    assert "ocf_negative" in {c["code"] for c in v["caps"]}


def test_minus_50pct_holds_add_on(facts):
    f = copy.deepcopy(facts("powl"))
    f["price"] = 40.0
    v = s.score_company(f, {"entry_prices": {"POWL": 100.0}})
    assert v["add_on_hold"] is True
    assert v["action"].startswith("추가 매수 보류")


def test_stage1_is_watch_only():
    f = _base(revenue_q=[{"period": "2025-09-30", "val": 100.0}, {"period": "2026-09-30", "val": 101.0}],
              gross_profit_q=[], operating_income_q=[], ocf_q=[], text={"text_scanned": True},
              top_customer_pct=0.8)
    v = s.score_company(f)
    assert v["verdict"] in {"관찰", "제외"}


def test_needs_review_lists_gaps(facts):
    f = copy.deepcopy(facts("laes"))
    v = s.score_company(f)
    codes = {r["code"] for r in v["needs_review"]}
    assert "ocf_unknown" in codes and "customer_concentration_unknown" in codes


# ────────────────────────────────────────────── 밸류에이션 가드 (2026-12-10)
# _base TTM 매출 $520M(최근 4분기) → P/S 60이면 시총 $31.2B / P/S 120이면 $62.4B

def test_ps_60_stretched_caps_to_watch_when_growth_slows():
    # 성장이 50% 미만이면 P/S 50배↑는 예전처럼 관찰 상한이다.
    slow = _base(market_cap=31_200e6,
                 revenue_q=[{"period": "2025-09-30", "val": 130e6},
                            {"period": "2025-12-31", "val": 130e6},
                            {"period": "2026-03-31", "val": 130e6},
                            {"period": "2026-06-30", "val": 130e6},
                            {"period": "2026-09-30", "val": 135e6}])
    v = s.score_company(slow)
    assert v["valuation"]["ps"] >= 50 and v["valuation"]["tier"] == "stretched"
    assert "valuation_stretched" in {c["code"] for c in v["caps"]}
    assert v["verdict"] == "관찰"


def test_ps_60_high_growth_keeps_core():
    # 매출이 50% 넘게 크면 P/S 50배↑는 1군을 막지 않고 '나눠 진입' 표시만 남긴다.
    # (PLTR 2026: P/S 64배 · 매출 +96% · 마진 83% — 대장주가 판정에서 사라지던 결함)
    v = s.score_company(_base(market_cap=31_200e6, top_customer_pct=0.10))
    assert "valuation_high_growth" in {c["code"] for c in v["caps"]}
    assert "valuation_stretched" not in {c["code"] for c in v["caps"]}
    assert v["verdict"] == "풀매수 가능"


def test_ps_120_extreme_caps_to_watch():
    v = s.score_company(_base(market_cap=62_400e6))
    assert v["valuation"] == {"ps": 120.0, "tier": "extreme", "cap": "valuation_extreme",
                              "analyst_target": None, "target_guard": "not_applied"}
    assert "valuation_extreme" in {c["code"] for c in v["caps"]}
    assert v["verdict"] == "관찰"


def test_ps_normal_no_valuation_cap():
    v = s.score_company(_base(top_customer_pct=0.10))
    assert v["valuation"] == {"ps": 1.9, "tier": "normal", "cap": None,
                              "analyst_target": None, "target_guard": "not_applied"}
    assert v["verdict"] == "풀매수 가능"


def test_ps_unknown_when_no_market_cap():
    v = s.score_company(_base(market_cap=None))
    assert v["valuation"]["tier"] == "unknown"
    assert v["valuation"]["ps"] is None
    assert v["valuation"]["analyst_target"] is None
    assert v["valuation"]["target_guard"] == "not_applied"
    assert "valuation_unknown" in {r["code"] for r in v["needs_review"]}


# ────────────────────────────────────────────── 매도/청산 검토 (2026-12-10)

def test_exit_review_hard_cut():
    prev = s.score_company(_base(top_customer_pct=0.10))
    assert prev["verdict"] == "풀매수 가능"
    f = _base(text={"text_scanned": True, "going_concern_doubt": True, "form": "10-Q"})
    v = s.score_company(f, {"previous": {"TEST": prev}})
    assert v["verdict"] == "제외"
    er = v["exit_review"]
    assert er["trigger"] == "hard_cut" and er["action"] == "exit_review"
    assert er["from"] == "풀매수 가능" and er["to"] == "제외"
    assert "going_concern" in er["detail"]


def test_exit_review_downgrade_is_reduce_review():
    prev = s.score_company(_base(top_customer_pct=0.10))
    f = _base(top_customer_pct=0.10, ocf_q=[{"period": p, "val": -10e6}
                     for p in ("2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30")])
    v = s.score_company(f, {"previous": {"TEST": prev}})
    assert v["verdict"] == "소액 선점 30%"
    er = v["exit_review"]
    assert er["trigger"] == "downgrade" and er["action"] == "reduce_review"
    assert er["from"] == "풀매수 가능" and er["to"] == "소액 선점 30%"


def test_exit_review_none_when_unchanged_or_new():
    v_new = s.score_company(_base())
    assert "exit_review" not in v_new  # 직전 판정 없으면 필드 자체가 없다
    prev = s.score_company(_base())
    v_same = s.score_company(_base(), {"previous": {"TEST": prev}})
    assert v_same["exit_review"] is None


# ────────────────────────────────────────────── 9축(기업의 힘 판정) (2026-12-10)
# src/app.js score8과 같은 가중·상태값·구간 산식. 파이프라인 facts만으로
# 판정되는 축은 mono·dur·sos·gov뿐, 나머지 5축은 not_computed로 남긴다.
# 숫자를 지어내지 않는다 — 근거가 없는 축의 value는 null이다.

def test_philosophy_weights_sum_to_100():
    assert sum(s.AX_WEIGHTS.values()) == 100
    assert set(s.AX_WEIGHTS) == {"mono", "dur", "network", "sos", "gov",
                                 "secret", "para", "lead", "ai"}


def test_philosophy_anet_three_confirmed_axes(facts):
    v = verdict(facts("anet"))
    p = v["philosophy"]
    assert p["status"] == "computed"
    assert p["confirmed_count"] == 3
    assert p["axis_scores"]["mono"]["status"] == "확인"   # 해자 82점, 확인 범위 100%
    assert p["axis_scores"]["sos"]["status"] == "확인"    # 판의 OS형
    assert p["axis_scores"]["dur"]["status"] == "확인"
    assert p["axis_scores"]["gov"]["status"] == "not_computed"  # PoR 신호 없음
    assert p["axis_scores"]["gov"]["value"] is None
    # 가중합: mono 20×1 + dur 15×1 + sos 15×1 = 50 → 점수 50/50×100 = 100
    assert p["score"] == 100.0
    assert (p["interval_lower"], p["interval_upper"]) == (50.0, 100.0)
    assert p["coverage"] == 0.5


def test_philosophy_powl_gov_confirmed_by_por(facts):
    v = verdict(facts("powl"))
    p = v["philosophy"]
    assert p["axis_scores"]["gov"] == {"status": "확인", "value": 1.0, "weight": 5,
                                       "why": "PoR·양산 단계 확인"}
    assert p["axis_scores"]["mono"]["status"] == "not_computed"  # 해자 확인 범위 40% < 60%
    assert p["status"] == "computed" and p["confirmed_count"] == 2
    # 가중합: dur 15×0.5 + gov 5×1 = 12.5 → 점수 12.5/20×100 = 62.5
    assert p["score"] == 62.5
    assert (p["interval_lower"], p["interval_upper"]) == (12.5, 92.5)


def test_philosophy_onds_interval_math(facts):
    v = verdict(facts("onds"))
    p = v["philosophy"]
    assert p["confirmed_count"] == 3
    assert p["axis_scores"]["dur"]["status"] == "확인"
    assert p["axis_scores"]["sos"]["status"] == "부분확인"
    assert p["axis_scores"]["gov"]["status"] == "확인"
    # 가중합: dur 15×1 + sos 15×0.5 + gov 5×1 = 27.5 → 점수 27.5/35×100 = 78.6
    assert p["score"] == 78.6
    assert (p["interval_lower"], p["interval_upper"]) == (27.5, 92.5)


def test_philosophy_base_synthetic_interval():
    v = s.score_company(_base())
    p = v["philosophy"]
    assert p["status"] == "computed" and p["confirmed_count"] == 3
    assert p["axis_scores"]["mono"]["status"] == "not_computed"  # 해자 확인 범위 40%
    assert p["axis_scores"]["dur"]["status"] == "부분확인"
    assert p["axis_scores"]["sos"]["status"] == "부분확인"
    assert p["axis_scores"]["gov"]["status"] == "확인"
    # 가중합: dur 15×0.5 + sos 15×0.5 + gov 5×1 = 20 → 점수 20/35×100 = 57.1
    assert p["score"] == 57.1
    assert (p["interval_lower"], p["interval_upper"]) == (20.0, 85.0)


def test_philosophy_low_moat_with_confidence_is_adverse_not_unknown():
    # 고객 45%·반복매출 0%·마진 확인됨(확인 범위 85%)인데 해자 40점 → mono 불리(0점).
    # 불리는 확인된 약함이라 분모에 들어가고, 점수를 끌어내린다.
    v = s.score_company(_base(top_customer_pct=0.45, recurring_revenue_share=0.0))
    p = v["philosophy"]
    assert p["axis_scores"]["mono"]["status"] == "불리"
    assert p["axis_scores"]["mono"]["value"] == 0.0
    assert p["confirmed_count"] == 4
    # 가중합: mono 20×0 + dur 15×0.5 + sos 15×0.5 + gov 5×1 = 20 → 20/55×100 = 36.4
    assert p["score"] == 36.4
    assert (p["interval_lower"], p["interval_upper"]) == (20.0, 65.0)


def test_philosophy_weak_gate_blocks_funding():
    # 9축 36.4점(확인 4축) 합성 케이스: 단계가 5여도 자금 자격이 막힌다.
    v = s.score_company(_base(top_customer_pct=0.45, recurring_revenue_share=0.0))
    assert v["philosophy"]["score"] == 36.4
    assert v["verdict"] == "관찰"
    assert v["tranches"] == []
    assert "philosophy_weak_gate" in {c["code"] for c in v["caps"]}


def test_philosophy_all_unknown_is_not_computed_not_zero():
    # 근거가 하나도 없으면 점수 0이 아니라 "계산 안 함"이다. 0으로 채우지 않는다.
    f = _base(revenue_q=[{"period": "2026-09-30", "val": 100.0}],
              gross_profit_q=[], operating_income_q=[], ocf_q=[],
              text={"text_scanned": True})
    v = s.score_company(f)
    p = v["philosophy"]
    assert p["status"] == "not_computed"
    assert p["confirmed_count"] == 0
    assert p["score"] is None
    assert p["interval_lower"] is None and p["interval_upper"] is None
    assert all(a["status"] == "not_computed" and a["value"] is None
               for a in p["axis_scores"].values())


def test_philosophy_five_axes_stay_not_computed_without_manual_data(facts):
    # secret·para·lead·ai는 수기 판정 데이터에만 있어 파이프라인에서
    # 계산되지 않는다. network도 data/network_n8.json에 종목이 없으면
    # 계산되지 않는다. 어느 종목에서도 value가 생기면 안 된다.
    for name in ("onds", "powl", "anet", "krmn", "laes", "oust"):
        p = verdict(facts(name))["philosophy"]
        for k in ("network", "secret", "para", "lead", "ai"):
            assert p["axis_scores"][k]["status"] == "not_computed", (name, k)
            assert p["axis_scores"][k]["value"] is None


# ────────────────────────────────────────────── 감사 후속 4번: gov·network 연결

def test_philosophy_network_confirmed_when_n8_high():
    # _base는 dur 부분·sos 부분·gov 확인 3축. N8 80(≥75)이 더해지면 확인 4축.
    v = s.score_company(_base(network_n8={"graph_id": "ondas", "n8": 80.0,
                                          "lineage": 68.0, "coalition": 0.0,
                                          "outside": False}))
    p = v["philosophy"]
    assert p["axis_scores"]["network"] == {"status": "확인", "value": 1.0, "weight": 5,
                                           "why": "접근권 80 (계보 68 · 동맹 0)"}
    assert p["confirmed_count"] == 4
    # 가중합: dur 15×0.5 + sos 15×0.5 + gov 5×1 + network 5×1 = 25 → 25/40×100 = 62.5
    assert p["score"] == 62.5
    assert (p["interval_lower"], p["interval_upper"]) == (25.0, 85.0)


def test_philosophy_network_partial_when_n8_low():
    v = s.score_company(_base(network_n8={"graph_id": "ondas", "n8": 34.3,
                                          "lineage": 68.2, "coalition": 0.0,
                                          "outside": False}))
    p = v["philosophy"]
    assert p["axis_scores"]["network"]["status"] == "부분확인"
    assert p["axis_scores"]["network"]["value"] == 0.5
    assert p["confirmed_count"] == 4


def test_philosophy_network_outside_is_not_computed_not_adverse():
    v = s.score_company(_base(network_n8={"graph_id": "aehr", "n8": 0.0,
                                          "lineage": 0.0, "coalition": 0.0,
                                          "outside": True}))
    p = v["philosophy"]
    assert p["axis_scores"]["network"]["status"] == "not_computed"
    assert p["axis_scores"]["network"]["value"] is None
    assert p["confirmed_count"] == 3  # 네트워크 밖이 점수를 깎지 않는다


def test_philosophy_gov_from_saved_evidence():
    # text에 PoR 문구가 없어도 gov_evidence에 저장된 신호로 gov 확인이 된다.
    f = _base(text={"text_scanned": True},
              gov_evidence={"por_verified": True,
                            "por_signals": ["program of record"],
                            "form": "10-Q", "filed": "2026-11-12",
                            "url": "https://www.sec.gov/x"})
    v = s.score_company(f)
    assert v["philosophy"]["axis_scores"]["gov"]["status"] == "확인"
    assert "program of record" in v["philosophy"]["axis_scores"]["gov"]["why"]


# ────────────────────────────────────────────── 감사 후속 5번: 수주잔고·ATM

def test_backlog_amount_clears_backlog_unknown():
    f = _base(text={"text_scanned": True}, backlog_usd=613_000_000.0)
    v = s.score_company(f)
    codes = {r["code"] for r in v["needs_review"]}
    assert "backlog_unknown" not in codes


def test_backlog_amount_counts_as_known_for_dur():
    # PoR 신호가 없어도 본문 잔고 금액이 있으면 dur "계약 잔고"는 알려진 항이 된다.
    # 다만 1건 금액만으로는 긍정 근거가 아니라서(증가율·PoR 없음) dur은
    # 부분확인이 아니라 not_computed로 남는다. "안다"와 "좋다"를 구분한다.
    f = _base(text={"text_scanned": True}, backlog_usd=613_000_000.0)
    v = s.score_company(f)
    dur = v["philosophy"]["axis_scores"]["dur"]
    assert dur["status"] == "not_computed"
    assert "계약 잔고" in dur["why"]  # 알려진 항 목록에 들어 있다
    assert "긍정 근거 없음" in dur["why"]


def test_atm_remaining_from_text_clears_atm_unknown():
    # _base 시총 $1.0B 기준 ATM 잔여 $50M(5%)이면 컷(25%↑)·상한(10%↑) 모두 아니다.
    f = _base(top_customer_pct=0.10,
              text={"text_scanned": True, "atm_or_shelf": True,
                    "atm_remaining": 50.0, "program_of_record": True})
    v = s.score_company(f)
    codes = {r["code"] for r in v["needs_review"]}
    assert "atm_remaining_unknown" not in codes
    assert v["verdict"] == "풀매수 가능"


def test_philosophy_gate_caps_verdict_not_score(facts):
    # 철학 게이트는 verdict 상한만 건다. stage·score(타이밍 점수)는 그대로다.
    v = s.score_company(_base(top_customer_pct=0.10))
    assert v["stage"] == 5 and v["verdict"] == "풀매수 가능"
    assert v["score"] == 83  # 고객 비중 공시로 해자 확인 범위가 올라간 값
    v2 = verdict(facts("powl"))  # 확인 2축 → 소액 상한
    assert v2["verdict"] == "소액 선점 30%" and v2["stage"] == 5


def test_evidence_thin_flag_does_not_change_verdict():
    v = s.score_company(_base(top_customer_pct=0.10))
    assert v["evidence_thin"] is False  # 성장·마진·현금흐름 확인됨
    assert v["verdict"] == "풀매수 가능"
    thin = _base(revenue_q=[{"period": "2026-09-30", "val": 100.0}],
                 gross_profit_q=[], operating_income_q=[], ocf_q=[],
                 text={"text_scanned": True})
    v2 = s.score_company(thin)
    assert v2["evidence_thin"] is True
    assert v2["verdict"] in {"관찰", "제외"}  # 표시만 바뀌고, 판정 규칙은 그대로


def test_analyst_guard_not_applied_without_target():
    v = s.score_company(_base())
    assert v["valuation"]["analyst_target"] is None
    assert v["valuation"]["target_guard"] == "not_applied"


def test_analyst_guard_within_above_below_12pct():
    v = s.score_company(_base(analyst_target_price=10.0, price=10.0))
    assert v["valuation"]["analyst_target"] == 10.0
    assert v["valuation"]["target_guard"] == "within_12pct"
    v2 = s.score_company(_base(analyst_target_price=10.0, price=11.0))
    assert v2["valuation"]["target_guard"] == "within_12pct"  # +10%
    v3 = s.score_company(_base(analyst_target_price=10.0, price=12.0))
    assert v3["valuation"]["target_guard"] == "above_12pct"  # +20%
    v4 = s.score_company(_base(analyst_target_price=10.0, price=8.0))
    assert v4["valuation"]["target_guard"] == "below_12pct"  # -20%


# ────────────────────────────────────────────── 1군 하한: 매출 규모·GPM·섹터 (2026-12-10)
# WS(Worthington Steel) 사고의 재발 방지. GPM 9.58%·병목 섹터 태그 없음·철학 근거
# 없음인데 매출 YoY +212% 하나로 1군 1순위가 되던 경로를 코드로 막는다.

def _ws_like():
    """철강 가공 WS 모양: 매출 급증(인수 효과) + 저마진 + 병목 섹터 태그 없음."""
    f = _base(
        ticker="WS", name="Worthington Steel, Inc.",
        sector_tags=[], moat_role="finished",
        revenue_q=[
            {"period": "2025-09-30", "val": 96e6},
            {"period": "2025-12-31", "val": 100e6},
            {"period": "2026-03-31", "val": 110e6},
            {"period": "2026-06-30", "val": 120e6},
            {"period": "2026-09-30", "val": 300e6},
        ],
        gross_profit_q=[
            {"period": "2025-09-30", "val": 12.7e6},   # 13.2%
            {"period": "2025-12-31", "val": 13e6},
            {"period": "2026-03-31", "val": 14e6},
            {"period": "2026-06-30", "val": 15e6},
            {"period": "2026-09-30", "val": 28.74e6},  # 9.58%
        ],
    )
    return f


def test_ws_like_low_margin_steel_never_core():
    v = s.score_company(_ws_like())
    codes = {c["code"] for c in v["caps"]}
    cut_codes = {c["code"] for c in v["hard_cuts"]}
    assert v["verdict"] != "풀매수 가능", v
    assert v["verdict"] == "제외", v                     # 소버린 4대 기준 밖 → 풀에서 제외
    assert "off_sovereign" in cut_codes
    assert "low_margin" in codes            # GPM 15% 미만 + 병목 섹터 아님 → 관찰 상한
    assert "off_sovereign_sector" in codes  # 섹터·철학·고마진 어느 갈래도 아님
    assert v["core_fit"]["routes"] == []


def test_revenue_amount_is_stored_with_basis():
    v = s.score_company(_base())
    rev = v["revenue"]
    assert rev["ttm"] == 520e6
    assert rev["currency"] == "USD" and rev["basis"].startswith("TTM")
    assert rev["quarters"] == 4 and rev["as_of"] == "2026-09-30"
    assert rev["yoy"] is not None


def test_revenue_below_core_floor_blocks_core():
    v = s.score_company(_base(revenue_q=[
        {"period": "2025-09-30", "val": 1e6},
        {"period": "2025-12-31", "val": 1e6},
        {"period": "2026-03-31", "val": 1e6},
        {"period": "2026-06-30", "val": 1e6},
        {"period": "2026-09-30", "val": 2e6},
    ], gross_profit_q=[
        {"period": "2025-09-30", "val": 0.4e6},
        {"period": "2025-12-31", "val": 0.4e6},
        {"period": "2026-03-31", "val": 0.4e6},
        {"period": "2026-06-30", "val": 0.4e6},
        {"period": "2026-09-30", "val": 1.2e6},
    ]))
    codes = {c["code"] for c in v["caps"]}
    assert v["verdict"] != "풀매수 가능"
    assert "revenue_too_small" in codes
    assert "매출 $5M" in next(c["why"] for c in v["caps"] if c["code"] == "revenue_too_small")


def test_revenue_unknown_blocks_core():
    v = s.score_company(_base(revenue_q=[], gross_profit_q=[]))
    codes = {c["code"] for c in v["caps"]}
    assert "revenue_unknown" in codes
    assert v["verdict"] != "풀매수 가능"


def test_low_margin_but_strategic_sector_stays_small_not_core():
    # 조기 단계 핵심 부품(마진 10%)은 1군은 못 되지만 병목 섹터라 소액 30%는 남는다.
    v = s.score_company(_base(sector_tags=["ai_infra"], gross_profit_q=[
        {"period": "2025-09-30", "val": 24e6},
        {"period": "2025-12-31", "val": 22e6},
        {"period": "2026-03-31", "val": 20e6},
        {"period": "2026-06-30", "val": 18e6},
        {"period": "2026-09-30", "val": 16e6},
    ]))
    codes = {c["code"] for c in v["caps"]}
    assert v["verdict"] == "소액 선점 30%", v
    assert "low_margin_core" in codes
    assert "low_margin" not in codes      # 섹터가 병목이면 관찰 상한까지는 내리지 않는다
    assert v["core_fit"]["routes"] == ["sector"]


def test_high_margin_growth_needs_platform_tag_for_core():
    # 알테오젠형: 일반 제약은 태그가 없어 4대 기준 밖(제외)이고,
    # `platform_bio`처럼 플랫폼 특이점이 확인된 태그가 있을 때만 1군이다.
    q = dict(
        revenue_q=[
            {"period": "2025-09-30", "val": 100e6},
            {"period": "2025-12-31", "val": 120e6},
            {"period": "2026-03-31", "val": 150e6},
            {"period": "2026-06-30", "val": 200e6},
            {"period": "2026-09-30", "val": 240e6},
        ],
        gross_profit_q=[
            {"period": "2025-09-30", "val": 60e6},
            {"period": "2025-12-31", "val": 75e6},
            {"period": "2026-03-31", "val": 95e6},
            {"period": "2026-06-30", "val": 130e6},
            {"period": "2026-09-30", "val": 156e6},
        ],
    )
    untagged = s.score_company(_base(ticker="PTGX", name="Protagonist Therapeutics", sector_tags=[], **q))
    assert untagged["verdict"] == "제외", untagged
    assert "off_sovereign" in {c["code"] for c in untagged["hard_cuts"]}

    tagged = s.score_company(_base(ticker="196170", name="알테오젠", sector_tags=["platform_bio"],
                                   top_customer_pct=0.10, **q))
    assert tagged["verdict"] == "풀매수 가능", tagged
    assert tagged["core_fit"]["margin_growth_fit"] is True


def test_margin_turnaround_exception_removes_margin_cap_below_25pct():
    # 5단계 + GPM 1년 대비 +6pp + OCF 흑자면 25% 미만이어도 1군 예외.
    v = s.score_company(_base(sector_tags=["robotics"], gross_profit_q=[
        {"period": "2025-09-30", "val": 14e6},   # 14%
        {"period": "2025-12-31", "val": 16e6},
        {"period": "2026-03-31", "val": 18e6},
        {"period": "2026-06-30", "val": 22e6},
        {"period": "2026-09-30", "val": 32e6},   # 20%, +6pp
    ]))
    codes = {c["code"] for c in v["caps"]}
    assert v["stage"] == 5
    assert "low_margin_core" not in codes
    # 마진 예외는 적용되지만 확인 2축이라 철학 게이트가 소액으로 묶는다.
    assert "philosophy_thin_gate" in codes
    assert v["verdict"] == "소액 선점 30%", v


def test_non_sector_30pct_margin_blocks_core_and_small():
    # 섹터도 철학도 아니고 GPM 30%만으로는 1군도 소액도 아니다(전통 제조·유통 방지).
    v = s.score_company(_base(
        ticker="WS", name="Worthington Steel, Inc.",
        sector_tags=[],
        revenue_q=[
            {"period": "2025-09-30", "val": 100e6},
            {"period": "2025-12-31", "val": 100e6},
            {"period": "2026-03-31", "val": 100e6},
            {"period": "2026-06-30", "val": 100e6},
            {"period": "2026-09-30", "val": 105e6},
        ],
        gross_profit_q=[
            {"period": "2025-09-30", "val": 40e6},
            {"period": "2025-12-31", "val": 40e6},
            {"period": "2026-03-31", "val": 40e6},
            {"period": "2026-06-30", "val": 40e6},
            {"period": "2026-09-30", "val": 31.5e6},  # 30%
        ],
    ))
    codes = {c["code"] for c in v["caps"]}
    assert "off_sovereign_sector" in codes
    assert "low_margin_core" not in codes
    assert "off_sovereign" in {c["code"] for c in v["hard_cuts"]}
    assert v["verdict"] == "제외", v


def test_power_cooling_seed_passes_sector_route_without_40pct_margin():
    # VRT형: 매출 - 매출원가로 계산한 GPM 38%(고마진 우회로 40% 미만)지만
    # 사람이 확인한 병목 섹터 태그(grid_power·ai_infra)로 1군 섹터 갈래를 통과한다.
    f = _base(market_cap=2_900e6, sector_tags=["grid_power", "ai_infra"], top_customer_pct=0.10,
              gross_profit_q=[{"period": "2025-09-30", "val": 38e6},
                              {"period": "2025-12-31", "val": 42e6},
                              {"period": "2026-03-31", "val": 45e6},
                              {"period": "2026-06-30", "val": 49e6},
                              {"period": "2026-09-30", "val": 61e6}])
    v = s.score_company(f)
    assert v["core_fit"]["routes"] == ["sector"]
    assert v["verdict"] == "풀매수 가능"


def test_annual_only_foreign_filer_is_scored_not_data_thin():
    # ASML형(20-F·유로·연간만): 매출·마진·현금흐름을 연간으로 읽어 1군 판정이 된다.
    f = {
        "ticker": "ASML", "name": "ASML HOLDING NV", "market": "US", "currency": "EUR",
        "sector_tags": ["semiconductor"],
        "revenue_q": [], "gross_profit_q": [], "operating_income_q": [], "ocf_q": [],
        "revenue_fy": 32_667_300_000.0, "revenue_fy_prev": 28_262_900_000.0,
        "gross_profit_fy": 17_258_000_000.0, "ocf_fy": 12_658_500_000.0,
        "cash": 5e9, "short_term_debt": 0.0, "total_debt": 0.0,
        "shares": 400e6, "shares_1y_ago": 400e6, "top_customer_pct": 0.10,
        "market_cap": 5.05e11, "price": 1200.0,
        "text": {"text_scanned": True, "going_concern_doubt": False, "program_of_record": True},
    }
    v = s.score_company(f)
    assert v["revenue"]["currency"] == "EUR"
    assert v["revenue"]["ttm"] == 32_667_300_000.0
    assert v["core_fit"]["routes"] == ["sector"]
    assert v["verdict"] == "풀매수 가능"
    assert "data_thin" not in {c["code"] for c in v["caps"]}
