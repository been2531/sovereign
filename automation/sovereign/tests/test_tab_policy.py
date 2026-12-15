# -*- coding: utf-8 -*-
"""탭별 기준 분리(2026-12-11 사용자 확정) — 대장주 vs 발굴 풀.

- 대장주: 가격 제한 없음. 미국 대장주 + 한국 1군 주도주(현재가 60,000원 이상).
- 발굴 풀: 한국 주식은 60,000원 미만(5만 원대 이하)만.
- 한국 주식이 60,000원 이상인데 1군이 아니면 어느 탭에도 싣지 않는다.
"""
from automation.sovereign import core_seed as cs
from automation.sovereign import tab_policy as tp


def test_kr_below_sixty_thousand_stays_discovery():
    assert tp.tab("058470", "KR", 54_300) == tp.DISCOVERY      # 리노공업 (1군, 5만 원대)
    assert tp.tab("403870", "KR", 40_850, core=True) == tp.DISCOVERY   # HPSP 1군
    assert tp.tab("297090", "KR", 4_225) == tp.DISCOVERY
    assert tp.tab("015760", "KR", 27_125, leader=True) == tp.DISCOVERY  # 한국은 시총으로 안 올린다


def test_kr_core_at_or_above_sixty_thousand_is_leader():
    for t, px in (("196170", 179_900), ("267260", 529_000),
                  ("042700", 168_400), ("062040", 138_300)):
        assert tp.tab(t, "KR", px, core=True) == tp.LEADER, (t, px)


def test_kr_not_core_at_or_above_sixty_thousand_is_out():
    for t, px in (("298040", 2_177_000), ("010130", 1_001_000), ("010120", 153_100),
                  ("051910", 261_500), ("003670", 189_000), ("272210", 68_300)):
        assert tp.tab(t, "KR", px, core=False) == tp.OUT, (t, px)


def test_sixty_thousand_is_the_boundary():
    assert tp.tab("000000", "KR", 60_000, core=True) == tp.LEADER   # 6만 원은 '이상'
    assert tp.tab("000000", "KR", 60_000, core=False) == tp.OUT
    assert tp.tab("000000", "KR", 59_999, core=False) == tp.DISCOVERY


def test_us_ignores_price():
    assert tp.tab("NVDA", "US", 1_000_000, leader=True) == tp.LEADER
    assert tp.tab("POWL", "US", 100, leader=True) == tp.LEADER
    assert tp.tab("KRMN", "US", 4.5) == tp.DISCOVERY
    assert tp.tab("ASML", "EUR", 900, leader=True) == tp.LEADER     # 유로 표기 시장


def test_is_kr_recognizes_market_and_ticker_forms():
    assert tp.is_kr(market="KR")
    assert tp.is_kr(market="KR:KOSDAQ")
    assert tp.is_kr(ticker="403870.KQ")
    assert tp.is_kr(ticker="267260")
    assert not tp.is_kr(market="US", ticker="PL")
    assert not tp.is_kr(market="US", ticker="NVDA")


def test_missing_price_falls_into_discovery():
    # 가격을 모르면 5만 원대 이하인지 확인할 수 없다 — 1군이라도 발굴 풀에 남긴다.
    assert tp.tab("123456", "KR", None, core=True) == tp.DISCOVERY


def test_core_seed_tier_delegates_to_tab_policy():
    assert cs.tier("267260", "kr", 19e12, price=529_000, group="core70") == tp.LEADER
    assert cs.tier("267260", "kr", 19e12, price=529_000, group="wait") == tp.OUT
    assert cs.tier("058470", "kr", 4.1e12, price=54_300, group="core70") == tp.DISCOVERY
    # 미국은 가격과 무관하게 기존 층 그대로다.
    assert cs.tier("PLTR", "us", 4.5e11) == tp.LEADER
    assert cs.tier("POWL", "us", 6.1e9) == tp.LEADER
    assert cs.tier("KRMN", "us", 4.5e9) == tp.DISCOVERY


def test_rule_text_names_both_sides():
    text = tp.kr_price_rule_text()
    assert "60,000원" in text and "대장주" in text
