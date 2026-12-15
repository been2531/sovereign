#!/usr/bin/env python3
"""재확인 대상 목록 생성기 — `verdicts.json`에서 뽑는다.

판정(verdicts.json)에 이미 있는 값만 쓴다. 숫자를 지어내지 않는다.
9축 확인 수·구간은 `verdicts.json`에 `philosophy` 필드가 아직 없어
(2026-12-10 판정 기준 0/80종) 프록시 파일
(`sovereign-os-tenbagger/auto/philosophy_proxy_2026-12-10.json`, 전수조사
보고서 부록의 프록시 재현값)에서 가져오고, 출처를 목록에 적는다.
다음 자동 실행에서 `philosophy` 필드가 생기면 프록시 없이 바로 쓴다.

    python3 -m automation.sovereign.recheck_list \
        --verdicts sovereign-os-tenbagger/auto/verdicts.json \
        --proxy sovereign-os-tenbagger/auto/philosophy_proxy_2026-12-10.json \
        --out sovereign-os-tenbagger/auto/recheck_2026-12-10.md

재확인 사유(코드):
- hard_cut: 하드 컷이 있다(제외 판정). 컷 근거를 원문에서 다시 확인한다.
- ps_extreme: P/S 100배↑(극단). P/S 50배↑(관찰 상한)와 구분해서 본다.
- ps_stretched: P/S 50~100배(관찰 상한).
- thin_philosophy: 9축 확인 축이 1개 이하(프록시 기준). 근거가 얇다.
- wide_interval: 9축 점수 구간폭이 70점 초과(프록시 기준). 구간 하한을 본다.
- no_philosophy: philosophy 필드 자체가 없다. 다음 실행에서 채워진다.
- neg_growth: 매출 성장률이 음수다.
- dilution_watch: 12개월 순희석이 10% 이상이다.
- evidence_thin: 파이프라인 evidence_thin 표시가 있다.
"""
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PS_RE = re.compile(r"P/S\s*([0-9]+(?:\.[0-9]+)?)\s*배")

REASON_LABEL = {
    "hard_cut": "하드 컷",
    "ps_extreme": "P/S 100배↑ 극단",
    "ps_stretched": "P/S 50~100배",
    "thin_philosophy": "9축 확인 1개 이하",
    "wide_interval": "9축 구간폭 70점 초과",
    "no_philosophy": "philosophy 필드 없음",
    "neg_growth": "매출 성장률 음수",
    "dilution_watch": "순희석 10%↑",
    "evidence_thin": "증거 얇음 표시",
}

# P0: 바로 볼 것. P1: 이번 주 안에 볼 것. P2: 다음 실행 때 함께 볼 것.
PRIORITY = {
    "hard_cut": 0,
    "ps_extreme": 0,
    "thin_philosophy": 1,
    "wide_interval": 1,
    "ps_stretched": 1,
    "neg_growth": 2,
    "dilution_watch": 2,
    "no_philosophy": 2,
    "evidence_thin": 2,
}


def ps_from_caps(verdict: dict) -> tuple[float | None, str | None]:
    """caps의 valuation_stretched/extreme why("P/S 2895배")에서 P/S를 읽는다.
    P/S 자체는 verdicts.json에 따로 없어 why 문자열이 유일한 출처다."""
    for c in verdict.get("caps") or []:
        if c.get("code") in {"valuation_stretched", "valuation_extreme"}:
            m = PS_RE.search(c.get("why") or "")
            if m:
                ps = float(m.group(1))
                return ps, "extreme" if ps >= 100 else "stretched"
    return None, None


def evidence_value(verdict: dict, what: str) -> float | None:
    for e in verdict.get("evidence") or []:
        if e.get("what") == what and isinstance(e.get("value"), (int, float)):
            return float(e["value"])
    return None


def philosophy_of(verdict: dict, proxy: dict) -> dict:
    """philosophy가 있으면 그것을, 없으면 프록시를 쓴다. 출처를 함께 돌려준다."""
    p = verdict.get("philosophy") or {}
    if p.get("status") == "computed":
        lo, hi = p.get("interval_lower"), p.get("interval_upper")
        return {"confirmed": p.get("confirmed_count"), "score": p.get("score"),
                "interval": [lo, hi],
                "width": (hi - lo) if lo is not None and hi is not None else None,
                "source": "philosophy"}
    row = (proxy.get("tickers") or {}).get(verdict.get("ticker") or "")
    if row:
        lo, hi = (row.get("interval") or [None, None])
        return {"confirmed": row.get("confirmed"), "score": row.get("score"),
                "interval": [lo, hi],
                "width": (hi - lo) if lo is not None and hi is not None else None,
                "source": "proxy"}
    return {"confirmed": None, "score": None, "interval": [None, None],
            "width": None, "source": "none"}


def collect(verdicts: dict, proxy: dict) -> list[dict]:
    rows = []
    for ticker, v in verdicts.items():
        # 소버린 4대 기준 밖으로 뺀 종목은 재확인 대상이 아니다(후보가 아님).
        cuts = v.get("hard_cuts") or []
        if any(c.get("code") == "off_sovereign" for c in cuts):
            continue
        reasons: list[str] = []
        detail: dict = {}
        if cuts:
            reasons.append("hard_cut")
            detail["hard_cuts"] = [c.get("code") for c in cuts]
        ps, tier = ps_from_caps(v)
        if ps is not None:
            detail["ps"] = ps
            reasons.append("ps_extreme" if tier == "extreme" else "ps_stretched")
        ph = philosophy_of(v, proxy)
        detail["philosophy"] = ph
        if ph["source"] == "none":
            reasons.append("no_philosophy")
        else:
            if ph["confirmed"] is not None and ph["confirmed"] <= 1:
                reasons.append("thin_philosophy")
            if ph["width"] is not None and ph["width"] > 70:
                reasons.append("wide_interval")
        growth = evidence_value(v, "매출 성장률")
        if growth is not None and growth < 0:
            reasons.append("neg_growth")
            detail["growth"] = round(growth, 4)
        dil = evidence_value(v, "12개월 순희석")
        if dil is not None and dil >= 0.10:
            reasons.append("dilution_watch")
            detail["dilution"] = round(dil, 4)
        if v.get("evidence_thin"):
            reasons.append("evidence_thin")
        if not reasons:
            continue
        rows.append({
            "ticker": ticker,
            "name": v.get("name") or ticker,
            "market": v.get("market") or "",
            "verdict": v.get("verdict") or "",
            "stage": v.get("stage"),
            "score": v.get("score"),
            "reasons": sorted(set(reasons), key=lambda r: (PRIORITY[r], r)),
            "priority": min(PRIORITY[r] for r in reasons),
            "detail": detail,
        })
    rows.sort(key=lambda r: (r["priority"], r["ticker"]))
    return rows


def render(rows: list[dict], verdicts: dict, as_of: str) -> str:
    total = len(verdicts)
    by_reason: dict[str, list[str]] = {}
    for r in rows:
        for reason in r["reasons"]:
            by_reason.setdefault(reason, []).append(r["ticker"])
    p0 = [r for r in rows if r["priority"] == 0]
    p1 = [r for r in rows if r["priority"] == 1]
    p2 = [r for r in rows if r["priority"] == 2]
    backlog_missing = sum(1 for v in verdicts.values()
                          if any(n.get("code") == "backlog_unknown" for n in v.get("needs_review") or []))
    stage4 = sum(1 for v in verdicts.values() if v.get("stage") == 4)
    kr_no_src = sum(1 for v in verdicts.values()
                    if str(v.get("market") or "").startswith("KR") and not v.get("sources"))
    kr_total = sum(1 for v in verdicts.values() if str(v.get("market") or "").startswith("KR"))
    thin_axes = sum(1 for v in verdicts.values()
                    if (v.get("philosophy") or {}).get("confirmed_count") is not None
                    and (v.get("philosophy") or {}).get("confirmed_count") <= 1)
    lines = [
        f"# 재확인 대상 — {as_of} 판정 {total}종",
        "",
        "투자 권유가 아니다. 리서치 기록이다. 판정(verdicts.json)에 있는 값만 썼다.",
        "9축 확인 수·구간은 `philosophy` 필드가 있으면 그 값을, 없으면 프록시 재현값을 쓴다.",
        "출처: 전수조사 보고서 부록(`philosophy_proxy_2026-12-10.json`).",
        "자동 판정이 갱신되면 이 목록도 함께 다시 뽑는다.",
        "",
        "## 요약",
        "",
    ]
    for reason in sorted(by_reason, key=lambda r: (PRIORITY[r], r)):
        lines.append(f"- {REASON_LABEL[reason]}: {len(by_reason[reason])}종")
    lines += [
        f"- 재확인 대상 합계: {len(rows)}종 (P0 {len(p0)} · P1 {len(p1)} · P2 {len(p2)})",
        "",
        "## P0 — 바로 볼 것",
        "",
    ]
    for r in p0:
        lines.append(_row_line(r))
    lines += ["", "## P1 — 이번 주 안에 볼 것", ""]
    for r in p1:
        lines.append(_row_line(r))
    lines += ["", "## P2 — 다음 실행 때 함께 볼 것", ""]
    for r in p2:
        lines.append(_row_line(r))
    lines += [
        "",
        "## 판정 전체에 깔린 것 (종목별 행이 아니다)",
        "",
        f"- 수주잔고 미확인 {backlog_missing}/{total}종: 4단계 판정의 근거인 잔고 수치가 직접",
        f"  확인되지 않은 종목이 있다. 4단계 {stage4}종의 근거를 따로 확인해야 한다.",
        f"- 한국 판정 중 출처 링크 없음 {kr_no_src}/{kr_total}종.",
        f"- 9축 확인 1개 이하 {thin_axes}종. `evidence_thin`(성장·마진·현금흐름·해자",
        "  확인도 중 2개 이하)와는 다른 정의다. 두 얇음을 헷갈리지 않는다.",
        "",
        "## 목록을 닫는 기준",
        "",
        "- 하드 컷: 컷 근거를 원문(공시)에서 다시 확인하고, 근거가 사라졌으면 다음",
        "  실행에서 컷이 풀리는지 본다. 근거가 그대로면 목록에 남긴다.",
        "- P/S 극단: 다음 실행에서 `valuation.tier`가 `extreme`으로 찍히는지 본다.",
        "  찍히면 이 항목은 닫고, 극단 표시를 데이터로 확인한 것으로 본다.",
        "- 9축 얇음·구간폭: 다음 실행의 `philosophy` 실측값으로 이 목록을 다시 뽑는다.",
        "  프록시 행은 그때 지운다.",
        "",
    ]
    return "\n".join(lines)


def _row_line(r: dict) -> str:
    d = r["detail"]
    bits = [f"{r["ticker"]} {r["name"]}({r["market"]})",
            f"{r["verdict"]} · {r["stage"]}단계 · 타이밍 {r["score"]}점"]
    reasons = " · ".join(REASON_LABEL[x] for x in r["reasons"])
    bits.append(reasons)
    ph = d.get("philosophy") or {}
    if ph.get("confirmed") is not None:
        iv = ph.get("interval") or [None, None]
        bits.append(f"9축 확인 {ph["confirmed"]}/9"
                    + (f" · 구간 {iv[0]}~{iv[1]}" if iv[0] is not None else "")
                    + f"({ph.get("source")})")
    if d.get("ps") is not None:
        bits.append(f"P/S {d["ps"]:.0f}배")
    if d.get("hard_cuts"):
        bits.append("컷: " + ", ".join(d["hard_cuts"]))
    if d.get("growth") is not None:
        bits.append(f"성장률 {d["growth"] * 100:+.1f}%")
    if d.get("dilution") is not None:
        bits.append(f"순희석 {d["dilution"] * 100:+.1f}%")
    return "- " + " · ".join(bits)


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="재확인 대상 목록 생성기")
    ap.add_argument("--verdicts", default=str(
        ROOT / "sovereign-os-tenbagger" / "auto" / "verdicts.json"))
    ap.add_argument("--proxy", default=str(
        ROOT / "sovereign-os-tenbagger" / "auto" / "philosophy_proxy_2026-12-10.json"))
    ap.add_argument("--out", default=str(
        ROOT / "sovereign-os-tenbagger" / "auto" / "recheck_2026-12-10.md"))
    a = ap.parse_args(argv)
    payload = json.loads(Path(a.verdicts).read_text(encoding="utf-8"))
    verdicts = payload.get("verdicts") or {}
    proxy = {}
    pp = Path(a.proxy)
    if pp.exists():
        proxy = json.loads(pp.read_text(encoding="utf-8"))
    rows = collect(verdicts, proxy)
    text = render(rows, verdicts, payload.get("as_of") or "2026-12-10")
    Path(a.out).write_text(text, encoding="utf-8")
    print(f"wrote {a.out} — {len(rows)} tickers need re-check")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
