"""철학 구조(philosophy rescue) 시험 (네트워크 없음).

퍼널이 9축을 보지 않아 잘라낸 종목을 직전 verdicts.json의 philosophy만으로
되살리는지 본다. 회귀 픽스처 기준: ANET 확인 3축·점수 100,
ONDS 확인 3축·78.6, POWL 확인 2축·62.5.
"""
from automation.sovereign import pipeline_runner as runner


def _v(confirmed, score, hard_cuts=None, status="computed"):
    return {"philosophy": {"status": status, "confirmed_count": confirmed,
                           "score": score},
            "hard_cuts": hard_cuts or []}


def test_rescue_picks_anet_and_onds():
    prev = {
        "ANET": _v(3, 100.0),
        "ONDS": _v(3, 78.6),
        "POWL": _v(2, 62.5),
        "LAES": _v(0, None, status="not_computed"),
        # 확인 3축이어도 하드 컷이 있으면 구조하지 않는다.
        "RHLD": _v(3, 25.0, hard_cuts=[{"code": "cash_runway"}]),
    }
    assert runner.philosophy_rescue_tickers(prev) == ["ANET", "ONDS"]


def test_rescue_limit_and_empty():
    prev = {f"T{i}": _v(3, float(i)) for i in range(7)}
    rescued = runner.philosophy_rescue_tickers(prev, limit=5)
    assert len(rescued) == 5
    assert rescued[0] == "T6"  # 동점 확인 축 수에서는 9축 점수 내림차순
    assert runner.philosophy_rescue_tickers(None) == []
    assert runner.philosophy_rescue_tickers({}) == []
    # 직전 파일에 philosophy가 없으면(예: PR #117 이전 데이터) 빈 목록.
    assert runner.philosophy_rescue_tickers({"X": {"hard_cuts": []}}) == []
