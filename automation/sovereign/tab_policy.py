# -*- coding: utf-8 -*-
"""미니앱 탭 분류 — 2026-12-11 사용자 확정 '탭별 기준 분리'.

사용자 확정(2026-12-11): "탭별로 나뉘어서 기준을 가져가자" → "그래".

- **대장주(`leader`)** — 가격 제한 없음. 미국 대장주(이름 지정·시총 $100억↑ 시드)와
  함께 **한국 1군 주도주**가 올라간다. 한국은 1군이면서 현재가 60,000원 이상이면
  대장주다(예: 알테오젠 · HD현대일렉트릭 · 한미반도체 · 산일전기).
- **발굴 풀(`discovery`)** — 한국 주식은 **현재가 60,000원 미만(5만 원대 이하)** 만 남는다.
  미국 종목은 기존대로(대장주 층이 아니면 발굴 풀).
- **어느 탭에도 없음(`out`)** — 한국 주식인데 60,000원 이상이면서 1군이 아닌 것.
  발굴 풀의 '5만 원대 이하' 기준 밖이라 목록에서 뺀다(대장주로 올릴 근거도 없다).

이 파일이 단일 기준이다. 세 곳이 같은 함수를 쓴다.
  1) 판정 파이프라인 — `pipeline_runner`가 `verdicts.json`의 각 판정에 `tab`을 남긴다.
  2) 앱 데이터 생성 — `sovereign-os/tools/gen_verdicts80.py`가 `out`을 빼고 층을 정한다.
  3) 화면 — `sovereign-os/build.py`가 `out`을 빼고 대장주/발굴 풀 카드를 나눈다.

가격은 판정 시점 현재가(`verdicts.json`의 `price`)다. 화면의 실시간 시세가 60,000원을
넘나들어도 탭은 이 판정 가격으로 고정한다(카드가 탭 사이를 오가면 못 읽는다).
"""
from __future__ import annotations

# 발굴 풀에 싣는 한국 주식의 가격 상한(이 값 미만만). 2026-12-11 사용자 확정.
KR_DISCOVERY_MAX_PRICE = 60_000

LEADER = "leader"
DISCOVERY = "discovery"
OUT = "out"

KR_MARKETS = ("KR", "KOSPI", "KOSDAQ", "KRX")
KR_SUFFIXES = (".KS", ".KQ")


def is_kr(*, market: str | None = None, ticker: str | None = None) -> bool:
    """한국 주식인가 — 시장 표기(KR·KOSPI·KOSDAQ) 또는 티커 표기(.KS·.KQ·6자리 숫자)."""
    mk = str(market or "").strip().upper()
    if mk.startswith("KR") or mk in KR_MARKETS:
        return True
    t = str(ticker or "").strip().upper()
    if t.endswith(KR_SUFFIXES):
        return True
    return len(t) == 6 and t.isdigit()


def _num(value) -> float | None:
    try:
        return float(value) if value is not None else None
    except (TypeError, ValueError):
        return None


def tab(ticker: str, market: str | None, price, *, leader: bool = False,
        core: bool = False) -> str:
    """탭 하나를 고른다 — `leader`(대장주) / `discovery`(발굴 풀) / `out`(어느 탭에도 없음).

    leader: 이미 대장주 층인가(미국 지정 대장주·시총 하한 시드).
    core:   1군 판정인가(verdict_code core70). 한국 대장주 승격 근거다.
    """
    px = _num(price)
    if is_kr(market=market, ticker=ticker):
        if px is not None and px >= KR_DISCOVERY_MAX_PRICE:
            return LEADER if (leader or core) else OUT
        return DISCOVERY
    return LEADER if leader else DISCOVERY


def kr_price_rule_text() -> str:
    """탭 설명에 쓰는 한 줄 기준(화면·문서가 같은 문장을 쓴다)."""
    return ("한국 주식은 5만 원대 이하({:,}원 미만)만 — {:,}원 이상은 1군이면 대장주, 아니면 뺀다"
            .format(KR_DISCOVERY_MAX_PRICE, KR_DISCOVERY_MAX_PRICE))
