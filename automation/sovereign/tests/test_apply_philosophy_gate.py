# -*- coding: utf-8 -*-
"""철학 게이트 재적용 시험 (네트워크 없음) — #137 등급 상한이 저장 판정에 반영되는가."""
from automation.sovereign import apply_philosophy_gate as G
from automation.sovereign import sovereign_scorer as S


def V(ticker, verdict="풀매수 가능", phil=None, stage=4):
    return {"ticker": ticker, "name": ticker, "market": "US", "stage": stage,
            "verdict": verdict, "verdict_code": S.CODE[verdict], "rank": S.RANK[verdict],
            "tranches": [] if verdict != "풀매수 가능" else [{"pct": 35, "status": "buy", "basis": "x"}],
            "action": "매수 계획" if verdict == "풀매수 가능" else "관찰·대기",
            "score": 70, "caps": [], "hard_cuts": [], "needs_review": [],
            "philosophy": phil if phil is not None else
            {"status": "computed", "score": 80.0, "confirmed_count": 5}}


def payload(verdicts):
    return {"as_of": "2026-12-12", "rules_version": "old",
            "summary": {"as_of": "2026-12-12", "total": len(verdicts),
                        "counts": {}, "core": [], "small": [], "review_needed": []},
            "by_market": {"us": {"run_summary": {"counts": {"풀매수 가능": 9}}}},
            "verdicts": verdicts}


WEAK = {"status": "computed", "score": 30.0, "confirmed_count": 3}   # 9축 < 50 → 관찰 상한
THIN = {"status": "computed", "score": 80.0, "confirmed_count": 2}   # 확인 2축 → 소액 상한
NONE = {"status": "not_computed", "score": None, "confirmed_count": 0}


def test_weak_gate_demotes_full_buy_to_watch():
    p = payload({"A": V("A", "풀매수 가능", WEAK)})
    out, changed = G.apply(p, applied_at="2026-12-13T00:00:00+09:00")
    v = out["verdicts"]["A"]
    assert v["verdict"] == "관찰" and v["verdict_code"] == "wait" and v["rank"] == 1
    assert v["tranches"] == [] and v["action"] == "관찰·대기"
    assert [c["code"] for c in v["caps"]] == ["philosophy_weak_gate"]
    assert v["caps"][0]["why"].startswith("9축 30.0점")
    assert len(changed) == 1 and changed[0]["from"] == "풀매수 가능"


def test_thin_gate_caps_full_buy_at_small():
    p = payload({"B": V("B", "풀매수 가능", THIN)})
    out, changed = G.apply(p)
    v = out["verdicts"]["B"]
    assert v["verdict"] == "소액 선점 30%" and v["verdict_code"] == "small30"
    assert v["tranches"] == [{"pct": 30, "status": "buy", "basis": "3단계 끝~4단계 초입 소액 선점"}]
    assert v["action"] == "매수 계획"
    assert [c["code"] for c in v["caps"]] == ["philosophy_thin_gate"]


def test_not_computed_counts_as_thin_gate():
    p = payload({"C": V("C", "풀매수 가능", NONE)})
    out, _ = G.apply(p)
    assert out["verdicts"]["C"]["verdict"] == "소액 선점 30%"


def test_stock_already_below_the_cap_is_untouched():
    p = payload({"D": V("D", "관찰", WEAK)})
    out, changed = G.apply(p)
    v = out["verdicts"]["D"]
    assert changed == []
    assert v["verdict"] == "관찰" and v["caps"] == []   # 등급이 안 바뀌면 기록도 남기지 않는다


def test_strong_philosophy_and_cut_are_untouched():
    p = payload({"E": V("E", "풀매수 가능"),
                 "F": V("F", "제외", WEAK)})
    p["verdicts"]["F"]["verdict_code"] = "cut"
    out, changed = G.apply(p)
    assert out["verdicts"]["E"]["verdict"] == "풀매수 가능"
    assert out["verdicts"]["F"]["verdict"] == "제외"
    assert changed == []


def test_hold_stock_keeps_its_action_wording():
    p = payload({"G": V("G", "풀매수 가능", WEAK)})
    p["verdicts"]["G"]["add_on_hold"] = True
    out, _ = G.apply(p)
    assert out["verdicts"]["G"]["action"] == "추가 매수 보류(논지 재확인)"


def test_summary_rules_version_and_run_record():
    p = payload({"A": V("A", "풀매수 가능", WEAK),
                 "B": V("B", "풀매수 가능", THIN),
                 "C": V("C", "풀매수 가능")})
    out, changed = G.apply(p, applied_at="2026-12-13T00:00:00+09:00")
    assert out["summary"]["counts"] == {"풀매수 가능": 1, "소액 선점 30%": 1, "관찰": 1, "제외": 0}
    assert out["summary"]["core"] == ["C"] and out["summary"]["small"] == ["B"]
    assert out["summary"]["as_of"] == "2026-12-12"          # 판정일은 데이터 날짜 그대로
    assert out["rules_version"] == S.RULES_VERSION and "philosophy_gate" in S.RULES_VERSION
    assert out["gate_applied"]["demoted"] == len(changed) == 2
    assert out["gate_applied"]["applied_at"] == "2026-12-13T00:00:00+09:00"
    # 그 실행의 기록(run_summary)은 고치지 않는다
    assert out["by_market"]["us"]["run_summary"]["counts"] == {"풀매수 가능": 9}


def test_score_is_not_invented():
    p = payload({"A": V("A", "풀매수 가능", WEAK)})
    out, _ = G.apply(p)
    assert out["verdicts"]["A"]["score"] == 70   # 원자료가 없으니 점수는 그대로 둔다
    assert "score" in out["gate_applied"]["score_note"]
