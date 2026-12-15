"""철학 게이트 강제 테스트 (2026-12-13 소유자 승인).

약함(9축 50점 미만) → 관찰 상한(자금 자격 차단).
확인 부족(미계산·확인 3축 미만) → 소액 상한.
"""
from automation.sovereign.sovereign_scorer import philosophy_gate


def _phil(status="computed", score=80.0, confirmed=5):
    return {"status": status, "score": score, "confirmed_count": confirmed,
            "interval_lower": 40.0, "interval_upper": 90.0}


def test_weak_blocks_all_funding():
    gate = philosophy_gate(_phil(score=33.3, confirmed=4))
    assert gate["code"] == "philosophy_weak_gate"
    assert set(gate["blocked"]) == {"풀매수 가능", "소액 선점 30%"}


def test_weak_wins_over_thin():
    gate = philosophy_gate(_phil(score=25.0, confirmed=1))
    assert gate["code"] == "philosophy_weak_gate"


def test_thin_caps_at_small():
    gate = philosophy_gate(_phil(score=62.5, confirmed=2))
    assert gate["code"] == "philosophy_thin_gate"
    assert gate["blocked"] == ("풀매수 가능",)


def test_unknown_caps_at_small_not_blocked():
    gate = philosophy_gate(_phil(status="not_computed", score=None, confirmed=0))
    assert gate["code"] == "philosophy_thin_gate"
    assert gate["blocked"] == ("풀매수 가능",)


def test_boundary_50_and_3_axes_passes():
    assert philosophy_gate(_phil(score=50.0, confirmed=3)) is None


def test_strong_passes():
    assert philosophy_gate(_phil(score=100.0, confirmed=5)) is None
