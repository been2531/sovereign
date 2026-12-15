"""공시 본문 스캔·SEC XBRL·DART 목록·N8 로더 시험 (네트워크 없음).

감사 후속 4~6번: PoR 신호 저장, 수주잔고·단일 고객·ATM 잔여 추출,
DART 공시 링크, 네트워크 N8 데이터 파일 연결.
"""
from automation.sovereign import network_n8
from automation.sovereign import sources


def test_scan_por_signals_saved():
    text = ("The program was designated a program of record in 2024. "
            "Full-rate production began in Q3 under a firm-fixed-price contract.")
    out = sources.scan_filing_text(text)
    assert out["program_of_record"] is True
    assert "program of record" in out["por_signals"]
    assert "full-rate production" in out["por_signals"]


def test_scan_backlog_amount_with_snippet():
    text = ("As of September 30, 2026, our backlog was $613 million, "
            "up from $68 million at December 31, 2025.")
    out = sources.scan_filing_text(text)
    assert out["backlog_usd"] == 613_000_000.0
    assert "backlog" in out["backlog_basis"].lower()
    assert "$613" in out["backlog_basis"]


def test_scan_backlog_rpo_phrase():
    text = ("Remaining performance obligations were $2.4 billion "
            "as of June 30, 2026.")
    out = sources.scan_filing_text(text)
    assert out["backlog_usd"] == 2_400_000_000.0


def test_scan_backlog_absent_is_none_not_zero():
    out = sources.scan_filing_text("No backlog is disclosed in this filing.")
    assert out["backlog_usd"] is None
    assert out["backlog_basis"] is None


def test_scan_atm_remaining_amount():
    text = ("We have $250.0 million remaining available for sale under "
            "our at-the-market offering program.")
    out = sources.scan_filing_text(text)
    assert out["atm_remaining"] == 250_000_000.0
    assert out["atm_or_shelf"] is True
    assert "at-the-market" in out["atm_remaining_basis"]


def test_scan_atm_mention_without_remaining_is_none():
    text = ("We may sell shares under an at-the-market offering program "
            "from time to time.")
    out = sources.scan_filing_text(text)
    assert out["atm_or_shelf"] is True
    assert out["atm_remaining"] is None  # 잔여 한도 문구가 없으면 모름으로 남긴다


def test_scan_customer_accounted_for_pattern():
    text = ("Customer A accounted for approximately 42% of our total revenues "
            "for the nine months ended September 30, 2026.")
    out = sources.scan_filing_text(text)
    assert out["top_customer_pct"] == 42.0


def test_parse_sec_companyfacts_backlog_series():
    payload = {"facts": {"us-gaap": {
        "RevenueFromContractWithCustomerExcludingAssessedTax": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 100,
             "form": "10-Q", "filed": "2026-11-01"},
        ]}},
        "RemainingPerformanceObligation": {"units": {"USD": [
            {"end": "2025-12-31", "val": 100, "form": "10-K", "filed": "2026-02-01"},
            {"end": "2026-09-30", "val": 150, "form": "10-Q", "filed": "2026-11-01"},
        ]}},
    }}}
    out = sources.parse_sec_companyfacts(123, payload)
    assert out["backlog_series"] == [
        {"period": "2025-12-31", "val": 100.0},
        {"period": "2026-09-30", "val": 150.0},
    ]


def test_parse_sec_companyfacts_backlog_absent_is_empty():
    out = sources.parse_sec_companyfacts(123, {"facts": {"us-gaap": {}}})
    assert out["backlog_series"] == []


def test_parse_dart_list_builds_links():
    payload = {"status": "000", "list": [
        {"rcept_no": "20261114001234", "rcept_dt": "20261114",
         "report_nm": "분기보고서", "corp_name": "테스트"},
        {"rcept_no": "20260331001234", "rcept_dt": "20260331",
         "report_nm": "사업보고서", "corp_name": "테스트"},
        {"rcept_no": "bad", "rcept_dt": "20260101", "report_nm": "기타"},
    ]}
    rows = sources.parse_dart_list(payload)
    assert len(rows) == 2  # 접수번호가 14자리가 아닌 행은 버린다
    assert rows[0]["filed"] == "2026-11-14"  # 최신 공시가 먼저
    assert rows[0]["url"] == (
        "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261114001234")
    assert rows[0]["label"] == "DART 분기보고서 2026-11-14"


def test_network_n8_loader_values():
    table = network_n8.load_network_n8()
    assert len(table) >= 100
    assert all(0 <= e["n8"] <= 100 for e in table.values())
    assert all(isinstance(e["outside"], bool) for e in table.values())
    assert network_n8.network_n8_for("onds")["n8"] == 34.3
    assert network_n8.network_n8_for("onds")["outside"] is False
    assert network_n8.network_n8_for("AEHR")["outside"] is True
    assert network_n8.network_n8_for("NOPE") is None


def test_network_n8_loader_missing_file_is_empty(tmp_path):
    network_n8.reset_cache()
    try:
        assert network_n8.load_network_n8(tmp_path / "nope.json") == {}
    finally:
        network_n8.reset_cache()


def test_naver_financials_extracts_business_summary_for_sector_tags():
    payload = {
        "financeInfo": {
            "trTitleList": [{"key": "202509", "isConsensus": "N"},
                            {"key": "202609", "isConsensus": "N"}],
            "rowList": [
                {"title": "매출액", "columns": {"202509": {"value": "9,954"},
                                                "202609": {"value": "11,799"}}},
                {"title": "영업이익", "columns": {"202509": {"value": "2,471"},
                                                  "202609": {"value": "2,845"}}},
            ],
        },
        "corporationSummary": {
            "comment1": "동사는 2017년 설립된 전력기기 전문 기업이며",
            "comment2": "발전, 송전, 배전 등 전력 공급 전 단계의 전기전자기기를 공급",
            "comment3": "주요 고객은 NextEra Energy, 사우디전력청 등",
        },
    }
    f = sources.parse_naver_financials(payload, "267260", "HD현대일렉트릭")
    assert "송전" in f["industry_text"] and "배전" in f["industry_text"]
    assert f["revenue_q"][-1]["val"] == 11_799e8  # 억원 → 원


def test_definitive_agreement_for_acquisition_is_not_por():
    # WS 10-Q: 'definitive agreement to sell its Becker operations' — M&A 계약은 PoR 아님.
    text = ("In October 2026, the Company entered into a definitive agreement to sell "
            "its Becker operations in a transaction expected to generate $84 million.")
    out = sources.scan_filing_text(text)
    assert out["program_of_record"] is False
    # 공급·협력의 definitive agreement는 그대로 PoR 신호다.
    text2 = "The Company entered into a definitive agreement with the U.S. Army for supply."
    assert sources.scan_filing_text(text2)["program_of_record"] is True


def test_backlog_ignores_financial_statement_noise():
    # 'RPO'가 'PROG'의 일부로 잡히거나, 160자 창의 현금·매출채권 숫자가 잔고로
    # 둔갑하던 결함(2026-12-10 재판정 40/40 잔고 확인)을 막는다.
    text = ("PROG HOLDINGS, INC. CASH, CASH EQUIVALENTS $1,699,951 AND RESTRICTED CASH "
            "OF $250,000 WERE HELD AT MAJOR FINANCIAL INSTITUTIONS.")
    out = sources.scan_filing_text(text)
    assert out["backlog_usd"] is None
    # 실제 잔고 문장은 잡는다.
    text2 = "Total backlog was $613 million as of September 30, 2026."
    assert sources.scan_filing_text(text2)["backlog_usd"] == 613_000_000.0
    text3 = "The Company's remaining performance obligations of $2.4 billion grew 20%."
    assert sources.scan_filing_text(text3)["backlog_usd"] == 2_400_000_000.0


def test_customer_concentration_ignores_geography_and_recognition():
    # 2026-12-11 실측 오탐: 지리·매출 인식 문장이 '단일 고객 50%↑' 하드 컷을 만들었다.
    pltr = ("In the nine months ended September 30, 2026, we generated 81% of our revenue "
            "from customers in the United States and the remaining 19% from non-U.S. customers.")
    assert sources.scan_filing_text(pltr)["top_customer_pct"] is None
    powl = ("Revenues from our custom-engineered products and value-added services transferred "
            "to customers over time accounted for approximately 96 % of revenues for both the "
            "years ended September 30, 2026 and September 30, 2025.")
    assert sources.scan_filing_text(powl)["top_customer_pct"] is None
    mtsi = ("Sales to customers located outside the U.S. accounted for 61.9% of our revenue "
            "for the fiscal year ended October 2, 2026.")
    assert sources.scan_filing_text(mtsi)["top_customer_pct"] is None


def test_customer_concentration_keeps_real_sentences():
    one = "Our largest customer accounted for 22% of net revenues in fiscal 2026."
    assert sources.scan_filing_text(one)["top_customer_pct"] == 22.0
    lone = "Sales to one customer represented 31% of total revenues."
    assert sources.scan_filing_text(lone)["top_customer_pct"] == 31.0
    # "no single customer > 10%"는 상한값으로 남긴다.
    none = ("In both Fiscal 2026 and Fiscal 2025, no single customer accounted for more "
            "than 10% of our consolidated revenues.")
    assert sources.scan_filing_text(none)["top_customer_pct"] == 10.0


def test_gross_profit_derived_from_cost_of_revenue():
    # GrossProfit 태그 없이 매출 - 매출원가만 주는 회사(VRT·CDNS 등)는 계산해서 쓴다.
    rev = [{"period": "2026-06-30", "val": 3274.0}, {"period": "2026-09-30", "val": 4313.0}]
    cogs = [{"period": "2026-06-30", "val": 2039.0}, {"period": "2026-09-30", "val": 2670.0}]
    gp = sources.derive_gross_profit(rev, cogs)
    assert [r["period"] for r in gp] == ["2026-06-30", "2026-09-30"]
    assert gp[-1]["val"] == 1643.0
    # 원가가 없는 분기는 만들지 않는다(0으로 채우지 않는다).
    assert sources.derive_gross_profit(rev, [{"period": "2026-09-30", "val": 2670.0}]) == [
        {"period": "2026-09-30", "val": 1643.0}]
    assert sources.derive_gross_profit([], cogs) == []


def test_parse_companyfacts_uses_derived_gross_profit():
    payload = {"facts": {"us-gaap": {
        "RevenueFromContractWithCustomerExcludingAssessedTax": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 4313, "form": "10-Q", "filed": "2026-11-01"},
        ]}},
        "CostOfGoodsAndServicesSold": {"units": {"USD": [
            {"start": "2026-07-01", "end": "2026-09-30", "val": 2670, "form": "10-Q", "filed": "2026-11-01"},
        ]}},
    }}}
    out = sources.parse_sec_companyfacts(1, payload)
    assert out["gross_profit_q"] == [{"period": "2026-09-30", "val": 1643.0}]
    assert out["gross_profit_basis"] == "매출 - 매출원가(계산)"


def test_reporting_unit_prefers_usd_then_eur():
    usd = {"facts": {"us-gaap": {"Revenues": {"units": {"USD": [{"end": "2026-09-30", "val": 1}]}}}}}
    eur = {"facts": {"us-gaap": {"Revenues": {"units": {"EUR": [{"end": "2025-12-31", "val": 1}]}}}}}
    assert sources.reporting_unit(usd) == "USD"
    assert sources.reporting_unit(eur) == "EUR"     # ASML 같은 20-F 유로 보고
    assert sources.reporting_unit({}) == "USD"


def test_parse_annual_only_foreign_filer_keeps_currency_and_annual_values():
    payload = {"facts": {"us-gaap": {
        "RevenueFromContractWithCustomerExcludingAssessedTax": {"units": {"EUR": [
            {"start": "2024-01-01", "end": "2024-12-31", "val": 28_262_900_000,
             "form": "20-F", "filed": "2025-02-20"},
            {"start": "2025-01-01", "end": "2025-12-31", "val": 32_667_300_000,
             "form": "20-F", "filed": "2026-02-20"},
        ]}},
        "GrossProfit": {"units": {"EUR": [
            {"start": "2025-01-01", "end": "2025-12-31", "val": 17_258_000_000,
             "form": "20-F", "filed": "2026-02-20"},
        ]}},
        "NetCashProvidedByUsedInOperatingActivities": {"units": {"EUR": [
            {"start": "2025-01-01", "end": "2025-12-31", "val": 12_658_500_000,
             "form": "20-F", "filed": "2026-02-20"},
        ]}},
    }}}
    out = sources.parse_sec_companyfacts(1, payload)
    assert out["currency"] == "EUR"
    assert out["revenue_fy"] == 32_667_300_000
    assert out["gross_profit_fy"] == 17_258_000_000
    assert out["ocf_fy"] == 12_658_500_000
    assert out["revenue_q"] == []                    # 분기 공시가 없다
