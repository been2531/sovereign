# -*- coding: utf-8 -*-
"""병목 추적 레인 — 시드, 신호 상태 기계, 스냅샷 원장, 가격 판단 자료.

설계: docs/bottleneck-tracking.md (2026-12-12 병목 레인 설계 구현).
매수 권유가 아니다. 자금 자격·검토 순서를 돕는 자료이며 최종 판단은 사용자 몫이다.

원칙
- 병목은 층이 아니라 등급(배지) + 추적 레인이다. 상태가 바뀌면 내려간다.
- 가격 급등 자체는 신호로 쓰지 않는다. 공시·수주·마진이 먼저다.
- 신호가 없으면 없는 대로 둔다. 지어낸 상태·수치를 원장에 넣지 않는다.
- 상태 전이는 같은 방향 신호 2개 이상일 때만. 한 번의 공시로 뒤집지 않는다.
"""
from __future__ import annotations

import json
from datetime import date
from pathlib import Path

LEDGER_PATH = Path(__file__).with_name("data") / "bottleneck_ledger.jsonl"

# ────────────────────────────────────────────── 추적 시드
# kind: structural(구조적 병목) / cyclical(순환·용량 병목) / candidate(후보 — 신호 추적만)
# 자격은 여기서 정하지 않는다. 판정(9축·5단계)이 따로 있고, 이 목록은 추적 대상일 뿐이다.
BOTTLENECK_SEED = [
    # 구조적 — 자격·표준·설치기반이 진입을 막는다
    {"ticker": "NVDA", "market": "US", "name": "NVIDIA", "kind": "structural",
     "note": "CUDA+AI 가속기"},
    {"ticker": "CDNS", "market": "US", "name": "Cadence", "kind": "structural",
     "note": "EDA 복점"},
    {"ticker": "ASML", "market": "US", "name": "ASML", "kind": "structural",
     "note": "EUV 노광 독점"},
    {"ticker": "ANET", "market": "US", "name": "Arista Networks", "kind": "structural",
     "note": "AI 네트워크 스위치"},
    {"ticker": "ISRG", "market": "US", "name": "Intuitive Surgical", "kind": "structural",
     "note": "수술 로봇 설치기반"},
    {"ticker": "AVGO", "market": "US", "name": "Broadcom", "kind": "structural",
     "note": "네트워크·커스텀 AI ASIC"},
    # 순환·용량 — 수요가 공급을 앞지를 때 가격이 뛴다. 풀리는 신호가 축소 검토 신호
    {"ticker": "SNDK", "market": "US", "name": "Sandisk", "kind": "cyclical",
     "note": "낸드 플래시"},
    {"ticker": "MU", "market": "US", "name": "Micron", "kind": "cyclical",
     "note": "D램·낸드"},
    {"ticker": "005930", "market": "KR", "name": "삼성전자", "kind": "cyclical",
     "note": "메모리 부문 병목 — 부문 비중 병기 필수"},
    {"ticker": "000660", "market": "KR", "name": "SK하이닉스", "kind": "cyclical",
     "note": "HBM·D램"},
    {"ticker": "042700", "market": "KR", "name": "한미반도체", "kind": "cyclical",
     "note": "HBM 본더"},
    {"ticker": "403870", "market": "KR", "name": "HPSP", "kind": "cyclical",
     "note": "고압 수소 어닐 장비"},
    {"ticker": "058470", "market": "KR", "name": "리노공업", "kind": "cyclical",
     "note": "테스트 소켓"},
    {"ticker": "267260", "market": "KR", "name": "HD현대일렉트릭", "kind": "cyclical",
     "note": "변압기 수주잔고"},
    {"ticker": "062040", "market": "KR", "name": "산일전기", "kind": "cyclical",
     "note": "변압기"},
    {"ticker": "033100", "market": "KR", "name": "제룡전기", "kind": "cyclical",
     "note": "변압기 — 성장 급락 구간이라 신호 확인 필요"},
    {"ticker": "GEV", "market": "US", "name": "GE Vernova", "kind": "cyclical",
     "note": "발전·전력망 용량"},
    {"ticker": "VRT", "market": "US", "name": "Vertiv", "kind": "cyclical",
     "note": "데이터센터 전력·냉각"},
    {"ticker": "FPS", "market": "US", "name": "Forgent Power", "kind": "cyclical",
     "note": "전력 배전 장비"},
    {"ticker": "POWL", "market": "US", "name": "Powell Industries", "kind": "cyclical",
     "note": "배전반·전력 장비"},
    {"ticker": "MP", "market": "US", "name": "MP Materials", "kind": "cyclical",
     "note": "희토류 자석"},
    {"ticker": "TER", "market": "US", "name": "Teradyne", "kind": "cyclical",
     "note": "반도체 테스트"},
    {"ticker": "ONTO", "market": "US", "name": "Onto Innovation", "kind": "cyclical",
     "note": "반도체 계측"},
    {"ticker": "LSCC", "market": "US", "name": "Lattice Semiconductor", "kind": "cyclical",
     "note": "FPGA"},
    # 후보 — 지금 병목이 아니라 신호가 켜지는지 추적만 한다
    {"ticker": "INTC", "market": "US", "name": "Intel", "kind": "candidate",
     "note": "파운드리 전환 신호 추적"},
    {"ticker": "AMD", "market": "US", "name": "AMD", "kind": "candidate",
     "note": "CPU·AI GPU — 대체 공급 위치 확인"},
]

SEED_BY_TICKER = {s["ticker"]: s for s in BOTTLENECK_SEED}

# ────────────────────────────────────────────── 상태 기계
STATES = ("dormant", "tightening", "active", "easing", "broken")
STATE_LABEL = {
    "dormant": "대기",
    "tightening": "타이트해지는 중",
    "active": "병목 활성",
    "easing": "풀리는 중",
    "broken": "병목 아님",
}

# 신호 이름 → 타이트 방향 설명. 값은 +1(타이트)/-1(완화)/0(중립·미확인).
# 가격·거래량은 일부러 넣지 않는다 — 급등은 결과지 원인이 아니다.
SIGNALS = {
    "backlog": "수주잔고·book-to-bill 증가",
    "gross_margin": "GM 상승 + 물량 증가(가격 결정력)",
    "guidance": "가이던스 상향 반복",
    "capex_supply": "증설 발표는 완화 예고(-1), 증설 지연은 타이트(+1)",
    "inventory": "하류 재고일수 감소 = 타이트",
    "allocation": "할당·리드타임 연장 공시 문구 신규 등장",
    "gov_orders": "정부 대형 수주(USAspending)",
    "utilization": "산업 가동률 80%↑(FRED)",
}


def next_state(prev: str, signals: dict) -> tuple[str, str]:
    """(이전 상태, 신호 dict) → (새 상태, 이유).

    같은 방향 신호가 2개 이상일 때만 한 칸 움직인다.
    easing에서 완화 신호가 또 쌓이면 broken, active에서 완화 2개면 easing.
    broken/dormant에서 타이트 2개면 tightening으로 다시 추적한다.
    """
    prev = prev if prev in STATES else "dormant"
    vals = [int(signals.get(k) or 0) for k in SIGNALS if k in (signals or {})]
    tight = sum(1 for v in vals if v > 0)
    ease = sum(1 for v in vals if v < 0)
    if tight >= 2 and tight > ease:
        nxt = {"dormant": "tightening", "broken": "tightening",
               "tightening": "active", "easing": "tightening",
               "active": "active"}[prev]
        return nxt, f"타이트 신호 {tight}개"
    if ease >= 2 and ease > tight:
        nxt = {"active": "easing", "tightening": "dormant",
               "easing": "broken", "dormant": "dormant",
               "broken": "broken"}[prev]
        return nxt, f"완화 신호 {ease}개"
    return prev, f"신호 부족(타이트 {tight}·완화 {ease}) — 상태 유지"


# ────────────────────────────────────────────── 스냅샷 원장 (JSONL)

def read_ledger(path: Path | None = None) -> list[dict]:
    p = Path(path or LEDGER_PATH)
    if not p.exists():
        return []
    out = []
    for line in p.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line:
            out.append(json.loads(line))
    return out


def latest_by_ticker(path: Path | None = None) -> dict[str, dict]:
    latest: dict[str, dict] = {}
    for row in read_ledger(path):
        t = row.get("ticker")
        if t and (t not in latest or row.get("as_of", "") >= latest[t].get("as_of", "")):
            latest[t] = row
    return latest


def append_snapshot(entries: list[dict], as_of: str | None = None,
                    path: Path | None = None) -> list[dict]:
    """스냅샷을 원장에 쌓는다. 같은 날짜·같은 티커는 중복 기록하지 않는다.

    entries 항목: ticker, signals(dict), source(근거), 선택 valuation/timing.
    상태는 직전 원장 상태 + 신호로 계산한다. 신호가 비면 상태는 그대로다.
    """
    p = Path(path or LEDGER_PATH)
    as_of = as_of or date.today().isoformat()
    existing = {(r.get("as_of"), r.get("ticker")) for r in read_ledger(p)}
    latest = latest_by_ticker(p)
    written = []
    p.parent.mkdir(parents=True, exist_ok=True)
    with p.open("a", encoding="utf-8") as f:
        for e in entries:
            t = str(e.get("ticker") or "").upper()
            seed = SEED_BY_TICKER.get(t) or SEED_BY_TICKER.get(e.get("ticker") or "")
            if seed is None:
                continue  # 시드 밖 종목은 추적 레인에 넣지 않는다
            t = seed["ticker"]
            if (as_of, t) in existing:
                continue
            prev = (latest.get(t) or {}).get("state", "dormant")
            signals = e.get("signals") or {}
            state, why = next_state(prev, signals)
            row = {
                "as_of": as_of,
                "ticker": t,
                "market": seed["market"],
                "name": seed["name"],
                "kind": seed["kind"],
                "state": state,
                "prev_state": prev,
                "state_reason": why,
                "signals": {k: int(signals[k]) for k in SIGNALS if k in signals},
                "source": e.get("source") or "",
            }
            if e.get("valuation"):
                row["valuation"] = e["valuation"]
            if e.get("timing_stage") is not None:
                row["timing_stage"] = e["timing_stage"]
            f.write(json.dumps(row, ensure_ascii=False) + "\n")
            written.append(row)
            latest[t] = row
            existing.add((as_of, t))
    return written


def init_ledger(as_of: str | None = None, path: Path | None = None) -> list[dict]:
    """시드 전체를 신호 미수집 상태로 원장에 처음 넣는다(지어낸 신호 없음)."""
    return append_snapshot(
        [{"ticker": s["ticker"], "signals": {},
          "source": "추적 시드 편입 — 신호 미수집"} for s in BOTTLENECK_SEED],
        as_of=as_of, path=path)


# ────────────────────────────────────────────── 가격 판단 자료
# "가장 좋은 가격"은 최저가가 아니라, 병목 신호가 살아 있는데 밸류가
# 상한 아래인 구간이다. 기존 밸류 규칙(P/S 50배 상한·100배 하드 컷,
# 성장 50%↑ 예외는 문서화 결정 대기)을 그대로 쓴다. 새 문턱을 만들지 않는다.

PS_CAP = 50.0
PS_HARD = 100.0


def valuation_band(ps: float | None, growth: float | None = None) -> str:
    """P/S → 구간 이름. 수치가 없으면 미확인(추정 금지)."""
    if ps is None:
        return "미확인"
    if ps >= PS_HARD:
        return "하드 컷 구간"
    if ps >= PS_CAP:
        return "상한 초과(성장 예외 검토)" if (growth or 0) >= 0.5 else "상한 초과 — 기다림"
    if ps >= 20:
        return "상한 안·비싼 편"
    if ps >= 8:
        return "상한 안"
    return "상한 안·싼 편"


def entry_view(state: str, ps: float | None, growth: float | None = None,
               timing_stage: int | None = None,
               confirmed_axes: int | None = None) -> dict:
    """병목 상태 × 밸류 × 타이밍을 한 줄 판단 자료로 합친다.

    반환 label은 검토 순서 표시일 뿐 매수 권유가 아니다.
    - 신호가 죽었는데(easing/broken) 싸면: 싸진 이유가 병목 해소일 수 있어 경고.
    - 신호가 살아 있는데 비싸면: 나눠 진입·기다림(철학 '비싸면 기다린다').
    - 확인 축이 얇으면(<3) 가격 판단을 확정하지 않는다.
    """
    band = valuation_band(ps, growth)
    live = state in ("tightening", "active")
    thin = confirmed_axes is not None and confirmed_axes < 3
    if state in ("easing", "broken"):
        label = "병목 풀리는 중 — 싼 가격이어도 축소 검토 먼저"
    elif band == "미확인":
        label = "밸류 미확인 — 가격 판단 보류"
    elif band.startswith("하드 컷") or band.startswith("상한 초과 —"):
        label = "신호는 살아 있으나 비쌈 — 기다림" if live else "비싸고 신호도 없음 — 대기"
    elif live and not thin:
        label = "검토 구간 — 신호 살아 있고 밸류 상한 안"
    elif live and thin:
        label = "신호는 있으나 확인 축 얇음 — 축 채운 뒤 재판정"
    else:
        label = "대기 — 신호 켜질 때 다시 본다"
    return {
        "state": state,
        "state_label": STATE_LABEL.get(state, state),
        "valuation_band": band,
        "ps": ps,
        "growth": growth,
        "timing_stage": timing_stage,
        "confirmed_axes": confirmed_axes,
        "label": label,
    }


def lane_view(path: Path | None = None) -> list[dict]:
    """추적 레인 표 — 시드 전체, 원장 최신 상태 병합. 신호 없는 종목도 보인다."""
    latest = latest_by_ticker(path)
    out = []
    for s in BOTTLENECK_SEED:
        row = latest.get(s["ticker"]) or {}
        out.append({
            **s,
            "state": row.get("state", "dormant"),
            "state_label": STATE_LABEL.get(row.get("state", "dormant"), "대기"),
            "as_of": row.get("as_of"),
            "signals": row.get("signals") or {},
            "source": row.get("source") or "신호 미수집",
        })
    return out


def main(argv: list[str] | None = None) -> int:
    import argparse

    ap = argparse.ArgumentParser(description="병목 추적 레인")
    ap.add_argument("--init", action="store_true", help="시드 전체를 원장에 편입")
    ap.add_argument("--as-of", default=None)
    a = ap.parse_args(argv)
    if a.init:
        written = init_ledger(as_of=a.as_of)
        print(f"원장에 {len(written)}건 편입")
    for row in lane_view():
        print(f"{row['ticker']:>7} {row['name']:<22} {row['kind']:<11} "
              f"{row['state_label']:<10} {row['note']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
