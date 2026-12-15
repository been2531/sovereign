# 소버린 병목 배지 — 5조건 수치 판정 통합 (2026-12-13)

매수 권유가 아니다. 라벨은 자금 자격 조건이며 최종 판단·집행은 사용자 몫이다.
병목은 층이 아니라 배지다. 배지는 score·verdict·우선순위/Top3 순위를 바꾸지 않는다.

## 구성

- `automation/sovereign/bottleneck_badge.py` — 5조건 판정 모듈.
  기존 `bottleneck.py`(추적 레인·시드·상태 기계)와 별개다.
- `automation/sovereign/data/bottleneck_facts.json` — ①②③ 사실 오버레이.
  출처(source+as_of) 없는 사실은 판정에 쓰지 않는다.
- `pipeline_runner.run()`이 판정 직후 `bottleneck_badge.attach()`로 각
  verdict에 `bottleneck_badge`를 붙이고, 등급 수를 `run_meta.bottleneck_badge`에,
  등급·종류를 `feed.json`에 남긴다.

## 규칙

- 확정(confirmed): ①대체 불가·②하류 의존 둘 다 pass + ③공급 비탄력·
  ④가격 결정력·⑤수요 폭발 중 2개 이상 pass.
- 후보(candidate): ③④⑤ 중 2개 이상 pass이나 ①② 미확인. 후보로만 표기.
- 추적(watch) / 없음(none). 데이터가 없으면 unknown이며 pass로 메우지 않는다.
- 기존 moat 라벨은 판정 입력이 아니다(비교용 기록만).

## 확정 결정 반영

- 보수 기준(id44): STDN은 Framatome JV를 독립 대체재로 세지 않아
  미국 TRISO 독립 공급자 3곳. ASML 리드타임 12–18개월은 엄격 기준이라
  ③ unknown 유지. 시장 범위는 제품/세그먼트 단위로 좁게 본다.
- ④ 병행 반영(id47): pipeline GM(최근 분기) 먼저, 없을 때만 facts GM.
  facts는 period(ttm/fy/quarter)+source+as_of+applied=true 필수,
  value는 분수(0~1). DART 파이프라인 GM이 완성되면 facts GM은 자동 후순위다.

## 재현 기준선

2026-12-12 판정 94종 + 이 오버레이로 재판정하면
확정 6(SPCX·MP·ISRG·NVDA·KRMN·196170) / 후보 23 / 추적 41 / 없음 24,
④ unknown 43이다. KRMN은 cut 자격이라 표시 대상이 아니다.
