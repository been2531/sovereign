import os
ROOT=os.environ.get('ROOT',os.getcwd());CACHE=os.environ.get('CACHE',ROOT+'/research/tools/cache')
import json,re,subprocess,concurrent.futures as cf,sys
sys.path.insert(0,'.')
from candidates import C
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
res=json.load(open(CACHE+'/url_verify.json'))
def run(u):
    try:
        p=subprocess.run(['curl','-sL','-m','40','--max-filesize','2000000','-A',UA,'-H','Accept-Language: en,ko;q=0.8','-w','\n__CODE__%{http_code} %{url_effective}','--compressed',u],capture_output=True,timeout=60)
        out=p.stdout.decode('utf-8','ignore')
        body,_,tail=out.rpartition('\n__CODE__');code,_,eff=tail.partition(' ')
        return int(code or 0),eff.strip(),body
    except Exception as e:return 0,u,''
jobs=[]
for x in res:
    for part in('home','ir'):
        v=x[part]
        if v and v['verdict']!='verified':jobs.append((x['id'],part))
def go(j):
    cid,part=j;x=next(r for r in res if r['id']==cid);v=x[part];tok=C[cid][2]
    code,eff,body=run(v['url'])
    m=re.search(r'<title[^>]*>(.*?)</title>',body,re.S|re.I);title=re.sub(r'\s+',' ',m.group(1)).strip()[:120] if m else None
    low=body.lower()
    match=any(t.lower() in low[:400000] for t in tok)
    return cid,part,code,eff,title,match,len(body)
with cf.ThreadPoolExecutor(4) as ex:
    for cid,part,code,eff,title,match,n in ex.map(go,jobs):
        x=next(r for r in res if r['id']==cid);v=x[part]
        print(cid,part,code,eff[:60],(title or '')[:50],match,n)
        if 200<=code<300 and match and n>2000:
            v.update({'verdict':'verified','status':code,'final':eff,'title':title or v.get('title'),'name_match':True,'verified_by_curl':True})
json.dump(res,open(CACHE+'/url_verify.json','w'),ensure_ascii=False,indent=1)
import collections
for part in('home','ir'):print(part,collections.Counter((x[part] or {}).get('verdict','none') for x in res))
