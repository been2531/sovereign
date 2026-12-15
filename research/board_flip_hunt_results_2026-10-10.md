# Board-flip hunt — scored results (US book) · 2026-10-10

Prices/mcap/EV·S: `src/prices.js` (Yahoo 2026-10-10). Scores: current branch engine. $2k book uses **Palantir + Ondas locked** (default `PF_DEFAULT_LOCKS`).

## Master table

| ID | TK | Price | Mcap | EV/S or P/S | Final | Gate | Slot | Pick | Blocker |
|---|---|---:|---:|---:|---:|---|---|---:|---|
| twst | TWST | $159.78 | $10.6B | EV/S 23.1 | 43 | WEAK | option | 38 | in book tier wait |
| umac | UMAC | $20.83 | $1B | EV/S 22.8 | 48 | PASS | option | 30.1 | in book tier wait |
| bloom | BE | $280.50 | $82.6B | EV/S 26.6 | 40 | PASS | none | — | 유일성 |
| sdgr | SDGR | $27.28 | $2B | EV/S 6.7 | 36 | WEAK | option | 37 | in book tier wait |
| aehr | AEHR | $84.64 | $2.8B | EV/S 53.1 | 48 | PASS | option | 39.4 | in book tier wait |
| nvts | NVTS | $10.78 | $2.8B | EV/S 61.9 | 24 | FAIL | none | — | 증명 미달 |
| sym | SYM | $42.63 | $25.8B | EV/S 1.6 | 48 | PASS | none | — | 유일성 |
| aur | AUR | $5.83 | $11.7B | EV/S 2109.8 | 17 | FAIL | none | — | 증명 미달 |
| crcl | CRCL | $84.51 | $21.5B | EV/S 6.8 | 40 | PASS | none | — | 유일성 |
| qnt | QNT | $41.30 | $11B | EV/S 88.9 | 36 | WEAK | option | 37.7 | in book tier wait |
| kratos | KTOS | $42.36 | $8B | EV/S 4.4 | 52 | WEAK | option | 38.3 | in book tier wait |
| pony | PONY | $6.04 | $2.6B | EV/S 12.7 | 47 | WEAK | option | 37.9 | in book tier wait |
| fly | FLY | $20.00 | $3.3B | EV/S 9.6 | 58 | PASS | option | 40.1 | in book tier wait |
| xe | XE | $13.71 | $5.6B | EV/S 17.4 | 57 | PASS | option | 37.7 | in book tier wait |
| tem | TEM | $70.93 | $12.8B | EV/S 9.4 | 50 | PASS | option | 42 | in book tier wait |
| asts | ASTS | $50.97 | $19.8B | EV/S 143.0 | 36 | WEAK | option | 28.7 | in book tier wait |
| leu | LEU | $142.44 | $2.9B | EV/S 4.5 | 72 | PASS | none | — | Centrus-class enrichment bottleneck (option excluded) |
| bfly | BFLY | $8.25 | $2.2B | EV/S 18.6 | 35 | WEAK | option | 39.9 | in book tier wait |
| ondas | ONDS | $6.73 | $3.9B | EV/S 14.4 | 46 | WEAK | option | 42.5 | in book tier wait |
| abcl | ABCL | $12.54 | $4.1B | EV/S 52.0 | 40 | WEAK | option | 42.3 | in book tier wait |

## Tempus (TEM) — option book slot #3

- **Final 50 · Gate PASS · option admit:** yes.
- **Pick score ~42.0 · rank #3** among option-admit names (platform-weighted; Ondas locked uses a slot).
- **Uniqueness (was the prior blocker):** `SECRET[tem]` claim **부분확인** — 860만+ de-identified patients / 1.6B+ clinical documents for LLM training ([10-K FY2025](https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm)). `pfOptionUniquenessOk` accepts **확인/부분확인** SECRET claims; TEM is **부분확인**, so it no longer fails on 유일성.
- **Runway/catalyst (option gates):** ~3.7y cash runway + Nov 2026 earnings catalyst in `OPTION_RUNWAY` / `OPTION_CATALYST` tables ([2Q26 PR](https://www.tempus.com/news/pr/tempus-reports-second-quarter-2026-results/)).
- **AI pick lever:** AI leverage score 3 (multimodal clinical/genomic data + AZ foundation model) in `pfOptionPickScore`.

## X-Energy — exact blocker (not a logic bug)

- **Option admit:** yes (ARDP cost-share does not trigger `pfOptionBottleneckExclude`; uniqueness OK).
- **Pick rank:** 15/23 · pick score ~37.7.
- **Blocker:** **not in top-3 option slots** behind locked ONDS + auto TEM/ABCL on `pfOptionPickScore`.
- **Growth:** `pfGrowthCapacityBottleneck` (power/cost-share) — growth tier N/A.

## Firefly in vs Butterfly out (option book)

- **FLY pick:** 40.1 · rank **#4** · Final 58 PASS.
- **BFLY pick:** 39.9 · rank **#5**.
- **Why FLY > BFLY:** Golden Dome / SciTec board-flip line + higher proof/growth axis; BFLY still **option-admit** but loses on pick score.
- **Current $2k option slots (engine):** tem, ondas, abcl.

## HII not in core book

- **`PF_CORE_BOOK_BLOCK`:** HII (with LMT/GD/RTX) is demoted to **궤도/more**, not 코어/top picks — mature prime defense.

## $2,000 book (whole shares · Palantir + Ondas locked)

Applied invested: **$1733.24** · leftover **$266.76** · budget **$2000**

| TK | Tier | Price | Shares | $ | Weight |
|---|---|---:|---:|---:|---:|
| SPCX | top | $162.57 | 2 | $325.14 | 16.3% |
| PLTR | top | $209.05 | 2 | $418.10 | 20.9% |
| NVDA | top | $229.28 | 1 | $229.28 | 11.5% |
| TEM | wait | $70.93 | 3 | $212.79 | 10.6% |
| ONDS | wait | $6.73 | 46 | $309.58 | 15.5% |
| ABCL | wait | $12.54 | 19 | $238.35 | 11.9% |
