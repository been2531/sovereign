# milestones.json 스키마 (schema_version 1)

"경영진이 한 말(promise) vs 실제 결과(actual)" 타임라인 데이터. 실제 출처만 사용, 못 찾으면 `미확인`.
`data.js`(CO)의 회사 id와 동일한 `id`로 조인합니다. `data.js`/`app.js`는 이 파일이 수정하지 않습니다.

## 최상위
| 필드 | 설명 |
|---|---|
| `meta` | 아래 참조 |
| `companies[]` | 회사 48개(전부 포함; 리서치 안 한 회사는 `items: []`) |

## meta
- `schema_version` (1), `generated`, `as_of`(데이터 기준일 2026-09-29), `note`, `sources_used[]`
- `status_values`: `달성 · 부분달성 · 지연 · 미달 · 진행중 · 미확인`
- `status_class`: 상태 → CSS 클래스 매핑. `달성→ok, 부분달성→late, 지연→late, 미달→bad, 진행중→prog, 미확인→unv` (app.js `RES`의 클래스명과 동일; `beat`는 사용 안 함, “초과 달성”은 `달성`+note)
- `auto_last_refreshed`, `auto_last_refreshed_date`: refresh 스크립트가 마지막으로 돈 시각(KST). 처음엔 null.

## companies[]
| 필드 | 설명 |
|---|---|
| `id` | data.js CO id와 동일 (예: `tesla`, `skh`, `hd`) — 그대로 조인 |
| `name`, `ticker`, `cat`, `score` | data.js에서 읽어온 표시용 값(읽기 전용 복사) |
| `in_data_js` | false = data.js에 없고 리포트 §11 다크호스 표에만 있는 회사(`mrcy`, `cohr`) |
| `coverage` | `researched` \| `not_researched`. **not_researched = 이번 라운드에 리서치 안 함**(≠ 미확인) |
| `coverage_note` | not_researched일 때만: 사유 |
| `last_checked` | 사람이/에이전트가 items를 마지막으로 확인한 날짜 (YYYY-MM-DD), 없으면 null |
| `items[]` | 약속 vs 실적 항목 (날짜 오름차순) |
| `auto_sources` | `{cik, usaspending[]}` — refresh 스크립트 입력. 한국 회사·비상장은 cik 없음 |
| `auto` | refresh 스크립트가 채우는 기계 수집 영역 (아래). 처음엔 `{}` |
| `needs_reresearch` | 스크립트가 “가장 최근 실적발표 8-K 날짜 > 항목 as_of 최댓값”이면 true → 서술 재작성 필요 신호 |

## items[]
| 필드 | 설명 |
|---|---|
| `id` | 전역 유일 (예: `pltr-2`) |
| `date` | **약속(또는 사실 기록)** 날짜 ISO. 불명확하면 근사값 + `date_label` |
| `date_label` | (선택) “2026-02 (일자 미확인)” 처럼 화면에 그대로 보일 라벨 |
| `source_type` | earnings call / press release (8-K Ex.99.1) / 10-Q / SEC filing / gov contract / 2차 매체 등 자유 텍스트 |
| `kind` | `promise` = 경영진 발언·가이던스, `fact` = 약속 없이 자금조달·계약·공시 사실만 기록(보통 `미확인`) |
| `promise` | 경영진이 말한 내용(인용에 가까운 요약, 한국어) |
| `actual` | 실제 결과(숫자 포함). 내가 계산한 값은 “계산/추정”으로 표기 |
| `status` | meta.status_values 중 하나 |
| `status_class` | 위 매핑값 (편의용) |
| `as_of` | **actual 데이터**의 기준일 (>= date) |
| `url` | 약속의 출처 |
| `actual_url` | 실적 출처 (없으면 null) |
| `note` | (선택) 판정 근거·주의·2차 출처 표시 |

## auto (refresh_milestones.py가 씀; items는 절대 건드리지 않음)
- `sec_entity`: SEC 등록명
- `sec_recent[]`: 최근 공시 `{date, form, items, accession, url}` (8-K·10-Q·10-K·S-1·424B4·20-F·6-K)
- `latest_earnings_8k`: 가장 최근 실적발표 8-K `{date, url, exhibit_url}`
- `new_since_last_refresh`: 지난 refresh 이후 새로 올라온 공시 목록
- `usaspending_top_awards[]`: 최근 24개월 미 정부 계약 상위 `{award_id, recipient, amount_usd, start_date, agency, description, url}` (수령인명 접두 일치만 채택)
- `fetched_at`, `errors[]`

## 상태 판정 원칙
- `달성`: 약속한 수치/일정이 충족(범위 안 or 초과). 가이던스가 넓어 쉽게 맞춘 경우 note에 표기.
- `부분달성`: 일부만 충족, 또는 충족했으나 핵심 단서가 붙음. `지연`: 일정이 밀렸지만 아직 유효. `미달`: 명시 목표에 못 미침.
- `진행중`: 기한이 아직 안 지났거나 결과가 진행 중. `미확인`: 1차 출처로 결과를 확인하지 못함(추측 금지).
