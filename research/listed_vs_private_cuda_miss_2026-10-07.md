# Listed vs private CUDA-miss (2026-10-07)

투자 조언이 아님. as-of **2026-10-07** (main @ #81, `npm test` 게이트 기준).  
표기: **FACT** / **INFERENCE** / **ASSUMPTION**

## Executive answer

**포트폴리오 북(코어·성장·옵션)에 새로 넣을 상장 후보는 이번 스캔에서 0건.**

- 이미 북에 있는 **Nebius(NBIS·성장)**, **Voyager(VOYG·옵션)**, **Vertiv(VRT·옵션)** 가 #82 비상장 CUDA-miss 테마(주권 AI 배포·방산 숨은 본업·인프라 병목) 중 **상장으로 실제 매수 가능한 층**을 대부분 커버한다.
- #82 상위 비상장(Nominal·Armada·Method)은 **플랫폼 서사·Thiel/Palantir/FF 근접성**에서 강하지만, **상장 대체재가 동급 “숨은 OS”를 SEC급으로 이기는 사례는 없음** → 포트폴리오는 **선점/관찰만** (RULES: 비상장은 북 불가).
- **강제 채움 없음** — 성장 3·옵션 2 상한은 유지; Nebius-only 성장이 의도적으로 맞음.

---

## 1. 게이트 요약 (LIVE `src/app.js`)

| 북 | 조건 (요약) |
|----|-------------|
| **코어** | proof PASS · conf≥2 · cov≥45% · score≥80 · Palantir 등 고정 정책 |
| **성장** | PASS/WEAK+ · conf≥2 · score≥**PF_GROWTH_MIN(60)** · **`pfGrowthCharacter`** (성숙 방산 프라임·DOE award enrichment·DC/L1 net-only·late+선점 없음 제외) |
| **옵션** | score≥30 · conf≥1 · **`pfOptionAdmit`**: PASS · fin≥3 · 옵션 성격 · Centrus급 award 제외 |

**현재 엔진 picks (main):** `spacex, palantir, nvidia` (코어) · `nebius` (성장) · `voyager, vrt` (옵션).

---

## 2. #82 비상장 벤치마크 (비교 축)

| Private | 표면 | 숨은 플랫폼 | proof | 포트 (비상장) |
|---------|------|-------------|-------|----------------|
| **Nominal** | 테스트/MES | Unified industrial data stack | partial | 선점만 |
| **Armada** | 모듈러 DC | Palantir Sovereign AI OS 런타임 | partial | 선점만 |
| **Method** | 사이버 컨설팅 | Cardinal on Ontology for Cyber | pre-proof | 선점만 |
| Hadrian / Substrate / OpenLight / Shield / Mach / Helsing / Aleph Alpha | (각각 제조·리소·PDK·Hivemind·Forge·EU defense·sovereign LLM) | partial~pre | 선점/관찰 |

---

## 3. 상장 shortlist (CUDA-miss 렌즈, 대시보드 유니버스 + 동테마 peer)

순위 = **포트폴리오 대체 가치** (플랫폼 독특성 × lock-in 경로 × 1차 근거 × 게이트 통과 가능성).  
`recommendation`은 **이번 턴 북 액션** (점수 변경 없음).

### Tier A — 이미 북 / 코어에 상위 층이 있음

| Rank | Ticker | vs Nominal | vs Armada | vs Method | proof | Gate | Recommendation |
|------|--------|------------|-----------|-----------|-------|------|----------------|
| **A1** | **NBIS** | **INFERENCE:** 산업 시험 데이터 OS 아님 · **주권 AI 스택**(Palantir 제휴)은 Armada와 **같은 Palantir OS 락인**이지만 **상장·매출 분리 가능** | **FACT:** Palantir–Nebius sovereign stack ([Palantir IR 2025](https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers)) · Armada는 **하드웨어 인증층** | 해당 없음 | partial | **성장 PASS** (sc≈62, conf≥2, growthChar) | **(already ADD_GROWTH)** |
| **A2** | **PLTR** | Nominal이 노리는 “운영 데이터 온톨로지”의 **확인된 상장 버전** | Armada lock-in의 **주체** | Method Cardinal의 **주체** | confirmed | 코어 고정 | **관찰** (추가 불가) |
| **A3** | **VOYG** | 공장 데이터 OS 아님 | DC/host 아님 | cyber 아님 | partial | **옵션 PASS** (growthChar O but early+build → 옵션; pfOptionAdmit) | **(already ADD_OPTION)** |

### Tier B — 테마는 맞지만 게이트·플랫폼 품질로 북 불가

| Rank | Ticker | Surface vs hidden | proof | Gate fail (why) | vs #82 privates | Recommendation |
|------|--------|-------------------|-------|-----------------|-----------------|----------------|
| **B1** | **MRCY** | 방산 보드/컴pute **표면** · **FACT** Palantir Foundry로 자재계획·공장 자동화·**디지털 트윈 온톨로지** ([GlobeNewswire 2026-08-03](https://www.globenewswire.com/news-release/2026/08/03/3337498/18849/en/Mercury-Partners-with-Palantir-to-Enhance-Factory-Automation-and-Accelerate-Production-Timelines.html)) | partial | **노드 없음** · 성숙 방산 공급 **`pfMatureDefensePrime`** · CUDA-miss 아님 (#82) | **Nominal/Hadrian:** Palantir-adjacent **공장 층**은 유사하나 **범용 industrial data OS·FF 축 약함** · **Method:** 무관 | **선점_only** (palantir_links·milestones; `investWatch` 전 full node 아님) |
| **B2** | **VERI** | 미디어/정부 AI **표면** · aiWARE + **FACT** Armada 엣지 제휴(2025-12, data.js) · CEO Palantir 경쟁 발언 | pre-proof | proof **FAIL** · sc≈25 · going concern · **Thiel net 없음** | **Armada:** 같은 엣지 스택 adjacency but **Palantir OS 없음** · **Method:** cyber ontology **약함** | **관찰** |
| **B3** | **FLY** | 로켓 **표면** · **FACT** SciTec FORGE 지상처리 SW ([10-K 2025](https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm)) | partial | conf/sc/port tier · **Palantir/FF net 없음** · FORGE 매출 분리 **미공시** | **Nominal:** 다른 층 · **Shield software OEM:** 약한 analog | **관찰** (OBS·촉매만) |
| **B4** | **NET** | CDN **표면** · Workers/agentic + **FACT** FedRAMP High 2026 | partial | conf=1 · WEAK proof · **그래프 밖** (#82) | **Method/Armada:** federal edge but **no ontology lock-in** | **REJECT** (북) / **관찰** |
| **B5** | **PDYN** | 로봇/SwarmOS **표면** | pre-proof | WEAK · sc≈26 · 희석 · **Luckey-class lead 없음** | **Shield/Mach:** autonomy SW but **증거·게이트 열위** | **REJECT** |
| **B6** | **CRWV** | GPU hosting | none (capacity) | critique/late · **commodity neocloud** | **Crusoe/Armada:** 용량·DC, OS 아님 | **REJECT** |
| **B7** | **APLD / VRT** | DC/power **표면** | partial (선점) | **`pfGrowthDcNetLeap` / capacity** → 성장 아님 · 옵션만 (VRT in book) | **Armada/Crusoe:** 인프라 병목 | **(VRT already option)** · **REJECT growth** |
| **B8** | **SNPS / LITE / COHR** | EDA·광 부품 **표면** | partial (SNPS) / FAIL (LITE) | late · WEAK/FAIL · **OpenLight PDK story는 비상장** | **OpenLight:** listed **Tower/SNPS**는 **부품·도구**, PDK lock-in **열위** | **REJECT** |
| **B9** | **BBAI / RCAT / ONDS** | 국방 AI·드론 **표면** | partial | FAIL/WEAK · counter-UAS **중복** · 희석 (#82) | **Shield/Mach/Helsing:** 하드웨어 OEM, **플랫폼 OS 아님** | **REJECT** |
| **B10** | **TEM** | 헬스 데이터 | early | 옵션 intent but **테마 이탈** · bio, not industrial/defense stack | — | **관찰** (옵션 picks 가능하나 **#82 대체 아님**) |

### Tier C — 명시적 REJECT (commodity / mature)

| Ticker | Reason |
|--------|--------|
| **LMT, GD, RTX, HII, GEV** | 성숙 방산 프라ime · growth/option character 탈락 |
| **LEU** | enrichment award · growth 제외 · 옵션 picks도 제외 |
| **AMZN, NOK, ASML, MU** | late mega-platform · growth 아님 |
| **CoreWeave, Intel, Oracle** | capacity/fin/비판 screen |

---

## 4. Head-to-head: “상장이 #82 비상장을 이기나?”

| Question | Answer |
|----------|--------|
| **Nominal을 상장으로 대체?** | **No.** **MRCY**만 공장+Palantir adjacency가 비슷한 **한 조각**이나, **범용 industrial data OS·FF/Anduril 밀도·SBIR 반복**은 Nominal이 앞섬. MRCY는 **성숙 방산**이라 성장 후보도 아님. |
| **Armada를 상장으로 대체?** | **Partial — already in book:** **NBIS**가 같은 **Palantir sovereign AI** 축의 **상장 표현**. Armada 고유 Galleon은 **비상장 선점** 유지. **APLD/VRT/CRWV**는 **용량**이라 Armada **플랫폼 품질**에 못 미침. |
| **Method를 상장으로 대체?** | **No.** **Cardinal급 ontology cyber** 배포는 **PLTR(코어)** 외 상장 레이어 없음. NET/BBAI/VERI는 **증명·네트워크·lock-in** 부족. |
| **Shield AI / Mach / Helsing?** | **VOYG·RCAT·PDYN** 등 상장은 **하드웨어/OEM·희석** 층; **Hivemind/Forge-class SDK lock-in**은 **비상장 우위**. 북에는 **VOYG(옵션)** 만 정당화. |
| **OpenLight / Substrate?** | **SNPS/LITE/COHR** = 공급망·부품; **PDK 표준 강제**는 OpenLight(비상장) 우위. |

---

## 5. Watchlist (선점/관찰 — 북 아님)

상장 · CUDA-miss **partial** · 다음 확인 1건:

1. **MRCY** — Palantir Foundry 공장 온톨로지가 **재계약·매출 줄**로 분리되는지 (10-Q/8-K).  
2. **FLY** — SciTec/FORGE **매출·backlog 분리** (10-Q).  
3. **VERI** — Armada 엣지 + aiWARE가 **유료 반복**인지 (going concern 해소 전 북 불가).

---

## 6. PR / 데이터 정책 (이번 턴)

- **점수·랭킹·`pfBookOf` 변경 없음.**
- **비상장 포트폴리오 편입 없음.**
- **Thin evidence:** `research-repository/companies/mrcy/` · `fly/` 타임라인 1건씩 · `veri` Armada 링크 1건 (index 갱신).
- **HIDDEN_PREP / data.js 노드 추가 없음** (MRCY full node는 별도 스코프).

---

## 7. Sources (representative)

- Palantir–Nebius: https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers  
- Palantir–Armada: https://investors.palantir.com/news-details/2026/Palantir-and-Armada-Partner-to-Accelerate-Sovereign-AI-Infrastructure/  
- Method Cardinal: https://investors.palantir.com/news-details/2026/Method-Security-and-Palantir-Announce-The-Cardinal-Program-Delivering-Methods-Autonomous-Cyber-Systems-via-Palantirs-Ontology-for-Cybersecurity  
- Nominal FF B-2: https://nominal.io/blog/series-b2  
- Mercury–Palantir: https://www.globenewswire.com/news-release/2026/08/03/3337498/18849/en/Mercury-Partners-with-Palantir-to-Enhance-Factory-Automation-and-Accelerate-Production-Timelines.html  
- Firefly 10-K / SciTec: https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm  
- Veritone–Armada: https://www.businesswire.com/news/home/20251204221274/en/Veritone-and-Armada-Announce-Strategic-Partnership-to-Deliver-Mission-Critical-Edge-Intelligence-for-Public-Safety-National-Security-and-Live-Events  
- RULES portfolio gates: `RULES.md` · `src/app.js` (`PF_GROWTH_MIN`, `pfGrowthCharacter`, `pfOptionAdmit`)
