# 소버린 OS 자동 발굴·판정 파이프라인

미·한 상장사 전체를 코드로 훑어 **5단계 선점 패턴**과 **하드 컷**을 적용하고, 이전 스냅샷과 달라진 것만 한국어 3~5줄로 뽑는 무인 실행 모듈이다. LLM을 부르지 않는다(토큰 0). 판정은 리서치 기록이며 매수·매도 실행은 하지 않는다.

```
universe_screener.py   상장사 우주 → SPAC·ETF·금융 제외 → 시총·가격·성장률 1차 필터 → 후보
sovereign_scorer.py    후보 재무·공시 문구 → 5단계·보완 4규칙·하드 컷 → 풀매수 가능 / 소액 30% / 관찰 / 제외
pipeline_runner.py     후보 수집 → 판정 → 이전 verdicts.json 비교 → verdicts·feed·report·텔레그램
```

## 규칙 (2026-12-08 확정 + 2026-12-09 적용본)

- **1~5단계**: 거스를 수 없는 판 → 통로·인증 → 시스템화·멀티 플랫폼 → PoR·확정 반복 수주 → 마진 유지·반등 + 무증자 현금흐름 흑자
- **자금**: 1~2단계 관찰 0% · 3단계 끝~4단계 초입 소액 30% · 4단계 후반~5단계 초입 풀매수 가능(35%+35%)
- **보완 4규칙**: ① 순희석(인수 주식·SBC·자사주 상쇄, 주식분할 제외) ② PoR이 없으면 수주잔고·ARR 2연속 증가 ③ 풀매수 35%+35% ④ −50% 초과 하락 시 추가 매수 보류
- **희석 예외(2026-12-11)**: 순희석 30%↑라도 ① 인수 몫 뺀 유기 성장 30%↑ ② 수주잔고 2연속 증가 또는 +20%↑ ③ 현금 여력 4분기↑ 이면 하드 컷 대신 30% 상한(`dilution_growth_funded`). 희석률 자체에는 상한을 두지 않는다(ONDS 160%·유기 성장 64%·잔고 +36%·현금 $820M → 4단계 · 소액 30%, 1군은 GPM·OCF 상한이 막음).
- **하드 컷**: 계속기업 의문 · 단기 부채 대비 현금 부족 · 현금 2분기 미만 · 단일 고객 50%↑ · 순희석 30%↑(성장 목적 예외) · 12개월 자금조달 2회 이상 + 적자 · 락업 20%↑ · ATM 잔여 시총 25%↑ · **소버린 4대 기준 밖(`off_sovereign`)**
- **상한(컷 아님)**: 영업현금흐름 적자 → 70% 금지 / 희석 10~30% → 30% 상한 / ATM 10~25% → 30% 상한 / P/S 50배↑ → 관찰 / 순부채 3배↑ → 30% 상한
- **1군 · 100% 하한 (2026-12-10, SECTOR_MARGIN)**: 아래 셋을 모두 넘어야 `풀매수 가능`. 하나라도 못 넘으면 소액/관찰로 내려간다.
  1. **실제 매출액** — 최근 4분기 합(TTM) → 최근 연간 → 최근 분기 연환산 순으로 `revenue`에 저장. 미국 $1,000만 · 한국 100억 원 미만이거나 모르면 1군 불가(`revenue_too_small`·`revenue_unknown`).
  2. **마진** — 매출총이익률 25% 미만은 1군 불가(`low_margin_core`). 15% 미만이면서 병목 섹터 태그도 없으면 관찰 상한(`low_margin`). 한국은 매출총이익이 없어 영업이익률로 대체하며 문턱을 15%·8%로 낮춘다. 예외는 5단계 + 마진 1년 대비 +5pp + OCF 흑자인 턴어라운드뿐(`gm_turnaround_pp`).
  3. **소버린 병목 섹터·철학** — `sector_tags`가 4대 갈래의 태그(`sovereign_sectors.CATEGORIES`)와 겹치거나, 9축 구간 하한 50↑ + 확인 3축↑이거나, 매출총이익률 40%↑ + 성장 20%↑ + OCF 흑자여야 한다. 셋 다 아니면 `off_sovereign_sector`로 1군 불가. 판정에는 `core_fit`(어느 갈래로 통과했는지)이 남는다.
  4. **소버린 4대 기준(2026-12-11)** — ① 안보·물리 주권(`defense`·`space`·`drones`) ② 디지털 주권(`cyber`·`data_os`) ③ 인프라·제조 병목(`semiconductor`·`simulation`·`ai_infra`·`grid_power`·`materials`) ④ 특이점(`robotics`·`quantum`·`next_energy`·`platform_bio`). 어디에도 해당하지 않거나 `NON_SOVEREIGN`(일반 금융·제약·소비재·전통 제조)이면 `off_sovereign`으로 **제외**된다. 스크리너도 `sovereign_only`(기본 켬)로 태그 없는 종목을 상세 판정 전에 뺀다. 확인 태그는 `core_seed.SEED_SECTOR_TAGS` · `sovereign_sectors.TICKER_TAGS`가 정본이다.

  한국 섹터 태그는 네이버 기업 개요(`corporationSummary`)를 `industry_text`로 붙여 `tag_company`에 넘긴다. 이름만으로는 HD현대일렉트릭 같은 전력기기 기업이 태그를 못 받고, 개요의 '발전·송전·배전'이 `grid_power`를 만든다.

`docs/sovereign-os-tenbagger`의 기존 판정과 같은 값을 재현하도록 회귀 시험을 두었다. OCF 적자는 '제외'가 아니라 '70% 금지'다 — 12-09 판정에서 `KTOS`·`ONDS`·`OUST`가 OCF 적자인데도 소액 30%였기 때문이다.

## 2026-12-11 — 시총 상한 제거 · 핵심 시드 합류 · 데이터 오탐 3건

**사용자 지시**: "차기 텐버거만 찾는 건 아니야." 자동 스캔이 작은 회사만 남기고 이미 1등이 된
소버린·병목 대장주(PLTR·ANET·ISRG·NVDA·ASML·VRT·POWL 등)를 시총 때문에 잘라내던 구조를 고쳤다.

1. **시총 상한 삭제** — `DEFAULT_CFG`의 `max_market_cap`(미 $250억·한 30조)을 `None`으로.
   하한($1.5억·500억 원)만 남는다. 값을 넣으면 그때만 상한이 걸린다(이전 동작 호환).
2. **대형주 몫** — 상한을 없애도 성장률 내림차순 상위 N개만 뽑으면 대형주가 다시 밀린다.
   상세 후보의 1/3(최소 3, 절반 이하)을 **시총 상위**에 먼저 배정하고 나머지를 성장률 순으로 채운다
   (`stats["big_passed"]`에 시총 $250억↑ 통과 수가 남는다 — 상한이 있던 실행에서는 0이었다).
3. **핵심 시드 합류(`core_seed.py`)** — 12-09 107종 전수에서 검증한 본진·소액 핵심군 + 사용자 지정
   대장주를 시총·성장률과 무관하게 **항상 상세 판정**에 넣는다(티커 중복 제거, `seed`·`cap_exempt` 표시).
   우주 목록에 없으면 Nasdaq 프로필·야후 시세로 최소 행을 만들고, 그것도 안 되면 `seed_missing`에 남긴다.
4. **미니앱 두 층** — `core_seed.tier()`: 이름으로 지정한 대장주(PLTR·ANET·ISRG·NVDA·ASML·VRT·POWL)와
   시총 $100억↑ 시드는 `leader`(대장주 탭), 나머지는 `discovery`(발굴 풀 탭).
   한국은 이때 시총과 무관하게 `discovery`였다(사용자가 알테오젠·HD현대일렉트릭·한미반도체를 발굴 풀 예시로 들었다).
   **→ 2026-12-11 탭별 기준 분리로 바뀌었다(아래).**
5. **시드 섹터 태그** — 업종 문자열 정규식이 놓치는 검증 시드(VRT "Industrial Machinery" → 전력·냉각,
   TER "Electrical Products" → 반도체 테스트)는 `SEED_SECTOR_TAGS`의 사람 확인 태그를 정본으로 쓴다
   (`tag_source: "seed_manual"`).

## 2026-12-11 — 탭별 기준 분리 (대장주 vs 발굴 풀 5만 원대 이하)

**사용자 확정**: "탭별로 나뉘어서 기준을 가져가자" → "그래". 단일 기준은 **`tab_policy.py`**다.

| 탭 | 기준 |
|---|---|
| 대장주(`leader`) | **가격 제한 없음** — 미국 대장주(지정·시총 $100억↑ 시드) + **한국 1군 주도주(현재가 6만 원 이상)** |
| 발굴 풀(`discovery`) | **한국 주식은 현재가 60,000원 미만(5만 원대 이하)만** / 미국은 기존대로 대장주 층이 아니면 여기 |
| 어느 탭에도 없음(`out`) | 한국 주식인데 6만 원 이상이면서 1군이 아닌 것 — 발굴 풀에서 뺀다 |

- **`tab_policy.tab(ticker, market, price, leader=, core=)`** 하나만 본다. `core_seed.tier()`는 이 함수에 위임하고,
  `pipeline_runner`가 각 판정에 `tab`을 남겨 `verdicts.json`만으로 탭이 재현된다.
- **이번 적용**: 소버린 4대 안 46종 → **40종**. 6만 원 이상 한국 1군 4종(알테오젠 179,900 · HD현대일렉트릭 529,000 ·
  한미반도체 168,400 · 산일전기 138,300)이 대장주로 올라가고, 6만 원 이상 관찰 6종(효성중공업 · 고려아연 · LG화학 ·
  포스코퓨처엠 · LS ELECTRIC · 한화시스템)은 1군이 아니라 발굴 풀에서 빠졌다. 5만 원대 이하 한국 1군
  HPSP(40,850) · 리노공업(54,300)은 발굴 풀에 남는다.
- 가격은 판정 시점 현재가(`verdicts.json`의 `price`)다. 화면 실시간 시세가 6만 원을 넘나들어도 탭은 고정한다.

### 재판정에서 드러난 데이터 오탐 (같이 고침)

- **단일 고객 오탐** — "X% of revenues … customer" 꼴을 모두 잡던 정규식이 지리·매출 인식 문장을
  단일 고객 50%↑ 하드 컷으로 만들었다. 실측: PLTR "…81% of our revenue from customers in the United States",
  POWL "…transferred to customers over time accounted for 96% of revenues", MTSI "Sales to customers located
  outside the U.S. accounted for 61.9%". 이제 `one/a single/largest customer` 주어가 있는 문장만 센다
  (`sources.customer_concentration`). "no single customer > 10%"는 상한값으로 남긴다.
- **매출총이익 미수집** — `GrossProfit` 태그가 없는 회사(VRT·CDNS·GEV·KTOS·MP)는 영업이익률로 대체돼
  마진이 실제보다 낮게 잡혔다. 이제 `CostOfGoodsAndServicesSold`·`CostOfRevenue`로 **매출 − 매출원가**를
  계산한다(`sources.derive_gross_profit`, `gross_profit_basis`에 계산 여부 표시). VRT 22.8% → 38.1%.
- **20-F 유로 보고(ASML)** — USD만 읽어 매출·마진이 통째로 비었다. 이제 `reporting_unit()`이 보고 통화
  (USD → EUR → KRW)를 고르고, 분기 공시가 없는 외국 기업은 **연간 매출·총이익·영업현금흐름**으로 판정한다
  (`revenue_fy`·`gross_profit_fy`·`ocf_fy`). ASML: €32.7B · +15.6% · GPM 52.8% · OCF €12.7B → 1군.
- **P/S 상한과 성장** — P/S 50배↑를 무조건 관찰로 내리면 매출이 96% 크는 PLTR(P/S 64배)이 대장주 판정에서
  사라진다. 성장 50%↑면 1군을 막지 않고 `valuation_high_growth`("나눠 진입")만 남긴다. P/S 100배↑는 그대로 상한.

### 재판정 결과 (2026-12-11, 통합 102종)

| 시장 | 1군 · 100% |
|---|---|
| 미국 12 | `PLTR` `ANET` `ISRG` `NVDA` `ASML` `VRT` `POWL` `GEV` `CDNS` `TER` `MTSI` `ONTO` |
| 한국 6 | `196170` 알테오젠 · `267260` HD현대일렉트릭 · `042700` 한미반도체 · `403870` HPSP · `058470` 리노공업 · `062040` 산일전기 |

브리프가 요구한 미국 대장주 5종(`PLTR`·`ANET`·`ISRG`·`POWL`·`VRT`)이 모두 1군 · 100%로 올라왔다.

**실측(같은 날 전시장 재스캔, `build_candidates("us", detail_limit=40)`)** — 우주 10,338종, 상한 없음(`cap_upper None`),
시총 $250억↑ 통과 **97종**(상한이 있던 실행에서는 0), 상세 후보 40종에 `MSFT`·`NVDA`·`ASML`·`PLTR`·`ANET`·`GEV`·`ISRG`·`VRT`·`CDNS`·`TER`·`RKLB` 등 22종이 들어왔다.
시드 16종(`ISRG`·`NVDA`·`ASML`·`VRT`·`POWL`·`CDNS`·`TER`·`ONTO`·`MTSI`·`MP`·`KRMN`·`PL`·`ONDS`·`RKLB`·`OUST`·`KTOS`)이 추가 합류했고, `PLTR`·`ANET`은 대형주 몫으로 이미 후보였다.
`--facts-dir`를 추가해 받아 둔 상세 재무(`{market}_{ticker}.json`)로 네트워크 없이 같은 판정을 재현한다.

## 판의 OS · 멀티 Moat 점수 (가산점)

`moat_platform_score`는 **어떤 완성품·경쟁사가 이겨도 그 판이 이 회사를 거쳐 가는지**를 0~100으로 본다.

| 축 | 배점 | 보는 것 |
|---|---|---|
| 다수 고객 동시 공급 | 25 | 최대 고객 비중(50%↑는 이미 하드 컷) |
| 반복·플랫폼 매출 | 20 | 구독·로열티·설치기반·소모품 비중 |
| 매출총이익률 수준 | 25 | 60%↑ 25점 … 15% 미만 2점 |
| 매출총이익률 유지 | 15 | 최근 4분기 유지 |
| 표준·설계 채택 | 15 | 표준·OS·설치기반·디자인윈 확인 |

**이 점수는 판정을 바꾸지 않는다.** 2026-12-10 사용자 정정: "무조건 이거다? 이건 아니지만, 이거면 더 좋다". 압도적 기술을 가진 핵심 부품·하드웨어 기업은 그대로 통과하고, 해자는 ① 후보 정렬 ② `verdicts.json`의 `moat_type`·`moat_label`·`moat_badge` ③ 미니앱 '발굴 풀' 두 갈래 필터(`platform_os` / `core_tech`)에만 쓴다.

## 소스

| 시장 | 우주 | 1차 성장 필터 | 상세 재무 | 공시 본문 |
|---|---|---|---|---|
| 미국 | SEC `company_tickers_exchange` → 막히면 Nasdaq 스크리너 | SEC XBRL `frames`(시장 전체 매출 YoY, 요청 2~4번) | SEC `companyfacts` → 막히면 Nasdaq 재무 API + Yahoo 주식수 | SEC 10-Q/10-K |
| 한국 | 네이버 증권 시총 목록(KOSPI+KOSDAQ 전체) | 상세 재무에서 계산 | 네이버 분기 재무 | DART: `corpCode.xml` ZIP으로 종목코드→고유번호 표를 만들어 `fnlttSinglAcntAll`(영업현금흐름·매출·현금) 조회 |

- SEC는 연락처가 든 `SEC_UA`가 필요하다. 없으면 기본값(깃허브 핸들 메일)을 쓴다.
- `DART_API_KEY`가 없으면 한국 영업현금흐름은 '확인 못 함'으로 남고 70%가 막힌다(30% 이하만 가능).
- **DART 조회 실패 이유를 구분한다.** `company.json`은 `stock_code`를 받지 않으므로(필수 인자는 8자리 `corp_code`) `corpCode.xml` ZIP(`api/corpCode.xml?crtfc_key=…`)을 런에 한 번 받아 `stock_code → corp_code` 표를 만든다(메모리 + 임시파일, 최대 7일). 실패는 `facts["dart"]["status"]`에 원인이 남고 `needs_review`가 그대로 반영한다:
  `key_missing`(키 없음) · `key_invalid`(키 거부 010·011) · `blocked_ip`(012) · `mapping_missing`(표에 종목코드 없음) · `no_data`(013) · `unreachable`(네트워크) · `rate_limited`(020·021) · `maintenance`(800) · `bad_request`(100·101) · `error`(900 등).
  예전처럼 모두 "DART 키 없음"으로 찍히지 않는다(`dart_key_invalid`·`dart_corp_mapping_missing`·`dart_unreachable` 등으로 나뉜다).
- 연결(CFS) 재무가 없는 회사는 별도(OFS)로 한 번 더 본다. 보고서는 최신 누적치부터 시도한다(올해 3분기 보고서 → 사업보고서 → 반기 → 1분기 → 작년 사업보고서).
- 네트워크 응답은 `automation/sovereign/.cache/`에 캐시한다(기본 6시간, 시험에서는 네트워크를 쓰지 않는다). DART 응답은 키가 URL에 실리므로 디스크에 캐시하지 않고, 파싱한 고유번호 표만 `dart_corpcode.json`(키 없음)으로 남긴다.

## 감사 후속 4~6번 (2026-12-10, 철학 전수조사 §6)

**4. gov·network 연결.** 공시 스캔이 잡은 PoR 매칭 문구는 stage 판정 뒤에 버리지
않고 `facts["gov_evidence"]`(`por_verified`·`por_signals`·서식·접수일·원문 URL)로
남긴다. philosophy gov 축이 이걸 먼저 본다. network 축은 대시보드 N8 스냅샷
`data/network_n8.json`(티커 키, 110종)을 `network_n8.py`로 읽어
`facts["network_n8"]`에 붙인다. N8≥75 확인, 그 미만 부분확인, 그래프 밖(outside)·
파일에 없음이면 `not_computed`다. 스냅샷 생성기는 `scripts/dump_network_n8.js`
(대시보드 `src/app.js` netAccessAll을 그대로 쓴다). 스냅샷 값은 교차검증 파이썬
재구현으로 생성하고 `src/scores_snapshot.json`의 n8과 대조했다(129/132종 반올림 후
일치, 3종은 0.5pt 차이 — pdyn·coinbase·united, 축 판정에는 영향 없음).
현행 80종 중 그래프에 있는 종목은 12종이고, 그중 8종이 계산된다(전부 부분확인,
N8 18~74), 4종(AEHR·AUR·CRCL·FLY)은 그래프 밖이라 `not_computed`로 남는다.
나머지 4축(secret·para·lead·ai)은 여전히 `not_computed`다.

**5. 수주잔고·단일 고객·ATM 추출.** 미국 10-Q/10-K 본문 스캔(`scan_filing_text`)이
`backlog_usd`(잔고·RPO 문구 근처 첫 금액 + 스니펫)·`atm_remaining`(ATM 잔여 한도
문구 근처 금액 + 스니펫)을 뽑고, 단일 고객은 "accounted for X% of revenues"형
문구를 추가했다. SEC XBRL에서는 RPO 태그(`RemainingPerformanceObligation` 등)로
`backlog_series` 시계열을 만든다. 태그·문구가 없는 회사는 빈 값으로 남는다
(0으로 채우지 않는다). 본문 1건 금액은 증가율을 못 재므로 stage·dur 긍정 근거에는
쓰지 않고 "잔고가 공시됐다"는 확인 여부와 ATM 하드 컷·상한에만 쓴다.
한국 수주잔고는 DART 재무 API에 숫자 항목이 없어 본문 추출이 안 된다.
다음 실행의 `run_meta.coverage`에 backlog·고객·ATM 확인 종 수가 남는다.
기준(2026-12-10 판정): backlog_unknown 80/80 · 단일 고객 미공시 72/80 ·
ATM 미확인 24/80.

**6. 한국 출처 링크.** `fetch_kr_facts`가 한국 판정마다 `sources`를 붙인다.
DART 키·매핑이 있으면 최근 공시 최대 3건의 원문 링크
(`dart.fss.or.kr/dsaf001/main.do?rcpNo=…`, `dart_latest_disclosures`)를,
없으면 네이버 증권 종목 페이지를 폴백으로 붙인다(라벨에 출처를 적어 구분).
기준(2026-12-10 판정): 한국 출처 0/40종. 다음 실행부터 `run_meta.coverage`의
`kr_sources_dart`·`kr_sources_any`로 측정된다.

## 실행

```bash
# 재판정(받아 둔 facts로 네트워크 없이)
python3 -m automation.sovereign.pipeline_runner --market us --facts-dir .facts \
  --candidates-in .unified/screener_us.json --overlay sovereign-os-tenbagger/auto/verified_facts.json

# 시험 (네트워크 없음)
python3 -m pytest automation/sovereign/tests -q

# 미국 후보 발굴 + 판정 (예: 로보틱스·우주·전력망·보안·AI 인프라)
python3 -m automation.sovereign.pipeline_runner --market us --limit 40 \
  --sectors robotics,space,grid_power,cyber,ai_infra

# 한국
DART_API_KEY=... python3 -m automation.sovereign.pipeline_runner --market kr --limit 40

# 이전 스냅샷과 비교 + 텔레그램
TELEGRAM_BOT_TOKEN=<env> TELEGRAM_CHAT_ID=... \
python3 -m automation.sovereign.pipeline_runner --market us --telegram
```

`--previous`를 주지 않으면 같은 폴더의 `verdicts.json`(직전 실행)과 비교한다. 한 시장만 실행해도 다른 시장 판정은 지워지지 않는다.

## 출력

`sovereign-os-tenbagger/auto/`

| 파일 | 내용 |
|---|---|
| `verdicts.json` | 종목별 단계·판정·자금 계획·근거·하드 컷·상한·검토 필요·`moat_type`·`moat_label` |
| `feed.json` | 미니앱용 요약(풀매수/소액/관찰/제외, 가점 배지, 종목 카드) |
| `screener_{market}.json` | 1차 필터 통계와 후보 목록 |
| `report_YYYY-MM-DD.md` | 텔레그램·미니앱에 그대로 쓰는 3~5줄 |
| `verified_facts.json` | 사람이 1차 출처로 확인한 값(영업현금흐름·고객 비중·락업). 확인한 값만 넣는다 |
| `baseline_20261209.json` | 12-09 사람 판정표. diff 기준 스냅샷 |

`verdicts.json`에서 시장별 실행 기록은 `by_market.us`·`by_market.kr`에 각각 남는다(그 시장의 `universe`·`run_meta`·`run_summary`·`diff`·`report`). 최상위 `market`·`universe`·`run_meta`는 **마지막으로 돈 시장**의 값이고, `summary`·`verdicts`는 두 시장을 합친 것이다. 두 시장이 같은 파일을 차례로 쓰므로, 최상위만 두면 뒤에 돈 한국 실행이 미국의 `universe.partial`·`run_meta`를 지운다(2026-12-10 결함). 예전 단일 시장 형식의 파일은 그 시장 칸으로 옮겨 담는다.

`verdicts.json` 종목 객체의 핵심 칸:

```json
{"ticker":"ONDS","stage":4,"phase":"4-early","verdict":"소액 선점 30%",
 "tranches":[{"pct":30,"status":"buy"}],
 "moat_type":"core_tech","moat_label":"핵심 기술·부품 (고객 비중 미공시 · GM 21%)",
 "moat":{"score":43,"label":"부품·고객 분산","confidence":0.6},
 "hard_cuts":[],"caps":[{"code":"ocf_negative"}],
 "needs_review":[{"code":"filing_text_unread","label":"공시 본문 미확인"}],
 "evidence":[...],"sector_tags":["robotics","defense"],
 "revenue":{"ttm":298255000.0,"currency":"USD","basis":"TTM(최근 4분기)","as_of":"2026-09-30","yoy":3.11},
 "core_fit":{"sector_fit":false,"philosophy_fit":false,"margin_growth_fit":false,"routes":[]},
 "philosophy":{"status":"computed","confirmed_count":3,"score":31.2,"interval_lower":20.0,"interval_upper":85.0}}
```

## 한계 (2026-12-10 드라이런에서 확인)

1. **이 실행 환경에서는 SEC가 403**(Undeclared Automated Tool)이다. 그래서 드라이런은 SEC `frames`/`companyfacts` 대신 Nasdaq 재무 API와 Yahoo 주식수로 돌았다. GitHub Actions에서는 SEC 경로를 먼저 시도하고, 막히면 같은 폴백을 쓴다. 성장률 지도(`frames`)가 없을 때는 시총·업종으로 후보를 좁힌 **부분 스캔**이 된다.
2. **공시 본문 스캔은 SEC가 열려야** 계속기업·PoR·단일 고객·ATM 잔여를 자동으로 잡는다. 막히면 `verified_facts.json`의 사람 확인값만 쓰이고 `needs_review`에 남는다.
3. **DART 키가 없으면** 한국 영업현금흐름이 비어 70% 판정이 불가능하다. 키가 있어도 실패하면 이제 이유가 나뉘어 남는다(`dart_key_invalid`·`dart_corp_mapping_missing` 등).
4. `LAES`는 80% 희석을 하드 컷으로 본다(사람 12-09 판정은 '관찰'). 자동 규칙이 더 보수적인 사례이며, 인수·성장 목적이 1차 공시로 확인되면 `verified_facts.json`에 근거를 넣어 30% 상한으로 풀 수 있다.
5. 시총·가격은 마지막 조회 시점 값이다. 분기 재무는 최근 4~6분기만 받는다.

## 무인 실행

워크플로는 **설치돼 있다**: `.github/workflows/sovereign-auto-pipeline.yml`(정본).
`docs/sovereign-auto-pipeline.yml.draft`는 같은 내용의 거울이다(정본·거울 관계라
잡 정의는 같다. 잡 정의를 고칠 때는 두 파일을 함께 고칠 것).
**참고**: 이 PR에서 정본 파일의 헤더("초안" 문구)를 고치려 했으나 GitHub App에
`workflows` 쓰기 권한이 없어 403으로 막혔다. 정본 헤더는 소유자가 직접 고쳐야
한다(거울 파일의 헤더는 이 PR에서 고쳤다). App 권한이 없는 한 워크플로 파일은
사람이 직접 고치는 것이 기존 방식이다.
주 1회(월 07:30 KST) 미국·한국을 돌려 `verdicts.json`·`feed.json`·`report`를
커밋하고 PR을 연다. PR 머지는 사용자가 직접 한다(기존 분업 규칙).

- **실행 증거**: 2026-12-10 수동 실행이 PR #112를 만들었다(커밋 2건, 미국 40종·한국
  40종). 정기 스케줄(월 07:30 KST)로 돈 적은 아직 없다. 다음 정기 실행은
  2026-12-14(월) 07:30 KST다.
- **실행 전 소유자 확인 사항(저장소 설정이라 코드로 확인할 수 없다)**:
  ① Settings → Secrets and variables → Actions에 `DART_API_KEY`·`SEC_UA`가 있는지.
  ② Settings → Actions → General → Workflow permissions에서 'Allow GitHub Actions
  to create and approve pull requests'가 켜져 있는지(꺼져 있으면 PR 생성이 실패하고
  데이터만 브랜치에 올라간다).
- **DART 간접 증거**: 2026-12-10 실행의 한국 판정 40종 중 확인한 1종은
  `facts_source`에 `dart`가 있고 영업현금흐름이 들어 있다. 다만 DART 키의 존재·유효기간은
  저장소 밖 설정이라 이 저장소만으로는 단정할 수 없다. 키가 없거나 거부되면 한국
  영업현금흐름이 '확인 못 함'이 되고 `needs_review`에 `dart_key_missing`·
  `dart_key_invalid` 등으로 남는다.
- **데이터-코드 어긋남 주의**: `main`의 `verdicts.json`은 2026-12-10 14:00 KST 생성,
  `rules_version`이 `2026-12-08+2026-12-09`라 #114 머지(15:31 KST) 이전 코드로
  만들어졌다. 다음 실행이 돌아야 #114의 밸류에이션 극단 티어·청산 검토와 이 PR의
  `philosophy`·`evidence_thin`·`analyst_target` 필드가 데이터에 들어간다.
  그전까지는 데이터가 코드를 따라오지 못한 상태다. 자세한 감사 결과는
  `docs/sovereign-chain-status.md`를 볼 것.

- **같은 날 재실행**: 그날 브랜치(`automation/sovereign-YYYYMMDD`)가 원격에 있으면 `git fetch`로 받아 그 위에 커밋을 얹는다(부모가 원격 브랜치라 push는 fast-forward). 열려 있는 PR이 있으면 본문만 갱신되어 PR 하나로 그날 결과가 최신이 된다. 예전처럼 고정 브랜치명 때문에 `git push`가 거부되지 않는다.
- **PR 생성 실패를 삼키지 않는다**: `gh pr create`가 실패하면(예: Actions에 PR 생성 권한이 꺼짐) `|| true`로 초록불을 만들지 않고, 브랜치는 이미 올라갔다는 사실과 함께 무엇을 켜야 하는지 로그·Step summary에 남기고 잡을 실패로 끝낸다.

## 2026-12-10 드라이런 결과 (실제 데이터)

| 시장 | 우주 | 상세 판정 | 풀매수 | 소액 | 관찰 | 제외 |
|---|---|---|---|---|---|---|
| 미국 | 7,329 (SPAC 642·ETF/펀드 130·금융 423·워런트 737 제외) | 8 | 3 (`ANET`·`POWL`·`TER`) | 3 (`ONDS`·`OUST`·`EIX`) | 1 (`SARO`) | 1 (`KRMN`) |
| 한국 | 4,328 (SPAC 66·ETF 1,188·우선주 109 제외) | 14 | 4 (`HPSP`·`리노공업`·`HD현대일렉트릭`·`산일전기`) | 1 (`제주반도체`) | 8 | 1 (`파두`) |

- 12-09 사람 판정과 겹치는 11종은 **11종 모두 같은 판정**이 나왔다(`ONDS` 소액, `KRMN` 제외, `OUST` 소액, `POWL`·`TER`·`ANET` 풀매수, 한국 4종 풀매수·`파두` 제외).
- 새로 잡힌 후보: `EIX`(전력 유틸리티, 순부채 상한), `SARO`(항공엔진 정비), `제주반도체`(소액 30%).
- 이 환경은 SEC가 403이라 미국 성장률 지도(`frames`)가 비었다. 그래서 시총·업종으로 40곳을 좁힌 **부분 스캔**이며, Actions에서는 SEC 경로가 먼저 돈다.
- 시험: `python3 -m pytest automation/sovereign/tests -q` → **50 passed**.
