#!/usr/bin/env python3
"""차분(Diff) & 자동 갱신기 — 발굴 → 판정 → 이전 스냅샷 비교 → 리포트.

흐름
1. universe_screener 로 후보를 뽑는다.
2. 후보만 상세 재무를 받아 facts 를 만든다(SEC 우선, 막히면 Nasdaq·Yahoo·네이버).
3. sovereign_scorer 로 5단계·하드 컷·자금 규칙을 적용한다.
4. 이전 verdicts.json 과 비교해 신규·승급·강등·하드 컷만 뽑는다.
5. verdicts.json · feed.json · report_YYYY-MM-DD.md 를 쓰고, 원하면 텔레그램으로 보낸다.

모든 판정은 리서치 기록이다. 매수·매도 실행은 하지 않는다.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path

from . import (bottleneck_badge, core_seed, manual_axes, network_n8, sources,
               sovereign_scorer as scorer, sovereign_sectors, tab_policy,
               universe_screener as screener)

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_OUT = ROOT / "sovereign-os-tenbagger" / "auto"
SCHEMA_VERSION = 2
KST = ZoneInfo("Asia/Seoul")


def today_kst() -> str:
    """한국 날짜. 실행 서버가 UTC라도 리포트 날짜가 하루 밀리지 않게."""
    return datetime.now(KST).date().isoformat()


# ────────────────────────────────────────────────────────── 파일

def load_json(path: str | Path, default=None):
    p = Path(path)
    if not p.exists():
        return default
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return default


def write_json(path: Path, payload) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)


# ────────────────────────────────────────────────────────── 철학 구조(rescue)

RESCUE_MIN_CONFIRMED = 3  # 9축 확인 3개 이상 (ANET·ONDS 회귀 픽스처 기준)
RESCUE_MAX = 5            # 시장당 최대 5종 — 상세 재무 조회가 그만큼만 늘어난다


def philosophy_rescue_tickers(prev_verdicts: dict | None, *, limit: int = RESCUE_MAX,
                              min_confirmed: int = RESCUE_MIN_CONFIRMED) -> list[str]:
    """직전 판정에서 철학적으로 강했던 종목을 다음 실행 후보로 되살릴 목록.

    퍼널(성장률 순 정렬 + 상위 40개 캡 + 시총 상한)은 9축을 보지 않는다.
    2026-12-10 실행에서 ANET(확인 3축·점수 100)과 ONDS(확인 3축·78.6)가
    퍼널 밖으로 밀렸다. ANET은 회귀 픽스처 기준 시총 약 $244B로 미국 상한
    $250억도 넘는다. 이 함수는 직전 verdicts.json의 philosophy만 보고,
    하드 컷이 있는 종목은 제외한다. philosophy는 표시·참고용이라 티어·
    stage 판정은 바꾸지 않는다. 반환 순서는 확인 축 수 내림차순, 동점이면
    9축 점수 내림차순이다. 직전 파일에 philosophy가 없으면(예: PR #117
    이전 데이터) 빈 목록을 돌려준다 — 숫자를 지어내서 채우지 않는다.
    """
    ranked: list[tuple[str, int, float]] = []
    for tick, v in (prev_verdicts or {}).items():
        phil = (v or {}).get("philosophy") or {}
        if phil.get("status") != "computed":
            continue
        confirmed = phil.get("confirmed_count") or 0
        if confirmed < min_confirmed:
            continue
        if (v or {}).get("hard_cuts"):
            continue
        score = phil.get("score")
        ranked.append((str(tick), int(confirmed),
                       float(score) if isinstance(score, (int, float)) else -1.0))
    ranked.sort(key=lambda z: (z[1], z[2]), reverse=True)
    return [t for t, _, _ in ranked[:max(0, limit)]]


# ────────────────────────────────────────────────────────── facts 수집

def _merge_shares(facts: dict) -> None:
    ticker = facts.get("ticker")
    if not ticker or facts.get("shares"):
        return
    try:
        series = sources.yahoo_shares(ticker)
    except sources.SourceUnavailable:
        series = []
    if series:
        facts["shares_series"] = series
        facts["shares"] = series[-1]["val"]
        facts.setdefault("facts_source", []).append("yahoo_shares")
        return
    # 야후가 막히면 시총÷가격으로 현재 주식수만이라도 잡는다(1년 전 이력은 없음).
    mc, price = facts.get("market_cap"), facts.get("price")
    if mc and price:
        facts["shares"] = float(mc) / float(price)
        facts.setdefault("data_gaps", []).append("주식수 이력 없음(시총÷가격 대체)")


def apply_overlay(facts: dict, overlay: dict | None) -> dict:
    """사람이 1차 출처로 확인한 값을 덮어쓴다. 덮어쓴 키만 기록한다."""
    if not overlay:
        return facts
    tick = facts.get("ticker")
    row = (overlay or {}).get(tick) or {}
    if not row:
        return facts
    applied = []
    for k, v in row.items():
        if k in {"sources", "as_of", "note", "ticker", "name"}:
            continue
        facts[k] = v
        applied.append(k)
    src = row.get("sources") or []
    facts["sources"] = list(facts.get("sources") or []) + src
    facts.setdefault("facts_source", []).append("verified_overlay")
    facts["overlay"] = {"as_of": row.get("as_of"), "fields": applied, "note": row.get("note")}
    return facts


def fetch_us_facts(cand: dict, *, want_text: bool = True) -> dict:
    base = {
        "ticker": cand["ticker"],
        "name": cand.get("name"),
        "market": "US",
        "cik": cand.get("cik"),
        "price": cand.get("price"),
        "market_cap": cand.get("market_cap"),
        "sector_tags": cand.get("sector_tags") or [],
        "moat_role": cand.get("moat_role"),
        "data_gaps": [],
    }
    facts: dict | None = None
    if cand.get("cik"):
        try:
            facts = sources.sec_companyfacts(int(cand["cik"]))
            facts["facts_source"] = ["sec_companyfacts"]
        except sources.SourceUnavailable:
            facts = None
    if facts is None:
        try:
            facts = sources.nasdaq_financials(cand["ticker"])
            try:  # 연간 매출(작년 대비) — 분기 표만으로는 5분기가 없을 때가 많다
                annual = sources.nasdaq_financials(cand["ticker"], quarterly=False)
                revs = sorted(annual.get("revenue_q") or [], key=lambda x: x["period"])
                if revs:
                    facts["revenue_fy"] = revs[-1]["val"]
                    if len(revs) > 1:
                        facts["revenue_fy_prev"] = revs[-2]["val"]
            except sources.SourceUnavailable:
                pass
        except sources.SourceUnavailable as e:
            base["data_gaps"].append(str(e))
            facts = {"revenue_q": [], "ocf_q": [], "facts_source": []}
        _merge_shares(facts)
    if want_text and cand.get("cik"):
        try:
            text = sources.sec_latest_filing_text(int(cand["cik"]))
            facts["text"] = text
            facts["sources"] = list(facts.get("sources") or []) + [
                {"label": f"{text.get('form')} {text.get('filed')}", "url": text.get("url")}]
            # 감사 후속 4번: PoR 신호를 stage 판정 뒤에 버리지 않고 gov_evidence로
            # 남긴다. philosophy gov 축이 이걸 먼저 본다.
            if text.get("program_of_record") or text.get("por_signals"):
                facts["gov_evidence"] = {
                    "por_verified": bool(text.get("program_of_record")),
                    "por_signals": text.get("por_signals") or [],
                    "form": text.get("form"), "filed": text.get("filed"),
                    "url": text.get("url"),
                }
            # 감사 후속 5번: 본문에서 뽑은 수주잔고·ATM 잔여를 facts로 올린다.
            # 하드 컷·상한은 scorer가 facts["atm_remaining"]과 text를 둘 다 본다.
            if text.get("atm_remaining") is not None and facts.get("atm_remaining") is None:
                facts["atm_remaining"] = text["atm_remaining"]
            if text.get("backlog_usd") is not None and facts.get("backlog_usd") is None:
                facts["backlog_usd"] = text["backlog_usd"]
                facts["backlog_basis"] = text.get("backlog_basis")
        except sources.SourceUnavailable as e:
            base["data_gaps"].append(f"공시 본문: {e}")
    base.update({k: v for k, v in facts.items() if k not in base or v is not None})
    base["facts_source"] = facts.get("facts_source") or []
    # 감사 후속 4번: 네트워크 N8 연결. 파일에 없으면 None이라 network 축은
    # not_computed로 남는다(숫자를 지어내지 않는다).
    n8 = network_n8.network_n8_for(cand["ticker"])
    if n8 is not None:
        base["network_n8"] = n8
    # SEC 파서는 ticker를 빈 문자열로 돌려준다("호출자가 채운다"). 위 update가 그 빈 값으로
    # 후보 티커를 덮으면 모든 종목이 '?' 한 건으로 합쳐진다(2026-12-10 CI에서 40종 → 1건).
    base["ticker"] = cand["ticker"]
    base["name"] = cand.get("name") or base.get("name")
    base["market_cap"] = cand.get("market_cap") or base.get("market_cap")
    return base


def fetch_kr_facts(cand: dict, *, want_dart: bool = True, year: int | None = None) -> dict:
    base = {
        "ticker": cand["ticker"],
        "name": cand.get("name"),
        "market": "KR",
        "price": cand.get("price"),
        "market_cap": cand.get("market_cap"),
        "sector_tags": cand.get("sector_tags") or [],
        "moat_role": cand.get("moat_role"),
        "data_gaps": [],
    }
    try:
        facts = sources.naver_financials(cand["ticker"], cand.get("name") or "")
    except sources.SourceUnavailable as e:
        base["data_gaps"].append(str(e))
        facts = {"revenue_q": [], "facts_source": []}
    base.update(facts)
    # 스크린 단계의 한국 태그는 종목명만 봤다. 네이버 기업 개요(industry_text)가
    # 있으면 다시 태그를 잡는다 — 이름에 없던 전력·로보틱스·방산이 살아나고,
    # 운송·유통·리츠처럼 병목 섹터 밖인 종목은 태그가 빈 채로 남는다(1군 문턱).
    if facts.get("industry_text"):
        base["industry_text"] = facts["industry_text"]
        base.update(screener.tag_company(base.get("name") or "", cand["ticker"],
                                         facts["industry_text"]))
    price, mc = cand.get("price"), cand.get("market_cap")
    if price and mc:
        base["shares"] = mc / price
    if want_dart:
        # 실패 이유를 뭉개지 않는다: 키 없음/키 거부/매핑 없음/네트워크/데이터 없음을
        # facts["dart"]["status"]로 남기고, 판정의 needs_review가 그 코드를 그대로 쓴다.
        try:
            extra = sources.dart_ocf(cand["ticker"], year)
            base["dart"] = {
                "status": "ok",
                "corp_code": extra.get("corp_code"),
                "bsns_year": extra.get("bsns_year"),
                "reprt_code": extra.get("reprt_code"),
                "fs_div": extra.get("fs_div"),
            }
            if extra.get("ocf_ytd"):
                base["ocf_ytd"] = extra["ocf_ytd"]
                base.setdefault("facts_source", []).append("dart")
            if extra.get("revenue_ytd") and not base.get("revenue_ytd"):
                base["revenue_ytd"] = extra["revenue_ytd"]
            if extra.get("cash") and not base.get("cash"):
                base["cash"] = extra["cash"]
        except sources.DartUnavailable as e:
            base["dart"] = {"status": e.status, "code": e.dart_code, "message": e.dart_message}
            if e.status != "key_missing":  # 키를 아예 안 넣은 것은 설정 상태이므로 갭에 넣지 않는다
                base["data_gaps"].append(f"DART({e.status}): {e.dart_message or e}")
        except Exception as e:  # noqa: BLE001 - DART는 보조 소스
            base["dart"] = {"status": "error", "message": str(e)}
            base["data_gaps"].append(f"DART: {e}")
    # 감사 후속 4번: 네트워크 N8 연결(한국 종목도 그래프에 있으면 붙는다).
    n8 = network_n8.network_n8_for(cand["ticker"])
    if n8 is not None:
        base["network_n8"] = n8
    # 감사 후속 6번: 한국 판정에 출처 링크를 붙인다. DART 키·매핑이 있으면
    # 최근 공시 원문 링크(DART rcpNo)를, 없으면 네이버 증권 종목 페이지를
    # 폴백으로 붙인다. 라벨에 출처를 적어 둘을 구분한다.
    base["sources"] = list(base.get("sources") or [])
    corp = (base.get("dart") or {}).get("corp_code")
    dart_links: list[dict] = []
    if corp:
        try:
            rows = sources.dart_latest_disclosures(cand["ticker"])
            dart_links = [{"label": r["label"], "url": r["url"]} for r in rows[:3]]
        except sources.DartUnavailable as e:
            base["data_gaps"].append(f"DART 공시 목록({e.status}): {e.dart_message or e}")
        except Exception as e:  # noqa: BLE001 - 공시 목록은 보조 소스
            base["data_gaps"].append(f"DART 공시 목록: {e}")
    if dart_links:
        base["sources"] += dart_links
        base.setdefault("facts_source", []).append("dart_disclosures")
        base["dart_sources"] = {"status": "ok", "count": len(dart_links)}
    else:
        base["sources"].append({
            "label": "네이버 증권 종목",
            "url": f"https://m.stock.naver.com/domestic/stock/{cand['ticker']}/total"})
        base["dart_sources"] = {"status": (base.get("dart") or {}).get("status", "unavailable"),
                                "count": 0}
    return base


# ────────────────────────────────────────────────────────── 차분

def _same_market(v: dict, market: str) -> bool:
    m = (v.get("market") or "").upper()
    if not m:  # 사람이 만든 기준 스냅샷에는 market이 없을 수 있다 → 티커 모양으로 판별
        import re as _re
        t = str(v.get("ticker") or "")
        kr = bool(_re.fullmatch(r"\d{6}[A-Z0-9]?", t)) or any("\uac00" <= ch <= "\ud7a3" for ch in t)
        m = "KR" if kr else "US"
    return m.startswith("KR") if market == "kr" else m == "US"


def _rank(v: dict) -> int:
    return int(v.get("rank", scorer.RANK.get(v.get("verdict", "관찰"), 1)))


def diff_verdicts(prev: dict, new: dict) -> dict:
    prev = prev or {}
    new = new or {}
    # 기준 스냅샷은 티커(HPSP·ONDS)나 코드(403870)·이름(한미반도체)으로 섞여 있을 수 있다.
    by_name = {v.get("name"): k for k, v in prev.items() if v.get("name")}
    newly, upgraded, downgraded, cut = [], [], [], []
    matched = set()
    for t, v in new.items():
        key = t if t in prev else by_name.get(v.get("name"))
        if key is None:
            newly.append(t)
            continue
        matched.add(key)
        p = prev[key]
        if _rank(v) > _rank(p):
            upgraded.append(t)
        elif _rank(v) < _rank(p):
            (cut if v.get("verdict") == "제외" else downgraded).append(t)
    out_of_scope = [t for t in prev if t not in matched]
    unchanged = [t for t in new if t not in newly
                 and _rank(new[t]) == _rank(prev.get(t) or prev.get(by_name.get(new[t].get("name"))) or {})]
    return {
        "new": sorted(newly),
        "upgraded": sorted(upgraded),
        "downgraded": sorted(downgraded),
        "cut": sorted(cut),
        "out_of_scope": sorted(out_of_scope),
        "unchanged": sorted(unchanged),
    }


def _moves(prev: dict, new: dict, tickers: list[str]) -> str:
    by_name = {v.get("name"): k for k, v in prev.items() if v.get("name")}
    bits = []
    for t in tickers[:4]:
        key = t if t in prev else by_name.get(new[t].get("name"))
        was = (prev.get(key) or {}).get("verdict", "신규")
        label = new[t].get("name") if new[t].get("market", "").startswith("KR") else t
        bits.append(f"{label or t}({was}→{new[t]['verdict']})")
    if len(tickers) > 4:
        bits.append(f"외 {len(tickers) - 4}종")
    return " · ".join(bits)


def render_report(summary: dict, diff: dict, prev: dict, new: dict, *, market_label: str = "미·한") -> str:
    """한국어 3~5줄. 텔레그램·미니앱에 그대로 쓴다."""
    c = summary["counts"]
    lines = [
        f"[소버린 OS 자동 판정 {summary['as_of']}] {market_label} {summary['total']}종 · "
        f"풀매수 가능 {c.get('풀매수 가능', 0)} · 소액 {c.get('소액 선점 30%', 0)} · "
        f"관찰 {c.get('관찰', 0)} · 제외 {c.get('제외', 0)}",
    ]
    if not prev:
        lines.append(f"첫 스냅샷 · 풀매수 {', '.join(summary['core'][:5]) or '없음'}")
    else:
        exits = [t for t, v in new.items() if (v.get("exit_review") or {}).get("action") == "exit_review"]
        lines.append(f"변동 · 신규 {len(diff['new'])} · 승급 {len(diff['upgraded'])} · "
                     f"강등 {len(diff['downgraded'])} · 하드 컷 {len(diff['cut'])}"
                     + (f" · 청산 검토 {len(exits)}" if exits else ""))
        detail = []
        for key, label in (("upgraded", "승급"), ("downgraded", "강등"), ("cut", "하드 컷"), ("new", "신규")):
            if diff[key]:
                detail.append(f"{label} {_moves(prev, new, diff[key])}")
        if exits:
            detail.append("청산 검토 " + ", ".join(
                f"{new[t].get('name') or t}({(prev.get(t) or {}).get('verdict', '?')}→제외)"
                for t in exits[:4]) + (f" 외 {len(exits) - 4}종" if len(exits) > 4 else ""))
        if detail:
            lines.append(" / ".join(detail)[:300])
        else:
            lines.append("변동 없음 · 새로 들어온 종목도 없음")

    # P/S 100배↑ 극단은 50배↑와 같은 관찰 상한이지만 데이터·표시에서 구분한다.
    # 줄을 새로 늘리지 않고 두 번째 줄(lines[1])에 붙인다(리포트는 3~5줄).
    extremes = sorted(t for t, v in new.items()
                      if (v.get("valuation") or {}).get("tier") == "extreme")
    if extremes:
        shown = ", ".join(extremes[:4])
        extra = f" 외 {len(extremes) - 4}종" if len(extremes) > 4 else ""
        lines[1] += f" · P/S 100배↑ 극단 {len(extremes)}종({shown}{extra})"

    badges = [t for t, v in new.items() if v.get("moat_badge")]
    if badges:
        badges.sort(key=lambda t: new[t]["moat"]["score"], reverse=True)
        lines.append(f"판의 OS·멀티 Moat 가점 {len(badges)}: {', '.join(badges[:5])}")

    review = {}
    for v in new.values():
        for r in v.get("needs_review") or []:
            review[r["label"]] = review.get(r["label"], 0) + 1
    if review:
        top = sorted(review.items(), key=lambda kv: -kv[1])[:3]
        lines.append("검토 필요 " + str(sum(review.values())) + ": "
                     + " · ".join(f"{k} {n}" for k, n in top))
    lines.append("자동 판정 기록이며 투자 권유가 아님 · 최종 판단은 중현 님")
    return "\n".join(lines[:5])


# ────────────────────────────────────────────────────────── 파이프라인

def enrich_candidates(candidates: list[dict], market: str) -> list[dict]:
    """업종 문구를 보태 섹터 태그·'판에서의 위치'를 다시 잡는다(미국만)."""
    if market != "us":
        return candidates
    for c in candidates:
        try:
            prof = sources.nasdaq_profile(c["ticker"])
        except Exception:
            prof = {}
        if not prof:
            continue
        c["industry"] = prof.get("industry")
        c["sector_name"] = prof.get("sector")
        c.update(screener.tag_company(c.get("name") or "", c["ticker"],
                                      f"{prof.get('sector', '')} {prof.get('industry', '')}"))
        # 시드·확인 태그는 정본이다 — 업종 문구 정규식이 덮어쓰지 않게 다시 붙인다.
        seed = core_seed.seed_tags(c["ticker"])
        if seed:
            c["sector_tags"] = list(seed)
            c["tag_source"] = "seed_manual"
        else:
            c["sector_tags"] = list(sovereign_sectors.tags_for(c["ticker"], c.get("sector_tags")))
    return candidates


def _by_market(existing: dict | None, market: str, current: dict) -> dict:
    """시장별 실행 기록(us·kr)을 이어 붙인다. 예전 단일 시장 파일은 그 시장 칸으로 옮겨 담는다."""
    out = dict(((existing or {}).get("by_market") or {}))
    if not out and (existing or {}).get("universe"):
        prev_key = str(existing.get("market") or "us").lower()
        out[prev_key] = {
            "market": existing.get("market"),
            "as_of": existing.get("as_of"),
            "universe": existing.get("universe"),
            "run_summary": existing.get("run_summary"),
            "run_meta": existing.get("run_meta"),
            "diff": existing.get("diff"),
            "report": existing.get("report"),
        }
    out[market] = current
    return out


def build_facts(candidates: list[dict], market: str, *, want_text: bool = True,
                overlay: dict | None = None, facts_dir: Path | str | None = None) -> list[dict]:
    """후보의 상세 재무. facts_dir가 있으면 `{market}_{ticker}.json`을 먼저 읽는다.

    재판정·드라이런에서 받아 둔 facts로 네트워크 없이 같은 판정을 재현하기 위한 것이다.
    파일이 없는 후보만 조회한다.
    """
    rows = []
    for cand in candidates:
        f = None
        if facts_dir:
            p = Path(facts_dir) / ("%s_%s.json" % (market, cand["ticker"]))
            if p.exists():
                f = load_json(p)
        if f is None:
            if market == "us":
                f = fetch_us_facts(cand, want_text=want_text)
            elif market == "kr":
                f = fetch_kr_facts(cand)
            else:
                raise ValueError(market)
        # 캐시 파일은 판정 시점 값만 담는다. 후보의 이름·가격·시총이 비어 있으면 채운다.
        f.setdefault("ticker", cand["ticker"])
        f["ticker"] = cand["ticker"]
        for k in ("name", "market_cap", "price"):
            if not f.get(k) and cand.get(k):
                f[k] = cand[k]
        # 섹터 태그·판에서의 위치는 후보(스크리너) 쪽 값이다. 캐시 facts에 없으면
        # 후보 값을 쓴다 — 이게 없으면 시드에 붙인 수기 태그가 판정에 안 들어간다.
        if not f.get("sector_tags") and cand.get("sector_tags"):
            f["sector_tags"] = list(cand["sector_tags"])
            if cand.get("tag_source"):
                f["tag_source"] = cand["tag_source"]
        if not f.get("moat_role") and cand.get("moat_role"):
            f["moat_role"] = cand["moat_role"]
        # 확인한 태그(시드 + sovereign_sectors.TICKER_TAGS)는 정규식·후보 태그를 덮어쓴다.
        _seed = core_seed.seed_tags(f.get("ticker"))
        _manual = _seed or sovereign_sectors.tags_for(f.get("ticker"), f.get("sector_tags"))
        if _manual:
            f["sector_tags"] = list(_manual)
            if _seed:
                f["tag_source"] = "seed_manual"
        rows.append(apply_overlay(f, overlay))
    return rows


def run(
    *,
    market: str = "us",
    cfg: dict | None = None,
    out_dir: Path | str = DEFAULT_OUT,
    previous: Path | str | None = None,
    overlay: Path | str | None = None,
    force: list[str] | None = None,
    candidates_in: Path | str | None = None,
    write: bool = True,
    telegram: bool = False,
    market_label: str | None = None,
    as_of: str | None = None,
    entry_prices: dict | None = None,
    rescue: bool = True,
    facts_dir: Path | str | None = None,
) -> dict:
    out = Path(out_dir)
    today = as_of or today_kst()

    rescue_tickers: list[str] = []
    if candidates_in:
        src = load_json(candidates_in, {}) or {}
        candidates = src.get("candidates") or []
        market = src.get("market") or market
        screen = src
    else:
        cfg2 = dict(cfg or {})
        sectors = cfg2.pop("sectors", [])
        if sectors:
            cfg2["detail_limit"] = max(int(cfg2.get("detail_limit") or 60) * 4, 40)
        # 철학 구조: 직전 판정에서 9축 확인 3개↑·하드 컷 없음인 종목은 성장률 순
        # 정렬·시총 상한 때문에 퍼널에서 잘려도 상세 판정에 다시 넣는다.
        # 대표 사례 ANET(확인 3축·점수 100, 픽스처 시총 약 $244B로 미국 상한
        # $250억 초과)·ONDS(확인 3축·78.6, 성장률 순 상위 40개 밖).
        # build_candidates의 force 경로는 필터를 우회해 넣어준다.
        # candidates_in이 주어진 실행(시험)에서는 적용하지 않는다.
        if rescue:
            prev_for_rescue = load_json(
                Path(previous) if previous else (out / "verdicts.json"), {}) or {}
            rescue_tickers = philosophy_rescue_tickers(
                (prev_for_rescue or {}).get("verdicts") or {})
            force = list(dict.fromkeys([*(force or []), *rescue_tickers]))
        screen = screener.build_candidates(market, cfg2, force=force)
        candidates = enrich_candidates(screen["candidates"], market)
        if sectors:
            forced = set(force or [])
            keep_forced = [c for c in candidates if c.get("ticker") in forced]
            matched = [c for c in candidates if c.get("ticker") not in forced
                       and set(c.get("sector_tags") or []) & set(sectors)]
            lim = int((cfg or {}).get("detail_limit") or 60)
            candidates = (keep_forced + matched)[: max(lim, len(keep_forced))]
            screen["candidates"] = candidates

    ov = load_json(overlay, {}) if overlay else {}
    facts = build_facts(candidates, market, overlay=ov, facts_dir=facts_dir)

    # 수기 5축 스냅샷을 facts에 붙인다. 스냅샷에 없는 종목·축은 그대로
    # not_computed로 남는다(숫자를 지어내지 않는다). 9축은 표시·참고용이라
    # stage·verdict·score를 바꾸지 않는다.
    manual_table = manual_axes.load_manual_axes()
    manual_attached = 0
    for f in facts:
        manual_axes.apply_manual_axes(f, manual_table)
        if f.get("manual_axes"):
            manual_attached += 1

    # 이전 스냅샷: 지정이 없으면 같은 폴더의 verdicts.json(직전 실행)과 비교한다.
    # 스코어링 전에 읽어야 매도/청산 검토(exit_review)를 verdict에 붙일 수 있다.
    prev_path = Path(previous) if previous else (out / "verdicts.json")
    prev_payload = load_json(prev_path, {}) if prev_path else {}
    prev_all = (prev_payload or {}).get("verdicts") or {}
    prev = {t: v for t, v in prev_all.items() if _same_market(v, market)}

    verdicts = scorer.score_many(facts, {"entry_prices": entry_prices or {}, "previous": prev})
    # 탭 분류를 판정 파일에 함께 남긴다 — 다음 실행이 만든 verdicts.json 하나로
    # 미니앱 생성(gen_verdicts80)이 같은 탭을 다시 만든다(단일 기준: tab_policy.py).
    for _t, _v in verdicts.items():
        _v["tab"] = tab_policy.tab(_t, _v.get("market"), _v.get("price"),
                                   leader=core_seed.is_leader(_t, _v.get("market") or "",
                                                              _v.get("market_cap")),
                                   core=_v.get("verdict_code") in ("core70", "core"))
    # 병목 배지(5조건 수치 판정)를 판정에 함께 남긴다. 배지는 층이 아니라
    # 등급이며 score·verdict·순위를 바꾸지 않는다(bottleneck_badge.py).
    # ①②③은 출처 있는 사실 오버레이(data/bottleneck_facts.json)로만 켜진다.
    badge_counts = bottleneck_badge.attach(verdicts)
    summary = scorer.summarize(verdicts, today)

    diff = diff_verdicts(prev, verdicts)

    label = market_label or ("미국" if market == "us" else "한국")
    report = render_report(summary, diff, prev, verdicts, market_label=label)

    # 다른 시장 판정은 그대로 두고 이 시장만 갈아 끼운다(미국 실행이 한국을 지우지 않게).
    existing = load_json(out / "verdicts.json", {}) if write else {}
    others = {t: v for t, v in ((existing or {}).get("verdicts") or {}).items()
              if not _same_market(v, market)}
    merged = {**others, **verdicts}
    combined = scorer.summarize(merged, today)

    run_meta = {"with_overlay": bool(ov), "market_label": label,
                "manual_axes": {"attached": manual_attached,
                                "tickers_in_snapshot": len(
                                    (manual_table.get("tickers") or {}))},
                "rescue": rescue_tickers,
                "bottleneck_badge": badge_counts}
    run_meta["text_scanned"] = any(
        not any(r["code"] == "filing_text_unread" for r in v.get("needs_review") or [])
        for v in verdicts.values()
    )
    # 감사 후속 4~6번 커버리지(다음 실행부터 측정된다. 기준: 2026-12-10 판정
    # backlog_unknown 80/80 · 단일 고객 미공시 72/80 · ATM 미확인 24/80 ·
    # 한국 출처 0/40 · network 계산 0/80).
    def _ax(v: dict, key: str) -> dict:
        return ((v.get("philosophy") or {}).get("axis_scores") or {}).get(key) or {}
    run_meta["coverage"] = {
        "network_computed": sum(1 for v in verdicts.values()
                                if _ax(v, "network").get("status") in {"확인", "부분확인"}),
        "network_not_computed": sum(1 for v in verdicts.values()
                                    if _ax(v, "network").get("status") == "not_computed"),
        "gov_computed": sum(1 for v in verdicts.values()
                            if _ax(v, "gov").get("status") in {"확인", "부분확인"}),
        "backlog_known": sum(1 for v in verdicts.values()
                             if not any(r["code"] == "backlog_unknown"
                                        for r in v.get("needs_review") or [])),
        "customer_known": sum(1 for v in verdicts.values()
                              if not any(r["code"] == "customer_concentration_unknown"
                                         for r in v.get("needs_review") or [])),
        "atm_known": sum(1 for v in verdicts.values()
                         if not any(r["code"] == "atm_remaining_unknown"
                                    for r in v.get("needs_review") or [])),
        "kr_sources_dart": sum(1 for v in verdicts.values()
                               if (v.get("market") or "").startswith("KR")
                               and any("dart.fss.or.kr" in (s.get("url") or "")
                                       for s in v.get("sources") or [])),
        "kr_sources_any": sum(1 for v in verdicts.values()
                              if (v.get("market") or "").startswith("KR") and v.get("sources")),
        "kr_total": sum(1 for v in verdicts.values()
                        if (v.get("market") or "").startswith("KR")),
        # 2026-12-10 1군 하한 — 매출액·섹터 태그·철학 문턱이 실제로 채워졌는지.
        "revenue_known": sum(1 for v in verdicts.values()
                             if (v.get("revenue") or {}).get("ttm") is not None),
        "sector_tagged": sum(1 for v in verdicts.values() if v.get("sector_tags")),
        "sovereign_sector": sum(1 for v in verdicts.values()
                                if (v.get("core_fit") or {}).get("sector_fit")),
        "philosophy_computed": sum(1 for v in verdicts.values()
                                   if (v.get("philosophy") or {}).get("status") == "computed"),
    }
    # candidates_in으로 재판정할 때 screener_*.json에는 universe 메타가 없다.
    # 통계의 input(전체 조회 수)을 우주 크기로 쓰고, 출처는 시장 기본값으로 채운다.
    stats0 = screen.get("stats") or {}
    universe = {
        "source": screen.get("universe_source") or screen.get("source")
                  or ("sec+nasdaq" if market == "us" else "naver 시총 목록(KOSPI+KOSDAQ)"),
        "size": screen.get("universe_size") or stats0.get("input"),
        "growth_source": screen.get("growth_source")
                         or ("재판정(candidates_in): 상세 재무에서 계산" if candidates_in else None),
        "partial": bool(cfg and cfg.get("sectors")) or "SEC" not in (screen.get("growth_source") or ""),
        "screen_stats": screen.get("stats"),
        "candidates": [c.get("ticker") for c in candidates],
    }

    # 시장별 기록을 따로 보관한다. 두 시장이 같은 verdicts.json을 차례로 쓰므로
    # 최상위 universe·run_meta만 두면 뒤에 돈 시장이 앞 시장의 것을 지운다(미국 partial이 사라짐).
    by_market = _by_market(existing, market, {
        "market": market,
        "as_of": today,
        "universe": universe,
        "run_summary": summary,
        "run_meta": run_meta,
        "diff": diff,
        "report": report,
    })

    payload = {
        "schema_version": SCHEMA_VERSION,
        "as_of": today,
        "generated_at": datetime.now().astimezone().isoformat(timespec="seconds"),
        "generated_by": "automation/sovereign/pipeline_runner.py",
        "rules_version": scorer.RULES_VERSION,
        "disclaimer": "리서치 기록이며 투자 권유가 아님. 최종 판단·집행은 중현 님.",
        "market": market,          # 마지막으로 돈 시장(기존 독자 호환)
        "universe": universe,      # 마지막으로 돈 시장의 것. 두 시장 모두는 by_market에 있다
        "summary": combined,
        "run_summary": summary,
        "diff": diff,
        "report": report,
        "verdicts": merged,
        "run_meta": run_meta,
        "by_market": by_market,
    }

    if write:
        write_json(out / "verdicts.json", payload)
        write_json(out / "feed.json", {
            "as_of": today,
            "summary": combined,
            "report": report,
            "badges": [t for t, v in verdicts.items() if v.get("moat_badge")],
            "verdicts": [
                {"ticker": t, "name": v["name"], "market": v["market"], "stage": v["stage"],
                 "verdict": v["verdict"], "score": v["score"], "moat": v["moat"]["score"],
                 "moat_type": v["moat_type"], "moat_label": v["moat_label"],
                 "philosophy_status": (v.get("philosophy") or {}).get("status", "not_computed"),
                 "philosophy_confirmed": (v.get("philosophy") or {}).get("confirmed_count"),
                 "philosophy_score": (v.get("philosophy") or {}).get("score"),
                 "philosophy_interval": [(v.get("philosophy") or {}).get("interval_lower"),
                                         (v.get("philosophy") or {}).get("interval_upper")],
                 # 밸류에이션 가드는 축이 아니라 상한이다. P/S 50배↑(stretched)와
                 # 100배↑(extreme)는 verdict가 같아도(관찰 상한) tier·cap으로 구분한다.
                 "valuation_ps": (v.get("valuation") or {}).get("ps"),
                 "valuation_tier": (v.get("valuation") or {}).get("tier"),
                 "valuation_cap": (v.get("valuation") or {}).get("cap"),
                 # 실제 매출액(보고 통화 그대로) — 카드에 '매출 $1.8B (+45%)'로 보인다.
                 "revenue": v.get("revenue"),
                 "core_fit": v.get("core_fit"),
                 # 병목 배지 등급(표시·추적용, 순위 무관). 다른 시장 실행분은
                 # 아직 없을 수 있어 .get으로 읽는다.
                 "bottleneck_badge": (v.get("bottleneck_badge") or {}).get("badge"),
                 "bottleneck_kind": (v.get("bottleneck_badge") or {}).get("kind"),
                 "tags": v["sector_tags"], "action": v["action"]}
                for t, v in sorted(merged.items(), key=lambda kv: -kv[1]["score"])
            ],
        })
        write_json(out / f"screener_{market}.json", {
            "as_of": today, "market": market, "source": universe["source"],
            "size": universe["size"], "growth_source": universe["growth_source"],
            "stats": screen.get("stats"), "candidates": candidates,
        })
        (out / f"report_{today}.md").write_text(report + "\n", encoding="utf-8")
        (out / f"report_{market}_{today}.md").write_text(report + "\n", encoding="utf-8")

    if telegram:
        send_telegram(report)

    return {"summary": summary, "diff": diff, "report": report, "verdicts": verdicts,
            "rescue": rescue_tickers, "out": str(out)}


def send_telegram(text: str) -> bool:
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat:
        return False
    try:
        sources.http.post_json(f"https://api.telegram.org/bot{token}/sendMessage",
                               {"chat_id": chat, "text": text, "disable_web_page_preview": True},
                               cache_ttl=0)
        return True
    except Exception:
        return False


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="소버린 OS 자동 발굴·판정·차분")
    ap.add_argument("--market", default="us", choices=["us", "kr"])
    ap.add_argument("--out-dir", default=str(DEFAULT_OUT))
    ap.add_argument("--previous", default="")
    ap.add_argument("--overlay", default="")
    ap.add_argument("--candidates-in", default="")
    ap.add_argument("--tickers", default="")
    ap.add_argument("--keywords", default="")
    ap.add_argument("--sectors", default="")
    ap.add_argument("--limit", type=int, default=None)
    ap.add_argument("--min-growth", type=float, default=None)
    ap.add_argument("--no-rescue", action="store_true",
                    help="철학 구조(rescue)를 끈다. 기본은 켜짐")
    ap.add_argument("--no-write", action="store_true")
    ap.add_argument("--telegram", action="store_true")
    ap.add_argument("--entry-prices", default="", help="{티커: 첫 매수 단가} JSON. −50%% 이상 하락 시 추가 매수 보류 판단용")
    ap.add_argument("--facts-dir", default="", help="받아 둔 상세 재무 캐시 폴더({market}_{ticker}.json). 없으면 조회")
    a = ap.parse_args(argv)

    cfg = {}
    if a.limit:
        cfg["detail_limit"] = a.limit
    if a.min_growth is not None:
        cfg["min_revenue_growth"] = a.min_growth
    if a.keywords:
        cfg["keywords"] = [k.strip() for k in a.keywords.split(",") if k.strip()]
    if a.sectors:
        cfg["sectors"] = [k.strip() for k in a.sectors.split(",") if k.strip()]
    force = [t.strip().upper() for t in a.tickers.split(",") if t.strip()]

    res = run(
        market=a.market,
        cfg=cfg,
        out_dir=a.out_dir,
        previous=a.previous or None,
        overlay=a.overlay or None,
        candidates_in=a.candidates_in or None,
        force=force,
        write=not a.no_write,
        telegram=a.telegram,
        rescue=not a.no_rescue,
        entry_prices=load_json(a.entry_prices, {}) if a.entry_prices else None,
        facts_dir=a.facts_dir or None,
    )
    print(res["report"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
