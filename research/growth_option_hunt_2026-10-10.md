# 성장 칸 · 옵션 칸 후보 발굴 — 2026-10-10 (KST)

작성: Grok Bot · 저장소 기준 main `8ff54b6`(읽기 전용, 수정 없음) · 가격 = 2026-10-09 미국 장중(KST 10-10 새벽) yfinance
방법 규칙: evidence-first-research, weakest-assumption-analysis. 라벨 = **FACT**(1차/공시 출처) / **INFERENCE**(근거에서 추론) / **ASSUMPTION**(검증 안 됨).
차트: `growth_option_hunt_2026-10-10.png`

---

## 0. 결론 (요약)

| 칸 | 순위 | 종목 | 가격 | 시총 | 루브릭(/21) | 가장 약한 가정 |
|---|---|---|---|---|---|---|
| 성장(≤$70) | 1 | Caris Life Sciences (CAI) | $29.26 | ~$8.3B | 17 | 성장 감속(+125%→+45%→가이던스 +27~28%)이 바닥에서 멈춘다 / 보험 수가 유지 |
| 성장 | 2 | Unity (U) | $46.61 | ~$20.5B | 17 | Vector가 AppLovin 상대로 점유율을 계속 뺏는다 |
| 성장 | 3 | Ambiq Micro (AMBQ) | $57.92 | ~$1.4B | 17 | 상위 3고객 ~78% 집중 + 공급 제약이 성장을 끊지 않는다 |
| 성장 대기 | 4 | Samsara (IOT) | $41.33 | ~$24.2B | 16 | AI 에이전트가 데이터 해자를 ARR 재가속으로 바꾼다(현재 30% 평탄) |
| 성장 조건부 | 5 | Figma (FIG) | $22.41 | ~$12B | 15 | AI 에이전트가 디자인 캔버스를 우회하지 않는다 |
| 옵션(≤$50) | 1 | HawkEye 360 (HAWK) | $13.69 | ~$1.34B | 17 | 유기 성장(+33%)이 ISA 인수 효과 빠진 뒤에도 유지 + 클러스터 15/16 발사 일정 |
| 옵션 | 2 | Heartflow (HTFL) | $49.48 | ~$4.3B | 17 | 플라크 코드(75577) 공유 경쟁에서 FFRct 독점이 버틴다 / 주가가 $50 아래에 머문다 |
| 옵션 | 3 | Alamar Biosciences (ALMR) | $24.66 | ~$1.7B | 15 | NULISA가 Olink(Thermo)·SomaLogic·Quanterix를 이긴다 |
| 옵션 대기 | 4 | Adaptive Biotech (ADPT) | $26.33 | ~$4.2B | 15 | 면역의학(AI) 쪽 가치가 실재한다(현재 미증명) |
| 옵션 대기 | 5 | Planet Labs (PL) | $16.59 | ~$6.0B | 14 | **ATM $1.5B 진행 중 → 희석 감점**, 규칙상 성장 칸 불가 |

**새 후보 중 저장소(8ff54b6)에 들어 있는 종목은 하나도 없음** (FACT, `repo_dump_8ff.json`). 지금 성장 칸이 비어 있는 이유는 저장소 안 ≤$70 종목 중 PASS(conf≥2, 점수≥60)를 넘는 게 없기 때문이며, 새 종목도 PR로 데이터를 넣기 전에는 점수가 0이다.

---

## 1. 저장소 안 '거의 통과' 종목 (8ff54b6, FACT = 저장소 계산값)

| 종목 | 칸 | 점수 | 막힌 곳 |
|---|---|---|---|
| TEM | 성장 | 49.3, conf 1, PASS | 유일성 미달 + 가격 $70.38(10-09)로 $70 상한 초과 |
| NOK / PYPL | 성장 | 58.3 / 49 | PARA 'late' → `pfGrowthCharacter` 탈락 |
| FROG·NVMI·RMBS·CAMT | 성장 | ~42–45, conf 1 | 가격 > $70, conf 1 |
| ONDS | 옵션(고정) | 45.2, AI 3 | — |
| ABCL | 옵션 | 39.2, AI 3, 버틸힘 ~36년 | — |
| BFLY | 옵션 | 34.0, AI 3, 버틸힘 ~2.1년 | 버틸힘 경계선 |
| IBRX | 옵션 4위 | 32.3, AI 1 | — |
| PDFS | 옵션 | 44.2 WEAK, AI 3 | 가격 $54.13 > $50 |
| IONQ / RCAT | 옵션 | 40.9 / 33.2 | 희석 / 증명 FAIL |
| HIMS | 옵션 | 37.4 | 유일성 |
| ASTS / INKT | 옵션 | 33.8 / 33.8 | investWatch=false |

→ **INFERENCE**: 저장소 안에서 성장 칸을 채우려면 TEM이 다시 $70 아래로 내려오고 conf를 2로 올려야 함. 새 종목을 넣는 편이 현실적.

## 2. 스크리닝 방법

- 1차: yfinance screen → 미국 상장, 가격 $2–70, 시총 $0.3–40B, 분기 매출 YoY > 25% → **1,068개** (`hunt/screen_raw.json`).
- 제외: 원자재 사이클, 빚으로 GPU 짓는 클라우드/채굴 전환(CORZ, IREN, CIFR, WULF, GLXY), 성숙 인프라, 메가캡, 중국 ADR(PONY, WRD), 오너 제외(ACHR, RKLB, Voyager).
- 2차: SEC companyfacts XBRL로 분기 YoY 추세, 현금+단기+장기 투자, 부채, TTM OCF, 버틸힘(년), 1년 주식수 변화 (`hunt/sec.py`, `shares.py`).
- 3차: EDGAR 전문 검색으로 ATM/후속 공모 확인 (`hunt/atm.py`).
- 4차: 실적 발표·10-Q·콜 녹취로 해자/AI/촉매 확인.
- 루브릭(**INFERENCE**, 내 판단 기준): 각 0–3 → U 유일성, A AI 접목 레버리지, G 성장/가속, F 재무·희석, P 상업 증명, V 밸류 상식선, C 18개월 안 촉매. 합계 /21.

---

## 3. 성장 칸 후보 (1주 ≤ $70, 성장 실재, 재무 탄탄)

### 3.1 Caris Life Sciences (CAI) — $29.26, 시총 ~$8.3B — 17/21 (U3 A3 G2 F2 P3 V2 C2)
- FACT: 2Q26 매출 $263.7M (+45%). YoY 추세 81→113→125→79→45%. 연 가이던스 $1.03–1.04B로 상향(+27~28%). 케이스 59.2k. GM 68%. 출처: 2026-08 실적 EX-99.1 https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm
- FACT: 환자 113만 명의 전체 엑솜/전사체 DB로 AI 학습. Caris Detect(다중암 조기진단) 2026-06 출시, MRD는 2H26 출시 예정. 3Q EBITDA 가이던스는 $10–16M로 낮춤(투자).
- FACT: TTM OCF +$168.6M, 기한부 대출 ~$393M(2026), 1년 주식수 +0.5%, 2025-06-18 IPO. 10-Q: https://www.sec.gov/Archives/edgar/data/2019410/000201941026000055/cai-20260630.htm
- INFERENCE: 숨은 플랫폼 = 다른 곳이 못 따라올 '분자 데이터 + 결과 데이터' 결합 DB. AI가 붙을수록 가치 비선형. EV/S ~7.5.
- **가장 약한 가정**: 감속이 +20%대에서 멈추고 수가(PAMA/보험)가 유지된다. → 판정: EVALUATE (11-04 실적에서 케이스 증가율 확인).
- 촉매: 2026-11-04 3Q 실적(일정 FACT, 회사 공지 기준), 2H26 MRD 출시(회사 가이던스).

### 3.2 Unity (U) — $46.61, 시총 ~$20.5B — 17/21 (U2 A3 G3 F2 P3 V2 C2)
- FACT: 2Q26 매출 $546.5M (+24%), YoY 추세 −6→−2→5→10→17→24% (6분기 연속 가속). Strategic 매출 $486.4M (+38%). Vector QoQ +23%, 연환산 > $1B. 3Q 가이던스: Grow $380–385M(+68~70%). 출처: https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx
- FACT: TTM OCF $554M, 현금 $2.35B vs 전환사채 ~$1.68B, 1년 주식수 +4.2%(SBC), EDGAR에 ATM 없음.
- INFERENCE: 게임 엔진(설치 기반) + 광고 AI(Vector)의 결합 = '숨은 플랫폼'에 AI를 접목한 전형. EV/S ~9.8.
- **가장 약한 가정**: Vector가 AppLovin 대비 점유율을 계속 뺏는다. → EVALUATE.
- 단점: 시총 $20B로 '작은 회사'는 아님. 창업자 리드 없음.

### 3.3 Ambiq Micro (AMBQ) — $57.92, 시총 ~$1.4B — 17/21 (U3 A3 G3 F2 P2 V2 C2)
- FACT: 2Q26 매출 $33.9M (+89.7%), YoY −12→−10→2→59→90% (급가속). 3Q 가이던스 $36–37M(~+100%). 공급 제약 상태. GM ~47%. 출처: https://www.sec.gov/Archives/edgar/data/1500412/000119312526343443/ambq-ex99_1.htm
- FACT: 독자 SPOT(문턱전압 이하 동작) 플랫폼 → 엣지 AI 초저전력 칩. 상위 3고객 = 2Q 매출의 28.9% / 24.4% / 24.2%. 10-Q: https://www.sec.gov/Archives/edgar/data/1500412/000119312526344145/ambq-20260630.htm
- FACT: 현금 $367M, OCF −$30M → 버틸힘 ~12년. 1년 주식수 +33%(2025-07-30 IPO 효과).
- INFERENCE: 웨어러블/엣지 AI가 커질수록 '배터리로 AI 돌리는' 칩은 독점에 가까운 위치. 오너 논제(AI를 어디든 접목)에 가장 직접적.
- **가장 약한 가정**: 고객 3곳(~78%) 집중이 깨지지 않고 공급이 수요를 따라간다. → RESEARCH_AGAIN(고객 이름, 공급 계약).
- 주의: 성장 칸 `pfWhyOut`은 fin ≥ 3을 요구 → OCF 적자라 fin 3 받을지 불확실(ASSUMPTION).

### 3.4 Samsara (IOT) — $41.33, 시총 ~$24.2B — 16/21 (U3 A2 G2 F3 P3 V1 C2)
- FACT: 2Q FY27(2026-09-03) 매출 $508.4M (+30%), ARR $2.125B (+30%, 3분기 연속 30%). $1M+ 고객 210곳(+50%). 연 30조 데이터 포인트(+40%). AI 에이전트 이용 고객 1,000+. NRR ~115%. GAAP 흑자 4분기 연속. OCF TTM $288M, 무차입. 출처: https://www.samsara.com/company/news/press-releases/q2-fiscal-year-27-results
- FACT: a16z가 S-1상 주요 주주(2021-12 424B4) https://www.sec.gov/Archives/edgar/data/1642896/000119312521358031/d261594d424b4.htm — 저장소 코어 노드와의 연결은 아님(ASSUMPTION: a16z가 data.js 노드인지 미확인).
- **가장 약한 가정**: AI가 30%를 재가속시킨다. EV/S ~12.7로 비쌈. → EVALUATE (12월 초 실적).

### 3.5 Figma (FIG) — $22.41, 시총 ~$12B — 15/21 (U2 A1 G2 F3 P3 V2 C2) — 조건부
- FACT: 2Q26 매출 $370.1M (+48%, 3분기 연속 가속). NDR 136%. 3Q 가이던스 +36%(감속). OCF $249M, 현금성 ~$1.72B, 무차입, 1년 주식수 +8.8%. IPO 대비 −67%. 출처: https://investor.figma.com/news-events/news/news-details/2026/Figma-Announces-Second-Quarter-2026-Financial-Results/default.aspx
- FACT: 2026-10-06부터 에이전트/Weave AI 크레딧 과금 시작. https://help.figma.com/hc/en-us/articles/42614902212887-AI-credit-updates-FAQ
- **가장 약한 가정**: AI 에이전트가 캔버스를 우회(코드 직생성)하지 않는다 — AI가 오히려 해자를 깎을 수 있음. → RESEARCH_AGAIN.

---

## 4. 옵션 칸 후보 (1주 ≤ $50, 유일성, 버틸힘 ≥ 2년 또는 OCF+, 18개월 내 촉매)

### 4.1 HawkEye 360 (HAWK) — $13.69, 시총 ~$1.34B — 17/21 (U2 A2 G2 F3 P3 V3 C2), AI 접목 점수(제안) 2
- FACT: 2Q26 매출 $49.8M (+87%). **유기 성장 +33%**(ISA 기여 $14.4M, 미국 레거시 −$3.2M). 국제 $21.0M(+134%, 전부 유기). 조정 EBITDA $7.0M, FCF $5.4M. 현금 $503M + 미사용 리볼버 $125M. 백로그 $292M. FY 가이던스 매출 $215–220M, 조정 EBITDA $30–36M. 출처: 2Q 실적 https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results , 콜(2026-08-13) https://stockanalysis.com/stocks/hawk/transcripts/698522-q2-2026/
- FACT: 2026-05 IPO 첫 종가 $34 → 현재 $13.69(사상 최저 부근). 10월 CEO 내부자 매도 보도. https://www.marketbeat.com/instant-alerts/price-hawkeye-360-nyse-hawk-sets-new-12-month-low-on-insider-selling-2026-10-05/
- FACT(콜): 클러스터 15/16 2H26 발사 계획(15번은 7월에서 밀림), Block 3 첫 클러스터 "6개월 내", 발사 슬롯 2028까지 확보. Valiant Shield 2026에서 Lockheed와 함께 Aegis에 데이터 연동, 지연 50%↓. 인도 해양 MDA 다년 계약. ~$100M 소버린 전용 용량 계약(2025-12).
- INFERENCE: 상업 RF 신호정보 'N-of-1' + 10억 건+ RF 관측 DB → 'collect once, sell many'. EV/S ~3.9로 후보 중 가장 쌈.
- 네트워크: 콜에서 William Blair 애널리스트가 "Palantir Maven Smart System과 강한 연동"이라고 언급(CEO 직접 확인은 안 함) → **ASSUMPTION**, Palantir 노드와의 EDGE 근거로 쓰려면 1차 출처 필요. Lockheed·Raytheon·Airbus·Leidos 투자자는 FACT(CEO 발언).
- **가장 약한 가정**: ISA 효과가 빠지는 2026-12 이후에도 유기 30%대가 유지되고, 클러스터 15/16이 연내 발사된다. → EVALUATE(2026-11-16 실적).

### 4.2 Heartflow (HTFL) — $49.48, 시총 ~$4.3B — 17/21 (U2 A3 G3 F2 P3 V1 C3), AI 접목 3
- FACT: 2Q26 매출 $64.1M (+48%, 40→41→40→41→48%). FY 가이던스 $246–250M(+40~42%) 상향, 플라크 매출 $29–31M. GM ~82%. 출처: https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm
- FACT: FFRct 독자 CPT 75580. 플라크 CPT 75577(2026-01-01)은 Cleerly·Elucid와 **공유**. Aetna·Cigna·UHC·Humana가 플라크 분석 보장. https://ir.heartflow.com/news-releases/news-release-details/heartflow-plaque-analysis-now-covered-aetna-insurance-plans
- FACT: OCF −$52M, 유동성 $247M(현금 34.4+단기 128.2+장기 84.3) → 버틸힘 ~4.7년. 3개월 +89%, EV/S ~18.9.
- **가장 약한 가정**: 독점이 플라크 시장으로 이어지고, 주가가 $50 상한 아래에 머문다($0.52 여유). → EVALUATE. 상한 넘으면 성장 칸 대안(단 OCF 적자 → fin 3 불확실).

### 4.3 Alamar Biosciences (ALMR) — $24.66, 시총 ~$1.7B — 15/21 (U2 A2 G3 F2 P2 V2 C2), AI 접목 2
- FACT: 2Q26 매출 $29.4M (+82%), 소모품 $15.5M(+147%). FY 가이던스 $116–120M(+59%). 2026 ARGO HT 100대+ 목표. 현금+단기 $250M, OCF −$64M → ~3.9년. 2026-04-17 IPO. https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results
- FACT: Gates/AD Data Initiative NULISA 데이터셋 2027까지 14만+ 샘플, AI/ML용으로 설계. https://www.globenewswire.com/news-release/2026/08/10/3342188/0/en/alamar-biosciences-expands-global-partnership-with-alzheimer-s-disease-data-initiative-and-gates-ventures.html
- **가장 약한 가정**: NULISA 감도가 Olink(Thermo)·SomaLogic·Quanterix 대비 표준이 된다. → RESEARCH_AGAIN.

### 4.4 Adaptive Biotechnologies (ADPT) — $26.33, 시총 ~$4.2B — 15/21, AI 접목 1
- FACT: 2Q26 매출 $71.6M(+22%), MRD $66.2M(+33%), clonoSEQ 물량 +43%. MRD 가이던스 $268–278M. MRD/면역의학 분리 추진. 유동성 $372M, OCF −$21M. https://www.sec.gov/Archives/edgar/data/1478320/000119312526323753/adpt-ex99_1.htm
- **가장 약한 가정**: 면역의학(AI) 가치가 실재 — 현재 증거 없음. 분리 이벤트가 촉매.

### 4.5 Planet Labs (PL) — $16.59, 시총 ~$6.0B — 14/21, **희석 감점**
- FACT: 매출 +58%(10→20→33→41→42→58% 가속), OCF +$118M, 현금+단기 $865M.
- FACT: **$1.5B ATM 2026-06-05 체결, 7-31까지 $122.4M(3.78M주) 매도.** 10-Q https://www.sec.gov/Archives/edgar/data/1836833/000119312526382016/pl-20260731.htm ; 424B5 https://www.sec.gov/Archives/edgar/data/1836833/000114036126024104/ny20075555x2_424b5.htm
- 규칙상 성장 칸 불가(`pfAtmFundedGrowth`), 옵션은 희석 게이트 탈락 가능.

### 보류
- AEVEX (AVEX) $14.17: 매출 $201.8M(+99.5%)이지만 수주잔고 $503.1M→$259.8M 반토막, 통합업체라 유일성 약함.
- Infleqtion (INFQ) $10.90: 2Q 매출 재작성($13.5M, +157%), EV/S ~42.
- Quantinuum (QNT) $41.24: 2026 매출 가이던스 $28–32M에 시총 수백 배, Honeywell 79.1%, 12월 락업 해제.
- Lemonade (LMND) $46.69: 보험 → 플랫폼 독점 아님, 관찰만.

## 5. 함정 (근거)

| 종목 | 이유 (FACT) |
|---|---|
| OUST | $100M ATM 소진 + 2026-07 후속 공모 |
| AIP | $75M ATM 2026 소진 (Cycuity 인수 주식은 OK) |
| LASR | 2026-02 후속 공모 3,977,273주 |
| SYM | 2025-12 6.5M주 @ $55 (~$345M) 1차 공모 |
| UPST | OCF −$284M |
| SERV, AEVA, AMPX, SPIR | 버틸힘 < 2년 + 희석 |
| CORZ, IREN, CIFR, WULF, GLXY | GPU 호스팅 / 부채 |
| AXTI | 원자재형 기판 모멘텀 |
| TEM | $70 초과 |

## 6. 증거 공백 (명시)

1. **한국·일본 미스캔**: 저장소 `isUsMarketCo`가 .KS/.T를 북에서 제외 → 이번엔 미국만 봄.
2. **네트워크 EDGE 미검증**: 새 종목은 코어 8노드 EDGE 또는 `ASKED_IDS` 없이는 `investWatch=false`라 북에 못 들어감. Samsara a16z(FACT, 주주) / Figma a16z ~3.66%(2차 출처) / HAWK–Palantir Maven(애널리스트 언급, ASSUMPTION).
3. HAWK 유기 성장은 2Q 한 분기만 확인(+33%). 1Q 유기 숫자 없음.
4. CAI 6-30 현금 잔액은 XBRL 태그가 3-31 기준 → 6-30은 10-Q 본문 재확인 필요.
5. yfinance `.info` 429 차단 → 펀더멘털은 SEC/회사 자료로만, 일부 주식수는 yfinance 보조값.
6. X 신호는 노이즈(코인 티커). 의미 있는 건 2026-10-06 포스트 1건(“$CAI $GH $HTFL 동반 돌파”) — 신호일 뿐 근거 아님.
7. Final ≥ 60은 mono + secret '확인'이 필요한데, 1차 출처 기반 SECRET/MONO 판정은 아직 안 함 → 지금 루브릭 점수 ≠ 저장소 점수.

## 7. PR에 넣어야 할 데이터 (종목별 동일 체크리스트)

1. `src/data.js` CO: `id, name, tk, px, cat, sos, sc, st, c{m,n,s,a}, rel, gov, risk, unv, src, added:true`.
2. **`investWatch` 경로**: 출처 있는 EDGE(data.js EDGES, 코어 노드와) **또는** `ASKED_IDS`(app.js:753)에 id 추가. 이게 없으면 점수 무관하게 북 진입 불가.
3. `src/lens_data.js`: `GOVD` 단계, `PARA {a,b,c,k:'early'}`(성장은 `pfGrowthCharacter` 필수), `SECRET {st,claim,critique,screen,why,src}`, `FOUNDER`, `AIACC {st,why,src}`, `ECO_TAG`, `HIDDEN_PREP/UNIQ/COMPOUND`.
4. `src/proof_manual.js`: `growth {v,why,qRev,src}`, `fin {v,why,src}`(성장은 v ≥ 3), `commercialProof {v, stage: ind|award|por, ...}`, `techProof`.
5. `src/option_gate_data.js`(옵션): `OPTION_RUNWAY {cash, sti, liquidity, ocfH1, annualBurn, years, fcfPositive}`, `OPTION_CATALYST {date, event, kind, src}`, `OPTION_AI_LEVERAGE {score, st, line, catalyst, src}`.
6. `FIN_MA` atm 플래그 / `DIL_FIN`: PL(ATM), OUST, AIP.
7. app.js `TK2ID`, `KOBADGE`, 가격 스냅샷(`scripts/refresh_prices_snapshot.py`), people_data, milestones, 로고.
8. 규칙 수정 이월: NAUT 비유동 AFS를 버틸힘에 포함, ATM 감점을 `pfOptionDilutionOk`에 반영.

### 종목별 바로 넣을 값 (FACT, 위 출처)
| id | px | growth.qRev | runway/OCF | catalyst |
|---|---|---|---|---|
| caris | 29.26 | 2Q26 $263.7M +45% | OCF TTM +$168.6M | 2026-11-04 실적 / 2H26 MRD |
| unity | 46.61 | 2Q26 $546.5M +24% | OCF TTM +$554M | 3Q 실적(11월 초, 날짜 미확인) |
| ambiq | 57.92 | 2Q26 $33.9M +89.7% | 현금 $367M / burn $30M ≈ 12y | 3Q 실적 ~11-05(추정) |
| samsara | 41.33 | 2Q FY27 $508.4M +30% | OCF TTM +$288M | ~12-03 실적(추정) |
| hawkeye360 | 13.69 | 2Q26 $49.8M +87% (유기 +33%) | FCF+ , 현금 $503M | 11-16 실적 / 클러스터 15·16 2H26 |
| heartflow | 49.48 | 2Q26 $64.1M +48% | 유동성 $247M / burn $52M ≈ 4.7y | ~11-11 실적(추정) |
| alamar | 24.66 | 2Q26 $29.4M +82% | $250M / $64M ≈ 3.9y | 11-03 실적 |
| adaptive | 26.33 | 2Q26 $71.6M +22% | $372M / $21M ≈ 17.7y | MRD 분리 |

## 8. 예산 감각 ($2,000, 정수 주) — INFERENCE
성장 몫 ~$500 기준 예: CAI 5주($146) + U 3주($140) + IOT 4주($165), 또는 AMBQ 2–3주. 옵션은 HAWK 10주 ≈ $137, ALMR 5주 ≈ $123, HTFL 1–2주.
