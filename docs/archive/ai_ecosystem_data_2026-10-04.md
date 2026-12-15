# AI 생태계 지도 · 데이터 스키마 (2026-10-04)

`src/lens_data.js` 맨 아래 `ECO-BEGIN ~ ECO-END` 블록에 표시 전용 표 5개를 둔다. 점수·구간·순위 계산에는 쓰지 않는다. UI(AI 생태계 탭, 선점 탭)는 이 표를 읽기만 한다.

| 표 | 모양 | 뜻 |
|---|---|---|
| `ECO_LAYERS` | `[{k,no,n,pl[],d}]` 10개 | 층 키(`k`), 제안서 번호(`no`), 표시 이름(`n`), 대응하는 선점 탭 층 코드(`pl`), 한 줄 설명(`d`). 배열 순서가 지도의 위→아래 순서(전력·냉각, 장비·설계, 파운드리·제조, 칩, 메모리·저장, 네트워크·광, 데이터센터·네오클라우드, 모델, 응용, 로보틱스·방산 AI) |
| `ECO_TAG` | `{id:{l,pl,x?,role?}}` | 모든 회사 노드에 하나씩. `l`=층 키(`null`이면 지도 제외), `pl`=선점 탭 하위 층 코드(L1~L5e), `x`=보조 층(선택), `role:'customer'`=고객형 노드(NASA·T-Mobile·United, `l:null`). 허브·인물·펀드는 `CO`에 없으므로 태그 없음 |
| `ECO_ADDED` | `[id]` 12개 | 이번에 새로 넣은 관찰 노드. 평가 대기 안에서 기본으로 접을 대상 |
| `ECO_SIGNAL` | `{층키:{text,value,asof,src,srcs?,st}|null}` | 층별 최근 신호 한 줄. 무료 1차 출처를 정리하지 못한 층은 `null`(파운드리·제조). `mem.hbm_share`는 `null`, `hbm_share_st:'미확인'`(HBM 점유율은 비움) |
| `ECO_ALERT` | `{id:[{type,text,source_url,date,st}]}` | 지금 살펴볼 곳. `type`은 `sold_out`(완판)·`supply_short`(공급 부족)·`price_up`(가격 인상) 중 하나이고 반드시 공시·발표 문구에서 나온다. `text`=쉬운 한국어 한 줄, `date`=공시·발표일, `st`=확인·부분확인·미확인 |

## 경보 규칙
- 공시·발표 문구에 공급 부족, 완판, 가격 인상이 직접 나올 때만 만든다. 가격이 많이 올랐다는 사실만으로 만들지 않고, 낙폭과 매출 증가를 엮은 유형도 만들지 않았다.
- 선점 탭에서는 경보 회사를 맨 위 별도 띠(“지금 살펴볼 곳”: 로고·이름·한 줄·출처 링크·확인 상태의 작은 카드)에 보여 주고, 순위나 구간을 올리는 데 쓰지 않는다.
- 현재 7곳: Micron(공급 부족·완판), Sandisk(가격 인상 2건), Seagate(가격 인상), Lumentum(공급 부족), Vertiv(공급 부족), 삼성전자(공급 부족), SK하이닉스(공급 부족).

## 새 관찰 노드 12곳
Sandisk, Western Digital, Seagate, ASML, Applied Materials, Lam Research, Vertiv, GE Vernova, Broadcom, Lockheed Martin, RTX, General Dynamics. 모두 `st:'none'`(점수 미산정)이라 평가 대기에 들어간다. 근거는 10-K·10-Q·20-F·USAspending·XBRL 수치이고, 출처 URL은 `docs/evidence_sources.md` 맨 아래 절에 한 줄씩 있다.

- 핵심 노드와의 문서화된 연결은 Vertiv 10-K의 NVIDIA 협력 문장 1개뿐이라 `EDGES`에 1건(`vrt`–`nvidia`)만 추가했다. 나머지는 연결 근거를 찾지 못해 비워 뒀다. NVIDIA 10-K는 Broadcom을 경쟁사로 적을 뿐 공급·통합 연결이 아니다.
- 정부 축은 엄격 규칙을 따랐다. 개발·프로그램 계약(WDC 공군 MRAM, GE Vernova DARPA, LMT F-35, RTX AMRAAM, GD MPF)은 확정, 유지보수·상용 서비스(Vertiv, ASML US)는 부분확인, 연구 지원금(AMAT)과 검색 결과 없음은 none.
- 비밀 스크린은 보류(`screen:'hold'`)로 철학 분모에서 제외했다.

## 알려진 부작용
순위 대상 안의 백분위로 계산하는 네트워크 접근권 때문에, 노드를 12개 더하면 기존 노드의 조정 점수가 최대 1.2점 움직인다(구간은 변하지 않음, 확인 칸이 바뀐 노드: 삼성전자 2→3, Nebius 2→3, Armada 1→2, Method 1→2, Polymarket 1→2). 앱 코드 변경 없이는 피할 수 없다.
