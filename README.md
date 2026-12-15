# Thiel Network Dashboard

피터 틸 네트워크 리서치 대시보드. **리포트 `sc` 기준일 2026-09-29** · **화면 날짜 2026-10-02**. 리서치 우선순위 · **투자 권유·증권사 연동 없음** · 근거 없으면 **미확인**.

## 이 대시보드가 하는 일

1. **네트워크** — 머스크·틸·카프·황·4운용사 연결 지도  
2. **랭킹** — 같은 범위 기업을 **증거 성숙도**(코어 · 궤도 · 관찰)로 정렬  
3. **선점** — 가치사슬·선행 공시로 덜 반영된 자리 탐색(랭킹 점수와 별개)  
4. **포트폴리오** — 미국 상장만 **투자 의도** 3묶음(코어 · 성장 · 옵션) 제안 · 실거래는 다른 곳  
5. **13F** — 운용사 지분 스냅샷  

오프라인: `index.html` + `assets/` (D3·폰트·로고).

## 실행

```bash
npm start           # http://localhost:5173 · 시작 시 API fetch(자동) · Yahoo 시세 프록시
npm run dev         # start 와 동일
python3 serve.py    # 동일
npm run build       # src → index.html
npm test            # 점수·구간 회귀
```

`serve.py`가 켜지면 **백그라운드**로 API fetch → 재계산 → `index.html` 빌드(`scripts/startup_refresh.sh`)를 돌립니다. 서버는 바로 뜨고, 끝나면 **페이지 새로고침**하면 반영됩니다. 버튼·cron 없음. 소스별 기본 3시간 캐시(`REFRESH_MIN_INTERVAL_SEC`). 실패 시 경고만 · 마지막 저장본 유지. SEC는 `SEC_UA` 환경 변수 또는 (선택) gitignore된 `.sec_ua.local` 한 줄.

`index.html`만 열면 시세 스냅샷으로 동작(목표가 `—`). 실시간 틱 아님.

## 화면 (탭 1–5)

**네트워크 · 랭킹 · 선점 · 포트폴리오 · 13F**

| 탭 | 한 줄 |
|---|---|
| 네트워크 | 8권역 거품 → 확대 시 기업·연결·▶ 연도 타임라인 · 상세 패널 |
| 랭킹 | `bandOf`: **코어 · 궤도 · 관찰** · 철학×증명 확신 · 네트워크 접근권은 옆 열 |
| 선점 | 연결 트랙 + 층(선행 공시) 트랙 · `#eco` 동일 |
| 포트폴리오 | `pfBookOf`: **코어 · 성장 · 옵션** · 도넛·카드·고정(기본 Palantir) · 한 종목 28% 상한 · 옵션 한 종목 12% 상한 |
| 13F | Thiel Macro · FF · a16z · 8VC · Baillie |

회사 패널 **약속 대비 실적** = `src/milestones.json`. 단축키 `[` `]` `/` `Esc`.

철학·가중·UI 규칙: [RULES.md](RULES.md). 점수 경로·데이터 갱신: [docs/DATA.md](docs/DATA.md).

## 데이터 갱신

**자동:** `npm start` / `serve.py` 기동 시만 (cron·GitHub Actions·UI 버튼 없음). 상세는 [docs/DATA.md](docs/DATA.md).

**전체 수동(테스트 포함):** `export SEC_UA="이름 you@email.com" && npm run refresh:weekly`

**소스만:** `scripts/fetch_sec_snapshot.py`, `refresh_milestones.py`, `fetch_clinical_snapshot.py` 등.

## 개발

| 경로 | 역할 |
|---|---|
| `src/app.js` | 점수·탭·랭킹/포트/선점 **단일 규칙** |
| `src/scores_snapshot.json` | 갱신 시 재계산 **감사 스냅샷**(브라우저 미사용) |
| `src/data.js` `lens_data.js` `prices.js` | 그래프·렌즈·시세 |
| `research-repository/` | 회사별 타임라인·근거(데이터 유지) |
| `scripts/` | fetch · QA · `startup_refresh.sh` · `weekly_refresh.sh` |

PR 전: `npm run check` ([RULES.md](RULES.md) AUTO). 팔레트·대비: `scripts/palette_qa.py`, `contrast_qa.py both`.

## 기타

- 2026-10-03 철학 결정: [docs/decisions_2026-10-03.md](docs/decisions_2026-10-03.md)  
- 변경 이력: [CHANGELOG.md](CHANGELOG.md)  
- 역사 설계 초안: [docs/archive/](docs/archive/)  
- 원격: [been2531/thiel-network-dashboard](https://github.com/been2531/thiel-network-dashboard)
