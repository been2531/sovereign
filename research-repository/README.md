# research-repository

회사별·날짜별 근거(evidence)를 쌓는 저장소입니다. 대시보드 `src/` 점수 로직과 분리되어 있고, as-of 되감기의 기초 자료로 씁니다.

## 폴더

| 경로 | 역할 |
|------|------|
| `companies/{id}/meta.json` | 회사 메타 (`id`, `name`, `ticker`…) |
| `companies/{id}/timeline.jsonl` | 날짜순 이벤트 (한 줄 = JSON 1건) |
| `evidence/{id}/YYYY-MM-DD-slug.md` | 긴 메모만 (선택) |
| `network/people.json` · `edges.json` | 사람·관계 (시작/종료일 있으면 기록) |
| `indexes/` | `research_repo_index.js`가 재생성 |
| `schema/` | JSON Schema |
| `manifest.json` | 회사 목록·이벤트 수 요약 |

## id vs ticker

- **폴더명·`company_id` = 대시보드 id** (소문자). 예: `palantir`, `spacex`, `naut`.
- **ticker**는 `meta.json`에만 둡니다. 예: `PLTR`, `SPCX`, `NAUT`, `비상장`.
- 티커 `PLTR`로 폴더를 만들지 마세요. (`TK2ID.PLTR → palantir`)

## 이벤트 추가

1. `companies/{id}/timeline.jsonl` 맨 아래(또는 날짜 위치)에 JSON 한 줄 추가.
2. 필수 필드: `id`, `company_id`, `date`(`YYYY-MM-DD`), `slot`, `claim`(한 줄), `status`(`확인`|`부분확인`|`미확인`), `source_class`, `url`(http(s) 또는 `""`), `as_of_ok`(bool).
3. `slot`: `mono`|`sos`|`para`|`net`|`gov`|`fin`|`lead`|`secret`|`other`.
4. 긴 인용·표는 `evidence/{id}/YYYY-MM-DD-slug.md`에 두고, 이벤트 `notes`에 파일명만 적어도 됩니다.
5. `node scripts/research_repo_index.js`로 인덱스·검사.

사실을 지어내지 마세요. URL·날짜가 대시보드/공시에 있을 때만 넣습니다.

## as-of 규칙

- 질의일 `as_of`에 대해 **`date ≤ as_of` 이고 `as_of_ok === true`** 인 사건만 씁니다.
- `as_of_ok: false` = 사후 해석·누수·되감기에 쓰면 안 되는 행 (인덱스는 남김).
- 기초 스크립트: `node scripts/research_repo_asof.js palantir 2026-06-01`

## 스크립트

```bash
node scripts/research_repo_seed.js    # 대시보드 기존 데이터로 1회 시드(덮어씀)
node scripts/research_repo_index.js   # indexes + 가벼운 스키마 검사
node scripts/research_repo_asof.js <id> <YYYY-MM-DD> [--json]
```

앱 `src/`·`index.html`은 건드리지 않습니다.

## 자동 시드 범위

`research_repo_seed.js`는 milestones·LEAP_THEN·leap_events·NET_OPEN·report_rows(slot/src)·proof_manual·data.js src 중 **URL에 날짜가 적힌 것만** 옮깁니다. 연-월만 있는 주소(예: `/2025/03/`)는 넣지 않습니다.

## 대시보드 슬롯 연결(부분)

`indexes/slot-url-map.json` — evidence-reliability-2에서 손본 회사의 `report_rows.slot` ↔ 타임라인 경로. 전체 앱 이관은 아님.

**서버 시작 갱신:** `serve.py` → `startup_refresh.sh` 안에서 `research_repo_index.js` 등이 돌아갑니다. 축 상태를 타임라인에서 app.js로 자동 반영하는 규칙 맵은 아직 없습니다 — `research_repo_asof.js`로 as-of 조회 후, 향후 `slot`+`status`→`evOf` 규칙 스크립트를 여기에 추가할 예정입니다.

## reliability-5 (2026-10-07)

- **403** dated events · **88** companies (hyundai·kt·veri added).
- `scripts/append_reliability_5_events.js` — batch primary append (veri secret/ATM, xe lead, tem/nokia/hd slots, …).
- Secondary URL cleanup in timelines + `data.js` (Reuters/Yahoo/TechCrunch/the-biz/stocktitan where touched).
- **#65 (reliability-4) remains open/unmerged**; this branch is independent on `main`.

## reliability-4 (2026-10-07)

- General Matter FOUNDER·슬롯 1차 URL(회사 IR·DOE).
- hyundai · kt · veri 타임라인 시드; Method Palantir IR; Armada CRADA 블로그.
- `indexes/slot-url-map.json` 갱신.

## reliability-3 (2026-10-07)

- Saronic 시드(USAspending Corsair COCO · Series D PR).
- 선점 1/7 종목 슬롯 1차 URL · SLOT_PRIMARY 확대.
- 85사 · 335사건.
