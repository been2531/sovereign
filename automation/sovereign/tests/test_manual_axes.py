"""수기 5축 이관 시험 (네트워크 없음).

`manual_axes.json`은 `extract_manual_axes.py`가 `src/lens_data.js`·`src/app.js`·
`src/scores_snapshot.json`에서 뽑은 스냅샷이다. 이 시험은 스냅샷 값과
파이프라인 연결(로더·scorer·적용)을 고정한다. 스냅샷을 다시 뽑으면 값이
바뀔 수 있으니, 스냅샷 값 자체는 "그날 기준"으로 보고 바뀐 값은 이 시험과
함께 고친다.
"""
import copy

import pytest

from automation.sovereign import extract_manual_axes as ex
from automation.sovereign import manual_axes as ma
from automation.sovereign import sovereign_scorer as s


# ────────────────────────────────────────────── 스냅샷

def test_snapshot_loads_and_validates():
    table = ma.load_manual_axes()
    # 범위는 현행 80종 + ONDS다. 수기 판정 전체가 필요하면 추출기에 --all을 쓴다.
    assert set(table["tickers"]) == {"035420", "AEHR", "APLD", "AUR", "CRCL",
                                     "FLY", "IONQ", "ONDS", "PDYN", "RXRX", "SITM"}
    assert "hd" in table["meta"]["skipped_unmapped_ids"]  # 티커 매핑이 없어 일부러 뺌
    for axes in table["tickers"].values():
        for key, axis in axes.items():
            assert key in ma.AXES
            assert axis["status"] in ma.STATUSES
            assert axis["status"] != "미확인"  # 스냅샷에는 '미확인' 상태가 없다


def test_snapshot_covers_current_80_overlap():
    table = ma.load_manual_axes()["tickers"]
    # 현행 80종 중 수기 판정이 있는 10종(2026-12-10 verdicts.json 기준)
    assert table["PDYN"]["para"]["status"] == "확인"
    assert table["PDYN"]["secret"]["status"] == "불리"
    assert table["PDYN"]["ai"]["status"] == "확인"
    assert table["PDYN"]["network"]["status"] == "부분확인"
    assert table["IONQ"]["para"]["status"] == "부분확인"  # 조립·M&A 내러티브 상한
    assert table["IONQ"]["secret"]["status"] == "not_computed"  # screen hold
    assert table["IONQ"]["ai"]["status"] == "확인"
    assert table["FLY"]["network"]["status"] == "not_computed"  # N8 0, 그래프 밖
    assert table["FLY"]["para"]["status"] == "확인"
    assert table["035420"]["lead"]["status"] == "0점"  # 리더 0점(판뒤집기 창업자 아님) — 불리(확인된 약함) 아님
    assert table["035420"]["para"]["status"] == "확인"
    assert table["SITM"]["network"]["status"] == "부분확인"
    assert table["SITM"]["secret"]["status"] == "not_computed"  # screen hold
    assert table["AEHR"]["secret"]["status"] == "부분확인"
    assert "secret" not in table["APLD"]  # SECRET 판정 자체가 없음
    assert "lead" not in table["AEHR"]  # FOUNDER 판정 자체가 없음


def test_load_missing_file_is_empty_snapshot(tmp_path):
    assert ma.load_manual_axes(tmp_path / "nope.json") == {"meta": {}, "tickers": {}}


def test_validate_rejects_bad_status():
    with pytest.raises(ValueError):
        ma.validate({"tickers": {"X": {"para": {"status": "미확인", "why": ""}}}})


def test_apply_attaches_only_matching_ticker():
    table = {"tickers": {"ONDS": {"ai": {"status": "확인", "why": "w", "src": None}}}}
    f = {"ticker": "ONDS"}
    assert ma.apply_manual_axes(f, table)["manual_axes"]["ai"]["status"] == "확인"
    g = {"ticker": "POWL"}
    assert "manual_axes" not in ma.apply_manual_axes(g, table)


# ────────────────────────────────────────────── scorer 연결

def test_philosophy_onds_with_manual_axes(facts):
    f = copy.deepcopy(facts("onds"))
    table = ma.load_manual_axes()
    ma.apply_manual_axes(f, table)
    v = s.score_company(f)
    p = v["philosophy"]
    assert p["status"] == "computed"
    assert p["confirmed_count"] == 8  # 기존 3(dur·sos·gov) + 수기 5
    assert p["axis_scores"]["para"]["status"] == "부분확인"
    assert p["axis_scores"]["secret"]["status"] == "부분확인"
    assert p["axis_scores"]["lead"]["status"] == "0점"  # 리더 0점, 값 0.0 — 불리(확인된 약함) 아님
    assert p["axis_scores"]["lead"]["status"] != "불리"
    assert p["axis_scores"]["lead"]["value"] == 0.0
    assert "리더 0점" in p["axis_scores"]["lead"]["why"]
    assert p["axis_scores"]["ai"]["status"] == "확인"
    assert p["axis_scores"]["network"]["status"] == "부분확인"
    # 가중합: dur 15 + sos 7.5 + gov 5 + para 2.5 + secret 7.5 + lead 0
    #         + ai 5 + network 2.5 = 45 → 점수 45/80×100 = 56.2, 구간 45~65
    assert p["score"] == 56.2
    assert (p["interval_lower"], p["interval_upper"]) == (45.0, 65.0)
    assert p["coverage"] == 0.8


def test_philosophy_onds_without_manual_axes_is_unchanged(facts):
    v = s.score_company(facts("onds"))
    p = v["philosophy"]
    assert p["confirmed_count"] == 3
    assert p["score"] == 78.6
    assert (p["interval_lower"], p["interval_upper"]) == (27.5, 92.5)
    for k in ("network", "secret", "para", "lead", "ai"):
        assert p["axis_scores"][k]["status"] == "not_computed"


def test_manual_axes_do_not_change_verdict_or_score(facts):
    plain = s.score_company(facts("onds"))
    f = copy.deepcopy(facts("onds"))
    ma.apply_manual_axes(f, ma.load_manual_axes())
    manual = s.score_company(f)
    assert (manual["stage"], manual["verdict"], manual["score"]) == (
        plain["stage"], plain["verdict"], plain["score"])


def test_malformed_manual_row_falls_back_to_not_computed():
    f = {"ticker": "T", "market": "US",
         "revenue_q": [{"period": "2026-09-30", "val": 100.0}],
         "manual_axes": {"para": {"status": "미확인", "why": "잘못된 상태"}}}
    p = s.philosophy_of(f, {"score": 50, "confidence": 0.5, "components": []})
    assert p["axis_scores"]["para"]["status"] == "not_computed"


# ────────────────────────────────────────────── 추출 규칙

def test_para_assembly_narrative_caps_at_partial():
    blob = {"a": "x", "b": "y", "c": "M&A 주식 감점 제외", "k": "early", "src": None}
    assert ex.para_status("ionq", blob, {}, set())["status"] == "부분확인"
    clean = {"a": "x", "b": "y", "c": "z", "k": "early", "src": None}
    assert ex.para_status("aehr", clean, {}, set())["status"] == "확인"


def test_para_primary_source_gate_for_slot_members():
    base = {"a": "x", "b": "y", "c": "z", "k": "early",
            "src": "https://example.com/blog"}
    assert ex.para_status("ionq", base, {}, {"ionq"})["status"] == "부분확인"
    sec = dict(base, src="https://www.sec.gov/Archives/edgar/data/1/a.htm")
    assert ex.para_status("ionq", sec, {}, {"ionq"})["status"] == "확인"


def test_secret_hold_is_excluded_not_adverse():
    hold = {"claim": "미확인", "critique": "미확인", "screen": "hold",
            "why": "분석 보류", "src": None}
    assert ex.secret_status(hold)["status"] == "not_computed"
    inn = {"claim": "부분확인", "critique": "미확인", "screen": "in",
           "why": "w", "src": None}
    assert ex.secret_status(inn)["status"] == "부분확인"


def test_lead_zero_for_non_flip_founder():
    fo = {"st": "부분확인", "why": "창업자 CEO", "src": None}
    got = ex.lead_status("pdyn", fo, {"pdyn": "ATM 증자 · 2년간 주식 수 +86%"},
                         {}, set())
    assert got["status"] == "0점"  # 0점. FOUNDER 판정이 있어도 점수는 0이다
    assert got["status"] != "불리"  # 확인된 약함이 아니라 리더 0점이다
    assert "리더 0점" in got["why"]


def test_lead_zero_point_status_value_is_zero_and_counted():
    """'0점'은 값 0.0으로 분모에 들어간다(불리와 수학은 같고 라벨만 다르다)."""
    assert "0점" in ma.STATUSES
    assert s.AX_STATUS_VALUE["0점"] == 0.0
    assert s.AX_STATUS_VALUE["불리"] == 0.0  # secret·mono의 확인된 약함은 그대로 불리
    f = {"ticker": "T", "market": "US",
         "revenue_q": [{"period": "2026-09-30", "val": 100.0}],
         "manual_axes": {"lead": {"status": "0점", "why": "리더 0점"}}}
    p = s.philosophy_of(f, {"score": 50, "confidence": 0.5, "components": []})
    assert p["axis_scores"]["lead"]["status"] == "0점"
    assert p["axis_scores"]["lead"]["value"] == 0.0
    # 0점 축도 확인된 축으로 분모에 들어간다: 확인 2축(lead 0점 + sos 부분확인)
    # 가중합 15×0.5 + 15×0.0 = 7.5 → 점수 7.5/30×100 = 25.0, 범위 7.5~77.5
    assert p["confirmed_count"] == 2
    assert p["score"] == 25.0
    assert (p["interval_lower"], p["interval_upper"]) == (7.5, 77.5)
    assert p["coverage"] == 0.3


def test_lead_confirmed_only_for_flip_founder():
    fo = {"st": "확인", "why": "창업·CEO", "src": "https://www.sec.gov/a.htm"}
    got = ex.lead_status("spacex", fo, {}, {}, {"spacex"})
    assert got["status"] == "확인"
    diluted = ex.lead_status("spacex", fo, {"spacex": "ATM 증자"}, {}, {"spacex"})
    assert diluted["status"] == "부분확인"  # 희석 감점 한 단계 강등


def test_network_thresholds():
    assert ex.network_status("x", None, "2026-12-10") is None
    assert ex.network_status("x", 0, "2026-12-10")["status"] == "not_computed"
    assert ex.network_status("x", 34, "2026-12-10")["status"] == "부분확인"
    assert ex.network_status("x", 75, "2026-12-10")["status"] == "확인"
