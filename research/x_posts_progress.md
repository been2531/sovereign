# X Posts Fetch Progress / X 포스트 수집 진행

**Date:** 2026-10-02

## Summary / 요약

- **Accounts fetched this run (이번 수집):** 62
  - With posts / 포스트 있음: **60**
  - Empty (result_count=0) / 비어 있음: **2** → `erebor, fellowship`
  - API errors / API 오류: **0** → `none`
- **Total in `posts` (전체):** 75 accounts (72 with items, 3 empty, 0 errors)
- **Pending / 남은 todo:** 0
- **Credits remaining / 잔여 크레딧:** **$10.09**

## Empty accounts / 포스트 없음

| node | username | note |
|------|----------|------|
| marc | @pmarca | recent non-retweet posts empty |
| fellowship | @thielfellowship | result_count=0 |
| erebor | @ereborbank | result_count=0 |

## Unmatched nodes (confidence=none) / 미매칭 노드

22 nodes still have `confidence: none` (no X account matched):

- `karp` — (no name) — 공식 개인 계정 미확인(패러디·동명이인만)
- `thielmacro` — (no name) — 공식 계정 미확인
- `paypalmafia` — (no name) — 개념 노드 — 공식 계정 없음
- `mithril` — (no name) — 공식 계정 미확인
- `politics` — (no name) — 개념 노드
- `pcast` — (no name) — 기관 노드 — 공식 X 계정 미확인
- `hd` — (no name) — @HDHyundai/@HdHyundai 관련 없음. 공식 미확인
- `naver` — (no name) — @NAVER_official 무관(일본어). 공식 미확인
- `lges` — (no name) — 공식 핸들 미확인
- `hadrian` — (no name) — @Hadrian은 무관. 회사 공식 미확인
- `lgcns` — (no name) — 공식 미확인
- `kt` — (no name) — 공식 미확인
- `twg` — (no name) — 공식 미확인
- `hims` — (no name) — @hims 패러디. HimsAndHers 핸들 없음 — 미확인
- `hii` — (no name) — 공식 미확인
- `apld` — (no name) — 후보 계정 무관
- `inkt` — (no name) — 후보 계정 무관
- `tsmc` — (no name) — 공식 X 계정 미확인(검색 결과 무관)
- `foxconn` — (no name) — @Foxconn suspended
- `rotem` — (no name) — 계정 스텁/비활성
- `lite` — (no name) — 계정 스텁
- `genb` — (no name) — 공식 미확인

## Notes

- Fetched max 5 recent posts per account, excluding retweets.
- Slim fields stored: id, text, created_at, url, public_metrics (like/retweet/reply/impression).
- No pagination; budget kept credits above $8 floor.
