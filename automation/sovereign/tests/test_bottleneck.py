# -*- coding: utf-8 -*-
"""병목 추적 레인 + 태그 구멍 수정 회귀 시험."""
from automation.sovereign import bottleneck as bn
from automation.sovereign import sovereign_sectors as ss
from automation.sovereign import universe_screener as sc


def test_named_bottleneck_stocks_pass_sector_gate():
    # 이름에 반도체가 없어 탈락하던 지명 종목(2026-12-12 실측 구멍)
    for name, ticker in [("Sandisk Corporation", "SNDK"), ("Micron Technology", "MU"),
                         ("Intel Corporation", "INTC"), ("삼성전자", "005930"),
                         ("SK하이닉스", "000660"), ("Broadcom Inc", "AVGO"),
                         ("Advanced Micro Devices", "AMD")]:
        cats, why_not = ss.classify(ticker, [], name)
        assert cats and why_not is None, (ticker, why_not)


def test_screen_rows_passes_industry_and_merges_ticker_tags():
    rows = [
        {"ticker": "SNDK", "name": "Sandisk Corporation", "market_cap": 30e9,
         "price": 200.0, "industry": "Semiconductors"},
        {"ticker": "MU", "name": "Micron Technology", "market_cap": 200e9,
         "price": 250.0},  # 업종 없어도 확인 태그로 살아야 한다
        {"ticker": "ZZZZ", "name": "Acme Widgets", "market_cap": 30e9,
         "price": 50.0, "industry": "Household Products"},
    ]
    kept, stats = sc.screen_rows(rows, "us", {"detail_limit": 10})
    tickers = {r["ticker"] for r in kept}
    assert {"SNDK", "MU"} <= tickers
    assert "ZZZZ" not in tickers
    for r in kept:
        assert "semiconductor" in r["sector_tags"]


def test_state_machine_needs_two_signals():
    assert bn.next_state("dormant", {"backlog": 1})[0] == "dormant"
    assert bn.next_state("dormant", {"backlog": 1, "gross_margin": 1})[0] == "tightening"
    assert bn.next_state("tightening", {"backlog": 1, "guidance": 1})[0] == "active"
    assert bn.next_state("active", {"capex_supply": -1, "inventory": -1})[0] == "easing"
    assert bn.next_state("easing", {"capex_supply": -1, "gross_margin": -1})[0] == "broken"
    # 가격 신호는 상태 기계에 없다
    assert "price" not in bn.SIGNALS


def test_ledger_append_dedupe_and_seed_only(tmp_path):
    path = tmp_path / "ledger.jsonl"
    written = bn.init_ledger(as_of="2026-12-12", path=path)
    assert len(written) == len(bn.BOTTLENECK_SEED)
    assert all(r["state"] == "dormant" and r["signals"] == {} for r in written)
    # 같은 날짜 재실행은 중복 기록하지 않는다
    assert bn.init_ledger(as_of="2026-12-12", path=path) == []
    # 시드 밖 종목은 넣지 않는다
    assert bn.append_snapshot([{"ticker": "ZZZZ", "signals": {}}],
                              as_of="2026-12-13", path=path) == []
    # 신호 2개면 상태가 움직이고 원장에 남는다
    out = bn.append_snapshot(
        [{"ticker": "MU", "signals": {"backlog": 1, "gross_margin": 1},
          "source": "시험"}],
        as_of="2026-12-13", path=path)
    assert out[0]["state"] == "tightening"
    assert bn.latest_by_ticker(path)["MU"]["state"] == "tightening"


def test_entry_view_never_calls_easing_cheap_a_buy():
    v = bn.entry_view("easing", ps=3.0)
    assert "축소 검토" in v["label"]
    v = bn.entry_view("active", ps=80.0, growth=0.1)
    assert "기다림" in v["label"]
    v = bn.entry_view("active", ps=12.0, confirmed_axes=5)
    assert v["label"].startswith("검토 구간")
    v = bn.entry_view("active", ps=12.0, confirmed_axes=1)
    assert "확인 축 얇음" in v["label"]
    assert bn.valuation_band(None) == "미확인"
    assert bn.valuation_band(120.0) == "하드 컷 구간"
