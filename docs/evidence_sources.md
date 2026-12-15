# 증거 출처 목록 — 라운드 1·2·3 (2026-10-04)

> 형식: 회사별 · URL 한 줄씩 `축 | 주장 | URL | 열람일 | 판정`. 판정은 **확인**(1차 문서) · **부분확인**(회사 자기 주장만·2차·집계 사이트·상용 서비스성) · **미확인**. 집계 사이트는 단서로만 쓰고 그 사이트에만 있는 주장은 부분확인으로 둔다. 열람일은 모두 2026-10-04(KST).

> 대량 수집: SEC data.sec.gov(submissions·companyfacts, 선언 User-Agent·초당 10건 이하) + USAspending `spending_by_award` POST(키 불필요) 원자료를 `docs/evidence_raw/`에 저장. 10-K·DEF 14A·13D/A 본문은 sec.gov Archives 문서에서 직접 읽음. 한국 사업보고서는 DART(dart.fss.or.kr)·KIND 원문(라운드 3부터 DART 공시검색으로 본문 섹션 직접 열람). USAspending의 이름 퍼지 일치는 다른 회사(예: ARMADA, LTD.·General Matter·HD Hyundai Heavy·APPLIED DIGITAL SOLUTIONS)가 섞여 들어와 **신원 불일치는 폐기**했다.

## 라운드 3 요약 (2026-10-04, PR #29 병합 후 main 기준)

순위권 60 → **62**, 평가 대기 15 → **13**. 새로 순위권에 든 회사는 **Hyundai Rotem**과 **KT** 2곳입니다(둘 다 시스템 구성요소 축이 미확인에서 부분확인으로 바뀌어 커버리지 기준을 넘음). 확인 축 개수가 늘어난 회사는 MiNK(inkt, 리더 확인으로 확인 2개)와 Amazon(네트워크 확인으로 확인 4개)입니다. 상위 9곳(SpaceX·Palantir·NVIDIA·Anduril·HII·Tesla·SK하이닉스·Voyager·Samsung)은 순서 변동 없음이며 남은 미확인 축은 앞의 6곳의 ‘비밀(역발상)’ 하나뿐입니다. 이 축은 스크린 밖(철학 분모 제외)으로 의도된 구조라 증거로 채우지 않았습니다.

### A. 평가 대기 → 순위권

| 회사 | 올린 근거(1차) | 변화 |
|---|---|---|
| Hyundai Rotem (rotem) | 현대차그룹 뉴스룸(현대로템 발표 2026-05-07): Anduril과 MUM-T 지휘통제 MOU, Lattice를 HR-셰르파·다족보행로봇에 적용 · DART 사업보고서(2025.12) 지분·대표이사 | SoS 미확인 → 부분확인(구성요소, 도출 점수 2.00) · 순위 27위 |
| KT (kt) | Palantir 공식 뉴스룸·파트너십 페이지: 전략 파트너십 후속(금융권 공동 판매, KT 시큐어 퍼블릭 클라우드 연동) · DART 사업보고서 | SoS 미확인 → 부분확인(구성요소, 도출 점수 2.00) · 순위 47위 |

### B. 순위권 안 / 경계 후보의 축 변화

| 회사 | 축 | 변경 | 근거(1차) |
|---|---|---|---|
| LG CNS | 독점·복리 | 미확인 → **부분확인** | DART 사업보고서(2025.12): 매출 약 51%가 LG 계열(LG전자 25.1%·LG화학 20.0%·LG유플러스 5.8%), 수주잔고 3조 9,541억 원(+14.5%). 경쟁 입찰 여부·해지율은 미확인 |
| LG CNS | AI·리더 | 부분확인 유지, 근거 1차로 교체 | 클라우드&AI 매출 +15.8%(2024) → +7.0%(2025)로 둔화, 최대주주 ㈜LG 44.96%(기존 집계 사이트 → DART), 현신균 CEO 보유 0주 |
| Amazon | SoS | 미확인 → **부분확인** | Palantir 공식 AWS 파트너십 페이지 · AWS 공식 APN 블로그(Foundry–SageMaker 통합) · Palantir IR(Claude on AWS, 2024) |
| Amazon | 네트워크 | 부분확인 → **확인** | 위 근거로 Palantir–Amazon 간선 신설(파트너·통합). 엔진이 접근권 점수를 75 이상으로 계산 |
| MiNK (inkt) | 리더 | 부분확인 → **확인** | DEF 14A(2026): Jennifer Buell 공동창업자·CEO(2021~), 실질 보유 7.9%(직접 57,942주 + 옵션 363,712주). 지분 대부분이 옵션이라는 한계를 명시 |
| Lumentum | SoS | 미확인 → **부분확인** | NVIDIA·Lumentum 공동 보도자료와 8-K 별첨(2026-03-02): $20억 투자, 수십억 달러 구매 약정 |
| Butterfly (bfly) | 패러다임 b | 비어 있음 → **채움**(확인) | 10-Q(2026-06-30): 소프트웨어·서비스 매출 $1,689만(+149.8%), 총마진 71.4%. 증가분 대부분이 Midjourney 공동개발 등 임베디드 파트너십이라 단일 파트너 의존을 명시 |
| Korean Air (kal) | 패러다임 | 비어 있음 → **채움**(확인) | DART 사업보고서(2025.12): 무인기 양산 1호기 출고, Anduril·Archer MOU, 항공우주 매출 7,796억 원(+31.5%) |
| Nokia | 리더·AI | 부분확인 유지, 근거 1차로 교체 | 20-F(2025): Hotard CEO(2025-04-01) 비창업자, NVIDIA $10억 전략 파트너십 |
| HD현대 (hd) | 리더·네트워크 | 부분확인 유지, 근거 1차로 교체 | DART 사업보고서: 정몽준 26.60%·정기선 6.12%·정기선 대표이사, 주요계약에 Palantir 합작투자계약(2022-09-20) 기재 |
| Synopsys · Rackspace · Recursion | 리더 | snps 미확인 → 부분확인, rxt 미확인 → 부분확인, rxrx 2차 → 1차 | DEF 14A: de Geus 공동창업자·Executive Chair(1% 미만), Apollo 약 52% 지배·CEO 비창업자, Gibson 공동창업자·Chair(의결권 9.9%)·후임 Khan CEO |

순위 변화(엔진 계산): Amazon 13위 → 10위(확인 축 3 → 4, 커버리지 65% → 80%), LG CNS 30위 → 14위(커버리지 75% → 100%), HD현대 10위 → 11위(Amazon 상승 영향). Amazon과 LG CNS 이동은 미확인이던 칸이 채워진 효과가 커서 민감도가 높습니다.

### C. 평가 대기 유지

| 회사 | 새 1차 근거 | 왜 아직 대기인가 |
|---|---|---|
| Armada | 회사 블로그 $1.31억 전략 라운드(2025-07-24) | Form D·SEC 서류 없음, 금액은 회사 자기 보고 |
| TWG Global | Clear Channel 8-K 별첨(2026-02-09, 제3자 1차): Mubadala와 EV $62억 인수 합의, Mark Walter Co-Chairman·CEO 발언 | TWG 자체 공시·지분·재무 없음 |
| Synopsys | DEF 14A 리더 | CEO 비창업자, AI 수익 수치 없음 |
| Rackspace | DEF 14A 리더 | AI 수치 없음 |
| Recursion · Butterfly · MiNK · Korean Air | DEF 14A·10-Q·DART | 커버리지 25~40%, 확인 축 1~2개 |
| T-Mobile · United · Generate Biomedicines · Panasonic · Bigbear.ai | 신규 1차 없음 | 아래 B 목록 참조 |

방법: DART 공시검색(dart.fss.or.kr)에서 회사명으로 사업보고서를 찾아 본문 섹션을 직접 읽음. SEC는 data.sec.gov submissions로 최신 DEF 14A·10-Q·20-F 위치를 찾아 sec.gov Archives 본문을 읽음. EDGAR 전문 검색(efts)은 이번 환경에서 403이라 쓰지 못했고, 웹 검색으로 Form D 존재 여부만 점검했습니다(찾지 못한 것은 부재 증명이 아님).

## 라운드 3 신규 출처 (회사별 URL 한 줄)

### Amazon (amazon)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| SoS | Palantir 공식 AWS 파트너십 페이지와 AWS 공식 블로그(APN): Foundry를 Amazon SageMaker·Athena와 통합, Palantir ERP Suite를 AWS에 최적화. Palantir IR(2024): Anthropic·Palantir가 Claude 모델을 AWS에서 미국 정보·국방 업무에 제공. 계약 금액·점유는 미확인 | https://www.palantir.com/partnerships/aws/ | 2026-10-04 | 부분확인 |
| SoS | AWS APN 블로그: Palantir Foundry 통합 설명(SageMaker·Athena) | https://aws.amazon.com/blogs/apn/how-palantir-foundry-helps-customers-build-and-deploy-ai-powered-decision-making-applications/ | 2026-10-04 | 부분확인 |
| SoS | Palantir IR: Anthropic·Palantir Claude on AWS(제목·URL 기준, 본문 직접 열람은 렌더링 제한) | https://investors.palantir.com/news-details/2024/Anthropic-and-Palantir-Partner-to-Bring-Claude-AI-Models-to-AWS-for-US-Government-Intelligence-and-Defense-Operations/ | 2026-10-04 | 부분확인 |

### Armada (Armada AI) (armada)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 회사 블로그(2025-07-24): $1.31억 전략 라운드와 메가와트급 모듈러 AI 데이터센터 출시 발표 · 금액은 회사 자기 보고, Form D·SEC 서류는 웹 검색에서도 확인되지 않음 | https://www.armada.ai/blog/131M-strategic-funding-leviathan | 2026-10-04 | 부분확인 |

### Butterfly Network (bfly)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: Ultrasound-on-Chip 반도체 초음파 + 클라우드·AI 임베디드 파트너십(회사 IR, 10-Q): 임베디드 공동개발 계약으로 소프트웨어·서비스 매출이 급증 · 경제·유통: 10-Q(2026-06-30): 2분기 매출 $3,261만(+39.5%) 중 소프트웨어·기타 서비스 $1,689만(+149.8%, 비중 51.8%, 전년 28.9%), 제품 $1,572만(-5.4%). 증가는 주로 Mid… | https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm | 2026-10-04 | 확인 |
| 리더 | DEF 14A(2026-04-27): Jonathan Rothberg 박사는 창업자이고 2022-12~2023-04 임시 CEO, 현재 이사. Class B 100%(주당 20표)를 보유해 의결권 과반을 지배하는 controlled company이며 Class A는 3,548,159주(1.5%, 가족·신탁 보유 Class B 별도). 현 CEO는 Joseph DeVivo(비창업자)라 부분확인 | https://www.sec.gov/Archives/edgar/data/1804176/000114036126017118/ny20068165x1_def14a.htm | 2026-10-04 | 부분확인 |

### HD현대중공업 / HD현대 (hd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DART 사업보고서(HD현대㈜ 2025.12): 최대주주 정몽준 21,011,330주(26.60%), 정기선 4,837,985주(6.12%, 최대주주의 친인척), 정기선은 대표이사·사내이사(상근). 창업자(정주영)가 아닌 2·3세 경영이라 부분확인. 같은 보고서 주요계약에 Palantir Technologies Inc. 합작투자계약(2022-09-20, HD현대㈜)이 기재 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260320000872 | 2026-10-04 | 부분확인 |
| 네트워크 | HD현대㈜ 사업보고서 주요계약: Palantir Technologies Inc.와 합작투자계약(2022-09-20, 공동사업 추진 조건·권리의무 규정, 지분율·금액은 미기재) | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260320000872 | 2026-10-04 | 확인 |
| 독점·복리 | HD현대중공업 사업보고서(2025.12): 국내 신조 수주 점유율 HD현대중공업 28.5%+삼호 17.9%(한국조선해양플랜트협회, 선박 부문 한국 수주량 기준) · 글로벌 점유율은 아님 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260320000859 | 2026-10-04 | 부분확인 |

### KT (kt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| SoS | Palantir 공식 뉴스룸: KT와 전략 파트너십 후속(기술·마케팅 공유, 금융권 독점 판매 협력, KT 시큐어 퍼블릭 클라우드 연동, 한국형 AIP Bootcamp). 계약 금액은 미확인 | https://www.palantir.com/newsroom/press-releases/kt-palantir-discuss-plans-for-training-specialists-and-joint-marketing/ | 2026-10-04 | 부분확인 |
| SoS | Palantir 공식 파트너십 페이지(Palantir x KT) | https://www.palantir.com/partnerships/kt/ | 2026-10-04 | 부분확인 |

### LG CNS (lgcns)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DART 사업보고서(2025.12): 현신균 사장이 대표이사(재직 8년 1개월)이고 보유 주식은 0주 · 최대주주 ㈜LG 43,557,218주(44.96%) · 매출 약 51%가 LG 계열(LG전자 25.1%·LG화학 20.0%·LG유플러스 5.8%). 창업자가 아니고 경영진 지분이 없어 부분확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260316000832 | 2026-10-04 | 부분확인 |
| AI | DART 사업보고서(2025.12): 클라우드&AI 매출 2025년 3조 5,873억 원(전체의 59%), 2024년 3조 3,518억 원(+7.0%), 2023년 2조 8,942억 원(2024년 +15.8%). 증가율이 15.8%에서 7.0%로 낮아졌고 총매출은 +2.5%(6조 1,295억 원)라 AI 가속으로 보기 어려움. 회사 보도자료(2026 상반기 AI·클라우드 +5.1%)와 같은 방향 → 부분확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260316000832 | 2026-10-04 | 부분확인 |
| 독점·복리 | 매출의 약 51%가 LG 계열(LG전자 1.54조·LG화학 1.22조·LG유플러스 0.36조 원, 사업보고서 주요 매출처) · 수주잔고 3조 9,541억 원(2024말 3조 4,521억 원, +14.5%) · 계열 고정 수요는 확인되나 경쟁 입찰 여부·해지율은 미확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260316000832 | 2026-10-04 | 부분확인 |
| 네트워크 | 최대주주 ㈜LG 44.96%(2025-12-31, 크리스탈코리아 8.28% 2026-01-28 전량 매도 주석) · 1차로 교체(기존 집계 사이트) | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260316000832 | 2026-10-04 | 부분확인 |

### LG에너지솔루션 (lges)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DART 사업보고서(2025.12): 김동명 대표이사 사장(공개 보도 기준)이며 최대주주는 ㈜LG화학 185,747,525주(79.38%, 2025-12-31, 총발행 2.34억 주). 상장 자회사이고 전문경영인 체제라 창업자·경영진 지분 근거 없음 → 부분확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260312000217 | 2026-10-04 | 부분확인 |

### Lumentum (lite)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| SoS | NVIDIA·Lumentum 공동 보도자료(2026-03-02, 8-K 별첨 포함): NVIDIA가 Lumentum에 $20억 투자, 다년 비독점 계약에 NVIDIA의 수십억 달러 구매 약정과 레이저 부품 생산능력 접근권 포함, 미국 신규 팹 건설. 공급 비중·매출 기여는 미확인 | https://investor.lumentum.com/financial-news-releases/news-details/2026/NVIDIA-Announces-Strategic-Partnership-With-Lumentum-to-Develop-State-of-the-Art-Optics-Technology/default.aspx | 2026-10-04 | 부분확인 |
| SoS | Lumentum 8-K 별첨 99.1(NVIDIA 전략 파트너십 발표문) | https://www.sec.gov/Archives/edgar/data/1633978/000119312526085412/d41019dex991.htm | 2026-10-04 | 부분확인 |

### MiNK Therapeutics (inkt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DEF 14A(2026): Jennifer Buell 박사는 MiNK 공동창업자이고 2021-02부터 President·CEO. 실질 보유 421,654주(7.9%, 직접 57,942주 + 60일 내 행사 가능 옵션 363,712주). 대주주 Agenus 43.7%(Agenus Form 4 2023-10 기준이라 최신 지분은 10-K 확인 필요)·GKCC 9.3%. 지분의 대부분이 옵션이라는 점은 한계 | https://www.sec.gov/Archives/edgar/data/1840229/000119312526197577/mink-def_14a_2026.htm | 2026-10-04 | 확인 |

### Nokia (nokia)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | 20-F(2025, 2026-03-05): Justin Hotard가 2025-04-01 President·CEO로 합류(비창업자), 자기 자금 EUR 280만을 회사 주식 co-investment eLTI에 투자. 최대 주주 BlackRock 약 6.85%(2025-07-01 기준). 창업자가 아니라 부분확인 | https://www.sec.gov/Archives/edgar/data/924613/000162828026015034/nok-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 20-F(2025): 2025-10 NVIDIA가 Nokia에 $10억을 투자하는 전략 파트너십, NVIDIA 기반 AI-RAN 제품을 RAN 포트폴리오에 추가 · 매출 전환 수치는 공시 없음 | https://www.sec.gov/Archives/edgar/data/924613/000162828026015034/nok-20251231.htm | 2026-10-04 | 부분확인 |

### Rackspace Technology (rxt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DEF 14A(2026-04-30): Gajen Kandiah가 2025-09부터 CEO·이사(비창업자). Apollo 펀드가 129,609,000주(발행주식 249,222,499주 기준 약 52.0%, 13G/A 2026-02-13)로 의결권 과반을 쥔 지배 회사(controlled company)이고 Apollo 지명 이사 4명. 창업자 정보 없음, 지배주주 PE 구조라 부분확인 | https://www.sec.gov/Archives/edgar/data/1810019/000181001926000032/rxt-20260430.htm | 2026-10-04 | 부분확인 |

### Recursion Pharmaceuticals (rxrx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DEF 14A(2026-04-30): Chris Gibson은 공동창업자이고 2013~2025년 CEO, 2026-01-01부터 이사회 Chair. Class A 2,144,899주와 Class B 5,549,834주(Class B 100%)로 총 의결권 9.9%. 후임 CEO는 Najat Khan(2026-01-01 취임). 창업자가 운영에서 물러나 의장으로 남은 구조라 부분확인 | https://www.sec.gov/Archives/edgar/data/1601830/000160183026000065/rxrx-20260430.htm | 2026-10-04 | 부분확인 |

### Synopsys (snps)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DEF 14A(2026-02-19): Aart de Geus 박사는 1986년 공동창업자이고 1994~2024년 CEO였으며 현재 Executive Chair. 보유 589,814주(1% 미만, 옵션 포함). 현 CEO Sassine Ghazi는 비창업자(200,811주). 창업자가 이사회 의장으로 남아 있으나 지분이 1% 미만이라 부분확인 | https://www.sec.gov/Archives/edgar/data/883241/000088324126000007/snps-20260219.htm | 2026-10-04 | 부분확인 |

### TWG Global (twg)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Clear Channel Outdoor 8-K 별첨 99.1(2026-02-09, 제3자 1차 공시): Mubadala Capital이 TWG Global과 함께 EV $62억에 인수하기로 합의, Mark Walter가 TWG Co-Chairman·CEO로 발언, “Mark Walter와 Thomas Tull이 이끄는 TWG는 금융·보험·AI/기술·스포츠·에너지에 지분” 서술. TWG 자체 지분·재무는 비공개 | https://www.sec.gov/Archives/edgar/data/1334978/000119312526043066/d939743dex991.htm | 2026-10-04 | 부분확인 |

### 대한항공 (kal)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 무인기 사업 양산 전환: 2025년 중고도 무인기(MUAV) 양산 1호기와 저피탐 무인 편대기 비행시제기 출고, Anduril·Archer와 기술 개발 협력 MOU 체결(대한항공 사업보고서 2025.12) · 경제·유통: 항공우주 사업 매출 2025년 7,796억 원(2024년 5,930억 원, +31.5%, 2023년 5,407억 원). 군용기 창정비(국군·주한미군 40여 년)와 보잉·에어버스 기체… | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260318001125 | 2026-10-04 | 확인 |
| 리더 | DART 사업보고서(2025.12): 최대주주 ㈜한진칼 96,207,460주(26.13%), 조원태는 대한항공 대표이사로 등재되고 24,773주(0.01%) 보유. 오너 가문 경영이지만 창업자(조중훈)는 아니라 부분확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260318001125 | 2026-10-04 | 부분확인 |

### 현대로템 (rotem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DART 사업보고서(2025.12): 최대주주 현대자동차와 특수관계인 33.77%(정의선 회장 포함) · 이용배 사장 대표이사. 창업자 구조가 아닌 그룹 계열이라 부분확인. 재무: 부채비율 169%(선수금 제외 50.4%)·현금 2.53조 원은 2026 Q2 보도 기준 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260319001275 | 2026-10-04 | 부분확인 |
| 독점·복리 | 사업보고서 시장점유율 항목: 방산은 “산출하기 어렵다”고 명시, 국내 방산은 전문화·계열화 폐지(2009) 이후에도 기존 분야 시장지위 유지 · 항만 무인화 시스템은 국내 유일 공급 주장(회사 서술) → 독점 점수는 별도 미확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260319001275 | 2026-10-04 | 미확인 |
| SoS | 현대차그룹 뉴스룸(현대로템 발표, 2026-05-07): Anduril과 MOU, Lattice를 HR-셰르파·다족보행로봇·주요 지상 무기체계에 적용하는 MUM-T 지휘통제체계 개발. 본계약·금액은 미확인 | https://www.hyundaimotorgroup.com/ko/news/hyundai-rotem-anduril-ai-command-control-system | 2026-10-04 | 부분확인 |

### 현대자동차그룹 (hyundai)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | DART 사업보고서(2025.12): 정의선 회장이 대표이사이고 5,598,478주(2.73%) 보유. 최대주주 현대모비스 22.36%(특수관계인 합 30.67%), 정몽구 명예회장 5.57%. 창업자(정주영) 가문의 3세 경영이라 부분확인 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260318001394 | 2026-10-04 | 부분확인 |

---

## 라운드 2 요약 (2026-10-04, PR #26 병합 후 main 기준)

순위권 54 → **55**, 평가 대기 21 → **20** (요청한 20곳 기준으로는 20 → 19). 새로 순위권에 든 회사는 Neuralink 1곳이고, 나머지 대기 19곳은 확인 축이 여전히 1개입니다.

### A. 평가 대기 → 순위권

| 회사 | 올린 근거 | 판정 |
|---|---|---|
| Neuralink (neuralink) | 패러다임 b(산업 경제·시스템 변화) 채움: 회사 블로그 2026-01-28 · 2026-10-01(참가자 21명, 입력 속도 8~10 BPS 구간, 하루 최대 17시간 사용, 이식 건수 2024년 3건 → 2025년 하반기 13건) + ClinicalTrials.gov에 Neuralink 후원 시험 7건 등록 | 패러다임 확인 → 확인 축 2개(네트워크·패러다임), 커버리지 63% |

### B. 순위권 안에서 축이 올라간 회사 (미확인·부분확인 → 확인/부분확인)

| 회사 | 축 | 변경 | 근거(1차) |
|---|---|---|---|
| SpaceX | 정부 | 부분 → **확인** | USAspending 의무부담 5건 합계 약 $79.5억(NASA 상업 승무원 수송 $35.5억 · Starship 유인 착륙선 $32.3억 · 우주발사 Phase 3 Lane 1 $5.4억+$2.0억 · 궤도이탈 비행체 $4.3억) |
| SpaceX | AI | 부분 → **확인** | 10-Q(2026-06-30) AI 부문 매출 H1 $33.79억(전년 $14.65억), 영업손실 -$37.26억, 설비 투자 $235.5억 |
| Nebius | AI | 부분 → **확인** | 6-K(2026-08-12) 2분기 매출 $5.823억(전년 $1.051억), 상반기 영업손실 -$3.039억, 이연수익 +$43.95억 |
| Amazon | 독점·복리 | 미확인 → **부분확인** | 10-K·10-Q: AWS 계약 잔여 약정 $2,440억(2025-12, 4.1년) → $4,960억(2026-06, 6.4년) |
| PayPal · Hims & Hers · Applied Digital · Figure | 독점·복리 | 미확인 → **부분확인** | 각 10-K(활성 계정 4.39억·구독자 251만·15년 임대·BMW 가동 데이터) / Figure 회사 발표 |
| SpaceX · NVIDIA · Amazon | 네트워크 간선 | Baillie Gifford 간선 2차 집계 → 13F 원문 대조(1차) | Baillie Gifford 13F-HR 2026-06-30 (51,397,806 · 41,888,806 · 26,917,866주) |

순위 변화(엔진 계산): SpaceX 3위 → 1위, Nebius 8위 → 6위, Amazon 24위 → 10위(커버리지 50% → 81%). 상위 8곳 전부에서 남은 미확인 축은 ‘비밀(역발상)’ 하나뿐이며, 이는 할인·시장 비판 스크린 분석을 새로 쓰는 일이라 증거 수집으로 채우지 않았습니다.

### C. 평가 대기 유지(확인 축 1개) — 이번에 늘어난 근거

| 회사 | 새 1차 근거 | 왜 아직 대기인가 |
|---|---|---|
| Armada | Series B 회사 보도자료 · Palantir IR(Certified Modular DC Partner) · 해군 CRADA·DOE MOU | 수주 증가율은 기준 금액이 없고, 해군은 CRADA(유상 계약 아님) |
| Polymarket | ICE 10-Q(Series D·E 장부가 약 $20억, 지분 22%/완전희석 14%) · CFTC 지정·수정 명령 | CFTC 인가는 조달 계약이 아님 · 리더 지분 비공개 |
| Synopsys | 8-K·10-Q NVIDIA $20억 + NVIDIA 13F 4,821,717주 | AI 매출 효과 수치 없음 · CEO 비창업자 |
| Generate Biomedicines | 10-Q·424B4·13G·ClinicalTrials.gov Phase 3 2건 · NVIDIA 13F 833,325주(처음부터 새로 구축: 패러다임 확인) | AI 설계의 임상 성과 개선은 독립 증거 없음 · 협업 매출 감소 |
| Hyundai Rotem | KIND 단일판매·공급계약 공시(폴란드 군비청 USD 64.6억) → 패러다임 확인 | 해외 정부 계약은 미국 정부 기준 정부 축에 넣지 않음 |
| KT | KT 2Q26 IR 원문(AX 매출 3,678억 원, +22.3%) | AX 정의가 넓고 B2B 매출 -2.3% · 영업이익 -36% |
| Panasonic | TDnet 결산 단신 · 뉴스룸 | AI 관련 매출 749억 엔은 대본·보도로만 확인(IR 발표자료는 접속 차단) |
| Recursion · United · T-Mobile | 2분기 8-K 별첨 · United 보도자료 · T-Satellite 페이지 | 두 번째 확인 축 없음 |
| LG에너지솔루션 · 현대차 · LG CNS · TWG · Rackspace · MiNK · BigBear.ai · 대한항공 · Butterfly | 새 1차 근거 없음 또는 약함(아래 A·B 표) | 아래 표 참조 |

## 라운드 2 신규 출처 (회사별 URL 한 줄)

### Amazon (amazon)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | Baillie Gifford & Co 13F-HR(기준일 2026-06-30, 제출 2026-08-06) information_table: 26,917,866주 직접 확인 | https://www.sec.gov/Archives/edgar/data/1088875/000108887526000057/edgbgcojun26.xml | 2026-10-04 | 확인 |
| 독점·복리 | AWS 계약 잔여 약정(주로 AWS) 2025-12-31 약 $2,440억(가중 평균 잔여 4.1년, 10-K) → 2026-06-30 약 $4,960억(6.4년, 10-Q): 6개월 만에 약 2배 · AWS 매출 +37%(18분기 만의 최고)·영업이익 $166억 · Anthropic·OpenAI Trainium 다년 멀티기가와트 약정(회사 IR 2026-07-30). 약정 계약은 이전 비용이 큰 장기 고객… | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000026/amzn-20260630.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | AWS 계약 잔여 약정(주로 AWS) 2025-12-31 약 $2,440억(가중 평균 잔여 4.1년, 10-K) → 2026-06-30 약 $4,960억(6.4년, 10-Q): 6개월 만에 약 2배 · AWS 매출 +37%(18분기 만의 최고)·영업이익 $166억 · Anthropic·OpenAI Trainium 다년 멀티기가와트 약정(회사 IR 2026-07-30). 약정 계약은 이전 비용이 큰 장기 고객… | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | AWS 계약 잔여 약정(주로 AWS) 2025-12-31 약 $2,440억(가중 평균 잔여 4.1년, 10-K) → 2026-06-30 약 $4,960억(6.4년, 10-Q): 6개월 만에 약 2배 · AWS 매출 +37%(18분기 만의 최고)·영업이익 $166억 · Anthropic·OpenAI Trainium 다년 멀티기가와트 약정(회사 IR 2026-07-30). 약정 계약은 이전 비용이 큰 장기 고객… | https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Second-Quarter-Results/default.aspx | 2026-10-04 | 부분확인 |

### Applied Digital (apld)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 투자등급 하이퍼스케일러와 약 15년 장기 임대로 용량을 고정(Polaris Forge 2 200MW · Delta Forge 1 300MW 임대 2건, FY2026 10-K) · 표준화한 약 150MW 캠퍼스를 약 14~18개월에 건설하는 반복 설계(회사). 매출 59%가 고객 1곳이라 고정과 집중이 함께 있음 · 점유율은 미확인 | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 부분확인 |

### Armada (Armada AI) (armada)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 회사 보도자료(2026-05-19): 고객 수주(bookings) FY25→FY26 +540%, Q1 FY27 전년 동기 대비 +2,000%(기준 금액 미공개) · Palantir IR(2026-10-01): 첫 Certified Modular Data Center Partner로 지정, Sovereign AI OS를 Galleon 모듈러 DC에 통합. 금액·절대 수치가 없어 부분확인 | https://investors.palantir.com/news-details/2026/Palantir-and-Armada-Partner-to-Accelerate-Sovereign-AI-Infrastructure/ | 2026-10-04 | 부분확인 |
| AI | 회사 보도자료: Series B $2.3억(사전가치 $20억) · Johnson Controls 공급 기본협약 · 수주 +540%(기준 금액 미공개) | https://www.armada.ai/blog/armada-230m-series-b-johnson-controls-galleon-edge-ai | 2026-10-04 | 부분확인 |
| 정부 | 미 해군 NIWC Atlantic Galleon 인도(CRADA 연구협약, 유상 계약 아님) | https://www.armada.ai/blog/navy-armada-CRADA | 2026-10-04 | 부분확인 |
| 정부 | 미 에너지부 Genesis Mission 양해각서(MOU, 계약·금액 없음, 2025-12-18) | https://www.armada.ai/blog/genesis-mission | 2026-10-04 | 부분확인 |
| 네트워크 | CNBC(2차): Series B $2.3억 · 해군·유전 고객 · 수주 증가율은 회사 발표 인용 | https://www.cnbc.com/2026/05/19/modular-data-center-builder-armada-raises-230-million.html | 2026-10-04 | 부분확인(2차) |
| 정부 | USAspending 수신자 “Armada Inc” 조회(2023-10~): 일치 0건 (부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Figure AI (figure)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | BMW Spartanburg 배치에서 얻은 가동 데이터(1,250시간 이상·부품 9만 개 이상·약 120만 걸음)가 Figure 03 설계에 되먹임되는 데이터-제품 순환(회사 발표 2025-11, BMW 보도자료가 같은 수치 언급) · 경쟁사 대비 독점·복리 수치는 미확인 | https://www.figure.ai/news/production-at-bmw | 2026-10-04 | 부분확인 |
| 독점·복리 | BMW Spartanburg 배치에서 얻은 가동 데이터(1,250시간 이상·부품 9만 개 이상·약 120만 걸음)가 Figure 03 설계에 되먹임되는 데이터-제품 순환(회사 발표 2025-11, BMW 보도자료가 같은 수치 언급) · 경쟁사 대비 독점·복리 수치는 미확인 | https://www.press.bmwgroup.com/global/article/detail/T0455864EN/bmw-group-to-deploy-humanoid-robots-in-production-in-germany-for-the-first-time?language=en | 2026-10-04 | 부분확인 |

### Generate Biomedicines (genb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: AI로 단백질 치료제를 설계하는 Generate Platform(설계·제작·시험·학습 폐루프) · AI 설계 단백질 3종이 사람 임상에 진입, 선두 GB-0895(장기지속 항TSLP 항체)는 중증 천식 Phase 3(2025-12·2026-01 시작, 시험당 786명 목표, ClinicalTrials.gov) · 경제·유통: Amgen·Novartis 협업 매출 H1 2026 $1,354만(전년 $1… | https://www.sec.gov/Archives/edgar/data/2100782/000119312526336437/ck0002100782-20260630.htm | 2026-10-04 | 확인 |
| 패러다임 | 기술: AI로 단백질 치료제를 설계하는 Generate Platform(설계·제작·시험·학습 폐루프) · AI 설계 단백질 3종이 사람 임상에 진입, 선두 GB-0895(장기지속 항TSLP 항체)는 중증 천식 Phase 3(2025-12·2026-01 시작, 시험당 786명 목표, ClinicalTrials.gov) · 경제·유통: Amgen·Novartis 협업 매출 H1 2026 $1,354만(전년 $1… | https://www.sec.gov/Archives/edgar/data/2100782/000119312526083190/generate_bio_424b4.htm | 2026-10-04 | 확인 |
| 패러다임 | 기술: AI로 단백질 치료제를 설계하는 Generate Platform(설계·제작·시험·학습 폐루프) · AI 설계 단백질 3종이 사람 임상에 진입, 선두 GB-0895(장기지속 항TSLP 항체)는 중증 천식 Phase 3(2025-12·2026-01 시작, 시험당 786명 목표, ClinicalTrials.gov) · 경제·유통: Amgen·Novartis 협업 매출 H1 2026 $1,354만(전년 $1… | https://clinicaltrials.gov/study/NCT07276724 | 2026-10-04 | 확인 |
| 패러다임 | 기술: AI로 단백질 치료제를 설계하는 Generate Platform(설계·제작·시험·학습 폐루프) · AI 설계 단백질 3종이 사람 임상에 진입, 선두 GB-0895(장기지속 항TSLP 항체)는 중증 천식 Phase 3(2025-12·2026-01 시작, 시험당 786명 목표, ClinicalTrials.gov) · 경제·유통: Amgen·Novartis 협업 매출 H1 2026 $1,354만(전년 $1… | https://clinicaltrials.gov/study/NCT07359846 | 2026-10-04 | 확인 |
| AI | 10-Q(2026-06-30): 컴퓨터로 설계한 단백질 3종이 사람 임상 시험에 진입, 선두 GB-0895 Phase 3 진행. ClinicalTrials.gov에 Phase 3 2건 등록으로 임상 진행은 확인되나, AI 설계가 임상 성공 확률·속도를 높였다는 독립 증거는 없음(회사 서술) → 부분확인 | https://www.sec.gov/Archives/edgar/data/2100782/000119312526336437/ck0002100782-20260630.htm | 2026-10-04 | 부분확인 |
| AI | ClinicalTrials.gov GB-0895 Phase 3 등록 2건(NCT07276724 · NCT07359846, 각 786명 목표) | https://clinicaltrials.gov/study/NCT07276724 | 2026-10-04 | 확인(진행 사실만) |
| AI | ClinicalTrials.gov GB-0895 Phase 3 등록 2건 | https://clinicaltrials.gov/study/NCT07359846 | 2026-10-04 | 확인(진행 사실만) |
| 독점·복리 | Generate Platform의 설계·제작·시험·학습 폐루프가 자체 임상·실험 데이터를 쌓는 구조(10-Q·424B4 회사 서술) · Amgen·Novartis 협업 지속 · 독점·복리 수치와 경쟁 비교는 미확인 | https://www.sec.gov/Archives/edgar/data/2100782/000119312526336437/ck0002100782-20260630.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | Generate Platform의 설계·제작·시험·학습 폐루프가 자체 임상·실험 데이터를 쌓는 구조(10-Q·424B4 회사 서술) · Amgen·Novartis 협업 지속 · 독점·복리 수치와 경쟁 비교는 미확인 | https://www.sec.gov/Archives/edgar/data/2100782/000119312526083190/generate_bio_424b4.htm | 2026-10-04 | 부분확인 |
| 리더 | Flagship Pioneering이 2018년 설립(424B4) · 공동창업자 Gevorg Grigoryan CTO · CEO Michael Nally는 2021년 합류한 비창업자(13G 5.2%, 6,919,051주) · Flagship Pioneering Fund VI 13G 9.9%(12,723,940주). 창업자 겸 CEO 구조 아님 → 부분확인 | https://www.sec.gov/Archives/edgar/data/2100782/000119312526225441/xslSCHEDULE_13G_X02/primary_doc.xml | 2026-10-04 | 부분확인 |
| 리더 | Flagship Pioneering Fund VI 13G 9.9% (12,723,940주, 기준일 2026-03-31) | https://www.sec.gov/Archives/edgar/data/2100782/000119312526226574/xslSCHEDULE_13G_X02/primary_doc.xml | 2026-10-04 | 확인(지분) |
| 네트워크 | NVIDIA 13F-HR(기준일 2026-06-30, 제출 2026-08-14) information_table: Generate Biomedicines 833,325주(평가액 $14,058,193) 직접 확인 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000065/information_table.xml | 2026-10-04 | 확인 |
| 정부 | USAspending 수신자 “Generate Biomedicines” 조회(2023-10~): 일치 0건 (부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Hims & Hers Health (hims)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 구독자 약 251만 명(2025-12-31, 전년 약 223만 명, +13%) · 자동 결제 구독 모델(FY2025 10-K). 해지·일시중지가 자유로워 복리·독점으로 보기 어렵고 재구독률은 미확인 | https://www.sec.gov/Archives/edgar/data/1773751/000177375126000022/hims-20251231.htm | 2026-10-04 | 부분확인 |

### KT (kt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | KT 2Q26 IR 원문: AX 사업 매출 3,678억 원(KT+KT Cloud, 전년 동기 +22.3%, 전 분기 +4.8%) · KT Cloud 매출 2,654억 원(+19.8%) · 2028년 AX 매출 2025년의 2배 이상 목표 · AIDC 2031년 1.15GW 계획. 단 AX 정의가 해저케이블·AICC·IT서비스를 포함하고 B2B 전체 매출은 -2.3%라 AI 단독 효과로 분리 불가 → 부분확인… | https://corp.kt.com/eng/attach/irdata/10896/2Q26_KT_NDR_PT_ENG_260929%20%281%29.pdf | 2026-10-04 | 부분확인 |

### LG CNS (lgcns)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | 최대주주 ㈜LG 44.96%(집계 사이트 인용) — KIND/DART 1차 지분표 URL은 이 라운드에서 확보 못 함 | https://activeholders.com/companies/064400 | 2026-10-04 | 부분확인(집계 사이트) |

### NVIDIA (nvidia)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | Baillie Gifford & Co 13F-HR(기준일 2026-06-30, 제출 2026-08-06) information_table: 41,888,806주 직접 확인 | https://www.sec.gov/Archives/edgar/data/1088875/000108887526000057/edgbgcojun26.xml | 2026-10-04 | 확인 |
| 정부 | USAspending 수신자 “NVIDIA”·“NVIDIA CORPORATION” 조회(2023-10~): 직접 수주 0건 → 정부 축은 산업 근거(부분) 유지 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인(부재 증명 아님) |

### Nebius (nebius)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 6-K 별첨(2026-08-12): 2분기 매출 $5.823억(전년 $1.051억, 약 5.5배), 상반기 $9.813억(전년 $1.560억) · 상반기 영업손실 -$3.039억 · 고객 선수금으로 이연수익 +$43.95억, 영업현금 +$45.04억 · 같은 기간 전환사채 $43.4억·자사주 매각 $28.5억·사전행사 워런트 $20억 조달. 회사 보고 수치 · 희석·부채는 위험으로 병기 | https://www.sec.gov/Archives/edgar/data/1513845/000110465926094844/nbis-20260812xex99d1.htm | 2026-10-04 | 확인 |

### Neuralink (neuralink)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://neuralink.com/blog/two-years-of-telepathy/ | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://neuralink.com/updates/ | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT06429735 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT06700304 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT07127172 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT06992596 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT07224256 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT06710626 | 2026-10-04 | 확인 |
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI(Telepathy): 회사 업데이트 기준 참가자 21명(2026-01-28), 자기지도 인코더로 BPS 11.32 기록(2026-10-01) · 경제·유통: 참가자가 생각만으로 커서·로봇팔·타이핑을 제어: 마우스 사용자 평균 8~10 BPS 구간에 도달(참가자 1명은 첫 주 10 BPS 초과), 10손가락 상상 타이핑 최대 분당 40단어, 하루 최대 17시간 사용, 이… | https://clinicaltrials.gov/study/NCT07407725 | 2026-10-04 | 확인 |

### Panasonic (panasonic)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2027년 3월기 1분기 결산 단신(TDnet 2026-07-30) · 뉴스룸(2026-08-26): AI 인프라 수요로 연간 전망 상향(연결 매출 7.8조 엔·영업이익 5,900억 엔). 경영진 발표 대본 기준 인더스트리 AI 관련 매출 749억 엔(전년 동기 1.4배)·연간 3,100억 엔(기존 2,700억 엔) → 대본·보도 인용만 있고 IR 발표자료 원문은 접속 차단(Akamai)이라 직접 열람 못 … | https://www2.jpx.co.jp/disc/67520/140120260730502815.pdf | 2026-10-04 | 부분확인 |
| AI | 뉴스룸 핵심 요약: AI 인프라 관련·인접 사업 수요로 연간 전망 상향 | https://news.panasonic.com/global/stories/18938 | 2026-10-04 | 부분확인(요지만) |
| AI | 결산 보도자료(2026-07-30): 연결 전망 매출 7.8조 엔·영업이익 5,900억 엔으로 상향 | https://news.panasonic.com/global/press/en260730-3 | 2026-10-04 | 확인(전망 수치) · AI 비중 원문 미열람 |
| AI | 경영진 발표 대본: 인더스트리 AI 관련 매출 749억 엔(전년 동기 1.4배)·연간 3,100억 엔(기존 2,700억 엔) — 3자 전재 대본 | https://financialfilings.com/filings/panasonic-holdings-corporation/call-meeting-transcript/2026/56079265/ | 2026-10-04 | 부분확인(집계 사이트 대본) |
| AI | 일본 경제지 보도: AI 관련 매출 749억 엔·연간 3,100억 엔 상향 | https://monoist.itmedia.co.jp/mn/articles/2607/31/news056.html | 2026-10-04 | 부분확인(2차) |

### PayPal (paypal)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 양면 네트워크: 활성 계정 4.39억(2025-12-31, 전년 +1%) · 2025 결제액(TPV) $1.79조(+7%) · 결제 건수 254억 건(-4%)(FY2025 10-K). 규모는 크나 계정·건수 성장이 정체이고 독점 근거는 없음 → 복리 아닌 규모 우위 · 점유율 수치는 미확인 | https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm | 2026-10-04 | 부분확인 |

### Polymarket (polymarket)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | CFTC 수정 지정 명령(2025-11-24): QCX LLC(Polymarket US)는 2025-07-09 지정 계약시장(DCM), FCM 중개 금지 조항 삭제 | https://www.cftc.gov/media/12806/Polymarket%20US%20Amended%20Order%20of%20Designation/download | 2026-10-04 | 부분확인(규제 인가 · 조달 아님) |
| 정부 | QCX LLC 규칙집 개정 자체 인증(2025-11-24, 시행 예정 2025-12-10, FCM Participant 신설) | https://www.cftc.gov/filings/orgrules/rules11252533512.pdf | 2026-10-04 | 부분확인(규제 인가 · 조달 아님) |
| 정부 | CFTC 스태프 레터 25-48: QCEX 계약에 대한 무조치 입장 수정(제3자 청산 조건 삭제) | https://www.cftc.gov/csl/25-48/download | 2026-10-04 | 부분확인(규제 인가 · 조달 아님) |
| 정부 | 미 정부 조달 해당 없음. 규제 인가: CFTC가 QCX LLC(Polymarket US)를 지정 계약시장(DCM)으로 지정(2025-07-09)하고 수정 명령(2025-11-24)으로 FCM 중개 허용(CFTC 1차). 인가는 조달 계약이 아니라 정부 축 확인으로 보지 않음. 산업 검증: X·xAI 공식 예측시장 파트너(2025-06 보도) · FF 시리즈B. | https://www.cftc.gov/media/12806/Polymarket%20US%20Amended%20Order%20of%20Designation/download | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 블록체인 스마트컨트랙트로 모든 거래를 P2P 매칭하는 예측시장 · 이벤트 확률을 가격으로 제공(ICE 보도자료 2025-10-07) · 경제·유통: ICE 10-Q(2026-06-30): Series D 우선주 960만 주 $10억(2025-10) + Series E 약 420만 주 $6억(2026-03-26) + 보통주 약 $4,000만(2026-04 공개매수) · 장부가 약 $20억, 발행주식 기… | https://www.sec.gov/Archives/edgar/data/1571949/000157194926000011/ice-20260630.htm | 2026-10-04 | 확인 |
| 패러다임 | 기술: 블록체인 스마트컨트랙트로 모든 거래를 P2P 매칭하는 예측시장 · 이벤트 확률을 가격으로 제공(ICE 보도자료 2025-10-07) · 경제·유통: ICE 10-Q(2026-06-30): Series D 우선주 960만 주 $10억(2025-10) + Series E 약 420만 주 $6억(2026-03-26) + 보통주 약 $4,000만(2026-04 공개매수) · 장부가 약 $20억, 발행주식 기… | https://ir.theice.com/press/news-details/2025/ICE-Announces-Strategic-Investment-in-Polymarket/ | 2026-10-04 | 확인 |
| 정부 | USAspending 수신자 “Blockratize” 조회(2023-10~): 일치 0건 (부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Recursion Pharmaceuticals (rxrx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-05): 2분기 매출 $770만 · 순손실 $1.31억 · 현금 $5.568억(2025-12 $7.539억에서 감소) · 2026 현금 운영비 가이던스 $3.75억 미만(2024 대비 약 40% 절감). Roche·Sanofi 파트너 마일스톤 진행, 임상 후보 REC-4881·REC-1245. AI 플랫폼이 비용 효율을 높였다는 회사 서술은 있으나 AI 기여 매출·성공률 수치는 없… | https://www.sec.gov/Archives/edgar/data/1601830/000160183026000097/exhibit991-q0226.htm | 2026-10-04 | 부분확인 |
| AI | 2Q26 발표자료: 현금 운영비 가이던스 하향, 파트너 마일스톤(Roche·Sanofi) | https://www.sec.gov/Archives/edgar/data/1601830/000160183026000097/rxrx_2q26finaldeck.htm | 2026-10-04 | 부분확인 |

### SpaceX (xAI·X 포함) (spacex)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | Baillie Gifford & Co 13F-HR(기준일 2026-06-30, 제출 2026-08-06) information_table: 51,397,806주 직접 확인 | https://www.sec.gov/Archives/edgar/data/1088875/000108887526000057/edgbgcojun26.xml | 2026-10-04 | 확인 |
| 정부 | USAspending 의무부담(2026-10-04 조회) 5건 합계 약 $79.5억: NASA 상업 승무원 수송(CCtCap) $35.5억 · Starship 유인 착륙선(HLS) $32.3억 · 국가안보 우주발사 Phase 3 Lane 1 $5.4억 + 발사 작업지시 $2.0억 · NASA 궤도이탈 비행체 $4.3억. 제품·개발 계약이라 정부 축 확인. 이 밖에 Starlink 상용(United 기내 Wi… | https://www.usaspending.gov/award/CONT_AWD_NNK17MA01T_8000_NNK14MA74C_8000 | 2026-10-04 | 확인 |
| 정부 | NASA Starship 유인 착륙선 HLS(80MSFC20C0034) 의무부담 $3229.3백만 (USAspending) | https://www.usaspending.gov/award/CONT_AWD_80MSFC20C0034_8000_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 정부 | 국가안보 우주발사 Phase 3 Lane 1(FA881125FB001) 의무부담 $540.7백만 (USAspending) | https://www.usaspending.gov/award/CONT_AWD_FA881125FB001_9700_FA881124DB003_9700 | 2026-10-04 | 확인 |
| 정부 | NASA 궤도이탈 비행체 개발·인도(80JSC024CA002) 의무부담 $425.6백만 (USAspending) | https://www.usaspending.gov/award/CONT_AWD_80JSC024CA002_8000_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 정부 | Phase 3 Lane 1 발사 작업지시 NTO-5(FA881126FB006) 의무부담 $204.6백만 (USAspending) | https://www.usaspending.gov/award/CONT_AWD_FA881126FB006_9700_FA881124DB003_9700 | 2026-10-04 | 확인 |
| AI | 10-Q(2026-06-30, SEC): AI 부문 매출 H1 2026 $33.79억(전년 H1 $14.65억, 약 +131%), 부문 영업손실 -$37.26억, AI 부문 설비 투자 $235.5억(그룹 $284.8억), 그룹 매출 $125.1억(Connectivity $75.5억·Space $15.8억). 회사 보고 수치 · 대규모 적자와 설비 투자는 위험으로 병기 | https://www.sec.gov/Archives/edgar/data/1181412/000162828026052535/spcx-20260630.htm | 2026-10-04 | 확인 |

### Synopsys (snps)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K(2025-12-01, Item 3.02): NVIDIA가 보통주 4,821,717주를 주당 $414.79, 총 $20억에 매입 · 10-Q(2026-07-31 분기): 순수취 $20억 재확인 · NVIDIA 13F(2026-06-30)도 같은 4,821,717주 보유 확인. GPU 가속 EDA·AI 협력은 공동 보도자료 서술이고, AI로 늘어난 매출·마진 수치는 공시 없음 → 부분확인 | https://www.sec.gov/Archives/edgar/data/883241/000119312525303209/d36680d8k.htm | 2026-10-04 | 부분확인 |
| AI | 10-Q(2026-07-31 분기): NVIDIA 사모 순수취 $20억 재확인 | https://www.sec.gov/Archives/edgar/data/883241/000088324126000025/snps-20260731.htm | 2026-10-04 | 확인(자금) · AI 매출효과 미확인 |
| AI | 공동 보도자료(2025-12-01): GPU 가속 EDA·Ansys·Omniverse 다년 협력 | https://news.synopsys.com/2025-12-01-NVIDIA-and-Synopsys-Announce-Strategic-Partnership-to-Revolutionize-Engineering-and-Design | 2026-10-04 | 부분확인(회사 서술) |
| 네트워크 | NVIDIA 13F-HR(2026-06-30): Synopsys 4,821,717주(평가액 $21.5억) 직접 확인 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000065/information_table.xml | 2026-10-04 | 확인 |

### T-Mobile (tmobile)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| SoS | T-Satellite는 Starlink 위성망에 자동 연결(회사 서비스 페이지: 연결 시 “T-Mobile SpaceX” 표시) | https://www.t-mobile.com/coverage/satellite-phone-service | 2026-10-04 | 확인(회사 1차) |

### Tesla (tesla)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending “TESLA INC”·“TESLA MOTORS” 조회: Tesla Motors 차량 구매·수리 건당 $2만~$5만 수준; “A TESLA LABORATORIES”(NASA 시설 엔지니어링)는 다른 회사 → 폐기. 정부 축은 부분 유지 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 부분확인(소액 구매) |
| AI | 10-Q(2026-06-30): FSD(Supervised) 등 이연수익 $40.5억, 상반기 에너지 저장 22.3GWh 배치, 총매출 $282.4억(2Q) · AI 단독 매출은 분리 공시 없음 → 부분 유지 | https://www.sec.gov/Archives/edgar/data/1318605/000162828026049270/tsla-20260630.htm | 2026-10-04 | 부분확인 |

### United Airlines (united)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: Starlink 기내 Wi-Fi · 저궤도 위성 연결을 전 기체에 장착(United 2024-09-13 발표, 2026-02-02 지역 노선 기체 300대 이상 완료, 2026-07-15 기준 450대 장착) · 경제·유통: 기내 연결을 승객 무료 기본 서비스로 전환 · 회사 발표: Starlink 장착 항공기에서 10개월간 승객 700만 명·129,000편·기기 370만 대, 기내 Wi-Fi 고객 … | https://united.mediaroom.com/2026-02-02-United-Spotlights-Starlink-Wi-Fi-in-New-Big-Game-Ad-as-Airline-Completes-Installation-on-300-Regional-Aircraft | 2026-10-04 | 확인 |

### 현대로템 (rotem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: K2 전차 등 방산과 철도 차량 제조(현대자동차그룹 계열) · Anduril Lattice를 무인 플랫폼에 적용하는 유무인 복합 지휘통제 MOU(2026-05, 연합뉴스 2차) · 경제·유통: 폴란드 군비청과 K2 전차사업 2차 이행계약 USD 64.6억(약 8.98조 원), 계약기간 2025-08-01~2033-12-31, 직전 연매출 대비 205.2%(KIND 단일판매·공급계약 공시 2025-08… | https://kind.krx.co.kr/external/2025/08/04/000039/20250804000014/91370.htm | 2026-10-04 | 확인 |
| 정부 | 미 정부 조달 계약은 없음(한국). 폴란드 정부 계약은 KIND 공시로 확인(군비청 K2 2차 이행계약 USD 64.6억, 2025-08) 하지만 이 대시보드의 정부 축은 미국 정부 계약 기준이라 확인으로 올리지 않고 산업 근거로만 둠. Anduril과 유무인 복합 지휘통제 MOU(2026-05) · 본계약·금액 미확인. | https://kind.krx.co.kr/external/2025/08/04/000039/20250804000014/91370.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 수주잔고 30.4조 원(방산 9.82조·철도 19.87조, 2026 Q2) 보도 | https://en.sedaily.com/finance/2026/07/24/hyundai-rotem-q2-revenue-rises-13-percent-order-backlog | 2026-10-04 | 부분확인(2차) |
| 정부 | USAspending 수신자 “Hyundai Rotem” 조회(2023-10~): 일치 0건 (부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

---

# 라운드 1 (PR #26) 근거 — 평가 대기 전수 보강

## 요약: 라운드 1에서 순위권으로 올라온 회사

| 회사 | 올린 근거(1차) | 도출 점수(관찰 노드만) |
|---|---|---|
| CoreWeave (coreweave) | AI: 10-K RPO·매출·약정 | — |
| 삼성전자 (samsung) | AI: 2026 Q2 실적(회사 IR) · 패러다임 기존 | — |
| NAVER (naver) | 리더: KIND 사업보고서(이해진 의장·약 3.9%) | — |
| Figure AI (figure) | AI: 회사 BMW 배치 수치(+BMW 보도자료) | — |
| PayPal (paypal) | 패러다임: OpenAI ACP 채택(회사 PR)+10-K | — |
| Erebor Bank (erebor) | 패러다임: OCC·FDIC 1차(개점·예금은 2차) | — |
| The Boring Company (boring) | 패러다임: 회사 LVCC Loop 페이지+LVCVA 계약서 | — |
| Tempus AI (tem) | 독점(복리): 10-K TCV·NRR | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| Satellogic (satl) | 패러다임: 10-K | sc 1.25 (1.25~4.00) a5 n1 s— m미산정 |
| Rocket Lab (rklb) | 패러다임·독점(복리)·리더: 10-K·13D/A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| AST SpaceMobile (asts) | 패러다임·독점(복리)·리더: 10-K·13D/A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| Applied Digital (apld) | 패러다임·AI·리더: 10-K·DEF 14A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| ImmunityBio (ibrx) | 패러다임·독점(복리)·리더: 10-K·13D/A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| Cloudflare (net) | 패러다임·리더: 10-K·DEF 14A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| Coherent (cohr) | AI: 10-K | sc 2.00 (2.00~3.50) a5 n1 s3 m미산정 |
| Lumentum (lite) | AI: 10-K | sc 2.00 (2.00~3.50) a5 n1 s3 m미산정 |
| Hims & Hers Health (hims) | 패러다임: 10-K | sc 1.25 (1.25~4.00) a5 n1 s— m미산정 |
| Nautilus Biotechnology (naut) | 리더: DEF 14A·10-K | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |
| AbCellera Biologics (abcl) | 패러다임·독점(복리)·리더: 10-K·DEF 14A | sc 1.00 (1.00~5.00) a5 n— s— m미산정 |

## 회사별 출처 (URL 한 줄)

### AST SpaceMobile (asts)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 특허 및 출원 청구항 약 3,850건(10-K) · 50개 이상 MNO(가입자 약 30억)와 제휴, AT&T·Verizon·Vodafone·STC와 확정 상용계약(10-K) · 점유·독점 수치는 미확인 | https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 대형 위상배열 BlueBird 위성으로 개조 없는 일반 스마트폰에 4G/5G 직접 연결(10-K) · 경제·유통: 통신사(MNO)와 수익배분 모델로 위성 광대역을 통신사 서비스에 편입 — 50개 이상 MNO 제휴(10-K) · 상업 서비스 개시 전 · 단계: 상장(Nasdaq ASTS) · 상용 서비스 전(회사: 2027 초로 연기) · 희석 병기(FOUNDER) | https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Abel Avellan 창업·회장·CEO · SC 13D/A(Amendment 18, 이벤트 2026-06-22, 제출 2026-06-23): Class A 78,252,625주(20.8%, 발행 약 3.769억주 기준). 주식 보상비·희석 급증은 위험으로 병기 | https://www.sec.gov/Archives/edgar/data/1780312/000149315226029689/xslSCHEDULE_13D_X02/primary_doc.xml | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001780312.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/asts.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001780312.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(AST SpaceMobile) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/asts.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### AbCellera Biologics (abcl)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 2025-12-31 기준 파트너 개시 프로그램 104건(하류 마일스톤·로열티 참여) · 자사 기술이 임상 단계에 올린 분자 19개(FY2025 10-K) · 점유율 수치는 미확인 | https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 다중특이 T-cell engager 발굴 엔진(Jazz·Vertex 2026 협업, 회사 IR) · 경제·유통: 선불 대신 파트너 프로그램 104건에 하류 지분(마일스톤·로열티)을 쌓는 모델 — 임상 분자 19개(10-K); 마일스톤 수입은 총가치의 일부라는 회사 설명 · 단계: 임상 전·파트너 옵션 단계 · 적자 | https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Carl Hansen 공동창업·CEO·사장·의장(2012-11~) · 2026 DEF 14A: 65,194,311주(20.9%, 전체 이사·임원 중 최대; 본인 법인 Thermopylae 포함). 자세한 지분 구성은 DEF 14A 각주 | https://www.sec.gov/Archives/edgar/data/1703057/000170305726000020/abcl-20260429.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001703057.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/abcl.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001703057.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(AbCellera) → 이름 일치 1건·합계 $0.88M · 원본 docs/evidence_raw/usaspending/abcl.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Applied Digital (apld)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: AI 고밀도 HPC 데이터센터 캠퍼스를 표준화 설계(약 150MW를 14~18개월)로 공급(10-K FY2026, 2026-05-31) · 경제·유통: 장기 임대로 컴퓨트 수요를 선계약: 2026-05-31 기준 약 1,410MW·총 계약 매출 약 $362억(15년 기본 기간 기준, 갱신 제외), CoreWeave 합계 400MW 포함 · 매출 $6.11억(전년 $2.29억) · 단계: 상장(Nasd… | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 확인 |
| AI | FY2026 10-K(2026-05-31): 총 매출 $6.11억(전년 $2.29억) · HPC 호스팅 신규 부문 · 장기 임대 약 1,410MW·약 $362억(15년 기본기간, 투자등급 하이퍼스케일러 포함) · 단 매출의 59%가 고객 1곳, SG&A $3.32억·held-for-sale 손실 $5,965만. 회사 보고 수치 · 계약 이행(건설) 위험 병기 | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 확인 |
| 리더 | Wes Cummins 의장·CEO(2007~이사, 2012~2020 단독 임원, 2021~ CEO) · 2026 DEF 14A: 23,361,036주(7.8%, 2026-09-16 기준). 주식 보상·희석은 위험으로 병기 | https://www.sec.gov/Archives/edgar/data/1144879/000149315226044325/formdef14a.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001144879.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/apld.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001144879.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Applied Digital) → 이름 일치 0건·합계 $0.00M · APPLIED DIGITAL SOLUTIONS INC는 Applied Digital Corp(APLD)와 다른 회사(구 VeriChip)로 제외 · 원본 docs/evidence_raw/usaspending/apld.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Armada (Armada AI) (armada)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(Armada Edge / Armada Inc) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/armada.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### BigBear.ai (bbai)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001836981.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/bbai.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001836981.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(BigBear.ai / BigBear) → 이름 일치 8건·합계 $17.01M · 원본 docs/evidence_raw/usaspending/bbai.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Butterfly Network (bfly)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001804176.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/bfly.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001804176.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Butterfly Network) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/bfly.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Cloudflare (net)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 웹 트래픽이 AI 답변엔진·에이전트(기계간 트래픽) 중심으로 바뀐다는 전제 위에서 연결 클라우드를 에이전트 인프라·결제로 확장(회사 CEO 2026-08) · 경제·유통: 대형 고객(연 환산 $10만 초과) 2,756(2023) → 3,497(2024) → 4,298(2025), 매출 $21.7억(+30%) · 단일 고객 10% 초과 없음(FY2025 10-K) · 단계: 상장 · 매출 +36%(Q2… | https://www.sec.gov/Archives/edgar/data/1477333/000147733326000016/cloud-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Matthew Prince 공동창업·CEO · 2026 DEF 14A: Class B 25,693,312주(Class B 75.7%·의결권 39.0%), 공동창업자 Zatlyn 13.4% 의결권. 주식 보상비 FY25 $4.51억(매출 20.8%)·희석은 위험으로 병기(DEF 14A엔 공동창업자 지배권 조정 안건 다수) | https://www.sec.gov/Archives/edgar/data/1477333/000119312526263809/d160227ddef14a.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001477333.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/net.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001477333.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Cloudflare) → 이름 일치 5건·합계 $4.22M · 원본 docs/evidence_raw/usaspending/net.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Coherent (cohr)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | FY2026 10-K(2026-06-30): 데이터센터&통신 매출 $52.75억(전년 $37.55억, +$15.19억·+40%), 부문이익 $13.30억(+47%) — 하이퍼스케일러 AI 데이터센터 투자가 트랜시버 수요를 키웠다고 서술. 전사 매출 $71.18억(+22%), 매출총이익률 37%(전년 35%). NVIDIA 다년 전략 계약(2026-03-02): 수십억 달러 구매 약정 + NVIDIA $20억… | https://www.sec.gov/Archives/edgar/data/820318/000082031826000020/iivi-20260630.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0000820318.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/cohr.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0000820318.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Coherent Corp) → 이름 일치 5건·합계 $24.44M · 원본 docs/evidence_raw/usaspending/cohr.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### CoreWeave (coreweave)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | FY2025 10-K(2025-12-31): 잔여 계약 의무(RPO) $607억(전년 $151억, +302%, 가중평균 계약 기간 약 5년), 매출 약 $51억(2024 $19억·2023 $2.29억). 고객 약정: OpenAI 최대 약 $119억(2025-03)+약 $65억(2025-09), Meta 최대 약 $142억(2025-09). 회사 보고 수치 · 부채·희석·고객 집중은 DIL 감점·위험으로 별도… | https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001769628.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/coreweave.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001769628.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(CoreWeave) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/coreweave.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Erebor Bank (erebor)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 디지털자산 활동을 허용하는 연방 은행 인가 경로 — OCC 조건부 인가(2025-10-15, “디지털자산 활동에 일괄 장벽 없음”) · 가상자산 참여자 포함 · 경제·유통: 기술·결제·투자·방산 기업과 개인 대상 예금·대출 모델(FDIC 승인문 2025-12-16) — 조건: 3년간 티어1 레버리지 12% 이상·파산 시 예금 처리 프로토콜·자본 콜 약정 · 단계: 신설 은행 · 규제 인가(OCC·FD… | https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-101.html | 2026-10-04 | 확인 |
| 패러다임 | 기술: 디지털자산 활동을 허용하는 연방 은행 인가 경로 — OCC 조건부 인가(2025-10-15, “디지털자산 활동에 일괄 장벽 없음”) · 가상자산 참여자 포함 · 경제·유통: 기술·결제·투자·방산 기업과 개인 대상 예금·대출 모델(FDIC 승인문 2025-12-16) — 조건: 3년간 티어1 레버리지 12% 이상·파산 시 예금 처리 프로토콜·자본 콜 약정 · 단계: 신설 은행 · 규제 인가(OCC·FD… | https://www.fdic.gov/news/press-releases/2025/fdic-approves-deposit-insurance-application-erebor-bank-na-columbus-ohio | 2026-10-04 | 확인 |
| 패러다임 | 최종 인가(2026-02-06)·개점·초기 예금 $11억(call report 인용) — 2차 보도 | https://www.americanbanker.com/news/erebor-bank-hits-1-1-billion-in-deposits-in-seven-weeks | 2026-10-04 | 부분확인 (2차(언론) · 1차 call report 원문 미확인) |
| 패러다임 | 최종 인가 보도(WSJ/Reuters 2026-02-06) 초기 자본 $6.35억 | https://www.reuters.com/business/finance/palmer-luckey-backed-erebor-receives-us-national-banking-charter-wsj-reports-2026-02-06/ | 2026-10-04 | 부분확인 (2차(언론)) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Erebor) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/erebor.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Figure AI (figure)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | Figure 회사 발표(2025-11-19경): Figure 02가 BMW Spartanburg 공장에서 11개월 배치 — 주 5일 10시간 교대, 1,250시간 이상 가동, 부품 9만 개 이상 적재, X3 3만 대 이상 생산에 기여, 약 120만 걸음. 가동 데이터가 Figure 03 설계에 반영(회사). 회사 자체 공개 수치 · BMW 보도자료(T0455864EN)가 같은 수치를 언급 · 상업 매출·단가… | https://www.figure.ai/news/production-at-bmw | 2026-10-04 | 확인 |
| AI | BMW 보도자료(2026-02-27): Spartanburg 결과 인용(9만 부품·120만 걸음·1,250시간) + Leipzig 신규 파일럿 | https://www.press.bmwgroup.com/global/article/detail/T0455864EN/bmw-group-to-deploy-humanoid-robots-in-production-in-germany-for-the-first-time?language=en | 2026-10-04 | 확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Figure AI) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/figure.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Generate Biomedicines (genb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0002100782.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/genb.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0002100782.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Generation Bio) → 이름 일치 0건·합계 $0.00M · GENERATION BIOTECH LLC는 Generation Bio(GENB)와 다른 회사로 판단되어 제외 · 원본 docs/evidence_raw/usaspending/genb.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Hims & Hers Health (hims)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 텔레헬스·승인 GLP-1 접근 플랫폼으로 전환(Novo·Lilly 경로, 회사 2026-03·04) · 배합약 단속 이후 · 경제·유통: 온라인 구독 중심 원격진료 유통: 2025 총매출 $23.48억(+59%), 미국 $22.14억·해외 $1.34억(+399%), 온라인 $23.11억 (10-K) · 2026-02 FDA가 대량 배합 GLP-1 원료 제한 의사를 밝히고 회사를 직접 지목(10-K) … | https://www.sec.gov/Archives/edgar/data/1773751/000177375126000022/hims-20251231.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001773751.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/hims.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001773751.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Hims & Hers / Hims and Hers) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/hims.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### ImmunityBio (ibrx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | ANKTIVA 순제품매출 $1.13억(2024 $1,415만, +698%) · 단위 판매량 +750%(FY2025 10-K) — 약품 단일 제품 집중 · 점유율 수치는 미확인 | https://www.sec.gov/Archives/edgar/data/1326110/000132611026000030/ibrx-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: ANKTIVA 상용 면역항암 + papillary sBLA(PDUFA 2027-01-06, 회사 IR) · 경제·유통: ANKTIVA 순제품매출 $1.13억(전년 $1,415만, +698%) · 2025 총매출 $1.13억(10-K) · 단계: 상용 매출 성장 중 · 적응증 확장 심사 · 순손실 큼 | https://www.sec.gov/Archives/edgar/data/1326110/000132611026000030/ibrx-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Patrick Soon-Shiong 창업자(Founder)·Executive Chairman 겸 Global Chief Scientific and Medical Officer(CEO는 Richard Adcock) · 2026 DEF 14A: 본인·계열 약 62.5%(기준일 현재) · SC 13D/A(Amendment 13, 제출 2026-08-06): 합산 64.8% 보고. 지배주주 구조 + 희석(+20%)… | https://www.sec.gov/Archives/edgar/data/1326110/000132611026000049/ibrx-20260429.htm | 2026-10-04 | 확인 |
| 리더 | SC 13D/A Amendment 13 (제출 2026-08-06): 합산 64.8%(주 보고자 24.7% 등) | https://www.sec.gov/Archives/edgar/data/1326110/000119312526338651/xslSCHEDULE_13D_X02/primary_doc.xml | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001326110.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/ibrx.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001326110.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(ImmunityBio) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/ibrx.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### KT (kt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2026 Q2 AX 매출 3,678억 원(+22.3%), 영업이익 6,483억 원(-36.1% YoY) — 언론 보도만 확인, KT IR 원문 미확인 | https://www.etnews.com/20260812000290 | 2026-10-04 | 부분확인 (2차(언론) · KT IR 확인 필요) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(KT Corp / Korea Telecom) → 이름 일치 20건·합계 $20.44M · 원본 docs/evidence_raw/usaspending/kt.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### LG CNS (lgcns)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | LG CNS 2026 상반기 실적 보도자료(회사): AI·클라우드 매출 1조 6,714억 원(전년 동기 +5.1%, 전체의 약 59%), 상반기 1조 원 이상 대형 AI 데이터센터 DBO 수주, LG전자와 약 1,900억 원 피지컬 AI 인프라 계약. 단 전사 영업이익은 2분기 -9.2%(1,279억 원)로 AI 매출 증가율(+5.1%)이 가속이라 보기 어려움 → 부분확인 | https://www.lgcns.com/kr/newsroom/press/detail.ir-2607-3 | 2026-10-04 | 부분확인 |
| 리더 | 최대주주 LG 44.96%(2026 반기보고서 인용, activeholders 집계 사이트) — 1차(DART) 원문 미확인 | https://activeholders.com/companies/064400 | 2026-10-04 | 부분확인 (집계 사이트(리드)) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(LG CNS) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/lgcns.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### LG에너지솔루션 (lges)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2026 Q2 컨퍼런스콜 대본(LGES IR): ESS 매출이 상반기 전년 대비 4배 이상·매출 비중 20% 후반, 상반기 신규 수주 3조 원 이상(최종 고객이 하이퍼스케일러인 AI 데이터센터향 포함), 북미 ESS 생산능력 연말 50GWh 이상 계획; 2분기 영업이익 1,133억 원(영업이익률 1.5%, 2분기 만에 흑자 전환). AI 데이터센터는 수주의 “포함”분이고 ESS 성장에는 전력망·재생에너지 수… | https://www.lgensol.com/upload/file/irEvent/26_2Q_Script.pdf | 2026-10-04 | 부분확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(LG Energy Solution) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/lges.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Lumentum (lite)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | FY2026 10-K(2026-06-27): 순매출 +$13.69억(+83.2%) — 부품 +$8.89억(레이저 칩·어셈블리), 시스템 +$4.80억(클라우드 트랜시버 +173%), 광회로스위치(OCS) 출하 $9,000만 초과. 회사: AI·클라우드 고객 수요가 공급을 초과. NVIDIA에 Series A 전환우선주 약 290만주를 $20억에 매각(10-K). ⚠ 순손실 $69.35억(대부분 비현금 항목)… | https://www.sec.gov/Archives/edgar/data/1633978/000162828026057358/lite-20260627.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001633978.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/lite.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001633978.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Lumentum) → 이름 일치 3건·합계 $2.10M · 원본 docs/evidence_raw/usaspending/lite.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### MiNK Therapeutics (inkt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001840229.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/inkt.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001840229.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(MiNK Therapeutics) → 이름 일치 1건·합계 $0.61M · 원본 docs/evidence_raw/usaspending/inkt.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### NAVER (naver)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | 이해진 창업자(Founder)·사내이사·이사회 의장(1999-06~, 임기 2028-03-25) · 2025 사업보고서(KIND, 2025-12-31 기준): 보유 6,129,725주(발행 156,852,638주 대비 약 3.9%, 보고서 수치로 계산) · 최대주주는 국민연금 9.25%(14,502,670주). 지분은 작지만 창업자가 의장으로 경영에 상근 | https://kind.krx.co.kr/external/2026/03/13/001554/20260313003887/11011.htm | 2026-10-04 | 확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(NAVER Corp / Naver Cloud) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/naver.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Nautilus Biotechnology (naut)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Sujal Patel 공동창업·CEO·이사(2026 DEF 14A, 10-K “one of our founders”) · 실질 보유 19,828,089주(15.3%, 2026-04-20 기준; 본인 10,366,721 + 신탁·PFV I 7,095,511 + 옵션 2,366,857). ⚠ 감시: ATM 최대 $125M(424B5 2026-09-18, 승인일 뿐 실제 매도량 미확인 · 감점 미적용) · 가정가… | https://www.sec.gov/Archives/edgar/data/1808805/000180880526000023/nautilusdef14a20260617a.htm | 2026-10-04 | 확인 |
| 리더 | 10-K: Patel “one of our founders and our Chief Executive Officer”; Mallick founder·Chief Scientist (17.1%) | https://www.sec.gov/Archives/edgar/data/1808805/000180880526000011/naut-20251231.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001808805.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/naut.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001808805.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Nautilus Biotechnology) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/naut.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Neuralink (neuralink)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: N1 임플란트·로봇 수술 BCI — 회사 업데이트: 참가자 21명(2026-01-28), PRIME·CAN-PRIME·GB-PRIME 임상, 자기지도 인코더로 BPS 11.32 기록(2026-10-01, 회사 블로그) · 경제·유통: None · 단계: 비상장 · 임상 단계: Series E $6.5억(2025-06-02, 회사), FDA Breakthrough Device 지정 Blindsight(… | https://neuralink.com/updates/ | 2026-10-04 | 부분확인 |
| 정부 | FDA Breakthrough Device Designation Blindsight 2024-09-17 / Speech 2025-05-01 — 규제 경로(조달 아님) | https://neuralink.com/updates/ | 2026-10-04 | 부분확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Neuralink) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/neuralink.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Panasonic (panasonic)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(Panasonic) → 이름 일치 2건·합계 $0.49M · 원본 docs/evidence_raw/usaspending/panasonic.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### PayPal (paypal)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: OpenAI의 Agentic Commerce Protocol(ACP) 채택 — ChatGPT 안에서 대화→즉시 결제(PayPal 지갑·구매자 보호 포함)(회사 PR 2025-10-28) · 경제·유통: 가맹점 카탈로그를 PayPal ACP 서버로 ChatGPT에 연결: 가맹점별 개별 통합 없이 라우팅·결제 검증·오케스트레이션을 PayPal이 처리(2026년 제공 예정, 회사 발표 · 규모·수익 효과 … | https://newsroom.paypal-corp.com/2025-10-28-OpenAI-and-PayPal-Team-Up-to-Power-Instant-Checkout-and-Agentic-Commerce-in-ChatGPT | 2026-10-04 | 확인 |
| 패러다임 | 기술: OpenAI의 Agentic Commerce Protocol(ACP) 채택 — ChatGPT 안에서 대화→즉시 결제(PayPal 지갑·구매자 보호 포함)(회사 PR 2025-10-28) · 경제·유통: 가맹점 카탈로그를 PayPal ACP 서버로 ChatGPT에 연결: 가맹점별 개별 통합 없이 라우팅·결제 검증·오케스트레이션을 PayPal이 처리(2026년 제공 예정, 회사 발표 · 규모·수익 효과 … | https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm | 2026-10-04 | 확인 |
| 패러다임 | 10-K FY2025: agentic commerce·PayPal USD 스테이블코인 신사업 서술; 순매출 $33,172M, 활성 계정 4.39억 | https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001633917.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/paypal.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001633917.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(PayPal) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/paypal.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Polymarket (polymarket)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 블록체인 스마트컨트랙트로 모든 거래를 P2P 매칭하는 예측시장 — 이벤트 확률을 가격으로 제공(ICE 보도자료 2025-10-07) · 경제·유통: ICE가 최대 $20억 투자(약 $80억 pre-money) + 글로벌 기관 투자자에게 Polymarket 이벤트 데이터 유통 + 토큰화 협력(ICE 2025-10-07); 2026-03-27 ICE $6억 직접 투자 완료(+최대 $4,000만 기존 지분… | https://ir.theice.com/press/news-details/2025/ICE-Announces-Strategic-Investment-in-Polymarket/ | 2026-10-04 | 확인 |
| 패러다임 | 기술: 블록체인 스마트컨트랙트로 모든 거래를 P2P 매칭하는 예측시장 — 이벤트 확률을 가격으로 제공(ICE 보도자료 2025-10-07) · 경제·유통: ICE가 최대 $20억 투자(약 $80억 pre-money) + 글로벌 기관 투자자에게 Polymarket 이벤트 데이터 유통 + 토큰화 협력(ICE 2025-10-07); 2026-03-27 ICE $6억 직접 투자 완료(+최대 $4,000만 기존 지분… | https://ir.theice.com/press/news-details/2026/Intercontinental-Exchange-Announces-New-600-Million-Investment-in-Polymarket/default.aspx | 2026-10-04 | 확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Polymarket) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/polymarket.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Rackspace Technology (rxt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001810019.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/rxt.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001810019.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Rackspace) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/rxt.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Recursion Pharmaceuticals (rxrx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001601830.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/rxrx.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001601830.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Recursion Pharmaceuticals) → 이름 일치 1건·합계 $1.61M · 원본 docs/evidence_raw/usaspending/rxrx.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Rocket Lab (rklb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | Electron 누적 75회 성공 임무·200기 이상 위성 투입(10-K, 2025-12-31 기준) + 우주 시스템(부품·위성) 매출 $4.03억(+30%)으로 발사·제작 수직통합 · 점유율 수치는 미확인 | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: Electron 상용 소형 발사 + 재사용 중형 Neutron(저궤도 약 13t) 개발 중(10-K) · 경제·유통: 발사·위성·부품 수직통합: 2025 매출 $6.02억(2024 $4.36억, +38%) · 우주 시스템 $4.03억(+30%) (10-K) · 단계: 상장(Nasdaq RKLB) · Neutron 개발 중(10-K 시점) · 희석 병기(FOUNDER) | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Peter Beck 창업·CEO·의장(2026 DEF 14A) · SC 13D/A(Amendment 5, 이벤트 2026-03-27, 제출 2026-03-30): 본인 기준 46,443,180주(보통주 7.51%). 희석(+30%)은 위험으로 병기 | https://www.sec.gov/Archives/edgar/data/1819994/000175392626000566/xslSCHEDULE_13D_X02/primary_doc.xml | 2026-10-04 | 확인 |
| 리더 | DEF 14A 2026-04-06: Peter Beck President·CEO·Chairman | https://www.sec.gov/Archives/edgar/data/1819994/000162828026023922/rklb-20260406.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001819994.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/rklb.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001819994.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Rocket Lab) → 이름 일치 15건·합계 $86.99M · 원본 docs/evidence_raw/usaspending/rklb.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Satellogic (satl)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: AI-first 위성군(Merlin, 개발 중)과 Aleph Observer — 수백 곳을 매일 상시 모니터링(FY2025 10-K) · 경제·유통: 에피소드식 영상 태스킹 → 상시 모니터링 구독(Aleph Observer)·Constellation as a Service · 2025 매출 $1,770만(2024 $1,287만, +38%, 10-K) · 단계: 상장(Nasdaq SATL) · 초기: … | https://www.sec.gov/Archives/edgar/data/1874315/000187431526000013/satl-20251231.htm | 2026-10-04 | 확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001874315.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/satl.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001874315.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Satellogic) → 이름 일치 4건·합계 $2.04M · 원본 docs/evidence_raw/usaspending/satl.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Synopsys (snps)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0000883241.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/snps.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0000883241.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Synopsys) → 이름 일치 20건·합계 $3.18M · 원본 docs/evidence_raw/usaspending/snps.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### T-Mobile (tmobile)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001283699.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/tmobile.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001283699.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(T-Mobile) → 이름 일치 20건·합계 $539.24M · 원본 docs/evidence_raw/usaspending/tmobile.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### TWG Global (twg)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(TWG Global) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/twg.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### Tempus AI (tem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 데이터 사업 잔여 계약가치(Remaining TCV) $11억 초과(2025-12-31, 추가 잠재 약 $3억 포함) · Insights 순매출유지율 약 126%(전년 동일 고객군 대비) · 미국 특허 230건 등재/허여(FY2025 10-K) · 점유율·마진은 미확인 | https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm | 2026-10-04 | 부분확인 |
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0001717115.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/tem.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0001717115.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Tempus AI) → 이름 일치 13건·합계 $68.02M · 원본 docs/evidence_raw/usaspending/tem.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### The Boring Company (boring)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 패러다임 | 기술: 터널 굴착·차량 이송으로 컨벤션 센터 구간 이동을 대체하는 지하 루프(LVCC Loop: 1.7마일·3개 역을 약 1년에 건설, 회사 주장) · 경제·유통: LVCVA 설계·시공 계약 No. 4570 약 $4,700만(확정가), 교차 캠퍼스 도보 45분 → 약 2분, 피크 4,500명/시간·일 3.2만 명(회사 페이지) · 2024 2.1마일 5개 역으로 확장 · LVCVA 운영 관리 계약(2021-… | https://boringcompany.com/projects/las-vegas-convention-center-loop | 2026-10-04 | 확인 |
| 패러다임 | 기술: 터널 굴착·차량 이송으로 컨벤션 센터 구간 이동을 대체하는 지하 루프(LVCC Loop: 1.7마일·3개 역을 약 1년에 건설, 회사 주장) · 경제·유통: LVCVA 설계·시공 계약 No. 4570 약 $4,700만(확정가), 교차 캠퍼스 도보 45분 → 약 2분, 피크 4,500명/시간·일 3.2만 명(회사 페이지) · 2024 2.1마일 5개 역으로 확장 · LVCVA 운영 관리 계약(2021-… | https://s3.documentcloud.org/documents/20702362/2021-1-management-agreement-feb-4-final.pdf | 2026-10-04 | 확인 |
| 정부 | LVCVA 운영 계약: 2026-07~2031-06 $2,500만 승인(Review-Journal 2차) — 지방정부 계약이고 운영 서비스라 gov 축은 부분확인(ind) 유지 | https://www.reviewjournal.com/local/traffic/las-vegas-tourism-agency-to-spend-25m-to-run-underground-vegas-loop-transit-system-3835592/ | 2026-10-04 | 부분확인 (2차(언론)) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Boring Company) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/boring.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### United Airlines (united)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 증명(참고) | SEC data.sec.gov 제출 목록(10-K·DEF 14A·13D/G·8-K·Form 4 색인) | https://data.sec.gov/submissions/CIK0000100517.json | 2026-10-04 | 확인(원자료) |
| 증명(참고) | SEC data.sec.gov XBRL companyfacts(매출·순이익·주식보상·현금 등) — 원본 일부를 docs/evidence_raw/sec/united.json에 보관 | https://data.sec.gov/api/xbrl/companyfacts/CIK0000100517.json | 2026-10-04 | 확인(원자료) |
| 정부 | USAspending spending_by_award 2021-10~ 조회(United Airlines) → 이름 일치 20건·합계 $19.92M · 원본 docs/evidence_raw/usaspending/united.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### 대한항공 (kal)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(Korean Air) → 이름 일치 20건·합계 $84.84M · 원본 docs/evidence_raw/usaspending/kal.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### 삼성전자 (samsung)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2026 Q2 실적(삼성전자 보도자료 2026-07-30): DS부문 매출 127.5조 원·영업이익 89.2조 원(DS 매출 전분기 대비 +56%), 메모리가 AI 서버 수요로 분기 최대 매출·이익, DRAM·NAND 비트 출하 사상 최고, 서버 매출 비중 최고, HBM4 판매 확대·업계 최초 HBM4E 샘플 출하(IR 컨퍼런스콜 자료). 전사 매출 171.5조 원·영업이익 89.5조 원. 회사 보고 수치 … | https://news.samsungsemiconductor.com/global/samsung-electronics-announces-second-quarter-2026-results/ | 2026-10-04 | 확인 |
| AI | IR 컨퍼런스콜 자료 2026-Q2: AI 서버 수요 대응 기록적 메모리 실적, HBM4/HBM4E | https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_2Q_conference_eng.pdf | 2026-10-04 | 확인 |
| 리더 | 이재용 회장(비창업자, 3세 승계) · 전영현 부회장(DS부문). 2025 사업보고서(KIND, 2025-12-31 기준): 최대주주 삼성생명보험 및 특수관계인 합산 21.16%(1,263,050,053주), 이재용 97,414,196주(약 1.65%). 창업 경영자 아님 → 부분확인 | https://kind.krx.co.kr/external/2026/03/10/001404/20260310003123/11011.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending(2023-10~): SAMSUNG ELECTRONICS CO.,LTD. DoD 복합기 임차 최대 $496만(SP700023C0003 등)·SAMSUNG HME AMERICA(NeuroLogica) VA·DLA X선 장비 유지보수·구매 건당 $0.7~4.9M — 상용 임대·유지보수라 부분확인 유지 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 부분확인 |
| 정부 | USAspending spending_by_award 2021-10~ 조회(Samsung) → 이름 일치 20건·합계 $196.79M · 원본 docs/evidence_raw/usaspending/samsung.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### 현대로템 (rotem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(Hyundai Rotem) → 이름 일치 0건·합계 $0.00M · 원본 docs/evidence_raw/usaspending/rotem.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

### 현대자동차그룹 (hyundai)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending spending_by_award 2021-10~ 조회(Hyundai Motor Company / Hyundai Motor America) → 이름 일치 1건·합계 $0.05M · 원본 docs/evidence_raw/usaspending/hyundai.json | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 원자료(판정은 계약 성격별로 별도) |

## 미 정부 계약 출처 링크 (2026-10-04, feat/gov-links)

계약 확인표에서 출처 주소가 없어 미확인으로 남았던 4곳을 1차 자료(USAspending 수여 페이지·SEC 제출 문서)로 다시 찾았습니다. 3곳은 출처를 달았고 1곳(Tesla)은 근거가 없어 미확인으로 둡니다.

### Centrus Energy (leu)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | DOE 발주 과제발주서 89243226FNE400212(수주 American Centrifuge Operating LLC) · 의무액 $9.0억, 옵션 포함 $10.7억 · 서명 2026-07-01, 이행 2026-07-06~2036-07-05 · 고순도 저농축 우라늄 생산 과제. 기관·금액 일치 | https://www.usaspending.gov/award/CONT_AWD_89243226FNE400212_8900_89243225DNE000022_8900 | 2026-10-04 | 확인(1차) |

주의: 본문에 적힌 ‘계약 체결 2026-06-30·2032-03까지 1톤 인도’ 중 체결일은 USAspending 서명일(2026-07-01)과 하루 차이, 인도 시한은 이 페이지로 확인되지 않아 본문은 그대로 두었습니다.

### X-Energy (xe)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | DOE 협력 협정 DE-NE0009040(Advanced Reactor Demonstration Program, X Energy LLC) · 연방 의무액 $9.22억, 민간 분담 $12.32억(약 50/50 비용분담) · 서명 2021-02-02, 이행 종료 2027-12-31 · 지출 누계 $5.81억 | https://www.usaspending.gov/award/ASST_NON_DENE0009040_089 | 2026-10-04 | 확인(1차) |

주의: 본문의 ‘누적 환급 5.47억(6/30)’은 회사 보고 수치라 그대로 두었고, USAspending 지출 누계는 더 늦은 시점의 더 큰 값입니다. 본문의 ‘2027-03까지 연장’은 USAspending 이행 종료일(2027-12-31)과 달라 확인되지 않았습니다.

### Voyager Technologies (voyager)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | 2026 2분기 실적 8-K 별첨(Ex-99.1): Golden Dome 수주 $8,430만, 고객·프로그램 복수 | https://www.sec.gov/Archives/edgar/data/1788060/000162828026051870/q22026-earningsreleasexex9.htm | 2026-10-04 | 확인(1차, 회사 공시) |
| 정부 | 2026 2분기 10-Q: 미 정부 순매출 $4,915만, 확정 수주잔고의 87.7%가 미 정부 | https://www.sec.gov/Archives/edgar/data/1788060/000162828026052292/ | 2026-10-04 | 확인(1차, 회사 공시) |
| 정부 | 같은 실적 보도자료(회사 사이트) | https://voyagertechnologies.com/press-releases/voyager-reports-record-second-quarter-2026-financial-results/ | 2026-10-04 | 부분확인(회사 자기 주장) |

주의: 수주 기관이 공시에 없고 고객에 방산 주계약사가 섞일 수 있어 기관은 ‘미공개(복수 고객)’, 시점은 ‘2026 2분기’로 적었습니다. USAspending에서 Voyager 이름으로 잡히는 계약은 없었습니다.

### Tesla (tesla)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending 수주자 ‘Tesla, Inc.’ 계약·보조금 조회 결과 없음. ‘Tesla’ 이름으로 잡힌 수주자는 Tesla Laboratories Inc.·Tesla Government Inc. 등 다른 회사 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인(부재 증명은 아님) |

연결할 미 정부 계약이 없고 현재 단계도 계약 단계가 아닌 산업 검증이라 출처 주소와 계약 확인표 항목을 추가하지 않았습니다.

## 아직 평가 대기인 회사와 1차 근거 부족 목록

### A. 1차 근거는 있으나 확인 축이 1개뿐

| 회사 | 현재 확인 축 | 시도한 것 | 부족한 것 |
|---|---|---|---|
| Polymarket (polymarket) | 패러다임(ICE 10-Q·IR) | ICE 10-Q(2026-06-30: Series D·E 장부가 약 $20억, 발행주식 22%·완전희석 14%) + CFTC 지정 명령(2025-07-09)·수정 명령(2025-11-24)·규칙 인증·무조치 서한 25-48; EDGAR 전문 검색 “Blockratize” Form D 2건(지분 미기재) | CFTC 인가는 조달 계약이 아니라 정부 축은 부분확인 유지; 리더는 Form D 임원 등재뿐(지분 미공개); AI 근거 없음 |
| LG에너지솔루션 (lges) | 패러다임 | 2026 Q2 컨퍼런스콜 대본(ESS 4배·수주 3조 원 중 AI 데이터센터 포함) | AI 기여분 분리 불가(부분확인); 리더는 CEO 전문경영인(창업자 아님); 정부 조달 없음(USAspending 0) |
| LG CNS (lgcns) | 패러다임·정부(산업) | DART 사업보고서(2025.12) 전수: 클라우드&AI 3.59조(59%, 증가율 15.8%→7.0%)·수주잔고 3.95조·최대주주 ㈜LG 44.96%·매출 약 51% LG 계열·CEO 보유 0주 | AI 증가율이 둔화되고 영업이익도 감소(AI 가속 아님), 창업자 아님(리더 부분), 계열 고정 수요의 경쟁성 미확인(독점 부분) |
| KT (kt) | 패러다임 | KT 2Q26 IR 원문 + Palantir 공식 뉴스룸 파트너십 글 + DART 사업보고서 | AX 정의가 넓고 B2B 매출 -2.3%라 AI 단독 가속 아님; 지배주주 없음; 독점 근거 없음 |
| 현대자동차그룹 (hyundai) | 패러다임 | USAspending ‘Hyundai Motor Company’ 1건($4.7만 차량 구매); HD현대중공업 함정 정비는 다른 회사(HD현대) | AI·정부·리더 모두 부분확인; 사업보고서 지분표 미조회 |
| Panasonic (panasonic) | 패러다임 | TDnet 결산 단신(2026-07-30)·뉴스룸 요약·보도자료(1차); AI 관련 매출 749억 엔(1.4배)·연간 3,100억 엔은 경영진 발표 대본·보도로만 확인(IR 발표자료 사이트는 이 환경에서 접속 차단) | 발표자료 원문 미열람이라 AI는 부분확인; 리더·정부 근거 부족(USAspending 상용 수리 $25만) |
| Synopsys (snps) | 패러다임 | 8-K·10-Q NVIDIA $20억 + NVIDIA 13F + DEF 14A 리더(de Geus 공동창업자 Executive Chair, 1% 미만) | AI 매출·마진 수치 공시 없음; CEO 비창업자; 네트워크 접근권 백분위가 확인 기준 미만 |
| Rackspace Technology (rxt) | 패러다임 | 10-K·DEF 14A: Apollo 약 52% 지배·CEO Kandiah 비창업자(2025-09) | AI·정부 수치 없음; 리더는 부분확인(PE 지배, 창업자 정보 없음) |
| T-Mobile (tmobile) | 패러다임 | 10-K·USAspending(국방 통신 상용 서비스) + T-Satellite Starlink 연결 회사 페이지(시스템 구성요소 근거) | 두 번째 확인 축 없음(엄격 정부 규칙 유지: 임차회선·광섬유 유지보수는 부분) |
| United Airlines (united) | 패러다임 | 회사 보도자료(2026-02-02: Starlink 300대 이상·승객 700만 명·만족도 약 2배) + 10-K · USAspending CRAF 항공운송(상용 서비스) | 시스템 핵심도는 구성요소 수준; 두 번째 확인 축 없음 |
| Recursion Pharmaceuticals (rxrx) | 패러다임 | 8-K 별첨 + DEF 14A(Gibson 공동창업자 Chair·의결권 9.9%, 후임 CEO Khan) | AI 기여 매출·성공률 수치 없음; 창업자가 CEO에서 물러나 리더는 부분확인 |
| MiNK Therapeutics (inkt) | 패러다임·리더 | DEF 14A: Buell 공동창업자·CEO, 실질 보유 7.9%(대부분 옵션), Agenus 43.7%(Form 4 2023-10 기준); USAspending NIAID STTR $0.61M | 커버리지 25%(네트워크·SoS·독점·AI 미확인); Agenus 최신 지분은 10-K 재확인 필요 |
| Armada (Armada AI) (armada) | 패러다임 | Series B 회사 보도자료(2026-05) · Palantir IR(2026-10-01 Certified Modular DC Partner) · 해군 CRADA·DOE MOU 회사 글 · CNBC; USAspending 정확 이름 0건; EDGAR 전문 검색 Form D 0건 | 수주 +540%·+2,000%는 기준 금액 없는 회사 주장(AI 부분); 해군은 CRADA·DOE는 MOU라 정부 부분; Form D 웹 검색에서도 미확인(EDGAR 전문 검색 403); 창업자 지분 비공개 |
| 현대로템 (rotem) | 패러다임(KIND 공시) | KIND 단일판매·공급계약 공시(폴란드 K2 USD 64.6억) + DART 사업보고서(최대주주 현대차 33.77%, 방산 점유율 ‘산출 곤란’ 명시) + 현대차그룹 뉴스룸 Anduril MOU | 정부 축은 미국 정부 기준이라 부분; 독점은 점유율 미공개로 미확인; AI는 MOU 단계 |
| Generate Biomedicines (genb) | 패러다임 | 10-Q(2026-06-30)·424B4·13G 2건·ClinicalTrials.gov GB-0895 Phase 3 2건 + NVIDIA 13F 833,325주(1차) | AI 설계가 임상 성공 확률·속도를 높였다는 독립 증거 없음(AI 부분); 창업자 겸 CEO 아님; 네트워크 접근권 백분위가 확인 기준 미만; 협업 매출 H1 -29% |
| 대한항공 (kal) | 패러다임·정부 | DART 사업보고서(2025.12): 무인기 양산 1호기, Anduril·Archer MOU, 항공우주 매출 7,796억(+31.5%) + USAspending 미 공군 창정비 | 커버리지 35%: AI·SoS·독점 미확인; 오너 가문 경영이라 리더 부분; Anduril 건은 시연·MOU 단계 |
| Butterfly Network (bfly) | 패러다임 | 10-Q(2026-06-30): 소프트웨어·서비스 +149.8%(Midjourney 공동개발 중심), 총마진 71.4% + DEF 14A(Rothberg 창업자·이사, Class B 의결권 과반) | 커버리지 25%: 네트워크·SoS·독점·AI 미확인; Rothberg는 CEO 아님(리더 부분); 단일 파트너 의존 |

### B. 1차 근거를 찾지 못한(또는 신원 불일치) 회사

| 회사 | 시도한 것 | 결과 |
|---|---|---|
| BigBear.ai (bbai) | 정부(ORION)·10-K 확보. 10-K 서술: 국가안보·여행·무역 AI 소프트웨어 | 10-K·DEF 14A 외 새 1차 근거 못 찾음. Palantir 경쟁사 태그(§8)가 있어 우선순위를 낮췄고 패러다임·AI·리더 근거가 약하며 영업권 손상이 큼 → 확인 축 추가 못함 |
| TWG Global (twg) | USAspending 0건; EDGAR 전문 검색 대체: 웹 검색 + Clear Channel 8-K 별첨(제3자 1차) | TWG 자체 공시·Form D 없음. 8-K 별첨은 Mark Walter Co-Chairman·CEO 발언과 사업 영역 서술까지만(리더 부분) |

<!-- ECO-SOURCES-BEGIN -->
---

# AI 생태계 데이터 추가 (2026-10-04)

> 관찰 노드 12곳(Sandisk·Western Digital·Seagate·ASML·Applied Materials·Lam Research·Vertiv·GE Vernova·Broadcom·Lockheed Martin·RTX·General Dynamics) 신규 출처, 층별 신호(`ECO_SIGNAL`)와 경보(`ECO_ALERT`)의 공시 문구 출처를 한 줄씩 적는다. 판정 기준은 위와 같다(확인=1차 문서, 부분확인=회사 자기 주장·사본·상용 서비스성). 점수는 산정하지 않았고(st:none) 평가 대기에 둔다. 층 태그(`ECO_TAG`)는 분류일 뿐 근거 표가 아니다.

## 회사별 출처 (URL 한 줄)

### Sandisk (sndk)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending 수령인 “Sandisk” 검색 0건(2026-10-04, 부재 증명 아님). 미 정부 조달 근거 없음. 다년 고객 계약은 10-K에 언급되나 금액 미공개. | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 미확인 |
| 독점·복리 | 낸드 플래시·SSD(데이터센터·엣지·소비자) 제조 판매 · Kioxia 합작(Flash Ventures)에 의존(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 데이터센터·엣지용 플래시 저장장치(10-K: AI 워크로드용 플래시 솔루션) · 경제·유통: FY2026 매출 $202.48억(+175%), 데이터센터 +437%·GB당 매출 +150%, 상위 10곳 44%·단일 10% 초과 없음(10-K) · 단계: 상장(2025-02 분리) · 가격 상승 구간의 첫 대규모 흑자 | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 확인 |
| 리더 | David Goeckeler CEO·이사(10-K 서명). 창업자 아님(WDC 분리 상장). 임원 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 부분확인 |
| AI | FY2026 10-K: 데이터센터 매출 $51.53억(전년 $9.60억, +437%)이 판매량과 가격 상승 덕이라고 서술, 제품을 AI 워크로드용 플래시로 소개. AI 수요가 증가분을 만들었다는 직접 문장은 없음 | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 미확인 |
| 경보(공시 문구) | [price_up] 공급을 줄여 수요에 맞추고 이번 분기부터 가격 인상을 시작했다고 실적 발표에서 밝힘 | https://www.sec.gov/Archives/edgar/data/2023554/000202355425000021/sndkq3fy25ex991-pressrelea.htm | 2026-10-04 | 확인 (2025-05-07) |
| 경보(공시 문구) | [price_up] 2026 회계연도 데이터센터·엣지 매출 증가 이유로 판매 증가와 가격 상승을 연차보고서에 적음 | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 확인 (2026-08-17) |

### Western Digital (wdc)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: 공군 고밀도 크로스포인트 MRAM(방사선 내성 전략 메모리) 개발 $2,394만(2023-11-08~2028-04-27). 개발성 계약이라 확정으로 분류. 정부 매출 비중은 미확인(10-K 매출 대부분 클라우드 89%). | https://www.usaspending.gov/award/CONT_AWD_FA945324CX006_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 독점·복리 | 하드디스크 제조(대용량 엔터프라이즈 HDD) · 클라우드 고객과 다년 장기 공급 계약(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI·클라우드 데이터 폭증에 따른 대용량 HDD 저장 수요(10-K) · 경제·유통: 클라우드 매출 89%(+38%), 출하 엑사바이트 +25%·엑사바이트당 가격 +8%, 상위 10곳 73%(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 확인 |
| 리더 | Irving Tan CEO·이사(10-K 서명). 창업자 아님. 임원 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 부분확인 |
| AI | FY2026 10-K: 클라우드 매출 +38%, 대용량 엔터프라이즈 제품 수요가 출하 증가를 이끌었다고 서술. 하이퍼스케일 고객이 AI 투자를 줄이면 타격이라고 위험에 명시. AI 수요가 증가분을 만들었다는 직접 문장은 없음 | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 미확인 |

### Seagate (stx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending “Seagate” 검색 결과는 무관한 법인뿐(Seagate Space Corporation·Seagate Construction Inc, 2026-10-04). 미 연방 조달 계약 근거 없음. | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 미확인 |
| 독점·복리 | 대용량 하드디스크(Mozaic 등) 제조 · 클라우드·OEM과 마스터 구매 계약 및 수요 예측 기반 납품(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 클라우드 인프라용 대용량 니어라인 HDD 수요(10-K) · 경제·유통: FY2026 매출 $121.95억(+34%), 한 고객 14%, 마스터 구매 계약·납품 일정 기반(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 확인 |
| 리더 | William D. Mosley 이사회 의장·CEO(10-K 서명). 창업자 아님. 임원 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 부분확인 |
| AI | FY2026 10-K: 매출 +34%가 니어라인 출하 증가(수요 상승)와 가격 인상 때문이라고 서술, 고객을 AI 클라우드 인프라 운영사로 소개. AI 수요가 증가분을 만들었다는 직접 문장은 없음 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 미확인 |
| 경보(공시 문구) | [price_up] 출하 증가와 회사가 단행한 가격 인상으로 2026 회계연도 매출이 34% 늘었다고 연차보고서에 적음 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 확인 (2026-08-04) |

### ASML (asml)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: ASML US LLC가 상무부(NIST) 노광 장비 유지보수를 받음($34만, 2025-08-16~2027-09-23) 등. 상용 서비스성이라 부분확인. 20-F: 미국·네덜란드 수출 허가가 판매 조건. | https://www.usaspending.gov/award/CONT_AWD_1333ND25PNB680074_1341_-NONE-_-NONE- | 2026-10-04 | 부분확인 |
| 독점·복리 | 첨단 반도체 노광(EUV·DUV) 장비와 설치 기반 서비스 · 장비 판매 후 서비스·업그레이드 매출 +26%(20-F) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 반도체(첨단 로직·HBM·DRAM) 증설에 쓰이는 노광 장비(20-F) · 경제·유통: 2025 순매출 €327억(+15.6%), 영업이익률 34.6%, 2026 가이던스 €340~390억(20-F) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Christophe Fouquet 사장·CEO·이사회 의장(20-F). 창업자 아님. 지분은 미확인 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 20-F(2025): 메모리 시장에서 HBM·DDR5 등 AI 응용이 핵심 성장 동력이라고 서술, 2026 EUV 매출 큰 폭 증가 전망(첨단 로직·DRAM). 2025 순매출 €327억(+15.6%). 회사 보고 수치 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 미확인 |

### Applied Materials (amat)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: 에너지부 배터리 음극 제조 연구 지원 $936만(2020-05~2023-12)·오크리지 연구소 협력 $140만(2022-10~2024-09). 보조금·연구 지원이라 조달 아님. 최근 3년 대형 조달 계약 없음. | https://www.usaspending.gov/award/ASST_NON_DEEE0009093_089 | 2026-10-04 | 미확인 |
| 독점·복리 | 증착·식각·검사 등 반도체 제조 장비와 서비스(Applied Global Services) · 서비스 매출 20% 안팎(10-Q) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 반도체 제조 투자에 쓰이는 증착·식각 장비(10-K: AI가 수요 요인) · 경제·유통: FY2025 매출 $283.68억(+4%), 최근 분기 $91.15억(+25%), 반도체 시스템 77%(10-Q) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 확인 |
| 리더 | Gary E. Dickerson 사장·CEO(10-K 서명). 창업자 아님. 지분은 미확인 | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 부분확인 |
| AI | 10-K: AI 기술이 서비스 대상 산업의 중요한 수요 요인이라고 서술. 최근 분기 매출 +25%. AI 수요가 증가분을 만들었다는 정량 문장은 없음 | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 미확인 |
| AI | FY2025 10-K: 매출 $283.68억(+4%), 설비 투자 $22.60억, AI가 수요 요인이라는 서술 | https://www.sec.gov/Archives/edgar/data/6951/000162828025056742/amat-20251026.htm | 2026-10-04 | 부분확인 |

### Lam Research (lrcx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending 수령인 “Lam Research” 검색 0건(2026-10-04, 부재 증명 아님). 미 정부 조달 근거 없음. | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 미확인 |
| 독점·복리 | 증착·식각·세정 장비와 고객 지원 서비스 · 매출 26% 증가(FY2026 10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI가 키우는 메모리·비메모리 웨이퍼 팹 투자용 장비(10-K 전망 문장) · 경제·유통: FY2026 매출 $232.33억(+26%), 총이익률 50.5%, 순이익 +35.6%(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 확인 |
| 리더 | Timothy M. Archer 사장·CEO(10-K 서명). 창업자 아님. 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 부분확인 |
| AI | 10-K 전망 문장: AI 시장이 메모리·비메모리 모두에서 웨이퍼 팹 투자를 키울 것이라고 서술. FY2026 매출 +26%. 증가분을 AI로 직접 귀속한 정량 문장은 없음 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 미확인 |

### Vertiv (vrt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: 법무부 UPS 배터리·팬 교체 $516만(2025-09-23~2027-09-22), 법무부 UPS 서비스 $355만(2024~2026), 국방부 UPS 유지보수·냉방기 교체 약 $50만대. 설비 유지보수라 상용 서비스성. | https://www.usaspending.gov/award/CONT_AWD_15F06725C0001055_1549_-NONE-_-NONE- | 2026-10-04 | 부분확인 |
| 독점·복리 | 데이터센터 전력·열 관리 설비와 서비스 · 수주잔고 $150억(10-K), 대부분 12~18개월 내 납품 예정 · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 데이터센터의 전력 밀도 상승에 맞춘 전력·냉각 인프라(10-K: NVIDIA 협력 언급) · 경제·유통: 수주잔고 $72억→$150억(2024→2025), 매출 $102.30억(+27.7%)(10-K) · 단계: 상장 · 성장 구간 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Giordano Albertazzi CEO(10-K 서명). 창업자 아님. 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 10-K: 수주잔고가 $72억→$150억으로 늘었고 주문이 납품 능력보다 앞선다고 서술, AI 네오클라우드 고객군 설명. AI가 증가분을 만들었다는 정량 문장은 없음 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 부분확인 |
| SoS | 관찰 노드 시스템 근거: NVIDIA 협력 문장 1개(Vertiv 10-K) | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 부분확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 부분확인 |
| 경보(공시 문구) | [supply_short] 주문이 납품 능력보다 앞서 쌓여 수주잔고가 $150억(전년 $72억)이 됐다고 연차보고서에 적음 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 확인 (2026-02-13) |
| AI | 10-Q(2026-06-30): 2분기 매출 $32.74억(+24.1%), 인수 매출 $1.30억 포함 | https://www.sec.gov/Archives/edgar/data/1674101/000162828026050609/vrt-20260630.htm | 2026-10-04 | 확인 |

### GE Vernova (gev)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: GE Vernova Operations LLC 국방부 연구개발 · DARPA ZENITH 2단계 $334만(2024-11-20~2026-06-17), 해군 EOD 연구 $433만(2021-11~2025-08), DARPA 대기 수분 추출 $1,431만(2020-11~2024-11). 풍력 터빈 유지보수 $265만은 상용 서비스. 규모는 매출 대비 작음. | https://www.usaspending.gov/award/CONT_AWD_HR001125C0309_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 독점·복리 | 가스터빈·전력망 장비와 서비스(장비 RPO $878억·서비스 RPO $885억, 10-Q) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: AI 데이터센터 전력 수요를 겨냥한 가스터빈·전력망 장비(10-Q: 슬롯 예약·선수금 증가) · 경제·유통: RPO $1,190억→$1,502억→$1,763억(2024-12→2025-12→2026-06), FY2025 매출 +9%(10-K·10-Q) · 단계: 상장 · 성숙 기업(분사 2024) | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 부분확인 |
| 리더 | Scott Strazik CEO·이사(10-K 서명). 창업자 아님(GE 분사). 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 10-K·10-Q에서 AI·데이터센터 수요가 매출·RPO 증가분을 만들었다는 직접 문장을 찾지 못함(슬롯 예약 계약 증가 서술만 확인) | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 미확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 2026-10-04 | 미확인 |

### Broadcom (avgo)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: “Broadcom Government Solutions LLC”에 국방부 SHIELD 초기 발주 $0(2026-01-21~2035-12-28) 1건. Broadcom Inc.와의 관계·금액 미확인. 다른 미 연방 조달 근거 없음. | https://www.usaspending.gov/award/CONT_AWD_HQ085926FF287_9700_HQ085926DF026_9700 | 2026-10-04 | 미확인 |
| 독점·복리 | 네트워킹 반도체와 맞춤 AI 가속기, 인프라 소프트웨어(VMware 등) · 반도체 매출 68%(3분기 누계, 10-Q) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 맞춤 AI 가속기(XPU)와 AI 네트워킹 칩(10-Q: 반도체 매출 증가 사유) · 경제·유통: 2026-08 분기 매출 $295.91억(+86%), 반도체 $208.39억(+127%)(10-Q) · 단계: 상장 · 성숙 기업 · 급성장 구간 | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 확인 |
| 리더 | Hock E. Tan 사장·CEO(10-K 서명). 창업자 아님. 지분은 DEF 14A 미대조로 미확인 | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 부분확인 |
| AI | 10-Q(2026-08-02 분기): 반도체 매출 $208.39억(+127%)이 맞춤 AI 가속기·AI 네트워킹 수요 덕이라고 서술, 총마진 69%. 회사 보고 수치 | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 미확인 |
| AI | FY2025 10-K: 매출 $638.87억(+23.9%), 주식 보상비 $75.68억, 영업현금 $275.37억 | https://www.sec.gov/Archives/edgar/data/1730168/000173016825000121/avgo-20251102.htm | 2026-10-04 | 확인 |

### Lockheed Martin (lmt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: Lockheed Martin Corporation 국방부 F-35 A/B/C 장기 선행 자금 계약 누적 award $245.88억(2022-12-23~2031-04-30). 같은 프로그램 LRIP 12 $351.36억(2017~2031)·LRIP 15 $301.55억(2019~2028). 10-K: 2025 매출의 72%가 미 정부(국방부 63%). | https://www.usaspending.gov/award/CONT_AWD_N0001923C0003_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 독점·복리 | 전투기(F-35)·미사일·우주 시스템 · 정부 장기 프로그램 계약, 수주잔고 $1,936억(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 자율·AI 기능을 넣은 방산 플랫폼(10-K: AI·자율·개방형 구조 활용 문장) · 경제·유통: FY2025 매출 $750.48억, 수주잔고 $1,936억, 정부 72%(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 확인 |
| 리더 | James D. Taiclet 회장·사장·CEO(10-K 서명). 창업자 아님. 지분은 미확인 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 10-K는 AI·자율 기술을 활용해 방위군을 더 민첩하게 만든다는 목표 문장만 있고 매출·마진 효과 수치 없음 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 미확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 미확인 |

### RTX (rtx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: Raytheon Company AMRAAM 공대공 미사일 Lot 39~40 $33.82억(2025-07-31~2030-05-30). SPY-6 레이더 생산 $32.66억(2022~2030)·OCX GPS $45.08억(2010~2026-11). 10-K: 미 정부 직접 매출 $332.79억(38%), 대외군사판매 $67.02억. | https://www.usaspending.gov/award/CONT_AWD_FA865925CB003_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 독점·복리 | 미사일·레이더·항공엔진 · 장기 정부 프로그램과 상업 항공 서비스, 수주잔고 $2,680억(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 방공·미사일·센서 시스템과 항공엔진(10-K: AI·자율 기술 도입) · 경제·유통: FY2025 매출 $886.03억(+9.7%), 수주잔고 $2,680억(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Christopher T. Calio 회장·CEO(10-K 서명). 창업자 아님. 임원 지분은 1% 미만(DEF 14A 문구) · 세부 미확인 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 10-K는 AI에 투자 중이며 통합 실패 시 사업이 불리해질 수 있다는 위험 문장만 있고 매출·마진 효과 수치 없음 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 미확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 미확인 |

### General Dynamics (gd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending: General Dynamics Land Systems MPF(기동 보호 화력) 공학·제조·개발 $13.51억(2018-12-17~2026-10-17). M1 에이브럼스 계열 $11.67억(2022-07~2026-12)·$12.04억(2022-02~2029-07). 10-K: 2025 매출의 68%($357.57억)가 미 정부. | https://www.usaspending.gov/award/CONT_AWD_W56HZV19C0036_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 독점·복리 | 잠수함·전차·비즈니스 제트·정부 IT · 정부 장기 프로그램, 수주잔고 $1,180억(10-K) · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: 정부 IT(AI/ML·클라우드)와 잠수함·지상 플랫폼(10-K: GDIT 포트폴리오) · 경제·유통: FY2025 매출 $525.50억(+10.1%), 수주잔고 $1,180억, 정부 68%(10-K) · 단계: 상장 · 성숙 기업 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 확인 |
| 리더 | Phebe N. Novakovic 회장·CEO(10-K 서명). 창업자 아님. 지분은 미확인 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 부분확인 |
| AI | 10-K는 GDIT 포트폴리오에 AI/ML을 나열할 뿐 매출·마진 효과 수치 없음 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 미확인 |
| SoS | 관찰 노드 시스템 근거: 핵심 노드와의 문서화된 통합 미수집(10-K 대조) | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 미확인 |
| 네트워크 | 허브 연결 근거(NVIDIA·SpaceX·Palantir·Anduril·Tesla 10-K 대조) | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 미확인 |

### Micron (micron)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 경보(공시 문구) | [supply_short] 수요가 공급보다 커서 고객별 공급 배분을 정해야 했다고 분기보고서에 적음 | https://www.sec.gov/Archives/edgar/data/723125/000072312526000015/mu-20260528.htm | 2026-10-04 | 확인 (2026-06-25) |
| 경보(공시 문구) | [sold_out] HBM이 2025년 물량까지 모두 팔렸고 가격도 이미 정해졌다고 실적 발표 자료에 밝힘 | https://fortune.com/company-assets/688/quartr/slides-2f03f-2024-12-18-09-57-05.pdf | 2026-10-04 | 부분확인 (2024-12-18) |

### Lumentum (lite)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 경보(공시 문구) | [supply_short] AI·클라우드 수요가 현재 공급을 앞질러 공급 배분을 정하고 있다고 연차보고서에 적음 | https://www.sec.gov/Archives/edgar/data/1633978/000162828026057358/lite-20260627.htm | 2026-10-04 | 확인 (2026-08-17) |

### 삼성전자 (samsung)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 경보(공시 문구) | [supply_short] 증산 노력에도 메모리 공급 부족이 이어질 전망이라고 2분기 실적 발표에서 밝힘 | https://news.samsung.com/my/samsung-electronics-announces-second-quarter-2026-results | 2026-10-04 | 확인 (2026-07-30) |

### SK하이닉스 (skh)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 경보(공시 문구) | [supply_short] 고객 수요가 공급 능력을 넘어서는 시장이라고 2분기 실적 발표에서 밝힘 | https://news.skhynix.com/en/q2-2026-business-results/ | 2026-10-04 | 확인 (2026-07-29) |

### 층 신호 · 칩 (eco_chip)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [chip] NVIDIA 데이터센터 매출 FY2026 $1,937억(전년 $1,152억, +68%) | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm | 2026-10-04 | 확인 (2026-01-25) |

### 층 신호 · 메모리·저장 (eco_mem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [mem] Micron 2026-09-03 분기 매출 $542.3억, 전년 같은 분기 $113.2억(약 4.8배) | https://www.sec.gov/Archives/edgar/data/723125/000072312526000018/a2026q4ex991-pressrelease.htm | 2026-10-04 | 확인 (2026-09-03) |

### 층 신호 · 장비·설계 (eco_equip)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [equip] Lam Research FY2026 매출 $232.3억(+26%), Applied Materials 2026-07-26 분기 매출 $91.2억(+25%) | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 2026-10-04 | 확인 (2026-07-26) |
| 층 신호 | [equip] Lam Research FY2026 매출 $232.3억(+26%), Applied Materials 2026-07-26 분기 매출 $91.2억(+25%) | https://www.sec.gov/Archives/edgar/data/6951/000162828026058235/amat-20260726.htm | 2026-10-04 | 확인 (2026-07-26) |

### 층 신호 · 네트워크·광 (eco_net)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [net] Broadcom 2026-08-02 분기 반도체 매출 $208.4억(+127%), 맞춤 AI 가속기·AI 네트워킹이 주도 | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm | 2026-10-04 | 확인 (2026-08-02) |

### 층 신호 · 전력·냉각 (eco_power)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [power] Vertiv 수주잔고 $150억(2025-12, 전년 $72억), GE Vernova 잔여 계약 의무 $1,763억(2026-06-30) | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 2026-10-04 | 확인 (2026-06-30) |
| 층 신호 | [power] Vertiv 수주잔고 $150억(2025-12, 전년 $72억), GE Vernova 잔여 계약 의무 $1,763억(2026-06-30) | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000148/gev-20260630.htm | 2026-10-04 | 확인 (2026-06-30) |

### 층 신호 · 데이터센터·네오클라우드 (eco_dc)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [dc] Amazon AWS의 AI 사업 연환산 매출 $250억 초과, AWS 매출 +37%(2026년 2분기) | https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Second-Quarter-Results/ | 2026-10-04 | 확인 (2026-06-30) |

### 층 신호 · 모델 (eco_model)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [model] SpaceX AI 부문 매출 2026 상반기 $33.79억(전년 $14.65억), 부문 영업손실 $37.26억 | https://www.sec.gov/Archives/edgar/data/1181412/000162828026052535/spcx-20260630.htm | 2026-10-04 | 확인 (2026-06-30) |

### 층 신호 · 응용 (eco_app)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [app] Palantir 2025 매출 $44.75억(전년 $28.66억, +56%) | https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm | 2026-10-04 | 확인 (2025-12-31) |

### 층 신호 · 로보틱스·방산 AI (eco_robo)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 층 신호 | [robo] Lockheed Martin 수주잔고 $1,936억(2025-12, 전년 $1,760억), RTX $2,680억, General Dynamics $1,180억 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 2026-10-04 | 확인 (2025-12-31) |
| 층 신호 | [robo] Lockheed Martin 수주잔고 $1,936억(2025-12, 전년 $1,760억), RTX $2,680억, General Dynamics $1,180억 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 2026-10-04 | 확인 (2025-12-31) |
| 층 신호 | [robo] Lockheed Martin 수주잔고 $1,936억(2025-12, 전년 $1,760억), RTX $2,680억, General Dynamics $1,180억 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 확인 (2025-12-31) |

## 찾지 못했거나 비워 둔 항목

- 층 신호: 파운드리·제조 층은 무료 1차 출처를 정리하지 못해 null. HBM 점유율은 미확인으로 비워 둠.
- 경보: 공시 문구가 없는 회사에는 만들지 않았다(NVIDIA 10-K는 게이밍 부문 공급 제약만 언급해 제외, Coherent·GE Vernova·Western Digital도 공급 부족·가격 인상 문구를 찾지 못해 제외). 가격 급등만으로 만든 경보 없음. 낙폭+매출 증가형 경보는 만들지 않음.
- Micron 2024-12 HBM 완판 문구는 회사 실적 발표 자료 사본(Fortune 호스팅)이라 부분확인. 회사 IR 원본 링크는 현재 최신 분기 자료로 덮어써져 있어 쓰지 않았다.
- 관찰 노드의 임원 지분(DEF 14A), 핵심 노드와의 직접 공급 계약, 고객별 매출 비중은 미확인으로 남김.
<!-- ECO-SOURCES-END -->





<!-- HLX-SOURCES-BEGIN -->
---

# 숨은 층 6신호와 가격 대비 기대 출처 (2026-10-04)

> 표시 전용 표다. 점수·구간·순위에 쓰지 않고, 투자 권유가 아니다. 1차 출처(SEC 공시, 연방 계약 기록, 회사·In-Q-Tel 공식 발표)를 우선했고 언론·정리 사이트는 부분확인까지만 올렸다.
> 판정 기준: 확인은 공시나 공식 기록에 사실로 적힌 것. 부분확인은 언론·정리 자료이거나 범위가 좁은 것. 미확인은 찾지 못했거나 이번에 읽지 않은 것이다.
> 재현: `python3 scripts/hidden_layer/facts.py`, `expect.py`, `build.py` 순서로 돌린다. 자세한 단계는 scripts/hidden_layer/README.md.

## 6번째 신호: 초기 후원 (ORIGIN)

### palantir

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 초기 자금 | In-Q-Tel 2005: CIA가 만든 투자 조직 In-Q-Tel이 2005년에 처음 투자했다고 In-Q-Tel 공식 계정이 밝혔다. 금액은 1차 자료에 없다. | https://www.linkedin.com/posts/in-q-tel_iqtat25-activity-7221875718211727360-rIIc | 2026-10-04 | 확인 |
| 인맥 자본 | Peter Thiel, Founders Fund 2003~: Thiel이 공동창업자이고 2003년부터 회장이다. Founders Fund 계열이 5% 넘게 보유한다고 상장 서류에 있다. | https://www.sec.gov/Archives/edgar/data/1321655/000119312520258493/d904406d424b4.htm | 2026-10-04 | 확인 |
| 매출 전이었나 (예) | In-Q-Tel 첫 투자는 2005년이다. 연방 계약 기록(USAspending)의 첫 건은 2008-07, 약 14만 달러다. | https://www.usaspending.gov/award/CONT_AWD_N0024408C0025_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### anduril

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 초기 자금 | In-Q-Tel 2017-08-30: In-Q-Tel 사례 페이지에 첫 투자일이 2017-08-30으로 적혀 있다. | https://www.iqt.org/portfolio-case-studies/anduril | 2026-10-04 | 확인 |
| 인맥 자본 | Founders Fund 2017-08: 창업 직후 시드 라운드를 Founders Fund가 이끌었다는 정리 자료가 있다. 회사나 SEC 서류로는 확인하지 못했다. | https://seedlist.com/startups/anduril | 2026-10-04 | 부분확인 |
| 매출 전이었나 (예) | 연방 계약 기록의 첫 건은 2019-03, 5만 달러다. 두 투자가 그보다 약 1년 반 앞선다. | https://www.usaspending.gov/award/CONT_AWD_FA875119PA027_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### joby

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 초기 자금 | In-Q-Tel 2021-03-19: 2021년 3월 In-Q-Tel과 정부 지원 계약을 맺고 주식 인수권을 줬다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1819848/000095017022004706/joby-20211231.htm | 2026-10-04 | 확인 |
| 매출 전이었나 (예) | 2021년과 2022년 연간 매출은 0이다(SEC 재무 자료). 국방부 첫 계약은 2019-08, 약 5만 달러다. | https://www.usaspending.gov/award/CONT_AWD_FA864919PA307_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### spacex

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 인맥 자본 | Founders Fund 2008-07~: Founders Fund 공동창업자 Luke Nosek이 2008-07부터 이사회에 있다고 상장 서류에 적혀 있다. | https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm | 2026-10-04 | 확인 |
| 인맥 자본 | Founders Fund 2008: 2008년 시리즈C를 이끌었다는 내용은 언론 보도 수준이다. 대시보드 연결선의 출처와 같다. | https://www.reuters.com/technology/space/former-spacex-engineer-seeks-help-end-us-dearth-special-uranium-fuel-2024-12-09/ | 2026-10-04 | 부분확인 |
| 매출 전이었나 (아니오) | 2008년 이전에 이미 해군연구소(2003, 350만 달러)와 국방부(2008-02, 400만 달러) 계약이 있었다. 매출이 없던 때의 돈이 아니다. | https://www.usaspending.gov/award/CONT_AWD_N0017303C6021_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### hims

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 인맥 자본 | Founders Fund 2020년 이전: 2020년 상장 합병 서류가 Founders Fund를 기존 주요 투자자로 적었다. 투자 시기는 서류에 없다. | https://www.sec.gov/Archives/edgar/data/1773751/000119312520260568/d74354dex991.htm | 2026-10-04 | 확인 |
| 매출 전이었나 (모름) | 투자 시기와 매출 전이었는지는 이 서류로 알 수 없다. | https://www.sec.gov/Archives/edgar/data/1773751/000119312520260568/d74354dex991.htm | 2026-10-04 | 미확인 |

### varda

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 초기 자금 | 미국 공군 SBIR 2021-08: 공군 SBIR 계약 약 44만 달러가 연방 계약 기록에 있다. | https://www.usaspending.gov/award/CONT_AWD_FA820421C0010_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 인맥 자본 | Founders Fund 2020-12: Founders Fund 안에서 만들어져 시드를 공동으로 이끌었다는 언론 보도가 있다. | https://techcrunch.com/2020/12/08/space-manufacturing-startup-varda-incubated-at-founders-fund-emerges-with-9-million-in-funding/ | 2026-10-04 | 부분확인 |
| 매출 전이었나 (예) | 시드(2020-12)가 공군 계약(2021-08)보다 앞선다. 매출 시점은 확인하지 못했다. | https://techcrunch.com/2020/12/08/space-manufacturing-startup-varda-incubated-at-founders-fund-emerges-with-9-million-in-funding/ | 2026-10-04 | 부분확인 |

### armada

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 인맥 자본 | Founders Fund 2023-12: 회사 보도자료에 Founders Fund가 주도한 5천5백만 달러 이상 모금이라고 적혀 있다. Trae Stephens가 이사회에 들어왔다. | https://www.businesswire.com/news/home/20231211233103/en/Armada-Raises-More-Than-%2455M-to-Bridge-the-Digital-Divide | 2026-10-04 | 확인 |
| 매출 전이었나 (예) | Forbes는 이 시점에 시험 고객만 있고 매출은 0이라고 썼다. | https://www.forbes.com/sites/alexkonrad/2023/12/11/armada-edge-computing-ai-spacex-starlink/ | 2026-10-04 | 부분확인 |

### generalmatter

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 인맥 자본 | Founders Fund 2024~2025: Founders Fund 안에서 1년간 키웠다는 회사 글이 기사에 인용됐다. 2025-04 시리즈A 주도는 2차 자료다. | https://world-nuclear-news.org/articles/us-uranium-enrichment-startup-emerges-from-stealth | 2026-10-04 | 부분확인 |
| 매출 전이었나 (모름) | 2024년 설립이다. 매출 기록은 찾지 못했다. | 출처 없음 | 2026-10-04 | 미확인 |

### crusoe

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 인맥 자본 | Founders Fund 2024-12: 2024-12 시리즈D 6억 달러를 Founders Fund가 이끌었다고 회사와 Reuters가 밝혔다. | https://www.reuters.com/technology/crusoe-secures-600-million-series-d-round-led-by-founders-fund-2024-12-12/ | 2026-10-04 | 확인 |
| 매출 전이었나 (아니오) | 네 번째 라운드라서 초기 자금이 아니다. | https://www.crusoe.ai/resources/newsroom/crusoe-closes-series-d-funding | 2026-10-04 | 부분확인 |

### Palantir 2003~2010 재시험 (HIDDEN_RETEST)

| 신호 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 2020년 이전에는 SEC 연차보고서가 없다. 첫 공식 제출은 2020-07이다. | https://data.sec.gov/submissions/CIK0001321655.json | 2026-10-04 | 미확인 |
| 공시 구조 | 같은 이유로 볼 서류가 없다. | https://data.sec.gov/submissions/CIK0001321655.json | 2026-10-04 | 미확인 |
| 선투자 | 재무제표가 공개되지 않았다. | https://data.sec.gov/submissions/CIK0001321655.json | 2026-10-04 | 미확인 |
| 인접 인수 | 당시 인수 기록을 1차 자료로 찾지 못했다. | 출처 없음 | 2026-10-04 | 미확인 |
| 잠금 | 연방 계약이 2008-07 국방부에서 시작해 2009~2010년에 법무부와 보건복지부로 넓어졌다. 고객이 묶였다는 증거는 아니다. | https://www.usaspending.gov/award/CONT_AWD_H9222209F0093_9700_GS35F0086U_4730 | 2026-10-04 | 부분확인 |
| 초기 후원 | In-Q-Tel 첫 투자 2005년(공식 계정), Thiel 공동창업과 Founders Fund 지분(상장 서류). | https://www.linkedin.com/posts/in-q-tel_iqtat25-activity-7221875718211727360-rIIc | 2026-10-04 | 확인 |

6개 중 확인 1, 부분확인 1, 미확인 4. 같은 시기 창업 회사 중 몇 곳이 같은 후원을 받았는지 기준선을 구하지 못했다. In-Q-Tel 투자처 목록이 자동으로 읽히지 않았다. 그래서 이 신호가 앞으로의 성과를 가려내는지는 모른다.

SEC 상장 서류(2020)에는 In-Q-Tel 이름이 없다. In-Q-Tel 확인은 그 조직 공식 계정의 글이다.

참고 주소: SEC 제출 목록 https://data.sec.gov/submissions/CIK0001321655.json 에서 Form D(REGDEX 포함)는 2005-03-22부터 2010년까지 열 건 넘게 있다. 종이 서류라 내용은 읽지 못했다(날짜만 확인).
In-Q-Tel 소개: https://www.iqt.org/about

## 5신호 표 (HIDDEN): 확인·부분확인 근거만 (미확인은 줄을 적지 않음)

### palantir

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: aip 0→22회, ontology 3→18회. | https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm | 2026-10-04 | 확인 |
| 공시 구조 | 정부와 상업 두 구분 그대로이고 AIP 매출 줄은 따로 없다. | https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm | 2026-10-04 | 부분확인 |
| 초기 후원 | In-Q-Tel 2005. CIA가 만든 투자 조직 In-Q-Tel이 2005년에 처음 투자했다고 In-Q-Tel 공식 계정이 밝혔다. 금액은 1차 자료에 없다. | https://www.linkedin.com/posts/in-q-tel_iqtat25-activity-7221875718211727360-rIIc | 2026-10-04 | 확인 |

### tesla

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: robotaxi 0→24회, optimus 0→7회. | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 확인 |
| 공시 구조 | 공시 부문은 자동차와 에너지 두 개뿐이다. 로봇택시와 로봇 매출 줄은 없다. | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 확인 |
| 잠금 | 충전망을 다른 제조사에 연다고 서술한다. 사용 수치는 읽지 않았다. | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 부분확인 |

### amazon

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 선투자 | 매출 대비 설비투자 13%→18%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001018724.json | 2026-10-04 | 확인 |

### amat

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 선투자 | 매출 대비 연구개발 11%→13%, 설비투자 3%→8%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0000006951.json | 2026-10-04 | 확인 |

### micron

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: hbm 1→35회, data center 8→41회. | https://www.sec.gov/Archives/edgar/data/723125/000072312525000028/mu-20250828.htm | 2026-10-04 | 확인 |
| 공시 구조 | 사업 단위가 시장 기준으로 다시 짜였다고 적었다. | https://www.sec.gov/Archives/edgar/data/723125/000072312525000028/mu-20250828.htm | 2026-10-04 | 부분확인 |
| 선투자 | 매출 대비 연구개발 10%→10%, 설비투자 36%→42%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0000723125.json | 2026-10-04 | 확인 |
| 잠금 | 고객과 장기 계약을 맺되 가격과 물량은 주기적으로 다시 협상한다고 적었다. | https://www.sec.gov/Archives/edgar/data/723125/000072312525000028/mu-20250828.htm | 2026-10-04 | 부분확인 |

### lite

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 선투자 | 매출 대비 연구개발 13%→12%, 설비투자 5%→15%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001633978.json | 2026-10-04 | 확인 |
| 인접 인수 | 영업권이 총자산의 9%에서 15%로 달라졌다. 무엇을 샀는지는 읽지 않았다. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001633978.json | 2026-10-04 | 부분확인 |

### cohr

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 선투자 | 매출 대비 연구개발 11%→10%, 설비투자 9%→15%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0000820318.json | 2026-10-04 | 확인 |
| 인접 인수 | 영업권이 총자산의 16%에서 24%로 달라졌다. 무엇을 샀는지는 읽지 않았다. | https://data.sec.gov/api/xbrl/companyfacts/CIK0000820318.json | 2026-10-04 | 부분확인 |

### snps

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: ansys 0→181회, simulation 5→28회, openlight 0→13회. | https://www.sec.gov/Archives/edgar/data/883241/000088324125000028/snps-20251031.htm | 2026-10-04 | 확인 |
| 공시 구조 | 부문이 반도체·시스템 설계와 소프트웨어 무결성에서 디자인 자동화와 디자인 IP로 바뀌었다. | https://www.sec.gov/Archives/edgar/data/883241/000088324125000028/snps-20251031.htm | 2026-10-04 | 확인 |
| 인접 인수 | Ansys 인수로 영업권이 총자산의 41%에서 56%로 늘었다. | https://www.sec.gov/Archives/edgar/data/883241/000088324125000028/snps-20251031.htm | 2026-10-04 | 확인 |

### oracle

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: multicloud 0→11회. | https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/orcl-20260531.htm | 2026-10-04 | 부분확인 |
| 공시 구조 | 사업 구분 이름이 클라우드·라이선스에서 클라우드·소프트웨어로 바뀌었다. | https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/orcl-20260531.htm | 2026-10-04 | 확인 |
| 선투자 | 매출 대비 연구개발 17%→15%, 설비투자 11%→83%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001341439.json | 2026-10-04 | 확인 |

### coinbase

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: onchain 0→47회, stablecoin 12→125회, deribit 0→20회. | https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm | 2026-10-04 | 확인 |
| 선투자 | 매출 대비 연구개발 16%→23%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001679788.json | 2026-10-04 | 확인 |
| 인접 인수 | Deribit 인수 등으로 영업권이 총자산의 3%에서 14%로 늘었다. | https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm | 2026-10-04 | 확인 |
| 잠금 | USDC 수익 배분과 자체 체인 Base를 연차보고서가 서술한다. 외부 사용 수치는 없다. | https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm | 2026-10-04 | 부분확인 |

### rklb

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: geost 0→32회, solar 4→26회. | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-04 | 부분확인 |
| 인접 인수 | GEOST 인수를 연차보고서에 적었고 영업권 비중이 올랐다. | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-04 | 확인 |

### joby

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: blade 0→88회, operator 9→41회. | https://www.sec.gov/Archives/edgar/data/1819848/000181984826000160/joby-20251231.htm | 2026-10-04 | 확인 |
| 인접 인수 | Blade 사업 인수를 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1819848/000181984826000160/joby-20251231.htm | 2026-10-04 | 확인 |
| 잠금 | 두바이에서 6년 독점 운영권을 얻었다고 적었다. | https://www.sec.gov/Archives/edgar/data/1819848/000181984826000160/joby-20251231.htm | 2026-10-04 | 확인 |
| 초기 후원 | In-Q-Tel 2021-03-19. 2021년 3월 In-Q-Tel과 정부 지원 계약을 맺고 주식 인수권을 줬다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1819848/000095017022004706/joby-20211231.htm | 2026-10-04 | 확인 |

### leu

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 선투자 | 매출 대비 연구개발 1%→4%, 설비투자 0%→4%. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001065059.json | 2026-10-04 | 부분확인 |

### apld

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 글 | 고른 낱말 4년 전→최근: hpc 0→151회, hyperscaler 0→32회, crypto 48→12회. | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 확인 |
| 공시 구조 | 채굴 부문이 매각으로 없어지고 HPC 데이터센터 호스팅이 새 부문으로 생겼다. | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 확인 |
| 선투자 | 설비투자가 0.58억 달러에서 28.7억 달러로 늘었다. 매출이 작았던 해라 비율은 쓰지 않았다. | https://data.sec.gov/api/xbrl/companyfacts/CIK0001144879.json | 2026-10-04 | 확인 |
| 잠금 | 대형 클라우드 회사와 약 15년 임대 계약을 맺었다고 연차보고서에 있다. | https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm | 2026-10-04 | 부분확인 |

### hims

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 초기 후원 | Founders Fund 2020년 이전. 2020년 상장 합병 서류가 Founders Fund를 기존 주요 투자자로 적었다. 투자 시기는 서류에 없다. | https://www.sec.gov/Archives/edgar/data/1773751/000119312520260568/d74354dex991.htm | 2026-10-04 | 확인 |

## 가격 대비 기대 (EXPECT)

가격은 Yahoo Finance 차트 공개 주소(https://query1.finance.yahoo.com/v8/finance/chart/{티커})의 종가다. 비공식 자료라 단서 수준이다. 재무는 SEC 재무 자료(https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json)와 아래 연차보고서다.

| 회사 | 기준일 | 결과 | 연차보고서 URL | 판정 |
|---|---|---|---|---|
| palantir | 2026-10-02 | 담긴 43% / 실제 33% / 보통 | https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm | 부분확인 |
| nvidia | 2026-10-02 | 담긴 20% / 실제 100% / 낮음 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm | 부분확인 |
| tesla | 2026-10-02 | 담긴 46% / 실제 5% / 높음 | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 부분확인 |
| hii | 2026-10-02 | 담긴 3% / 실제 5% / 보통 | https://www.sec.gov/Archives/edgar/data/1501585/000150158526000006/hii-20251231.htm | 부분확인 |
| avgo | 2026-10-02 | 담긴 25% / 실제 24% / 보통 | https://www.sec.gov/Archives/edgar/data/1730168/000173016825000121/avgo-20251102.htm | 부분확인 |
| amat | 2026-10-02 | 담긴 24% / 실제 3% / 높음 | https://www.sec.gov/Archives/edgar/data/6951/000162828025056742/amat-20251026.htm | 부분확인 |
| lrcx | 2026-10-02 | 담긴 26% / 실제 10% / 높음 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000037/lrcx-20260628.htm | 부분확인 |
| stx | 2026-10-02 | 담긴 33% / 실제 1% / 높음 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 부분확인 |
| vrt | 2026-10-02 | 담긴 18% / 실제 22% / 보통 | https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm | 부분확인 |
| lmt | 2026-10-02 | 담긴 5% / 실제 4% / 보통 | https://www.sec.gov/Archives/edgar/data/936468/000162828026004195/lmt-20251231.htm | 부분확인 |
| rtx | 2026-10-02 | 담긴 16% / 실제 5% / 높음 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000006/rtx-20251231.htm | 부분확인 |
| gd | 2026-10-02 | 담긴 8% / 실제 10% / 보통 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 부분확인 |
| lite | 2026-10-02 | 담긴 56% / 실제 20% / 높음 | https://www.sec.gov/Archives/edgar/data/1633978/000162828026057358/lite-20260627.htm | 부분확인 |
| snps | 2026-10-02 | 담긴 38% / 실제 12% / 높음 | https://www.sec.gov/Archives/edgar/data/883241/000088324125000028/snps-20251031.htm | 부분확인 |
| leu | 2026-10-02 | 담긴 15% / 실제 1% / 높음 | https://www.sec.gov/Archives/edgar/data/1065059/000162828026007117/leu-20251231.htm | 부분확인 |
| gev | 2026-10-02 | 담긴 22% / 실제 9% / 높음 | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000015/gev-20251231.htm | 부분확인 |

빈칸으로 둔 회사와 이유:

- amazon: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- wdc: 분사로 과거 매출을 같은 기준으로 비교할 수 없음
- micron: 최근 결산이 12개월보다 오래돼 계산하지 않음
- cohr: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- intel: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- oracle: 설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음
- net: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- coinbase: 금융업이라 고객 돈이 섞여 있어 계산하지 않음
- rklb: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- asts: 설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음
- satl: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- joby: 설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음
- archer: 매출 4년치 자료가 없음
- apld: 설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음
- hims: 주식보상비까지 빼면 벌어들이는 힘이 0 이하
- paypal: 금융업이라 고객 돈이 섞여 있어 계산하지 않음
- coreweave: 매출 4년치 자료가 없음
- spacex: SEC 10-K를 찾지 못함
- voyager: 매출 4년치 자료가 없음
- nebius: 설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음

<!-- HLX-SOURCES-END -->

<!-- R4-SOURCES-BEGIN -->
---

# 라운드 4 근거 보강 (2026-10-04)

> 대상: (a) 근거 없던 5곳(Armada·TWG·Panasonic·Generate Biomedicines·BigBear.ai), (b) AI 생태계 관찰 노드 12곳의 빈칸, (c) 평가 대기 중 확인 2축에 근접한 곳. 1차 출처(SEC 공시·8-K 별첨·DEF 14A·USAspending·회사 보도자료·회사 뉴스룸)만 판정에 쓰고, Yahoo·Naver·Toss·집계 사이트는 출처로 쓰지 않았다. 점수 규칙·가중치는 바꾸지 않았다. 확인=1차 문서의 수치·문장, 부분확인=회사 주장·상용 서비스성 계약·수치 일부, 미확인=출처 없음.

## 회사별 출처 (URL 한 줄)

### Armada (Armada AI) (armada)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | Galleon 모듈러 DC·Armada Platform·Sovereign AI Grid가 Palantir Sovereign AI OS 배포층(2026-10-01) · Johnson Controls와 모듈러 DC 글로벌 프레임워크 계약·투자, 애리조나 Galleon Forge One 제조시설(최대 40만 평방피트, 회사 PR 2026-05-19) · 복리·점유 수치는 미확인 | https://www.prnewswire.com/news-releases/armada-announces-agreement-with-johnson-controls-for-galleon-forge-one-raises-230m-in-oversubscribed-series-b-with-a-pre-money-valuation-of-2b-to-accelerate-deployment-of-the-us-ai-stack-and-support-explosive-customer-demand--302775720.html | 2026-10-04 | 부분확인 |
| 독점·복리 | Galleon 모듈러 DC·Armada Platform·Sovereign AI Grid가 Palantir Sovereign AI OS 배포층(2026-10-01) · Johnson Controls와 모듈러 DC 글로벌 프레임워크 계약·투자, 애리조나 Galleon Forge One 제조시설(최대 40만 평방피트, 회사 PR 2026-05-19) · 복리·점유 수치는 미확인 | https://www.armada.ai/blog/armada-230m-series-b-johnson-controls-galleon-edge-ai | 2026-10-04 | 부분확인 |
| 독점·복리 | USAspending 수령인 “Armada, Ltd.”(경비·교육 용역)와 “Armada Marine Robotics”는 별개 법인으로 판단해 Armada(엣지 AI)의 연방 계약에서 제외 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 (수령인명 일치 법인 아님) |
| 정부 | USAspending 재검색: “Armada” 검색 결과는 Armada, Ltd.(경비·교육 용역)·Armada Marine Robotics 등 별개 법인뿐. Armada(엣지 AI) 수령인 0건 | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### TWG Global (twg)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 정부 | USAspending 수령인 “TWG Global” 검색 0건(2026-10-04, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |
| 패러다임 | xAI·TWG·Palantir 공동 발표문(TWG 호스팅 PDF, 2025-05-06) 원문과 TWG AI×Palantir 파트너십 페이지 재확인 | https://twgglobal.com/wp-content/uploads/2025/08/xAI-TWG-Global-Palantir-Announcement_5.5.2025-FINAL_dc.pdf | 2026-10-04 | 부분확인 |
| 패러다임 | TWG AI×Palantir 파트너십 페이지 | https://www.twgglobal.com/palantirpartnership/ | 2026-10-04 | 부분확인 |
| 정부 | USAspending 수령인 “TWG Global” 재검색 0건(2026-10-04 라운드 4, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Panasonic (panasonic)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 회사 뉴스룸(2026-08-26 직접 열람): 2027년 3월기 1분기 결산 요약 제목이 “AI 인프라 관련·인접 사업 수요 증가로 연간 전망 상향”. TDnet 단신(2026-07-30): 연간 매출 전망 7조 6,000억→7조 8,000억 엔, 영업이익 5,500억→5,900억 엔. 사유 서술과 AI 매출 749억 엔(1.4배)·연간 3,100억 엔은 발표 대본·보도 인용만 있고 IR 발표자료 원문은 접속 차단이라 부분확… | https://www2.jpx.co.jp/disc/67520/140120260730502815.pdf | 2026-10-04 | 부분확인 |
| AI | 뉴스룸 요약 제목: AI 인프라 관련·인접 사업 수요 증가로 연간 전망 상향(2026-08-26) | https://news.panasonic.com/global/stories/18938 | 2026-10-04 | 부분확인 |
| 독점·복리 | Tesla 기가팩토리 원통형 셀 제조(Tesla IR·SEC 8-K) · Tesla 10-K(FY2025): 배터리 셀을 Panasonic·CATL 같은 공급사에 의존하고 인증 공급사가 매우 적다고 서술 · 데이터센터용 분산전원 시스템 점유 80%(회사 산정, Synergy Research 인용, 2025-12 기준, 뉴스룸 2026-03-25)와 FY2029 매출 목표 약 8,000억 엔 · 2023-04 이후 Tesla … | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | Tesla 기가팩토리 원통형 셀 제조(Tesla IR·SEC 8-K) · Tesla 10-K(FY2025): 배터리 셀을 Panasonic·CATL 같은 공급사에 의존하고 인증 공급사가 매우 적다고 서술 · 데이터센터용 분산전원 시스템 점유 80%(회사 산정, Synergy Research 인용, 2025-12 기준, 뉴스룸 2026-03-25)와 FY2029 매출 목표 약 8,000억 엔 · 2023-04 이후 Tesla … | https://news.panasonic.com/global/stories/18524 | 2026-10-04 | 부분확인 |
| SoS | Tesla 10-K(FY2025): 배터리 셀을 Panasonic·CATL 같은 공급사에 의존 | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | 뉴스룸 2026-03-25: 데이터센터용 분산전원 시스템 점유 80%(회사 산정, Synergy Research 인용) | https://news.panasonic.com/global/stories/18524 | 2026-10-04 | 부분확인 |
| 정부 | USAspending Panasonic Connect North America 국방부 태블릿·노트북 수리 $24.0만~$24.9만(상용 서비스성) | https://www.usaspending.gov/award/CONT_AWD_N6523625PE016_9700_-NONE-_-NONE- | 2026-10-04 | 부분확인 |
| 리더 | 대표이사 사장 집행임원 楠見 雄規(TDnet 단신 2026-07-30 표지). 창업자 지분·경영진 보유 주식은 이번에 미확인(일본 유가증권보고서 미대조) | https://www2.jpx.co.jp/disc/67520/140120260730502815.pdf | 2026-10-04 | 부분확인 |
| 정부 | USAspending 재검색: Panasonic Connect North America 국방부 수리 계약 3건(소액, 상용 서비스성) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 부분확인 |

### Generate Biomedicines (genb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-Q(2026-06-30)·8-K(2026-08-26 별첨 ERS 포스터): 컴퓨터로 설계한 단백질 3종이 사람 임상에 진입. GB-0895 1상(회사 보고): 300mg 반감기 약 98일, TSLP 친화도 tezepelumab 대비 약 20배, 천식 바이오마커 6개월 이상 감소, 3상 SOLAIRIA-1·2 진행. 임상 지표는 확인되나 AI 설계가 성공 확률·속도를 높였다는 독립 증거는 없음(회사 서술) → 부분확인 | https://www.sec.gov/Archives/edgar/data/2100782/000119312526365556/ck0002100782-ex99_1.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 수령인 “Generate Biomedicines” 재검색 0건(2026-10-04 라운드 4, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### BigBear.ai (bbai)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-Q(2026-06-30): Edge AI 의사결정 인텔리전스 공급, 2분기 매출 $3,675만(전년 $3,247만, +13%) 중 2025-12 인수한 Ask Sage 기여분이 $610만이라 인수분 제외 시 약 $3,065만으로 전년보다 낮음(계산). 2분기 순손실 $2,575만. AI로 성장했다는 문장·수치 없음 → 부분확인 | https://www.sec.gov/Archives/edgar/data/1836981/000183698126000064/bbai-20260630.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | 연방 정부 중심 매출 · 10-Q(2026-06-30) 백로그 $2.696억(확정 자금 $7,942만·미자금 $3,171만·옵션 $1.585억 등), 2분기 고객 4곳이 각각 매출 10~16% · 정부 계약은 편의에 의한 해지 조항 포함 · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1836981/000183698126000064/bbai-20260630.htm | 2026-10-04 | 부분확인 |
| 패러다임 | 기술: Edge AI 의사결정 인텔리전스(국가안보·공급망·디지털 신원) 공급, Ask Sage 인수(2025-12-31)(10-Q 사업 설명) · 경제·유통: None · 단계: 상장(NYSE) · 적자(2분기 순손실 $2,575만) · 발행주식 약 4.79억 주(희석 진행) | https://www.sec.gov/Archives/edgar/data/1836981/000183698126000064/bbai-20260630.htm | 2026-10-04 | 부분확인 |
| 리더 | Kevin McAleenan CEO(2025-01 임명, 회사 보도). 창업자 아님. DEF 14A(2026-04-28)·10-Q 기준 지분은 1% 미만 여부를 이번에 대조하지 못함 → 미확인. 2026-09-15 8-K(Item 5.02): 이사 Kirk Konert 사임(이견 없음 명시) | https://www.sec.gov/Archives/edgar/data/1836981/000183698126000028/bbai-20260428.htm | 2026-10-04 | 부분확인 |
| AI | 2026-07-31 8-K: Jefferies와 최대 1억 주 ATM 계약(희석 위험) | https://www.sec.gov/Archives/edgar/data/1836981/000119312526328866/d104731d8k.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending “BigBear.ai Federal, LLC”: ORION $606만(2025-03-03)·GFIM 후속 양산 $392만(2024-09)·SHIELD 초기 $0·SeaPort NxG 최소보장 | https://www.usaspending.gov/award/CONT_AWD_W519TC25C0017_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 리더 | Kevin McAleenan CEO(2025-01 임명, 회사 보도). 창업자 아님. DEF 14A(2026-04-28, 기준 2026-04-13): McAleenan 383,995주, 이사·임원 10명 합계 2,712,867주로 각각 1% 미만(발행주식 478,949,450주), 5% 초과 주주 행 없음. 2026-09-15 8-K(Item 5.02): 이사 Kirk Konert 사임(이견 없음 명시) | https://www.sec.gov/Archives/edgar/data/1836981/000183698126000028/bbai-20260428.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 재검색: BIGBEAR.AI FEDERAL, LLC 7건(ORION $606만·GFIM $392만·Ex-Im $338만·SHIELD/SeaPort 최소보장 등) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 확인 |

### Sandisk (sndk)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-05): 4분기 매출 $89.65억(전 분기 대비 +51%, 증가분의 약 1/3은 물량·2/3는 가격), FY2026 매출 $202.5억(+175%)에서 데이터센터 +437%는 고객 믹스 이동과 가격 상승 덕이라고 서술. AI를 증가 사유로 직접 쓴 문장은 없음(제품 소개 문구에만 AI 워크로드) · 10-K: 데이터센터 매출 $51.53억(+437%) | https://www.sec.gov/Archives/edgar/data/2023554/000162828026053346/sndkq4-26ex991xpressrelease.htm | 2026-10-04 | 부분확인 |
| 리더 | David Goeckeler 회장·CEO(10-K 서명). 창업자 아님(WDC 분리 상장). DEF 14A(2025-10-07, 기준 2025-09-05): Goeckeler 228,566주, 이사·임원 12명 합계 310,256주로 각각 1% 미만. 최대주주 FMR 14.1% | https://www.sec.gov/Archives/edgar/data/2023554/000162828025044481/sndk-20251006.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 수령인 “Sandisk” 재검색 0건(2026-10-04 라운드 4, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Western Digital (wdc)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-05): 4분기 매출 $37.47억(+44%), 총마진 54.1%. CEO는 사유를 “고객의 저장 수요 증가”와 데이터 생성 가속으로 서술(AI라는 말은 회사 소개 문구에만). 10-K: 클라우드 매출 +38%, 하이퍼스케일 고객의 AI 투자 감소가 위험. AI 수요가 증가분을 만들었다는 직접 문장은 없음 | https://www.sec.gov/Archives/edgar/data/106040/000162828026053305/a4ex991-pressreleaseq426.htm | 2026-10-04 | 부분확인 |
| 리더 | Irving Tan CEO·이사(10-K 서명). 창업자 아님. DEF 14A(2025-10-06, 기준 2025-09-08): Tan 292,066주, 이사·임원 13명 합계 613,937주로 각각 1% 미만. 최대주주 Vanguard 11.9% | https://www.sec.gov/Archives/edgar/data/106040/000162828025044298/wdc-20251006.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 재검색: Western Digital Technologies 공군 MRAM 개발 $2,394만(2023-11-08~2028-04-27) 1건뿐, 추가 계약 없음(2026-10-04) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 확인 |

### Seagate (stx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-07-28): FY2026 매출 $122억(+34%), 4분기 $36억. CEO Mosley는 성과 사유를 “견조한 클라우드 데이터센터 수요”로 쓰고, AI가 데이터 생성과 가치를 키우는 만큼 대용량 저장 수요가 오래 간다고 전망. AI가 올해 증가분을 만들었다는 직접 문장은 없음 · 10-K: 니어라인 출하 증가와 가격 인상 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000153/stxq42026pressreleasefinan.htm | 2026-10-04 | 부분확인 |
| 리더 | William D. Mosley 이사회 의장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-09-08, 기준 2026-08-07): Mosley 864,472주(직접 295,517 + 옵션 526,617 + RSU 42,338), 임원·이사 16명 합계 1,150,552주로 1% 미만 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000207/stx-20260908.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | 대용량 하드디스크(Mozaic 등) 제조 · 클라우드·OEM과 마스터 구매 계약 및 수요 예측 기반 납품 · 10-K 경쟁 항목에 HDD 경쟁사로 Western Digital·Toshiba 명시 · 점유·독점 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000153/stxq42026pressreleasefinan.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 수령인 “Seagate Technology” 재검색 0건(2026-10-04 라운드 4, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### ASML (asml)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 첨단 반도체 노광(EUV·DUV) 장비와 설치 기반 서비스 · 20-F: “ASML은 현재 세계에서 EUV 노광 시스템의 유일한 제조사”, 광학부품은 Carl Zeiss SMT 단일 공급(독점 계약) · 서비스 매출 +26% · 점유율 수치·독점 점수는 미산정 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 부분확인 |

### Applied Materials (amat)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-13, FY2026 3분기): CEO Gary Dickerson이 “AI의 빠른 확산이 재료공학 솔루션 수요를 전례 없이 키우고 있어” 2026년 반도체 시스템 매출 전망을 다시 올린다고 서술. 반도체 시스템 매출 $70.40억(전년 $55.64억), 총마진 55.3%. 회사 보고 수치 · 매출 중 AI 직접 귀속액은 미공개 | https://www.sec.gov/Archives/edgar/data/6951/000162828026056699/exhibit991q32026earningsre.htm | 2026-10-04 | 확인 |
| 리더 | Gary E. Dickerson 사장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-01-28, 기준 2025-12-31): Dickerson 1,398,872주, 현직 이사·임원 15명 합계 2,405,861주로 1% 미만 | https://www.sec.gov/Archives/edgar/data/6951/000119312526027307/d71992ddef14a.htm | 2026-10-04 | 부분확인 |

### Lam Research (lrcx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-07-29): 6월 분기 매출 $67.2억·비GAAP 영업이익률 38.4%. CEO Tim Archer가 “AI 주도 수요가 반도체 산업을 계속 재편하는 가운데” 기록적 매출·영업이익률·EPS를 냈다고 서술. FY2026 매출 $232.33억(+26%, 10-K). 회사 보고 수치 · 매출 중 AI 직접 귀속액은 미공개 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000033/lrcx_exhibitx991xq4x2026.htm | 2026-10-04 | 확인 |
| 리더 | Timothy M. Archer 사장·CEO·이사(10-K 서명). 창업자 아님. DEF 14A(2026-09-24, 기준 2026-09-04): Archer 1,535,779주, 현직 이사·임원 18명 합계 3,824,028주로 1% 미만 | https://www.sec.gov/Archives/edgar/data/707549/000070754926000047/lrcx-20260924.htm | 2026-10-04 | 부분확인 |
| 정부 | USAspending 수령인 “Lam Research” 재검색 0건(2026-10-04 라운드 4, 부재 증명 아님) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Vertiv (vrt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-Q(2026-06-30 분기) 경영진 논의: “AI와 고성능 컴퓨팅 채택이 전력·열·인프라 관리 솔루션을 포함한 데이터센터 인프라 수요를 키우고 있다”, AI 데이터센터 수요 급증에 맞춰 설비 증설. 8-K 별첨(2026-07-29): 2분기 순매출 $32.74억(+24%, 유기 +18%), 연간 순매출 전망 약 $140억(유기 +31%). 회사 보고 수치 · 매출 중 AI 직접 귀속액은 미공개 | https://www.sec.gov/Archives/edgar/data/1674101/000162828026050609/vrt-20260630.htm | 2026-10-04 | 확인 |
| AI | 8-K 별첨(2026-07-29): 2분기 순매출 $32.74억(+24%), CEO “AI와 범용 컴퓨트 수요가 계속 강해진다” | https://www.sec.gov/Archives/edgar/data/1674101/000162828026050323/q22026exhibit991vrt07292026.htm | 2026-10-04 | 확인 |
| 리더 | Giordano Albertazzi CEO(10-K 서명), David Cote 이사회 의장(Executive Chairman). 창업자 아님. DEF 14A(2026-04-24): 이사·임원 20명 합계 4,214,011주(1.10%) | https://www.sec.gov/Archives/edgar/data/1674101/000119312526174898/d18663ddef14a.htm | 2026-10-04 | 부분확인 |
| SoS | Vertiv IR(2025): NVIDIA GB300 NVL72 플랫폼용 냉각·전력 참조 아키텍처 개발, Omniverse SimReady 자산 제공 | https://investors.vertiv.com/news/news-details/2025/Vertiv-Develops-Energy-Efficient-Cooling-and-Power-Reference-Architecture-for-the-NVIDIA-GB300-NVL72-Platform-Available-as-SimReady-Assets-in-NVIDIA-Omniverse-Blueprint-for-AI-Factory-Design-and-Operations/default.aspx | 2026-10-04 | 부분확인 |
| SoS | Vertiv IR(2025): NVIDIA 800 VDC 전력 아키텍처 발표에 맞춘 포트폴리오(2026 하반기 출시 예정) | https://investors.vertiv.com/news/news-details/2025/Vertiv-Accelerates-AI-Infrastructure-Evolution-in-Alignment-with-NVIDIA-800-VDC-Power-Architecture-Announcement/default.aspx | 2026-10-04 | 부분확인 |
| 네트워크 | vrt–nvidia 간선: Vertiv 10-K FY2025와 Vertiv IR 참조 설계 문서 | https://investors.vertiv.com/news/news-details/2025/Vertiv-Develops-Energy-Efficient-Cooling-and-Power-Reference-Architecture-for-the-NVIDIA-GB300-NVL72-Platform-Available-as-SimReady-Assets-in-NVIDIA-Omniverse-Blueprint-for-AI-Factory-Design-and-Operations/default.aspx | 2026-10-04 | 부분확인 |

### GE Vernova (gev)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-07-22): CEO Scott Strazik이 “전기화 부문 데이터센터 수주가 올해 누적 $50억 초과, 2025년 전체의 2배 이상”이라고 서술. 2분기 수주 $242억(유기 +88%), 매출 $111억(+22%), 가스 장비 백로그·슬롯 예약 100→116GW, 백로그 $1,760억. 데이터센터 수주는 회사 보고 수치이나 AI라는 직접 귀속 문장은 없음 | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000147/gevpressrelease2q26.htm | 2026-10-04 | 부분확인 |
| 리더 | Scott Strazik CEO·이사(10-K 서명). 창업자 아님(GE 분사). DEF 14A(2026-04-03): 임원·이사 18명 합계 556,829주(직접 230,307 + RSU·옵션 326,522)로 1% 미만 | https://www.sec.gov/Archives/edgar/data/1996810/000199681026000049/gev-20260402.htm | 2026-10-04 | 부분확인 |

### Broadcom (avgo)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Hock E. Tan 사장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-03-02, 기준 2026-02-24): Tan 908,474주(1% 미만), 이사 Henry Samueli(Broadcom Corporation 공동창업자, 인수 후 대부분 주식 취득) 85,559,569주(1.8%), 이사·임원 13명 합계 89,467,014주(1.9%) | https://www.sec.gov/Archives/edgar/data/1730168/000119312526085691/d49254ddef14a.htm | 2026-10-04 | 부분확인 |
| AI | 8-K 별첨(2026-09-02): 3분기(2026-08-02) AI 반도체 매출 $167억(+221% YoY, 전 분기 대비 +54%), 4분기 AI 반도체 매출 $217억 전망, CEO “맞춤 AI 가속기·네트워킹 수요가 매우 강하다” | https://www.sec.gov/Archives/edgar/data/1730168/000173016826000076/avgo-08022026x8kxex99.htm | 2026-10-04 | 확인 |
| 정부 | USAspending 재검색: Broadcom Government Solutions LLC SHIELD 초기 발주 $0 1건뿐, Broadcom Inc.와의 관계 미확인(2026-10-04) | https://api.usaspending.gov/api/v2/search/spending_by_award/ | 2026-10-04 | 미확인 |

### Lockheed Martin (lmt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | James D. Taiclet 회장·사장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-03-26, 기준 2026-03-02): Taiclet 110,349주(주식 단위 포함), NEO·이사·임원 19명 합계 307,730주. 어떤 이사·임원도 1% 초과 보유 없음, 질권 설정 주식 없음 | https://www.sec.gov/Archives/edgar/data/936468/000093646826000004/lmt-20260326.htm | 2026-10-04 | 부분확인 |

### RTX (rtx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Christopher T. Calio 회장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-03-09, 기준 2026-02-17): 이사·임원 19명 합계 1,406,743주(SAR 행사 가능분 포함)로 1% 미만 | https://www.sec.gov/Archives/edgar/data/101829/000130817926000036/rtx014050-def14a.htm | 2026-10-04 | 부분확인 |

### General Dynamics (gd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Phebe N. Novakovic 회장·CEO(10-K 서명). 창업자 아님. DEF 14A(2026-03-27, 기준 2026-03-11): 이사·임원 25명 합계 3,775,919주(1.4%, 401(k) 보유분·미양도 제한 주식 포함) | https://www.sec.gov/Archives/edgar/data/40533/000130817926000168/gd014595-def14a.htm | 2026-10-04 | 부분확인 |
| 독점·복리 | 잠수함·전차·비즈니스 제트·정부 IT · 10-K: Land Systems는 Abrams 전차·Stryker의 단일 조달처(sole-source), Bath Iron Works는 DDG-51 구축함 건조 2개사 중 1곳 · 수주잔고 $1,180억 · 점유율 수치·독점 점수는 미산정 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 부분확인 |
| SoS | GDLS는 Palantir 소프트웨어·Anduril Spark 레이더를 플랫폼에 통합하는 파트너십을 발표 | https://www.gdls.com/software-partnerships-2025/ | 2026-10-04 | 부분확인 |
| SoS | GDLS는 Palantir 소프트웨어·Anduril Spark 레이더를 플랫폼에 통합하는 파트너십을 발표 | https://www.gdls.com/anduril-gdls-partnership/ | 2026-10-04 | 부분확인 |
| SoS | GDLS는 Palantir 소프트웨어·Anduril Spark 레이더를 플랫폼에 통합하는 파트너십을 발표 | https://www.anduril.com/news/anduril-partners-with-general-dynamics-land-systems-advancing-layered-defense-for-ground-forces | 2026-10-04 | 부분확인 |

### Synopsys (snps)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-26): 3분기 매출 $24.77억(전년 $17.40억), 연간 매출 전망을 중간값 $97.15억으로 올리며 사유를 “지속되는 AI 주도 수요”로 명시. CEO는 AI가 실리콘 IP·엔지니어링 솔루션 수요를 키운다고 서술. 한계: 전년 대비 증가에 Ansys 인수 효과가 섞여 있고 AI 귀속 매출은 미공개 · NVIDIA의 2025-12 보통주 $20억 투자(8-K·10-Q)는 별도 근거 | https://www.sec.gov/Archives/edgar/data/883241/000119312526368620/d157153dex991.htm | 2026-10-04 | 확인 |

### Rackspace Technology (rxt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 8-K 별첨(2026-08-10): 2분기 매출 $6.70억(+0.6%), 프라이빗 클라우드 $2.63억(+5%), 퍼블릭 $4.07억(-2%). CEO “규제 산업 기업이 AI를 시험에서 운영으로 옮기고 있다”, Managed Compute and Inference Platform 출시(AMD·Palantir 파트너). AI 매출·성장 기여 수치는 없고 총매출은 정체 → 부분확인 유지 | https://www.sec.gov/Archives/edgar/data/1810019/000181001926000092/rxt991_q22026.htm | 2026-10-04 | 부분확인 |

### Satellogic (satl)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 수직계열화(위성 설계·제조·운영)와 non-ITAR 설계, 단가 우위를 핵심 경쟁우위로 서술(FY2025 10-K, 회사 주장) · 점유·독점 수치와 독립 검증은 미확인 | https://www.sec.gov/Archives/edgar/data/1874315/000187431526000013/satl-20251231.htm | 2026-10-04 | 부분확인 |

### MiNK Therapeutics (inkt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 동종 iNKT 세포치료 · 10-K(2025-12-31): 미국 등록 특허 4건·해외 5건·출원 30건 이상, 99% 이상 순수 iNKT 제조 공정 서술, Agenus 라이선스로 면역항암 자산 접근 · 임상 단계라 독점·점유 수치 미확인 | https://www.sec.gov/Archives/edgar/data/1840229/000119312526134813/inkt-20251231.htm | 2026-10-04 | 부분확인 |

## 찾지 못했거나 비워 둔 항목 (라운드 4)

- Armada: 연방 계약 직접 수령인 0건(USAspending의 “Armada, Ltd.”는 경비·교육 용역 업체, “Armada Marine Robotics”는 해양 로봇 업체로 별개 법인이라 제외). Form D 등 SEC 등록 문서 없음. 창업자 Dan Wright의 지분·재임 성과, 고객 수주 증가율(+540%·+2,000%)의 기준 금액은 비공개라 리더·AI 축은 부분확인에 머문다. 확인 1축(패러다임)에서 늘지 않음.
- TWG Global: 비상장이라 공시 재무가 없고 USAspending 0건. 2025-05-06 공동 발표문 원문(TWG 호스팅 PDF)과 파트너십 페이지만 재확인. Mark Walter 지분·매출은 미확인.
- Panasonic: 회사 뉴스룸(2026-03-25) 데이터센터용 분산전원 점유 80%는 회사 산정(Synergy Research 인용)이라 독립 검증 전까지 부분확인. 2027년 3월기 1분기 결산 요약 제목은 AI 인프라 수요를 전망 상향 사유로 쓰지만, AI 관련 매출 749억 엔·연간 3,100억 엔은 발표 대본 인용뿐이고 IR 발표자료 원문은 접속 차단(Akamai)이라 AI 축은 부분확인 유지. 2023-04 이후 Tesla 물량·가격은 미확인(Tesla 10-K FY2025는 공급사 의존만 서술).
- Generate Biomedicines: SEC 8-K(2026-08-26) ERS 포스터로 GB-0895 1상 반감기 약 98일 등 회사 보고 임상 지표를 추가했으나, AI 설계가 성공 확률·속도를 높였다는 독립 증거는 없어 AI 축 부분확인 유지. 정부 계약은 USAspending 0건, SoS·비밀 축 근거 없음.
- BigBear.ai: 10-Q(2026-06-30)·DEF 14A로 백로그·고객 집중·지분(CEO 383,995주, 임원 합계 1% 미만)을 확인. 매출 +13%에서 Ask Sage 인수분($610만)을 빼면 전년보다 낮아 AI 성장 근거 없음(부분확인). 패러다임은 산업 경제·유통 변화 근거가 없어 b를 비워 부분확인. 정부 계약(ORION 등)은 이미 확인.
- 관찰 노드: Sandisk·WDC·Seagate의 8-K 별첨은 실적 사유를 데이터센터·클라우드 수요와 가격으로 서술하고 AI를 직접 귀속하지 않아 AI 축 부분확인으로 둠. GE Vernova는 데이터센터 수주 수치만 있고 AI 문구가 없어 미확인에서 부분확인으로만 올림. Lockheed·RTX·GD는 AI 효과 수치 없음. 핵심 노드와의 직접 공급 계약은 GD(Palantir·Anduril 통합 파트너십 보도, 일자 미확인)와 Vertiv(NVIDIA 참조 설계)만 1차 문서로 확인.
- SoS 역할(“강 · 과점 인프라”)은 이름·라벨로 올리지 않는 규칙(CHANGELOG)에 따라 ASML(EUV 세계 유일 제조사, 20-F)·GD(Abrams·Stryker sole-source, 10-K)도 독점·복리(부분확인) 문구로만 기록했다. SoS 승격은 소유자 결정 항목.
- 평가 대기 유지: Lockheed·RTX·GD·Sandisk·WDC·Seagate·GE Vernova(확인 1축), T-Mobile·United(정부 부분확인뿐), Korean Air·Recursion·Butterfly·Rackspace(확인 1축·커버리지 부족 또는 AI 수치 없음), Armada·Generate·Panasonic·BigBear.ai(위 사유).

<!-- R4-SOURCES-END -->

<!-- R5-SOURCES-BEGIN -->
---

# 라운드 5 근거 보강 (2026-10-05)

> 대상: 평가 대기 17곳과 근거 더 필요 59곳 중 빈칸이거나 1차 출처가 없는 칸. 구간 경계에 가까운 곳(확인 1칸만 부족하거나 점수 50 근처)과 한 번에 확인 가능한 칸을 먼저 봤다. 1차 출처(SEC 공시·DART·DEF 14A·20-F·회사 보도자료·정부 공개 문서)만 판정에 썼고, 언론·위키는 참고로만 표기했다. 찾지 못한 칸은 미확인으로 두고 이유를 적었다. 점수식·가중치·구간 규칙은 바꾸지 않았다.

## 회사별 출처 (URL 한 줄)

### Oracle (oracle)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Larry Ellison 창업(1977)·회장 겸 CTO(2014~)·최대주주. 2026-09-21 기준 1,158,375,174주(38.2%), CEO는 Clay Magouyrk·Mike Sicilia 공동. ⚠ 4.13억 주 질권 설정(마진 계좌 아님) | https://www.sec.gov/Archives/edgar/data/1341439/000119312526402816/orcl-20260925.htm | 2026-10-05 | 확인 (전: 부분확인, 위키백과 2차) |

### Micron (micron)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Mehrotra 의장·사장·CEO, SanDisk 공동창업자 출신(Micron 창업자 아님). 본인 1,084,078주, 이사·임원 18명 2,686,052주(각각 1% 미만, 발행 1,124,128,357주). 5% 초과 Vanguard 8.4%·BlackRock 7.6%·Capital World 6.3% | https://www.sec.gov/Archives/edgar/data/723125/000072312525000038/mu-20251125.htm | 2026-10-05 | 부분확인 (전: 코드에서 지워져 미확인으로 계산됨) |

### TSMC (tsmc)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | C.C. Wei 회장 겸 CEO(1998 입사, 2018~2024 CEO·부회장). 이사·임원 합계 60,237,681주(0.23%), 국가발전기금 6.38%(발행 25,932,524,521주, 2026-02-28 기준) | https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm | 2026-10-05 | 부분확인 (전: 미확인) |

### Foxconn (foxconn)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 | Young-Way Liu 회장 겸 총경리. 2025-03-31 기준 본인 656,219주, 이사 전원 2,139,297주. 창업자 Terry Gou의 일상 경영 이탈은 Taipei Times 2차 보도(참고용) | https://www.honhai.com/s3/reports/shareholders-meetings/2025/(%E8%8B%B1%E6%96%87%E7%89%88)%E9%B4%BB%E6%B5%B7114%E5%B9%B4%E8%AD%B0%E4%BA%8B%E6%89%8B%E5%86%8A-0428(%E4%B8%8A).pdf | 2026-10-05 | 부분확인 (전: 미확인) |

### ASML (asml)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 시스템 | 20-F(FY2025) 제품 설명: “ASML is currently the world’s only manufacturer of EUV lithography systems.” 광학부품은 Carl Zeiss SMT 단일 공급(같은 문서). 역할을 과점 인프라(강)로 올림. 점수 칸(c.s)은 비워 둠 | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-05 | 확인 (전: 미확인) |

### NAVER (naver)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 사업보고서(2025.12) 사업의 개요: “국내 1위 인터넷 검색 포털”을 기반으로 광고·커머스 매출. 서치플랫폼 영업수익 4,168,936백만 원(전체 12,035,007백만 원의 34.6%). 지식재산권 4,622건. 1위는 회사 서술이고 점유율 수치는 없음 | https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260313001021 | 2026-10-05 | 부분확인 (전: 미확인) |

### Joby Aviation (joby)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 10-K(FY2025): 2017년부터 FAA와 협의, 2020년 eVTOL 최초로 G-1 인증기준 4단계 서명, 개정 G-1은 2024-03 연방관보 게재. 기체·부품·제조·운항 수직통합 전략(회사 서술). 형식증명은 아직 없음 | https://www.sec.gov/Archives/edgar/data/1819848/000181984826000160/joby-20251231.htm | 2026-10-05 | 부분확인 (전: 미확인) |

### Red Cat (rcat)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 10-K(FY2025): Teal이 미 육군 SRR 양산사업 승자(2024-11), Teal 2는 Blue UAS 인증. FCC가 국방부 Blue UAS 목록 제품을 외국산 드론 제한의 예외로 둠(2026-01, 2027-01-01까지). 물량·점유 수치 없음 | https://www.sec.gov/Archives/edgar/data/748268/000162828026019861/rcat-20251231.htm | 2026-10-05 | 부분확인 (전: 미확인) |

### Varda Space (varda)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | FAA Part 450 재진입 운영자 면허를 처음 받아 2029년까지 W 시리즈 캡슐 재진입 허용(회사 보도자료, W-4 발사). W-5는 AFRL Prometheus 자금(공개 승인번호 AFRL-2026-0274), 5번째 임무·4번째 재진입. 비상장이라 매출·점유 수치 없음 | https://www.prnewswire.com/news-releases/varda-space-industries-launches-w-4-with-the-faas-first-ever-reentry-vehicle-operator-license-and-debuts-an-in-house-satellite-bus-302488811.html | 2026-10-05 | 부분확인 (전: 미확인) |
| 독점·복리(보조) | W-5 재진입 성공 보도자료(2026-01-29)와 임무 페이지 | https://www.prnewswire.com/news-releases/varda-space-industries-successfully-executes-w-5-mission-reentry-debuting-vertically-integrated-satellite-bus-302674203.html | 2026-10-05 | 부분확인 |

### Saronic (saronic)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | 회사 발표(2026-09): Corsair 양산 OT $4억 이상·400척 이상 제작, Marauder는 해군 MUSV 마켓플레이스 양산 계약 선정, Port Alpha(텍사스 브라운즈빌) 조선소 첫 계약 LCU. 계약 규모와 점유는 회사 서술이라 독립 검증 없음 | https://medium.com/saronic-technologies/u-s-navy-awards-saronic-contract-for-landing-craft-utility-lcu-vessels-72fbf987e097 | 2026-10-05 | 부분확인 (전: 미확인) |
| 독점·복리(보조) | Port Alpha $30억 이상 투자 계획, 루이지애나 조선소 $3억 증설(회사 보도자료 2026-07-16) | https://www.prnewswire.com/news-releases/saronic-to-build-port-alpha-americas-next-generation-shipyard-in-brownsville-texas-302827950.html | 2026-10-05 | 부분확인 |

### Tempus AI (tem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025): 비식별 환자 기록 860만 건 이상·임상 문서 16억 쪽 이상을 LLM 학습에 사용, 제약 상위 20곳 중 19곳과 거래. 총매출 $12.718억(전년 $6.934억). 알고리즘 제품 매출은 $2,020만(총매출 1.6%) | https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm | 2026-10-05 | 부분확인 (전: 미확인) |

### AbCellera Biologics (abcl)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025): AI·기계학습을 거의 모든 프로그램에 쓰고 성공에 중요했다고 회사가 믿는다고 서술하면서 “AI만으로는 약을 만들 수 없다”고 적음. 효과 수치와 독립 검증 없음 | https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm | 2026-10-05 | 부분확인 (전: 미확인) |

### Rocket Lab (rklb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025) 전문에서 인공지능·기계학습·AI 언급 없음 | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### AST SpaceMobile (asts)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025): 위성 부품 제조·조립·시험에 AI를 쓰는 투자와 AI 상업 기회를 서술할 뿐 사용 규모·효과 수치 없음 | https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### ImmunityBio (ibrx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025): 세포치료 제조에 AI와 로봇 자동화를 넣을 계획이라고 서술(계획 단계), 사용·효과 수치 없음 | https://www.sec.gov/Archives/edgar/data/1326110/000132611026000030/ibrx-20251231.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### MiNK Therapeutics (inkt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-K(FY2025): AI는 사이버 공격 위험으로만 언급, 사업 적용 서술 없음 | https://www.sec.gov/Archives/edgar/data/1840229/000119312526134813/inkt-20251231.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### HD현대중공업 / HD현대 (hd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 양사 공동 발표(2026-01-20): Foundry·AIP를 HD현대오일뱅크(2021~)·조선·건설장비에 사용, 정유 운영·예지 정비 성과 서술(수치 없음). 앞서 이 칸에는 출처가 비어 있었음 | https://www.businesswire.com/news/home/20260120055504/en/HD-Hyundai-and-Palantir-Expand-Group-Wide-Strategic-Partnership | 2026-10-05 | 부분확인 유지 (출처 추가) |

### Nokia (nokia)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | NVIDIA 10억 달러 지분 투자와 AI-RAN/6G 제휴(Nokia 공시 보도자료). 앞서 이 칸에는 출처가 비어 있었음 | https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/ | 2026-10-05 | 부분확인 유지 (출처 추가) |

### Centrus Energy (leu)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | Centrus·Palantir 공동 보도자료는 2026-03-12(협업 시작은 1월 말). 잠재 비용 절감 약 $3억은 식별한 값이지 실현 수치가 아님. 기존 “2026-01 제휴” 표기를 바로잡음 | https://www.centrusenergy.com/news/centrus-partners-with-palantir-to-drive-cost-savings-and-unlock-operational-efficiencies-in-major-expansion-of-u-s-uranium-enrichment-capacity/ | 2026-10-05 | 부분확인 유지 (일자 정정·출처 추가) |

### General Dynamics (gd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 최신 10-Q(2026-07-05 마감) 전문에 AI 언급 없음. 10-K도 GDIT 포트폴리오에 나열만 | https://www.sec.gov/Archives/edgar/data/40533/000004053326000032/gd-20260705.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### Lockheed Martin (lmt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 최신 10-Q(2026-06-28 마감) 전문에 AI 언급 없음 | https://www.sec.gov/Archives/edgar/data/936468/000162828026049411/lmt-20260628.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### RTX (rtx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 최신 10-Q(2026-06-30 마감) 전문에 AI 언급 없음 | https://www.sec.gov/Archives/edgar/data/101829/000010182926000027/rtx-20260630.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### United Airlines (united)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-Q(2026-06-30 마감) 전문에 AI 언급 없음 | https://www.sec.gov/Archives/edgar/data/100517/000010051726000139/ual-20260630.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### Butterfly Network (bfly)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 10-Q(2026-06-30 마감): 외부 AI 도구를 직원 업무에 쓴 소프트웨어 비용 증가만 언급, 제품·매출 AI 효과 서술 없음 | https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm | 2026-10-05 | 미확인 유지 (이유 기록) |

### Panasonic (panasonic)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 공식 결산 발표문(2026-07-30)은 열람했으나 AI 관련 매출 749억 엔·연간 3,100억 엔은 이 문서에 없고 IR 발표자료 PDF에만 있음. 이 박스에서 holdings.panasonic과 news.panasonic PDF가 접속 거부(Access Denied)라 원문 대조 불가. 판정 그대로 유지 | https://news.panasonic.com/uploads/tmg_block_page_image/file/40131/en260730-3-1.pdf | 2026-10-05 | 부분확인 유지 (원문 대조 실패) |

### Hadrian (hadrian)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | Factory 3 개소 보도자료(2026-01-29, 정정판): 투자 $2억·29만 평방피트·가동 중, 3개 시설 약 60만 평방피트. 설비 규모 사실뿐이고 고객 락인·인허가 선점·점유 근거가 없어 독점·복리로 세지 않음 | https://www.prnewswire.com/news-releases/hadrian-celebrates-ribbon-cutting-of-factory-3-f3-in-mesa-arizona-marking-major-milestone-in-ai-powered-manufacturing-expansion-302674488.html | 2026-10-05 | 미확인 유지 (이유 기록) |

### General Matter (generalmatter)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 독점·복리 | DOE가 2026-01-05 HALEU·LEU 농축 과제 3곳에 각 $9억(10년, 마일스톤 지급)을 발주. 가동 설비와 지급 실적이 없어 선점 지위로 세지 않음 | https://www.energy.gov/articles/us-department-energy-awards-27-billion-restore-american-uranium-enrichment | 2026-10-05 | 미확인 유지 (이유 기록) |

## 코드 정정

- `src/lens_data.js`의 `delete FOUNDER.micron;` 한 줄이 2026-10-03에 추가된 Micron 리더 근거를 지워서, 근거가 있는데도 리더 칸이 미확인으로 계산되고 있었다. 줄과 주석을 제거하고 DEF 14A(2025-11-25)로 근거를 갱신했다. 점수식은 그대로다.

<!-- R5-SOURCES-END -->

<!-- R6-SOURCES-BEGIN -->
---

# 라운드 6 근거 보강 (2026-10-05)

> 대상: 평가 대기 16곳(Panasonic 제외)과 근거 더 필요 59곳의 남은 미확인 칸, 구간 경계 5곳(Oracle · Saronic · Synopsys · HD현대 · Nokia), 2차 출처만 있던 칸. 1차 출처만 썼고(SEC 제출서류 · 정부 사이트 · 회사 보도자료), 찾지 못한 칸은 미확인으로 두고 이유를 적었다. 점수식 · 가중치 · 구간 규칙 · `src/app.js`는 바꾸지 않았다. 이 라운드는 PR #44(5차)가 아직 병합되지 않아 5차 브랜치 위에 쌓았다.
> SEC 사이트(www.sec.gov)가 이 작업 상자에서 자동 접근 제한(403)에 걸려 13F 표는 WebFetch로 읽었다. 문서 위치는 아래 URL에 적었다.

## 회사별 출처 (URL 한 줄)

### NVIDIA 13F (nvidia, 연결 라벨 7곳)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | 13F-HR(기준 2026-06-30, 제출 2026-08-14) 보유 8종 전체를 원문 표로 대조: Coherent 7,788,161주 · CoreWeave 47,213,353주 · Generate Biomedicines 833,325주 · Intel 214,776,632주 · Nebius 1,190,476주 · Nokia ADR 166,389,351주 · SpaceX 122,764,805주 · Synopsys 4,821,717주. 기존 연결은 모두 맞고 라벨에 주식 수만 보강 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000065/information_table.xml | 2026-10-05 | 확인(라벨 보강) |

### Founders Fund 13F (ff)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | FF Growth II Management 13F-HR(기준 2026-06-30, 제출 2026-08-14): SpaceX 22,839,450주(평가 약 39억 달러). 나머지 FF 펀드(II·III·IV·V·VI·VII·Growth)의 최신 13F-HR(기준 2025-12-31)에는 SpaceX가 없고 Bitmine · Compass Pathways · Rumble · Rafael · Rigetti 소량이거나 보유 없음이라 대시보드 노드와 겹치지 않음 | https://www.sec.gov/Archives/edgar/data/2106825/000210682526000004/infotable.xml | 2026-10-05 | 확인(라벨 보강) |
| 네트워크 | FF Growth II 제출서류 목록(문서 이름 infotable.xml) | https://www.sec.gov/Archives/edgar/data/2106825/000210682526000004/ | 2026-10-05 | 확인 |

### Baillie Gifford 13F (baillie)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|

### 연결 추가 (회사 발표 · 제출서류)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 (united→archer) | Archer 8-K 첨부(2021-01-29 구매계약): 최대 10억 달러 + 옵션 5억 달러. 10-K: 2022-08 선급금 1,000만 달러(100대분) | https://www.sec.gov/Archives/edgar/data/1824502/000121390021007941/ea134984ex99-3_atlascrest.htm | 2026-10-05 | 확인 |
| 네트워크 (rtx→anduril) | RTX · Anduril 고체 로켓 모터 연소 시험 성공(공군연구소 계약, 2025-10-07) | https://www.rtx.com/news/news-center/2025/10/07/rtx-and-anduril-complete-successful-test-of-advanced-solid-rocket-motor | 2026-10-05 | 확인 |
| 네트워크 (lmt→gd) | 록히드 · General Dynamics 고체 로켓 모터 전략 팀 협약(2024-08-13), 2025-10-14 진행 보도 | https://news.lockheedmartin.com/2024-08-13-lockheed-martin-and-general-dynamics-announce-solid-rocket-motor-strategic-teaming-agreement?asPDF=1 | 2026-10-05 | 확인 |
| 네트워크 (lmt→nvidia) | 록히드 · Verizon · Keysight · ODC · Astris AI NetSense 시연에 NVIDIA 기술 사용(2026-08-12 PR Newswire). 목록 페이지 기준이며 보도자료 본문 직접 열람은 못 함 | https://news.lockheedmartin.com/news-releases | 2026-10-05 | 부분확인(목록 문구 확인) |
| 네트워크 (gev→crusoe) | GE Vernova · Crusoe LM2500XPRESS 터빈 29기 주문(2025-07-22, 2024-12 10기 + 2025-06 19기) | https://www.gevernova.com/news/press-releases/ge-vernova-crusoe-announce-major-29-unit-aeroderivative-gas-turbine-deliver-ai-data-centers | 2026-10-05 | 확인 |
| 네트워크 (rklb→anduril) | Rocket Lab 보도자료: Anduril의 HASTE 극초음속 시험발사 3회, 3,000만 달러(2026-05-07) | https://investors.rocketlabcorp.com/news-releases/news-release-details/rocket-lab-awarded-30-million-contract-haste-hypersonic-rocket | 2026-10-05 | 확인 |

### Oracle (oracle) AI 칸 보강

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2026-09-10 분기 실적: 클라우드 인프라 매출 73.88억 달러(전년 33.47억, +121%), AI 클라우드 신규 계약 300억 달러 이상, 남은 계약 잔액 6,640억 달러(전년보다 2,090억 증가). 잉여현금흐름 -54억 달러, 설비투자 285억 달러, 신주 발행 약 200억 달러. 커지는 쪽만 확인되고 강해지는 쪽(마진 · 현금)은 반대 신호라 부분확인 유지 | https://www.prnewswire.com/news-releases/oracle-announces-q1-results-driven-by-triple-digit-growth-in-cloud-infrastructure-revenues-302875728.html | 2026-10-05 | 부분확인(근거 수치 보강) |

### Nokia (nokia) AI 칸 보강

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| AI | 2026-07-23 반기 보고서: AI·클라우드 고객 매출 +105%, 이 구간 수주 28억 유로, 네트워크 인프라 영업이익률 6.4%→8.1%. 마진 상승을 AI 몫으로 나누어 공시하지 않고 AI·클라우드 매출 절대액이 요약 공시에 없어 부분확인 유지. 확인으로 올리면 상위 구간으로 넘어가는 경계 판단이라 사용자 판단 대기 | https://www.nokia.com/newsroom/nokia-corporation-report-for-q2-and-half-year-2026/ | 2026-10-05 | 부분확인(근거 수치 보강) |

### Saronic (saronic) 출처 교체

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 | Palantir Warp Speed 신규 고객 6곳 발표(2025-03-13)에 Saronic 포함. Palantir IR 페이지로 교체(본문은 Nasdaq 게재본으로 대조) | https://investors.palantir.com/news-details/2025/Palantir-Warp-Speed-Accelerates-Announces-Six-New-Customers-That-Are-Re-Industrializing-American-Manufacturing/ | 2026-10-05 | 확인(출처 교체) |
| 정부 | USAspending 해군 확정 주문 N0003926FB060: Corsair 운용 29,042,424달러, 2026-07-01~2027-02-11. 소액 운용 주문이라 금액 칸은 계속 비움(생산 특례계약 3.92억 달러 등은 USAspending에서 확인되지 않음) | https://www.usaspending.gov/award/CONT_AWD_N0003926FB060_9700_47QTCA26D003X_4732 | 2026-10-05 | 확인 유지(보강) |

### HD현대 (hd) 출처 교체

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 · 시스템 · 독점 | HD현대중공업 보도자료: TENEBRIS(17m, 14t)를 Palantir와 공동 개발, 2026년 완성 목표. 첫 출처를 Naval News에서 회사 보도자료로 교체 | https://www.hd.com/en/newsroom/media-hub/press/view?detailsKey=3444 | 2026-10-05 | 확인(출처 교체) |
| AI | Palantir 그룹 협력 확대 공동 발표(2026-01-20)에는 Foundry 성과 금액 수치가 없고, 다른 1차 출처에서도 금액 수치를 찾지 못함 | https://www.businesswire.com/news/home/20260120055504/en/HD-Hyundai-and-Palantir-Expand-Group-Wide-Strategic-Partnership | 2026-10-05 | 부분확인 유지 |

### Hadrian · Nominal (2차 출처를 1차로 교체)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 네트워크 (ff→hadrian) | Hadrian 보도자료: 시리즈C 2.6억 달러를 기존 투자자 Founders Fund · Lux Capital이 주도(2025-07-17). 연결 종류를 미확인에서 확인으로 바꾸고 출처를 회사 글로 교체 | https://www.hadrian.co/blog/series-c | 2026-10-05 | 확인(2차→1차) |
| 네트워크 (ff→nominal) | Nominal 블로그: 추가 8,000만 달러, 기업가치 10억 달러, Founders Fund 주도(2026-03-05) | https://nominal.io/blog/series-b2 | 2026-10-05 | 확인(출처 보강) |

### Synopsys (snps) 점검

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 리더 · AI | 5차에서 넣은 DEF 14A · 8-K 근거를 다시 확인했고 바꿀 내용이 없음. 점수 47.3→48.9는 새 연결이 늘면서 전체 접근권이 다시 계산된 영향 | https://www.sec.gov/Archives/edgar/data/883241/000088324126000007/snps-20260219.htm | 2026-10-05 | 변경 없음 |

### 미확인으로 남긴 칸과 이유

| 회사 | 칸 | 이유 |
|---|---|---|
| Korean Air | 독점 · 복리 | DART 사업보고서(2025.12, rcpNo 20260318001125) 국제여객 점유율 17.7%(2025, 아시아나 11.7%), 국제화물 24.2%(아시아나 10.7%)로 독점 근거가 아님. 근거가 반대라 칸을 채우지 않음 |
| WDC · SNDK · STX | 네트워크 · 시스템 | 10-K에 고객 집중도 서술은 있으나 고객 이름이 없다고 검색 요약에 나올 뿐 이번에 원문을 직접 열람하지 못했고, 대시보드 노드와 이어지는 1차 출처 문서를 찾지 못함 |
| T-Mobile | 독점 · 복리 | 10-K 2.5GHz 보유량 서술은 이번에 원문 확인을 끝내지 못해 비움 |
| BigBear.ai · Rackspace | 시스템 · 네트워크 | 기존 연결(Palantir 경쟁 · 제휴) 외에 1차 출처 문서를 찾지 못함 |
| Butterfly · Korean Air · United · Lockheed · RTX · General Dynamics | AI | 수치로 효과를 밝힌 1차 문서를 찾지 못함(5차 이유 유지) |
| Panasonic | AI | IR PDF가 이 상자에서 접근 거부(Access Denied), 공식 보도자료에는 AI 매출 수치 없음 |
| 전 종목 | 숨은 사실(secret) | 판단 칸이라 1차 출처로 확인할 수 없어 분석 보류 유지 |

<!-- R6-SOURCES-END -->

<!-- NAUT-13D-BEGIN -->
---

# Nautilus (naut) a16z 지분 정정 (2026-10-05)

> 2026-04 DEF 14A의 13.9%는 당시 숫자였고, 이후 SEC 13D/A에서 a16z 계열이 계속 팔아 5% 아래로 내려갔다. 같은 13D 묶음에 a16z 펀드와 Andreessen·Horowitz가 모두 들어 있어 이 숫자가 a16z 계열 전체다. 5% 미만 별도 보유가 있어도 공시 의무가 없어 확인할 수 없다.

| 시점 | AH Bio Fund II | LSV Fund II | 합계 | 비율 | URL | 열람일 |
|---|---|---|---|---|---|---|
| DEF 14A (기준 2026-04-20) | 합산 | 합산 | 17,653,917주 | 13.9% (발행 127,078,855주) | https://www.sec.gov/Archives/edgar/data/1808805/000180880526000023/nautilusdef14a20260617a.htm | 2026-10-05 |
| 13D/A 2호 (사건 2026-06-26, 블록 3,590,863주 $2.00) | 8,366,966주 (6.6%) | 696,088주 (0.5%) | 9,063,054주 | 7.1% | https://www.sec.gov/Archives/edgar/data/1808805/000172572126000004/primary_doc.xml | 2026-10-05 |
| 13D/A 3호 (사건 2026-08-26, 제출 08-28) | 7,094,691주 (5.6%) | 590,241주 (0.5%) | 7,684,932주 | 6.0% (발행 127,255,223주) | https://www.sec.gov/Archives/edgar/data/1808805/000172572126000006/primary_doc.xml | 2026-10-05 |
| 13D/A 4호 (사건 2026-09-09, 제출 09-11) | 5,782,188주 (4.5%) | 481,047주 (0.4%) | 6,263,235주 | 4.9% | https://www.sec.gov/Archives/edgar/data/1808805/000123191926001165/primary_doc.xml | 2026-10-05 |

- 4호 문구: “The Reporting Persons ceased to be the beneficial owners of more than five percent of the Issuer's common stock on September 9, 2026.” 4호 기간(08-31~09-09) 장내 매각, 가격대 약 $0.90~1.03.
- 보유 주체: AH Bio Fund II(AH Bio Fund II-B 대리 보유 포함), Andreessen Horowitz LSV Fund II(II-B·II-Q 대리 보유 포함). 일반 파트너 AH Equity Partners Bio II·LSV II, 관리 멤버 Marc Andreessen·Ben Horowitz. 이 외 a16z 펀드의 NAUT 5% 보고는 없음.
- 같이 바로잡은 숫자: Perceptive 9.9%(DEF 14A) → 9.1%(11,634,211주, 13D/A 5호 제출 2026-08-14, 기준 2026-06-30, https://www.sec.gov/Archives/edgar/data/1808805/000119312526352644/primary_doc.xml). Cercano/Vulcan 5.6%·Madrona 5.3%는 DEF 14A(기준 4/20) 그대로.
- 주가: Yahoo chart 일봉으로 2026-10-02 종가 $1.96 확인(10-01 $1.57). 52주 고가 $4.31, 고점 대비 -54.5%. 이전 값 $1.57은 10-01 종가였음.
- 판정: a16z→NAUT 연결은 문서로 확인된 보유라 유지하되 라벨을 4.9%로 바꿈. 지분율은 점수에 쓰이지 않아 NAUT 점수·구간 변화 없음.
<!-- NAUT-13D-END -->

<!-- UNIQ-SOURCES-BEGIN -->
---

# 유일한 점 표 출처 (2026-10-04)

> 대상: 상위 11곳, 평가 대기에 새로 넣은 AI 생태계 12곳, 그 밖의 근거 더 필요 회사. 한 줄은 "이 회사만 가진 점"이고 점수·순위·묶음에는 쓰지 않는다. 1차 출처(SEC 공시, USAspending 계약 기록, 회사 공식 발표)만 쓰고 언론·시세 사이트는 쓰지 않았다.
> 판정 기준: 확인은 공시나 정부 계약 기록에 사실로 적힌 것. 부분확인은 회사가 첫째·선두·몇 곳 안 된다고 스스로 쓴 것처럼 범위가 좁거나 홍보 성격인 것. 미확인은 1차 출처에서 "유일"에 해당하는 글을 찾지 못한 것으로 한 줄을 비웠다.
> 정부 계약은 USAspending의 "경쟁 여부" 항목이 "경쟁 없음, 한 곳만"으로 적힌 건만 "경쟁 없이 이 회사 한 곳과 맺었다"로 옮겼다. 어려운 설명 표시(h)는 회사 스스로의 소개 글이 서로 다른 사업에 걸친 두 곳(SpaceX, Nebius)에만 달았다.

## 회사별 출처 (URL 한 줄)

### SpaceX (xAI·X 포함) (spacex)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 2023년부터 매년 전 세계 궤도 발사 무게의 80% 넘게 날랐다고 회사가 상장 서류에 적었다. | https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm | 2026-10-04 | 확인 |
| 설명 어려움 표시 | 스스로 우주, 위성 인터넷, 인공지능을 함께 하는 유일한 회사라고 소개한다 | https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm | 2026-10-04 | 확인 |

### Palantir (palantir)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미 국방부가 경쟁 없이 이 회사 한 곳과만 맺은 계약이 있다. 메이븐 스마트 시스템 개발 약 2억 9,300만 달러, 2024년 6월. | https://www.usaspending.gov/award/CONT_AWD_W911QX24F0053_9700_W911QX24D0012_9700 | 2026-10-04 | 확인 |

### NVIDIA (nvidia)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 칩과 칩을 잇는 장치와 소프트웨어를 한 회사가 묶어 판다. 소프트웨어가 6,000개 응용 프로그램을 지원한다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm | 2026-10-04 | 부분확인 |

### Anduril (anduril)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미 국방부가 경쟁 없이 이 회사 한 곳과만 맺은 계약이 있다. 래티스 소프트웨어 사용권 약 1억 4,200만 달러, 2026년 3월. | https://www.usaspending.gov/award/CONT_AWD_W9128Z26FA005_9700_W9128Z26DA001_9700 | 2026-10-04 | 확인 |

### 삼성전자 (samsung)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 업계 처음으로 HBM4E 샘플을 주요 고객에게 보냈다고 2분기 실적 발표에서 밝혔다. | https://news.samsungsemiconductor.com/global/samsung-electronics-announces-second-quarter-2026-results/ | 2026-10-04 | 부분확인 |

### Tesla (tesla)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 자동차, 에너지 저장, 충전망을 한 회사가 직접 만든다. 이 수직 통합 방식이 다른 회사와 차이를 만든다고 회사가 적었다. | https://www.sec.gov/Archives/edgar/data/1318605/000162828026003952/tsla-20251231.htm | 2026-10-04 | 부분확인 |

### SK하이닉스 (skh)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | HBM4를 세계에서 처음 대량 생산할 체계를 갖췄다고 2025년 9월 회사가 발표했다. | https://news.skhynix.com/en/sk-hynix-completes-worlds-first-hbm4-development-and-readies-mass-production/ | 2026-10-04 | 부분확인 |

### Nebius (nebius)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | AI 전용 클라우드를 대규모로 운영하는 곳은 세계에 몇 곳 없다고 회사가 적었다. | https://www.sec.gov/Archives/edgar/data/1513845/000110465926052948/nbis-20251231x20f.htm | 2026-10-04 | 부분확인 |
| 설명 어려움 표시 | 같은 그룹 안에 AI 클라우드, 자율주행과 배달 로봇, 교육 사업이 함께 있다 | https://www.sec.gov/Archives/edgar/data/1513845/000110465926052948/nbis-20251231x20f.htm | 2026-10-04 | 확인 |

### Intel (intel)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미국에서 첨단 반도체 설계 연구와 대량 생산을 함께 하는 회사는 이 회사뿐이라고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/intc-20251227.htm | 2026-10-04 | 확인 |

### Nokia (nokia)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 세계 최초로 50기가급 광 가입자망 장비를 냈다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/924613/000162828026015034/nok-20251231.htm | 2026-10-04 | 부분확인 |

### Centrus Energy (leu)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미 원자력규제위원회 허가를 받고 농도 20%까지 우라늄을 실제로 농축하는 회사는 이 회사뿐이라고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1065059/000162828026007117/leu-20251231.htm | 2026-10-04 | 확인 |

### HII (Huntington Ingalls) (hii)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미국에서 핵 추진 항공모함을 설계하고 짓는 곳은 이 회사뿐이라고 연차보고서에 적었다. 항공모함 건조 계약 두 건은 미 해군이 경쟁 없이 이 회사에만 줬다. | https://www.sec.gov/Archives/edgar/data/1501585/000150158526000006/hii-20251231.htm | 2026-10-04 | 확인 |
| 유일한 점 | 같은 줄의 보조 근거 | https://www.usaspending.gov/award/CONT_AWD_N0002416C2116_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |
| 유일한 점 | 같은 줄의 보조 근거 | https://www.usaspending.gov/award/CONT_AWD_N0002415C2114_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### Voyager Technologies (voyager)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 국제우주정거장에 붙은 민간 소유 상설 모듈은 이 회사의 비숍 에어락이 처음이자 유일하다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1788060/000162828026016543/voyg-20251231.htm | 2026-10-04 | 확인 |

### AST SpaceMobile (asts)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 스마트폰과 바로 통신하는 우주 광대역망을 만드는 첫 회사이자 유일한 회사라고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm | 2026-10-04 | 부분확인 |

### Rocket Lab (rklb)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 민간이 운영하는 궤도 발사장은 세계에 몇 곳 없다고 회사가 적었다. 뉴질랜드 마히아에 있다. | https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm | 2026-10-04 | 부분확인 |

### Tempus AI (tem)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 임상 정보와 분자 정보를 짝지은 자료실이 세계 최대급이라고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm | 2026-10-04 | 부분확인 |

### Satellogic (satl)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 위성을 직접 설계해 만들고 운영하는 지구관측 회사다. 미국 무기수출 규제를 받지 않는 설계라고 회사가 적었다. | https://www.sec.gov/Archives/edgar/data/1874315/000187431526000013/satl-20251231.htm | 2026-10-04 | 부분확인 |

### Joby Aviation (joby)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 두바이 도로교통청이 6년 동안 에어택시 독점 운영권을 이 회사에 줬다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/1819848/000181984826000160/joby-20251231.htm | 2026-10-04 | 확인 |

### Coherent (cohr)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 레이저, 광 송수신기, 소재를 부품 단계부터 직접 만드는 회사라고 스스로 밝혔다. | https://www.sec.gov/Archives/edgar/data/820318/000082031826000020/iivi-20260630.htm | 2026-10-04 | 부분확인 |

### Sandisk (sndk)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 일본의 낸드 메모리 공장 8곳을 키옥시아와 함께 운영한다고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/2023554/000162828026057406/sndk-20260703.htm | 2026-10-04 | 부분확인 |

### Western Digital (wdc)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 하드디스크 경쟁사로 씨게이트와 도시바 두 곳만 이름을 올렸다. | https://www.sec.gov/Archives/edgar/data/106040/000162828026057139/wdc-20260703.htm | 2026-10-04 | 부분확인 |

### Seagate (stx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 하드디스크 경쟁사로 웨스턴디지털과 도시바 두 곳만 이름을 올렸다. | https://www.sec.gov/Archives/edgar/data/1137789/000113778926000159/stx-20260703.htm | 2026-10-04 | 부분확인 |

### ASML (asml)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 극자외선 노광 장비를 만드는 곳은 세계에서 이 회사뿐이라고 연차보고서에 적었다. 렌즈와 거울은 독일 칼 자이스 한 곳에서만 받는다. | https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm | 2026-10-04 | 확인 |

### Lockheed Martin (lmt)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미 국방부가 F-35 전투기 부품 선발주 계약 약 246억 달러를 경쟁 없이 이 회사에만 줬다. | https://www.usaspending.gov/award/CONT_AWD_N0001923C0003_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### RTX (rtx)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 미 국방부가 중거리 공대공 미사일 양산 계약 약 34억 달러를 경쟁 없이 이 회사에만 줬다. | https://www.usaspending.gov/award/CONT_AWD_FA865925CB003_9700_-NONE-_-NONE- | 2026-10-04 | 확인 |

### General Dynamics (gd)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 유일한 점 | 에이브럼스 전차와 스트라이커 장갑차를 만드는 곳은 이 회사 한 곳이라고 연차보고서에 적었다. | https://www.sec.gov/Archives/edgar/data/40533/000004053326000006/gd-20251231.htm | 2026-10-04 | 확인 |

### 미확인으로 두고 한 줄을 비운 곳

이번에 본 1차 출처에서 "유일"에 해당하는 글을 찾지 못했거나 아직 조사하지 못했다. 열람일 2026-10-04. 아래 회사는 한 줄을 채우지 않았다.

Oracle, Archer Aviation, Anthropic, HD현대중공업 / HD현대, OpenAI, Ondas, Palladyne AI, CoreWeave, NAVER, LG에너지솔루션, General Matter, Crusoe, Scale AI, Neuralink, The Boring Company, Polymarket, PayPal, Figure AI, Saronic, Armada (Armada AI), Method Security, Nominal, Varda Space, Hadrian, Erebor Bank, 현대자동차그룹, LG CNS, KT, TWG Global, Hims & Hers Health, Red Cat, X-Energy, BigBear.ai, Veritone, Applied Digital, Amazon, Nautilus Biotechnology, Recursion Pharmaceuticals, ImmunityBio, AbCellera Biologics, MiNK Therapeutics, Butterfly Network, Coinbase, Rackspace Technology, Cloudflare, TSMC, Micron, Foxconn, T-Mobile, United Airlines, Panasonic, 현대로템, 대한항공, Synopsys, Lumentum, Generate Biomedicines, Applied Materials, Lam Research, Vertiv, GE Vernova, Broadcom

<!-- UNIQ-SOURCES-END -->

## 조사 7차 (2026-10-05, research/evidence-round-7)

| 축 | 주장 | URL | 열람일 | 판정 |
|---|---|---|---|---|
| 가격 | 비바이오 34곳 종가를 2026-10-02 종가로 갱신, 52주 고점은 기존 값과 그 뒤 종가 중 큰 값 | https://query1.finance.yahoo.com/v8/finance/chart/ | 2026-10-05 | 확인 |
| 리더 Tesla | Musk 699,580,882주 19.9%(신탁 413,152,109 + 제한주 286,428,773, 2025년 보상 423,743,904주 제외), 13G/A 2026-06-17 | https://www.sec.gov/Archives/edgar/data/1318605/000110465926075203/primary_doc.xml | 2026-10-05 | 확인 |
| 리더 SpaceX | Musk 6,418,547,515주 48.4%, 13G 2026-08-13 | https://www.sec.gov/Archives/edgar/data/1181412/000110465926095936/primary_doc.xml | 2026-10-05 | 확인 |
| 네트워크 SpaceX | Founders Fund·틸 공동 13G 5.5%(A주 427,306,025주, 6/30 기준) | https://www.sec.gov/Archives/edgar/data/1181412/000142601226000004/ | 2026-10-05 | 확인 |
| 리더 Voyager | 공동창업자 Dylan Taylor·Matthew Kuta(424B4 2025-06), Taylor가 B주 6,205,134주 전부·A주 11.5%·의결권 61.8%(DEF 14A 2026-04-17) | https://www.sec.gov/Archives/edgar/data/1788060/000162828026025842/voyg-20260417.htm | 2026-10-05 | 확인 |
| 비밀 Voyager | 2분기 매출 $5,270만, 수주 $1.13억, 수주잔고 $3.355억 사상 최대, 순손실 $4,100만 | https://www.sec.gov/Archives/edgar/data/1788060/000162828026051870/q22026-earningsreleasexex9.htm | 2026-10-05 | 확인 |
| 리더 HII | Kastner 사장·CEO(창업자 아님), 모든 이사·임원 1% 미만(DEF 14A 2026-03-20) | https://www.sec.gov/Archives/edgar/data/1501585/000150158526000014/hii-20260320.htm | 2026-10-05 | 부분확인 |
| 네트워크 Nebius | NVIDIA 9.3% = 보통주 1,190,476 + 사전 납입 워런트 21,065,936(13G 2026-07-20) | https://www.sec.gov/Archives/edgar/data/1513845/000104581026000062/ | 2026-10-05 | 확인 |
| 리더 X-Energy | Ghaffarian 25.0% 92,871,109주, Amazon 22.9% 65,836,948주(13G, 6/30 기준) | https://www.sec.gov/Archives/edgar/data/1562087/000131586326000593/ | 2026-10-05 | 확인 |
| 유일한 점 X-Energy | 에너지부와 비용을 반씩 나눠 세계 첫 상업 규모 첨단 원자로를 짓는다고 투자설명서에 적음 | https://www.sec.gov/Archives/edgar/data/2088896/000110465926049515/tm2527015-22_424b4.htm | 2026-10-05 | 부분확인 |
| 네트워크 ASML | NVIDIA cuLitho: ASML이 모든 계산 리소그래피 소프트웨어에 GPU 지원을 넣기로 함(2023-03-21) | https://nvidianews.nvidia.com/news/nvidia-asml-tsmc-and-synopsys-set-foundation-for-next-generation-chip-manufacturing | 2026-10-05 | 확인 |
| 시스템 Lockheed Martin | NVIDIA와 미국 해양대기청 지구 관측 디지털 트윈 공동 구축(2022-11-17) | https://nvidianews.nvidia.com/news/lockheed-martin-nvidia-digital-twin-for-noaa | 2026-10-05 | 부분확인 |
| 시스템 Lockheed Martin | 같은 사업 시연 발표(2024-01-30) | https://news.lockheedmartin.com/news-releases?item=129452 | 2026-10-05 | 부분확인 |
| 시스템 Cloudflare | NVIDIA GPU·이더넷 스위치·추론 소프트웨어를 세계 데이터센터망에 배치(2023-09-27, NVIDIA 부사장 인용) | https://cloudflare.net/news/news-details/2023/Cloudflare-Powers-Hyper-Local-AI-Inference-with-NVIDIA-Accelerated-Computing/default.aspx | 2026-10-05 | 부분확인 |
| 네트워크 AbCellera | 틸·ABE Investments·Founders Fund VII 합산 14,360,427주(4.99%)로 5% 아래가 됨(13D/A 2023-04-24). 그 뒤 보유는 미확인 | https://www.sec.gov/Archives/edgar/data/1703057/000110465923049066/tm2313479d1_sc13da.htm | 2026-10-05 | 부분확인 |
| 경쟁 없는 계약 | Voyager 6.6%($8,400만, 원청만), Rocket Lab 0.1%($2.04억), Centrus 1.3%($12.49억), Saronic 0%($2,900만, 기타 거래 협약 제외), Archer 100%($130만), Nokia 79.8%($1,363만), Synopsys 91.7%($366만), ASML 95.4%($177만). 2022-10-01~2026-09-30, 계약 종류 A~D | https://api.usaspending.gov/api/v2/search/spending_by_category/recipient/ | 2026-10-05 | 확인(Voyager·Saronic 부분확인) |
| 관찰 IperionX | 국방물자생산법 $1,270만, 산업기반 지원 $4,710만, 육군 연구 3단계 상한 $9,900만, 현금 $3,520만(20-F) | https://www.sec.gov/Archives/edgar/data/1898601/000189860126000030/ipx-20260630.htm | 2026-10-05 | 확인 |
| 관찰 IperionX | 육군 첫 발주 $130만, 경쟁 불가 코드 B | https://www.usaspending.gov/award/CONT_AWD_W911QX25FA008_9700_W911QX25DA003_9700 | 2026-10-05 | 확인 |
| 관찰 Firefly | SciTec이 우주군 FORGE 두 번째 운용 인수를 마침(10-K) | https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm | 2026-10-05 | 확인 |
| 관찰 Firefly | SciTec 계약 $2,578만은 일부 업체를 뺀 공개 경쟁(코드 D) | https://www.usaspending.gov/award/CONT_AWD_FA460022C0018_9700_-NONE-_-NONE- | 2026-10-05 | 확인 |
| 관찰 Karman | 130개 넘는 사업, 한 사업 12% 미만, 단일·유일 공급 위치(10-K) | https://www.sec.gov/Archives/edgar/data/2040127/000204012726000014/krmn-20251231.htm | 2026-10-05 | 확인(회사 주장) |
| 관찰 GSI Technology | 우주개발청 $200만·공군 $110만·육군 $200만 연구 계약, 후속 양산·의미 있는 매출 없음(10-K) | https://www.sec.gov/Archives/edgar/data/1126741/000110465926070962/gsit-20260331x10k.htm | 2026-10-05 | 확인 |
| 관찰 Amprius | 국방부 산업기반 지원 최대 $7,500만, 약 $2,200만 우선 확정, 기본 기간 2028-09-22까지(8-K 2026-09-28) | https://www.sec.gov/Archives/edgar/data/1899287/000189928726000065/ampx-20260923.htm | 2026-10-05 | 확인 |
