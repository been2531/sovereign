# Growth / option hunt — PR #93 eval report (2026-10-10)

Logic: `src/app.js` @ branch `cursor/growth-option-hunt-9a35` · prices `src/prices.js` · gates `src/option_gate_data.js`.

## 1. Six new names (summary)

| Ticker | id | Final | phil | proof | conf | fin | Growth book | Option admit | Option book |
|---|---|---:|---:|---|---:|---:|---|---:|---|
| CAI | caris | 58 | 57 | PASS | 2 | 4 | **No** | **Yes** | wait (not in top-3 picks*) |
| U | unity | 53 | 53 | PASS | 3 | 4 | **No** | **Yes** | wait (not in picks*) |
| AMBQ | ambiq | 26 | 43 | FAIL | 1 | 2 | **No** | **No** | — |
| HAWK | hawkeye360 | 38 | 43 | WEAK | 1 | 3 | **No** | **Yes** | wait (rank #5 in admit pool*) |
| HTFL | heartflow | 41 | 45 | WEAK | 2 | 3 | **No** | **Yes** | wait (not in picks*) |
| ALMR | alamar | 38 | 43 | WEAK | 1 | 3 | **No** | **Yes** | wait (not in picks*) |

\*Portfolio @ $2k: locked **Ondas** + auto **ABCL, BFLY** (quota 2). Higher `pfOptionPickScore` names (CAI, U, HTFL, ALMR, HAWK) compete for auto slots but do not displace locked Ondas.

### CAI · Caris Life Sciences

- **AI 접목:** 3/3 부분확인 — 113만 환자 분자+결과 DB + AI(Detect/MRD) ([EX-99.1](https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm))
- **판 뒤집기:** 부분확인 — 분자+임상 DB가 Detect/MRD·AI ontology가 될지(2Q +45%)
- **Growth cells:** FAIL **Final≥60** (58); intent routes to **wait** (early growth character OK, fin 4 OK, price OK)
- **Option cells:** all pass including **OCF+**, catalyst **2026-11-04**, price $29.26

### U · Unity Software

- **AI 접목:** 3/3 확인 — Vector + 엔진 ([IR](https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx))
- **판 뒤집기:** 부분확인 — 엔진 + Vector → Grow/Runtime 광고 스택
- **Growth cells:** FAIL **Final≥60** (53)
- **Option cells:** all pass; catalyst **2026-11-05** (INFERENCE)

### AMBQ · Ambiq Micro

- **AI 접목:** 미수집
- **판 뒤집기:** 부분확인 — SPOT → 웨어러블·기기 AI
- **Growth cells:** FAIL **conf≥2** (1); FAIL **Final** (26, proof FAIL); FAIL **fin≥3** (2, OCF−)
- **Option cells:** FAIL base (sc/conf); FAIL runway snapshot; FAIL proof; FAIL price $57.92>$50

### HAWK · HawkEye 360

- **AI 접목:** 2/3 부분확인 — RF DB collect-once sell-many
- **판 뒤집기:** 부분확인 — GEOINT RF DB 반복 판매 레이어
- **Growth cells:** FAIL **conf≥2** (1); FAIL **Final** (38, WEAK)
- **Option cells:** all pass; FCF+; catalyst **2026-11-16**

### HTFL · Heartflow

- **AI 접목:** 3/3 확인 — FFRct·플라크 AI → 보험 보장
- **판 뒤집기:** 부분확인 — FFRct → 플라크 75577 스택
- **Growth cells:** FAIL **Final** (41, WEAK)
- **Option cells:** all pass; runway ~4.8y; catalyst **2026-11-11**

### ALMR · Alamar Biosciences

- **AI 접목:** 2/3 부분확인 — NULISA + Gates/ADNI ML
- **판 뒤집기:** 부분확인 — NULISA vs Olink/SomaLogic 표준
- **Growth cells:** FAIL **conf≥2** (1); FAIL **Final** (38, WEAK)
- **Option cells:** all pass; runway ~3.9y; catalyst **2026-11-03**

## 2. Growth slot (≤$70) — none admitted

| Name | Missing for `pfBookIntent=more` + growth book |
|---|---|
| **CAI** | Final **58 < 60** (phil·proof PASS; fin 4; character OK) |
| **U** | Final **53 < 60** |
| **AMBQ** | **conf 1**; proof **FAIL**; **fin 2** (OCF−); Final 26 |

No score inflation applied. Growth picks pool remains **empty** (same as pre-PR behavior for ≤$70 PASS names).

## 3. NAUT · LTI runway · ATM penalty

- **Runway (LTI included):** cash $13.2M + STI $70.9M + **LTI $45.2M** → liquidity **$129.2M** ÷ burn → **~2.41y** ([10-Q](https://www.sec.gov/Archives/edgar/data/1808805/000180880526000034/naut-20260630.htm))
- **ATM:** `FIN_FLAG.naut` active **$125M** 424B5 ([prospectus](https://www.sec.gov/Archives/edgar/data/1808805/000180880526000047/nautilusbiotechnology-pros.htm)) → **fin v=2**, `riskKinds` includes **ATM** → **`pfOptionDilutionOk` false**
- **Option admit:** **No** (base **sc 20 < 30** before dilution; dilution would also fail)
- **Runway (LTI):** `optionRunwayYears` uses `liquidity` or `cash+sti+lti`. For **NAUT**, legacy cash+STI-only math already matched stored `liquidity` $129.2M → **~2.41y before and after**; LTI is now explicit in the snapshot and label.
- **Dilution (ATM hard fail):** names in the graph whose **`pfOptionDilutionOk` flipped true→false** vs legacy (legacy ignored `ATM` in `riskKinds`): **naut**, **pdyn**, **nebius**, **rxrx**, **satl**, **joby** (`node scripts/lti_atm_delta.mjs`).
- **FIN_FLAG ATM (not in `CO` graph):** **planet (PL)**, **oust**, **aip** — flags wired for future nodes; no live option admit row until listed on the network graph.

## 4. Portfolio @ $2,000 (whole shares)

Before (`8ff54b6` `app.js` on current data/prices) vs after (PR logic): **identical** — see [portfolio_2k_before_after_2026-10-10.md](./portfolio_2k_before_after_2026-10-10.md).

| Name | Tier | Price | Shares | Actual $ | Weight |
|---|---|---:|---:|---:|---:|
| SPCX | 코어 | $162.57 | 2 | $325.14 | 16.3% |
| PLTR | 코어 | $209.05 | 2 | $418.10 | 20.9% |
| NVDA | 코어 | $229.28 | 1 | $229.28 | 11.5% |
| ONDS | 옵션 | $6.73 | 44 | $296.12 | 14.8% |
| ABCL | 옵션 | $12.54 | 20 | $250.90 | 12.5% |
| BFLY | 옵션 | $8.25 | 26 | $214.50 | 10.7% |

**Invested $1,734.04 · Leftover $265.96**

Option pick **rank** reorder (platform-weighted score): [option_pick_rank_2026-10-10.md](./option_pick_rank_2026-10-10.md).

## 5. Checks

- Full **`npm run check`** passed (build, test, palette_qa, ui_rules_lint, copy_lint, contrast_qa, layout_qa, textfit_qa). Test sample for growth ≤$70 cap updated **TEM→HIMS** after TEM spot crossed $70.93 (price refresh, not gate change).
