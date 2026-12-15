# Option gate simulation (2026-10-08)

## 요약 (한국어)

**라이브 반영(2026-10-08):** `src/app.js`의 `pfOptionAdmit`·pick 상한(`PF_PICK_N.wait=3`, gate 통과분만·강제 채우기 없음)이 아래 제안 게이트와 동일하게 적용됨. 데이터: `src/option_gate_data.js`.

**수정(2026-10-08):** 옵션 proof는 **상업 매출이 필수는 아님**. 다만 **계약·award·PoR·양산(ind/por)** 등 상업 단계에서 나온 proof도 **유효**(데모·proto보다 강한 경우 많음). enter·leave는 **옵션 묶음(`pfBookIntentOf===wait`)만** 비교 — **Nebius**처럼 live admit이지만 **성장(more)** 인 이름은 제외.

- **라이브 wait 옵션(5):** Voyager, X-Energy, Applied Digital, Tempus, Vertiv · **성장 쪽 live admit:** Nebius (비교 제외)
- **제안 wait 통과(순위):** Voyager → Rocket Lab → Ondas → IonQ · **~2명 목표(강제 채우기 없음):** Voyager, Rocket Lab
- **Enter:** Rocket Lab, Ondas, IonQ · **Leave:** X-Energy, Applied Digital, Tempus, Vertiv · **Voyager:** 양쪽 모두 통과(변동 없음)

제안 게이트는 **fin≥3 대신 runway≥~2y(또는 OCF+)** + **유일성**(성숙 DC/L1 net leap·병목 capacity 제외) + **18mo 촉매**로 Vertiv·Applied Digital·X-Energy·Tempus 같은 **인프라/성숙·유일성 부족** 이름을 걸러내고, **Voyager**(비밀 확인 + award proof + runway)는 유지합니다.

**재현:** `node scripts/sim_option_gate.mjs` (또는 `--md`).

---

~~라이브 `pfOptionAdmit`: proofGate PASS + fin≥3 + pfOptionCharacter + bottleneck exclude.~~ (구 규칙)

**현재 라이브 = 제안:** 유일성 + runway≥~2y 또는 OCF+ + 희석 moderate(fin≥2) + 18mo 촉매 + proof WEAK/PASS + (데모·정부실증 **또는** 계약/award/PoR·상업증명 — 매출 필수 아님). `sim_option_gate.mjs`는 구 라이브 대비 diff용으로 유지.

## Current options — wait track only (`pfBookIntentOf===wait` + live admit)
- Voyager Technologies (`voyager`)
- X-Energy (`xe`)
- Applied Digital (`apld`)
- Tempus AI (`tem`)
- Vertiv (`vrt`)

## Live admit but growth/core (옵션 enter·leave 제외)
- Nebius (`nebius`, book=more)

## Live portfolio picks (wait×3): voyager, rklb, ondas

## Proposed options — wait track (ranked, all gates)
1. **Voyager Technologies** (`voyager`) sc=69
2. **Rocket Lab** (`rklb`) sc=57
3. **Ondas** (`ondas`) sc=45
4. **IonQ** (`ionq`) sc=37

## Target ~2 (no force-fill): Voyager Technologies, Rocket Lab

## Enter / Leave (옵션 묶음만)
| | Names |
|---|-------|
| **Enter** | Rocket Lab, Ondas, IonQ |
| **Leave** | X-Energy, Applied Digital, Tempus AI, Vertiv |

### Enter — 4 cells

**Rocket Lab** (`rklb`)
- **유일성:** leapGate
- **버틸힘:** 8.56y · fin=2 · ATM/조달 감시 (주식 수 1년 +25%(SEC 2025-08-04→2026-08-05) · 순손실 $49M(SEC 2026-…)
- **촉매:** 2027-12-31 · SDA Tranche 2 Beta 18기 위성 납품 창 (FACT)
- **증명:** PASS · 상업 award

**Ondas** (`ondas`)
- **유일성:** secretMeta 부분확인
- **버틸힘:** 5.04y · fin=2 · ATM/조달 감시 (주식 수 1년 +160%(SEC 2025-08-07→2026-08-11) · DZYNE·GATE·Bron·A…)
- **촉매:** 2027-03-31 · 육군 LUS·ULTRA 등 대형 발주 이행 마일스톤 (INFERENCE)
- **증명:** WEAK · 상업 award

**IonQ** (`ionq`)
- **유일성:** leapGate
- **버틸힘:** 4.16y · fin=2 · ATM/조달 감시 (주식 수 1년 +28%(SEC 2025-07-30→2026-07-29) · M&A 대가 주식(클로징 2025…)
- **촉매:** 2027-06-30 · DARPA QBI·Superion/NVIDIA AQRC 기술 납품 창(회사 IR 2027) (INFERENCE)
- **증명:** WEAK · proto

### Leave — 4 cells

**X-Energy** (`xe`)
- **유일성:** ✗ commodity capacity/bottleneck
- **버틸힘:** 4.97y · fin=3 · ATM 없음·완만 (주식 수 변화 미확인 · 순손실 $59M(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영…)
- **촉매:** 2027-03-31 · DOE ARDP 비용분담 실증 연장 만료·다음 단계 (FACT)
- **증명:** PASS · 상업 ind

**Applied Digital** (`apld`)
- **유일성:** ✗ net leap·L1/DC 인프라(비밀 claim 없음)
- **버틸힘:** OCF+ · fin=3 · ATM 없음·완만 (주식 수 1년 +11%(SEC 2025-07-29→2026-07-28) · 순손실 $250M(SEC 2026…)
- **촉매:** 2027-06-30 · HPC/AI 호스팅 추가 가동·Core42 등 장기 임대 (INFERENCE)
- **증명:** PASS · 상업 por

**Tempus AI** (`tem`)
- **유일성:** ✗ 유일성 신호 없음
- **버틸힘:** 3.71y · fin=4 · ATM 없음·완만 (주식 수 변화 미확인 · 순이익 흑자(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영):…)
- **촉매:** 2027-06-30 · NIH ADAPT·VA MVP 검사 계약 이행(상위 USAspending 건) (FACT)
- **증명:** PASS · 상업 award

**Vertiv** (`vrt`)
- **유일성:** ✗ net leap·L1/DC 인프라(비밀 claim 없음)
- **버틸힘:** OCF+ · fin=5 · ATM 없음·완만 (주식 수 1년 +0.8%(SEC 2025-07-28→2026-07-27) · 순이익 흑자(SEC 2026-0…)
- **촉매:** 2027-09-22 · 설비 유지보수(상용 서비스) · 규모 작음 (INFERENCE)
- **증명:** PASS · 상업 ind

## Detail (watch list + movers)
| Name | 유일성 | 버틸힘 (runway · dilution) | 촉매 | 증명 | Live | Prop |
|------|--------|---------------------------|------|------|------|------|
| Applied Digital (wait) | ✗ net leap·L1/DC 인프라(비밀 claim 없음) | OCF+ · fin=3 · ATM 없음·완만 (주식 수 1년 +11%(SEC 2025-07-29→2026-07-28) · 순손실 $250M(SEC 2026…) | 2027-06-30 · HPC/AI 호스팅 추가 가동·Core42 등 장기 임대 (INFERENCE) | PASS · 상업 por | Y | fail |
| Archer Aviation (wait) | secretMeta 부분확인 | 1.4y · fin=3 · ATM 없음·완만 (주식 수 1년 +19%(SEC 2025-08-05→2026-08-05) · Boeing 사업부 인수 19.7…) | 2027-06-30 · Midnight eVTOL FAA·Boeing 인증/양산 경로(회사 IR) (INFERENCE) | WEAK · proto | n | fail |
| IonQ (wait) | leapGate | 4.16y · fin=2 · ATM/조달 감시 (주식 수 1년 +28%(SEC 2025-07-30→2026-07-29) · M&A 대가 주식(클로징 2025…) | 2027-06-30 · DARPA QBI·Superion/NVIDIA AQRC 기술 납품 창(회사 IR 2027) (INFERENCE) | WEAK · proto | n | PASS |
| Centrus Energy (wait) | ✗ commodity capacity/bottleneck | 55.94y · fin=4 · ATM 없음·완만 (주식 수 변화 미확인 · 순이익 흑자(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영):…) | 2027-06-30 · Piketon HALEU cascade AC100·DOE 확정가 1톤 인도 경로 (INFERENCE) | PASS · 상업 award | n | fail |
| Nebius (more) | ✗ net leap·L1/DC 인프라(비밀 claim 없음) | OCF+ · fin=4 · ATM 없음·완만 (주식 수 변화 미확인 · 순이익 흑자(SEC 2025-12-31) · 자동(SEC) · 참고(점수 미반영):…) | 2027-06-30 · Palantir 소버린 AI 스택 고객 배포·신규 DC 가동 (INFERENCE) | PASS · 상업 ind | Y | fail |
| oklo | — | — | — | — | — | **데이터 없음** |
| Ondas (wait) | secretMeta 부분확인 | 5.04y · fin=2 · ATM/조달 감시 (주식 수 1년 +160%(SEC 2025-08-07→2026-08-11) · DZYNE·GATE·Bron·A…) | 2027-03-31 · 육군 LUS·ULTRA 등 대형 발주 이행 마일스톤 (INFERENCE) | WEAK · 상업 award | n | PASS |
| qbts | — | — | — | — | — | **데이터 없음** |
| Red Cat (wait) | secretMeta 부분확인 | 0.5y · fin=1 · ATM 없음·완만 (주식 수 1년 +53%(SEC 2025-08-12→2026-08-04) · 순손실 $35M(SEC 2026-…) | 2027-06-30 · 육군 SRR DEPLOY 소량생산·후속 발주 (INFERENCE) | ✗ 미달 | n | fail |
| rgti | — | — | — | — | — | **데이터 없음** |
| Rocket Lab (wait) | leapGate | 8.56y · fin=2 · ATM/조달 감시 (주식 수 1년 +25%(SEC 2025-08-04→2026-08-05) · 순손실 $49M(SEC 2026-…) | 2027-12-31 · SDA Tranche 2 Beta 18기 위성 납품 창 (FACT) | PASS · 상업 award | n | PASS |
| Tempus AI (wait) | ✗ 유일성 신호 없음 | 3.71y · fin=4 · ATM 없음·완만 (주식 수 변화 미확인 · 순이익 흑자(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영):…) | 2027-06-30 · NIH ADAPT·VA MVP 검사 계약 이행(상위 USAspending 건) (FACT) | PASS · 상업 award | Y | fail |
| Voyager Technologies (wait) | secretMeta 확인 | 2.22y · fin=3 · ATM 없음·완만 (주식 수 변화 미확인 · 순손실 $46M(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영…) | 2027-06-30 · Golden Dome·우주요격체 수주 이행·양산 자격(2분기 수주잔고 $3.36억) (INFERENCE) | PASS · 상업 award | Y | PASS |
| Vertiv (wait) | ✗ net leap·L1/DC 인프라(비밀 claim 없음) | OCF+ · fin=5 · ATM 없음·완만 (주식 수 1년 +0.8%(SEC 2025-07-28→2026-07-27) · 순이익 흑자(SEC 2026-0…) | 2027-09-22 · 설비 유지보수(상용 서비스) · 규모 작음 (INFERENCE) | PASS · 상업 ind | Y | fail |
| X-Energy (wait) | ✗ commodity capacity/bottleneck | 4.97y · fin=3 · ATM 없음·완만 (주식 수 변화 미확인 · 순손실 $59M(SEC 2026-06-30) · 자동(SEC) · 참고(점수 미반영…) | 2027-03-31 · DOE ARDP 비용분담 실증 연장 만료·다음 단계 (FACT) | PASS · 상업 ind | Y | fail |
