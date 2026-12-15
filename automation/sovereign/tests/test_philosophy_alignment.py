"""자금 자격과 기업의 힘 판정(9축) 충돌 진단 테스트.

2026-12-13부터 게이트가 verdict를 강제하고, 이 진단은 안전망이다.
"""
from automation.sovereign.sovereign_scorer import philosophy_alignment


def _phil(status="computed", score=80.0, confirmed=5):
    return {"status": status, "score": score, "confirmed_count": confirmed,
            "interval_lower": 40.0, "interval_upper": 90.0}


def test_watch_is_not_applicable():
    assert philosophy_alignment("관찰", _phil())["status"] == "not_applicable"
    assert philosophy_alignment("제외", _phil())["status"] == "not_applicable"


def test_unknown_philosophy_with_open_funding():
    out = philosophy_alignment("소액 선점 30%", _phil(status="not_computed",
                                                      score=None, confirmed=0))
    assert out["status"] == "unknown"
    assert out["review_code"] == "philosophy_unknown"


def test_weak_philosophy_conflicts_with_timing():
    out = philosophy_alignment("소액 선점 30%", _phil(score=33.3, confirmed=4))
    assert out["status"] == "weak"
    assert out["review_code"] == "philosophy_weak"


def test_thin_confirmation():
    out = philosophy_alignment("풀매수 가능", _phil(score=50.0, confirmed=1))
    assert out["status"] == "thin"
    assert out["review_code"] == "philosophy_thin"


def test_aligned():
    out = philosophy_alignment("풀매수 가능", _phil(score=100.0, confirmed=5))
    assert out["status"] == "aligned"
    assert "review_code" not in out
