# Palantir 연결 기업 데이터셋 (2026-09-29 기준)

파일: `palantir_links.json` (connections 98건 + 미확인 목록 14건). 실제 출처(보도자료·SEC·Army/Navy/NATO 공식·USAspending API)가 있는 것만 넣었습니다. 시장 수치는 Yahoo Finance 2026-09-28 종가입니다. app.js, style.css, body.html, data.js는 건드리지 않았습니다.

## 건수
| 구분 | 전체 | 확인 | 부분확인 |
|---|---|---|---|
| 전체 항목 | 98 | 73 | 25 |
| 기업·단체(정부·기구·SPAC 합계 제외) | 81 | 56 | 25 |
| 그중 기존 그래프에 없는 신규 기업 | 61 | 42 | 19 |
| 정부·기구·합계 항목 | 17 | | |

| 유형 | 전체 | 확인 |
|---|---|---|
| (a) 상업·기술 파트너 | 15 | 15 |
| (b) 방산 프라임·프로그램 파트너 | 23 | 18 |
| (c) 고객(정부·민간) | 25 | 22 |
| (d) 투자·SPAC·JV | 4 | 3 |
| (e) AIP/FedStart·SI 파트너 | 16 | 7 |
| (f) 해외 | 12 | 8 |
| (g) 경쟁·대립 | 3 | 0 (전부 부분확인) |

- 미확인 목록 14건은 JSON의 `unverified_미확인`에 따로 뒀습니다. 예: Hanwha, Samsung, SK, Naver, OpenAI·Scale AI 컨소시엄 합류, Shield AI 지분투자, 과거 SPAC 개별 투자처.
- 신규 42건은 대시보드에 없는 기업 중 `확인`인 것입니다.

## 핵심 신규 이름 (기존 그래프에 없음, 확인)
- **방산**
  - Lockheed Martin: 2022 Aegis·Apollo 협력.
  - L3Harris: 2024 전략 파트너십, TITAN 양산 팀.
  - Northrop Grumman: TITAN 협력. 2026-09 양산 팀 명단에는 없어서 현재 참여는 미확인입니다.
  - General Dynamics: GDLS 파트너, Electric Boat ShipOS 파일럿.
  - Boeing BDS: 2025-09.
  - GE Aerospace: 2026-03.
  - Mercury Systems: 2026-08, Tradewind 자금.
  - Booz Allen: 2024-12.
  - Sierra Nevada, Shield AI: 비상장.
  - BAE, RTX: DCGS-A 경쟁 공동 수주로 `부분확인`입니다. 정식 제휴는 아닙니다.
- **기술·클라우드**
  - Microsoft Azure Government (2024-08).
  - AWS (2024-11).
  - Google Cloud (2026-06-04).
  - Databricks (2025-03).
  - Snowflake (2025-10).
  - Dell (2026-05).
  - Cisco (2026-09, heise 단일 보도).
  - SAP (2026-05).
  - Rackspace, Zeta Global, Lumen.
- **SI·컨설팅**
  - Accenture Federal, Deloitte, PwC.
  - FedStart: Manifest, Hyperscience, KODE Labs 등.
- **고객**
  - 미 정부 라인: Army 100억 달러 EA, Maven(상한 12.75억 달러), Navy ShipOS 4.48억 달러, TITAN 양산 1.27억 달러, ICE 3천만 달러, 국무부·NASA·DFC.
  - 민간: Fannie Mae, The Nuclear Company, McCarthy, Lowe's, USA TODAY Co., Lear, Airbus, Rio Tinto, SOMPO, Cleveland Clinic, Tampa General.
- **한국**
  - HD현대, KT, LIG 디펜스&에어로스페이스, LG CNS, DL E&C, Kolon Benit, Waiker.
  - KT는 2025-03 한국 첫 프리미엄 파트너로 보도됐습니다(한국금융신문). 관계는 확인, 계약 규모는 미확인입니다. 대시보드는 지금 "협의"로 적혀 있어서 이 부분을 고칠 수 있습니다.
  - Hanwha는 제휴 증거가 없어 미확인입니다.
- **일본·영국·NATO**
  - Fujitsu, Sumitomo.
  - 영국 NHS: 최대 3.3억 파운드. 해지 조항 검토 보도가 있습니다.
  - 영국 MOD: 2.406억 파운드 EA.
  - NATO Maven.

## 스크리닝 규칙 적합도
JSON의 각 항목에 `screen` 플래그가 있습니다.
- 규칙: 미국 중심, 방산 필수, 미국 정부 계약 라인 있음, 머스크·Palantir 대립 아님, `확인`.
- "역발상"은 프록시로 봤습니다. 52주 고점 대비 -30% 이하이거나 공매도 15% 이상입니다. "틀린 이유로 욕먹는지"는 판단하지 못했습니다.

**전부 충족한 상장 6곳**

| 종목 | 52주 낙폭 | 공매도 | 정부 계약 라인 | 비고 |
|---|---|---|---|---|
| Centrus (LEU) | -67.8% | 27.7% | DOE HALEU 9억 달러 | 이미 그래프에 있음 |
| Voyager (VOYG) | -35.9% | 19.1% | Golden Dome 8,430만 달러 | 이미 그래프에 있음 |
| HII | -42.8% | 3.5% | ShipOS | 이미 그래프에 있음 |
| **L3Harris (LHX)** | -36.4% | 2.8% | TITAN | 신규 |
| **Mercury Systems (MRCY)** | -36.5% | 9.6% | Tradewind | 신규 |
| **Booz Allen (BAH)** | -30.5% | 6.8% | 국방 프로그램 | 신규 |

- L3Harris, Mercury, Booz Allen은 계약 금액이 미공시이거나 미확인입니다.
- Voyager의 수주액은 보고서 인용값이고 이번에 다시 검증하지 않았습니다.

**방산이고 정부 계약은 있지만 규칙 밖인 곳**
- 낙폭이 -30%에 못 미침: Northrop(-33.6%지만 TITAN 양산 명단에 없어 제외), Lockheed(-22.5%), GD(-15.6%), Boeing(-26.9%), GE(-16.5%).
- 비상장: Anduril, Sierra Nevada, STC, WWT.
- Accenture는 아일랜드 등록이라 미국 중심 기준에 맞지 않습니다.

**제외·플래그 (머스크·Palantir 대립측)**
- Oracle: 이미 그래프에서 제외 플래그.
- Microsoft: Musk v. OpenAI 공동 피고. 2026-05-18 배심원이 기각했고 머스크가 항소 예고했습니다.
- Amazon: Kuiper가 Starlink와 경쟁.
- BigBear.ai, C3.ai, Vannevar: Palantir 경쟁사(2차 출처, `부분확인`).
- OpenAI: 컨소시엄 논의 보도만 있어 미확인 목록에 있습니다.

## 주의
- 대시보드에 이미 있던 Archer, Saronic, Red Cat, LG CNS, Palladyne 등은 기존 출처를 그대로 인용했고 재검증하지 않아 `부분확인`으로 뒀습니다.
- Palantir 10-K에는 전략투자 합계(비상장 지분 1.70억 달러, 상장 지분 2,340만 달러, 투자처와의 상업 계약 총 3.261억 달러)만 나옵니다. Wejo·Sarcos 같은 개별 투자처는 10-K에서 확인하지 못했습니다.
- Wejo는 2023-05 영국 관리절차에 들어갔습니다(SEC 8-K).
- Google, Snowflake 등 일부 상업 파트너는 머스크와의 대립 여부를 따로 검토하지 않았습니다.
- 검색 요약을 근거로 한 항목에는 JSON의 `note`에 표시했습니다. Cisco, FedStart 초기 9개사, Lumen 2억 달러 금액이 그렇습니다.
