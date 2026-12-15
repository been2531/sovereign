#!/usr/bin/env python3
"""네트워크 접근권 N8 데이터 연결 (감사 후속 4번).

대시보드(src/app.js netAccessAll)가 계산한 핵심 8노드 근접도 백분위를
`data/network_n8.json`(티커 키)으로 읽어 파이프라인 facts에 붙인다.
생성기: `scripts/dump_network_n8.js` (대시보드 자신의 계산을 그대로 쓴다).

- 파일이 없거나 깨졌으면 {}를 돌려준다. 파이프라인은 멈추지 않고
  해당 종목의 network 축을 not_computed로 남긴다(숫자를 지어내지 않는다).
- 그래프에 없는 티커도 None이다. 그래프 밖(outside)인 종목은 파일에
  outside=True로 들어 있어 "경로 없음"과 "미조사"를 구분한다.
"""
from __future__ import annotations

import json
from pathlib import Path

DEFAULT_PATH = Path(__file__).resolve().parent / "data" / "network_n8.json"

_CACHE: dict[str, dict] | None = None
_CACHE_PATH: Path | None = None


def load_network_n8(path: str | Path | None = None) -> dict[str, dict]:
    """{티커: {graph_id, n8, lineage, coalition, outside, raw}}.

    as_of·source 같은 메타는 빼고 tickers 칸만 돌려준다.
    """
    global _CACHE, _CACHE_PATH
    p = Path(path) if path else DEFAULT_PATH
    if _CACHE is not None and _CACHE_PATH == p:
        return _CACHE
    try:
        payload = json.loads(p.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        _CACHE, _CACHE_PATH = {}, p
        return _CACHE
    tickers = payload.get("tickers") or {}
    out: dict[str, dict] = {}
    for tk, entry in tickers.items():
        if not isinstance(entry, dict) or entry.get("n8") is None:
            continue
        try:
            n8 = float(entry["n8"])
        except (TypeError, ValueError):
            continue
        if not 0 <= n8 <= 100:
            continue
        out[str(tk).strip().upper()] = {
            "graph_id": entry.get("graph_id"),
            "n8": n8,
            "lineage": _num(entry.get("lineage")),
            "coalition": _num(entry.get("coalition")),
            "outside": bool(entry.get("outside")),
            "raw": _num(entry.get("raw")),
            "as_of": payload.get("as_of"),
        }
    _CACHE, _CACHE_PATH = out, p
    return out


def _num(v) -> float | None:
    if v is None or isinstance(v, bool):
        return None
    try:
        return float(v)
    except (TypeError, ValueError):
        return None


def network_n8_for(ticker: str | None, data: dict[str, dict] | None = None) -> dict | None:
    """티커의 N8 항목. 없으면 None(호출자는 not_computed로 남긴다)."""
    if not ticker:
        return None
    table = data if data is not None else load_network_n8()
    return table.get(str(ticker).strip().upper())


def reset_cache() -> None:
    """시험용 캐시 비우기."""
    global _CACHE, _CACHE_PATH
    _CACHE, _CACHE_PATH = None, None
