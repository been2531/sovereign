"""재확인 대상 목록 생성기 시험 (네트워크 없음)."""
import json
from pathlib import Path

from automation.sovereign import recheck_list as rl

ROOT = Path(__file__).resolve().parents[3]


def V(ticker, **kw):
    v = {"ticker": ticker, "name": ticker, "market": "US", "verdict": "관찰",
         "stage": 1, "score": 30, "hard_cuts": [], "caps": [], "evidence": [],
         "evidence_thin": False}
    v.update(kw)
    return v


def test_ps_from_caps_parses_why_string():
    assert rl.ps_from_caps(V("A", caps=[{"code": "valuation_stretched",
                                          "why": "P/S 2895배"}])) == (2895.0, "extreme")
    assert rl.ps_from_caps(V("A", caps=[{"code": "valuation_stretched",
                                          "why": "P/S 68배"}])) == (68.0, "stretched")
    assert rl.ps_from_caps(V("A", caps=[{"code": "valuation_extreme",
                                          "why": "P/S 103배"}])) == (103.0, "extreme")
    assert rl.ps_from_caps(V("A")) == (None, None)


def test_philosophy_prefers_real_field_over_proxy():
    proxy = {"tickers": {"A": {"confirmed": 0, "score": None, "interval": [None, None]}}}
    real = V("A", philosophy={"status": "computed", "confirmed_count": 3,
                              "score": 50.0, "interval_lower": 10.0,
                              "interval_upper": 90.0})
    assert rl.philosophy_of(real, proxy)["source"] == "philosophy"
    assert rl.philosophy_of(real, proxy)["confirmed"] == 3
    assert rl.philosophy_of(V("A"), proxy)["source"] == "proxy"
    assert rl.philosophy_of(V("A"), {})["source"] == "none"


def test_collect_flags_each_reason():
    v = V("A", verdict="제외", stage=4, score=60,
          hard_cuts=[{"code": "going_concern"}],
          caps=[{"code": "valuation_stretched", "why": "P/S 150배"}],
          evidence=[{"what": "매출 성장률", "value": -0.05},
                    {"what": "12개월 순희석", "value": 0.22}])
    proxy = {"tickers": {"A": {"confirmed": 1, "score": 50.0,
                               "interval": [2.5, 97.5]}}}
    rows = rl.collect({"A": v}, proxy)
    assert len(rows) == 1
    r = rows[0]
    assert r["priority"] == 0  # 하드 컷 + P/S 극단이 있다
    assert set(r["reasons"]) == {"hard_cut", "ps_extreme", "thin_philosophy",
                                 "wide_interval", "neg_growth", "dilution_watch"}


def test_collect_skips_clean_verdicts():
    v = V("A", stage=5)
    proxy = {"tickers": {"A": {"confirmed": 4, "score": 31.8,
                               "interval": [17.5, 62.5]}}}
    assert rl.collect({"A": v}, proxy) == []


def test_generated_checklist_matches_current_snapshot(tmp_path):
    """2026-12-12 판정(통합 94종) 기준 고정값.

    판정이 바뀌면 목록(`recheck_YYYY-MM-DD.md`)과 함께 고친다.
    """
    out = tmp_path / "recheck.md"
    assert rl.main(["--verdicts", str(ROOT / "sovereign-os-tenbagger" / "auto"
                                       / "verdicts.json"),
                    "--proxy", str(ROOT / "sovereign-os-tenbagger" / "auto"
                                   / "philosophy_proxy_2026-12-10.json"),
                    "--out", str(out)]) == 0
    text = out.read_text(encoding="utf-8")
    assert "하드 컷: 3종" in text
    assert "P/S 100배↑ 극단: 5종" in text
    assert "9축 확인 1개 이하: 16종" in text
    assert "9축 구간폭 70점 초과: 19종" in text
    assert "재확인 대상 합계: 65종" in text
    assert "AUR" in text and "P/S 965배" in text
    assert "CRCL" not in text and "PTGX" not in text   # 소버린 4대 밖은 재확인 대상이 아니다
    assert "philosophy" in text or "프록시" in text  # 9축 값의 출처를 밝힌다
    assert "투자 권유" in text
