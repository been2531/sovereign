# -*- coding: utf-8 -*-
"""소버린 4대·병목 섹터 기준 (2026-12-11 사용자 확정).

발굴 풀은 '차기 병목 후보'만 담는다. 아래 네 갈래 중 하나에 들어야 하고,
어디에도 안 들어가면 자동 판정에서 `off_sovereign`으로 제외한다.

1) 안보·물리 주권  — 방산 · 위성/우주 · 드론/무인체계
2) 디지털 주권      — 사이버보안 · 데이터/의사결정 OS
3) 인프라·제조 병목 — AI/반도체 장비·소재 · 전력망/변압기/냉각 · 핵심 광물/희토류
4) 특이점           — 판을 뒤집는 플랫폼·차세대 기술(로보틱스·양자·차세대 에너지·플랫폼 바이오).
                      알테오젠처럼 플랫폼 특이점이 확인된 경우만 허용하고, 일반 제약·일반 금융·
                      소비재·전통 제조는 넣지 않는다.

분류는 섹터 태그가 한다(`universe_screener.SECTOR_RX` + 시드·확인 태그). 태그가 없거나
`NON_SOVEREIGN`에 사유와 함께 적힌 종목은 비소버린이다. 표에 적는 값은 사람이 사업 내용을
확인한 것만 넣는다(정규식이 놓친 곳은 `TICKER_TAGS`, 잘못 붙은 곳은 `NON_SOVEREIGN`).
"""
from __future__ import annotations

import re

# 갈래 → (표시 이름, 태그)
CATEGORIES = {
    "security": ("안보·물리 주권", ("defense", "space", "drones")),
    "digital": ("디지털 주권", ("cyber", "data_os")),
    "infra": ("인프라·제조 병목", ("semiconductor", "simulation", "ai_infra", "grid_power", "materials")),
    "singularity": ("특이점", ("robotics", "quantum", "next_energy", "platform_bio")),
}

TAG_TO_CATEGORY = {tag: cat for cat, (_label, tags) in CATEGORIES.items() for tag in tags}
SOVEREIGN_TAGS = tuple(TAG_TO_CATEGORY)

CATEGORY_LABEL = {cat: label for cat, (label, _tags) in CATEGORIES.items()}

# 태그 보정 — 정규식이 못 잡은 종목. 사업을 확인한 근거를 함께 적는다.
TICKER_TAGS = {
    # 한국
    "196170": ("platform_bio",),   # 알테오젠 — ALT-B4(정맥→피하 제형) 플랫폼 기술이전·로열티
    "010130": ("materials",),      # 고려아연 — 아연·연·인듐 등 핵심 광물 제련
    "003670": ("materials",),      # 포스코퓨처엠 — 양극재·음극재 소재
    "051910": ("materials",),      # LG화학 — 배터리 소재(양극재)
    # 미국
    "LUNR": ("space",),            # Intuitive Machines — 달 착륙선(CLPS)
    "IONQ": ("quantum",),          # IonQ — 이온 트랩 양자컴퓨터
    "STDN": ("next_energy",),      # Standard Nuclear — TRISO 핵연료
    "AUR": ("robotics",),          # Aurora — 자율주행 트럭(무인체계)
    "CRSP": ("platform_bio",),     # CRISPR Therapeutics — 유전자 편집 플랫폼
    "RXRX": ("platform_bio",),     # Recursion — AI 신약 탐색 플랫폼
    "ZYME": ("platform_bio",),     # Zymeworks — 이중항체 엔지니어링 플랫폼(기술이전)
    "MP": ("materials",),          # MP Materials — 희토류 자석(기존 defense·grid_power에 추가)
    # 병목 대장주(2026-12-12) — 이름에 반도체가 없어 정규식이 놓치던 종목.
    # 사업 확인: 메모리(SNDK 낸드·MU D램/낸드·005930/000660 메모리 부문),
    # CPU·파운드리 전환(INTC), 네트워크·커스텀 ASIC(AVGO), CPU·GPU(AMD).
    # 삼성전자·SK하이닉스는 회사 전체가 아니라 메모리 부문이 병목이라
    # 병목 등급을 붙일 때 부문 비중을 병기해야 한다(docs/bottleneck-tracking.md).
    "SNDK": ("semiconductor",),     # Sandisk — 낸드 플래시
    "MU": ("semiconductor",),       # Micron — D램·낸드
    "INTC": ("semiconductor",),     # Intel — CPU·파운드리(병목 후보로 추적)
    "AVGO": ("semiconductor", "ai_infra"),  # Broadcom — 네트워크·커스텀 AI ASIC
    "AMD": ("semiconductor", "ai_infra"),   # AMD — CPU·AI GPU
    "005930": ("semiconductor",),   # 삼성전자 — 메모리 부문 병목
    "000660": ("semiconductor",),   # SK하이닉스 — HBM·D램
}

# 비소버린 — 태그가 붙어도 4대 기준의 사업이 아니다(사업 내용 확인, 2026-12-11).
# 값은 사유다. 발굴 풀 카드에는 이 사유가 그대로 '약점'에 남는다.
NON_SOVEREIGN = {
    # ── KR: 금융·리츠·소비재·전통 제조 ──────────────────────────
    "000810": "보험(삼성화재) — 일반 금융",
    "006800": "증권(미래에셋) — 일반 금융",
    "024110": "은행(기업은행) — 일반 금융",
    "138040": "금융지주(메리츠) — 일반 금융",
    "316140": "금융지주(우리금융) — 일반 금융",
    "377190": "리츠(디앤디플랫폼리츠) — 부동산 임대",
    "005490": "철강(POSCO홀딩스) — 전통 제조",
    "010950": "정유(S-Oil) — 전통 제조",
    "096770": "정유 중심(SK이노베이션) — 전통 제조",
    "329180": "조선(HD현대중공업) — 전통 제조",
    "042660": "조선(한화오션) — 전통 제조",
    "009540": "조선 지주(HD한국조선해양) — 전통 제조",
    "010140": "조선(삼성중공업) — 전통 제조",
    "028050": "플랜트 EPC(삼성E&A) — 전통 제조",
    "381970": "자동차(KG모빌리티) — 전통 제조",
    "086280": "물류(현대글로비스) — 운송",
    "033780": "소비재(KT&G) — 담배",
    "035720": "소비자 인터넷 플랫폼(카카오) — 비병목",
    "035420": "소비자 인터넷(NAVER) — 비병목",
    "017670": "통신(SK텔레콤) — 비병목",
    "066570": "가전(LG전자) — 전통 제조",
    "003550": "지주회사(LG) — 비병목",
    "267250": "지주회사(HD현대) — 비병목",
    "180640": "지주회사(한진칼) — 비병목",
    "018260": "IT 서비스(삼성SDS) — 비병목",
    "307950": "IT 서비스(현대오토에버) — 비병목",
    "137310": "체외진단(에스디바이오센서) — 일반 바이오",
    "011200": "해운(HMM) — 운송",
    # ── US: 금융·소비재·전통 제조·일반 제약 ─────────────────────
    "CRCL": "스테이블코인 발행(Circle) — 일반 금융",
    "PRG": "소비자 할부금융(PROG) — 일반 금융",
    "WHLRL": "REIT(Wheeler) — 부동산 임대",
    "DJTWW": "워런트(TMTG) — 파생증권",
    "RHLD": "지주회사(Resolute) — 비병목",
    "WS": "철강(Worthington Steel) — 전통 제조",
    "HYLN": "파워트레인(Hyliion) — 전통 부품",
    "IREN": "비트코인 채굴·데이터센터 임대(IREN) — 병목 부품·장비 아님",
    "APLD": "데이터센터 임대(Applied Digital) — 병목 부품·장비 아님",
    "EROC": "사업 확인 불가(ERock) — 비소버린",
    "FRNM": "진단(Freenome) — 일반 바이오",
    "PTGX": "신약 개발(Protagonist) — 일반 제약",
    "KROS": "신약 개발(Keros) — 일반 제약",
    "NUVB": "신약 개발(Nuvation Bio) — 일반 제약",
    "AGIO": "신약 개발(Agios) — 일반 제약",
    "BBIO": "신약 개발(BridgeBio) — 일반 제약",
    "CYTK": "신약 개발(Cytokinetics) — 일반 제약",
    "LQDA": "신약 개발(Liquidia) — 일반 제약",
    "XNCR": "신약 개발(Xencor) — 일반 제약",
    "NAMSW": "신약 개발(NewAmsterdam) — 일반 제약",
    "FDMT": "신약 개발(4D Molecular) — 일반 제약",
    "BCYC": "신약 개발(Bicycle) — 일반 제약",
    "ALEC": "신약 개발(Alector) — 일반 제약",
    "NRIX": "신약 개발(Nurix) — 일반 제약",
    "PGEN": "신약 개발(Precigen) — 일반 제약",
    "PRME": "신약 개발(Prime Medicine) — 일반 제약",
    "URGN": "신약 개발(UroGen) — 일반 제약",
    "PLSE": "의료기기(Pulse Biosciences) — 일반 의료",
}

# 이름만으로 확실한 한국 금융·리츠 — 스크리너 1차 필터에도 넣는다.
NON_SOVEREIGN_NAME_RX = re.compile(
    r"증권|금융지주|은행|보험|화재|생명보험|리츠|자산운용|캐피탈|저축은행|스팩", re.I)


def tags_for(ticker: str, tags=()) -> tuple[str, ...]:
    """기존 태그 + 확인 태그(중복 제거, 순서 유지)."""
    out = []
    for t in list(tags or ()) + list(TICKER_TAGS.get(str(ticker or "").upper(), ())):
        if t and t not in out:
            out.append(t)
    return tuple(out)


def categories(tags=(), name: str = "") -> list[str]:
    """태그가 속한 갈래(정렬). 하나도 없으면 빈 목록."""
    if name and NON_SOVEREIGN_NAME_RX.search(name):
        return []
    cats = {TAG_TO_CATEGORY[t] for t in (tags or ()) if t in TAG_TO_CATEGORY}
    return [c for c in CATEGORIES if c in cats]


def classify(ticker: str, tags=(), name: str = "") -> tuple[list[str], str | None]:
    """(갈래 목록, 비소버린 사유). 갈래가 있으면 사유는 None."""
    key = str(ticker or "").upper()
    if key in NON_SOVEREIGN:
        return [], NON_SOVEREIGN[key]
    cats = categories(tags_for(key, tags), name)
    if not cats:
        return [], "소버린 4대 기준 태그 없음(안보·디지털·인프라·특이점 밖)"
    return cats, None


def is_sovereign(ticker: str, tags=(), name: str = "") -> bool:
    return bool(classify(ticker, tags, name)[0])


def label(cat: str) -> str:
    return CATEGORY_LABEL.get(cat, cat)
