# 수기 5축 이관 — 커버리지 (2026-12-10)

- 스냅샷: `automation/sovereign/manual_axes.json` (11종, 44개 축 항목)
- 생성기: `automation/sovereign/extract_manual_axes.py` (다시 뽑으려면
  `python3 -m automation.sovereign.extract_manual_axes`. 기본 범위는 현행
  80종 + ONDS다. 수기 판정 전체가 필요하면 `--all`을 쓴다.)
- 원본: `src/lens_data.js`의 PARA·SECRET·FOUNDER·AIACC·DIL·COMPOUND,
  `src/app.js`의 판정 규칙(`paraAxisSt`·`gateConfirm`·`secretMeta`·
  `leadAxisFromFounder`·`dilLeadPenalty`·`NET_OK`), `src/scores_snapshot.json`의
  N8 백분위(as_of 2026-12-10), `src/data.js`의 id→티커 매핑
- 투자 권유가 아니다. 리서치 기록이다. 중립 라벨만 쓴다.

## 1. 현행 80종 중 이관된 것 — 10종

| 티커 | network | secret | para | lead | ai |
|---|---|---|---|---|---|
| 035420 네이버 | 부분확인(N8 34) | 없음 | 확인 | 0점 | 부분확인 |
| AEHR | 미확인(N8 0, 그래프 밖) | 부분확인 | 확인 | 없음 | 없음 |
| APLD | 부분확인(N8 18) | 없음 | 확인 | 0점 | 확인 |
| AUR | 미확인(N8 0, 그래프 밖) | 부분확인 | 확인 | 없음 | 없음 |
| CRCL | 미확인(N8 0, 그래프 밖) | 부분확인 | 확인 | 없음 | 없음 |
| FLY | 미확인(N8 0, 그래프 밖) | 부분확인 | 확인 | 0점 | 부분확인 |
| IONQ | 부분확인(N8 34) | 미확인(screen hold) | 부분확인 | 0점 | 확인 |
| PDYN | 부분확인(N8 71) | 불리 | 확인 | 0점 | 확인 |
| RXRX | 부분확인(N8 53) | 미확인(screen hold) | 확인 | 0점 | 부분확인 |
| SITM | 부분확인(N8 34) | 미확인(screen hold) | 없음 | 없음 | 없음 |

- 나머지 70종은 수기 판정이 하나도 없다. `lens_data.js`는 옛 앱 풀(76사
  중심)을 다루고, 현행 80종은 그 풀과 10종만 겹친다.

## 2. 예상 변화 — 프록시 기준 (다음 파이프라인 실행에서 실측으로 교체)

기준선은 전수조사 보고서 부록의 프록시 재현값이다. `verdicts.json`에는
`philosophy` 필드 자체가 없어(0/80종) 실측이 아니라 프록시+수기 이관의
합산이다. 다음 자동 실행(월요일 07:30 KST)에서 파이프라인이 직접 계산한
값으로 이 표를 교체한다.

| 티커 | 확인 N/9 | 9축 점수 | 구간 |
|---|---|---|---|
| 035420 | 0 → 4 | — → 33.3 | 0~100 → 10.0~80.0 |
| AEHR | 0 → 2 | — → 62.5 | 0~100 → 12.5~92.5 |
| APLD | 1 → 5 | 50.0 → 42.9 | 2.5~97.5 → 15.0~80.0 |
| AUR | 0 → 2 | — → 62.5 | 0~100 → 12.5~92.5 |
| CRCL | 1 → 3 | 50.0 → 60.0 | 2.5~97.5 → 15.0~90.0 |
| FLY | 2 → 6 | 50.0 → 41.7 | 10.0~90.0 → 25.0~65.0 |
| IONQ | 1 → 5 | 0.0 → 20.0 | 0.0~80.0 → 10.0~60.0 |
| PDYN | 2 → 7 | 50.0 → 34.6 | 10.0~90.0 → 22.5~57.5 |
| RXRX | 0 → 4 | — → 33.3 | 0~100 → 10.0~80.0 |
| SITM | 3 → 4 | 50.0 → 50.0 | 17.5~82.5 → 20.0~80.0 |

- 점수가 내려가는 종목이 많다(APLD·FLY·PDYN 등). 회사가 나빠진 게 아니라,
  전에 없던 리더 0점(가중 15)이 분모에 들어오기 때문이다. 구간은 전 종목이
  좁아진다. 그게 이관의 효과다.
- 80종 전체로 보면 확인 축 1개 이하 판정은 64종에서 57종으로 줄고(프록시
  기준), 그래도 57종은 확인 축이 1개 이하다. 수기 이관만으로는 근거 얇음이
  해소되지 않는다.

## 3. 축별 없는 것 (80종 기준)

| 축 | 이관됨(확인·부분·불리) | 미확인으로 기록됨 | 아예 없음 |
|---|---|---|---|
| network | 6종(부분확인) | 4종(N8 0, 그래프 밖: AEHR·AUR·CRCL·FLY) | 70종(N8 스냅샷에 없음) |
| secret | 5종(부분 4·불리 1) | 3종(screen hold: IONQ·RXRX·SITM) | 72종 |
| para | 9종(확인 8·부분 1) | 0종 | 71종(SITM 포함) |
| lead | 6종(전부 0점) | 0종 | 74종 |
| ai | 6종(확인 3·부분 3) | 0종 | 74종 |

- network: N8은 `scores_snapshot.json`에만 있다. 스냅샷에 없는 70종은
  그래프 밖인지, 아직 미조사인지 스냅샷만으로 구분이 안 된다. N8을
  파이프라인이 직접 계산하게 하려면 그래프(`src/data.js`·`src/app.js`의
  N8 계산)를 파이프라인으로 옮겨야 한다. 이번 작업 범위 밖이다.
- secret: screen이 hold인 3종은 "분석 보류"라 분모에서 제외한다. claim을
  지어내서 채우지 않는다. screen이 in인데 claim이 미확인인 종목도
  not_computed로 남긴다.
- para: SITM은 PARA 판정 자체가 없다. 빠른 성장만으로 채우지 않는다.
- lead: 아래 §4를 볼 것.
- ai: AIACC 판정이 없는 74종은 수집 파이프라인이 없다. 소스 정의부터
  필요하다.

## 4. 리더 0점 — 검토가 필요한 결정

- FOUNDER 판정이 있는 6종(035420·APLD·FLY·IONQ·PDYN·RXRX)은 전부
  전용 상태 "0점"으로 이관했다(2026-12-10 수정: 이전에는 "불리"로 이관했음).
  확인된 약함이 아니라 **리더 0점**이다.
- 근거: RULES.md "리더 = 판뒤집기 창업자만" 규칙과 `src/app.js`
  `leadAxisFromFounder`는 판뒤집기 창업자(Musk·Huang·Karp·Luckey)가 이끄는
  회사만 리더 점수를 주고, 그 밖 모든 회사는 0점으로 한다. 6종 모두
  판뒤집기 창업자가 아니라 0점이다.
- "0점"은 값 0.0·분모 포함으로 "불리"와 수학이 같다(앱의 `score8`과
  같음: 0점 축이 분모에 들어가고 확인 N/9에 센다). 다만 라벨이
  "불리"(확인된 약함)가 아니라 "0점"(확인된 창업자, 판뒤집기급 아님)이다.
  화면·피드에는 "0점"으로 보인다. `AX_STATUS_VALUE`에 "0점": 0.0을
  넣어 `philosophy_of`가 그대로 받아들인다.
- `docs/philosophy.md` §2의 "FOUNDER 수기 판정" 문장만 보면 확인/부분으로
  보이지만, 앱의 실제 규칙이 우선한다. 이 PR에서 그 차이를 그대로 두지
  않고 여기에 적는다. 소유자가 "FOUNDER 판정대로 확인/부분을 쓰자"고
  정하면 `extract_manual_axes.py`의 `lead_status`만 바꾸면 된다.
- 참고로 스냅샷 11종 중 리더 확인은 0종이다. 추출기에 `--all`을 줘서 수기
  판정 전체를 뽑으면 리더 확인은 NVDA·PLTR·SPCX·TSLA 4종뿐이다.
- FOUNDER 원문 정정(2026-12-10, 1차 출처 대조): FLY는 Bill Weber CEO가
  아니라 Tom Markusic 공동창업(2014)·2022-06 CEO 사임·2025-08 이사회
  사임, 현 CEO Jason Kim(2024-10, 비창업자). PDYN Ben Wolff는 공동창업
  확인. RXRX Chris Gibson은 2026-01-01 의장 취임 뒤 2026-06 이사회 사임.
  IONQ Niccolo de Masi CEO는 2021~이 아니라 2025-02 취임, 공동창업자
  Monroe·Kim은 2023-10·2024-03 퇴임. APLD Wes Cummins는 공동창업 확인.
  NAVER 이해진 의장은 2025-03 복귀, 현 CEO 최수연(비창업자). ONDS Eric
  Brock 창업자·회장·CEO는 기존 기록대로 확인됨. 점수는 그대로 0점이다.

## 5. 매핑하지 않은 것 (22개 id)

- `anduril`·`anello`·`anthropic`·`armada`·`boring`·`crusoe`·`erebor`·
  `figure`·`generalmatter`·`hadrian`·`hd`·`method`·`neuralink`·`nominal`·
  `openai`·`openlight`·`polymarket`·`saronic`·`scale`·`substrate`·`twg`·
  `varda` — `src/data.js`에 티커 매핑이 없어(비상장·기관·미상장) 스냅샷에
  넣지 않았다. `manual_axes.json`의 `meta.skipped_unmapped_ids`에 있다.
- `hd`는 따로 주의한다. SECRET·PARA·AIACC의 `hd` 판정은 HD현대(Palantir
  그룹 파트너십·DART 생산중단 공시)를 다루는데, 현행 80종에는 267250
  HD현대중공업과 009540 HD한국조선해양이 둘 다 있다. 어느 회사인지
  사람이 확인하기 전에는 어느 쪽에도 붙이지 않았다.

## 6. 스냅샷 밖 종목 — 퍼널이 바뀌면 추출기를 다시 돌린다

- 스냅샷 범위는 현행 80종 + ONDS다. 퍼널이 바뀌어 새 종목이 들어오면
  추출기를 다시 돌려 스냅샷을 넓힌다(`--all`이면 매핑되는 수기 판정
  전체를 담는다). 파이프라인은 스냅샷에 있는 종목에만 수기 축을 붙인다.
- ONDS는 퍼널에서 빠졌지만 회귀 픽스처에 있어 일부러 담았다. para
  부분확인·secret 부분확인·lead 0점·ai 확인·network 부분확인
  (N8 34)이 있다. ONDS에 수기 축을 붙이면 확인 3축·점수 78.6·구간
  27.5~92.5에서 확인 8축·점수 56.2·구간 45.0~65.0이 된다(회귀 시험
  `test_manual_axes.py`에 고정).
- ANET은 수기 판정이 하나도 없어 스냅샷에 없다. 들어와도 5축은
  not_computed로 남는다.
