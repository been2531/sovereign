# 숨은 층 6신호와 가격 대비 기대 표 만들기

표시 전용 자료다. 점수, 구간, 순위에 쓰지 않는다. 투자 권유가 아니다.

## 다시 만드는 순서

1. `python3 scripts/hidden_layer/facts.py`
   - 각 회사의 최근 연차보고서와 약 4년 전 연차보고서를 SEC에서 받아 고른 낱말을 센다.
   - 연구개발, 설비투자, 영업권 비율을 SEC 재무 자료(XBRL)에서 읽는다.
   - 결과: `scripts/hidden_layer/out/hidden_facts.json`
2. `python3 scripts/hidden_layer/expect.py 2026-10-02`
   - 기준일 종가와 최근 10-K로 지금 가격에 담긴 앞으로 10년 성장률을 거꾸로 푼다.
   - 결과: `scripts/hidden_layer/out/expect.json`
3. `python3 scripts/hidden_layer/build.py`
   - 위 두 결과와 `coding.py`(사람이 읽고 정한 부분)를 합쳐 `src/lens_data.js` 안의 `HLX-BEGIN … HLX-END` 블록과 `docs/evidence_sources.md`의 `HLX-SOURCES` 구간을 다시 쓴다.
4. `python3 src/build.py` 로 `index.html`을 만든다.

필요한 것: python3(표준 라이브러리만), curl, 인터넷. SEC는 User-Agent에 연락처를 적어야 막지 않는다(`sec.py` 맨 위). 내려받은 본문은 `/tmp/hl_cache`(환경변수 `HL_CACHE`)에 둔다.

## 파일

- `sec.py` SEC 제출 목록, 본문, 재무 자료, Yahoo 차트 가격, 역산 계산.
- `companies.py` 대시보드 id, 티커, CIK, 사람이 고른 새 층 낱말(`TERMS`).
- `facts.py` 숨은 층 숫자 부분.
- `expect.py` 가격 대비 기대 계산. 위쪽 설명에 계산 규칙이 있다.
- `coding.py` 사람이 읽고 정한 문장과 상태, 6번째 신호(`ORIGIN`), Palantir 2003~2010 재시험(`RETEST`).
- `build.py` 합치기와 출처 문서 쓰기.

## 규칙

- 상태는 확인, 부분확인, 미확인 셋뿐이다. 근거를 못 대면 미확인.
- 5신호 중 글, 공시 구조, 잠금은 `coding.py`의 `READ`에 있는 10곳만 사람이 읽었다. 나머지는 미확인(이번에 읽지 않음)이다.
- 선투자와 인접 인수는 숫자 규칙으로 모든 회사에 계산했다. 규칙은 `build.py`의 `s3_mech`, `s4_mech`.
- 가격은 비공식 공개 시세라 단서 수준이다. 기준선과 위치 문턱(0.5, 1.5)은 미리 정한 값이고 검증되지 않았다.
