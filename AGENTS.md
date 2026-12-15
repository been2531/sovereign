# AGENTS.md — 읽을 곳만 짧게

규칙은 `RULES.md`(PR 전에 통과). 합치기는 사용자가 "합쳐"라고 할 때만. 한국어 해요체.

## 할 일 → 읽을 파일
| 할 일 | 파일 |
|---|---|
| 점수·구간·포트(코어·성장·옵션)·게이트 | `src/app.js` (함수 이름으로 `rg`: `pfBookIntentOf` `pfOptionAdmit` `pfOptionWhyNot` `buildPortfolio` `finAxis` `proofScore`) |
| 시총·EV/매출·버틸힘·품질 표시 | `scripts/sec_val.py` → `src/sec_val.js`(생성물), `src/app.js`의 `mcapInfo` `valuationOf` `secRunwayRec` `qaPxFlags` |
| 시세·목표가 | `serve.py`(Yahoo 프록시), `scripts/refresh_prices_snapshot.py` → `src/prices.js`(생성물) |
| SEC 증명(성장·희석) | `scripts/fetch_sec_snapshot.py` → `src/sec_auto.js`(생성물) |
| 옵션 촉매·AI 접목·판 뒤집기 | `src/option_gate_data.js` |
| 앞으로의 근거(매출 전망·수주 잔고 → 증명 한 칸) | `src/proof_manual.js`의 `PROOF_FORWARD`, `src/app.js`의 `forwardProofOf` |
| 회사·연결 데이터 | `src/data.js`, `src/lens_data.js`, `src/people_data.js` |
| 화면 | `src/body.html`, `src/style.css`, 빌드 `src/build.py` → `index.html` |
| 서버 켤 때 자동 갱신 | `scripts/startup_refresh.sh` (버튼·일정 없음, 실패 시 마지막 저장본) |
| 테스트·검사 | `npm test` (`scripts/test_*.js|py`), `npm run check` (`scripts/check.js`) |

## 읽지 말 것 (생성물·보관용·큰 파일)
- `index.html` — 빌드 묶음. `src/`를 고치고 `npm run build`.
- `src/sec_val.js` `src/sec_auto.js` `src/prices.js` `src/x_posts_auto.js` `src/clinical_auto.js` `src/kr_proof.js` — 생성물(한 줄 JSON). 값은 만든 스크립트에서 본다.
- `scripts/cache/` — 원본 캐시(gitignore).
- `research-repository/asof/` — as-of 기록(jsonl, 값이 바뀐 것만 쌓임). 필요할 때 `rg`로 한 종목만.
- `research/`, `docs/`, `CHANGELOG.md` — 지난 보고서·근거 보관. 질문에 직접 걸릴 때만.
- `assets/`, `node_modules/`, `scripts/hidden_layer/out/`, `scripts/.tmp-*`.

## 비밀
`.sec_ua.local`(SEC 연락처 User-Agent 한 줄)은 gitignore. 키·토큰을 커밋하지 않는다. 매매 연동 없음.
