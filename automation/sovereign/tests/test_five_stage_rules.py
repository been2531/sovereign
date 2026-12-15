"""5단계 보완 규칙 5개(2026-12-14 사용자 확정) 단위 시험 (네트워크 없음).

① 고객 컷은 단일 고객 ≥50%만 · 미공시는 소액 30% 상한
② 정부·국방 게이트(컷 아님, 미충족은 관찰 상한) 3조건
③ 본진 70% = OCF 첫 흑자 35% + [첫 GAAP 흑자 또는 SBC 제외 영업흑자] 35%
④ FCF 적자 성질: 운전자본형 소액 허용 / capex형 관찰 상한
⑤ 요약 금지: 부문·정부 비중을 고객 비중으로 바꾸지 않고 원문 인용을 남긴다

PLTR/VRT/AVAV는 유형을 본뜬 합성 픽스처다(공시 실측값이 아니다).
"""
from automation.sovereign import sovereign_scorer as s
from automation.sovereign import sources

Q4 = ["2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30"]


def _ser(vals, periods=Q4):
    return [{"period": p, "val": v} for p, v in zip(periods, vals)]


def _base(**kw):
    """고객 비중이 공시된 5단계·풀매수 합성 종목(TTM 매출 $520M)."""
    f = {
        "ticker": "TEST", "name": "Test Co", "market": "US",
        "sector_tags": ["semiconductor"],
        "revenue_q": [{"period": "2025-09-30", "val": 100e6}] + _ser([110e6, 120e6, 130e6, 160e6]),
        "gross_profit_q": [{"period": "2025-09-30", "val": 40e6}] + _ser([46e6, 52e6, 58e6, 72e6]),
        "operating_income_q": _ser([5e6, 5e6, 5e6, 20e6]),
        "net_income_q": [{"period": "2026-09-30", "val": 15e6}],
        "ocf_q": _ser([5e6, 8e6, 10e6, 12e6]),
        "capex_q": _ser([1e6] * 4),
        "sbc_q": _ser([2e6] * 4),
        "goodwill_impairment_q": _ser([0.0] * 4),
        "cash": 500e6, "short_term_debt": 10e6, "total_debt": 20e6,
        "shares": 100.0, "shares_1y_ago": 100.0,
        "market_cap": 1000e6, "price": 10.0,
        "top_customer_pct": 0.10,
        "customer_quote": "Our largest customer accounted for 10% of net revenues.",
        "manual_axes": {"secret": {"status": "확인", "why": "test"},
                        "para": {"status": "확인", "why": "test"}},
        "text": {"text_scanned": True, "going_concern_doubt": False},
    }
    f.update(kw)
    return f


def _caps(v):
    return {c["code"] for c in v["caps"]}


def _review(v):
    return {r["code"] for r in v["needs_review"]}


# ────────────────────────────────────────────── ① 고객 컷

def test_customer_unknown_caps_at_small30_not_cut_not_pass():
    f = _base()
    del f["top_customer_pct"], f["customer_quote"]
    v = s.score_company(f)
    assert v["verdict"] == "소액 선점 30%"          # 본진 70% 금지
    assert not v["hard_cuts"]                        # 컷도 아니다
    assert "customer_concentration_unknown" in _caps(v)
    assert "customer_concentration_unknown" in _review(v)
    assert [t["pct"] for t in v["tranches"]] == [30]


def test_segment_and_gov_share_are_not_customer_cut():
    # 부문 90%·정부 80%여도 단일 고객 10%면 컷이 아니다(⑤ 바꿔 쓰기 금지).
    # 정부 게이트는 GM 45%<55%라 반복매출로 통과시켜 판정까지 확인한다.
    v = s.score_company(_base(
        segment_share=0.90, segment_revenue_share=0.90,
        gov_revenue_share=0.80, recurring_revenue_share=0.40,
        gov_share_quote="Revenues from the U.S. government accounted for 80% of revenues."))
    assert "single_customer" not in {c["code"] for c in v["hard_cuts"]}
    assert v["customer"]["top_customer_pct"] == 0.10
    assert v["gov_gate"]["gov_share"] == 0.80
    assert v["verdict"] == "풀매수 가능"


def test_single_customer_cut_carries_original_quote():
    quote = "Customer A accounted for approximately 55% of our total revenues."
    v = s.score_company(_base(top_customer_pct=0.55, customer_quote=quote))
    assert v["verdict"] == "제외"
    cut = next(c for c in v["hard_cuts"] if c["code"] == "single_customer")
    assert cut["quote"] == quote
    assert quote in cut["why"]


def test_single_customer_cut_without_quote_is_flagged_not_summarized():
    f = _base(top_customer_pct=0.55)
    del f["customer_quote"]
    v = s.score_company(f)
    assert v["verdict"] == "제외"
    cut = next(c for c in v["hard_cuts"] if c["code"] == "single_customer")
    assert cut["quote"] is None
    assert "customer_quote" in cut["why"]            # 인용 없음을 그대로 적는다
    assert "customer_quote_missing" in _review(v)


# ────────────────────────────────────────────── ② 정부·국방 게이트

def _pltr_like(**kw):
    """PLTR형 합성: 정부 비중 높지만 GM 83%·FCF 흑자·희석 낮음 → 게이트 통과."""
    f = _base(
        ticker="PLTR", sector_tags=["ai_infra", "defense"],
        gross_profit_q=[{"period": "2025-09-30", "val": 83e6}]
        + _ser([91e6, 100e6, 108e6, 133e6]),        # GM 83%
        gov_revenue_share=0.55,
        gov_share_quote="Revenues from the U.S. government accounted for 55% of revenues.")
    f.update(kw)
    return f


def test_gov_gate_pass_pltr_like():
    v = s.score_company(_pltr_like())
    assert v["gov_gate"]["status"] == "pass"
    assert all(c["status"] == "pass" for c in v["gov_gate"]["conditions"].values())
    assert "gov_defense_gate" not in _caps(v)
    assert v["verdict"] == "풀매수 가능"


def test_gov_gate_condition_a_fail_caps_at_watch_not_cut():
    # AVAV형 합성: 국방 비중 확인, GM 30%·반복매출 10%·설치기반 없음 → ㉠ 미충족.
    v = s.score_company(_base(
        ticker="AVAV", sector_tags=["defense", "drones"],
        gross_profit_q=[{"period": "2025-09-30", "val": 30e6}]
        + _ser([33e6, 36e6, 39e6, 48e6]),           # GM 30%
        recurring_revenue_share=0.10, installed_base_verified=False,
        gov_revenue_share=0.70))
    assert v["gov_gate"]["conditions"]["margin_recurring"]["status"] == "fail"
    assert v["gov_gate"]["status"] == "unmet"
    assert v["verdict"] == "관찰"                    # 관찰 상한이지 제외(컷)가 아니다
    assert not v["hard_cuts"]
    assert "gov_defense_gate" in _caps(v)


def test_gov_gate_condition_b_funded_backlog_path():
    # FCF 적자여도 funded 백로그 2연속 증가 + capex/매출≤10% + OCF 전환 경로
    # 확인이면 ㉡ 통과. 셋 중 하나(전환 경로)가 빠지면 미확인으로 관찰 상한.
    common = dict(
        ocf_q=_ser([-5e6, -4e6, -3e6, -2e6]),       # FCF 적자
        funded_backlog_series=_ser([100e6, 120e6, 150e6],
                                   ["2026-03-31", "2026-06-30", "2026-09-30"]))
    ok = s.gov_defense_gate(_pltr_like(ocf_conversion_path_verified=True, **common))
    assert ok["conditions"]["cash"]["status"] == "pass"
    unknown = s.gov_defense_gate(_pltr_like(**common))
    assert unknown["conditions"]["cash"]["status"] == "unknown"
    assert unknown["status"] == "unmet"


def test_gov_gate_condition_b_generic_backlog_does_not_substitute_funded():
    # 일반 수주잔고(RPO)는 확정 funded 백로그가 아니다 — 지어내서 통과시키지 않는다.
    gate = s.gov_defense_gate(_pltr_like(
        ocf_q=_ser([-5e6, -4e6, -3e6, -2e6]),
        backlog_series=_ser([100e6, 120e6, 150e6],
                            ["2026-03-31", "2026-06-30", "2026-09-30"]),
        ocf_conversion_path_verified=True))
    assert gate["conditions"]["cash"]["status"] == "unknown"
    assert "funded_backlog_unknown" in gate["review"]


def test_gov_gate_condition_c_organic_dilution_and_acquisition_shares():
    # 주식수 +20%여도 인수 발행분 18주를 빼면 유기적 순희석 +2% → ㉢ 통과.
    gate = s.gov_defense_gate(_pltr_like(
        shares=120.0, shares_1y_ago=100.0, acquisition_shares_12m=18.0))
    assert gate["conditions"]["dilution_goodwill"]["status"] == "pass"
    assert "인수 발행분" in gate["conditions"]["dilution_goodwill"]["why"]
    # 유기적 순희석 8%면 미충족.
    gate2 = s.gov_defense_gate(_pltr_like(shares=108.0, shares_1y_ago=100.0))
    assert gate2["conditions"]["dilution_goodwill"]["status"] == "fail"


def test_gov_gate_condition_c_goodwill_unknown_is_not_zero():
    f = _pltr_like()
    del f["goodwill_impairment_q"]                   # 데이터 없음 ≠ 손상 0
    v = s.score_company(f)
    assert v["gov_gate"]["conditions"]["dilution_goodwill"]["status"] == "unknown"
    assert v["gov_gate"]["status"] == "unmet"
    assert v["verdict"] == "관찰"
    assert "goodwill_impairment_unknown" in _review(v)


def test_gov_exposure_unknown_signal_only_needs_review_no_cap():
    # VRT형 합성: 국방 태그·PoR 신호는 있으나 정부 비중 공시가 없다.
    # 노출 미확인이라 게이트 상한은 걸지 않고 gov_share_unknown만 남긴다.
    v = s.score_company(_base(
        ticker="VRT", sector_tags=["grid_power", "defense"],
        text={"text_scanned": True, "going_concern_doubt": False,
              "program_of_record": True}))
    assert v["gov_gate"]["status"] == "unknown"
    assert "gov_share_unknown" in _review(v)
    assert "gov_defense_gate" not in _caps(v)
    assert v["verdict"] == "풀매수 가능"


# ────────────────────────────────────────────── ③ 본진 35+35

def _sbc_declining_facts(**kw):
    """GAAP 적자지만 SBC 제외 영업흑자 + FCF 마진≥5% + SBC/매출 3년 하락."""
    periods = ["2023-12-31", "2024-03-31", "2024-06-30", "2024-09-30",
               "2024-12-31", "2025-03-31", "2025-06-30", "2025-09-30",
               "2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30"]
    f = _base(
        revenue_q=[{"period": "2025-09-30", "val": 100e6}]
        + _ser([110e6, 120e6, 130e6, 160e6]),
        # SBC/매출: 12% → 8% → 4% (연도별 비중 목록)
        sbc_revenue_share_annual=[0.12, 0.08, 0.04],
        sbc_q=_ser([5e6, 5e6, 5e6, 5e6]),           # TTM SBC $20M
        operating_income_q=_ser([-2e6, -2e6, -2e6, -2e6]),  # 영업이익 -$8M
        net_income_q=[{"period": "2026-09-30", "val": -3e6}])  # GAAP 적자
    assert periods  # 12분기 시계열 경로는 별도 시험에서 본다
    f.update(kw)
    return f


def test_second_tranche_sbc_adjusted_entry_without_gaap_profit():
    v = s.score_company(_sbc_declining_facts())
    assert v["verdict"] == "풀매수 가능"
    first, second = v["tranches"]
    assert first["pct"] == 35 and first["status"] == "buy"
    assert "OCF 첫 흑자" in first["basis"]
    assert second["pct"] == 35 and second["status"] == "buy"
    assert "SBC 제외 영업흑자" in second["basis"]


def test_second_tranche_pending_when_sbc_share_not_declining():
    v = s.score_company(_sbc_declining_facts(
        sbc_revenue_share_annual=[0.04, 0.08, 0.12]))  # 오히려 상승
    assert v["tranches"][1]["status"] == "pending"
    assert "3년 하락 아님" in v["tranches"][1]["basis"]


def test_second_tranche_pending_when_fcf_margin_below_5pct():
    # capex를 키워 FCF 마진을 5% 밑으로 내리면 SBC 조정 진입이 막힌다.
    v = s.score_company(_sbc_declining_facts(capex_q=_ser([4e6] * 4)))
    assert v["fcf_profile"]["fcf_margin"] < 0.05
    assert v["tranches"][1]["status"] == "pending"


def test_second_tranche_gm_maintenance_no_longer_counts():
    # 예전 규칙(GM 유지)이면 열렸을 케이스: GAAP 적자 + SBC 데이터 없음.
    f = _base(net_income_q=[{"period": "2026-09-30", "val": -3e6}])
    del f["sbc_q"]
    v = s.score_company(f)
    assert v["tranches"][1]["status"] == "pending"
    assert "sbc_unknown" in _review(v)


def test_sbc_revenue_declining_from_12q_series():
    periods = ["2023-12-31", "2024-03-31", "2024-06-30", "2024-09-30",
               "2024-12-31", "2025-03-31", "2025-06-30", "2025-09-30",
               "2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30"]
    rev = _ser([100e6] * 12, periods)
    sbc = _ser([12e6] * 4 + [8e6] * 4 + [4e6] * 4, periods)
    assert s._sbc_revenue_declining_3y(
        {"revenue_q": rev, "sbc_q": sbc}) is True
    assert s._sbc_revenue_declining_3y(
        {"revenue_q": rev, "sbc_q": _ser([4e6] * 12, periods)}) is False
    assert s._sbc_revenue_declining_3y({"revenue_q": rev}) is None


# ────────────────────────────────────────────── ④ FCF 적자 성질

def _stage4(**kw):
    """4단계(PoR) 종목. 기본은 운전자본형 FCF 적자."""
    f = _base(
        ocf_q=_ser([-6e6, -5e6, -4e6, -3e6]),       # OCF·FCF 적자
        capex_q=_ser([1e6] * 4),                    # capex/매출 약 0.8%
        funded_backlog_series=_ser([100e6, 115e6, 140e6],
                                   ["2026-03-31", "2026-06-30", "2026-09-30"]),
        text={"text_scanned": True, "going_concern_doubt": False,
              "program_of_record": True})
    f.update(kw)
    return f


def test_fcf_working_capital_type_allows_stage4_small30():
    v = s.score_company(_stage4())
    assert v["stage"] == 4
    assert v["fcf_profile"]["type"] == "working_capital"
    assert v["verdict"] == "소액 선점 30%"
    assert "fcf_working_capital" in _caps(v)


def test_fcf_capex_type_caps_at_watch_until_ocf_profit():
    # capex/매출 15%↑ + OCF 적자 → 소액도 막고 관찰 상한.
    v = s.score_company(_stage4(capex_q=_ser([25e6] * 4)))  # 약 19%
    assert v["fcf_profile"]["type"] == "capex_heavy"
    assert v["verdict"] == "관찰"
    assert "fcf_capex_heavy" in _caps(v)


def test_fcf_capex_type_ocf_profit_blocks_core_only():
    # OCF 흑자가 확인되면 관찰 상한은 풀리지만 FCF 적자라 본진 70%는 금지.
    v = s.score_company(_base(capex_q=_ser([25e6] * 4)))
    assert v["fcf_profile"]["type"] == "capex_heavy"
    assert v["verdict"] == "소액 선점 30%"
    assert "fcf_capex_heavy" in _caps(v)


def test_fcf_working_capital_needs_backlog_growth_and_gm_held():
    # 백로그 증가 합계가 20%에 못 미치면 운전자본형이 아니다.
    v = s.score_company(_stage4(
        funded_backlog_series=_ser([100e6, 105e6, 110e6],
                                   ["2026-03-31", "2026-06-30", "2026-09-30"])))
    assert v["fcf_profile"]["type"] == "other_deficit"
    # GM이 1년 전보다 크게 무너지면 운전자본형이 아니다.
    v2 = s.score_company(_stage4(
        gross_profit_q=[{"period": "2025-09-30", "val": 60e6}]
        + _ser([46e6, 52e6, 58e6, 72e6])))
    assert v2["fcf_profile"]["type"] == "other_deficit"


# ────────────────────────────────────────────── ⑤ 요약 금지 · sources 필드

def test_scan_gov_and_segment_sentences_are_not_customer():
    text = ("Revenues from the U.S. government accounted for approximately 62% "
            "of our total revenues. Our Defense segment accounted for 78% of "
            "net revenues. No single customer accounted for more than 10% of "
            "our consolidated revenues.")
    out = sources.scan_filing_text(text)
    assert out["top_customer_pct"] == 10.0           # 부문·정부 비중이 아니다
    assert out["gov_share_pct"] == 62.0
    assert "U.S. government" in out["gov_share_quote"]
    assert out["segment_share_pct"] == 78.0
    assert "Defense segment" in out["segment_share_quote"]
    assert "no single customer" in out["customer_quote"].lower()


def test_scan_customer_quote_is_original_sentence():
    text = ("Customer A accounted for approximately 55% of our total revenues "
            "for the fiscal year ended September 30, 2026.")
    out = sources.scan_filing_text(text)
    assert out["top_customer_pct"] == 55.0
    assert out["customer_quote"] == text


def test_scan_funded_backlog_separate_from_total_backlog():
    text = ("Total backlog was $900 million. Funded backlog was $613 million "
            "as of September 30, 2026.")
    out = sources.scan_filing_text(text)
    assert out["backlog_usd"] == 900_000_000.0
    assert out["funded_backlog_usd"] == 613_000_000.0
    assert "Funded backlog" in out["funded_backlog_quote"]
    # funded 문구가 없으면 미확인(None)이다.
    out2 = sources.scan_filing_text("Total backlog was $900 million.")
    assert out2["funded_backlog_usd"] is None
    assert out2["gov_share_pct"] is None


def test_parse_companyfacts_sbc_and_goodwill_series():
    payload = {"facts": {"us-gaap": {
        "RevenueFromContractWithCustomerExcludingAssessedTax": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 100,
             "form": "10-Q", "filed": "2026-11-01"}]}},
        "ShareBasedCompensation": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 7,
             "form": "10-Q", "filed": "2026-11-01"}]}},
        "GoodwillImpairmentLoss": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 3,
             "form": "10-Q", "filed": "2026-11-01"}]}},
    }}}
    out = sources.parse_sec_companyfacts(123, payload)
    assert out["sbc_q"] == [{"period": "2026-09-30", "val": 7.0}]
    assert out["goodwill_impairment_q"] == [{"period": "2026-09-30", "val": 3.0}]
    # 태그가 없으면 빈 리스트(미확인)지 0이 아니다.
    empty = sources.parse_sec_companyfacts(123, {"facts": {"us-gaap": {}}})
    assert empty["sbc_q"] == [] and empty["goodwill_impairment_q"] == []


def test_rules_version_marks_five_stage_20261214():
    assert s.RULES_VERSION.endswith("+five_stage_20261214")
    v = s.score_company(_base())
    assert v["rules_version"] == s.RULES_VERSION
