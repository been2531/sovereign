"""전시장 자동 발굴기 단위 시험 (네트워크 없음).

가장 중요한 회귀: "Aerospace Corporation"을 SPAC으로 오인하지 않는다.
예전 `/ACQ|SPAC|SPACE/` 같은 패턴이 Aerospace의 'space'를 잡아 후보를 통째로 버렸다.
"""
from automation.sovereign import universe_screener as sc


def test_aerospace_is_not_spac():
    assert sc.is_spac("Aerospace Corporation") is False
    assert sc.classify_instrument("Aerospace Corporation", "AQSP")["kind"] == "operating"
    assert sc.is_spac("AeroVironment, Inc.") is False
    assert sc.is_spac("Space Exploration Technologies Corp.") is False


def test_spac_and_blank_check_are_flagged():
    assert sc.is_spac("Helix Acquisition Corp. II")
    assert sc.is_spac("Churchill Capital Corp IX")
    assert sc.is_spac("Pono Capital Three, Inc. (Special Purpose Acquisition)")
    assert sc.is_spac("Live Oak Blank Check Company")
    assert sc.classify_instrument("Helix Acquisition Corp. II")["kind"] == "spac"


def test_fund_bank_and_derivative_excluded():
    assert sc.classify_instrument("iShares Semiconductor ETF")["kind"] == "fund"
    assert sc.classify_instrument("Nuveen NASDAQ 100 Income Fund")["kind"] == "fund"
    assert sc.classify_instrument("First Bancorp")["kind"] == "financial"
    assert sc.classify_instrument("ACME Reinsurance Holdings")["kind"] == "financial"
    assert sc.classify_instrument("Ondas Holdings Inc. Warrant")["kind"] == "derivative"
    assert sc.classify_instrument("Acme Corp", "ACME.WS")["kind"] == "derivative"


def test_sector_tags_and_moat_role():
    powl = sc.tag_company("Powell Industries, Inc.", industry="Electrical power distribution equipment")
    assert "grid_power" in powl["sector_tags"]
    assert powl["moat_role"] in {"bottleneck", "finished"}

    anet = sc.tag_company("Arista Networks, Inc.", industry="Computer networking operating system and software")
    assert "ai_infra" in anet["sector_tags"]
    assert anet["moat_role"] == "platform"

    hpsp = sc.tag_company("HPSP Co., Ltd.")
    assert "semiconductor" in sc.tag_company("HPSP 반도체")["sector_tags"]
    assert hpsp["moat_role"] in {"bottleneck", "finished"}

    sure = sc.tag_company("SureCo Robotics Actuators")
    assert "robotics" in sure["sector_tags"]
    assert sure["moat_role"] == "bottleneck"


ROWS = [
    {"ticker": "ONDS", "name": "Ondas Holdings Inc. Common Stock", "market_cap": 2.3e9, "price": 4.0},
    {"ticker": "ACQ", "name": "Helix Acquisition Corp. II Class A", "market_cap": 3e8, "price": 10.2},
    {"ticker": "SPY", "name": "SPDR S&P 500 ETF Trust", "market_cap": 6e11, "price": 600.0},
    {"ticker": "FBK", "name": "First Bancorp", "market_cap": 9e8, "price": 22.0},
    {"ticker": "TINY", "name": "Tiny Co", "market_cap": 5e7, "price": 2.0},
    {"ticker": "BIG", "name": "Big Co", "market_cap": 9e10, "price": 200.0},
    {"ticker": "PENNY", "name": "Penny Co", "market_cap": 4e8, "price": 0.4},
    {"ticker": "AERO", "name": "Aerospace Corporation", "market_cap": 1.2e9, "price": 55.0},
]


def test_screen_rows_filters_each_bucket():
    # 이 시험은 버킷별 필터만 본다 — 소버린 섹터 필터는 따로 시험한다.
    kept, stats = sc.screen_rows(ROWS, "us", {"detail_limit": 10, "sovereign_only": False})
    tickers = [r["ticker"] for r in kept]
    assert "ACQ" not in tickers          # SPAC
    assert "SPY" not in tickers          # ETF
    assert "FBK" not in tickers          # 금융
    assert "TINY" not in tickers         # 시총 하한
    assert "BIG" in tickers              # 시총 상한 없음(2026-12-11) — 대형주도 남는다
    assert "PENNY" not in tickers        # 가격 하한
    assert "AERO" in tickers             # Aerospace 회귀
    assert "ONDS" in tickers
    assert stats["spac"] == 1 and stats["fund"] == 1 and stats["financial"] == 1


def test_upper_cap_can_still_be_set():
    """상한은 기본으로 없지만, 설정하면 그때만 걸린다(이전 동작 호환)."""
    kept, _ = sc.screen_rows(ROWS, "us", {"detail_limit": 10, "max_market_cap": 25e9})
    assert "BIG" not in [r["ticker"] for r in kept]


def test_growth_filter_and_sort():
    rows = ROWS + [
        {"ticker": "FAST", "name": "Fast Robotics Platform Inc.", "market_cap": 1e9, "price": 20.0},
    ]
    growth = {"ONDS": 0.40, "FAST": 0.90, "AERO": 0.05}
    # 대형주 몫 0이면 성장률 순수 정렬이다.
    kept, stats = sc.screen_rows(rows, "us", {"detail_limit": 5, "detail_big_quota": 0,
                                               "sovereign_only": False}, growth)
    tickers = [r["ticker"] for r in kept]
    assert tickers[0] == "FAST"
    assert "AERO" not in tickers          # 성장률 미달
    # 시총 상한이 없어져 BIG(9e10)도 성장률 단계까지 온다. 성장률을 모르는 종목은
    # growth_map이 있을 때 걸러지므로, 걸러진 수는 (BIG·성장 미확인) + (AERO 미달) = 2.
    assert stats["growth"] == 2
    # 성장률이 같으면 해자 위치(플랫폼·병목)가 앞선다
    rows2 = [
        {"ticker": "AAA", "name": "Plain Widgets Inc.", "market_cap": 1e9, "price": 10.0},
        {"ticker": "BBB", "name": "Bottleneck Sensor Corp.", "market_cap": 1e9, "price": 10.0},
    ]
    kept2, _ = sc.screen_rows(rows2, "us", {"detail_limit": 5, "detail_big_quota": 0,
                                             "sovereign_only": False},
                              {"AAA": 0.3, "BBB": 0.3})
    assert [r["ticker"] for r in kept2] == ["BBB", "AAA"]


def test_big_cap_quota_keeps_large_caps_in_detail():
    # 시총 상한이 없어도 성장률 상위 N개만 뽑으면 대형주가 다시 밀린다.
    # 상세 후보의 일부를 시총 상위에 배정해 대형주가 상세 판정에 남는지 본다.
    rows = [{"ticker": "S%d" % i, "name": "Small Robotics %d" % i, "market_cap": 1e9, "price": 20.0}
            for i in range(20)]
    rows.append({"ticker": "MEGA", "name": "Mega Semiconductor Corp", "market_cap": 3e12, "price": 900.0})
    growth = {"S%d" % i: 0.9 for i in range(20)}
    growth["MEGA"] = 0.16
    kept, stats = sc.screen_rows(rows, "us", {"detail_limit": 8}, growth)
    tickers = [r["ticker"] for r in kept]
    assert "MEGA" in tickers                  # 대형주 몫으로 남는다
    assert len(tickers) == 8
    assert stats["big_passed"] == 1           # 상한이 있었다면 0이었을 종목


def test_keyword_and_sector_scope_are_optional():
    rows = ROWS + [{"ticker": "ROBO", "name": "Robot Actuator Platform", "market_cap": 1e9, "price": 9.0}]
    kept, _ = sc.screen_rows(rows, "us", {"detail_limit": 10, "keywords": ["robot"]})
    assert [r["ticker"] for r in kept] == ["ROBO"]
    kept2, _ = sc.screen_rows(rows, "us", {"detail_limit": 10, "sectors": ["robotics"]})
    assert [r["ticker"] for r in kept2] == ["ROBO"]


def test_build_candidates_uses_injected_universe(monkeypatch):
    monkeypatch.setattr(sc.sources, "us_universe", lambda: (ROWS, "test"))
    monkeypatch.setattr(sc, "growth_map_for", lambda rows, market: ({"ONDS": 0.35}, "test"))
    out = sc.build_candidates("us", {"detail_limit": 3, "sovereign_only": False})
    assert out["universe_source"] == "test"
    assert out["candidates"][0]["ticker"] == "ONDS"
    assert all(c["instrument"] == "operating" for c in out["candidates"])


def test_korean_business_summary_tags_bottleneck_sector():
    # 한국은 종목명에 섹터 단어가 없어도 네이버 기업 개요로 태그를 잡는다.
    hdel = sc.tag_company("HD현대일렉트릭", industry=(
        "발전, 송전, 배전 등 전력 공급 전 단계의 전기전자기기 및 에너지 솔루션을 제작·공급"))
    assert "grid_power" in hdel["sector_tags"]

    hanmi = sc.tag_company("한미반도체", industry="반도체 후공정 장비(TC본더) 제조")
    assert "semiconductor" in hanmi["sector_tags"]


def test_traditional_industry_gets_no_sovereign_tag():
    # 철강 가공·해상 운송은 병목 섹터 태그가 비어 1군 섹터 문턱에서 걸린다.
    ws = sc.tag_company("Worthington Steel, Inc.", industry="Steel/Iron Ore")
    assert not set(ws["sector_tags"]) & set(sc.SOVEREIGN_SECTORS)

    hmm = sc.tag_company("HMM", industry="해상 운송 및 물류 서비스")
    assert not set(hmm["sector_tags"]) & set(sc.SOVEREIGN_SECTORS)


def test_sovereign_sector_list_is_shared_with_scorer():
    from automation.sovereign import sovereign_scorer as s, sovereign_sectors as ss
    assert set(sc.SOVEREIGN_SECTORS) == set(s.SOVEREIGN_SECTORS) == set(ss.SOVEREIGN_TAGS)
    # 4대 갈래: 안보·물리 / 디지털 / 인프라·제조 / 특이점
    assert ss.TAG_TO_CATEGORY["defense"] == "security"
    assert ss.TAG_TO_CATEGORY["cyber"] == "digital"
    assert ss.TAG_TO_CATEGORY["grid_power"] == "infra"
    assert ss.TAG_TO_CATEGORY["platform_bio"] == "singularity"
    for tag in ("drones", "materials", "quantum", "next_energy"):
        assert tag in ss.SOVEREIGN_TAGS


def test_non_sovereign_rows_are_dropped_by_default():
    rows = [
        {"ticker": "CRCL", "name": "Circle Internet Group, Inc.", "market_cap": 2e9, "price": 40.0},
        {"ticker": "SPCX", "name": "Space Systems Robotics Corp", "market_cap": 2e9, "price": 40.0},
        {"ticker": "금융", "name": "삼성증권", "market_cap": 2e12, "price": 40000.0},
    ]
    kept, stats = sc.screen_rows(rows, "us", {"detail_limit": 10})
    tickers = [r["ticker"] for r in kept]
    assert tickers == ["SPCX"]                 # 4대 기준 안(우주·로보틱스)만 남는다
    assert stats["non_sovereign"] == 1         # CRCL — 금융·비소버린
    assert stats["financial"] == 1             # 삼성증권 — 한글 금융 이름 필터
    # 필터를 끄면 예전처럼 다 들어온다(회귀·디버깅용).
    kept2, _ = sc.screen_rows(rows, "us", {"detail_limit": 10, "sovereign_only": False})
    assert "CRCL" in [r["ticker"] for r in kept2]


def test_sovereign_sectors_classify_business():
    from automation.sovereign import sovereign_sectors as ss
    assert ss.classify("CRCL", [])[0] == []                       # 스테이블코인 = 금융
    assert ss.classify("PTGX", [])[0] == []                       # 일반 제약
    assert ss.classify("196170", [])[0] == ["singularity"]        # 알테오젠 플랫폼 바이오
    assert ss.classify("010130", [])[0] == ["infra"]              # 고려아연 핵심 광물
    assert ss.classify("LUNR", [])
    assert ss.classify("IONQ", []) == (["singularity"], None)
    assert ss.classify("XYZ", ["defense"])[0] == ["security"]
    assert ss.classify("XYZ", [])[1]                              # 태그 없음 → 사유


def test_seed_pool_merges_cap_exempt_and_dedupes(monkeypatch):
    """시드가 시총 상한·성장률 컷과 무관하게 상세 후보에 남는지."""
    monkeypatch.setattr(sc.sources, "nasdaq_profile", lambda t: {})
    monkeypatch.setattr(sc.sources, "yahoo_price", lambda t: None)
    rows = ROWS + [
        {"ticker": "PLTR", "name": "Palantir Technologies Inc.", "market_cap": 4.5e11, "price": 180.0},
        {"ticker": "POWL", "name": "Powell Industries, Inc.", "market_cap": 6.1e9, "price": 200.0},
    ]
    # 성장률 지도에 없는 시드도 들어가야 한다(POWL 성장률 미확인).
    picked, _ = sc.screen_rows(rows, "us", {"detail_limit": 10}, {"PLTR": 0.96})
    picked, added, missing = sc.merge_seeds(picked, rows, "us", {"PLTR": 0.96})
    tickers = [r["ticker"] for r in picked]
    assert tickers.count("PLTR") == 1                 # 중복 제거
    assert "POWL" in tickers and "POWL" in added
    powl = [r for r in picked if r["ticker"] == "POWL"][0]
    assert powl["seed"] is True and powl["cap_exempt"] is True
    assert powl["sector_tags"] == ["grid_power"]      # 사람이 확인한 시드 태그
    assert powl["tag_source"] == "seed_manual"
    # 우주 목록에 없는 나머지 시드는 네트워크가 막혀 있으면 missing으로 남는다.
    assert "VRT" in missing


def test_seed_fallback_row_from_profile(monkeypatch):
    """시드가 우주 목록에 없어도 프로필·시세가 있으면 최소 행으로 넣는다."""
    monkeypatch.setattr(sc.sources, "nasdaq_profile",
                        lambda t: {"name": "Vertiv Holdings Co", "market_cap": 71e9} if t == "VRT" else {})
    monkeypatch.setattr(sc.sources, "yahoo_price", lambda t: 250.0 if t == "VRT" else None)
    picked, added, missing = sc.merge_seeds([], [], "us", {})
    vrt = [r for r in picked if r["ticker"] == "VRT"][0]
    assert vrt["price"] == 250.0 and vrt["market_cap"] == 71e9
    assert vrt["sector_tags"] == ["grid_power", "ai_infra"]
    assert "PLTR" in missing


def test_build_candidates_merges_seeds(monkeypatch):
    rows = ROWS + [
        {"ticker": "PLTR", "name": "Palantir Technologies Inc.", "market_cap": 4.5e11, "price": 180.0},
        {"ticker": "POWL", "name": "Powell Industries, Inc.", "market_cap": 6.1e9, "price": 200.0},
    ]
    monkeypatch.setattr(sc.sources, "us_universe", lambda: (rows, "test"))
    monkeypatch.setattr(sc.sources, "nasdaq_profile", lambda t: {})
    monkeypatch.setattr(sc.sources, "yahoo_price", lambda t: None)
    monkeypatch.setattr(sc, "growth_map_for", lambda rows, market: ({"ONDS": 0.35, "PLTR": 0.96}, "test"))
    out = sc.build_candidates("us", {"detail_limit": 5})
    tickers = [c["ticker"] for c in out["candidates"]]
    assert "PLTR" in tickers                            # 대형주 몫으로 상세 후보에 남는다
    assert "POWL" in tickers and "POWL" in out["seed_added"]  # 성장률 미확인 시드도 합류
    assert out["cap_upper"] is None                     # 시총 상한 없음
    assert "VRT" in out["seed_missing"]                # 네트워크 없이 못 넣은 시드는 남긴다
    # 시드 합류를 끌 수 있다(시험·부분 실행).
    off = sc.build_candidates("us", {"detail_limit": 5, "seed_pool": False})
    assert "seed_added" not in off["stats"]
