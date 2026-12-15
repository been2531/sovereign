# -*- coding: utf-8 -*-
"""소버린 핵심 시드 — 시총 상한·성장률 순위와 무관하게 항상 판정되는 검증 핵심군."""
from automation.sovereign import core_seed as cs
from automation.sovereign import sovereign_scorer as s


def test_seeds_listed_without_duplicates():
    us = cs.seeds("us")
    assert "PLTR" in us and "POWL" in us and "NVDA" in us and "ASML" in us
    assert len(us) == len(set(us))
    kr = cs.seeds("kr")
    assert "403870" in kr and "267260" in kr          # HPSP · HD현대일렉트릭
    assert cs.seeds("KR") == kr                        # 대소문자 무관
    assert cs.is_seed("pltr", "us") and not cs.is_seed("WS", "us")


def test_leader_tier_is_named_leaders_or_big_cap():
    # 사용자가 이름으로 지정한 대장주는 시총과 무관하게 대장주 층이다.
    assert cs.tier("POWL", "us", 6.1e9) == "leader"     # $61억 — 시총 하한 미만
    assert cs.tier("PLTR", "us", 4.5e11) == "leader"
    # 시총 하한($100억)을 넘는 시드도 대장주 층이다.
    assert cs.tier("NVDA", "us", 3.2e12) == "leader"
    # 검증 시드지만 아직 작은 회사는 발굴 풀 층이다.
    assert cs.tier("KRMN", "us", 4.5e9) == "discovery"
    # 시드가 아니면 시총이 커도 대장주 층이 아니다(자동 발굴 몫).
    assert cs.tier("FRNM", "us", 0.9e9) == "discovery"
    # 한국은 시총만으로 대장주 층에 올리지 않는다 — '1군 + 현재가 6만 원 이상'이 기준이다.
    assert cs.tier("267260", "kr", 19e12) == "discovery"            # 가격을 모르면 발굴 풀
    assert cs.tier("267260", "kr", 19e12, price=529_000) == "out"   # 1군 근거 없음
    assert cs.tier("267260", "kr", 19e12, price=529_000, group="core70") == "leader"


def test_seed_tags_are_sovereign_sectors():
    assert set(cs.seed_tags("VRT")) == {"grid_power", "ai_infra"}
    assert "semiconductor" in cs.seed_tags("ASML")
    assert cs.seed_tags("WS") == ()
    for t, tags in cs.SEED_SECTOR_TAGS.items():
        assert set(tags) <= set(s.SOVEREIGN_SECTORS), t
        assert cs.is_seed(t, "us") or cs.is_seed(t, "kr"), t
