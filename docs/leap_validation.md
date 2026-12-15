# 선점(leap) 검증 메모

작성: 2026-10-07. **투자 권유 아님.**

## 무엇이 있는가

| 산출물 | 역할 |
|---|---|
| `src/leap_events.json` | 날짜·회사·1차 URL·hit/miss/control·in/out 라벨 |
| `src/lens_data.js` `LEAP_THEN` | 앱이 쓰는 선행 공시(설계·물량·가격·설비) |
| `scripts/leap_validate.js` | 오늘 규칙으로 이벤트 재채점 → `research/leap_validation_report.json` |
| `scripts/leap_asof.js` | 사건일로 되감아 층 게이트만 재평가 → `research/leap_asof_report.json` |

## as-of 되감기(무엇이 진짜·무엇이 누수)

**진짜 as-of(합격/불합격에 씀)**

- `LEAP_THEN.when` ≤ 사건일
- `leapLeadOk(o, asOf)` · `leapLayerGate(o, asOf)` · `leapThen(o, asOf)`
- `AIACC.when`이 있는 매출 가속만 `leapGrowthOk(o, asOf)`로 막음

**오늘 스냅샷 누수(점수·망 게이트 참고만, as-of 합격에서 제외)**

- `ECO_TAG`(층 자리) · `investWatch` · `PARA.k`/`SECRET` · 철학·증명 축 · `leapGate`/`leapScore`(asOf 없음)

**수익률**

- `prices.js`는 2026-10-02 단일 종가. 사건 후 N일 수익률은 계산 불가. 보고서에만 한계로 적고 **leapScore에 넣지 않음**.

## in-sample vs out-of-sample

- **in**: 설계 때 쓴 micron CHIPS/HBM, Sandisk 가격 인상, Nebius 20-F 자금 (회사 3)
- **out**: ASML High-NA, Applied Digital LOI·임대, Intel Secure Enclave, Centrus DOE, X-energy ARDP, Vertiv 잔고(동시·늦은 miss), Lumentum NVIDIA 광학 협약(동시 miss), GE Vernova RPO(동시 miss), STX·Amazon·WDC·NVIDIA 대조 등

## 부분확인 → 확인(1차 URL)

| 회사 | 전 | 후 | 근거 |
|---|---|---|---|
| Vertiv | 부분확인·hit | **확인**·**miss** | 10-K 잔고 숫자는 확인. 2024-10 Q3에서 이미 AI 파이프라인 공개 → 동시 |
| Lumentum | 부분확인·miss(연차 공급배분) | **확인**·miss(2026-03 NVIDIA 8-K) | 1차 8-K·IR. FY2026 매출 급등 구간 → 동시 |
| GE Vernova | 부분확인·miss | **확인**·miss | 10-Q RPO 확인. 2025-09 이미 대형 RPO → 동시 |

## 좌석 하드코드

이전 `leapPool`은 mem/dc 최대 8 + 비상장 4를 이름 주석과 함께 강제했다. 지금은 규칙·점수 상위 14만.

LIVE `leapLayerGate`: 선행 뒤 성장·매출 급등(AIACC 확인 또는 성장축 v≥7)이 이미 있으면 층 제외. `leapThen(asOf)`·검증 in-sample은 시점 되감기로 유지.
