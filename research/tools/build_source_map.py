#!/usr/bin/env python3
"""research/source_map.json 생성기 (읽기 전용 병합).
입력: src/data.js·lens_data.js (node로 덤프한 co_dump.json), research/x_handles.json, research/x_network.json,
      src/milestones.json, scripts/fetch_sec_snapshot.py(EXTRA), src/palantir_links.json, src/hub_links.json,
      cache/{url_verify,sec_lookup,naver_codes}.json (URL 검증·SEC·KRX 조회 결과 캐시)
출력: research/source_map.json, research/source_map.md
환경변수: ROOT(프로젝트 루트), CACHE(캐시 폴더), OUT(출력 폴더)
"""
import json,os,re,collections,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from urllib.parse import urlparse
ROOT=os.environ.get('ROOT',os.getcwd());CACHE=os.environ.get('CACHE',os.path.join(ROOT,'research/tools/cache'));OUT=os.environ.get('OUT',os.path.join(ROOT,'research'))
J=lambda p:json.load(open(p,encoding='utf8'))
co=J(CACHE+'/co_dump.json');sec=J(CACHE+'/sec_lookup.json');uv={x['id']:x for x in J(CACHE+'/url_verify.json')}
naver={o[0]:o for o in J(CACHE+'/naver_codes.json')}
xh=J(ROOT+'/research/x_handles.json')['handles'];xn=J(ROOT+'/research/x_network.json')
ms={c['id']:c for c in J(ROOT+'/src/milestones.json')['companies']}
pl=J(ROOT+'/src/palantir_links.json');hl=J(ROOT+'/src/hub_links.json')
extra_src=open(ROOT+'/scripts/fetch_sec_snapshot.py',encoding='utf8').read()
EXTRA={m.group(1):int(m.group(3)) for m in re.finditer(r'"(\w+)": \("(\w+)", (\d+)\)',extra_src)}
WEBEV=json.load(open(CACHE+'/web_evidence.json')) if os.path.exists(CACHE+'/web_evidence.json') else {}
TWO=('co.kr','or.kr','co.uk','com.tw','co.jp','com.cn')
def rd(host):
    host=(host or '').lower().split(':')[0];p=host.split('.')
    if len(p)>=3 and '.'.join(p[-2:]) in TWO:return '.'.join(p[-3:])
    return '.'.join(p[-2:]) if len(p)>=2 else host
PRIMARY_HOSTS=('sec.gov','usaspending.gov','nih.gov','clinicaltrials.gov','fda.gov','nature.com','science.org','dart.fss.or.kr','krx.co.kr','federalregister.gov','congress.gov','whitehouse.gov','defense.gov','war.gov','nasa.gov','energy.gov','darpa.mil','af.mil','army.mil','navy.mil','sam.gov','fpds.gov','uspto.gov','justice.gov','commerce.gov','esa.int')
WIRES=('businesswire.com','prnewswire.com','globenewswire.com','accesswire.com','newsfile.corp')
SOCIAL=('x.com','twitter.com')
def grade(url,own):
    h=urlparse(url).netloc.lower();d=rd(h)
    if d in SOCIAL:return 'signal','social'
    if d in own:return 'primary','company_site'
    if d.endswith('.gov') or d.endswith('.mil') or d in PRIMARY_HOSTS:return 'primary','government_or_regulator_or_journal'
    if d in WIRES:return 'primary','company_press_release_wire'
    return 'secondary','media_or_other'
# 기존 대시보드 URL 모으기 (회사별)
dash_urls=collections.defaultdict(set)
for c in co:
    for u in c['src']:dash_urls[c['id']].add(u)
    for k,v in c['axis'].items():
        for u in v:dash_urls[c['id']].add(u)
for cid,m in ms.items():
    for it in m.get('items',[]):
        for k in('url','actual_url'):
            if it.get(k):dash_urls[cid].add(it[k])
for k in ('connections',):
    for x in pl.get(k,[]):
        if x.get('in_graph_id') and x.get('evidence_url'):dash_urls[x['in_graph_id']].add(x['evidence_url'])
for h in hl['hubs']:
    for x in h['connections']:
        if x.get('in_graph_id') and x.get('evidence_url'):dash_urls[x['in_graph_id']].add(x['evidence_url'])
NEWS_RX=re.compile(r'/(newsroom|news-releases?|press(room|-releases?)?|blog|media|news)(/|$)',re.I)
KR={'samsung':[('005930','삼성전자')],'skh':[('000660','SK하이닉스')],'hd':[('329180','HD현대중공업'),('267250','HD현대')],'naver':[('035420','NAVER')],'lges':[('373220','LG에너지솔루션')],'hyundai':[('005380','현대차')],'lgcns':[('064400','LG씨엔에스')],'kt':[('030200','KT')],'rotem':[('064350','현대로템')],'kal':[('003490','대한항공')]}
NK={}
for k,c,name,*_ in J(CACHE+'/naver_codes.json'):NK[c]=name
LISTING={'foxconn':('TW','TWSE 2317'),'panasonic':('JP','TSE 6752'),'nasa':('agency',None)}
def web_override(cid,part):
    return (WEBEV.get(cid) or {}).get(part)
sm=[]
for c in co:
    cid=c['id'];tk=(c['tk'] or '').strip();s=sec[cid];gaps=[]
    # --- listing
    if cid in KR:lt={'type':'KR','exchange':'KRX(KOSPI)','tickers':[{'code':a,'krx_short_name':NK.get(a),'krx_name_verified_via':'m.stock.naver.com basic API 2026-10-03'} for a,_ in KR[cid]]}
    elif cid in LISTING:lt={'type':LISTING[cid][0],'exchange':LISTING[cid][1],'tickers':[{'code':tk or None}]}
    elif tk=='비상장':lt={'type':'private','exchange':None,'tickers':[]}
    else:lt={'type':'US' if re.fullmatch(r'[A-Z]{1,5}',tk) else 'unknown','exchange':'US (NASDAQ/NYSE, SEC 등록)','tickers':[{'code':tk}]}
    own=set()
    # --- official urls
    off={'home':None,'ir':None,'newsroom':None}
    u=uv.get(cid,{})
    for part in('home','ir'):
        v=u.get(part)
        if not v:continue
        wo=web_override(cid,part)
        if v['verdict']=='verified':
            off[part]={'url':v['final'] if part=='ir' or cid in('hyundai',) else v['url'],'grade':'primary','verified_by':['http_fetch_title_match'],'checked':'2026-10-03','page_title':v.get('title')}
        elif wo:
            off[part]={'url':wo['url'],'grade':'primary','verified_by':[wo['by']],'checked':'2026-10-03','page_title':wo.get('note')}
        elif v['verdict']=='reachable_nomatch' and v.get('status') and v['status']<300 and any(t.lower().replace(' ','') in rd(urlparse(v['final']).netloc) for t in __import__('candidates').C[cid][2]):
            off[part]={'url':v['url'],'grade':'primary','verified_by':['http_2xx_brand_in_domain(제목 확인 불가·약한 근거)'],'checked':'2026-10-03','page_title':v.get('title')}
        elif rd(urlparse(v['url']).netloc) in {rd(urlparse(x).netloc) for x in dash_urls[cid]}:
            off[part]={'url':v['url'],'grade':'primary','verified_by':['seen_in_dashboard_sources(도메인 일치, fetch 검증 실패: %s)'%(v.get('err') or v.get('status'))],'checked':None,'page_title':None}
        else:
            gaps.append('official.%s: 후보 %s 는 %s(%s) — 자동 검증 실패, 값 비움'%(part,v['url'],v['verdict'],v.get('err') or v.get('status')))
    for part in('home','ir'):
        if off[part]:own.add(rd(urlparse(off[part]['url']).netloc))
    # 후보가 없는 ir은 gap
    if not off['ir'] and not any('official.ir' in g for g in gaps):
        gaps.append('official.ir: 비상장/IR 사이트 없음 또는 미조사' if lt['type'] in('private','agency') else 'official.ir: 미확인')
    if not off['home'] and not any('official.home' in g for g in gaps):gaps.append('official.home: 미확인')
    # 대시보드 기존 URL 중 자사 도메인 뉴스룸
    for url in sorted(dash_urls[cid]):
        d=rd(urlparse(url).netloc)
        if d in own and NEWS_RX.search(urlparse(url).path) and not off['newsroom']:
            off['newsroom']={'url':url,'grade':'primary','verified_by':['seen_in_dashboard_sources'],'checked':None,'page_title':None}
    # --- filings
    f={'sec':None,'dart':None,'other':None}
    if s['cik']:
        sub=s.get('submissions') or {}
        f['sec']={'cik':s['cik'],'cik_source':s['how'],'sec_entity_name':sub.get('name'),'edgar':'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=%010d&type=&dateb=&owner=include&count=40'%s['cik'],'submissions_api':'https://data.sec.gov/submissions/CIK%010d.json'%s['cik'],'grade':'primary','forms_seen':[x for x in (sub.get('forms') or []) if x in('10-K','10-Q','8-K','20-F','6-K','S-1','424B4','13F-HR','SC 13D','SC 13G','SCHEDULE 13G','SCHEDULE 13D','4','DEF 14A')]}
        if cid in EXTRA and str(EXTRA[cid])!=str(s['cik']):gaps.append('불일치: fetch_sec_snapshot.py EXTRA[%s]=%s ≠ 채택 CIK %s (%s) — milestones.auto_sources 값을 우선함'%(cid,EXTRA[cid],s['cik'],s['how']))
    elif lt['type']=='US':gaps.append('filings.sec: CIK 조회 실패(티커 %s)'%tk)
    elif lt['type']=='private':gaps.append('filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행)')
    if cid in KR:
        f['dart']={'entities':[{'stock_code':a,'krx_short_name':NK.get(a),'dart_corp_name':None,'dart_corp_code':None} for a,_ in KR[cid]],'grade':'primary','search_hint':'https://dart.fss.or.kr 에서 종목코드로 조회','note':'DART corp_code(8자리)는 OpenDART API 키(corpCode.xml)가 필요해 채우지 못함'}
        gaps.append('filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인')
    if cid=='foxconn':gaps.append('filings.other: 대만 상장(2317) — TWSE/MOPS 공시 출처 미정의')
    if cid=='panasonic':gaps.append('filings.other: 도쿄 상장(6752) — TDnet/EDINET 출처 미정의')
    if cid=='nasa':gaps.append('NASA는 기업이 아닌 정부기관 — 기업 점수 대상인지 재검토 필요')
    if lt['type']=='US' and s['cik'] and (s.get('submissions') or {}).get('name'):
        norm=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
        sn=norm(s['submissions']['name']);toks=[norm(t) for t in re.split(r'[\s()/·,.]+',c['name']) if len(norm(t))>=3]
        if not any(t in sn for t in toks):gaps.append('확인필요: 이름 불일치 가능 — 대시보드 "%s" vs SEC "%s" (SpaceX 등은 법인명이 달라 정상일 수 있음)'%(c['name'],s['submissions']['name']))
    # --- gov
    ma=(ms.get(cid) or {}).get('auto_sources') or {}
    gov={'usaspending_recipient_queries':ma.get('usaspending') or [],'usaspending_search':'https://www.usaspending.gov/search' if lt['type']!='KR' else None,'grade':'primary','dashboard_gov_stage':None}
    # --- x
    xnode=xn['nodes'].get(cid) or {}
    h=xh.get(cid) if cid in xh else None
    xu=xnode.get('username')
    xconf=xnode.get('confidence')
    if xu and h and xu.lower()!=h.lower():gaps.append('불일치: x_handles.json=@%s ≠ x_network.json=@%s'%(h,xu))
    x={'handle':xu if xconf in('high','medium') else None,'confidence':xconf or 'unchecked','user_id':xnode.get('id') if xconf in('high','medium') else None,'followers':xnode.get('followers') if xconf in('high','medium') else None,'account_verified_flag':xnode.get('verified'),'note':xnode.get('note'),'posts_collected':cid in xn['posts'],'posts_snapshot':'research/x_network.json (2026-10-02)','grade':'signal','handles_json_guess':h}
    if not x['handle']:gaps.append('x.handle: 미확인 — %s'%(xnode.get('note') or '매칭 없음'))
    # --- sources & axis
    allu={}
    for url in sorted(dash_urls[cid]):
        g,kind=grade(url,own)
        allu[url]={'url':url,'grade':g,'kind':kind}
    srcs=list(allu.values())
    if not c['src']:gaps.append('data.js src[] 비어 있음')
    ax={}
    first=c['src'][:1]
    ax['mono']=[ {**allu[u]} for u in first if u in allu]
    ax['order']=[ {**allu[u]} for u in first if u in allu]
    ax['sos']=[ {**allu[u]} for u in first if u in allu]
    ax['para']=[ {**allu[u]} for u in first if u in allu]
    for k,key in(('gov','gov'),('secret','secret'),('lead','lead'),('ai','ai')):ax[k]=[allu[u] for u in c['axis'][key] if u in allu]
    ax['leaders_wiki_etc']=[allu[u] for u in c['axis']['leaders'] if u in allu]
    for k in('gov','secret','lead','ai'):
        if c['has'][{'gov':'gov','secret':'secret','lead':'lead','ai':'ai'}[k]] and not ax[k]:gaps.append('axis_sources.%s: 판정 칸은 있으나 src 없음'%k)
    # --- status
    m=ms.get(cid)
    has_any=c['has']['gov'] or c['has']['para'] or c['has']['lead']
    status={'score_state':c['st'],'report_score':c['sc'],'axis_tables_present':c['has'],'milestones':(m.get('coverage') if m else 'no_entry'),'milestones_last_checked':(m or {}).get('last_checked'),'milestones_items':len((m or {}).get('items',[])),'needs_reresearch':(m or {}).get('needs_reresearch',False),'any_axis_evidence':bool(has_any)}
    if c['st']=='none':gaps.append('status: 리포트 점수 미산정(sc=null)')
    if not m:gaps.append('milestones: 항목 없음')
    elif m.get('coverage')=='not_researched':gaps.append('milestones: not_researched')
    if not has_any:gaps.append('axis: GOVD·PARA·FOUNDER 근거 전무')
    sm.append({'id':cid,'name':c['name'],'category':c['cat'],'listing':lt,'official':off,'filings':f,'gov':gov,'x':x,'sources':srcs,'axis_sources':ax,'status':status,'gaps':gaps})
meta={'schema_version':1,'generated':'2026-10-03','generated_by':'research/tools/build_source_map.py (병합 스크립트)','count':len(sm),
 'grades':{'primary':'기업/정부/규제기관/학술지 원문, 기업 발행 보도자료(wire 포함)','secondary':'언론·위키·집계 사이트 등 2차 출처','signal':'X 등 소셜: 점수·철학 칸의 근거로 쓰지 않는 신호'},
 'rules':['URL은 (a) HTTP fetch로 응답과 사명 일치 확인, (b) WebFetch/WebSearch로 확인, (c) 기존 대시보드 데이터에서 추출 중 하나에 해당할 때만 채움. 아니면 null + gaps.','X 크레딧 사용 없음(기존 스냅샷 재사용).','철학 8축 판정은 소스 맵이 아니라 1차 출처로 수동 입력(기존 규칙 유지).'],
 'verification_cache':'research/tools/cache/*.json','merged_inputs':['research/x_handles.json','research/x_network.json','src/milestones.json(auto_sources)','scripts/fetch_sec_snapshot.py(EXTRA)','src/data.js(src)','src/lens_data.js(axis src)','src/palantir_links.json','src/hub_links.json']}
json.dump({'meta':meta,'companies':sm},open(OUT+'/source_map.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
# ---- 커버리지 통계
n=len(sm)
def cnt(f):return sum(1 for e in sm if f(e))
stats=collections.OrderedDict()
stats['official.home']=cnt(lambda e:e['official']['home'])
stats['official.ir']=cnt(lambda e:e['official']['ir'])
stats['official.newsroom']=cnt(lambda e:e['official']['newsroom'])
stats['filings.sec(CIK)']=cnt(lambda e:e['filings']['sec'])
stats['filings.dart(종목코드; corp_code는 0)']=cnt(lambda e:e['filings']['dart'])
stats['gov.usaspending 질의명']=cnt(lambda e:e['gov']['usaspending_recipient_queries'])
stats['x.handle(high/medium)']=cnt(lambda e:e['x']['handle'])
stats['x.posts_collected']=cnt(lambda e:e['x']['posts_collected'])
stats['sources[] ≥1']=cnt(lambda e:e['sources'])
stats['sources에 primary ≥1']=cnt(lambda e:any(s['grade']=='primary' for s in e['sources']))
for k in('mono','gov','secret','para','lead','ai'):stats['axis_sources.'+k]=cnt(lambda e,k=k:e['axis_sources'][k])
stats['milestones researched']=cnt(lambda e:e['status']['milestones']=='researched')
stats['sc 산정(st!=none)']=cnt(lambda e:e['status']['score_state']!='none')
miss=lambda f:[e['id'] for e in sm if not f(e)]
priv=lambda e:e['listing']['type']=='private'
lines=['# 소스 맵 요약 (research/source_map.json)','','생성: 2026-10-03 · 76개 `CO` 전부 포함 · 병합 스크립트 `research/tools/build_source_map.py`','',
'## 신뢰 등급','- **primary**: 기업·정부·규제기관·학술지 원문, 기업 발행 보도자료(wire 포함)','- **secondary**: 언론·위키·집계 사이트','- **signal**: X 등 소셜 (점수 근거 아님)','',
'## 채움 통계 (76개 기준)','','| 필드 | 채움 | 비율 |','|---|---|---|']
for k,v in stats.items():lines.append('| %s | %d/%d | %d%% |'%(k,v,n,round(v/n*100)))
lines+=['','## 유형별','']
tc=collections.Counter(e['listing']['type'] for e in sm);lines.append('상장/비상장: '+', '.join('%s %d'%(k,v) for k,v in tc.items()))
pub=[e for e in sm if e['listing']['type'] not in('private','agency')]
lines.append('')
lines.append('상장사(%d) 중 home %d · IR %d · SEC/DART 공시 %d'%(len(pub),sum(1 for e in pub if e['official']['home']),sum(1 for e in pub if e['official']['ir']),sum(1 for e in pub if e['filings']['sec'] or e['filings']['dart'])))
lines+=['','## 누락 기업 리스트','']
def L(title,ids):lines.append('- **%s (%d)**: %s'%(title,len(ids),', '.join(ids) if ids else '없음'))
L('official.home 없음',miss(lambda e:e['official']['home']))
L('상장사인데 official.ir 없음',[e['id'] for e in pub if not e['official']['ir']])
L('상장사인데 공시(SEC/DART) 출처 없음',[e['id'] for e in pub if not(e['filings']['sec'] or e['filings']['dart'])])
L('X 핸들 미확인',miss(lambda e:e['x']['handle']))
L('sources[] 비어 있음',miss(lambda e:e['sources']))
L('primary 출처 0건',miss(lambda e:any(s['grade']=='primary' for s in e['sources'])))
L('milestones 미조사/없음',miss(lambda e:e['status']['milestones']=='researched'))
L('축 근거(GOVD·PARA·FOUNDER) 전무',miss(lambda e:e['status']['any_axis_evidence']))
lines+=['','## 알려진 불일치/주의','']
for e in sm:
    for g in e['gaps']:
        if g.startswith(('불일치','확인필요')):lines.append('- `%s`: %s'%(e['id'],g))
lines+=['','## 기업별 gaps (전체)','','| id | gaps |','|---|---|']
for e in sm:lines.append('| %s | %s |'%(e['id'],' ; '.join(g.replace('|','/') for g in e['gaps']) or '-'))
open(OUT+'/source_map.md','w',encoding='utf8').write('\n'.join(lines)+'\n')
print(json.dumps(stats,ensure_ascii=False,indent=1))
for t in('official.home','official.ir'):pass
print('home missing',miss(lambda e:e['official']['home']))
print('ir missing (pub)',[e['id'] for e in pub if not e['official']['ir']])
print('x missing',miss(lambda e:e['x']['handle']))
