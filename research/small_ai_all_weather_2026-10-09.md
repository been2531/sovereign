# 아직 작지만, AI가 세져도 쉬어도 클 기업 — 2026-10-09

질문(사용자): "이런 조건 속에서도 아직 시총은 작은데 점점 커질 기업은? 지금 나온 것들은 다 너무 커." + 추가 요청: "AI가 빨라지면서 지금 갑자기 폭발적으로 크는 곳을 일찍 잡고 싶다."
조건(앞 리포트 `ai_all_weather_2026-10-09.md`와 동일): **A(가속)** AI 사용·투자 계속 증가 / **B(쉼)** 하이퍼스케일러 설비투자 1~2년 소화.
범위: 상장사, 시총 약 $1B~$30B(2026-10-08 종가 기준, yfinance; 외화는 같은 날 환율로 달러 환산).
라벨: **FACT**(출처 숫자) / **INFERENCE**(추론) / **ASSUMPTION**(검증 안 된 전제). 웹 출처 접속일 전부 2026-10-09 (KST).
데이터: 128개 티커 스캔. 원표·스크립트 `/workspace/research/small/` (`metrics.csv` 가격·재무, `fin_summary.csv` 연매출·주식수, `secq_summary.csv` SEC 분기 매출 YoY, `scores.csv` 점수, `chart.py`).
레포 기준: `been2531/thiel-network-dashboard` main `937960e`, `src/scores_snapshot.json` (2026-10-08).

---
## 0. 결론 먼저 (INFERENCE)

**작은 전천후 성장주(핵심 후보) 8개** — 전부 레포에 **없음**.

| 순 | 종목 | 시총 | 버팀 P | 성장여지 G | 변곡 I | 한 줄 이유 | 가장 약한 전제 |
|---|---|---|---|---|---|---|---|
| 1 | **JFrog (FROG)** | $12.0B | 9 | 7.5 | 6 | AI가 코드를 많이 쓸수록 쌓이는 바이너리·모델 저장소. 클라우드 +53%, 순현금, 부채 0 | AI 코딩 도구(GitHub 등)가 저장소 층을 묶어 가져가지 않는다 |
| 2 | **Camtek (CAMT)** | $7.0B | 7 | 7 | 7 | HBM·CoWoS 검사 2강. 올해 수주 $600M+, 3Q 가이던스 +20% QoQ. 2023 침체 매출 -2% | 첨단 패키징 증설이 2027에도 이어진다 (장비라 쉼에 노출) |
| 3 | **Nova (NVMI)** | $11.3B | 7 | 7 | 6 | 화학·치수 계측 특화. 서비스 21%, 2023 -9%로 버팀. GAA·패키징 둘 다 수혜 | KLA가 같은 계측 영역을 묶음 판매로 잠식하지 않는다 |
| 4 | **PDF Solutions (PDFS)** | $2.2B | 8 | 7 | 5 | 팹 데이터 층(Exensio·Cimetrix·secureWISE). 반복 매출 80~89%, 2022~25 매출 한 해도 안 꺾임. "팹의 작은 팔란티어" | 반복 매출이 커도 회사가 작아서(분기 $62M) 대형 EDA·장비사가 같은 층을 번들로 덮지 않는다 |
| 5 | **Rambus (RMBS)** | $11.8B | 8 | 7 | 5 | 모든 DDR5 서버 메모리에 들어가는 RCD 칩 중반 40%대 점유 + 로열티 41%. 2023 매출 +1% | 주가가 메모리 사이클을 그대로 탐(2026 여름 -50%). 사업은 버텨도 가격은 안 버팀 |
| 6 | **FormFactor (FORM)** | $10.7B | 6 | 7 | 7 | 칩 설계마다 새로 사는 프로브카드(소모품 성격). HBM4 SmartMatrix, YoY -3→14→32→32% 가속 | HBM→DDR 믹스 전환과 메모리 증설 둔화가 HBM 프로브카드 수요를 꺾지 않는다. 이미 1년 +259% |
| 7 | **레이저텍 (6920.T)** | $27.5B | 6 | 6.5 | 7 | 상용 EUV 실광원(actinic) 마스크 검사 유일 공급. 수주 +126%, 수주잔고 ¥323B | 고객 소수·주문 들쭉날쭉. KLA 등이 실광원 검사에 진입하지 않는다 |
| 8 | **도쿄오카공업 (4186.T)** | $7.1B | 8 | 6 | 5 | 웨이퍼 한 장마다 쓰는 포토레지스트(소모품). EUV 레지스트 +65%, 순현금, 2023 -8% | EUV 레지스트 점유율 상승이 JSR·신에츠 대비 계속된다 (점유율 숫자 미확보) |

- **지켜볼 후보(한 칸이 약함)**: 삼사라·몽고DB·다이나트레이스·루브릭(소프트웨어, 버팀은 강한데 AI 병목·변곡 중 하나 약함), 온투·타워·VAT·리노공업(성장 강한데 2023 침체 때 매출 -15~-23%), 래티스·사이타임(지금 폭발 중이지만 2023~24에 -31~-49%), 셀레브라이트(사업은 전천후, 8월 가이던스 하향).
- **함정**: 한미반도체(메모리 사이클+SK하이닉스 집중), 맥스리니어·K&S(사이클 반등형), 크라토스(2026-03 $1.38B 증자), AAOI(2026-10 $600M ATM 완료), 셈텍(2024 $661M 증자), 엔벤트(설비투자 직결 성숙 인프라), 어플라이드디지털(빚·희석 GPU 데이터센터), 먼데이(AI가 좌석형 SW를 먹는 쪽).
- **지금 폭발(변곡) 1순위**: 사이타임, 래티스, 타워, 폼팩터, 온투, 캠텍, 레이저텍(수주), JFrog — §5.
- 차트: `/workspace/research/small_ai_all_weather_2026-10-09.png` (x=쉼 버팀, y=성장 여지, 파랑=핵심 후보, 라벨=시총).

---
## 1. 채점 기준 (명시적 루브릭, 점수 = INFERENCE)

- **P 쉼 버팀 (10)** = P1 반복·소모품·설치기반 매출(0~3) + P2 2022~25 최악 연매출 변화(≥0%:3, >-10%:2, >-20%:1, 그 이하:0) + P3 재무(순현금·영업현금 +면 2, ATM·자금조달 증자면 0) + P4 AI 의심 두 구간 주가 vs QQQ(0~2, 보조).
- **G 성장 여지 (10)** = G1 AI 사용·복잡도와 연동(0~3) + G2 병목·대체 어려움(0~4) + G3 매출 대비 남은 시장(0~3).
- **I 변곡 (10)** = I1 최근 3~4분기 YoY 가속(0~3) + I2 수주·백로그·가이던스 상향·신규 대형 고객(0~3) + I3 마진·FCF 개선(0~2) + I4 아직 덜 반영(0~2: 1년 +100% 넘거나 선행 PER 50+면 0).
- **핵심 후보 조건**: P≥6, G≥6, 함정 표시 없음, 시총 ≤ $30B. **함정**: ATM·자금조달 증자, 빚으로 짓는 GPU 클라우드, 원자재형 사이클(메모리·사이클 장비 2023 매출 -30% 이하), 설비투자 그대로 따라가는 성숙 인프라, 매출 없는 기대.
- 주가 구간(FACT, QQQ 기준): 2022 긴축 -35.1%, 2025 관세 -22.8%, **2025-10-29→2026-03-30 AI 의심 -12.0%**, **2026-06-02→07-29 메모리·AI칩 급락 -11.2%**.
- 연매출 = yfinance 손익계산서(최근 4개 회계연도), 분기 YoY = SEC XBRL companyfacts(미국 10-Q 제출사). 주식 수 변화 = yfinance 대차대조표.

## 2. 핵심 후보 상세

### 2.1 JFrog (FROG) — $12.0B · P9 / G7.5 / I6
- FACT: 2Q26 매출 $163.8M(+29%), 클라우드 $87.5M(+53%, 매출의 53%). 2026 매출 가이던스 $648~652M로 상향, 클라우드 성장 41~43%, 순유지율 하한 120%로 상향. JFrog 2026-08-06 https://jfrog.com/press-room/jfrog-announces-second-quarter-2026-results/ , 콜 https://www.fool.com/earnings/call-transcripts/2026/08/13/jfrog-frog-q2-2026-earnings-call-transcript/
- FACT(SEC 분기 YoY): 22→23→26→25→26→29% — 6분기 연속 유지·가속. 현금 $0.82B, 부채 ~$0, FCF +$0.20B(yfinance).
- FACT(가격): AI 의심 -11.4%(QQQ -12.0), 2026 여름 -16.8%(QQQ -11.2). 1년 상승 동행 132 / 하락 동행 72 (비율 1.83). 1년 +102%, 선행 PER 85, EV/S 18.6.
- INFERENCE: A에선 AI가 짠 코드·모델·에이전트 패키지가 늘수록 저장·배포·스캔 사용량이 늘고(사용량 과금), B에선 설비투자와 관계없는 소프트웨어 공급망 지출이라 버팀. "AI가 SW를 먹는" 공포에도 거꾸로 수혜 쪽.
- 약점: GAAP 영업이익률 -7%(yfinance), 주식 수 2022→25 +18.5%(SBC, ATM 아님). 이미 크게 오름(I4=0).
- **가장 약한 전제**: GitHub·클라우드사가 아티팩트 저장소를 번들로 묶어 JFrog 자리를 대체하지 않는다.

### 2.2 Camtek (CAMT) — $7.0B · P7 / G7 / I7
- FACT: 2Q26 매출 $133.2M(사상 최대, +8% YoY), 첨단 패키징이 매출의 약 75%. 3Q 가이던스 $158~160M(+20% QoQ), 하반기 매출 상반기 대비 +30% 이상, 2027도 성장. 올해 누적 수주 $600M 이상(80%가 첨단 패키징, HBM 고객이 20% 이상). Camtek 2026-08-10 https://www.camtek.com/news-and-events/camtek-announces-results-for-the-second-quarter-of-2026/ , 6-K https://www.sec.gov/Archives/edgar/data/1109138/000117891326003975/zk2635905.htm , 발표자료 https://www.camtek.com/wp-content/uploads/Script-presentation-Q2-2026.pdf
- FACT: 연매출 2022 $0.32B → 2023 $0.32B(-2%) → 2025 $0.50B (yfinance). 현금 $0.67B vs 전환사채 $0.49B.
- FACT(가격): AI 의심 +12.7%, 2026 여름 -32.3%.
- 2차 출처(신뢰 낮음): HBM 범프·TSV 검사 점유율 40% 이상, 온투와 사실상 2강 https://qai.io/finance/companies/camt
- 약점: 2Q GAAP 영업이익률 20.4%로 1년 전 25.9%에서 하락(FACT, 같은 6-K) → 마진 변곡은 아직 없음.
- **가장 약한 전제**: HBM4·CoWoS 증설이 2027에도 이어진다. 장비라서 B(쉼)에 직접 노출.

### 2.3 Nova (NVMI) — $11.3B · P7 / G7 / I6
- FACT: 2Q26 매출 $255.0M(사상 최대, +16% YoY, +8% QoQ), 서비스 $53.5M(21%), 영업이익률 GAAP 30%. 3Q 가이던스 $277~287M. 첨단 로직(GAA)·첨단 패키징 매출 사상 최대. Nova 2026-08-06 https://www.sec.gov/Archives/edgar/data/1109345/000117891326003892/zk2635873.htm , 콜 https://earningscalls.dev/transcripts/nova-ltd_nvmi_earnings_call_transcript_2026-08-06
- FACT: 연매출 2022 $0.57B → 2023 $0.52B(-9%) → 2025 $0.88B. 로직·파운드리 73%/메모리 27%.
- FACT(가격): AI 의심 +17.5%, 2026 여름 -29.9%. 1년 +10% — 아직 덜 오름.
- INFERENCE: 계측은 공정 단계·층 수에 비례하는 "검사 세금"이라 장비 중 쉼에 가장 덜 깨지는 쪽(2023 -9%, 온투 -19%와 비교).
- **가장 약한 전제**: KLA가 화학·치수 계측을 묶음 판매로 잠식하지 않는다. 점유율 숫자는 미확보.

### 2.4 PDF Solutions (PDFS) — $2.2B · P8 / G7 / I5
- FACT: 2Q26 매출 $61.5M(+19%), 백로그 $270.7M(+16%), 2026 매출 성장 20% 목표 재확인. 반복 매출 비중 2Q26 80%, 1Q26·2Q25 89%. 하이퍼스케일러·포토닉스 회사와 7자리 Exensio 계약, Cimetrix 수주 사상 최대. PDF 2026-08-06 https://www.pdf.com/resources/pdf-solutions-reports-second-quarter-2026-financial-results/ , 경영진 보고서 https://www.sec.gov/Archives/edgar/data/1120914/000143774926026292/ex_964961.htm , 콜 https://stockanalysis.com/stocks/pdfs/transcripts/662633-q2-2026/
- FACT: 연매출 2022~2025 매년 증가($0.15B→$0.22B, yfinance). 2025 3Q~2026 2Q YoY 23·25·26·19%(SEC).
- 회사 주장(고객 인용): "Exensio가 생산 물량의 약 96%에 적용" https://www.pdf.com/wp-content/uploads/2026/08/IR-Presentation-Q2-2026.pdf
- FACT(가격): AI 의심 +5.7%, 2026 여름 -25.8%. 1년 +100%.
- INFERENCE: 장비·팹·설계 데이터를 잇는 층이라 팔란티어 온톨로지와 비슷한 모양. 칩 수가 아니라 팹 데이터·장비 연결 수에 과금(런타임 라이선스, 게인셰어).
- 약점: GAAP 영업이익률 8%, 현금 $0.11B vs 부채 $0.07B로 완충이 얇음(yfinance). 회사가 작아서 단일 대형 계약 의존.
- **가장 약한 전제**: Synopsys·KLA·장비사가 같은 데이터 층을 번들로 덮어도 중립 플랫폼 자리가 유지된다.

### 2.5 Rambus (RMBS) — $11.8B · P8 / G7 / I5
- FACT: 2Q26 매출 $207.4M(+20%), 제품 $99.2M(+22%, 사상 최대), 로열티 $84.2M(41%), 영업현금 $61.2M. 3Q 가이던스 $210~216M, 제품 $110~116M. 고객은 마이크론·삼성·SK하이닉스와 클라우드사. Rambus 2026-07-27 https://www.sec.gov/Archives/edgar/data/917273/000119312526318063/rmbs-ex99_1.htm , 발표자료 https://s202.q4cdn.com/680194126/files/doc_financials/2026/q2/Earnings-Call-Webcast-Deck-2026Q2-v-Final.pdf
- FACT(콜): DDR5 RCD 점유율 2025년 말 중반 40%대. https://www.fool.com/earnings/call-transcripts/2026/02/02/rambus-rmbs-q4-2025-earnings-call-transcript/
- FACT: 연매출 2022 $0.45B → 2023 $0.46B(+1%) → 2025 $0.71B. 현금 $0.82B, 부채 $0.02B.
- FACT(가격): AI 의심 -28.4%, **2026 여름 -50.3%**. 1년 +9%, 선행 PER 29.
- INFERENCE: GPU 서버든 CPU 서버든(에이전트 시대 CPU 증가), 서버마다 DIMM이 들어가서 누가 이겨도 받는 자리. MRDIMM은 모듈당 실리콘이 약 4배라 2027 성장 요인(회사 설명).
- **가장 약한 전제**: 주가가 메모리 업체 실적을 따라 출렁이는 문제(사업 P는 높고 가격 P4=0). 그리고 Montage·Renesas와의 RCD 점유율 싸움에서 밀리지 않는다.

### 2.6 FormFactor (FORM) — $10.7B · P6 / G7 / I7
- FACT: 2Q26 매출 $258.2M(+31.9% YoY, +14.2% QoQ, 가이던스 중간값보다 $18.2M 높음). HBM이 DRAM 매출의 약 2/3(HBM4 SmartMatrix, 고객 2곳). 3Q 가이던스 $270M±$10M. 연환산 매출 $1B 돌파, 총마진 50% 돌파. FormFactor 2026-07-29 https://www.sec.gov/Archives/edgar/data/1039399/000103939926000030/ex9901-earningsreleasexq226.htm , 콜 https://stockanalysis.com/stocks/form/transcripts/657372-q2-2026/
- FACT(SEC 분기 YoY): -3 → 14 → 32 → 32% (가속). 연매출 2023 -11%.
- FACT: 3Q 마진 일부는 관세 환급 일회성($79M 언급, 콜). 3Q DRAM은 HBM→DDR로 믹스 이동 예고.
- FACT(가격): AI 의심 +91.6%, 2026 여름 -33.3%, 1년 +259%.
- INFERENCE: 프로브카드는 칩 설계마다 새로 만드는 소모품이라 설계 수가 늘수록 유리(AI 맞춤칩 증가). 다만 이미 많이 오름.
- **가장 약한 전제**: HBM 프로브카드 수요가 DDR 전환·메모리 증설 둔화에도 꺾이지 않는다.

### 2.7 레이저텍 (6920.T) — $27.5B · P6 / G6.5 / I7
- FACT: 2026-06 결산 매출 ¥230.5B(-8.3%), **수주 ¥237.5B(+125.7%)**, 수주잔고 ¥323.0B, 영업이익 ¥105.3B. 2027-06 가이던스 매출 ¥290B, 영업이익 ¥125B, 수주 ¥300~400B. 결산단신 2026-08-06 https://fs2.magicalir.net/tdnet/2026/6920/20260806512261.pdf , 요약 https://note.com/aimark/n/n8a1cb8e13ad0?hl=en
- FACT: ACTIS = 상용 EUV 실광원 패턴 마스크 검사 장비(A150 2019, A300 High-NA 대응). https://www.lasertec.co.jp/en/products/semiconductor/actis_a150.html , https://www.lasertec.co.jp/en/news/2023/20231124_3841.html . "유일 상용 공급"은 2차 요약 기준(INFERENCE에 가까운 FACT, KLA가 연구 중).
- FACT(가격): AI 의심 +50.4%, 2026 여름 -12.2% (두 구간 모두 QQQ 근처 또는 위). 1년 +143%, 선행 PER 44.
- INFERENCE: 작은 ASML 모양(EUV가 늘수록 마스크 검사 필요). 다만 매출이 수주 사이클을 따라감.
- **가장 약한 전제**: 고객 소수(파운드리·마스크숍)의 주문이 2027~28에도 이어지고, 경쟁 실광원 검사기가 나오지 않는다.

### 2.8 도쿄오카공업 (4186.T) — $7.1B · P8 / G6 / I5
- FACT: 2026 상반기 매출 ¥139.7B(+25.1%), 전자기능재료 ¥74.2B(+27.5%). 첨단 EUV·ArF 레지스트 +35%, **EUV 레지스트 +65%**(AI 서버 수요·점유율 확대). 연간 예상 매출 ¥291.0B, 영업이익 ¥60.6B 유지. TOK https://www.tok.co.jp/application/files/7417/8598/0069/q2_2612_en.pdf , 설명회 https://finance.biggo.com/quote/4186.T/earnings-call/JP_4186.T_2026-08-06
- FACT: 연매출 2022 ¥175B → 2023 ¥162B(-8%) → 2025 ¥237B (yfinance). 순현금(현금 $0.45B vs 부채 $0.17B).
- FACT(가격): AI 의심 +42.5%, 2026 여름 -18.7%.
- INFERENCE: 장비가 아니라 웨이퍼를 찍을 때마다 쓰는 소모품이라 쉼이 와도 가동률만큼만 줄어듦. 증설이 쉬어도 EUV 층 수는 그대로.
- **가장 약한 전제**: EUV 레지스트 점유율 상승이 이어진다(점유율 숫자 미확보). 연간 가이던스를 올리진 않았음.

## 3. 지켜볼 후보 (한 칸이 약함) — 짧게

| 종목 | 시총 | P/G/I | 핵심 FACT (출처) | 약한 칸 |
|---|---|---|---|---|
| 삼사라 IOT | $24.1B | 9/6/5 | 2Q FY27 ARR $2.125B(+30%), 매출 $508.4M(+30%), FCF 마진 13%. 2026-09-03 https://www.nasdaq.com/press-release/samsara-reports-second-quarter-fiscal-year-2027-financial-results-2026-09-03 | 쉼에 강하고 고유 현장 데이터도 있지만, 매출이 AI 사용량에 직접 묶이진 않음. 성장 30% 그대로(가속 아님). 2026 여름 +3.7%(FACT) |
| 몽고DB MDB | $29.9B | 8/6.5/7 | 2Q FY27 매출 $771.8M(+30%), Atlas +29%, 연 가이던스 $2.99~3.03B로 상향. https://investors.mongodb.com/news-releases/news-release-details/mongodb-inc-announces-second-quarter-fiscal-2027-financial | 시총이 상한선. 오픈소스 Postgres로 넘어갈 위험(대체재 있음) |
| 다이나트레이스 DT | $17.7B | 9/5.5/4 | 1Q FY27 ARR $2.136B(+17%), 고정환율 가이던스 소폭 상향. 2026-08-05 https://ir.dynatrace.com/news-events/press-releases/detail/434/dynatrace-reports-first-quarter-fiscal-year-2027-financial-results | 전천후지만 성장 16~19%로 평평. 데이터독과 경쟁 |
| 루브릭 RBRK | $24.9B | 7/6/5 | 2Q FY27 구독 ARR $1.66B(+33%), FCF $65.7M. https://ir.rubrik.com/news-events/press-releases/news-details/2026/Rubrik-Reports-Second-Quarter-Fiscal-Year-2027-Financial-Results/default.aspx | 성장 감속(SEC YoY 51→38%). GAAP 적자. AI 의심 -36.6% |
| 온투 ONTO | $14.4B | 5/7/7 | 2Q26 매출 $343.1M(+35%), 첨단 패키징 연간 성장 전망 50%→약 80%로 상향, 3Q 가이던스 $380~400M. https://www.sec.gov/Archives/edgar/data/704532/000119312526337990/onto-ex99_1.htm | 2023 매출 -19%. 1년 +110% |
| 타워 TSEM | $25.9B | 5/8/6 | 2Q26 매출 $460M(+24%), 3Q 가이던스 $520M, **실리콘포토닉스 연환산 $680M(+270%↑), 4Q $1B 목표**. 2026-08-04 https://towersemi.com/2026/08/04/08042026/ | 2023 매출 -15%(yfinance). 1년 +208% |
| VAT 그룹 | $20.2B | 5/6.5/6 | 상반기 수주 CHF 856M(+75%), 매출 CHF 512M(-8%). 3Q 매출 CHF 355~385M 예상. https://www.vatgroup.com/files/live/sites/vat/files/Investor%20relations/half-year-report/2026/vat-media-release-half-year-2026-results-en.pdf | 진공밸브 1위(점유율 숫자는 회사 주장, 미확인)지만 2023 매출 -23% |
| 리노공업 | $5.0B | 5/6/6 | 2Q26 매출 1,432억(+27.3%), 영업이익 735억(+37.6%, 이익률 51%). https://web3.newspim.com/news/view/20260818000057 | 소모품(소켓·핀)이지만 2023 매출 -21%. 노조 이슈 보도 |
| 래티스 LSCC | $17.8B | 3/6/6 | 2Q26 매출 $201.1M(+62%), AI 서버가 2026 매출의 25% 이상 예상. AMI 인수 $1.65B(현금 $1.0B는 차입 $925M, 주식 약 $650M) — 인수 희석은 감점 아님. https://www.sec.gov/Archives/edgar/data/855658/000143774926025650/ex_971139.htm , https://www.sec.gov/Archives/edgar/data/855658/000143774926014654/ex_955285.htm | 2024 매출 -31%(재고조정). 이제 순부채 |
| 사이타임 SITM | $19.3B | 3/6.5/8 | 2Q26 매출 $157.4M(+127%), AI·데이터센터 부문 $101.2M(+181%). 르네사스 타이밍 사업 $4.0B 인수(현금 $1.5B는 0% 전환사채 $1.35B, 주식 356만 주) 7-01 완료. https://www.sitime.com/company/newsroom/press-release/sitime-reports-second-quarter-2026-financial-results , https://www.sec.gov/Archives/edgar/data/1451809/000119312526291561/d71116d8k.htm | 2023 매출 -49%. 변곡은 가장 강하지만 쉼에 약함 |
| 셀레브라이트 CLBT | $2.9B | 7/5/2 | 2Q26 ARR $507.8M(+21%) 목표 미달, 연 가이던스 하향, CEO 교체, 2026-08-13 하루 -31.7%. https://www.sec.gov/Archives/edgar/data/1854587/000121390026088681/ea030188001ex99-1.htm , https://www.quiverquant.com/news/Cellebrite%2BSlides%2Bas%2BGuidance%2BCut%2Band%2BARR%2BMiss%2BOvershadow%2BQ2%2BGrowth | 디지털 포렌식(정부) 사업은 전천후. 지금은 역변곡 |

## 4. 함정

| 종목 | 시총 | 이유 (FACT → INFERENCE) |
|---|---|---|
| 한미반도체 | $18.9B | 2Q26 매출 2,511억(+39.5%), 이익률 51.9% https://www.newsis.com/view/NISX20260714_0003708351 . 하지만 2023 매출 -51%(yfinance), SK하이닉스 HBM TC본더 집중 → 메모리 사이클 그대로 |
| 맥스리니어 MXL | $8.5B | 2Q26 매출 $168.8M(+55%), 3Q 가이던스 $210~220M https://www.sec.gov/Archives/edgar/data/1288469/000128846926000050/a06302026exhibit991.htm . 그러나 2023 -38%, 2024 -48%(yfinance) → 사이클 반등형 |
| K&S KLIC | $4.8B | FQ3 매출 $330.4M(+123%) https://www.sec.gov/Archives/edgar/data/56978/000005697826000030/ex991liveq32026.htm . 2023 -51% → 사이클 반등 |
| 크라토스 KTOS | $7.9B | 2026-03 보통주 1,643만 주 $84에 발행, 약 $1.38B 조달 https://www.sec.gov/Archives/edgar/data/1069258/000162828026012874/kratos-final424b5.htm → 자금조달 희석 감점. 1년 -60% |
| AAOI | $9.0B | $600M ATM 완료(569만 주, 2026-10) https://www.prnewswire.com/news-releases/applied-optoelectronics-announces-completion-of-previously-announced-at-the-market-offering-302897857.html . 주식 수 2022→25 +162% |
| 셈텍 SMTC | $17.5B | 2024-12 보통주 1,050만 주, 약 $661M 조달(부채 상환용) https://www.semtech.com/company/press/announces-full-exercise-greenshoe-option-closing-public-offering |
| 엔벤트 NVT | $26.6B | 분기 YoY 30→53% 가속(SEC)이지만 액체냉각·전기함체는 데이터센터 공사 속도 그대로 → 버티브와 같은 성숙 인프라 함정 |
| 어플라이드디지털 APLD | $7.2B | 주식 수 +200%, 부채 $6.5B, FCF -$4.3B(yfinance) → 빚·희석으로 짓는 AI 데이터센터 (레포 54.6) |
| 먼데이 MNDY | $3.8B | 1년 -52%, AI 의심 -65.4% → AI가 좌석형 SW를 대체하는 쪽 |
| 범위 밖 참고 | | 크레도($39.8B)·아스테라($60.2B)·코히런트·루멘텀·오클라·액손($33.9B)은 시총 상한 초과. 빅베어AI·사운드하운드는 주식 수 +273%/+111% |

## 5. 지금 터지는 기업 (변곡 렌즈) — 날짜순 근거

| 순 | 종목 | 시총 | 변곡 근거 (FACT, 발표일) | 이미 반영? | 판정 |
|---|---|---|---|---|---|
| 1 | 사이타임 | $19.3B | YoY 45→66→88→**127%**, AI·데이터센터 +181%, 3Q 가이던스 $285~295M(인수분 약 $85M 포함) (2Q26 발표) | 1년 +106%, EV/S 40 | 변곡 최강. 쉼에 약해서 옵션형 |
| 2 | 래티스 | $17.8B | YoY -15→0→5→24→42→**62%**, AI 서버 25%+ (2026-08-04) | 1년 +70%, EV/S 27 | 지켜보기 |
| 3 | 타워 | $25.9B | 실리콘포토닉스 연환산 $680M(+270%↑), 4Q $1B 목표, 3Q 가이던스 $520M (2026-08-04) | 1년 +208% | 지켜보기(성장 여지 최고) |
| 4 | 폼팩터 | $10.7B | YoY -3→14→**32→32%**, 가이던스 상회 $18.2M, 총마진 50% 돌파 (2026-07-29) | 1년 +259% | **핵심 후보** |
| 5 | 온투 | $14.4B | YoY -13→1→10→**35%**, 패키징 연간 성장 전망 50→80% 상향 (2026-08-06) | 1년 +110% | 지켜보기 |
| 6 | 캠텍 | $7.0B | 수주 $600M+, 3Q +20% QoQ, 하반기 +30% (2026-08-10) | 1년 +29%, PER 31 | **핵심 후보**(가장 덜 반영) |
| 7 | 레이저텍 | $27.5B | 수주 +126%, 다음 해 수주 ¥300~400B 예상 (2026-08-06) | 1년 +143% | **핵심 후보** |
| 8 | JFrog | $12.0B | YoY 22→29% 가속, 클라우드 +53%, 연 가이던스·순유지율 상향 (2026-08-06) | 1년 +102%, PER 85 | **핵심 후보** |
| 9 | 몽고DB | $29.9B | YoY 19→27→25→30%, 연 가이던스 상향 (2026-09 초) | 1년 +14% | 지켜보기 |
| 10 | 카만 KRMN | $4.2B | 매출 +58%, 백로그 $1.3B(+65%), 가이던스 상향 https://investors.karman-sd.com/News--Events/press-releases/news-details/2026/Karman-Space--Defense-Reports-Second-Quarter-Fiscal-Year-2026-Financial-Results/ | 1년 -59%: 감사인 교체·내부통제 취약·공매도 보고서·CFO 교체 https://www.tipranks.com/news/catalyst/karman-holdings-plunges-as-governance-fears-rattle-investors | AI 축 밖(방산). 지배구조 확인 전엔 보류 |
| 함정 쪽 | 맥스리니어·K&S·한미반도체·AAOI·엔벤트 | | 숫자상 변곡은 큼(+55~123%) | | 사이클·희석·성숙 인프라라 제외 |

- INFERENCE: "지금 터지는" 곳의 공통점은 **첨단 패키징(HBM·CoWoS)·광 연결(실리콘포토닉스)·서버 타이밍/제어** 세 갈래. 셋 다 AI 칩 증설에 직결돼서 A에선 가장 빠르지만 B에선 가장 먼저 꺾일 수 있음. 그래서 변곡 1~3위(사이타임·래티스·타워)는 전천후 핵심 후보가 아니라 옵션·지켜보기로 둠.
- 가격 반영(FACT): 변곡 상위 대부분 1년 +100~260%. 상대적으로 덜 반영된 곳은 캠텍(+29%)·노바(+10%)·램버스(+9%)·몽고DB(+14%).

## 6. 레포 대비
- 핵심 후보 8개 전부 레포에 없음.
- 이번 범위에서 레포에 있는 종목: Coherent 53.5 관찰, Lumentum 35.7 관찰(둘 다 지금 시총 $59B/$95B로 범위 밖), Tempus 48.5 관찰(YoY 90→22% 감속, 영업적자 → 지켜보기 유지), BigBear 50.6 관찰(주식 수 +273% → 함정, 점수 과대 가능), Applied Digital 54.6 궤도(함정), Vertiv 56.2 궤도(함정, 앞 리포트와 같음). 비상장 OpenLight·ANELLO는 포트 대상 아님.
- **추가 권장(우선순)**: 1) 캠텍 2) 노바 3) JFrog 4) PDF Solutions 5) 램버스 6) 폼팩터 7) 레이저텍 8) 도쿄오카공업. 옵션·관찰 칸 후보로 사이타임·타워·래티스. BigBear는 희석 반영 재채점 검토.

## 7. 가장 약한 전제와 다음 조사 (weakest-assumption)

| 유지 후보 | 다음에 꼭 확인할 단 하나 | 다음 행동 |
|---|---|---|
| JFrog | 클라우드 매출 중 AI 모델·에이전트 관련 비중(회사 미공개) | RESEARCH_AGAIN |
| 캠텍 | 2027 수주 가시성 — 3Q26 실적(11월 예정, 날짜 미확인)의 수주잔고 | RESEARCH_AGAIN |
| 노바 | 화학·치수 계측 점유율 1차 출처(가트너·VLSI) | RESEARCH_AGAIN |
| PDF Solutions | 상위 고객 집중도와 게인셰어 지속성(10-K 고객 비중) | RESEARCH_AGAIN |
| 램버스 | 2026 여름 -50%의 원인이 사업(점유율)인지 심리(메모리)인지 — 3Q 제품 매출 | RESEARCH_AGAIN |
| 폼팩터 | HBM→DDR 믹스 전환 뒤 4Q HBM 프로브카드 매출 | RESEARCH_AGAIN |
| 레이저텍 | 수주 중 고객·지역 집중도(중국 비중) | RESEARCH_AGAIN |
| 도쿄오카 | EUV 레지스트 점유율 1차 출처 | RESEARCH_AGAIN |

## 8. 근거 공백 (순위를 흔들 수 있는 것)
- 점유율 숫자: 캠텍(40%+)은 2차·저신뢰, 노바·도쿄오카·VAT는 미확보. 레이저텍 "유일"은 회사 제품 페이지 + 2차 요약.
- 외국 상장사(캠텍·노바·레이저텍·도쿄오카·VAT·리노)는 SEC 분기 XBRL이 없어 분기 YoY 추세는 회사 발표의 한두 분기만 확인.
- 외국 주식 상승·하락 동행률은 거래 시간대가 달라 계산하지 않음(가격 P4는 구간 수익률만 사용).
- yfinance 밸류(선행 PER·EV/S)·현금·부채는 통화·시점 혼재 가능. 참고용.
- 램버스 SEC 분기 데이터는 2026-03까지만 태그됨 → 2Q는 회사 보도자료 사용.
- 루브릭·삼사라·몽고DB 정확한 발표일은 검색 요약 기준(9월 초).
- 점수는 판단이지 진실이 아님. 가격 구간 4개는 통계적으로 약함.
