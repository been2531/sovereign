# -*- coding: utf-8 -*-
"""현재 verdicts.json에 소버린 4대·병목 섹터 기준을 다시 적용한다(네트워크 없음).

왜 필요한가
- 판정 규칙(`sovereign_scorer.hard_cuts` → `off_sovereign`)은 다음 자동 실행부터 적용된다.
- 이미 저장된 스냅샷(발굴 풀 카드)에는 지난 실행 때 붙은 판정이 그대로 남아 있어,
  CRCL·일반 제약·금융·전통 제조처럼 4대 기준 밖 종목이 1군·소액으로 보인다.
- 이 도구는 저장된 판정의 수치·근거를 건드리지 않고, 태그만 확인해 판정 등급만 내린다
  (verdict·verdict_code·rank·tranches·action·hard_cuts). 가격·매출·점수는 그대로다.

사용
    python -m automation.sovereign.apply_sovereign_gate \
        --verdicts sovereign-os-tenbagger/auto/verdicts.json [--write]
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from . import sovereign_sectors

DEFAULT_VERDICTS = Path(__file__).resolve().parents[2] / "sovereign-os-tenbagger" / "auto" / "verdicts.json"

DEMOTE_VERDICT = "제외"
DEMOTE_CODE = "cut"


def _counts(verdicts: dict) -> dict:
    out = {"풀매수 가능": 0, "소액 선점 30%": 0, "관찰": 0, "제외": 0}
    for v in verdicts.values():
        out[v.get("verdict")] = out.get(v.get("verdict"), 0) + 1
    return out


def _summary(verdicts: dict, as_of: str) -> dict:
    return {
        "as_of": as_of,
        "total": len(verdicts),
        "counts": _counts(verdicts),
        "core": sorted(t for t, v in verdicts.items() if v.get("verdict") == "풀매수 가능"),
        "small": sorted(t for t, v in verdicts.items() if v.get("verdict") == "소액 선점 30%"),
        "review_needed": sorted({r["code"] for v in verdicts.values()
                                 for r in v.get("needs_review") or []}),
    }


def apply(payload: dict) -> tuple[dict, list[dict]]:
    """payload를 제자리에서 고치고 (payload, 변경 목록)을 돌려준다."""
    verdicts = payload.get("verdicts") or {}
    changed: list[dict] = []
    for t, v in verdicts.items():
        tags = sovereign_sectors.tags_for(t, v.get("sector_tags"))
        cats, why = sovereign_sectors.classify(t, tags, v.get("name") or "")
        before_tag = list(v.get("sector_tags") or [])
        v["sector_tags"] = list(tags)
        v["sovereign"] = cats
        cuts = [c for c in (v.get("hard_cuts") or []) if c.get("code") != "off_sovereign"]
        if why:
            cuts.append({"code": "off_sovereign", "label": "소버린 4대 기준 밖",
                         "why": why, "value": None})
        v["hard_cuts"] = cuts
        if why and v.get("verdict") != DEMOTE_VERDICT:
            changed.append({"ticker": t, "name": v.get("name"), "from": v.get("verdict"),
                            "why": why, "tags_before": before_tag, "tags": list(tags)})
            v.update({"verdict": DEMOTE_VERDICT, "verdict_code": DEMOTE_CODE, "rank": 0,
                      "tranches": [], "action": "관찰·대기"})
        elif why and list(tags) != before_tag:
            changed.append({"ticker": t, "name": v.get("name"), "from": v.get("verdict"),
                            "why": why, "tags_before": before_tag, "tags": list(tags)})
    payload["summary"] = _summary(verdicts, payload.get("as_of") or "")
    # `by_market.*.run_summary`는 그 실행의 기록이라 고치지 않는다(요약만 현행화).
    return payload, changed


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="저장된 판정에 소버린 4대 섹터 기준 적용")
    ap.add_argument("--verdicts", default=str(DEFAULT_VERDICTS))
    ap.add_argument("--write", action="store_true", help="파일을 고친다(없으면 미리보기)")
    a = ap.parse_args(argv)

    p = Path(a.verdicts)
    payload = json.loads(p.read_text(encoding="utf-8"))
    payload, changed = apply(payload)
    print("changed %d" % len(changed))
    for c in changed:
        print("  %-7s %-34s %s → 제외 · %s" % (c["ticker"], (c["name"] or "")[:34], c["from"], c["why"]))
    print("counts", json.dumps(payload["summary"]["counts"], ensure_ascii=False))
    if a.write:
        p.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
        print("written", p)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
