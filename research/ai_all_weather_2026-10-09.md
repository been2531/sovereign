# AI가 세져도, 쉬어도 들고 갈 기업 (AI 전천후 보유 후보) — 2026-10-09

질문(사용자): "앞으로 AI가 강해질수록 혹은 조금 주춤거리더라도 계속 가져가야만 하는 그런 기업은? 엄청 디테일하게."
두 시나리오:
- **A (가속)**: AI 사용량(추론·토큰·에이전트)이 계속 폭증하고 투자도 계속 늘어남.
- **B (쉼)**: 하이퍼스케일러 설비투자가 1~2년 소화 국면(동결~감소).

규칙(레포 철학): 독점=해자, 숨은 플랫폼, 상장사만, 인수 희석은 감점 아님 / ATM·자금조달 희석은 감점, 원자재 사이클·평범한 메가캡 이야기는 약함.
라벨: **FACT**(출처 숫자) / **INFERENCE**(근거로부터 추론) / **ASSUMPTION**(검증 안 된 전제). 모든 웹 출처 접속일 2026-10-09.
보조 자료: 주가 = Yahoo Finance(yfinance) 수정종가 2014-01~2026-10-08, 스크립트·원표 `/workspace/research/allweather/` (`episodes_long.csv`, `fund.json`, `info.csv`, `scores_final.csv`). 연간 매출 = SEC XBRL companyfacts (`https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json`).

---
## 0. 결론 먼저 (INFERENCE, 아래 근거 기반)

| 군 | 종목 | B 버팀(0~10) | A 수혜(0~10) | 한 줄 이유 | 가장 약한 전제 |
|---|---|---|---|---|---|
| **1군** | TSMC | 7.5 | 9 | AI 칩이 GPU든 TPU·ASIC이든 CPU든 거의 다 여기서 만듦(파운드리 72.5%) | 대만 지정학 리스크가 "가격에 이미 반영돼 있다"는 전제 |
| **1군** | ASML | 8.5 | 7 | EUV 유일 공급자 + 매출 ~30%가 설치 장비 서비스·업그레이드 | 중국 국산 DUV·메모리 설비투자 둔화가 2027~28 주문을 깎지 않는다 |
| **1군** | 알파벳 | 9 | 8.5 | 검색 현금 + 클라우드(+82%) + 자체 TPU. 쉬면 설비투자 줄어 현금이 늘고, 세지면 클라우드·TPU가 큼 | 챗봇이 검색 광고를 잠식하지 않는다 |
| **1군** | 케이던스 | 8.5 | 6 | 칩 설계 소프트웨어 2강(약 30%), 매출 79% 반복, 2016~2025 매출 한 해도 안 꺾임 | AI 설계 자동화가 좌석 단가를 깎지 않는다 |
| **1군(사업 기준)** | 팔란티어 | 7 | 9 | 정부(+90%)와 미국 기업(+149%) 둘 다, 순현금·무부채. 단 주가는 전천후 아님 | 매출 약 60배(EV/S)라는 밸류를 실적이 계속 정당화한다 |

- 2군(상황 따라 보유): 엔비디아, 브로드컴, 마이크로소프트, 아마존, 클라우드플레어(1군 대기), 크라우드스트라이크·팔로알토, KLA, 시놉시스, Arm, GE버노바, 스페이스X, 아리스타.
- 함정(쉬면 크게 깨짐): SK하이닉스·마이크론(메모리 사이클), 네비우스·코어위브·오라클(빚·희석으로 짓는 AI 인프라), 버티브·HD현대일렉트릭(설비투자 그대로 따라감), 테슬라(AI 기대가 매출보다 앞섬).
- 지금 포트: 팔란티어 = 1군(사업), 엔비디아 = 2군 맨 위(A에선 최고, B에선 -50%대 하락 이력), 스페이스X = 2군(스타링크가 받쳐 줌, AI 부문은 적자), 네비우스 = 함정(B에서 가장 약함 + **2026년 2분기 ATM $2.8B 사용** → 레포 성장 규칙상 감점 대상).

차트: `/workspace/research/ai_all_weather_2026-10-09.png` (x=B 버팀, y=A 수혜, 파랑=1군).

---
## 1. 지금 판의 상태 (FACT)

- 4대 하이퍼스케일러 2026 설비투자 가이던스 합계 $720~745B(아마존 ~$220B, 알파벳 $195~205B, 메타 $130~145B, MS ~$175B). 1월 $640B+에서 7월 $735B+로 6개월 새 +14%. 2분기 실제 ~$172B(+77% y/y). — Platformonomics 2026-07 https://platformonomics.com/2026/07/follow-the-capex-q2-2026-scoreboard/ , MLQ https://mlq.ai/news/big-techs-2026-capex-range-reaches-720-billion-to-745-billion/
- MS CFO: 설비투자의 약 2/3가 GPU·CPU 같은 단기 자산이며 "수요가 바뀌면 그 부분을 늦추면 된다"(=시나리오 B가 오면 가장 먼저 잘리는 건 칩·서버 구매). — MS FY26 Q4 콜 2026-07-29 https://stockanalysis.com/stocks/msft/transcripts/647770-q4-2026/
- 시나리오 B의 예고편 두 번이 이미 있었음:
  1. **2025-10-29→2026-03-30 (QQQ -12.0%)**: "AI가 소프트웨어를 먹는다(SaaSpocalypse)" — Anthropic Claude Cowork 플러그인(2026-01-30) 뒤 S&P 소프트웨어·서비스 지수 01-12~02-23 -25%. CNBC 2026-02-04 https://www.cnbc.com/2026/02/04/software-stocks-plunge-us-ai-disruption.html , DeepLearning.AI https://www.deeplearning.ai/the-batch/claude-cowork-plugins-trigger-a-saas-stock-selloff-but-partnerships-lead-to-slight-rebound . MS는 2008년 이후 최악의 분기(설비투자 대비 수익·OpenAI 의존 우려). CNBC 2026-03-31 https://www.cnbc.com/2026/03/31/microsofts-stock-closes-worst-quarter-since-2008-financial-crisis.html
  2. **2026-06-02→07-29 (QQQ -11.2%)**: 메모리·AI 반도체 급락. SK하이닉스 사상 최대 2분기 실적에도 기대 미달 + CXMT 상장(첫날 +466%)·중국 DUV 소식 → KOSPI 7월 약 -30%, 07-28 하루 -10.84%. Reuters 2026-07-28 https://www.reuters.com/world/asia-pacific/south-koreas-kospi-drops-7-global-chipmaker-selloff-deepens-2026-07-28/ , Herald 비즈 https://biz.heraldcorp.com/article/10824325 , UPI 2026-07-30 https://www.upi.com/Top_News/World-News/2026/07/30/SKhynix-record-earningss-stock-falls/6621785408055/
- INFERENCE: B 시나리오의 위협은 두 갈래다. (a) 설비투자 쉼 → 칩·메모리·장비·전력설비 주문 급감. (b) 역설적으로 A(AI가 너무 셈) → 좌석형 소프트웨어 잠식. **진짜 전천후는 (a)와 (b)를 둘 다 피하는 곳.**

## 2. 과거 침체 때 실제 매출 (FACT, SEC XBRL 연간 매출에서 계산)

| 종목 | 침체 연도 매출 변화 | 비고 |
|---|---|---|
| ASML | 2019 +8.0%, 2022 +13.8%, 2023 +30.2%, 2024 +2.5% | 반도체 침체기에도 안 꺾임 (CIK0000937966) |
| TSMC | 2019 +3.7%, 2023 -4.5% (NT$) | 2022~23 재고조정에도 한 자릿수 (CIK0001046179) |
| 케이던스 | 2016~2025 매년 증가 (1.82→5.30 $B) | (CIK0000813672) |
| 시놉시스 | FY2017~2025 매년 증가 (2.72→7.05 $B) | (CIK0000883241) |
| KLA | FY2019 +13%, FY2024 -6.6% | (CIK0000319201) |
| 엔비디아 | FY2023(2022 침체) 26.91→26.97 $B, 사실상 0% | 그때는 게임 비중이 컸음. 지금은 데이터센터가 매출의 92%(89.0/96.2) (CIK0001045810) |
| 브로드컴 | FY2019 +8.4%, FY2023 +7.9% | (CIK0001730168) |
| 마이크론 | FY2019 -23.0%, FY2023 -49.5% | 메모리 사이클 (CIK0000723125) |
| SK하이닉스 | 2023 영업손실 -7.73조원 | SK하이닉스 뉴스룸 https://news.skhynix.com/en/sk-hynix-reports-fourth-quarter-2023-financial-results/ |
| 램리서치 / AMAT | FY2019 -12.9% / -12.5%, 램 FY2024 -14.5% | 장비 사이클 |
| MS·팔란티어·크라우드·팔로알토·클라우드플레어 | 2019~2025 매년 증가 | 반복 매출 |
| 아리스타 / 버티브 | 2020 -3.7% / -1.4% | |
| 테슬라 | 2025 -2.9% (97.69→94.83 $B) | (CIK0001318605) |

## 3. 주가가 침체 구간에 한 일 (FACT, 구간 시작→끝 수익률 %, Yahoo 수정종가)

| | 2015-16 | 2018 하반기 | 2022 | 2025 관세 | 2025-26 AI 의심 | 2026 여름 | 딥시크일 2025-01-27 |
|---|---|---|---|---|---|---|---|
| QQQ | -10.8 | -16.4 | -35.1 | -22.8 | -12.0 | -11.2 | -2.9 |
| SOXX | -19.7 | -23.6 | -43.9 | -32.7 | +0.3 | -23.1 | -7.8 |
| TSMC(ADR) | -8.2 | -6.7 | -47.5 | -29.4 | +4.3 | -15.9 | -13.3 |
| ASML | -24.5 | -28.3 | -55.4 | -20.1 | +17.3 | -9.0 | -5.7 |
| 알파벳 | +28.2 | -13.2 | -35.2 | -21.8 | -0.3 | -6.9 | -4.2 |
| 케이던스 | +6.3 | -6.7 | -21.6 | -15.5 | -20.7 | -20.1 | -9.6 |
| 팔란티어 | – | – | -64.8 | -31.0 | -30.8 | -19.2 | -4.5 |
| 엔비디아 | +12.6 | -50.6 | -65.9 | -30.8 | -20.2 | -14.6 | -17.0 |
| 브로드컴 | -4.4 | -5.9 | -22.6 | -31.6 | -23.7 | -23.0 | -17.4 |
| MS | +4.2 | -5.8 | -33.0 | -14.3 | -33.4 | -11.5 | -2.1 |
| KLA | +8.3 | -28.8 | -37.0 | -22.4 | +12.3 | -16.8 | -6.3 |
| 크라우드 | – | – | -43.3 | -27.8 | -30.3 | -6.7 | -0.3 |
| 팔로알토 | -17.5 | -18.8 | -12.4 | -25.7 | -28.9 | +5.7 | +0.9 |
| 클라우드플레어 | – | – | -78.3 | -39.3 | -14.4 | -0.8 | +1.1 |
| GE버노바 | – | – | – | -23.5 | +41.6 | -7.1 | -21.5 |
| SK하이닉스 | -41.0 | -33.9 | -12.5 | -21.9 | +56.9 | -40.6 | – |
| 마이크론 | -66.6 | -50.6 | -36.1 | -37.1 | +42.1 | -30.5 | -11.7 |
| 네비우스 | – | – | – | -55.3 | -26.3 | -43.1 | -37.4 |
| 오라클 | -20.5 | -9.1 | -30.4 | -31.4 | -49.4 | -51.7 | -13.8 |
| 버티브 | – | – | -62.1 | -41.6 | +17.6 | -33.3 | -29.9 |
| 스페이스X | – | – | – | – | – | -30.1 | – |
- 구간: 2015-05-01→2016-02-11, 2018-06-01→12-24, 2021-11-19→2022-10-14, 2025-02-19→04-08, 2025-10-29→2026-03-30, 2026-06-02→07-29. 원표: `allweather/episodes_long.csv`.
- 읽는 법(INFERENCE): **두 번의 AI 의심 구간을 둘 다 시장보다 잘 버틴 건 ASML, TSMC, 알파벳, KLA, GE버노바뿐.** 소프트웨어(케이던스·MS·팔란티어·크라우드)는 "AI가 세지는" 공포 때 맞았고, 메모리·인프라(하이닉스·마이크론·네비우스·버티브)는 "AI가 쉬는" 공포 때 맞았다. 가격은 결과일 뿐 근거가 아니라 보조로만 씀(채점 B4 2점 만점).

---
## 4. 채점 기준 (명시적 루브릭, 점수는 INFERENCE)

- **B 버팀 (10)** = B1 반복·설치기반 매출(0~3) + B2 과거 침체 때 매출(0~3) + B3 재무: 순현금·FCF(0~2, ATM·대규모 증자 시 0) + B4 AI 의심 2구간 주가(0~2, 보조).
- **A 수혜 (10)** = A1 매출이 '짓는 돈'이 아니라 '쓰는 양'(추론·토큰·에이전트)에 연동(0~4) + A2 지금 AI 성장 실적(0~3) + A3 병목 점유·대체 불가(0~3).
- **1군 조건**: B≥7, A≥6, 그리고 (A3=3 대체 불가 병목 또는 A1=4 사용량 직결). **함정**: B≤4 또는 B3=0(빚·희석으로 버팀).
- 전 종목 세부 점수: `allweather/scores_final.csv`.

---
## 5. 1군 상세

### 5.1 TSMC (레포: 56.4 궤도 WEAK) — B 7.5 / A 9
- FACT: 2026 2분기 순수 파운드리 점유율 72.5%(2위 삼성 5.9%). TrendForce 2026-09-09 https://www.trendforce.com/presscenter/news/20260909-13225.html
- FACT: 2Q26 매출 NT$1.27조(+36% y/y), HPC 66%, 7nm 이하 77%, 총마진 67.7%. 2026 매출 성장 "40% 약간 초과"(달러), 설비투자 $60~64B로 상향. 3Q26 가이던스 $44.6~45.8B. TSMC 2026-07-16 https://www.sec.gov/Archives/edgar/data/1046179/000104617926000451/a2q26e_withguidancexfinal.htm , 콜 https://www.fool.com/earnings/call-transcripts/2026/07/16/tsm-tsm-q2-2026-earnings-call-transcript/
- FACT(회사 발언): "에이전트 AI로 데이터센터 CPU 역할이 커진다… x86이든 Arm이든 RISC-V든 거의 다 우리 고객." (같은 콜)
- 시나리오 B: 2023 매출 -4.5%가 최근 최악(FACT). 스마트폰 22% 등 비AI 매출이 받쳐 줌. 순현금(INFERENCE: yfinance 현금 NT$3.5조 vs 부채 NT$1.07조).
- 시나리오 A: 엔비디아가 이기든 TPU·트레이니엄·브로드컴 ASIC이 이기든 웨이퍼는 TSMC(INFERENCE). → **"누가 이기는지 몰라도 되는" 유일한 자리.**
- 리스크: 대만 지정학, 북미 고객 78%(FACT, 같은 보고서), 해외 공장 마진 희석(FACT, 회사 언급). 가장 약한 전제: 지정학 리스크가 할인으로 이미 반영(ASSUMPTION; 측정 불가).
- 레포 대비: 56.4 WEAK는 이 프레임에서 과소평가로 보임(INFERENCE). 증명 칸 보강 필요.

### 5.2 ASML (레포: 65.6 궤도 PASS) — B 8.5 / A 7
- FACT: 상업용 EUV 장비 유일 제조사. ASML 제품 페이지 https://www.asml.com/en/products/euv-lithography-systems , FT 2026-01-21(“Why neither Asia nor the US has produced a rival to ASML”) https://www.soitec.com/docs/default-source/press-news---articles-de-presse/january---26/why-neither-asia-nor-the-us-has-produced-a-rival-to-asml---financial-times---21-01-2026.pdf
- FACT: 2Q26 매출 €9.33B 중 설치기반(서비스·업그레이드) €2.76B(약 30%). 2026 가이던스 €43~45B(2025 €32.67B 대비 +32~38%), 설치기반 +30% 이상, 2027 EUV 생산능력 +30% 계획, 중국 약 20%. ASML 2026-07-15 https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/pressreleasefinancialresul.htm , 콜 https://ourbrand.asml.com/asset/1fd3908a-0381-47b5-9b69-a3094f656651/2026_07_15-ASML-Transcript-investor-call-Q2-2026.pdf
- 시나리오 B: 2019·2022·2023 반도체 침체에도 매출 증가(FACT §2). 두 AI 의심 구간 주가 +17.3% / -9.0%(FACT §3). 장비가 쉬어도 설치 대수가 늘수록 서비스 매출은 쌓임(INFERENCE).
- 시나리오 A: 시스템 매출 로직 51%/메모리 49%(FACT 2Q26) — AI가 세질수록 첨단 로직·HBM용 DRAM 모두 EUV 층수 증가(INFERENCE).
- 리스크: 7월 중국 국산 침지 DUV 소식으로 반도체 급락(FACT, Herald). 메모리 비중 49%라 메모리 설비투자 사이클에 노출. 가장 약한 전제: 중국 DUV·메모리 설비투자 둔화가 2027~28 주문을 의미 있게 깎지 않는다.
- 레포 대비: 65.6 PASS 유지·상향 검토. 가격 비대칭도 이미 확인(이전 리포트 asymmetric_capture).

### 5.3 알파벳 (레포: 없음) — B 9 / A 8.5
- FACT: 2Q26 구글 클라우드 매출 $24.8B(+82%), 클라우드 백로그 $514B(분기 +$50B 이상), 고객 데이터센터에 납품한 TPU 시스템 매출 인식 시작(대부분 2027). 검색 매출 $63.3B(+17%), AI Mode 월 10억 명 이상, 영업이익 $40.8B(+30%). 2026 설비투자 $195~205B. 알파벳 2026-07 https://www.sec.gov/Archives/edgar/data/1652044/000165204426000066/googexhibit991q22026.htm , https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/
- 시나리오 B: 설비투자가 쉬면 그 돈이 바로 FCF로 돌아옴(INFERENCE; 2025 OCF $164.7B vs 설비투자 $91.5B, SEC). 검색 광고는 AI 투자 사이클과 별개. 2025-26 AI 의심 구간 -0.3%(QQQ -12.0), 2026 여름 -6.9%(QQQ -11.2)(FACT).
- 시나리오 A: 엔비디아 말고 실제로 돌아가는 유일한 대규모 대안 칩(TPU) + 자체 모델(Gemini) + 클라우드 판매 — 토큰이 늘수록 직접 매출(INFERENCE). 2차 추정으로 2026 AI 가속기 매출 중 TPU 6~8%(신뢰 낮음, https://presenc.ai/research/ai-chip-market-share-2026).
- 철학 메모: 메가캡이라 성장 칸 규칙상 제외, 코어 후보로만. TPU+DeepMind는 "한 줄로 설명 안 되는 숨은 플랫폼" 성격 있음(INFERENCE).
- 가장 약한 전제: 챗봇·에이전트가 검색 광고 클릭을 잠식하지 않는다(현재 +17%로 반증 없음, 하지만 A 시나리오의 핵심 위협). 반독점 판결도 열려 있음(이번에 미조사).

### 5.4 케이던스 (레포: 없음) — B 8.5 / A 6
- FACT: EDA 점유율(2024) 시놉시스 31%·케이던스 30%·지멘스 13%. TrendForce 2025-06-02 https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/
- FACT: 2Q26 매출 $1.584B(+24%), 백로그 사상 최대 $8.1B, 반복 매출 78%(TTM 79%), 2026 가이던스 $6.26~6.34B(+18~20%), 영업현금 약 $2B. 케이던스 2026-07-27 https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm
- FACT: 2016~2025 연매출 한 해도 감소 없음(SEC). 2015-16 반도체 침체 주가 +6.3%, 2022 -21.6%(QQQ -35.1).
- 시나리오 A: 엔비디아·브로드컴·구글·아마존 자체칩 등 설계 건수가 늘수록 툴·검증·IP 사용 증가(INFERENCE). 다만 매출이 토큰 수에 직접 연동되진 않음 → A1 1.5점.
- 약점(FACT §3): 두 AI 의심 구간 모두 -20%대(소프트웨어로 묶여 맞음). 1년 수익 0%, 선행 PER 36(yfinance).
- 가장 약한 전제: AI 설계 에이전트가 엔지니어 좌석 수를 줄여 매출 단가를 깎지 않는다(검증 안 됨). 중국 매출 비중 최신치: 미확인(이번에 미수집).

### 5.5 팔란티어 (레포: 99.8 코어 PASS, 잠금) — B 7 / A 9 (사업 기준)
- FACT: 2Q26 매출 성장 +93%, 미국 기업 $764M(+149%), 미국 정부 $809M(+90%), 정부 전체 $990M(+79%), RPO $4.9B(+103%). 2026 매출 가이던스 $8.150~8.158B(+82%), 미국 기업 $3.424B 이상(+134%). 팔란티어 2026-08-03 https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm
- FACT: 순현금(현금 약 $9.4B, 부채 약 $0.2B, yfinance), 2019~2025 매출 매년 증가(SEC).
- 시나리오 B: AI 칩을 사는 쪽이 아니라 AI를 "업무에 쓰게 하는" 쪽이라 설비투자 쉼과 직접 연동이 약함. 정부 매출이 절반 넘게 받쳐 줌(INFERENCE).
- 시나리오 A: 에이전트가 늘수록 기업 데이터·권한·결정 계층(온톨로지)에 대한 수요 증가(INFERENCE). 반대 위협: AI 연구소(Anthropic 관리형 에이전트)가 이 층을 우회한다는 우려로 4월 사흘간 -17%. 24/7 Wall St 2026-04-10 https://247wallst.com/investing/2026/04/10/palantir-is-down-17-in-three-days-inside-the-selloff-that-has-the-ai-platform-king-reeling/
- **주가는 전천후가 아님**(FACT): 2년 큰 하락 구간 4번 모두 QQQ보다 더 빠짐(이전 리포트), 1년 최대 낙폭 -48%, 2026 상반기 -34% 밸류 리셋. https://www.fool.com/investing/2026/07/03/palantirs-business-is-booming-so-why-has-the-stock/
- 가장 약한 전제: 매출 약 60배 밸류(INFERENCE: 시총 $478B ÷ 2026 가이던스 $8.15B ≈ 59배)를 실적이 계속 정당화한다. 사업은 1군, 비중은 "빠질 때 더 빠지는" 성격을 감안해야 함.

---
## 6. 2군 (상황 따라 보유) — 짧게

| 종목 | 레포 | B/A | 핵심 FACT | 왜 1군이 아닌가 / 약한 전제 |
|---|---|---|---|---|
| **엔비디아** | 99.7 코어 | 4.5/10 | Q2 FY27 매출 $96.2B, 데이터센터 $89.0B(+117%), Q3 가이던스 $108B(중국 0 가정), 하이퍼스케일러 ~$49B / 그 외 ~$40B. https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2027/default.aspx | A에선 최고 수혜. 하지만 매출 92%가 데이터센터 = 설비투자 그 자체. 2018 -51%, 2022 -66%, 딥시크일 -17%(FACT). 약한 전제: "쉼이 와도 추론 수요가 칩 구매 감소를 메운다". |
| **브로드컴** | 50.1 관찰 | 6/8 | Q3 FY26 매출 $29.6B(+86%), AI 반도체 $16.7B(+221%), 인프라 SW $8.8B, Q4 가이던스 AI $21.7B / 총 $34.8B. 고객 구글·Anthropic·OpenAI·메타. https://www.sec.gov/Archives/edgar/data/1730168/000173016826000076/avgo-08022026x8kxex99.htm | 맞춤 칩은 추론이 커질수록 유리(INFERENCE). 하지만 AI 비중 ~62%로 급상승, 고객 소수 집중, 순부채, AI 의심 2구간 모두 -23%. 레포 50.1은 이 프레임에선 낮아 보임. |
| **마이크로소프트** | 없음 | 8/6.5 | Azure +43%(다음 분기 ~45% 가이던스), 상업 RPO $678B(+84%), OpenAI 제외 +25%, 클라우드 매출 약 90%가 프런티어 모델 회사 외 고객. https://stockanalysis.com/stocks/msft/transcripts/647770-q4-2026/ | 사업은 전천후에 가깝지만 백로그 상당 부분이 OpenAI(INFERENCE: RPO 성장 대부분이 OpenAI), 2025-26 -33%로 "AI가 세지면 오피스가 맞는다" 공포에 취약. |
| **아마존** | 63.8 궤도 | 6/7 | AWS $42.2B(+36.7%), 백로그 $496B, 자체칩 연환산 $25B+. https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Second-Quarter-Results/ | TTM 설비투자 $173B > 영업현금 $161B(SEC) → FCF 거의 0. 쉼이 오면 오히려 좋아지지만 지금은 재무 버팀이 얇음. |
| **클라우드플레어** (1군 대기) | 53 관찰 WEAK | 8/8 | 2Q26 매출 $696M(+36%), 순유지율 120%, 네트워크 트래픽 절반 이상이 비인간(AI 에이전트). https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-second-quarter-2026-financial-results/ | 숫자상 1군 자리. 막는 구멍 하나: 에이전트 트래픽이 실제 매출로 얼마나 바뀌는지 미공개(Workers 매출 미공개), GAAP 적자, 선행 PER ~200. |
| **크라우드스트라이크** | 없음 | 8.5/5.5 | ARR $5.84B(+25%), 순신규 ARR +51%. https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-reports-second-quarter-fiscal-year-2027-financial | 보안 지출은 AI 설비투자와 무관해서 B는 강함. A 연동은 추론(에이전트=새 공격면, INFERENCE)이고 병목 독점은 아님(MS·팔로알토 경쟁). |
| **팔로알토** | 없음 | 8.5/5.5 | 차세대 보안 ARR $9.10B(+63%, CyberArk 인수 포함), FY27 매출 $14.10~14.20B 가이던스. https://www.prnewswire.com/news-releases/palo-alto-networks-reports-fiscal-fourth-quarter-and-fiscal-year-2026-financial-results-302866744.html | 크라우드와 같은 논리. 통합자형이라 숨은 플랫폼 성격은 약함. 유기 성장률은 미확인. |
| **KLA** | 없음 | 7.5/6 | FY26 4Q 매출 $3.66B(+15%), 서비스 $820M(약 22%, 80%가 계약), 공정관리 2위의 약 6배(회사 주장). https://ir.kla.com/sec-filings/all-sec-filings/content/0000319201-26-000024/exhibit991earningsrelease7.htm | 사실상 1군 근접. 장비 사이클 노출(FY24 -6.6%). 6배는 회사 주장. |
| **시놉시스** | 55 궤도 WEAK | 7.5/5.5 | Q3 FY26 매출 $2.477B(+42%, Ansys 포함), EDA +8.5%, IP +11%, 중국 10%. https://www.sec.gov/Archives/edgar/data/883241/000119312526368620/d157153dex991.htm | EDA 2강이지만 Ansys 인수 순부채, IP 부진 이력, 3년 주가 +4%. 케이던스가 더 깔끔. |
| **Arm** | 없음 | 6.5/6.5 | 로열티 $715M(+22%, 매출 55.5%), 데이터센터 로열티 2배 이상(금액 미공개). https://newsroom.arm.com/news/arm-q1-fye27-results | 선행 PER ~90, AI 의심·여름 구간 -20%/-44%. |
| **GE버노바** | 42.8 관찰 | 6/6 | 가스터빈 백로그+슬롯 116GW, 2031년 예약 중, 전력화 백로그 $40.6B. https://www.gevernova.com/news/articles/ge-vernova-releases-second-quarter-2026-financial-results | 전력은 진짜 병목(A). 하지만 신규 20GW 중 18GW가 확정 주문이 아닌 슬롯 예약(FACT) → 쉼이 오면 전환율이 약한 고리. 숨은 플랫폼 아님. |
| **스페이스X** | 99.9 코어 | 6/7.5 | 2Q26 매출 $7.8B(+92%), 스타링크 $4.29B·가입 1,200만, AI 부문(xAI) 매출 $2.56B·영업손실 -$1.26B, 순손실 -$541M. https://www.reuters.com/business/media-telecom/view-spacexs-first-quarterly-results-public-company-beat-expectations-ai-costs-2026-08-04/ | B를 받치는 건 AI가 아니라 스타링크·발사(INFERENCE). AI 부문은 A에서만 의미. 상장 4개월이라 침체 이력 없음, 여름 구간 -30%. |
| **아리스타** | 없음 | 5.5/7 | 2Q26 $3.036B(+37.7%), 2026 가이던스 $12.6B, 10% 이상 고객 2곳. https://www.sec.gov/Archives/edgar/data/1596532/000159653226000174/ex991q226-earningsrelease.htm | 고객 집중 + 설비투자 직결. |

## 7. 함정 (AI 승자처럼 보이지만 쉬면 깨짐)

| 종목 | 레포 | B/A | FACT | 왜 함정인가 (INFERENCE) |
|---|---|---|---|---|
| SK하이닉스 | 68.5 궤도 | 3/7 | 2Q26 매출 79.3조·영업이익 60.5조(76%), HBM 점유 50%(Counterpoint 2Q26). 2023 영업손실 -7.73조. https://news.skhynix.com/en/q2-2026-business-results/ , https://www.ctol.digital/news/hbm-market-shift-samsung-rises-hynix-lead-narrows/ | 사상 최대 실적에도 7월 말 사흘간 -14.7%·-9.6%·-5.6%(UPI). 메모리는 공급(CXMT·삼성 33%) 늘면 가격이 꺾이는 구조. 마진 76%는 사이클 정점 신호일 수 있음. |
| 마이크론 | 57.5 궤도 | 3/6.5 | FY23 매출 -49.5%(SEC), 최근 분기 $41.5B. | 같은 이유. |
| 네비우스 (포트 성장칸) | 62 궤도 | 1/7 | 2Q26 매출 $582M, ARR $3.0B, 분기 설비투자 ~$5.7B, 2026 설비투자 $20~25B, **ATM으로 1,270만 주 매도·$2.8B 조달(2026-06-30까지)**. 주주서한 https://assets.nebius.com/assets/a6ecfd85-a6cb-4967-8ef7-9a25bd261f9c/SHLQ226.pdf (원문 확인) | 쉼이 오면 GPU 임대료·가동률이 먼저 꺾이고, 돈은 ATM·부채로 조달 중. 레포 risk 문구는 "희석 가능성 열려 있음/미확인" 상태 → **ATM 사실로 업데이트 필요(성장 규칙상 감점)**. |
| 코어위브 | 40.1 관찰 | 1.5/6.5 | 2Q26 매출 $2.575B, 이자비용 $640M, 순손실 -$626M, 고객 3곳 36/26/10%. https://www.sec.gov/Archives/edgar/data/1769628/000176962826000362/coreweave2q26earningspress.htm | 빚으로 짓는 GPU 임대. |
| 오라클 | 45.9 관찰 | 3.5/7 | Q1 FY27 FCF -$5.4B, 부채 $125.3B, $20B 증자, RPO $664B. https://www.cnbc.com/2026/09/10/oracle-orcl-q1-earnings-report-2027.html | AI 의심·여름 두 구간 모두 약 -50%. 대규모 증자 = 자금조달 희석. |
| 버티브 | 56.2 궤도 | 4/6.5 | 2026 가이던스 $13.8~14.2B(유기 +30~32%), 4Q25 수주 +252%·북투빌 2.9배. https://www.sec.gov/Archives/edgar/data/1674101/000162828026050323/q22026exhibit991vrt07292026.htm , https://btw.media/en/vertiv-ai-infrastructure-capacity-execution-record | 데이터센터 공사 속도를 그대로 따라감. 2022 -62%, 여름 -33%. |
| HD현대일렉트릭 | 없음 | 4/5.5 | 2Q26 영업이익률 25.1%, 수주잔고 $8.49B(북미 69%). https://www.thebell.co.kr/front/newsview.asp?key=202607281615396760104339 | 변압기 부족은 진짜지만 정점 마진, 여름 -41%, 1년 -7%. |
| 테슬라 | 71.8 궤도 | 4.5/4 | 2Q26 영업이익 $398M(-57%), 2026 설비투자 $25B+, 로보택시 7개 도시. https://www.sec.gov/Archives/edgar/data/1318605/000162828026049213/exhibit991.htm | AI 수혜가 아니라 AI에 돈을 쓰는 쪽. 2025 매출 -2.9%. AI 성과는 아직 매출로 미확인. |

---
## 8. 지금 포트 판정 (INFERENCE)

| 종목 | 칸 | 이 프레임 판정 | 한 줄 |
|---|---|---|---|
| 팔란티어 | 코어(잠금) | **1군(사업)** | 사업은 둘 다 버팀. 주가는 큰 하락 때 시장보다 더 빠지는 성격이라 비중을 더 올릴 때는 밸류 확인이 먼저. |
| 엔비디아 | 코어 | **2군 맨 위** | A에선 최고. B가 오면 2018·2022처럼 -50~66% 가능. "계속 들고 갈 것"은 맞지만 "전천후"는 아님. |
| 스페이스X | 코어 | **2군** | AI 쉼에도 스타링크가 받쳐 줌. AI 부문은 적자라 A에서만 플러스. 상장 이력 4개월. |
| 네비우스 | 성장 **(슬롯 비움, 2026-10-09)** | **함정** | B에서 가장 약함(FCF -, ATM $2.8B). 성장 게이트 WEAK·Final 56·fin=2 → 성장 칸에서 제외(강제 채움 없음). |
| 옵션 4종 | 옵션 | 해당 없음 | 옵션 칸은 원래 고베타·이벤트형이라 이 프레임 적용 안 함. |

- 코어 3개 중 B 시나리오에서 확실히 버티는 건 팔란티어(사업)뿐이고, 셋 다 주가 기준으론 큰 하락 때 약함(INFERENCE, §3·이전 리포트). 지금 포트엔 **"AI가 쉬어도 버티는 축"(TSMC·ASML·알파벳·EDA)이 비어 있음.**

## 9. 레포 비교 / 추가 제안

- 레포에 있고 이 프레임에서 **과소평가로 보이는** 종목: TSMC(56.4 WEAK), 브로드컴(50.1 관찰), 클라우드플레어(53 관찰 WEAK). → 증명 칸 근거 보강 후 재채점 권장.
- 레포에 있고 **과대평가 위험**: SK하이닉스(68.5 궤도), 테슬라(71.8 궤도), 버티브(56.2 궤도), 네비우스(62 궤도, ATM 미반영).
- **레포에 없어서 추가·채점할 종목** (우선순위 순):
  1. 알파벳 (1군, 코어 후보만)
  2. 케이던스 (1군)
  3. 크라우드스트라이크
  4. KLA
  5. 마이크로소프트 (코어 후보만)
  6. 팔로알토
  7. Arm
  8. (선택) HD현대일렉트릭·LS일렉트릭·효성중공업 — 한국 전력기기. 이번엔 가격 데이터만 봤고 근거 미수집.

## 10. 가장 약한 전제와 다음 조사 (weakest-assumption)

| 유지 후보 | 다음에 꼭 확인할 단 하나 | 다음 행동 |
|---|---|---|
| TSMC | 2nm·CoWoS 가격 인상이 해외 공장 마진 희석을 덮는지 (다음 3Q26 실적, 날짜 미확인) | RESEARCH_AGAIN |
| ASML | 2027 주문 중 메모리·중국 비중 (다음 3Q26 실적의 수주, 날짜 미확인) | RESEARCH_AGAIN |
| 알파벳 | 검색 유료 클릭 수·단가 추이 (10-Q) | RESEARCH_AGAIN |
| 케이던스 | 중국 매출 비중·좌석 대비 사용량 과금 전환 | RESEARCH_AGAIN |
| 팔란티어 | 미국 기업 순유지율·고객당 매출이 Anthropic 등 랩 진입 뒤에도 유지되는지 | RESEARCH_AGAIN |
| 클라우드플레어(대기) | 에이전트 트래픽 → Workers·AI 매출 공개 수치 | RESEARCH_AGAIN |

## 11. 근거 공백 (순위를 흔들 수 있는 것)
- AI 가속기 점유율(엔비디아 70~85%, TPU 6~8%)은 블로그 수준 2차 추정 → 신뢰 낮음, 점수엔 거의 안 씀.
- 클라우드플레어 Workers, Arm 데이터센터 로열티 금액은 회사가 미공개.
- 케이던스 중국 비중, 팔로알토 유기 성장률, GE버노바 서비스 매출 비중은 이번에 미수집.
- 스페이스X·GE버노바·네비우스는 상장 이력이 짧아 B2(과거 침체 매출)를 판단할 수 없음 → 1점 이하 처리.
- yfinance 밸류(PER·EV/S)는 통화 혼재 오류가 있음(ASML EV/S 등). 참고로만 사용.
- 가격 구간은 6개뿐이라 통계적으로 약함. 점수는 판단이지 진실이 아님.

---
## 12. 레포 재채점 (2026-10-09, PR #92 review)

Thiel-dashboard `finalScore` = 철학(`score8`) × 증명 게이트. ASML/TSMC 대비 **EUV·파운드리급 독점(m)·UNIQ·정부/산업 증명**이 없으면 철학·게이트 모두 낮게 나오는 것이 정상.

| id | Final | phil | proof | gate | 한 줄 (vs ASML 65.9 / TSMC 62.9) |
|---|---:|---:|---:|---|---|
| **GOOGL** | 55.2 | 55 | 57 | PASS | TPU·Cloud backlog는 강하지만 검색 oligopoly(m=2) · EUV/TSMC급 병목 아님 · late→성장칸 제외 |
| **MSFT** | 50.2 | 50 | 53 | PASS | Azure/RPO는 전천후에 가깝지만 OpenAI RPO·SaaS 공포 · m=2 · 확인 축 1/7 |
| **CDNS** | 55.2 | 55 | 47 | PASS | EDA duopoly(m=3) · ASML보다 증명(장비 사이클) 약 · AI agent seat 위협 미확인 |
| **CRWD** | 40.7 | 45 | 40 | WEAK | ARR 성장·NVIDIA 링크 있으나 endpoint 독점 아님 · fin 희석 재산정 후 3 · ASML 대비 gov/병목 없음 |
| **KLAC** | 40.7 | 45 | 43 | WEAK | 공정관리(m=3)이나 fab capex 사이클 · ASML 설치기반 30%·EUV 유일보다 한 단계 아래 |
| **PANW** | 38.3 | 43 | 43 | WEAK | NG ARR 크지만 Thiel 그래프 미연결 · late integrator · 네트워크 축 약 |
| **ARM** | 49.7 | 55 | 43 | WEAK | ISA 로열티(m=3) · DC 2×+ 금액 미공시 · SEC facts 404→fin 대리 |

**미확인(非확인) 셀:** GOOGL/MSFT 미 정부 매출 %, CDNS 중국 %, CRWD/PANW 연방 ARR %, ARM DC 로열티 $, KLAC 6× share 독립 검증, PANW 유기 성장률.

**성장 칸(비움) 근접 후보** — `pfGrowthCharacter`+Final≥60+게이트 (late 메가캡은 규칙상 성장칸 불가):

| id | Final | gate | growth v | fin v | 부족한 것 |
|---|---:|---|---:|---:|---|
| Amazon | 63.9 | PASS | 4 | 5 | late · FCF 얇음(TTM capex>OCF) · 선점 없음 |
| TSMC | 62.9 | PASS | 5 | 5 | late · 20-F 재무 미추출 · 지정학 |
| Nebius | 56.0 | WEAK | 7 | **2** | **ATM $2.8B** · Final<65 · 성장칸에서 제거됨 |
| CoreWeave | 40.1 | PASS | 8 | 3 | Final≪60 · phil 40 · 순손실·부채 |
| SKH | 68.5 | PASS | 8 | 5 | 메모리 사이클 · 성장≠전천후 |

**포트 book:** 코어 PLTR/NVDA/SpaceX, 성장 **empty**, 옵션 4종(변경 없음).

## 13. 정수 주 배분 @ $2,000 (기본 예산)

엔진 목표$ → `floor(목표/시세)` → 구간 내 미배분$는 **같은 구간** 종목에 pro-rata(고정 종목 가중 2×). 구간 간 이동 없음.

| Name | Tier | Target $ | Shares | Actual $ | Weight | 1주>목표? |
|---|---|---:|---:|---:|---:|---|
| SpaceX | 코어 | 411 | 2 | 321 | 16.1% | no |
| Palantir | 코어 | 410 | 2 | 398 | 19.9% | no |
| NVIDIA | 코어 | 410 | 1 | 230 | 11.5% | no |
| Voyager | 옵션 | 332 | 11 | 310 | 15.5% | no |
| Archer | 옵션 | 220 | 47 | 222 | 11.1% | no |
| Ondas | 옵션 | 217 | 33 | 226 | 11.3% | no |

(Rocket Lab ~$68/share → **옵션 $50 cap**으로 book·picks 제외.)

**여유 현금:** $293 (스냅샷 시세 기준). 목표$만으로는 1주도 못 사는 종목은 없음(코어 3종은 목표$>시세라 1주 이상 가능; redistribution 후에도 0주인 코어는 없음).

### S1 테스트 정합 (PR #92, main 937960e 대비)

| 항목 | 원인 | 조치 |
|---|---|---|
| **Nebius** | ATM·WEAK·fin=2 → `pfBookIntentOf`/`pfBookOf` 모두 null(성장 슬롯 비움). assert는 이미 맞음. | 실패 원인은 **IonQ 조건**이 같은 줄에 묶여 있었음 → IonQ 기대값 수정. |
| **IonQ** | `pfBookIntentOf`는 `wait`이지만 **옵션 희석 게이트**(`pfOptionWhyNot` → `희석`)로 `pfBookOf`는 **null** · picks 4종 quota 밖. 예전 테스트는 `pfBookOf===wait` 가정. | **테스트만** 현재 규칙에 맞게 갱신(코드 변경 없음). |

**UI:** 상단 pill(날짜·시세) 앞 `span.dot` 제거 · `ui_rules_lint` `check_header_dots` 추가. **Terminal** 브랜드 서브타이틀은 main `937960e`에도 동일(`body.html`) — 이 PR 미도입.

### Tier share caps (USD per share, live/snapshot)

| Tier | Cap | Rule |
|---|---:|---|
| 코어 | — | no cap |
| 성장 | **$70** | `pfBookOf` null if above; `.T` → `last ÷ JPY=X` |
| 옵션 | **$50** | same; **RKLB ~$68** → intent `wait` but **book null**, picks 밖 |

Growth scan (`pfGrowthBookEligible` / `non_book_listed_scan.mjs`) requires the same growth gates **and** share ≤ $70 (no ATM-funded growth book).

## 14. 포트 book before/after @ $2,000 (PF_EXCLUDE + 옵션 게이트, 2026-10-09)

**Before (§13, pre-`PF_EXCLUDE`)**: 옵션 picks에 Voyager·Archer·Ondas(3종). Rocket Lab은 ~$68로 `$50` cap 밖.

**After (this PR)**: `PF_EXCLUDE={archer,rklb,voyager}` → `pfBookOf` null(랭킹·`pfBookIntentOf`는 유지). 옵션 picks = **Ondas(고정) + 점수 상위 2** among full option gate admits ≤$50.

엔진 목표$ → `floor(목표/시세)` → 구간 내 미배분$ pro-rata(고정 palantir·ondas 가중). 스냅샷 시세 `src/prices.js` 2026-10-09.

| Name | Tier | Target $ | Shares | Actual $ | Weight |
|---|---|---:|---:|---:|---:|
| SpaceX | 코어 | 321 | 2 | 321 | 16.1% |
| Palantir | 코어 | 398 | 2 | 398 | 19.9% |
| NVIDIA | 코어 | 230 | 1 | 230 | 11.5% |
| Ondas | 옵션 | 288 | 42 | 287 | 14.4% |
| AbCellera | 옵션 | 252 | 21 | 252 | 12.6% |
| Butterfly | 옵션 | 217 | 27 | 217 | 10.9% |

**여유 현금:** ~$294. **제외:** Voyager·Archer·RKLB(picks·book). **ImmunityBio** option-admit이나 3-slot quota에서 4위. **성장 picks:** empty (small-cap growth names scored ~40–43; `pfGrowthBookEligible` none yet). **PDFS** ~$52 → option cap 밖.

## 15. AI 접목(OPTION_AI_LEVERAGE) · book @ $2,000 (2026-10-09)

**Rule:** score **0–3** (`미확인` if no row) · pick rank **`+4 × score`** (`PF_AI_LEVERAGE_W`, not a gate) · drawer one line (`optionAiLineBlock`).

**Before (§14 picks, no AI rank bump):** Ondas(locked) + AbCellera + Butterfly by `pfOptionPickScore` base only.

**After (this change):** Same **book** — AbCellera (39+12=51) still beats Butterfly (34+12=46) and ImmunityBio (32+4=36). Ondas 45+12=57 (locked). **PDFS** admits gate + AI **3** but **$52 > $50 cap**. **RCAT** AI **3** but **희석 fin=1** blocks admit.

| id | AI | Evidence (short) | src |
|---|---:|---|---|
| ondas | 3 | Iron Drone·GATE·Palantir C2 — autonomy scales drone economics | USAspending LUS |
| abcl | 3 | Trianni antibody data + ML · partner milestones | SEC 10-K |
| bfly | 3 | Ultrasound-on-chip + Blueprint AI | SEC 10-Q |
| ibrx | 1 | Cell therapy; AI ancillary | PDUFA 8-K |
| pdfs | 3 | Exensio fab data + ML · hyperscaler contracts | SEC ex-99.1 |
| rcat | 3 | Palantir VNav/Warp + Apium C2 on Black Widow | IR Palantir PR |
| rxrx | 3 | Recursion OS + BioNeMo phenomics | NVIDIA |
| naut | 3 | Proteoform map + AI layer | Nature Methods / blog |
| veri | 2 | aiWARE iDEMS (feature-grade) | DoD BPA PR |
| bbai | 2 | ORION DSP defense AI | BigBear PR |
| tem | 3 | Clinico-genomic data + models | USAspending |
| apld | 2 | GPU AI hosting on power/DC assets | SEC 10-K |
| pdyn | 2 | Robotics autonomy SW | palladyneai.com |

**Book after (snapshot prices, locks palantir+ondas):**

| Name | Tier | ~$ | Weight |
|---|---|---:|---:|
| SpaceX | 코어 | 411 | 20.5% |
| Palantir | 코어 | 410 | 20.5% |
| NVIDIA | 코어 | 410 | 20.5% |
| Ondas | 옵션 | 294 | 14.7% |
| AbCellera | 옵션 | 255 | 12.7% |
| Butterfly | 옵션 | 221 | 11.0% |

**Tests:** `node scripts/test_pf_ai_leverage.js` · full `npm run check`.
