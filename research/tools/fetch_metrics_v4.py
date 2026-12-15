#!/usr/bin/env python3
"""fetch_metrics_v4.py — 철학 v4 수치 지표 자동 수집 (공개 데이터만, 표준 라이브러리만 사용)

수집원
  1) SEC EDGAR  submissions / XBRL companyfacts (data.sec.gov)  -> 매출·총이익·영업이익·R&D·희석주식수
  2) SEC EDGAR  Form 4 XML                                         -> 임원·이사 보유 주식(내부자 지분율 proxy)
  3) SEC EDGAR  최신 10-K/20-F 본문 텍스트                         -> 고객 집중도 문장 추출(저신뢰, 감사용 스니펫 저장)
  4) USAspending API (api.usaspending.gov)                         -> 연방 계약 obligation (FY별, 수신자명 매칭)
X API 미사용. 로그인/키 불필요. 모든 요청은 User-Agent 명시, 요청 간격 SEC>=0.15s.

사용: python3 fetch_metrics_v4.py --source-map ../source_map.json --out ../metrics_v4_data.json [--cache DIR] [--only id1,id2] [--no-form4] [--no-text]
환경: SEC_USER_AGENT (선택; 기본값 사용 가능하나 본인 연락처를 넣는 것을 SEC가 권장)
"""
import argparse, json, os, re, sys, time, datetime as dt, hashlib, urllib.request, urllib.error, xml.etree.ElementTree as ET

UA = os.environ.get('SEC_USER_AGENT', 'ThielNetworkDashboard/1.0 research-script research@thiel-network-dashboard.invalid')  # SEC는 연락처 형식 UA를 요구 — 실제 연락처로 SEC_USER_AGENT 환경변수를 설정하세요
SEC_GAP = 0.16
TODAY = dt.date(2026, 10, 3)
_last = {'sec': 0.0, 'usa': 0.0}

def http(url, kind='sec', data=None, headers=None, cache=None, retries=3, text=True):
    key = None
    if cache:
        key = os.path.join(cache, hashlib.sha1((url + (json.dumps(data, sort_keys=True) if data else '')).encode()).hexdigest() + '.dat')
        if os.path.exists(key):
            b = open(key, 'rb').read()
            return b.decode('utf-8', 'replace') if text else b
    gap = SEC_GAP if kind == 'sec' else 0.25
    for a in range(retries):
        dtw = gap - (time.time() - _last[kind])
        if dtw > 0: time.sleep(dtw)
        _last[kind] = time.time()
        h = {'User-Agent': UA, 'Accept-Encoding': 'identity'}
        if headers: h.update(headers)
        body = json.dumps(data).encode() if data is not None else None
        if body: h['Content-Type'] = 'application/json'
        req = urllib.request.Request(url, data=body, headers=h)
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                b = r.read()
            if key:
                os.makedirs(cache, exist_ok=True); open(key, 'wb').write(b)
            return b.decode('utf-8', 'replace') if text else b
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and a < retries - 1:
                time.sleep(2 + 3 * a); continue
            raise
        except Exception:
            if a < retries - 1:
                time.sleep(2); continue
            raise

def jget(url, **kw): return json.loads(http(url, **kw))

# ---------------------------------------------------------------- XBRL helpers
REV = [('us-gaap', 'RevenueFromContractWithCustomerExcludingAssessedTax'), ('us-gaap', 'Revenues'), ('us-gaap', 'SalesRevenueNet'),
       ('us-gaap', 'RevenueFromContractWithCustomerIncludingAssessedTax'), ('us-gaap', 'SalesRevenueGoodsNet'), ('ifrs-full', 'Revenue')]
GP = [('us-gaap', 'GrossProfit'), ('ifrs-full', 'GrossProfit')]
COGS = [('us-gaap', 'CostOfRevenue'), ('us-gaap', 'CostOfGoodsAndServicesSold'), ('us-gaap', 'CostOfGoodsSold'), ('ifrs-full', 'CostOfSales')]
OI = [('us-gaap', 'OperatingIncomeLoss'), ('ifrs-full', 'ProfitLossFromOperatingActivities')]
RD = [('us-gaap', 'ResearchAndDevelopmentExpense'), ('us-gaap', 'ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost'), ('ifrs-full', 'ResearchAndDevelopmentExpense')]
DIL = [('us-gaap', 'WeightedAverageNumberOfDilutedSharesOutstanding'), ('us-gaap', 'WeightedAverageNumberOfSharesOutstandingBasic'), ('ifrs-full', 'WeightedAverageShares')]
SBC = [('us-gaap', 'ShareBasedCompensation'), ('us-gaap', 'AllocatedShareBasedCompensationExpense')]

def d(s): return dt.date.fromisoformat(s)

def merged(facts, concepts, unit_pref=None):
    """concept 우선순위대로 기간(start,end) 단위 병합. 반환: {(start,end): (val, accn, form, concept, unit)}"""
    out = {}; unit_used = None
    for tax, c in concepts:
        node = facts.get('facts', {}).get(tax, {}).get(c)
        if not node: continue
        units = node['units']
        # 단위: USD 우선, 없으면 데이터가 가장 최신인 단위
        if unit_pref and unit_pref in units: u = unit_pref
        elif 'USD' in units: u = 'USD'
        else: u = max(units, key=lambda k: max(x['end'] for x in units[k]))
        if unit_used and u != unit_used and not (u in ('shares',)): continue
        unit_used = unit_used or u
        for x in units[u]:
            if 'start' not in x: continue
            k = (x['start'], x['end'])
            cur = out.get(k)
            if cur is None or (cur[3] != c and False):
                out[k] = (x['val'], x.get('accn'), x.get('form'), c, u, x.get('filed'))
            elif cur[3] == c and (x.get('filed') or '') > (cur[5] or ''):
                out[k] = (x['val'], x.get('accn'), x.get('form'), c, u, x.get('filed'))
    return out, unit_used

def dur(k): return (d(k[1]) - d(k[0])).days

def annual(m):
    a = {k: v for k, v in m.items() if 350 <= dur(k) <= 380}
    return dict(sorted(a.items(), key=lambda kv: kv[0][1]))

def near(m, start_after, end_target, durl, durh, tol=20):
    """end가 end_target±tol, 길이 durl~durh 인 기간"""
    best = None
    for k, v in m.items():
        if durl <= dur(k) <= durh and abs((d(k[1]) - end_target).days) <= tol:
            if best is None or abs((d(k[1]) - end_target).days) < abs((d(best[0][1]) - end_target).days): best = (k, v)
    return best

def latest_ytd(m, fy0_end):
    """FY0 이후 시작하는 YTD(1~3분기 누적) 중 가장 긴 최신 기간"""
    c = [(k, v) for k, v in m.items() if d(k[0]) > fy0_end - dt.timedelta(days=5) and d(k[0]) <= fy0_end + dt.timedelta(days=15) and 80 <= dur(k) <= 290]
    if not c: return None
    c.sort(key=lambda kv: (kv[0][1], dur(kv[0])))
    return c[-1]

def prior_year_same(m, k):
    tgt = d(k[1]) - dt.timedelta(days=365)
    r = near(m, None, tgt, dur(k) - 12, dur(k) + 12, tol=15)
    return r

def ratio(a, b): return None if (a is None or b in (None, 0)) else a / b

def pull_metrics(facts):
    res = {'notes': []}
    rev, ru = merged(facts, REV)
    if not rev: return {'error': 'no_revenue_concept'}
    ann = annual(rev)
    if not ann: return {'error': 'no_annual_revenue'}
    keys = list(ann)
    fy0 = keys[-1]; fy0_end = d(fy0[1])
    res['unit'] = ru; res['fy0'] = {'start': fy0[0], 'end': fy0[1]}
    res['n_annual'] = len(keys)
    res['revenue_fy'] = {k[1]: ann[k][0] for k in keys[-4:]}
    res['rev_src_accn'] = ann[fy0][1]; res['rev_concept'] = ann[fy0][3]
    # 최신 YTD
    ytd = latest_ytd(rev, fy0_end)
    if ytd:
        py = prior_year_same(rev, ytd[0])
        res['ytd'] = {'start': ytd[0][0], 'end': ytd[0][1], 'rev': ytd[1][0], 'rev_prior': py[1][0] if py else None, 'accn': ytd[1][1]}
    g_recent = None; g_basis = None
    if ytd and res['ytd']['rev_prior']:
        g_recent = ytd[1][0] / res['ytd']['rev_prior'] - 1; g_basis = 'ytd_yoy(%s~%s)' % (ytd[0][0], ytd[0][1])
    elif len(keys) >= 2:
        g_recent = ann[fy0][0] / ann[keys[-2]][0] - 1 if ann[keys[-2]][0] else None; g_basis = 'fy_yoy'
    cagr = None
    if len(keys) >= 3 and ann[keys[-3]][0] and ann[keys[-3]][0] > 0 and ann[fy0][0] > 0:
        cagr = (ann[fy0][0] / ann[keys[-3]][0]) ** 0.5 - 1
    res['growth_recent'] = g_recent; res['growth_basis'] = g_basis; res['growth_cagr2'] = cagr
    # 마진
    gp, _ = merged(facts, GP); cg, _ = merged(facts, COGS); oi, _ = merged(facts, OI); rd, _ = merged(facts, RD)
    def pervals(m, k, revk=None):
        v = m.get(k); return v[0] if v else None
    def gp_for(k):
        v = gp.get(k)
        if v: return v[0]
        c = cg.get(k); r = rev.get(k)
        return (r[0] - c[0]) if (c and r) else None
    out = {}
    for tag, getter in (('gm', gp_for), ('om', lambda k: pervals(oi, k))):
        series = {}
        for k in keys[-4:]:
            series[k[1]] = ratio(getter(k), ann[k][0])
        out[tag + '_fy'] = series
        lvl = None; basis = None
        if ytd:
            lvl = ratio(getter(ytd[0]), ytd[1][0]); basis = 'ytd'
        if lvl is None:
            lvl = series.get(fy0[1]); basis = 'fy0'
        out[tag + '_level'] = lvl; out[tag + '_level_basis'] = basis
        base = series.get(keys[-3][1]) if len(keys) >= 3 else None
        f0 = series.get(fy0[1])
        out[tag + '_trend_pp'] = (f0 - base) * 100 if (f0 is not None and base is not None) else None
    res.update(out)
    # R&D 비중
    rdi = None
    if ytd and rd.get(ytd[0]): rdi = ratio(rd[ytd[0]][0], ytd[1][0])
    if rdi is None and rd.get(fy0): rdi = ratio(rd[fy0][0], ann[fy0][0])
    res['rd_intensity'] = rdi
    # 희석 주식수 증가율, SBC 비중
    sh, _ = merged(facts, DIL, unit_pref='shares'); shann = annual(sh)
    if len(shann) >= 2:
        ks = list(shann); a, b = shann[ks[-1]][0], shann[ks[-2]][0]
        res['dil_shares_growth'] = a / b - 1 if b else None
    # 가장 최근 가중평균 주식수(발행주식수 대체 분모, dual-class 등으로 dei 합계를 못 구할 때만 사용)
    wl = [(k, v) for k, v in sh.items() if 80 <= dur(k) <= 380]
    if wl:
        k, v = sorted(wl, key=lambda kv: kv[0][1])[-1]; res['wa_shares_latest'] = {'end': k[1], 'dur_days': dur(k), 'shares': v[0]}
    sbc, _ = merged(facts, SBC); sa = annual(sbc)
    if fy0 in sa and ann[fy0][0]: res['sbc_pct_rev'] = sa[fy0][0] / ann[fy0][0]
    return res

def shares_outstanding(facts):
    node = facts.get('facts', {}).get('dei', {}).get('EntityCommonStockSharesOutstanding')
    if node:
        u = node['units'].get('shares') or list(node['units'].values())[0]
        mx = max(x['end'] for x in u)
        # 같은 최신 end(또는 같은 accn)의 값들 합산(복수 클래스)
        top = [x for x in u if x['end'] == mx]
        accn = max(top, key=lambda x: x.get('filed', ''))['accn']
        vals = {}
        for x in top:
            if x['accn'] == accn: vals[x['val']] = x
        return sum(vals), mx, 'dei:EntityCommonStockSharesOutstanding(sum of %d)' % len(vals)
    node = facts.get('facts', {}).get('us-gaap', {}).get('CommonStockSharesOutstanding')
    if node:
        u = node['units'].get('shares')
        if u:
            mx = max(x['end'] for x in u); v = [x['val'] for x in u if x['end'] == mx]
            return sum(set(v)), mx, 'us-gaap:CommonStockSharesOutstanding'
    return None, None, None

# ---------------------------------------------------------------- Form 4 (내부자 지분율 proxy)
def parse_form4(xml):
    try:
        root = ET.fromstring(xml)
    except Exception:
        return None
    def tx(el, p, default=None):
        n = el.find(p); return n.text.strip() if (n is not None and n.text) else default
    owners = []
    for ro in root.findall('reportingOwner'):
        cik = tx(ro, 'reportingOwnerId/rptOwnerCik'); name = tx(ro, 'reportingOwnerId/rptOwnerName')
        rel = ro.find('reportingOwnerRelationship')
        flags = {}
        if rel is not None:
            for f in ('isDirector', 'isOfficer', 'isTenPercentOwner', 'isOther'):
                flags[f] = (tx(rel, f, '0') in ('1', 'true', 'True'))
            flags['title'] = tx(rel, 'officerTitle')
        owners.append({'cik': cik, 'name': name, **flags})
    holds = []
    nd = root.find('nonDerivativeTable')
    if nd is not None:
        for e in list(nd):
            title = tx(e, 'securityTitle/value'); 
            sh = tx(e, 'postTransactionAmounts/sharesOwnedFollowingTransaction/value')
            dind = tx(e, 'ownershipNature/directOrIndirectOwnership/value'); nat = tx(e, 'ownershipNature/natureOfOwnership/value')
            date = tx(e, 'transactionDate/value')
            if sh is not None:
                try: holds.append({'title': title, 'shares': float(sh), 'di': dind, 'nature': nat, 'date': date})
                except ValueError: pass
    return {'issuer': tx(root, 'issuer/issuerCik'), 'owners': owners, 'holds': holds, 'period': tx(root, 'periodOfReport')}

def form4_insiders(cik, subs, cache, max_filings=70, window_days=730, log=None):
    rec = subs['filings']['recent']
    items = [(rec['filingDate'][i], rec['accessionNumber'][i], rec['primaryDocument'][i]) for i in range(len(rec['form'])) if rec['form'][i] == '4']
    cutoff = (TODAY - dt.timedelta(days=window_days)).isoformat()
    items = [x for x in items if x[0] >= cutoff]
    items.sort(reverse=True)
    n_total = len(items); items = items[:max_filings]
    state = {}  # (owner_cik, title, di, nature) -> (date_filed, shares, flags/name)
    meta = {}
    nfetched = 0
    for filed, accn, pdoc in sorted(items):  # 오래된 -> 최신(최신 값이 덮어씀)
        raw = pdoc.split('/')[-1]
        url = 'https://www.sec.gov/Archives/edgar/data/%d/%s/%s' % (int(cik), accn.replace('-', ''), raw)
        try:
            xml = http(url, cache=cache)
        except Exception as e:
            if log is not None: log.append('form4_fail %s %s' % (accn, e)); continue
            continue
        nfetched += 1
        p = parse_form4(xml)
        if not p or not p['owners']: continue
        # 보유 행은 보고자 전체의 합산이 아니라 해당 Form 4 제출자(첫 보고자) 기준 -- 공동제출은 첫 보고자에 귀속
        o = p['owners'][0]
        meta[o['cik']] = {'name': o['name'], 'director': any(x.get('isDirector') for x in p['owners']), 'officer': any(x.get('isOfficer') for x in p['owners']),
                          'ten_pct': any(x.get('isTenPercentOwner') for x in p['owners']), 'title': o.get('title'), 'last_filed': filed}
        for h in p['holds']:
            state[(o['cik'], h['title'], h['di'], h['nature'])] = (filed, h['shares'])
    owners = {}
    for (oc, title, di, nat), (filed, sh) in state.items():
        owners.setdefault(oc, 0.0); owners[oc] += sh
    return {'form4_total_in_window': n_total, 'form4_fetched': nfetched, 'owners': {oc: {**meta.get(oc, {}), 'shares': round(s)} for oc, s in owners.items()}}

# ---------------------------------------------------------------- 고객 집중도 문장 추출 (저신뢰)
PCT = re.compile(r'(\d{1,3}(?:\.\d+)?)\s?%')
def strip_html(h):
    h = re.sub(r'(?is)<(script|style).*?</\1>', ' ', h)
    h = re.sub(r'(?s)<[^>]+>', ' ', h)
    h = h.replace('&nbsp;', ' ').replace('&#160;', ' ').replace('&amp;', '&').replace('&#8217;', "'").replace('&#8220;', '"').replace('&#8221;', '"')
    return re.sub(r'\s+', ' ', h)

NEG = ['no single customer', 'no customer', 'no one customer', 'not have any customer', 'none of our customers', 'no individual customer', 'did not have any customer', 'no other customer']
GEO = ['headquartered', 'geograph', 'region', 'country', 'countries', 'outside of the united states', 'outside the united states', 'international', 'located in', 'shipped', 'domestic']
NOTREV = ['commitment', 'backlog', 'remaining performance', 'bookings', 'receivable']
TOPN = re.compile(r'top (three|four|five|ten|10|3|4|5)|largest customers|(two|three|four|five|ten) (largest )?customers|top \w+ customers')
TOP1 = re.compile(r'one customer|single customer|customer [a-d]\b|largest customer|major customer|u\.s\. government|united states government|u\.s\. federal|u\.s\. air force|department of defense|u\.s\. gov')

def concentration_from_text(txt):
    """고객 집중도 문장 추출(저신뢰). kind: top1(단일 고객·미국 정부) / topN(상위 N개 고객). 부정문·지역·수주잔고 문장 제외."""
    sents = re.split(r'(?<=[\.\;])\s+(?=[A-Z])', txt)
    hits = []
    for s in sents:
        if len(s) > 700: continue
        sl = s.lower()
        if 'customer' not in sl and 'government' not in sl: continue
        if not re.search(r'accounted for|represent|comprised|concentration|constituted', sl): continue
        if not re.search(r'revenue|sales', sl): continue
        if any(t in sl for t in NEG) or any(t in sl for t in GEO) or any(t in sl for t in NOTREV): continue
        kind = 'topN' if TOPN.search(sl) else ('top1' if TOP1.search(sl) else None)
        if not kind: continue
        for m in PCT.finditer(s):
            v = float(m.group(1))
            if 10 <= v <= 100:
                ctx = s[max(0, m.start() - 110): m.end() + 90]
                if re.search(r'(revenue|sales)', ctx.lower()):
                    hits.append({'pct': v, 'kind': kind, 'snippet': ctx.strip()})
    hits.sort(key=lambda x: -x['pct'])
    return hits[:8]

# ---------------------------------------------------------------- USAspending
USA = 'https://api.usaspending.gov/api/v2'
CONTRACT_CODES = ['A', 'B', 'C', 'D']

def norm_tokens(s):
    s = re.sub(r'[^a-z0-9 ]', ' ', s.lower())
    stop = {'inc', 'corp', 'corporation', 'co', 'ltd', 'llc', 'the', 'company', 'holdings', 'technologies', 'technology', 'group', 'plc', 'lp'}
    return [t for t in s.split() if t not in stop]

GENERIC = {'usg', 'government', 'gov', 'us', 'usa', 'federal', 'america', 'americas', 'services', 'systems'}

def usa_recipient_sum(query, fy, cache, strict):
    body = {'category': 'recipient', 'filters': {'time_period': [{'start_date': '%d-10-01' % (fy - 1), 'end_date': '%d-09-30' % fy}],
            'recipient_search_text': [query], 'award_type_codes': CONTRACT_CODES}, 'limit': 25, 'page': 1}
    j = json.loads(http(USA + '/search/spending_by_category/recipient/', kind='usa', data=body, cache=cache))
    qt = norm_tokens(query)
    matched, loose = [], []
    for r in j.get('results', []):
        nt = norm_tokens(r.get('name') or '')
        allin = bool(qt) and all(t in nt for t in qt)
        if not allin: continue
        # strict(자동 생성 질의): 수신자명 토큰이 질의 토큰 + 일반 접미어뿐일 때만 채택. curated 질의(소스맵)는 느슨 허용
        ok = (not strict) or set(nt) <= (set(qt) | GENERIC)
        (matched if ok else loose).append({'name': r.get('name'), 'amount': r.get('amount')})
    return {'matched': matched, 'loose': loose}

def usa_gov(queries, cache, strict, fys=(2023, 2024, 2025, 2026)):
    out = {'queries': queries, 'match_mode': 'strict(자동 질의)' if strict else 'curated(소스맵 질의, 토큰 포함 매칭)', 'by_fy': {}, 'matched_recipients': {}, 'loose_unused': {}}
    for fy in fys:
        tot = 0.0
        for q in queries:
            r = usa_recipient_sum(q, fy, cache, strict)
            for m in r['matched']:
                tot += (m['amount'] or 0)
                out['matched_recipients'].setdefault(m['name'], {})[str(fy)] = m['amount']
            for m in r['loose'][:6]:
                out['loose_unused'].setdefault(m['name'], {})[str(fy)] = m['amount']
        out['by_fy'][str(fy)] = round(tot, 2)
    vals = [out['by_fy'][str(f)] for f in (2024, 2025, 2026)]
    out['avg_annual_fy24_26'] = round(sum(vals) / 3, 2)
    return out

# ---------------------------------------------------------------- main
AUTO_ALIAS = {'amazon': ['Amazon Web Services', 'Amazon Com Services']}   # 자동 질의가 모회사명과 일치하지 않는 대형 US 기업(수기 별칭)

def clean_name(n):
    n = re.sub(r'\(.*?\)', '', n); n = n.split('/')[0]
    return n.strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--source-map', default='research/source_map.json'); ap.add_argument('--out', default='research/metrics_v4_data.json')
    ap.add_argument('--cache', default=None); ap.add_argument('--only', default=''); ap.add_argument('--no-form4', action='store_true'); ap.add_argument('--no-text', action='store_true'); ap.add_argument('--no-usa', action='store_true')
    a = ap.parse_args()
    sm = json.load(open(a.source_map)); comps = sm['companies']
    only = set(filter(None, a.only.split(',')))
    out = {'meta': {'generated': TODAY.isoformat(), 'script': 'research/tools/fetch_metrics_v4.py', 'user_agent': UA, 'sources': ['SEC submissions/companyfacts/Form4/10-K text', 'USAspending spending_by_category/recipient (contracts A-D)'], 'x_api_used': False}, 'companies': {}}
    for c in comps:
        i = c['id']
        if only and i not in only: continue
        rec = {'id': i, 'name': c['name'], 'listing': c['listing'].get('type'), 'sec': None, 'usaspending': None, 'failures': []}
        sec = (c.get('filings') or {}).get('sec')
        log = []
        if sec and sec.get('cik'):
            cik = int(sec['cik']); rec['sec'] = {'cik': cik, 'entity': sec.get('sec_entity_name')}
            try:
                subs = jget('https://data.sec.gov/submissions/CIK%010d.json' % cik, cache=a.cache)
                rec['sec']['forms_seen'] = sec.get('forms_seen')
                facts = jget('https://data.sec.gov/api/xbrl/companyfacts/CIK%010d.json' % cik, cache=a.cache)
                rec['sec']['facts_taxonomies'] = list(facts.get('facts', {}))
                m = pull_metrics(facts)
                if 'error' in m: rec['failures'].append('xbrl:' + m['error']); rec['xbrl'] = None
                else: rec['xbrl'] = m
                so, soend, sosrc = shares_outstanding(facts)
                rec['sec']['shares_outstanding'] = so; rec['sec']['shares_outstanding_asof'] = soend; rec['sec']['shares_outstanding_src'] = sosrc
                if not a.no_form4:
                    forms = set(subs['filings']['recent']['form'])
                    if '4' in forms:
                        f4 = form4_insiders(cik, subs, a.cache, log=log)
                        rec['form4'] = f4
                    else: rec['failures'].append('form4:no_form4_in_recent_filings (외국 사적발행인 등)')
                if not a.no_text:
                    rf = subs['filings']['recent']
                    cand = [(rf['filingDate'][k], rf['accessionNumber'][k], rf['primaryDocument'][k], rf['form'][k]) for k in range(len(rf['form'])) if rf['form'][k] in ('10-K', '20-F', '10-K/A')]
                    cand.sort(reverse=True)
                    if cand:
                        fd, ac, pdoc, fm = cand[0]
                        url = 'https://www.sec.gov/Archives/edgar/data/%d/%s/%s' % (cik, ac.replace('-', ''), pdoc)
                        try:
                            txt = strip_html(http(url, cache=a.cache))
                            rec['concentration'] = {'form': fm, 'filed': fd, 'url': url, 'hits': concentration_from_text(txt), 'confidence': 'low(text regex)'}
                        except Exception as e:
                            rec['failures'].append('concentration_text:%s' % e)
                    else: rec['failures'].append('concentration_text:no_10K/20-F_in_recent')
            except urllib.error.HTTPError as e:
                rec['failures'].append('sec_http_%s' % e.code)
            except Exception as e:
                rec['failures'].append('sec_error:%s:%s' % (type(e).__name__, e))
            rec['failures'] += log[:5]
        else:
            lt = c['listing'].get('type')
            rec['failures'].append('sec:no_cik (%s) — 비SEC 공시(DART/TWSE/EDINET 등) 또는 비상장' % lt)
        # USAspending
        if not a.no_usa:
            g = c.get('gov') or {}
            qs = list(g.get('usaspending_recipient_queries') or [])
            qsrc = 'source_map'
            lt = c['listing'].get('type')
            if not qs and lt in ('US', 'private'):
                qs = AUTO_ALIAS.get(i) or [clean_name(c['name'])]; qsrc = 'auto_from_name' + ('+alias' if i in AUTO_ALIAS else '')
            if not qs:
                rec['usaspending'] = None; rec['failures'].append('usaspending:skipped (%s: 미국 연방 계약 수신자 아님/기관)' % lt)
            else:
                try:
                    u = usa_gov(qs, a.cache, strict=(qsrc != 'source_map')); u['query_source'] = qsrc; rec['usaspending'] = u
                except Exception as e:
                    rec['failures'].append('usaspending_error:%s:%s' % (type(e).__name__, e))
        out['companies'][i] = rec
        print(i, 'xbrl' if rec.get('xbrl') else '-', 'f4' if rec.get('form4') else '-', 'usa' if rec.get('usaspending') else '-', rec['failures'][:2], flush=True)
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    json.dump(out, open(a.out, 'w'), ensure_ascii=False, indent=1)
    print('saved', a.out, len(out['companies']))

if __name__ == '__main__':
    main()
