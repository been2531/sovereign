# Non-book listed scan (2026-10-08)

투자 조언이 아님. as-of **2026-10-08** (main @ `290dc89`, 옵션 북은 **PR #88** 초안: Voyager · Rocket Lab · Ondas).  
표기: **FACT** / **INFERENCE** / **ASSUMPTION**

## Executive

| 질문 | 답 |
|------|-----|
| **성장·옵션 북에 새로 넣을 상장 후보?** | **엔진 기준 Archer 옵션 admit 신규** — PR #88 **3슬롯·Ondas 고정**이면 수동 북 유지; **슬롯만 보면 Archer(46)>Ondas(45)로 3위** |
| **옵션 게이트 통과(비북)** | **Archer** (runway **~2.55y** cash+STI) · **IonQ** (4위, sc=37) |
| **성장에 가장 가까운 비북** | **Vertiv·Applied Digital** — `pfGrowthCharacter` 통과, Final **56·55** (필요 **≥60**) + VRT/APLD **유일성** 실패 |
| **강제 채움** | 없음 |

스캔 실행: `node scripts/non_book_listed_scan.mjs --md`

---

## 1. 게이트·북 전제

**북(고정):** 코어 SpaceX · Palantir(잠금) · NVIDIA · 성장 Nebius · 옵션 Voyager · Rocket Lab · Ondas.

**성장:** PASS 또는 WEAK+ · conf≥2 · Final≥**60** · `pfGrowthCharacter` · `pfWhyOut` 없음.  
**옵션:** `pfOptionAdmit` = 유일성 + runway≥~2y(또는 OCF+) + fin≥2(going concern 제외) + 18mo 촉매 + WEAK/PASS 증명축.

---

## 2. 전체 스캔 (44종, closeness 순)

아래는 스크립트 출력과 동일. **Growth block** = 성장 북 1차 차단, **Opt block** = 옵션 1차 차단.

| # | Name | Band | Final | conf | Proof | fin | gChar | Growth block | Opt block |
|---|------|------|-------|------|-------|-----|-------|--------------|-----------|
| 1 | IonQ | wait | 37 | 1 | WEAK | 2 | Y | sc/conf (WEAK≥65) | **pass** |
| 2 | Centrus | more | 70 | 3 | PASS | 4 | n | growthChar | 유일성 |
| 3 | Vertiv | more | 56 | 2 | PASS | 5 | Y | sc≥60 | 유일성 |
| 4 | Applied Digital | more | 55 | 2 | PASS | 3 | Y | sc≥60 | 유일성 |
| 5 | Amazon | more | 64 | 3 | PASS | 5 | n | growthChar | 유일성 |
| 6 | Tempus AI | more | 49 | 1 | PASS | 4 | Y | sc/conf | 유일성 |
| 7 | Archer | wait | 46 | 2 | WEAK | 3 | Y | sc (WEAK≥65) | **버틸힘** |
| 8 | Synopsys | more | 55 | 2 | WEAK | 4 | n | sc (WEAK≥65) | 유일성 |
| 9 | X-Energy | wait | 55 | 1 | PASS | 3 | n | sc/conf | 유일성 |
| 10 | General Dynamics | wait | 55 | 1 | PASS | 5 | n | sc/conf | 유일성 |
| 11 | Cloudflare | wait | 53 | 1 | WEAK | 3 | n | sc/conf | 유일성 |
| 12 | PayPal | wait | 49 | 2 | PASS | 6 | n | sc | 유일성 |
| 13 | GE Vernova | wait | 43 | 1 | PASS | 6 | n | sc/conf | 유일성 |
| 14 | RTX | wait | 43 | 1 | PASS | 5 | n | sc/conf | 유일성 |
| 15 | Hims | wait | 37 | 2 | WEAK | 3 | n | sc | 유일성 |
| 16 | United | wait | 35 | 1 | WEAK | 5 | n | sc/conf | 유일성 |
| 17 | HII | more | 78 | 3 | PASS | 5 | n | growthChar | 유일성 |
| 18 | Tesla | more | 72 | 4 | WEAK | 2 | n | growthChar | 유일성 |
| 19 | ASML | more | 66 | 3 | PASS | 6 | n | growthChar | 유일성 |
| 20 | Micron | more | 58 | 2 | PASS | 5 | n | sc≥60 | 유일성 |
| 21 | Coherent | wait | 54 | 2 | WEAK | 2 | n | sc | 유일성 |
| 22 | Broadcom | wait | 50 | 2 | PASS | 5 | n | sc | 유일성 |
| 23 | Lockheed | wait | 52 | 1 | PASS | 5 | n | sc/conf | 유일성 |
| 24 | Intel | wait | 47 | 1 | PASS | 2 | n | sc/conf | 유일성 |
| 25 | Sandisk | wait | 41 | 1 | PASS | 5 | n | sc/conf | 유일성 |
| 26 | T-Mobile | wait | 38 | 1 | PASS | 6 | n | sc/conf | 유일성 |
| 27 | Nokia | more | 58 | 2 | PASS | 5 | n | sc≥60 | 유일성 |
| 28 | TSMC | more | 56 | 3 | WEAK | 5 | n | sc | 유일성 |
| 29 | Foxconn | wait | 52 | 2 | WEAK | 3 | n | sc | 유일성 |
| 30 | Panasonic | wait | 49 | 1 | WEAK | 3 | n | sc/conf | 유일성 |
| 31 | Red Cat | wait | 33 | 3 | FAIL | 1 | Y | sc/proof | **버틸힘** |
| 32 | Lumentum | wait | 36 | 2 | FAIL | 2 | n | sc/proof | 유일성 |
| 33–44 | genb, rxt, satl, abcl, joby, pdyn, naut, coinbase, rxrx, veri, coreweave, oracle | … | ≤42 | … | … | … | … | base/sc/비판 | … |

**옵션 wait-track 전체 admit 순위:** Voyager(69) · RKLB(57) · Ondas(45) · **IonQ(37)** — PR #88 3슬롯 기준 IonQ는 **4위**.

---

## 3. Deep dive (~12 + IonQ)

### IonQ (IONQ) — 옵션 게이트 **통과**, 순위 **Ondas/Archer 아래**

| 축 | 상태 | 근거 |
|----|------|------|
| 유일성 | **PASS** | early · leapGate · DARPA/NVIDIA AQRC |
| 버틸힘 | **~4.2y** (FACT) | 10-Q 2026-06-30 XBRL (`option_gate_data.js`) |
| 희석 | fin=2 · M&A 주식 vs ATM 분리 | 10-Q goodwill·주식 +28% YoY; **FACT** 8-K 다수 인수 |
| 촉매 | 2027-06-30 DARPA QBI (INFERENCE) | IR |
| 증명 | WEAK + tech | 정부 벤치마크 ≠ 상업 PoR |

**2026-10-07 FACT:** DARPA QBI **Stage C**, 협약 잠재 **$300M**, 2029까지 IV&V ([IonQ IR](https://ionq.com/news/ionq-advances-to-final-stage-of-darpas-quantum-benchmarking-initiative), [DARPA/HPCwire 2026-10-07](https://www.hpcwire.com/2026/10/07/atom-computing-diraq-ibm-and-ionq-advance-to-darpa-qbi-stage-c/)). **초기 의무금 외는 appropriation 대기** — 매출 가속으로 착각하면 안 됨.

**Final>45?** **아니오(37).** 철학 **conf=1**(Ondas **2**): `report_rows`·SEC·DARPA IR로도 **mono/sos/para/gov 모두 부분확인 이하** — DARPA Stage C는 **gov proto**, 상업 PoR 아님. **WEAK proof** 상한. **이동 가능 축:** (1) 상업 **Superion 납품·매출 분리** SEC 확인 → proof PASS, (2) **Thiel/Palantir 네트워크 확인** 없음 → 철학 conf 2는 **현 출처로는 어렵**.

**카운터:** Wolfpack(2026-02) 예산·earmark 주장 vs 회사 반박; **roll-up**·GAAP 대손; **Thiel/Palmer-class founder 없음**; 양자 **utility-scale 미증명**.

---

### Tempus (TEM) — **conf=1** 유지 (2번째 확인 불가 판정)

- **FACT:** VA MVP **$2.70M**(2026-02-11)·**$8.39M**(2026-06-29) · NIH ADAPT **$12.55M+** ([USAspending](https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-)) — `gov`·`para` **확인**이나 **sos=미확인**(sosRole), **bio 관찰·북 테마 이탈**.
- **INFERENCE:** 추가 VA DO는 **gov 축 보강**만 — **evInfo conf 2**로는 **sos/mono SEC 확인** 또는 네트워크 필요 → **성장/옵션 북 후보 아님**.

### Vertiv (VRT) — 성장 **근접**, 옵션·성장 모두 **유일성**

- **FACT:** 10-Q 2026-06-30 OCF+, backlog AI/datacenter ([SEC](https://www.sec.gov/Archives/edgar/data/1674101/000162828026050609/vrt-20260630.htm)).
- **INFERENCE:** DC/L1 냉각·전력 = AI 병목 테마는 맞으나 **`pfGrowthDcNetLeap` + net track + secret claim 없음** → 유일성 FAIL (CUDA/ontology급 “숨은 OS” 아님).
- **성장:** gChar **Y**, Final **56** → **4점 부족** (60). late mega 아님, proof PASS.
- **PR #88:** main 옵션에서 **VRT 제외** → Ondas가 방산·드론 옵션 층 대체; VRT는 **북 밖 관찰**이 맞음.

---

### Applied Digital (APLD) — VRT와 동형

- **FACT:** Q1 FY26 OCF+ · HPC 임대 ([SEC 10-Q 2026-05-31](https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm)).
- early + net leap + **비밀 claim 없음** → **유일성 FAIL**; 성장 **55/60**.
- **카운터:** CoreWeave/OpenAI 임차인 플래그 · **commodity neocloud** 성격.

---

### Archer (ACHR) — **옵션 admit 신규** (runway 수정 후)

- **FACT (runway):** XBRL `CashCashEquivalentsAndShortTermInvestments` **$1,560.6M**, H1 OCF **-$305.5M** → **(cash+STI)/burn ≈ 2.55y** ([companyfacts CIK1824502](https://data.sec.gov/api/xbrl/companyfacts/CIK0001824502.json)). `optionRunwayYears()`가 **liquidity=cash+sti** 재계산.
- **유일성 PASS:** early · leapGate · secret **부분확인** (Boeing/Anduril/UAE Midnight — [Q2 IR](https://investors.archer.com/news/news-details/2026/Archer-Announces-Second-Quarter-2026-Results-Announces-Deal-with-Boeing-to-Shape-Physical-AI-Future-of-Aerospace-and-Defense/)).
- **촉매 (18mo):** **2026-12-31** Boeing EPA 종결 목표 ([8-K](https://www.sec.gov/Archives/edgar/data/1824502/000110465926093056/tm2622394d1_8k.htm)); **FACT 2026-05-07** UAE GCAA **RTC** ([IR](https://investors.archer.com/news/news-details/2026/UAE-Regulator-And-Archer-Move-To-Streamlined-Approach-for-Certifying-Midnight-in-the-UAE/)).
- **희석:** fin=3 · Boeing **19.75%** 주식은 **M&A 대가(ATM 아님)** · 별도 ATM 프로그램은 10-Q 리스크 요인만(미정량).
- **증명 WEAK** · Final **46** → wait-track **3위** (Voyager·RKLB·**Archer** > Ondas 45). **PR #88 북에 Ondas가 잠겨 있으면** 엔진 picks와 수동 북 불일치 가능.

---

### Red Cat (RCAT) — 매출 **FACT** vs runway **FAIL**

- **FACT:** H1 2026 revenue **$35.7M** (+635% YoY), SRR 제품 납품 ([10-Q 2026-06-30](https://ir.redcatholdings.com/sec-filings/all-sec-filings/content/0001628280-26-054368/rcat-20260630.htm)); **FACT** 2024-11 SRR program of record ([8-K](https://www.sec.gov/Archives/edgar/data/748268/000155479524000304/rcat1119form8kexh99_1.htm)).
- **버틸힘 ~0.5y**, fin **1**, proof **FAIL** — Palantir VNav 제휴 있어도 **옵션·성장 불가**.
- **카운터:** 상반기 **$259M** 유상·주식 **+50%**; SRR **$220M FRP**는 IR/언론 **INFERENCE**, USAspending 미대조.

---

### Centrus (LEU) — 점수 높으나 **의도적 제외**

- **FACT:** DOE HALEU **award** $900M+ ([IR 2026-06-30](https://investors.centrusenergy.com/)).
- **`pfGrowthCapacityBottleneck` + `pfOptionBottleneckExclude`** → 유일성 FAIL; 성장 growthChar **n**.
- **옵션 셀 4/5**이나 enrichment **award 병목** — RULES와 일치.

---

### X-Energy (XE) — ARDP **cost**, not growth

- **FACT:** USAspending ARDP cost-share, 2027-03 연장 ([award](https://www.usaspending.gov/award/ASST_NON_DENE0009040_089)).
- **`pfGrowthCapacityBottleneck`** (power+cost) → 유일성 FAIL; conf **1**.

---

### HII — 고점수 **성숙 방산**

- **FACT:** `pfMatureDefensePrime` — late + 방산 mono/sos/para 확인.
- **FACT:** 2026-07-29 Navy **$76.6B** Virginia/Columbia **패키지** (HII 단독액 미확인, [USNI](https://news.usni.org/2026/07/29/navy-awards-76-6b-for-9-virginia-5-columbia-subs-to-general-dynamics-hii)).
- 성장·옵션 **캐릭터 탈락** — 북 부적합.

---

### Amazon · ASML · Micron · Nokia · TSMC — **late / commodity / stage**

- Amazon **late**, leap 없음 — **64점이어도 growthChar n**.
- ASML/Micron/Nokia: **`pfWhyOut` “돈이 오간 단계 아님”** 또는 late — mega/platform.
- **유일성** 전부 FAIL (leap/secret 없음).

---

### Tempus (TEM) — 성장 캐릭터 있으나 **테마 이탈**

- **FACT:** USAspending NIH/VA ([award](https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-)).
- conf **1**, Final **49** — precision health, **방산·AI 스택 북과 무관**.

---

### Cloudflare (NET) — FedRAMP **부분**

- **FACT:** FedRAMP High 2026 ([company IR](https://www.cloudflare.com/)).
- conf **1**, WEAK, **그래프·Thiel net 밖** — 유일성 FAIL.

---

### Synopsys (SNPS) — EDA **late**

- WEAK proof, late — **OpenLight PDK 스토리는 비상장**; 상장 SNPS는 **도구층**.

---

### Joby · CoreWeave · Oracle · Veritone — **비판/going concern/late**

- Joby: `secretMeta` **비판이 맞음** → 옵션 base FAIL.
- CoreWeave/Oracle: **critique** screen.
- Veritone: going concern, fin **1**.

---

## 4. 북 변경 시나리오 (정직)

| 이름 | 가능 슬롯 | 대체 대상 | 조건 |
|------|-----------|-----------|------|
| **IonQ** | 옵션 4th | **없음** (Ondas보다 낮은 sc) | 슬롯 **4→4** 확대 또는 Final↑ & pick 재정렬 |
| **VRT/APLD** | 성장 2nd | Nebius | Final **≥60** + **유일성** (비밀 claim 또는 non-net leap) — **현재 근거 없음** |
| **Archer/RCAT** | 옵션 | — | runway **≥2y** + proof/fin 개선 |

**권고:** **북 변경 없음.** IonQ는 **옵션 후보 풀**에만 유지(관찰).

---

## 5. Top counter-evidence (스캔 전체)

1. **IonQ:** Stage C **$300M는 ceiling** · appropriation 리스크; **M&A 희석**; Wolfpack **정부 funding** dispute; utility-scale **미입증**.
2. **VRT/APLD:** AI DC **용량·냉각 commodity** · ontology/OS lock-in **없음**.
3. **RCAT/Archer:** **현금 runway <2y** (엔진 정의); Archer **19.75% Boeing dilution**; RCAT **ATM·손실**.
4. **LEU/XE:** **DOE award/cost enrichment** — 의도적 growth/option 제외.
5. **HII/LMT/GD/RTX:** **성숙 방산 프라임** — “다음 코어” 아님.

---

## 6. Plain Korean (해요체)

PR #88 기준으로 코어·성장·옵션 자리는 이미 채워져 있어요. 상장·관찰 종목 44개를 게이트로 훑어보니, **옵션 조건을 끝까지 통과하는 건 IonQ 하나**예요. 그런데 점수가 Ondas보다 낮아서 **세 자리 옵션 북을 바꿀 만큼은 아니에요**. Vertiv랑 Applied Digital은 성장 캐릭터는 맞지만 점수가 60점에 못 미치고, 데이터센터 네트워크 선점만으로는 **유일성**을 못 넘어요. Red Cat이랑 Archer는 매출·딜 이야기는 있어도 **현금 버틸 힘**이나 **증명·재무**에서 막혀요. Centrus처럼 점수 높은 이름도 **원전 enrichment 계약**이라 일부러 빼 두는 규칙이에요. 그래서 **이번 턴에는 북에 넣을 새 이름은 없다**고 보는 게 맞아요.
