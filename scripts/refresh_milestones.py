#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
refresh_milestones.py — milestones.json 의 '기계가 가져올 수 있는 부분'만 새로고침합니다.

  자동 갱신(auto):   SEC EDGAR 최근 공시 목록(8-K·10-Q·10-K·S-1·424B4·20-F·6-K),
                    USAspending 미 정부 계약(최근 24개월, 금액 상위)
  갱신하지 않음:     items[] (경영진 약속 vs 실적 서술). 이 부분은 사람이(또는 리서치 에이전트가)
                    원문을 읽고 다시 써야 합니다. 이 스크립트는 '읽을 거리가 새로 생겼다'는 신호만 줍니다
                    (auto.new_since_last_refresh, 회사별 needs_reresearch 플래그).

사용법
  export SEC_UA="Your Name your@email.com"     # SEC 규정상 연락처가 든 User-Agent 필수
  python3 scripts/refresh_milestones.py                       # src/milestones.json 제자리 갱신(.bak 백업)
  python3 scripts/refresh_milestones.py --only palantir,nvidia
  python3 scripts/refresh_milestones.py --no-usaspending      # SEC만
  python3 scripts/refresh_milestones.py --out /tmp/m.json     # 다른 곳에 쓰기
  python3 scripts/refresh_milestones.py --dry-run             # 쓰지 않고 요약만

표준 라이브러리만 사용합니다(pip 설치 없음). 네트워크 실패는 회사 단위로 기록하고 계속 진행합니다.
"""
import argparse
import re, json, os, shutil, sys, time, urllib.request, urllib.error
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_JSON = os.path.join(HERE, '..', 'src', 'milestones.json')
SEC_FORMS = {'8-K', '10-Q', '10-K', 'S-1', '424B4', '20-F', '6-K', '10-K/A', '10-Q/A', 'S-1/A'}
KST = timezone(timedelta(hours=9))


def now_kst():
    return datetime.now(KST).strftime('%Y-%m-%d %H:%M KST')


def http(url, data=None, ua=None, timeout=40, retries=2):
    hdr = {'User-Agent': ua or 'thiel-dashboard-refresh (set SEC_UA)'}
    if data is not None:
        hdr['Content-Type'] = 'application/json'
        data = json.dumps(data).encode()
    last = None
    for i in range(retries + 1):
        try:
            req = urllib.request.Request(url, data=data, headers=hdr)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read().decode('utf8', 'ignore'))
        except (urllib.error.URLError, TimeoutError, ValueError) as e:
            last = e
            time.sleep(1.5 * (i + 1))
    raise RuntimeError(f'{url}: {last}')


def sec_filings(cik, ua, limit=15):
    j = http(f'https://data.sec.gov/submissions/CIK{int(cik):010d}.json', ua=ua)
    r = j['filings']['recent']
    out = []
    for i in range(len(r['form'])):
        if r['form'][i] not in SEC_FORMS:
            continue
        acc = r['accessionNumber'][i]
        out.append({
            'date': r['filingDate'][i], 'form': r['form'][i], 'items': r['items'][i],
            'accession': acc,
            'url': f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}/{r['primaryDocument'][i]}",
        })
        if len(out) >= limit:
            break
    return j.get('name'), out


def earnings_exhibit(cik, acc, ua):
    """가장 최근 실적 8-K(Item 2.02)의 보도자료 exhibit URL을 찾는다 (요청 1회).
    www.sec.gov index.json 이 막히면 None — filings 목록 갱신은 계속 진행."""
    try:
        j = http(
            f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}/index.json",
            ua=ua,
            timeout=12,
            retries=0,
        )
        names = [i['name'] for i in j['directory']['item']]
        for n in names:
            low = n.lower()
            if low.endswith(('.htm', '.html')) and any(k in low for k in ('ex99', 'ex-99', 'exhibit99', 'earnings', 'pressrelease', 'q1', 'q2', 'q3', 'q4', 'pr.htm')):
                return f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}/{n}"
    except Exception:
        pass
    return None


def usaspending(recipients, months=24, top=5):
    end = datetime.now(KST).date()
    start = end - timedelta(days=30 * months)
    merged, seen = [], set()
    for name in recipients:
        body = {
            'filters': {'recipient_search_text': [name], 'award_type_codes': ['A', 'B', 'C', 'D'],
                        'time_period': [{'start_date': start.isoformat(), 'end_date': end.isoformat()}]},
            'fields': ['Award ID', 'Recipient Name', 'Award Amount', 'Start Date', 'Awarding Agency', 'Description'],
            'sort': 'Award Amount', 'order': 'desc', 'limit': top, 'page': 1,
        }
        j = http('https://api.usaspending.gov/api/v2/search/spending_by_award/', data=body)
        want = re.sub(r'[^a-z0-9 ]', '', name.lower()).strip()
        for x in j.get('results', []):
            # USAspending 검색은 퍼지 매칭이라 무관한 수령인이 섞임 → 수령인명이 검색어로 시작하는 것만 채택
            got = re.sub(r'[^a-z0-9 ]', '', (x.get('Recipient Name') or '').lower()).strip()
            if not (got == want or got.startswith(want + ' ')):
                continue
            key = x.get('Award ID')
            if key in seen:
                continue
            seen.add(key)
            merged.append({
                'award_id': key, 'recipient': x.get('Recipient Name'), 'amount_usd': x.get('Award Amount'),
                'start_date': x.get('Start Date'), 'agency': x.get('Awarding Agency'),
                'description': (x.get('Description') or '')[:160],
                'url': f"https://www.usaspending.gov/award/{x.get('generated_internal_id')}" if x.get('generated_internal_id') else None,
            })
        time.sleep(0.3)
    merged.sort(key=lambda a: a['amount_usd'] or 0, reverse=True)
    return merged[:top]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--json', default=DEFAULT_JSON)
    ap.add_argument('--out')
    ap.add_argument('--only', help='쉼표로 구분한 회사 id')
    ap.add_argument('--no-usaspending', action='store_true')
    ap.add_argument('--no-sec', action='store_true')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    ua = os.environ.get('SEC_UA')
    if not ua and not a.no_sec:
        sys.exit('환경변수 SEC_UA 가 필요합니다. 예: export SEC_UA="Jung Hyun An you@example.com" (SEC 이용 규정)')

    path = os.path.abspath(a.json)
    with open(path, encoding='utf8') as f:
        doc = json.load(f)
    only = set(a.only.split(',')) if a.only else None
    prev_check = doc.get('meta', {}).get('auto_last_refreshed_date')  # YYYY-MM-DD
    today = datetime.now(KST).strftime('%Y-%m-%d')
    report = []

    for c in doc['companies']:
        if only and c['id'] not in only:
            continue
        src = c.get('auto_sources') or {}
        auto = c.setdefault('auto', {})
        errs = []
        # --- SEC ---
        if src.get('cik') and not a.no_sec:
            try:
                name, fl = sec_filings(src['cik'], ua)
                old = {x['accession'] for x in auto.get('sec_recent', [])}
                # 이전 갱신 기록이 있으면 그 기록 대비, 없으면 마지막 확인일 이후 공시를 '신규'로 본다
                new = [x for x in fl if (x['accession'] not in old if old else (not prev_check or x['date'] > prev_check))]
                earn = next((x for x in fl if x['form'] == '8-K' and '2.02' in (x['items'] or '')), None)
                auto['sec_entity'] = name
                auto['sec_recent'] = fl
                auto['latest_earnings_8k'] = ({'date': earn['date'], 'url': earn['url'],
                                               'exhibit_url': earnings_exhibit(src['cik'], earn['accession'], ua)} if earn else None)
                auto['new_since_last_refresh'] = new
                time.sleep(0.25)
            except Exception as e:
                errs.append(f'SEC: {e}')
        # --- USAspending ---
        if src.get('usaspending') and not a.no_usaspending:
            try:
                auto['usaspending_top_awards'] = usaspending(src['usaspending'])
            except Exception as e:
                errs.append(f'USAspending: {e}')
        auto['fetched_at'] = now_kst()
        auto['errors'] = errs
        # 신규 실적 8-K가 items 의 마지막 as_of 보다 새로우면 서술 재조사 필요 플래그
        last_as_of = max([i.get('as_of') or '' for i in c.get('items', [])] or [''])
        el = (auto.get('latest_earnings_8k') or {}).get('date') or ''
        c['needs_reresearch'] = bool(el and last_as_of and el > last_as_of)
        report.append((c['id'], len(auto.get('new_since_last_refresh', [])), c['needs_reresearch'], errs))

    doc.setdefault('meta', {})['auto_last_refreshed'] = now_kst()
    doc['meta']['auto_last_refreshed_date'] = today

    print(f'{"id":12} {"new filings":>11}  needs_reresearch  errors')
    for r in report:
        print(f'{r[0]:12} {r[1]:>11}  {str(r[2]):16}  {"; ".join(r[3])[:80]}')
    if a.dry_run:
        print('\n(dry-run: 파일을 쓰지 않았습니다)')
        return
    out = os.path.abspath(a.out) if a.out else path
    if out == path and os.path.exists(path):
        shutil.copyfile(path, path + '.bak')
    tmp = out + '.tmp'
    with open(tmp, 'w', encoding='utf8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
    os.replace(tmp, out)
    print('\n저장:', out)
    print('※ items[](약속 vs 실적 서술)은 자동 갱신되지 않습니다. needs_reresearch=True 인 회사는 새 실적 자료를 읽고 다시 정리하세요.')


if __name__ == '__main__':
    main()
