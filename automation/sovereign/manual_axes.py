#!/usr/bin/env python3
"""수기 5축 스냅샷 로더 — `manual_axes.json`을 파이프라인 facts에 붙인다.

스냅샷은 `extract_manual_axes.py`가 `src/lens_data.js`·`src/app.js`·
`src/scores_snapshot.json`에서 뽑은 것이다. 숫자를 지어내지 않는다. 스냅샷에
없는 종목·축은 그대로 `not_computed`로 남는다.

쓰는 곳: `pipeline_runner.run()`이 실행마다 스냅샷을 읽어 facts마다
`facts["manual_axes"]`를 붙이고, `sovereign_scorer.philosophy_of()`가
그것을 읽어 5축(network·secret·para·lead·ai)을 채운다. 9축은 표시·참고용이라
stage·verdict·score를 바꾸지 않는다.
"""
from __future__ import annotations

import json
from pathlib import Path

AXES = ("network", "secret", "para", "lead", "ai")
STATUSES = {"확인", "부분확인", "불리", "0점", "not_computed"}  # "0점"은 리더 축 전용(값 0.0, 분모 포함, 불리 아님)

DEFAULT_PATH = Path(__file__).resolve().with_name("manual_axes.json")


def load_manual_axes(path: str | Path = DEFAULT_PATH) -> dict:
    """스냅샷을 읽어 검증한다. 파일이 없으면 빈 스냅샷을 돌려준다(파이프라인은
    수기 데이터 없이도 돈다). 내용이 깨졌으면 조용히 넘기지 않고 터뜨린다."""
    p = Path(path)
    if not p.exists():
        return {"meta": {}, "tickers": {}}
    payload = json.loads(p.read_text(encoding="utf-8"))
    validate(payload, path=str(p))
    return payload


def validate(payload: dict, path: str = "") -> None:
    if not isinstance(payload, dict) or not isinstance(
        payload.get("tickers"), dict
    ):
        raise ValueError(f"manual_axes 스냅샷 형식이 아니다: {path or 'payload'}")
    for ticker, axes in payload["tickers"].items():
        if not isinstance(axes, dict):
            raise ValueError(f"{ticker}: 축 묶음이 dict가 아니다")
        for key, axis in axes.items():
            if key not in AXES:
                raise ValueError(f"{ticker}: 알 수 없는 축 {key!r}")
            if not isinstance(axis, dict) or axis.get("status") not in STATUSES:
                raise ValueError(f"{ticker}/{key}: 상태가 잘못됐다: {axis!r}")
            why = axis.get("why")
            if why is not None and not isinstance(why, str):
                raise ValueError(f"{ticker}/{key}: why가 문자열이 아니다")
            src = axis.get("src")
            if src is not None and not (
                isinstance(src, str) and src.startswith("http")
            ):
                raise ValueError(f"{ticker}/{key}: src가 http 주소가 아니다: {src!r}")


def apply_manual_axes(facts: dict, table: dict | None) -> dict:
    """facts에 해당 티커의 수기 축을 붙인다. 없으면 아무것도 안 한다."""
    if not table:
        return facts
    row = (table.get("tickers") or {}).get(facts.get("ticker"))
    if row:
        facts["manual_axes"] = row
    return facts
