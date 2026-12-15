# -*- coding: utf-8 -*-
"""저장된 판정(verdicts.json)에 철학 게이트(#137, 2026-12-13)를 다시 적용한다(네트워크 없음).

왜 필요한가
- `sovereign_scorer.philosophy_gate`는 **판정하는 순간**(`caps`)에 걸리는 규칙이다.
  규칙을 바꿔도 이미 저장된 스냅샷(미니앱 카드)에는 지난 실행 때 정해진 등급이 남는다.
- 원자료(facts)는 저장하지 않으므로 전 종목 재판정은 네트워크가 필요하다.
  이 도구는 저장된 `philosophy`(9축 점수·확인 축)만 읽어 **등급만** 다시 계산한다:
  점수·근거·가격·매출은 건드리지 않는다. 판정일(as_of)도 그대로 둔다.

무엇을 바꾸는가 (등급이 상한을 넘은 종목만)
- 약함(9축 < 50점)        → 관찰 상한: 풀매수·소액 → 관찰
- 확인 부족(확인 축 < 3)  → 소액 상한: 풀매수 → 소액
- 바꾼 종목의 `caps`에 사유 한 줄(`philosophy_weak_gate`/`philosophy_thin_gate`)을 더한다.
  이미 상한 이하인 종목은 그대로 둔다(등급이 안 바뀌므로 손대지 않는다).
- `verdict`·`verdict_code`·`rank`·`tranches`·`action`을 `score_company`와 같은 규칙으로 다시 채운다.
- `summary`(counts·core·small)와 `rules_version`을 현행화하고 `gate_applied`에 적용 기록을 남긴다.
- `by_market.*.run_summary`는 그 실행의 기록이라 고치지 않는다(apply_sovereign_gate와 같다).

남겨 둔 것 (지어내지 않기)
- `score`(종합 점수)는 재계산하지 않는다. 실제 실행이면 캡 1건당 −5점이지만, 그 계산에는
  원자료(stage·growth·gm·ocf·고객 비중·부채)가 필요하고 스냅샷에 없다.
  다음 자동 실행이 원자료로 다시 판정하며 채운다.

사용
    python -m automation.sovereign.apply_philosophy_gate \\
        --verdicts sovereign-os-tenbagger/auto/verdicts.json [--write]
"""
from __future__ import annotations

import argparse
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from . import sovereign_scorer as S

DEFAULT_VERDICTS = (Path(__file__).resolve().parents[2]
                    / "sovereign-os-tenbagger" / "auto" / "verdicts.json")

# 자금 등급 높은 순. 게이트가 막은 등급을 빼고 가장 높은 것을 고른다(fallback).
ORDER = ("풀매수 가능", "소액 선점 30%", "관찰")


def _tranches(verdict: str) -> list[dict]:
    """score_company와 같은 자금 집행 계획(소액만 30% 1회)."""
    if verdict == "소액 선점 30%":
        return [{"pct": 30, "status": "buy", "basis": "3단계 끝~4단계 초입 소액 선점"}]
    return []


def _apply_one(v: dict) -> dict | None:
    """한 종목. 바꿨으면 변경 기록을, 아니면 None을 돌려준다(제자리 수정)."""
    cur = v.get("verdict")
    if cur not in ORDER:  # 제외(하드 컷)는 게이트가 건드리지 않는다
        return None
    gate = S.philosophy_gate(v.get("philosophy") or {})
    if not gate:
        return None
    allowed = [x for x in ORDER if x not in gate["blocked"]]
    target = allowed[0]
    if S.RANK[cur] <= S.RANK[target]:
        return None  # 이미 상한 이하 — 등급이 안 바뀌므로 손대지 않는다
    caps = v.setdefault("caps", [])
    if not any(c.get("code") == gate["code"] for c in caps):
        caps.append({"code": gate["code"], "label": S.CAP_LABEL[gate["code"]], "why": gate["why"]})
    v["verdict"] = target
    v["verdict_code"] = S.CODE[target]
    v["rank"] = S.RANK[target]
    v["tranches"] = _tranches(target)
    v["action"] = "매수 계획" if v["tranches"] else "관찰·대기"
    if v.get("add_on_hold"):  # −50% 규칙이 걸린 종목은 그 문구를 유지한다
        v["action"] = "추가 매수 보류(논지 재확인)"
    return {"ticker": v.get("ticker"), "name": v.get("name"), "from": cur,
            "to": target, "gate": gate["code"], "why": gate["why"]}


def apply(payload: dict, applied_at: str | None = None) -> tuple[dict, list[dict]]:
    """payload를 제자리에서 고치고 (payload, 변경 목록)을 돌려준다."""
    verdicts = payload.get("verdicts") or {}
    changed: list[dict] = []
    for _ticker, v in sorted(verdicts.items()):
        rec = _apply_one(v)
        if rec:
            changed.append(rec)
    summary = payload.get("summary") or {}
    payload["summary"] = S.summarize(verdicts, summary.get("as_of"))
    payload["rules_version"] = S.RULES_VERSION
    payload["gate_applied"] = {
        "gate": "philosophy_gate",
        "rules_version": S.RULES_VERSION,
        "applied_at": applied_at or datetime.now(ZoneInfo("Asia/Seoul")).isoformat(timespec="seconds"),
        "demoted": len(changed),
        "score_note": "저장된 score는 원자료(facts)가 없어 재계산하지 않았다 — 다음 자동 실행이 채운다.",
    }
    return payload, changed


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="저장된 판정에 철학 게이트(#137) 적용")
    ap.add_argument("--verdicts", default=str(DEFAULT_VERDICTS))
    ap.add_argument("--write", action="store_true", help="파일을 고친다(없으면 미리보기)")
    a = ap.parse_args(argv)

    p = Path(a.verdicts)
    payload = json.loads(p.read_text(encoding="utf-8"))
    payload, changed = apply(payload)
    print("changed %d" % len(changed))
    for c in changed:
        print("  %-8s %-30s %s → %s · %s" % (c["ticker"], (c["name"] or "")[:30],
                                             c["from"], c["to"], c["why"]))
    print("counts", json.dumps(payload["summary"]["counts"], ensure_ascii=False))
    if a.write:
        p.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
        print("written", p)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
