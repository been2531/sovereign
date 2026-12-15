import os
ROOT=os.environ.get('ROOT',os.getcwd());CACHE=os.environ.get('CACHE',ROOT+'/research/tools/cache')
import json,re,time,urllib.request,concurrent.futures as cf
UA={'User-Agent':'thiel-network-dashboard research local@example.com','Accept-Encoding':'identity'}
co=json.load(open(CACHE+'/co_dump.json'))
tk=json.load(open(CACHE+'/sec_tickers.json'))
bytk={}
for v in tk.values(): bytk.setdefault(v['ticker'].upper(),v)
ms={c['id']:(c.get('auto_sources') or {}).get('cik') for c in json.load(open(ROOT+'/src/milestones.json'))['companies']}
src=open(ROOT+'/scripts/fetch_sec_snapshot.py',encoding='utf8').read()
extra={m.group(1):m.group(3) for m in re.finditer(r'"(\w+)": \("(\w+)", (\d+)\)',src)}
res={}
for c in co:
    cid=c['id'];t=(c['tk'] or '').strip()
    cik=None;how=None
    if ms.get(cid):cik=int(ms[cid]);how='milestones.auto_sources'
    elif cid in extra:cik=int(extra[cid]);how='fetch_sec_snapshot.py EXTRA'
    elif re.fullmatch(r'[A-Z]{1,5}',t) and t in bytk:cik=bytk[t]['cik_str'];how='sec company_tickers.json (ticker match)'
    res[cid]={'cik':cik,'how':how,'ticker':t,'sec_title':bytk[t]['title'] if (how and 'company_tickers' in how) else None}
def sub(cid):
    cik=res[cid]['cik']
    if not cik:return cid,None
    try:
        req=urllib.request.Request('https://data.sec.gov/submissions/CIK%010d.json'%cik,headers=UA)
        d=json.loads(urllib.request.urlopen(req,timeout=25).read())
        time.sleep(0.15)
        return cid,{'name':d.get('name'),'website':d.get('website') or None,'investorWebsite':d.get('investorWebsite') or None,'forms':sorted(set(d['filings']['recent']['form']))[:40],'sic':d.get('sicDescription'),'fy':d.get('fiscalYearEnd'),'tickers':d.get('tickers'),'exchanges':d.get('exchanges')}
    except Exception as e:
        return cid,{'error':str(e)[:80]}
with cf.ThreadPoolExecutor(4) as ex:
    for cid,s in ex.map(sub,[c['id'] for c in co]): res[cid]['submissions']=s
json.dump(res,open(CACHE+'/sec_lookup.json','w'),ensure_ascii=False,indent=1)
n=[k for k,v in res.items() if v['cik']];print('cik',len(n))
for k,v in res.items():
    if v['how'] and 'company_tickers' in v['how']: print(k,v['ticker'],v['cik'],v['sec_title'],(v['submissions'] or {}).get('name'))
print('no cik:',[ (k,v['ticker']) for k,v in res.items() if not v['cik']])
print('website fields:',sum(1 for v in res.values() if (v['submissions'] or {}).get('website')),'investor',sum(1 for v in res.values() if (v['submissions'] or {}).get('investorWebsite')))
