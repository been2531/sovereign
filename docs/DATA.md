# 데이터·점수 — 단일 경로

화면과 테스트가 보는 **규칙의 원본**은 `src/app.js`입니다. 브라우저는 빌드된 `index.html` 안에서 같은 로직을 실행합니다.

## 무엇이 어디에 있나

| 구분 | 경로 | 갱신 |
|---|---|---|
| 철학 8축 · 근거 문장 | `src/data.js`, `src/lens_data.js`, `src/proof_manual.js`, research-repository | 수동·PR |
| 앞으로의 근거(매출 전망·수주 잔고) | `src/proof_manual.js`의 `PROOF_FORWARD` · 출처 SEC 8-K/10-Q/10-K·회사 IR만 | 수동·PR (실적 발표마다) |
| 증명 보강 | `src/sec_auto.js`, `src/clinical_auto.js`, `src/kr_proof.js` | API fetch(서버 시작 시) |
| 약속 대비 실적 | `src/milestones.json` | `scripts/refresh_milestones.py` |
| 시세 스냅샷 | `src/prices.js` | `scripts/refresh_prices_snapshot.py`(Yahoo chart + 애널리스트 평균 `tgt`) |
| **계산 결과 스냅샷** | `src/scores_snapshot.json` | `node scripts/recompute_scores_snapshot.js` |

`scores_snapshot.json`은 **감사·갱신 커밋용**입니다. 브라우저가 이 파일을 읽어 점수를 덮어쓰지 않습니다. 탭에서 보이는 숫자는 항상 `app.js`가 그 순간 다시 계산한 값입니다.

## 데이터 갱신 (서버 시작 시 자동)

cron·workflow·화면 버튼 없음. **`npm start` / `npm run dev` / `python3 serve.py` / `start.command`** 로 `serve.py`를 켜면, **백그라운드**에서 `scripts/startup_refresh.sh`가 돌아갑니다. HTTP는 즉시 시작합니다.

1. SEC · 마일스톤 · 임상 · 한국 증명 · 시세 fetch (소스별)  
2. `recompute_scores_snapshot.js`  
3. `npm run build`  

각 API 소스는 `scripts/cache/refresh_state.json` 타임스탬프로 **기본 3시간**(`REFRESH_MIN_INTERVAL_SEC`, 초) 안에 갱신됐으면 건너뜁니다. 재시작이 API를 연속으로 두드리지 않게 하려는 것입니다.

- fetch·재계산·빌드 중 오류(네트워크, rate limit, `node`/`python3` 없음 등) → `[refresh] WARN`만 · **마지막 저장본**으로 계속 서비스.  
- SEC live fetch: `SEC_UA` 환경 변수 또는 (선택) 루트 `.sec_ua.local` 첫 줄(`이름 you@email.com`). 없으면 SEC live는 건너뛰고 캐시가 있으면 `--cached`만.  
- 백그라운드 refresh가 끝나면 `index.html`이 갱신되므로 **브라우저 탭을 새로고침**하면 됩니다.  
- 시작 refresh 끄기: `SKIP_STARTUP_REFRESH=1 npm start`  
- 전체 파이프+`npm test`(로컬 점검): `npm run refresh:weekly`

**고정:** 철학 축 확인 상태·문장. **재계산:** 확신·증명 게이트·`bandOf`(랭킹) · `pfBookOf`(포트) · 선점 `leapScore`.

## 재무 축 일회성 비용 · 리더 0점 규칙 (2026-10-11)

- **일회성 비용:** `scripts/sec_val.py`가 회사마다 가장 최근 분기의 구조조정·퇴직(`RestructuringCharges` 등)·손상(`GoodwillImpairmentLoss`·`AssetImpairmentCharges` 등)·소송(`LitigationSettlementExpense`·`LossContingencyLossInPeriod`)·인수 일회성(`BusinessCombinationAcquisitionRelatedCosts` 등)을 `SEC_VAL.by[티커].ot = {end, sum, items:[[범주, 금액, 태그, 접수번호]]}`로 남긴다. `finAxis`는 순손실 분기(`SEC_AUTO.num.ni.end`)와 `ot.end`가 같을 때만 더해 본다. 주식 보상은 넣지 않는다. XBRL 태그가 없으면 `FIN_ONE_TIME`(app.js)에 `{end, items:[[범주, 금액, 근거, 출처 URL]]}`로 적는다.
  - 2026-10-11 기준: Cloudflare Q2 구조조정 $150.7M(10-Q 0001477333-26-000054) → 순손실 $170.0M에서 빼도 −$19.3M라 재무 3 유지. 다른 손실 회사도 일회성을 빼고 흑자로 바뀐 곳 없음.
- **리더 0점:** `LEAD_FLIP_CO`(확인 가능)·`LEAD_FLIP_ALSO`(같은 창업자 회사) 밖은 `E.lead.zero=true` · 점수 0 · 범위에는 포함.

## 탭별 구간 이름 (혼동 금지)

| 탭 | 묶음 이름 | 함수 |
|---|---|---|
| 랭킹 | 코어 · **궤도** · **관찰** | `bandOf` |
| 포트폴리오 | 코어 · **성장** · **옵션** | `pfBookOf` |
| 선점 | 층·연결 트랙 (랭킹/포트와 직교) | `leapGate`, `leapLayerGate` |

**포트 book (2026-10-10):** 성장·옵션 슬롯에 **주당 USD 시세 상한 없음** (`pfTierPriceOk`는 시세만 알면 통과). $2,000 예산·**정수 주**·구간 내 재분배·잔돈은 `pfWholeSharesTier` 그대로.

검증: `npm test` (`scripts/test_score_meta.js`).

## 옵션 picks 순위 (`pfOptionPickScore`)

게이트(`pfOptionAdmit`)와 **분리**. 현재 매출·성장보다 **성장 잠재·판 뒤집기·기술 증명·AI 접목**을 본다(초기 Palantir ontology / NVIDIA CUDA식).

| 구성 | 상한 | 근거 |
|---|---|---|
| `uniq` | 14 | SECRET claim · HIDDEN_PREP · leapGate |
| `board` | 12 | `OPTION_BOARD_FLIP` (확인/부분확인) · early PARA 보조 |
| `tech` | 12 | `techProofOf` / `govInfo` 계약 단계 |
| `ai` | 12 | `OPTION_AI_LEVERAGE.score` × `PF_OPT_PICK.aiMul`(4) |
| `finalTie` | ~8 | `finalScore`×0.08 |
| `commTie`+growth | 6 | 상업 proof · 성장 축 (tie-break) |
| penalty | −16/−8 | 병목 award · DC net leap |

패널: **판 뒤집기 포인트** 한 줄(`OPTION_BOARD_FLIP`, 없으면 미확인). 테스트: `scripts/test_pf_option_pick.js`.

## 역사 설계 초안

2026-10-03 선점·레이어 **미구현 초안**은 [`docs/archive/`](archive/)에만 보관합니다. LIVE 동작은 위 `app.js`와 [RULES.md](../RULES.md)를 따릅니다.
