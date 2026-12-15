import os
ROOT=os.environ.get('ROOT',os.getcwd());CACHE=os.environ.get('CACHE',ROOT+'/research/tools/cache')
import json,re,sys,concurrent.futures as cf,urllib.request,urllib.error,ssl
sys.path.insert(0,'.')
from candidates import C
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
ctx=ssl.create_default_context()
def fetch(u):
    r={'url':u,'status':None,'final':None,'title':None,'ok':False,'err':None}
    try:
        req=urllib.request.Request(u,headers={'User-Agent':UA,'Accept':'text/html,*/*','Accept-Language':'en,ko;q=0.8'})
        with urllib.request.urlopen(req,timeout=35,context=ctx) as resp:
            r['status']=resp.status;r['final']=resp.geturl()
            b=resp.read(300000).decode('utf-8','ignore')
            m=re.search(r'<title[^>]*>(.*?)</title>',b,re.S|re.I);r['title']=re.sub(r'\s+',' ',m.group(1)).strip()[:120] if m else None
            og=re.search(r'property=["\']og:site_name["\'][^>]*content=["\']([^"\']+)',b,re.I)
            r['og']=og.group(1) if og else None
            r['head']=re.sub(r'<[^>]+>',' ',b)[:1500].lower()
    except urllib.error.HTTPError as e:
        r['status']=e.code;r['err']='HTTP %s'%e.code
    except Exception as e:
        r['err']=str(e)[:100]
    return r
def check(item):
    k,(home,ir,tok)=item
    out={'id':k}
    for name,u in (('home',home),('ir',ir)):
        if not u: out[name]=None;continue
        r=fetch(u)
        hay=((r.get('title') or '')+' '+(r.get('og') or '')).lower()
        match=any(t.lower() in hay for t in tok) or any(t.lower() in (r.get('head') or '') for t in tok)
        r['name_match']=match
        r['verdict']='verified' if (r['status'] and r['status']<300 and match) else ('reachable_nomatch' if r['status'] and r['status']<300 else ('blocked' if r['status'] in (401,403,429,999) else 'unreachable'))
        r.pop('head',None)
        out[name]=r
    return out
with cf.ThreadPoolExecutor(12) as ex: res=list(ex.map(check,C.items()))
json.dump(res,open(CACHE+'/url_verify.json','w'),ensure_ascii=False,indent=1)
import collections
for part in ('home','ir'):
    print(part,collections.Counter((x[part] or {}).get('verdict','none') for x in res))
for x in res:
    for part in ('home','ir'):
        v=x[part]
        if v and v['verdict']!='verified': print(x['id'],part,v['verdict'],v['status'],v['err'],v['final'],(v['title'] or '')[:60])
