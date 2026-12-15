#!/usr/bin/env python3
"""compute_ranking_v4.py — 철학 v4(수치 지표 + 출처 있는 판단 축) 오프라인 계산. 표준 라이브러리만 사용.
입력: research/ranking_v3.json(v3 판정·게이트·N8), research/metrics_v4_data.json(fetch_metrics_v4.py 산출), research/source_map.json(axis_sources)
출력: research/ranking_v4.json, research/ranking_v4.md   (기존 파일 수정 없음)
모든 임계/정규화 값은 [제안]이며 --param 으로 덮어쓸 수 있음.
"""
import re, argparse, json, math, statistics, collections, datetime as dt
TODAY = dt.date(2026, 10, 3)

# ---------------- 파라미터 [제안]
P = dict(
    W=dict(mono=25, secret=20, sos=15, lead=15, para=10, net=10, ai=5, gov=0),      # v3 가중 그대로
    CONFIRM=0.60, PARTIAL=0.35,                                                      # 수치 축 상태 구분(확인/부분/약함)
    GROWTH=(0.0, 0.5), GM=(0.2, 0.7), GM_TREND=(-5, 5), OM=(-0.2, 0.3), OM_TREND=(-10, 10), RD=(0.0, 0.15),
    GOVSHARE=(0.0, 0.25), CONC=(0.0, 0.5), GOVABS_LOG=(6, 9), LEAD_PCT=(0.5, 20.0),
    DIL_FREE=0.03, DIL_SLOPE=3.0, DIL_MAXPEN=0.3,
    MONO_MIN_SUBS=3, STALE_DAYS=550, MIN_BASE_REV=1e7,
    # 순위 진입 조건
    MIN_EVAL_AXES=4, MIN_WEIGHT_COV=0.60, MIN_CONFIRMED=2, MIN_NUMERIC_AXES=2,
    KEY_MIX=0.5, TIER_A_MIN_CONF=3, CONF_FACTOR={'A': 1.0, 'B': 0.9, 'C': 0.8},
)
NUMERIC_AXES = ['mono', 'sos', 'lead', 'gov']
JUDG_AXES = ['secret', 'para', 'ai']
AX_ALL = ['mono', 'secret', 'sos', 'lead', 'para', 'ai', 'gov', 'net']

LAYERS = [
    ('L1 전력', 'xe leu generalmatter lges panasonic'),
    ('L2 반도체', 'nvidia samsung skh micron tsmc intel snps cohr lite nokia foxconn'),
    ('L3 컴퓨트·DC', 'nebius crusoe coreweave oracle amazon apld net rxt lgcns kt armada'),
    ('L4 모델·데이터', 'palantir openai anthropic scale naver veri bbai pdyn twg nominal'),
    ('L5a 방산', 'anduril hii hd rotem kal method hadrian saronic rcat ondas'),
    ('L5b 우주', 'spacex voyager rklb asts satl varda nasa tmobile united'),
    ('L5c 로보틱스·모빌리티', 'tesla figure neuralink joby archer hyundai boring'),
    ('L5d 바이오', 'genb abcl rxrx tem inkt ibrx bfly naut hims'),
    ('L5e 금융', 'erebor paypal coinbase polymarket')]
LAYER = {i: n for n, ids in LAYERS for i in ids.split()}

def clip(x): return max(0.0, min(1.0, x))
def lin(x, lo_hi):
    lo, hi = lo_hi; return clip((x - lo) / (hi - lo))
def mean(xs): return sum(xs) / len(xs)

def status_num(v):
    return '확인' if v >= P['CONFIRM'] else ('부분' if v >= P['PARTIAL'] else '약함')

# ---------------- 축별 계산: 반환 dict(v, status, kind, basis, detail) 또는 미평가 dict(v=None, reason)
def ax_mono(c):
    m = (c or {}).get('xbrl')
    if not m:
        fl = [f for f in ((c or {}).get('failures') or []) if f.startswith(('sec', 'xbrl'))]
        why = ('SEC 미등록(%s)' % (c or {}).get('listing') if any('no_cik' in f for f in fl) else (fl[0] if fl else 'XBRL 없음'))
        return dict(v=None, reason='재무 수치 없음: ' + why + (' — 신규상장/무매출이면 연간 매출 없음' if any('no_annual' in f for f in fl) else ''))
    age = (TODAY - dt.date.fromisoformat(m['fy0']['end'])).days
    if age > P['STALE_DAYS']: return dict(v=None, reason='XBRL 최신 연도(FY%s)가 %d일 전 — 최신 재무 미수집(stale)' % (m['fy0']['end'][:4], age))
    subs = {}
    rv = list((m.get('revenue_fy') or {}).values())
    ytd = m.get('ytd') or {}
    base_recent = ytd.get('rev_prior') if (m.get('growth_basis') or '').startswith('ytd') else (rv[-2] if len(rv) >= 2 else None)
    base_cagr = rv[-3] if len(rv) >= 3 else None
    ok = lambda b: b is not None and b >= P['MIN_BASE_REV']
    gl = []
    if m.get('growth_recent') is not None and ok(base_recent) and m.get('unit') == 'USD': gl.append(m['growth_recent'])
    if m.get('growth_cagr2') is not None and ok(base_cagr) and m.get('unit') == 'USD': gl.append(m['growth_cagr2'])
    g = [lin(x, P['GROWTH']) for x in gl]
    if g: subs['growth'] = mean(g)
    if m.get('gm_level') is not None: subs['gm_level'] = lin(m['gm_level'], P['GM'])
    if m.get('gm_trend_pp') is not None: subs['gm_trend'] = lin(m['gm_trend_pp'], P['GM_TREND'])
    if m.get('om_level') is not None: subs['om_level'] = lin(m['om_level'], P['OM'])
    if m.get('om_trend_pp') is not None: subs['om_trend'] = lin(m['om_trend_pp'], P['OM_TREND'])
    if m.get('rd_intensity') is not None: subs['rd'] = lin(m['rd_intensity'], P['RD'])
    if len(subs) < P['MONO_MIN_SUBS']: return dict(v=None, reason='하위 지표 %d개(<%d)' % (len(subs), P['MONO_MIN_SUBS']))
    v = mean(subs.values())
    return dict(v=v, status=status_num(v), kind='numeric', basis='XBRL', detail={k: round(x, 3) for k, x in subs.items()})

def gov_avg(c):
    u = (c or {}).get('usaspending')
    return None if not u else u.get('avg_annual_fy24_26')

GOVWORDS = ('government', 'u.s. air force', 'department of defense', 'nasa', 'u.s. federal', 'u.s. army', 'navy', 'space force', 'u.s. gov')

def ax_sos(c):
    """SoS 수치 proxy = max(정부 계약 비중, 정부·앵커 고객 집중도). 상업 고객 집중도는 위험 플래그로만 저장(점수 미반영)."""
    m = (c or {}).get('xbrl'); parts = {}
    avg = gov_avg(c)
    if avg and avg > 0 and m and m.get('unit') == 'USD' and m.get('revenue_fy'):
        rev0 = list(m['revenue_fy'].values())[-1]
        if rev0 and rev0 > 0:
            share = avg / rev0
            parts['gov_share'] = lin(share, P['GOVSHARE']); parts['gov_share_raw'] = round(share, 4)
    conc = (c or {}).get('concentration')
    risk_flag = None
    if conc and conc.get('hits'):
        gov = [h['pct'] for h in conc['hits'] if h.get('kind') == 'top1' and any(w in h['snippet'].lower() for w in GOVWORDS)]
        if gov:
            parts['gov_conc'] = lin(max(gov) / 100.0, P['CONC']); parts['gov_conc_pct'] = max(gov)
        com = [h['pct'] for h in conc['hits'] if h.get('kind') == 'top1' and not any(w in h['snippet'].lower() for w in GOVWORDS)]
        if com and max(com) >= 25: risk_flag = '상업 고객 집중 %.0f%%(위험 플래그, 점수 미반영)' % max(com)
    vals = [parts[k] for k in ('gov_share', 'gov_conc') if k in parts]
    if not vals: return dict(v=None, reason='정부 계약 비중(매칭 계약>0 & 매출 필요)·정부 고객 집중도 문장 모두 없음', risk_flag=risk_flag)
    v = max(vals)
    return dict(v=v, status=status_num(v), kind='numeric', basis='USAspending/매출 + 10-K 텍스트(저신뢰)', detail=parts, risk_flag=risk_flag)

def ax_lead(c, v3st, src_lead):
    f4 = (c or {}).get('form4'); sec = (c or {}).get('sec') or {}; so = sec.get('shares_outstanding'); so_src = 'dei 발행주식수'
    if not so:
        wa = (((c or {}).get('xbrl') or {}).get('wa_shares_latest') or {}).get('shares')
        if wa: so, so_src = wa, '가중평균 주식수 대체(근사)'
    if f4 and so and f4.get('owners'):
        ENT = re.compile(r"\b(AG|LLC|L\.?L\.?C\.?|L\.?P\.?|INC\.?|CORP\.?|CORPORATION|CO\.?|LTD\.?|TRUST|FUND|PARTNERS|HOLDINGS|CAPITAL|GROUP|VENTURES?|FOUNDATION|BANK)\b", re.I)
        od = {k: o for k, o in f4['owners'].items() if (o.get('director') or o.get('officer')) and not ENT.search(o.get('name') or '')}
        if so and so < 1e6 and od and max(o['shares'] for o in od.values()) > so: so = so * 1000; so_src += '·천 단위 보정'
        if od:
            top = max(od.values(), key=lambda o: o['shares'])
            pct = 100.0 * top['shares'] / so
            grp = 100.0 * sum(o['shares'] for o in od.values()) / so
            v = lin(math.log10(max(pct, 1e-6)), (math.log10(P['LEAD_PCT'][0]), math.log10(P['LEAD_PCT'][1])))
            m = (c or {}).get('xbrl') or {}
            gdil = m.get('dil_shares_growth'); pen = 0.0
            if gdil is not None and gdil > P['DIL_FREE']:
                pen = min(P['DIL_MAXPEN'], (gdil - P['DIL_FREE']) * P['DIL_SLOPE'])
            v2 = v * (1 - pen)
            return dict(v=v2, status=status_num(v2), kind='numeric', basis='Form 4 임원·이사 보유(하한 proxy)',
                        detail=dict(denominator=so_src, top_holder=top.get('name'), top_pct=round(pct, 3), group_pct=round(grp, 3), dil_penalty=round(pen, 3), raw_score=round(v, 3), owners_n=len(od)))
    # 대체: 출처 있는 수기 판정
    if v3st in ('확인', '부분확인', '불리') and src_lead:
        v = {'확인': 1.0, '부분확인': 0.5, '불리': 0.0}[v3st]
        return dict(v=v, status={'확인': '확인', '부분확인': '부분', '불리': '약함'}[v3st], kind='judgment', basis='수기 판정 + axis_sources.lead URL', detail=dict(v3=v3st, n_src=len(src_lead)))
    why = []
    if not (f4 and f4.get('owners')): why.append('Form 4 없음/수집 실패')
    elif not so: why.append('발행주식수 없음')
    why.append('출처 있는 수기 판정 없음')
    return dict(v=None, reason=' + '.join(why))

def ax_gov(c):
    avg = gov_avg(c)
    if avg is None: return dict(v=None, reason='USAspending 대상 아님/실패')
    if avg <= 0: return dict(v=None, reason='USAspending 매칭 계약 없음(0 = 미평가, 이름 불일치 가능)')
    v = lin(math.log10(avg), P['GOVABS_LOG'])
    return dict(v=v, status=status_num(v), kind='numeric', basis='USAspending 계약 obligation FY24~26 평균', detail=dict(avg_annual_usd=round(avg)))

def ax_judg(ax, v3st, srcs):
    if v3st in ('확인', '부분확인', '불리') and srcs:
        prim = any(s.get('grade') == 'primary' for s in srcs)
        if v3st == '확인': v, st = (1.0, '확인') if prim else (0.5, '부분')
        elif v3st == '부분확인': v, st = 0.5, '부분'
        else: v, st = 0.0, '약함'
        return dict(v=v, status=st, kind='judgment', basis='수기 판정 + axis_sources.%s URL(%s)' % (ax, 'primary' if prim else 'secondary'), detail=dict(v3=v3st, n_src=len(srcs), primary=prim))
    if v3st in ('확인', '부분확인', '불리'): return dict(v=None, reason='v3 판정 %s이나 axis_sources.%s 출처 URL 없음' % (v3st, ax))
    return dict(v=None, reason='v3 판정 미확인(근거 없음)')

CLASS_W = {'own': 1.0, 'inv': 0.9, 'hold': 0.6, 'sup': 0.4, 'tie': 0.25, 'rel': 0.25}; TW = {'l': 1.0, 'p': 0.6, 'u': 0.3}
def ax_net(r):
    v = r['n8'] / 100.0
    d = r.get('direct') or []
    strength = sum(CLASS_W.get(c, 0) * TW.get(t, 0) for _, c, t in d)
    return dict(v=v, detail_direct=dict(core_links=len(d), strength=round(strength, 2), n8=round(r['n8'], 1), n_lineage=round(r.get('n_lineage', 0), 1), n_alliance=round(r.get('n_alliance', 0), 1)), status={'확인': '확인', '부분확인': '부분', '미확인': '약함'}.get(r['ph']['st'].get('net'), '약함'), kind='numeric', basis='네트워크 N8(v3 동일)', detail=dict(n8=round(r['n8'], 1)))

# ---------------- 한 회사 평가
def evaluate(r, cm, sm):
    i = r['id']; st = r['ph']['st']; asrc = (sm.get(i) or {}).get('axis_sources') or {}
    axes = {
        'mono': ax_mono(cm), 'sos': ax_sos(cm), 'lead': ax_lead(cm, st.get('lead'), asrc.get('lead')), 'gov': ax_gov(cm),
        'secret': ax_judg('secret', st.get('secret'), asrc.get('secret')), 'para': ax_judg('para', st.get('para'), asrc.get('para')), 'ai': ax_judg('ai', st.get('ai'), asrc.get('ai')),
        'net': ax_net(r)}
    if r['ph'].get('excl_secret'): axes['secret'] = dict(v=None, excluded=True, reason='할인 스크린 out/hold — 분모 제외(v3 규칙)')
    return score_axes(axes)

def score_axes(axes):
    W = P['W']
    wall = sum(W[k] for k in W if W[k] > 0 and not axes[k].get('excluded'))
    wev = sum(W[k] for k in W if W[k] > 0 and axes[k]['v'] is not None)
    sv = sum(W[k] * axes[k]['v'] for k in W if W[k] > 0 and axes[k]['v'] is not None)
    unev = sum(W[k] for k in W if W[k] > 0 and axes[k]['v'] is None and not axes[k].get('excluded'))
    pt = 100 * sv / wev if wev else None
    mn = 100 * sv / wall if wall else None
    mx = 100 * (sv + unev) / wall if wall else None
    E = sum(1 for k in AX_ALL if axes[k]['v'] is not None)
    N = sum(1 for k in AX_ALL if axes[k].get('status') == '확인')
    N7 = sum(1 for k in AX_ALL if k != 'net' and axes[k].get('status') == '확인')
    nnum = sum(1 for k in NUMERIC_AXES if axes[k]['v'] is not None and axes[k]['kind'] == 'numeric')
    cov = wev / wall if wall else 0
    return dict(axes=axes, pt=pt, mn=mn, mx=mx, E=E, N=N, N7=N7, nnum=nnum, cov=cov, excluded_n=sum(1 for k in AX_ALL if axes[k].get('excluded')))

def eligibility(e):
    miss = []
    if e['E'] < P['MIN_EVAL_AXES']: miss.append('평가 축 %d/8 < %d' % (e['E'], P['MIN_EVAL_AXES']))
    if e['cov'] < P['MIN_WEIGHT_COV']: miss.append('가중 커버리지 %.0f%% < %.0f%%' % (100 * e['cov'], 100 * P['MIN_WEIGHT_COV']))
    if e['N'] < P['MIN_CONFIRMED']: miss.append('확인 축 %d < %d' % (e['N'], P['MIN_CONFIRMED']))
    if e['nnum'] < P['MIN_NUMERIC_AXES']: miss.append('수치 지표 축 %d < %d (mono·sos·lead·gov)' % (e['nnum'], P['MIN_NUMERIC_AXES']))
    return miss

def run(v3, metrics, smap):
    R = {r['id']: r for r in v3['ranking']}
    sm = {c['id']: c for c in smap['companies']}
    out = {}
    for i, r in R.items():
        cm = metrics['companies'].get(i)
        e = evaluate(r, cm, sm)
        tier = 'A' if (e['N7'] >= P['TIER_A_MIN_CONF'] and r['gate']['cls'] != 'FAIL') else ('B' if e['N7'] == 2 else 'C')
        cons = (P['KEY_MIX'] * e['pt'] + (1 - P['KEY_MIX']) * e['mn']) if e['pt'] is not None else None
        key = cons * r['gate_factor'] * r['risk'] * P['CONF_FACTOR'][tier] if cons is not None else None
        miss = eligibility(e)
        out[i] = dict(id=i, name=r['name'], layer=LAYER.get(i), listed=r['listed'], e=e, tier=tier, cons=cons, key=key, gate=r['gate']['cls'], gate_factor=r['gate_factor'], risk=r['risk'], missing=miss, ranked=(not miss and key is not None),
                      v3_rank=r['rank'], v3_key=r['key'], v3_tier=r['tier'], v3_ph=r['ph'], n8=r['n8'], type=r['type'])
    ranked = sorted([x for x in out.values() if x['ranked']], key=lambda x: (-x['key'], -x['n8'], x['id']))
    for k, x in enumerate(ranked, 1): x['rank_v4'] = k
    # v3 순위를 같은 부분집합 안에서 재산정
    sub = sorted(ranked, key=lambda x: x['v3_rank'])
    for k, x in enumerate(sub, 1): x['v3_rank_in_subset'] = k
    for x in ranked: x['delta_subset'] = x['v3_rank_in_subset'] - x['rank_v4']
    return out, ranked

def v3_axis_val(r_ph, ax, n8):
    if ax == 'net': return n8 / 100
    return {'확인': 1.0, '부분확인': 0.5}.get(r_ph['st'].get(ax), 0.0)

def explain(x):
    """v4 − v3 축별 기여 차(가중) 상위 2개"""
    diffs = []
    for k, w in P['W'].items():
        if w <= 0: continue
        a = x['e']['axes'][k]
        if a.get('excluded'): continue
        v4 = a['v']; v3 = v3_axis_val(x['v3_ph'], k, x['n8'])
        if v4 is None: diffs.append((-(w * v3), k, '미평가(v3 %.1f→-)' % v3)); continue
        diffs.append((w * (v4 - v3), k, 'v3 %.2f→v4 %.2f' % (v3, v4)))
    diffs.sort(key=lambda t: -abs(t[0]))
    return '; '.join('%s %s' % (k, t) for d, k, t in diffs[:2])


def fallback_axes(e, v3st):
    """참고용: 미평가인 수치 축(mono·sos·lead·gov)을 v3 수기 판정(0/0.5/1)으로 채움. 순위 아님."""
    ax = {k: dict(v) for k, v in e['axes'].items()}
    filled = []
    for k in ('mono', 'sos', 'lead', 'gov'):
        if ax[k]['v'] is None and not ax[k].get('excluded') and v3st.get(k) in ('확인', '부분확인', '불리'):
            ax[k] = dict(v={'확인': 1.0, '부분확인': 0.5, '불리': 0.0}[v3st[k]], status={'확인': '확인', '부분확인': '부분', '불리': '약함'}[v3st[k]], kind='v3-fallback', basis='v3 수기 판정(출처 미검증)')
            filled.append(k)
    r = score_axes(ax); r['filled'] = filled
    return r

def fmt(x, d=1): return '-' if x is None else ('%.' + str(d) + 'f') % x

AXN = {'mono': '독점', 'secret': '비밀', 'sos': 'SoS', 'lead': '창업자', 'para': '패러다임', 'ai': 'AI', 'gov': '정부', 'net': '네트워크'}
def axcell(a):
    if a.get('excluded'): return 'ⓧ'
    if a['v'] is None: return '·'
    return '%.2f%s' % (a['v'], {'numeric': '', 'judgment': 'j', 'v3-fallback': 'f'}[a['kind']])

def collect_stats(metrics):
    C = metrics['companies']; n = len(C)
    sec = [i for i, c in C.items() if c['sec']]
    st = collections.OrderedDict()
    st['전체 기업'] = n
    st['SEC CIK 보유(소스맵)'] = len(sec)
    st['SEC submissions+companyfacts 응답 성공'] = sum(1 for i in sec if 'xbrl' in C[i] or not any(f.startswith('sec_') for f in C[i]['failures']))
    st['XBRL 재무 지표 산출'] = sum(1 for i in sec if C[i].get('xbrl'))
    st['  └ 최신 연도 stale(>%d일) 제외' % P['STALE_DAYS']] = sum(1 for i in sec if C[i].get('xbrl') and (TODAY - dt.date.fromisoformat(C[i]['xbrl']['fy0']['end'])).days > P['STALE_DAYS'])
    st['Form 4 내부자 보유 산출'] = sum(1 for i in sec if C[i].get('form4') and C[i]['form4']['owners'])
    st['  └ 발행주식수 분모 확보(dei)'] = sum(1 for i in sec if C[i]['sec'].get('shares_outstanding'))
    st['10-K/20-F 본문 텍스트 수집'] = sum(1 for i in sec if C[i].get('concentration'))
    st['  └ 고객 집중도 문장 추출(저신뢰)'] = sum(1 for i in sec if C[i].get('concentration') and C[i]['concentration']['hits'])
    st['USAspending 질의 실행'] = sum(1 for c in C.values() if c.get('usaspending'))
    st['  └ 매칭 계약 FY24~26 평균 > 0'] = sum(1 for c in C.values() if c.get('usaspending') and c['usaspending']['avg_annual_fy24_26'] > 0)
    st['  └ 매칭 계약 0 (이름 불일치 또는 계약 없음)'] = sum(1 for c in C.values() if c.get('usaspending') and c['usaspending']['avg_annual_fy24_26'] <= 0)
    fails = collections.Counter()
    for i, c in C.items():
        for f in c['failures']:
            fails[f.split(':')[0] + ':' + (f.split(':')[1][:60] if ':' in f else '')] += 1
    return st, fails

def sensitivity(out):
    base = {k: P[k] for k in ('MIN_EVAL_AXES', 'MIN_WEIGHT_COV', 'MIN_CONFIRMED', 'MIN_NUMERIC_AXES')}
    variants = [('기본값', {}), ('엄격: 평가축≥5·커버리지≥0.70', dict(MIN_EVAL_AXES=5, MIN_WEIGHT_COV=0.70)), ('엄격: 확인≥3', dict(MIN_CONFIRMED=3)), ('완화: 확인≥1', dict(MIN_CONFIRMED=1)),
                ('완화: 수치 축≥1', dict(MIN_NUMERIC_AXES=1)), ('완화: 커버리지≥0.45·평가축≥3', dict(MIN_WEIGHT_COV=0.45, MIN_EVAL_AXES=3)), ('완화: 확인≥1·수치 축≥1·커버리지≥0.45·평가축≥3', dict(MIN_CONFIRMED=1, MIN_NUMERIC_AXES=1, MIN_WEIGHT_COV=0.45, MIN_EVAL_AXES=3)),
                ('수치 축 요건 없음(0)', dict(MIN_NUMERIC_AXES=0))]
    rows = []
    for nm, ov in variants:
        P.update(base); P.update(ov)
        ok = [i for i, x in out.items() if not eligibility(x['e']) and x['key'] is not None]
        rows.append((nm, len(ok), sorted(ok, key=lambda i: -out[i]['key'])[:0]))
    P.update(base)
    return rows

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--v3', default='research/ranking_v3.json'); ap.add_argument('--metrics', default='research/metrics_v4_data.json'); ap.add_argument('--source-map', default='research/source_map.json')
    ap.add_argument('--out-json', default='research/ranking_v4.json'); ap.add_argument('--out-md', default='research/ranking_v4.md')
    a = ap.parse_args()
    v3 = json.load(open(a.v3)); metrics = json.load(open(a.metrics)); smap = json.load(open(a.source_map))
    out, ranked = run(v3, metrics, smap)
    # 참고(fallback) 점수
    fb = {}
    for i, x in out.items():
        r = fallback_axes(x['e'], x['v3_ph']['st'])
        cons = P['KEY_MIX'] * r['pt'] + (1 - P['KEY_MIX']) * r['mn'] if r['pt'] is not None else None
        N7 = sum(1 for k in AX_ALL if k != 'net' and r['axes'][k].get('status') == '확인')
        tier = 'A' if (N7 >= P['TIER_A_MIN_CONF'] and x['gate'] != 'FAIL') else ('B' if N7 == 2 else 'C')
        key = cons * x['gate_factor'] * x['risk'] * P['CONF_FACTOR'][tier] if cons is not None else None
        fb[i] = dict(key=key, pt=r['pt'], mn=r['mn'], mx=r['mx'], filled=r['filled'], E=r['E'])
    fbo = sorted([i for i in fb if fb[i]['key'] is not None], key=lambda i: -fb[i]['key'])
    for k, i in enumerate(fbo, 1): fb[i]['rank'] = k
    st, fails = collect_stats(metrics)
    sens = sensitivity(out)
    pending = sorted([x for x in out.values() if not x['ranked']], key=lambda x: x['v3_rank'])
    # 커버리지
    cov = collections.OrderedDict()
    for k in AX_ALL:
        ev = [i for i, x in out.items() if x['e']['axes'][k]['v'] is not None]
        ex = [i for i, x in out.items() if x['e']['axes'][k].get('excluded')]
        kinds = collections.Counter(out[i]['e']['axes'][k]['kind'] for i in ev)
        cov[k] = dict(evaluated=len(ev), excluded=len(ex), numeric=kinds.get('numeric', 0), judgment=kinds.get('judgment', 0))
    C = metrics['companies']
    def cnt(f): return sum(1 for c in C.values() if c.get('xbrl') and f(c['xbrl']))
    sub = collections.OrderedDict([('매출 성장(최근 YoY)', cnt(lambda m: m.get('growth_recent') is not None)), ('매출 3년 CAGR(2yr)', cnt(lambda m: m.get('growth_cagr2') is not None)),
        ('총마진 수준', cnt(lambda m: m.get('gm_level') is not None)), ('총마진 추이', cnt(lambda m: m.get('gm_trend_pp') is not None)), ('영업마진 수준', cnt(lambda m: m.get('om_level') is not None)),
        ('영업마진 추이', cnt(lambda m: m.get('om_trend_pp') is not None)), ('R&D 비중', cnt(lambda m: m.get('rd_intensity') is not None)), ('희석주식 증가율', cnt(lambda m: m.get('dil_shares_growth') is not None))])
    # 이상치
    anom = []
    for i, c in C.items():
        m = c.get('xbrl')
        if m:
            age = (TODAY - dt.date.fromisoformat(m['fy0']['end'])).days
            if age > P['STALE_DAYS']: anom.append((i, 'stale', 'XBRL 최신 연도 FY%s (%d일 전)·단위 %s — 점수 제외' % (m['fy0']['end'][:4], age, m['unit'])))
            if m.get('growth_recent') is not None and m['growth_recent'] > 5: anom.append((i, '기저효과', '최근 매출 성장 %.0f%%(기저 매출 작음) — 성장 하위 지표는 기저 매출 $10M 미만이면 제외' % (100 * m['growth_recent'])))
            if m.get('om_level') is not None and m['om_level'] < -3: anom.append((i, '극단 적자', '영업마진 %.0f%% — 정규화 하한으로 절단' % (100 * m['om_level'])))
            if m.get('dil_shares_growth') is not None and m['dil_shares_growth'] > 0.5: anom.append((i, '희석 급증', '희석 가중주식 %.0f%% 증가(IPO·전환 영향 가능) — 창업자 축 감점 최대 0.3로 제한' % (100 * m['dil_shares_growth'])))
    for i, x in out.items():
        for k in ('mono', 'sos', 'lead'):
            av = x['e']['axes'][k]
            if av['v'] is None: continue
            v3v = {'확인': 1.0, '부분확인': 0.5}.get(x['v3_ph']['st'].get(k), 0.0)
            if abs(av['v'] - v3v) >= 0.7 and x['v3_ph']['st'].get(k) in ('확인', '부분확인'):
                anom.append((i, '수치-판정 괴리', '%s: v4 수치 %.2f vs v3 판정 %s(%.1f)' % (AXN[k], av['v'], x['v3_ph']['st'].get(k), v3v)))
        ln = x['e']['axes']['lead']
        if ln['kind'] == 'numeric' if ln['v'] is not None else False:
            d = ln['detail']
            if d['top_pct'] < 0.5 and x['v3_ph']['st'].get('lead') == '확인': anom.append((i, 'Form 4 하한 한계', '%s 보유 %.2f%%(Form 4 직접·간접 보유 합) — v3는 창업자 \'확인\'. 옵션·미보고 클래스 제외라 과소 추정 가능' % (d['top_holder'], d['top_pct'])))
            if d['top_pct'] > 50: anom.append((i, '지분 과대', '%s %.0f%% — dual-class/분모 확인 필요' % (d['top_holder'], d['top_pct'])))
        rf = x['e']['axes']['sos'].get('risk_flag')
        if rf: anom.append((i, '집중 위험', rf))
    for i, x in out.items():
        if x['v3_rank'] <= 20 and not x['ranked']: anom.append((i, 'v3 상위→평가 대기', 'v3 %d위 → 평가 대기: %s' % (x['v3_rank'], '; '.join(x['missing']))))
    res = dict(params=P, collection_stats=st, failure_counts=fails, axis_coverage=cov, subcoverage=sub, sensitivity=[dict(name=n, ranked=c) for n, c, _ in sens],
               ranked=[i for i in [r['id'] for r in ranked]], pending=[x['id'] for x in pending], companies=out, fallback=fb, anomalies=[dict(id=i, kind=k, note=t) for i, k, t in anom])
    json.dump(res, open(a.out_json, 'w'), ensure_ascii=False, indent=1, default=float)
    write_md(a.out_md, out, ranked, pending, fb, st, fails, cov, sub, sens, anom, v3)
    print('ranked', len(ranked), 'pending', len(pending))

def write_md(path, out, ranked, pending, fb, st, fails, cov, sub, sens, anom, v3):
    L = []; A = L.append
    A('# 철학 v4 순위 — 수치 지표 + 출처 있는 판단 축 (평가 대기 분리)')
    A('')
    A('작성: 2026-10-03 (KST) · 오프라인 계산(기존 파일 미수정) · 재현: `research/tools/fetch_metrics_v4.py` → `research/tools/compute_ranking_v4.py`. 지표 정의: `research/metrics_v4.md`. 데이터: `research/metrics_v4_data.json`.')
    A('모든 임계·정규화·가중은 **[제안]**(근거 없는 추정)이며 사용자가 정할 값입니다.')
    A('')
    A('## 0. 요약')
    A('')
    A('| 항목 | 값 |'); A('|---|---|')
    A('| v3 대상 기업 | %d |' % len(out)); A('| **순위권(근거 충분)** | **%d** |' % len(ranked)); A('| **평가 대기** | **%d** |' % len(pending))
    A('| 진입 조건(기본값) | 평가 축 ≥ %d/8 · 가중 커버리지 ≥ %.0f%% · 확인 축 ≥ %d · 수치 지표 축(mono·sos·lead·gov) ≥ %d |' % (P['MIN_EVAL_AXES'], 100 * P['MIN_WEIGHT_COV'], P['MIN_CONFIRMED'], P['MIN_NUMERIC_AXES']))
    A('')
    A('## 1. 계산 규칙 (v4)')
    A('')
    A('- **8축**: 독점(mono)·비밀(secret)·SoS·창업자(lead)·패러다임(para)·AI·정부(gov)·네트워크(net). 가중은 v3와 동일 `mono25 secret20 sos15 lead15 para10 net10 ai5 gov0`(gov는 증명 게이트 영역이라 0 유지).')
    A('- **수치 축**(mono·sos·lead·gov)은 공개 데이터 지표로 0~1 값 산출. 데이터가 없으면 **0점이 아니라 \'미평가\'**(·). 수치 축 표시: 숫자만 = 수치, `j` = 출처 있는 수기 판정(창업자 축 대체), `f` = 참고용 v3 판정 대체(순위에 미사용).')
    A('- **판단 축**(secret·para·ai)은 v3 판정이 있고 `source_map.axis_sources`에 **출처 URL이 있을 때만** 점수: 확인+primary 출처=1.0, 확인(2차 출처만)·부분확인=0.5, 불리=0. 출처 없음/판정 미확인 → 미평가. secret은 할인 스크린 out/hold이면 분모 제외(ⓧ).')
    A('- **네트워크**: v3 N8/100 그대로(전 기업 평가).')
    A('- 철학 v4 `pt` = 평가된 축 가중평균(미평가 제외). 구간 `[mn–mx]` = 미평가 축을 0 / 1로 둔 하한/상한. 키 = (0.5·pt + 0.5·mn) × 증명 게이트 계수(v3 그대로) × critique 계수(v3 그대로) × 신뢰계수(A 1.0/B 0.9/C 0.8; A는 확인 ≥3 & 게이트 FAIL 아님). **증명 게이트는 v3 값을 그대로 유지**.')
    A('- **확인 N/8** = 확인 상태 축 수(수치 축은 값 ≥ %.2f, 판단 축은 확인+primary 출처). **평가 E/8** = 값이 있는 축 수.' % P['CONFIRM'])
    A('')
    A('## 2. 순위표 (근거 충분 %d사)' % len(ranked))
    A('')
    A('| 순위 | 기업 | 레이어 | 티어 | 철학 v4 [하한–상한] | 키 | 확인 N/8 (평가 E/8) | 독점 | 비밀 | SoS | 창업자 | 패러다임 | AI | 정부 | 네트 | 게이트 | v3 전체 순위 | v3 부분집합 순위→v4 |')
    A('|---:|---|---|---|---|---:|---|---|---|---|---|---|---|---|---|---|---:|---|')
    for x in ranked:
        e = x['e']; ax = e['axes']
        A('| %d | %s | %s | %s | %s [%s–%s] | %s | **%d/8** (%d/8) | %s | %s | %s | %s | %s | %s | %s | %s | %s | %d | %d→%d (%+d) |' % (x['rank_v4'], x['name'], x['layer'], x['tier'], fmt(e['pt']), fmt(e['mn']), fmt(e['mx']), fmt(x['key']), e['N'], e['E'], axcell(ax['mono']), axcell(ax['secret']), axcell(ax['sos']), axcell(ax['lead']), axcell(ax['para']), axcell(ax['ai']), axcell(ax['gov']), axcell(ax['net']), x['gate'], x['v3_rank'], x['v3_rank_in_subset'], x['rank_v4'], x['delta_subset']))
    A('')
    A('표기: `·` 미평가, `ⓧ` 분모 제외, `j` 수기 판정(출처 있음). 구간 폭이 넓을수록 미평가 축이 많아 불확실.')
    A('')
    A('### 2-1. v4 상위 15 (레이어 열 포함)')
    A('')
    A('| 순위 | 기업 | 레이어 | 상장 | 확인 N/8 | 키 | v3 순위 |'); A('|---:|---|---|---|---|---:|---:|')
    for x in ranked[:15]:
        A('| %d | %s | %s | %s | %d/8 | %s | %d |' % (x['rank_v4'], x['name'], x['layer'], '상장' if x['listed'] else '비상장', x['e']['N'], fmt(x['key']), x['v3_rank']))
    A('')
    A('## 3. 평가 대기 목록 (%d사) — 순위표와 분리, 0점 처리 안 함' % len(pending))
    A('')
    A('기준: 아래 조건 중 하나라도 못 채우면 평가 대기. \'참고 점수\'는 미평가 수치 축을 v3 수기 판정으로 채운 값으로, **순위가 아닌 맥락 정보**입니다(출처 미검증 판정 포함).')
    A('')
    A('| v3 순위 | 기업 | 레이어 | 상장 | 평가 E/8 | 확인 N/8 | 가중 커버리지 | 못 채운 조건 | 미평가 사유(축별) | 참고 점수(키·참고순위) |')
    A('|---:|---|---|---|---|---|---:|---|---|---|')
    for x in pending:
        e = x['e']; ax = e['axes']
        why = '; '.join('%s: %s' % (AXN[k], ax[k]['reason']) for k in ('mono', 'sos', 'lead', 'para', 'ai') if ax[k]['v'] is None and not ax[k].get('excluded') and ax[k].get('reason'))
        f = fb[x['id']]
        A('| %d | %s | %s | %s | %d/8 | %d/8 | %.0f%% | %s | %s | %s |' % (x['v3_rank'], x['name'], x['layer'], '상장' if x['listed'] else '비상장', e['E'], e['N'], 100 * e['cov'], '; '.join(x['missing']), why[:230], ('%s (#%s)' % (fmt(f['key']), f.get('rank', '-'))) if f['key'] is not None else '-'))
    A('')
    A('## 4. v3 대비 변화')
    A('')
    A('- v3는 76개 전부 순위. v4는 **%d사만 순위**, %d사는 평가 대기로 분리(**-%d**).' % (len(ranked), len(pending), len(pending)))
    top15 = [x for x in sorted(out.values(), key=lambda x: x['v3_rank'])[:15]]
    A('- v3 상위 15 중 v4 순위권: %d사 / 평가 대기: %d사 (%s).' % (sum(1 for x in top15 if x['ranked']), sum(1 for x in top15 if not x['ranked']), ', '.join(x['name'] for x in top15 if not x['ranked'])))
    A('- 순위권 내 이동은 v3 순위를 **같은 부분집합 안에서 재정렬**한 값과 비교(상대 이동만 보기 위함).')
    A('')
    A('### 4-1. 큰 변동 (부분집합 기준 |Δ| ≥ 4) 과 이유')
    A('')
    A('| 기업 | v3 부분집합 순위 → v4 | Δ | 가장 큰 축별 기여 차(가중 반영) |'); A('|---|---|---:|---|')
    for x in sorted(ranked, key=lambda x: -abs(x['delta_subset'])):
        if abs(x['delta_subset']) >= 4: A('| %s | %d → %d | %+d | %s |' % (x['name'], x['v3_rank_in_subset'], x['rank_v4'], x['delta_subset'], explain(x)))
    A('')
    A('## 5. 데이터 수집 통계'); A('')
    A('| 항목 | 건수 |'); A('|---|---:|')
    for k, v in st.items(): A('| %s | %d |' % (k, v))
    A('')
    A('실패·불가 사유 집계(기업 단위):'); A('')
    for k, v in sorted(fails.items(), key=lambda kv: -kv[1]): A('- %s — %d사' % (k, v))
    A('')
    A('## 6. 지표 커버리지'); A('')
    A('축별(76사 중):'); A('')
    A('| 축 | 평가됨 | (수치) | (출처 있는 판정) | 분모 제외 |'); A('|---|---:|---:|---:|---:|')
    for k in AX_ALL: A('| %s | %d | %d | %d | %d |' % (AXN[k], cov[k]['evaluated'], cov[k]['numeric'], cov[k]['judgment'], cov[k]['excluded']))
    A(''); A('XBRL 하위 지표(SEC 재무 산출 40사 중):'); A('')
    A('| 하위 지표 | 산출 사 |'); A('|---|---:|')
    for k, v in sub.items(): A('| %s | %d |' % (k, v))
    A('')
    A('## 7. 이상치·주의'); A('')
    for i, k, t in anom: A('- **%s** [%s] %s' % (out[i]['name'], k, t))
    A('')
    A('## 8. 임계값 민감도 (사용자가 정할 값)'); A('')
    A('| 시나리오 | 순위권 기업 수 |'); A('|---|---:|')
    for n, c, _ in sens: A('| %s | %d |' % (n, c))
    A('')
    A('사용자 결정 필요: ① 진입 조건 4개(평가 축 수·가중 커버리지·확인 축 수·수치 축 수) ② 수치 정규화 구간(`research/metrics_v4.md` §2) ③ 창업자 축에 Form 4 하한 proxy를 쓸지(옵션 미포함 한계) ④ 상업 고객 집중도를 점수가 아니라 위험 플래그로만 둘지 ⑤ 정부 계약 매칭 0건을 \'미평가\'로 둘지 ⑥ 비SEC(한국·대만·일본) 기업의 별도 수집원(DART 인증키 등).')
    A('')
    A('## 9. 한계'); A('')
    for t in ['SEC 미등록 기업 31사(비상장 18, 한국 10, 대만·일본·기관 각 1)는 재무 수치가 없어 대부분 평가 대기입니다. DART(한국)는 인증키가 필요해 자동 수집하지 않았습니다(추측 금지: 값을 만들지 않음).',
              '창업자 축은 Form 4 임원·이사 보유(최근 24개월·최대 70건)만 합산한 **하한 proxy**입니다. 옵션·미보고 클래스 보유가 빠져 창업자 주도 기업도 낮게 나올 수 있습니다(Palantir 등 이상치 참조).',
              '고객 집중도는 10-K 문장 정규식 추출(저신뢰)이며 상업 고객 집중은 점수에 쓰지 않고 위험 플래그만 둡니다.',
              'USAspending은 계약(A–D)만 합산하고 수신자명 매칭이 자동 질의에서는 엄격(오탐 방지)이라 누락 가능(예: 지주/자회사명 불일치). 0건은 미평가로 처리.',
              '판단 축 출처는 `axis_sources`의 URL 존재 여부만 확인했으며 URL 내용이 판정을 실제로 뒷받침하는지는 검증하지 않았습니다.',
              '네트워크 축(N8)·증명 게이트는 v3 값을 재사용했으므로 v4가 독립 재계산한 것이 아닙니다.',
              '순위는 투자 판단이 아닌 철학 정합도 점수의 오프라인 계산입니다.']: A('- ' + t)
    open(path, 'w').write('\n'.join(L) + '\n')

if __name__ == '__main__':
    main()
