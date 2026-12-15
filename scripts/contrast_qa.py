#!/usr/bin/env python3
"""대비(WCAG AA) QA: 모든 뷰·렌즈·드로어 상태에서 보이는 텍스트의 전경색과 실제 렌더된 배경색(텍스트를 투명화한
캡처의 중앙값 픽셀)으로 대비비를 계산한다. 일반 텍스트 4.5:1, 큰 텍스트(>=24px 또는 >=18.66px 굵게) 3:1.
사용: python3 scripts/contrast_qa.py [dark|light|both]   결과: docs/contrast-qa.json (gitignore)
환경변수: CHROME(선택), W/H(기본 1440x900)"""
import sys,os,json,io,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
import textfit_qa as T
from PIL import Image
import numpy as np
ROOT=T.ROOT
COLLECT=r'''()=>{
 const out=[];
 const vis=(e)=>{const s=getComputedStyle(e);return !(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)};
 const op=e=>{let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement){o*=+getComputedStyle(x).opacity}return o};
 const sel=e=>{let s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;if(e.classList&&e.classList.length)s+='.'+[...e.classList].slice(0,2).join('.');return s};
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;
 while((n=walker.nextNode())){
  const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;
  const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT|OPTION)$/.test(p.tagName))continue;
  if(!vis(p)||p.closest('button:disabled,[disabled],[aria-disabled="true"]'))continue;
  let hid=false;for(let x=p;x&&x!==document.body;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden'){hid=true;break}}
  if(hid)continue;
  const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();
  if(b.width<2||b.height<2||b.bottom<0||b.right<0||b.top>innerHeight||b.left>innerWidth)continue;
  // 가려진 요소(다른 요소가 위에 있음) 제외: 중앙점 hit-test
  const cx=Math.min(innerWidth-1,Math.max(0,b.left+b.width/2)),cy=Math.min(innerHeight-1,Math.max(0,b.top+b.height/2));
  const top=document.elementFromPoint(cx,cy);if(top&&top!==p&&!p.contains(top)&&!top.contains(p))continue;
  const s=getComputedStyle(p);const isSvg=p instanceof SVGElement;
  const col=isSvg?s.fill:s.color;
  if(op(p)<0.5)continue;
  out.push({t:t.slice(0,24),sel:sel(p),par:p.parentElement?sel(p.parentElement):'',col,op:op(p),fs:parseFloat(s.fontSize),fw:+s.fontWeight||400,
    r:[b.left,b.top,b.right,b.bottom],svg:isSvg});
 }
 return out;
}'''
HIDE='''*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}
svg text,svg tspan{fill:transparent!important;stroke:transparent!important;paint-order:normal!important}
*::placeholder{color:transparent!important}'''
def lin(v):
    v=v/255.0;return v/12.92 if v<=0.03928 else ((v+0.055)/1.055)**2.4
def Y(c):return 0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2])
def cr(a,b):
    la,lb=Y(a),Y(b);
    if la<lb:la,lb=lb,la
    return (la+.05)/(lb+.05)
import re
def parse(c):
    m=re.findall(r'[\d.]+',c)
    if len(m)<3:return None
    a=float(m[3]) if len(m)>3 else 1.0
    return [float(m[0]),float(m[1]),float(m[2])],a
def run(theme,W,H,only=None):
    res=[]
    with sync_playwright() as p:
        kw={}
        ch=os.environ.get('CHROME')
        if ch:kw['executable_path']=ch
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],**kw)
        ctx=b.new_context(viewport={'width':W,'height':H},color_scheme=theme)
        ctx.add_init_script(f"try{{localStorage.setItem('tn-theme','{theme}')}}catch(e){{}}")
        pg=ctx.new_page();errs=[]
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
        pg.route('**/api/quotes**',lambda r:r.fulfill(status=200,content_type='application/json',body='{}'))
        pg.goto(T.URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(700)
        for name,act in T.STEPS:
            if W<1000: pass
            try:pg.evaluate(act)
            except Exception as ex:print('STEP FAIL',name,str(ex)[:80]);continue
            pg.wait_for_timeout(900)
            items=pg.evaluate(COLLECT)
            if not items:continue
            h=pg.add_style_tag(content=HIDE);pg.wait_for_timeout(120)
            img=np.array(Image.open(io.BytesIO(pg.screenshot())).convert('RGB')).astype(int)
            pg.evaluate("(h)=>h.remove()",h)
            for it in items:
                x0,y0,x1,y1=[int(round(v)) for v in it['r']]
                x0=max(0,x0);y0=max(0,y0);x1=min(W,x1);y1=min(H,y1)
                if x1-x0<2 or y1-y0<2:continue
                reg=img[y0:y1,x0:x1].reshape(-1,3)
                # 배경 = 영역 내 최빈색
                vals,cnt=np.unique(reg,axis=0,return_counts=True);bg=vals[cnt.argmax()].tolist()
                pc=parse(it['col'])
                if not pc:continue
                fg,a=pc;a*=it['op']
                if a<0.05:continue
                fgc=[fg[i]*a+bg[i]*(1-a) for i in range(3)]
                ratio=cr(fgc,bg)
                large=it['fs']>=24 or (it['fs']>=18.66 and it['fw']>=700)
                need=3.0 if large else 4.5
                if ratio<need:
                    res.append({'step':name,'t':it['t'],'sel':it['sel'],'par':it['par'],'ratio':round(ratio,2),'need':need,'fg':[round(v) for v in fgc],'bg':bg,'fs':it['fs']})
        b.close()
    return res,errs
if __name__=='__main__':
    which=sys.argv[1] if len(sys.argv)>1 else 'both'
    W=int(os.environ.get('W',1440));H=int(os.environ.get('H',900))
    out={}
    for th in (['dark','light'] if which=='both' else [which]):
        r,e=run(th,W,H)
        out[th]={'fails':r,'console_errors':e}
        grp=collections.OrderedDict()
        for f in r:
            k=(f['sel'],f['par'])
            grp.setdefault(k,[]).append(f)
        print(f'== {th}: {len(r)} 실패, {len(grp)} 그룹')
        for k,v in sorted(grp.items(),key=lambda kv:min(x['ratio'] for x in kv[1]))[:70]:
            f=v[0];print(f"  {min(x['ratio'] for x in v):>5} (<{f['need']}) x{len(v)} {k[0]} < {k[1]}  '{f['t']}'  fg{f['fg']} bg{f['bg']} step={f['step']}")
    json.dump(out,open(os.path.join(ROOT,'docs','contrast-qa.json'),'w'),ensure_ascii=False,indent=1)
