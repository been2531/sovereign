# -*- coding: utf-8 -*-
"""소버린 핵심 시드 — 자동 발굴의 시총 상한·성장률 순위에서 잘리지 않고 항상 판정하는 검증 핵심군.

왜 필요한가 (2026-12-11 사용자 지시)
- 자동 스크리너는 '차기 텐버거'를 찾으려고 작은 회사를 훑는다. 그래서 이미 1등이 된
  대형 소버린·병목 기업(PLTR·ANET·ISRG·NVDA·ASML·VRT·POWL 등)은 시총 상한($250억)과
  성장률 순 상위 컷에서 빠졌다.
- 시총 상한은 스크리너에서 없앴다(2026-12-11 `universe_screener.DEFAULT_CFG`).
  그래도 성장률 내림차순 상위 N개만 상세 판정하면 대형주는 다시 밀리므로,
  ① 상세 후보의 일부를 시총 상위에 배정하고 ② 이 파일의 시드 목록은 필터·상한과
  무관하게 항상 상세 판정에 넣는다(중복은 티커로 제거).

두 층
- `CORE_SEED`: 12-09 통합 전수(107종)에서 검증한 본진·소액 핵심군 + 사용자가 지정한
  대장주. 시총·성장률과 무관하게 항상 판정한다.
- `LEADER_TIER`: 그중 '이미 산업을 제패한' 대장주. 사용자가 이름으로 지정한 종목과
  시총 하한(미국 $100억)을 넘는 시드를 한 묶음으로 본다. 미니앱 '대장주' 탭은 이 층과
  한국 1군 주도주를, '발굴 풀' 탭은 나머지를 보여준다.

탭별 기준(2026-12-11 사용자 확정 — 단일 기준은 `tab_policy.py`)
- 대장주: 가격 제한 없음. 미국 대장주(지정·시총 하한) + 한국 1군 주도주.
- 발굴 풀: 한국 주식은 현재가 60,000원 미만(5만 원대 이하)만.
- 한국 주식이 60,000원 이상인데 1군이 아니면 어느 탭에도 싣지 않는다.
"""
from __future__ import annotations

from . import tab_policy

# 사용자가 '대장주'로 이름을 지정한 종목 — 시총과 무관하게 항상 대장주 층이다.
# (POWL은 시총 약 $61억이라 시총 하한만으로는 대장주 층에 못 들어간다.)
NAMED_LEADERS = ("PLTR", "ANET", "ISRG", "NVDA", "ASML", "VRT", "POWL")

# 시총 하한(대장주 층). 원화는 원 단위.
# 한국은 시총 하한을 두지 않는다 — 한국의 대장주 승격 근거는 시총이 아니라
# '1군 판정 + 현재가 60,000원 이상'이다(tab_policy.py, 2026-12-11 사용자 확정).
# 알테오젠·HD현대일렉트릭·한미반도체·산일전기가 이 기준으로 대장주 탭에 올라간다.
LEADER_MIN_MCAP = {"US": 10_000_000_000, "KR": None}

# 검증 핵심 시드 — 12-09 107종 전수(본진 70%·소액 30%)와 12-10 자동 판정에서
# 사람이 확인한 종목. 티커는 시장 표기 그대로다(한국은 6자리 코드).
CORE_SEED = {
    "US": [
        # 대장주(지정 + 시총 하한)
        "PLTR", "ANET", "ISRG", "NVDA", "ASML", "VRT", "POWL", "GEV", "CDNS", "TER",
        # 검증 본진·소액 핵심군
        "ONTO", "MTSI", "MP", "KRMN", "PL", "ONDS", "RKLB", "OUST", "KTOS",
    ],
    "KR": [
        # HPSP · 리노공업 · 산일전기 · HD현대일렉트릭 (12-09 본진) + 알테오젠(플랫폼 바이오)
        "403870", "058470", "062040", "267260", "196170",
    ],
}

# 사람이 확인한 병목 섹터 태그(시드 전용).
# 업종 문자열 하나로 태그를 만드는 정규식은 너무 거칠어, 검증한 핵심군의 사업을
# 놓치거나(예: VRT "Industrial Machinery" → 전력·냉각인데 태그 없음) 잘못 붙인다
# (예: TER "Electrical Products" → 반도체 테스트인데 grid_power).
# 12-09 107종 전수 판정의 사업 설명으로 확인한 값만 적는다. 여기 있는 시드는
# 이 태그를 정본으로 쓰고(tag_source="seed_manual"), 없는 시드는 정규식을 그대로 쓴다.
SEED_SECTOR_TAGS = {
    "PLTR": ("ai_infra", "cyber"),          # 데이터·AI 운영 플랫폼(정부·산업)
    "ANET": ("ai_infra",),                  # 데이터센터 네트워크 스위치
    "ISRG": ("robotics",),                  # 수술 로봇
    "NVDA": ("semiconductor", "ai_infra"),  # AI 가속기
    "ASML": ("semiconductor",),             # 노광 장비
    "VRT": ("grid_power", "ai_infra"),      # 데이터센터 전력·냉각
    "POWL": ("grid_power",),                # 배전반·전력 장비
    "GEV": ("grid_power",),                 # 발전·전력망
    "CDNS": ("simulation", "semiconductor"),  # EDA·설계 소프트웨어
    "TER": ("semiconductor",),              # 반도체 테스트
    "ONTO": ("semiconductor",),             # 반도체 계측
    "MTSI": ("semiconductor",),             # RF·광 통신 반도체
    "MP": ("defense", "grid_power", "materials"),  # 희토류 자석(국방·전동기·핵심 광물)
    "KRMN": ("defense", "space"),           # 미사일·우주 발사체 부품
    "PL": ("space",),                       # 위성 영상
    "ONDS": ("defense", "robotics"),        # 무인기·자율 시스템
    "RKLB": ("space", "defense"),           # 발사체·위성
    "OUST": ("robotics",),                  # 라이다 센서
    "KTOS": ("defense", "space"),           # 방산·무인기
    "403870": ("semiconductor",),           # HPSP 고압 수소 어닐
    "058470": ("semiconductor",),           # 리노공업 테스트 소켓
    "062040": ("grid_power",),              # 산일전기 변압기
    "267260": ("grid_power",),              # HD현대일렉트릭 전력기기
    "196170": ("platform_bio",),            # 알테오젠 ALT-B4 피하 제형 플랫폼
}


def seed_tags(ticker: str) -> tuple[str, ...]:
    return tuple(SEED_SECTOR_TAGS.get(str(ticker or ""), ()))


SEED_SOURCE = {
    "PLTR": "107종 본진", "ANET": "107종 본진", "ISRG": "107종 본진", "POWL": "107종 본진",
    "VRT": "107종 본진", "GEV": "107종 본진", "CDNS": "107종 본진", "TER": "107종 본진",
    "ONTO": "107종 본진", "MTSI": "107종 본진", "KTOS": "107종 소액", "MP": "107종 소액",
    "PL": "107종 소액", "RKLB": "107종 소액", "ONDS": "107종 소액", "OUST": "107종 소액",
    "KRMN": "107종 관찰", "NVDA": "사용자 지정 대장주", "ASML": "사용자 지정 대장주",
    "403870": "107종 본진", "058470": "107종 소액", "062040": "107종 본진",
    "267260": "107종 본진",
}


def _mk(market: str) -> str:
    return str(market or "us").lower()[:2]


def seeds(market: str) -> list[str]:
    """시장별 시드 티커(중복 제거, 순서 유지)."""
    mk = "KR" if _mk(market) == "kr" else "US"
    out: list[str] = []
    for t in CORE_SEED.get(mk, []):
        if t not in out:
            out.append(t)
    return out


def is_seed(ticker: str, market: str) -> bool:
    return str(ticker or "").upper() in {t.upper() for t in seeds(market)} or \
        str(ticker or "") in set(seeds(market))


def is_leader(ticker: str, market: str, market_cap: float | None) -> bool:
    """대장주 층인가 — 지정 대장주이거나 시총 하한을 넘는 시드."""
    t = str(ticker or "")
    if t.upper() in NAMED_LEADERS or t in NAMED_LEADERS:
        return True
    if not is_seed(t, market):
        return False
    mc = market_cap
    try:
        mc = float(mc) if mc is not None else None
    except (TypeError, ValueError):
        mc = None
    if mc is None:
        return False
    mk = "KR" if _mk(market) == "kr" else "US"
    floor = LEADER_MIN_MCAP[mk]
    return floor is not None and mc >= floor


def tier(ticker: str, market: str, market_cap: float | None, price=None,
         group: str | None = None) -> str:
    """미니앱 탭 분류 — leader(대장주) / discovery(발굴 풀) / out(어느 탭에도 없음).

    미국: 지정 대장주·시총 $100억↑ 시드는 leader, 나머지는 discovery(가격 무관).
    한국: 1군(`core70`)이고 현재가 60,000원 이상이면 leader, 60,000원 미만이면 discovery,
          60,000원 이상인데 1군이 아니면 out.
    기준은 `tab_policy.py` 하나만 본다.
    """
    return tab_policy.tab(ticker, market, price,
                          leader=is_leader(ticker, market, market_cap),
                          core=str(group or "") in ("core70", "core"))
