# 선점 레이어 분류안 (AI 스택 × 컴퓨트·데이터·알고리즘 가설)

작성: 2026-10-03 (KST) · 신규 문서. 기존 `docs/preemption_design.md`는 수정하지 않았고, 이 문서는 그것을 **대체하지 않는 보강 제안**입니다.
성격: 분류·계산·설계 **제안**. 구현·코드 변경 없음. 순위는 v3 오프라인 계산(`research/ranking_v3.json`) 기준이며 [추측]은 근거가 약한 가설입니다.
관련: `research/network_nodes_batch2.md`(AMD/World Labs/HF 사실검증·3요소 가설), `research/evidence_batch1.md`(철학 근거 후보).

---

## 1. 레이어 정의 — 3요소 가설과의 연결

가설: **현대 AI = 컴퓨트(GPU) + 데이터(ImageNet류) + 알고리즘(신경망)의 만남**(2012 AlexNet). 2026년 현재는 여기에 **전력(Power)**과 **자본/금융**이 병목으로 추가됨(근거: `network_nodes_batch2.md` §4). 레이어는 이 요소를 "공급 사슬" 순서로 펼친 것입니다.

| 레이어 | 이름 | 3요소 대응 | 한 줄 정의 | 대표 |
|---|---|---|---|---|
| **L1** | 에너지·전력·연료 | **Power** | GW급 AI 데이터센터의 전력·연료·배터리 공급 | X-Energy, Centrus, LGES |
| **L2** | 반도체·메모리·광/네트워크 부품 | **Compute(하드웨어)** | 가속기·HBM·광모듈·EDA·파운드리·EMS | NVIDIA, SK하이닉스, 삼성, (AMD) |
| **L3** | 컴퓨트 서비스·클라우드·DC | **Compute(공급·배포)** | 칩을 용량(GPU-hour)으로 바꾸는 사업자 | Nebius, Crusoe, CoreWeave, Oracle |
| **L4** | 모델·데이터·소프트웨어/플랫폼 | **Data + Algorithm** | 모델 연구소, 데이터 인프라, 온톨로지/배포 플랫폼 | Palantir, OpenAI, Anthropic, Scale, (World Labs·SSI·Hugging Face: 비순위) |
| **L5** | 응용(수렴의 출구) | 3요소의 결합 결과 — **피지컬 AI** | AI가 현실 산업에서 수익으로 나오는 곳 | L5a 방산, L5b 우주, L5c 로보틱스·모빌리티, L5d 바이오, L5e 금융 |

수직통합 기업은 **여러 층에 걸침**(주 레이어 하나로 표기하고 `3요소` 열에 복수 표기): Tesla(C+D+A), SpaceX/xAI(C+D+A), AMD(C → A·D 확장), NVIDIA(C → HF·SSI로 D·A 접근).
레이어 간 흐름(공급 사슬): L1 → L2 → L3 → L4 → L5, 그리고 데이터가 L5 → L4로 되돌아오는 **피드백 루프**(영상 속 "로봇 학습용 데이터 병목" 주장 [추측: 미검증]).

**설계 원칙**: 레이어 = *분류 필터*이지 새 점수 축이 아님(이중계산 방지). 점수는 기존 v3(철학 7축 + 네트워크 N8 + 신뢰계수)를 그대로 사용.

---

## 2. 배정 원칙과 애매한 경우

- 매출 비중·핵심 병목 기준 **주 레이어 1개**. 겹치면 `3요소` 열에 보조 표기.
- 애매: **Armada**(엣지 컴퓨트 → L3), **Nominal**(하드웨어 시험 소프트웨어, 방산 겸 → L4 D), **TWG**(투자 지주 성격 — A? 불확실, 근거 보강 필요), **Naver**(검색/클라우드 혼합 → L4), **Cloudflare**(엣지 네트워크 + 트래픽 데이터 → L3, 3요소 D), **Amazon**(L3이지만 C+D+A 전부 보유).
- **NASA·T-Mobile·United·대한항공**: 기업 평가 대상이 아니라 **고객·앵커 파트너 노드**에 가까움(evidence_batch1.md 결론). 레이어에는 임시 배정하되 별도 `node_role=customer` 태그 권고.
- **AMD(신규, 잠정)**: 주 L2(Compute) + 확장 L4 접근(World Labs, Anthropic 약속). v3 순위 영향은 `network_nodes_batch2.md` §7 — 철학 근거 없이 포함 시 68위(S2), 가설적 부분확인 시 22위(S3, 민감도일 뿐).
- **비순위 신규 노드**(점수 없음): World Labs·SSI·Hugging Face(L4), Lisa Su·Fei-Fei Li·Sutskever·Hinton(인물 — 레이어 없음, 소속 기업 레이어 따라감), ImageNet(데이터 자산).

---

## 3. 레이어별 선점 순위 (v3 기준, 오프라인 계산)

정렬 = v3 종합 순위(키 점수 순). `층내`는 레이어 안 순위, `v3 전체`는 76개 기준 순위. 선점 상태는 v3 규칙: 앵커(시총≥$100B)·발견 레이어(앵커/보석)는 선점 후보에서 제외, 엄격 후보 **0개**, 관찰 3개(Method·Armada·Nominal — 모두 비상장).

#### L1. 에너지·전력·연료 — Power(P)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 12 | X-Energy (`xe`) | 상장 | 37.7 | C | P | 제외: 자격: 네트워크 근접 부족 |
| 2 | 20 | LG에너지솔루션 (`lges`) | 상장 | 32.4 | C | P | 제외: 자격: 네트워크 근접 부족 |
| 3 | 23 | Centrus Energy (`leu`) | 상장 | 30.4 | C | P | 제외: 증명 게이트 미달 |
| 4 | 31 | General Matter (`generalmatter`) | 비상장 | 25.8 | C | P | 제외: 철학 근거 부족 |
| 5 | 42 | Panasonic (`panasonic`) | 상장 | 20.9 | C | P | 제외: 자격: 네트워크 근접 부족 |

#### L2. 반도체·메모리·광/네트워크 부품 — Compute(C) 하드웨어

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 2 | NVIDIA (`nvidia`) | 상장 | 86.7 | A | C | 발견 레이어(앵커·보석) — 선점 제외 |
| 2 | 9 | SK하이닉스 (`skh`) | 상장 | 51.6 | B | C | 발견 레이어(앵커·보석) — 선점 제외 |
| 3 | 10 | Nokia (`nokia`) | 상장 | 39.1 | C | C | 발견 레이어(앵커·보석) — 선점 제외 |
| 4 | 11 | 삼성전자 (`samsung`) | 상장 | 38.1 | C | C | 발견 레이어(앵커·보석) — 선점 제외 |
| 5 | 32 | Intel (`intel`) | 상장 | 25.7 | C | C | 제외: 증명 게이트 미달 |
| 6 | 34 | Coherent (`cohr`) | 상장 | 24.9 | C | C | 신호 0(미반영) — 후보 아님 |
| 7 | 35 | Lumentum (`lite`) | 상장 | 24.9 | C | C | 신호 0(미반영) — 후보 아님 |
| 8 | 38 | Foxconn (`foxconn`) | 상장 | 23.0 | C | C | 신호 0(미반영) — 후보 아님 |
| 9 | 41 | Synopsys (`snps`) | 상장 | 21.6 | C | C | 제외: 자격: 네트워크 근접 부족 |
| 10 | 59 | Micron (`micron`) | 상장 | 9.6 | C | C | 앵커 제외 $1190B |
| 11 | 60 | TSMC (`tsmc`) | 상장 | 9.6 | C | C | 제외: 철학 근거 부족 |

#### L3. 컴퓨트 서비스·클라우드·데이터센터 — Compute(C) 공급/배포 (+Power 접점)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 14 | Nebius (`nebius`) | 상장 | 37.2 | C | C+P | 신호 0(미반영) — 후보 아님 |
| 2 | 17 | Armada (Armada AI) (`armada`) | 비상장 | 35.9 | C | C(엣지) | 관찰(비상장) |
| 3 | 22 | Oracle (`oracle`) | 상장 | 30.8 | B | C+D | 앵커 제외 $402B |
| 4 | 26 | LG CNS (`lgcns`) | 상장 | 28.1 | C | C | 제외: 자격: 네트워크 근접 부족 |
| 5 | 27 | Crusoe (`crusoe`) | 비상장 | 28.0 | C | C+P | 제외: 철학 근거 부족 |
| 6 | 28 | CoreWeave (`coreweave`) | 상장 | 27.2 | C | C | 제외: 비밀 critique |
| 7 | 30 | Amazon (`amazon`) | 상장 | 25.9 | B | C+D+A | 제외: 독점 |
| 8 | 40 | Rackspace Technology (`rxt`) | 상장 | 22.0 | C | C | 제외: 자격: 네트워크 근접 부족 |
| 9 | 45 | KT (`kt`) | 상장 | 18.2 | C | C | 제외: 자격: 네트워크 근접 부족 |
| 10 | 65 | Applied Digital (`apld`) | 상장 | 6.7 | C | C+P | 제외: 자격: 네트워크 근접 부족 |
| 11 | 70 | Cloudflare (`net`) | 상장 | 3.5 | C | D | 제외: 자격: 네트워크 근접 부족 |

#### L4. 모델·데이터·소프트웨어/플랫폼 — Data(D) · Algorithm(A)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 1 | Palantir (`palantir`) | 상장 | 89.6 | A | D+A | 발견 레이어(앵커·보석) — 선점 제외 |
| 2 | 7 | Anthropic (`anthropic`) | 비상장 | 52.7 | B | A | 신호 0(미반영) — 후보 아님 |
| 3 | 18 | Nominal (`nominal`) | 비상장 | 35.6 | C | D(시험 데이터) | 관찰(비상장) |
| 4 | 24 | Scale AI (`scale`) | 비상장 | 28.4 | C | D | 제외: 철학 근거 부족 |
| 5 | 25 | OpenAI (`openai`) | 비상장 | 28.1 | C | A | 제외: 철학 근거 부족 |
| 6 | 36 | NAVER (`naver`) | 상장 | 23.2 | C | D+A | 제외: 자격: 네트워크 근접 부족 |
| 7 | 43 | TWG Global (`twg`) | 비상장 | 19.5 | C | A? | 제외: 철학 근거 부족 |
| 8 | 44 | Veritone (`veri`) | 상장 | 18.9 | B | D | 제외: 증명 게이트 미달 |
| 9 | 61 | Palladyne AI (`pdyn`) | 상장 | 9.4 | C | A | 제외: 증명 게이트 미달 |
| 10 | 69 | BigBear.ai (`bbai`) | 상장 | 4.3 | C | A | 제외: 증명 게이트 미달 |

#### L5a. 응용 — 방산·안보 — 수렴의 출구(피지컬 AI·자율)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 4 | Anduril (`anduril`) | 비상장 | 78.1 | A | — | 신호 0(미반영) — 후보 아님 |
| 2 | 5 | HII (Huntington Ingalls) (`hii`) | 상장 | 71.8 | A | — | 발견 레이어(앵커·보석) — 선점 제외 |
| 3 | 13 | HD현대중공업 / HD현대 (`hd`) | 상장 | 37.6 | C | — | 발견 레이어(앵커·보석) — 선점 제외 |
| 4 | 15 | Method Security (`method`) | 비상장 | 36.0 | C | — | 관찰(비상장) |
| 5 | 16 | Saronic (`saronic`) | 비상장 | 35.9 | B | — | 제외: 독점 |
| 6 | 21 | Hadrian (`hadrian`) | 비상장 | 32.3 | B | — | 제외: 자격: 네트워크 근접 부족 |
| 7 | 33 | Ondas (`ondas`) | 상장 | 25.0 | B | — | 제외: 증명 게이트 미달 |
| 8 | 48 | Red Cat (`rcat`) | 상장 | 14.2 | B | — | 제외: 증명 게이트 미달 |
| 9 | 63 | 현대로템 (`rotem`) | 상장 | 8.2 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 10 | 72 | 대한항공 (`kal`) | 상장 | 1.6 | C | — | 제외: 자격: 네트워크 근접 부족 |

#### L5b. 응용 — 우주·위성·통신 — 수렴의 출구(+ Power/통신 인프라)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 3 | SpaceX (xAI·X 포함) (`spacex`) | 상장 | 78.4 | A | C+D+A (xAI 포함) | 앵커 제외 $1918B |
| 2 | 8 | Voyager Technologies (`voyager`) | 상장 | 52.4 | B | — | 발견 레이어(앵커·보석) — 선점 제외 |
| 3 | 19 | Varda Space (`varda`) | 비상장 | 34.1 | B | — | 제외: 독점 |
| 4 | 66 | Rocket Lab (`rklb`) | 상장 | 6.5 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 5 | 67 | AST SpaceMobile (`asts`) | 상장 | 6.1 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 6 | 71 | Satellogic (`satl`) | 상장 | 2.9 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 7 | 73 | NASA (`nasa`) | 비상장 | 1.3 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 8 | 74 | T-Mobile (`tmobile`) | 상장 | 1.3 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 9 | 75 | United Airlines (`united`) | 상장 | 1.3 | C | — | 제외: 자격: 네트워크 근접 부족 |

#### L5c. 응용 — 로보틱스·모빌리티·자율 — 수렴의 출구(피지컬 AI)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 6 | Tesla (`tesla`) | 상장 | 69.4 | A | C+D+A (수직통합) | 앵커 제외 $1412B |
| 2 | 29 | 현대자동차그룹 (`hyundai`) | 상장 | 27.0 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 3 | 37 | Figure AI (`figure`) | 비상장 | 23.0 | C | — | 제외: 철학 근거 부족 |
| 4 | 39 | Archer Aviation (`archer`) | 상장 | 22.5 | C | — | 제외: 비밀 critique |
| 5 | 53 | The Boring Company (`boring`) | 비상장 | 12.2 | C | — | 제외: 철학 근거 부족 |
| 6 | 54 | Neuralink (`neuralink`) | 비상장 | 12.2 | C | — | 제외: 철학 근거 부족 |
| 7 | 62 | Joby Aviation (`joby`) | 상장 | 8.8 | C | — | 제외: 비밀 critique |

#### L5d. 응용 — 바이오·헬스 — 수렴의 출구(AI×생명과학; 데이터 의존)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 46 | Hims & Hers Health (`hims`) | 상장 | 16.7 | C | — | 제외: 철학 근거 부족 |
| 2 | 47 | Nautilus Biotechnology (`naut`) | 상장 | 16.0 | C | — | 제외: 증명 게이트 미달 |
| 3 | 49 | Tempus AI (`tem`) | 상장 | 13.8 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 4 | 52 | Recursion Pharmaceuticals (`rxrx`) | 상장 | 12.3 | C | — | 제외: 증명 게이트 미달 |
| 5 | 55 | ImmunityBio (`ibrx`) | 상장 | 11.7 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 6 | 57 | Butterfly Network (`bfly`) | 상장 | 10.6 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 7 | 58 | MiNK Therapeutics (`inkt`) | 상장 | 10.0 | C | — | 제외: 자격: 네트워크 근접 부족 |
| 8 | 64 | AbCellera Biologics (`abcl`) | 상장 | 7.0 | C | — | 제외: 증명 게이트 미달 |
| 9 | 76 | Generate Biomedicines (`genb`) | 상장 | 1.1 | C | — | 제외: 자격: 네트워크 근접 부족 |

#### L5e. 응용 — 금융·핀테크 — 수렴의 출구(결제·예측시장)

| 층내 | v3 전체 | 기업 | 상장 | 키 | Tier | 3요소 | 선점 상태 |
|---:|---:|---|---|---:|---|---|---|
| 1 | 50 | Erebor Bank (`erebor`) | 비상장 | 13.2 | C | — | 제외: 철학 근거 부족 |
| 2 | 51 | PayPal (`paypal`) | 상장 | 12.5 | C | — | 제외: 철학 근거 부족 |
| 3 | 56 | Polymarket (`polymarket`) | 비상장 | 10.9 | C | — | 제외: 철학 근거 부족 |
| 4 | 68 | Coinbase (`coinbase`) | 상장 | 4.4 | C | — | 제외: 철학 근거 부족 |

### 3-1. 레이어 요약 (v3, 76개)

| 레이어 | 기업 수 | 평균 키 | 상위 3 (v3 전체 순위) | 발견·앵커 제외 수 | 선점 후보/관찰 |
|---|---:|---:|---|---:|---|
| L1 에너지 | 5 | 29.5 | X-Energy(12), LGES(20), Centrus(23) | 0 | 없음 |
| L2 반도체 | 11 | 32.2 | NVIDIA(2), SK하이닉스(9), Nokia(10), 삼성(11) | 5 | 없음 |
| L3 컴퓨트 서비스 | 11 | 24.0 | Nebius(14), Armada(17), Oracle(22) | 1 | 관찰: Armada |
| L4 모델·데이터 | 10 | 31.0 | Palantir(1), Anthropic(7), Nominal(18) | 1 | 관찰: Nominal |
| L5a 방산 | 10 | 34.1 | Anduril(4), HII(5), HD현대(13) | 2 | 관찰: Method |
| L5b 우주 | 9 | 20.5 | SpaceX(3), Voyager(8), Varda(19) | 2 | 없음 |
| L5c 로보틱스·모빌리티 | 7 | 25.0 | Tesla(6), 현대차그룹(29), Figure(37) | 1 | 없음 |
| L5d 바이오 | 9 | 11.0 | Hims(46), Nautilus(47), Tempus(49) | 0 | 없음 |
| L5e 금융 | 4 | 10.3 | Erebor(50), PayPal(51), Polymarket(56) | 0 | 없음 |

읽는 법: 상위권은 **L2·L4·L5a/b 의 대형 앵커**가 차지 → 선점 관점에선 "이미 발견된" 층. **L1(전력)과 L3(용량)가 앵커 비중이 낮고 평균 키가 중간대**라 선점 후보를 찾는 곳이지만, 철학 근거 부족·네트워크 자격 미달로 후보 0. (이 해석은 구조적 관찰이며 투자 판단 아님.)
**AMD 삽입 효과(L2)**: S2(철학 근거 없음) AMD 68위 → L2 내 12위(마지막), S3(가설) AMD 22위 → L2 내 5위(삼성 다음, Intel 앞). 두 경우 모두 L2 상위 4개 순서는 불변.

---

## 4. 레이어별 병목과 다음 흐름 가설

각 항목: **[사실]**(출처 URL) → **[추측]**(다음 흐름 가설, 검증 지표). 투자 권유 아님.

**L1. 에너지·전력 (Power)**
- [사실] AI 인프라 계약이 GW 단위로 커짐: OpenAI–AMD 6GW(AMD 8-K), Anthropic–AMD 최대 2GW(https://newsroom.amd.com/news/amd-anthropic-strategic-partnership/), Nebius 계약 전력 5GW(https://assets.nebius.com/assets/a6ecfd85-a6cb-4967-8ef7-9a25bd261f9c/SHLQ226.pdf). X-Energy 2Q26 매출 $54.6M(+154%), 파이프라인 144기/11.5GWe, TX-1 80%, Long Mott 허가 목표 2027 Q1(https://www.globenewswire.com/news-release/2026/08/13/3344306/0/en/x-energy-reports-second-quarter-2026-results.html). PCAST 초기 위원에 Oklo·CFS 대표(https://www.whitehouse.gov/releases/2026/03/president-trump-announces-appointments-to-presidents-council-of-advisors-on-science-and-technology/).
- [추측] 병목이 칩 → 전력 접속·허가로 이동. 선점 후보는 *허가·접속 마일스톤이 가까운* 업체. 지표: NRC 허가 일정, 데이터센터 PPA 공시, 연료(HALEU) 공급.

**L2. 반도체·메모리·광**
- [사실] 삼성 2Q26 "공급 부족 지속"(https://news.samsung.com/global/samsung-electronics-announces-second-quarter-2026-results), HBM 점유 경합(https://m.koreaherald.com/article/10549324), Nokia–NVIDIA $1.0B 지분(https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/). AMD는 Enosemi(CPO)·MEXT(메모리)·Taalas(추론 실리콘)를 인수 — 병목 지점(광·메모리·추론)을 겨냥(`network_nodes_batch2.md` §6).
- [추측] 병목은 GPU 자체 → **HBM·패키징·광 인터커넥트**로 이동. 2차 수혜: HBM/CPO 공급사. 지표: HBM4 인증·점유율, 공동패키지 광학 채택.

**L3. 컴퓨트 서비스·클라우드**
- [사실] Nebius 2Q26 매출 $582.3M(+454%), ARR $3.0B, Meta 최대 $27B 계약, Palantir 소버린 AI 파트너(https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers). Crusoe는 AMD가 대출 $3억을 보증(Reuters 2026-02-19, The Information 인용 ●●○).
- [추측] 용량 확보가 **칩사의 보증·지분에 의존**하는 순환 구조 → 수요 질 리스크(순환금융 플래그). 지표: 부채 대비 계약 backlog, 고객 집중도, 공급사 보증 규모.

**L4. 모델·데이터·소프트웨어**
- [사실] 컴퓨트 1·2위가 이 레이어를 직접 사들임: NVIDIA–Hugging Face $12.93B(8-K 2026-09-02; 미종결 https://www.sec.gov/Archives/edgar/data/1045810/000104581026000078/nvda-20260902.htm), AMD–World Labs $8.2B(8-K 2026-09-26; https://www.sec.gov/Archives/edgar/data/2488/000000248826000182/amd-20260926.htm), AMD→Anthropic 최대 $5B 지분 약속, NVIDIA→SSI(Reuters 2026-07-27, 소식통 $5B).
- [추측] 병목이 "모델 성능"에서 **오픈 생태계·고유 데이터·배포**로 이동. 오픈(HF, ROCm)을 표방한 인수가 늘수록 독점 해자는 *소프트웨어 허브 통제*로 이동할 수도, 희석될 수도 있음(양면). 지표: HF 개방 약속 이행, 규제 승인 여부(종결 2027 상반기 예상), 모델 랩의 칩 다변화.

**L5a. 방산·안보 / L5b. 우주 / L5c. 로보틱스·모빌리티**
- [사실] Anduril–현대로템 MOU(2026-05, https://en.sedaily.com/finance/2026/05/07/hyundai-rotem-anduril-partner-on-ai-powered-manned-unmanned), HD현대–Palantir 그룹 AIP(https://www.businesswire.com/news/home/20260120055504/en/HD-Hyundai-and-Palantir-Expand-Group-Wide-Strategic-Partnership), HII–HD현대 분산 조선 MOA(https://hii.com/news/hd-hyundai-heavy-industries-and-hii-execute-memorandum-of-agreement-to-collaborate-on-distributed-shipbuilding-and-pursue-teaming-on-auxiliary-and-commercial-vessels), Method–Palantir Cardinal(https://investors.palantir.com/news-details/2026/Method-Security-and-Palantir-Announce-The-Cardinal-Program-Delivering-Methods-Autonomous-Cyber-Systems-via-Palantirs-Ontology-for-Cybersecurity). Tesla–삼성 AI6($16.5B) 등 물리 AI용 컴퓨트 수요(evidence_batch1).
- World Labs 월드모델(Marble·Atlas)은 로봇 시뮬레이션 데이터에 쓰일 수 있다고 영상·회사가 주장 — **응용 사례 공시는 아직 확인 못 함**.
- [추측] 피지컬 AI의 병목은 *학습 데이터(시뮬레이션)와 제조 캐파*. 선점 후보 탐색은 L4(월드모델)과 L5 제조사의 **연결 계약**이 처음 공시되는 지점. 지표: 월드모델 공급 계약, 방산 팀잉 확정.

**L5d. 바이오 / L5e. 금융**
- [사실] 대부분 철학 근거·네트워크 자격 부족으로 순위 하위(PayPal은 증거 후보 4개가 모두 부분확인 — "부분확인 인플레" 경고, evidence_batch1.md). Erebor는 2026-02 OCC 인가·$635M 자본.
- [추측] 3요소와의 연결은 간접적(데이터 의존). 현 단계에서는 레이어 필터 후순위.

---

## 5. 대시보드 선점 탭 — 레이어 필터/탭 UI 설계안 (구현 금지)

**목표**: 선점 탭에서 "어느 층의 어느 기업이 병목에 가까운가"를 한눈에 보게 함. 기존 `src/*` 미수정 전제의 설계서.

1. **레이어 탭 바(상단)**: `전체 | L1 전력 | L2 반도체 | L3 컴퓨트 | L4 모델·데이터 | L5 응용 ▾(5a~5e 서브필터)`. 탭마다 후보 수 배지. 선택 상태는 URL 해시(`#preempt?layer=L3&listed=all`)로 저장·공유.
2. **병목 카드(탭 상단 1개)**: §4의 [사실]/[추측] 문구 + 출처 링크. [추측]은 눈에 띄는 "가설" 배지, 갱신일 표시.
3. **레이어 내 표**: 열 = 층내 순위 · v3 전체 순위 · 기업 · 상장/비상장 · 키 · Tier · 3요소 배지(C/D/A/P) · 선점 상태(후보/관찰/앵커 제외/발견 레이어/제외 사유). 기본 정렬 = 키. "앵커·발견 레이어 숨기기" 토글(기본 켬 — 선점 관점), 비상장만 보기 토글.
4. **3요소 배지**: C/D/A/P 필터(예: D만). 수렴도(보유 요소 수) 정렬 옵션. 신규 점수가 아니라 *표시용*임을 툴팁에 명시.
5. **M&A·전략투자 피드(사이드 패널)**: 최근 이벤트 목록(HF 인수 대기, World Labs 인수 대기, AMD→Anthropic 약속 등), 각 항목에 상태(`확정계약/종결/약속`), 예상 종결일, 영향 레이어 배지. 종결 시 피인수 노드를 선점 후보에서 자동 제외하는 규칙 표시.
6. **순환금융 플래그**: 공급사→고객 지분/보증 관계 있는 기업 행에 ⚠ 아이콘(점수 불변).
7. **빈 상태**: 엄격 후보 0 / 관찰만 있는 레이어는 "후보 없음 — 관찰 N" 안내와 부족한 조건(철학 근거 n/7, N8) 표시.
8. **데이터 소스(제안)**: `research/layers_v3.json` 신설 — 스키마 `{ layers:[{id,name,factors,bottleneck:{fact:[{text,url}],hypothesis:[{text,tag:'추측'}]}}], assignment:[{company_id, layer, factors:[], node_role}], events:[{id,type,status,expected_close,url}] }`. 순위는 기존 v3 JSON을 조인해서 사용(복제 금지).
9. **건드릴 파일(제안만)**: 선점 탭 컴포넌트(`src/` 내 preemption 관련 뷰), 필터 상태 유틸, 데이터 로더, 스타일 — 실제 파일명은 구현 단계에서 `src/` 구조 확인 후 확정. 이 문서 작성 중에는 열람만, 수정 안 함.
10. **테스트 항목**: 76개 모두 정확히 1개 레이어에 배정(합계 검증), 레이어 필터 후 순위 정렬 유지, URL 해시 복원, 앵커 숨김 토글 시 개수 일치, 종결 이벤트 시 노드 `merged_into` 처리, 모바일 폭 레이아웃.

---

## 6. 한계
- 레이어 배정은 사람이 정한 **제안**(애매한 기업은 §2 참조). 확정 전 사용자 검토 필요.
- 선점 상태는 v3 규칙(비상장 중심, 앵커 제외) 결과이며 AMD 편입·철학 근거 추가(evidence_batch1.md) 시 달라질 수 있음.
- 레이어별 [추측]은 공개 출처로 방향성만 뒷받침, 인과 검증 안 됨. 투자 판단 아님.
