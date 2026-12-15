#!/usr/bin/env python3
"""텍스트 맞춤 QA: 여러 뷰포트에서 모든 뷰·렌즈·드로어를 돌며
overflow/clipping, 의도하지 않은 줄바꿈, 뷰포트 밖 요소, 겹침, 페이지 스크롤, 콘솔 에러를 검사한다.
사용: python3 scripts/textfit_qa.py  (playwright 필요)  결과: docs/textfit-qa.json
환경변수: CHROME(선택, 없으면 playwright 기본 chromium) · THEMES=dark,light · SIZES=1280x800,1440x900,1920x1080"""
import sys,json,os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL='file://'+ROOT+'/index.html'
CHROME=os.environ.get('CHROME')
THEMES=[t for t in os.environ.get('THEMES','dark,light').split(',') if t]
JS=r'''()=>{
 const vw=innerWidth,vh=innerHeight,out=[];
 const vis=e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
 const sel='button,.chip,.tag,.pill,.ev,.res,.ochip,.stg,.srow .nm,.crow .t b,.crow .t small,.tabs button,.seg button,.stab button,th,td,h1,h2,h3,h4,h5,.eyebrow,.sub,.d-tk,.d-cat,.kpi,.fact,.ti,.t3,.sc-row span,.ev-row span,.wrow span,.lensnote,.ghint,.legend span,.lens span,.tip *,.sres *,.trail button,.mb *,.note *,.card *,.verdict,.kv span,.kv b,.flag,.d-sec p,.d-sec li,.pside-b *,.psum,label,.pn-blk *,.nchip,.pn-t *';
 const els=[...document.querySelectorAll(sel)].filter(vis);
 const id=e=>{let s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;if(e.className&&typeof e.className==='string')s+='.'+e.className.trim().split(/\s+/).slice(0,2).join('.');return s+' "'+(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,28)+'"'};
 for(const e of els){
  if(e.closest('svg'))continue;
  const s=getComputedStyle(e),r=e.getBoundingClientRect();
  // 1) horizontal clipping/overflow
  if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0){
    const ell=s.textOverflow==='ellipsis';
    const ok=(s.overflowX==='auto'||s.overflowX==='scroll')||(ell&&(e.title||e.closest('[title]')));
    if(!ok)out.push({k:ell?'ellipsis-no-title':'overflow-x',e:id(e),sw:e.scrollWidth,cw:e.clientWidth});
  }
  if(s.overflowY==='hidden'&&e.scrollHeight>e.clientHeight+2&&!s.webkitLineClamp&&s.display!=='-webkit-box'&&e.clientHeight>0)out.push({k:'clip-y',e:id(e),sh:e.scrollHeight,ch:e.clientHeight});
  // 2) unexpected wrap in nowrap-intended controls
  if(/^(BUTTON|SPAN|EM|B|A)$/.test(e.tagName)&&s.whiteSpace==='nowrap'===false&&(e.matches('.chip,.tag,.ev,.res,.ochip,.stg,.seg button,.tabs button,.stab button,.pill,.trail button,.go button,.mini'))){
    const lh=parseFloat(s.lineHeight)||parseFloat(s.fontSize)*1.4;
    if(r.height>lh*1.75+parseFloat(s.paddingTop)+parseFloat(s.paddingBottom)+4)out.push({k:'wrap-in-control',e:id(e),h:Math.round(r.height)});
  }
  // 3) outside viewport
  if(!e.closest('.tscroll,.drawer,.side,.slist,.rk-side,.pside-b,.mb,.tbl,#pcard,.mbox,.f-detail,#v-darkhorse')&&(r.right>vw+1||r.left<-1||r.bottom>vh+1||r.top<-1))out.push({k:'outside-viewport',e:id(e),r:[Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]});
 }
 // 4) sibling button/chip overlap
 const groups=[...document.querySelectorAll('.chipbar,.tabs,.seg,.gtools,.trail,.legend .lgr,.lens,.ochips,.ev-leg,.nchips,.pn-rel,.go,.stab,.exl,.tl-sum,.rt')].filter(vis);
 for(const g of groups){const c=[...g.children].filter(vis).map(x=>({x,r:x.getBoundingClientRect()}));
  for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){const a=c[i].r,b=c[j].r;if(a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1&&getComputedStyle(c[i].x).position!=='absolute'&&getComputedStyle(c[j].x).position!=='absolute')out.push({k:'overlap',e:id(c[i].x)+' × '+id(c[j].x)})}}
 // 5) page scroll
 const de=document.documentElement;
 if(de.scrollHeight>vh+1||de.scrollWidth>vw+1||document.body.scrollHeight>vh+1)out.push({k:'page-scroll',sh:de.scrollHeight,vh,sw:de.scrollWidth,vw});
 return out;
}'''
STEPS=[
 ('network-base',"__dbg.setView('network')"),
 ('drawer-palantir',"__dbg.selectNode('palantir')"),
 ('drawer-hd',"__dbg.selectNode('hd')"),
 ('base+drawer-hyundai',"document.querySelector('#lens button[data-l=base]').click();__dbg.selectNode('hyundai')"),
 ('drawer-kt',"__dbg.selectNode('kt')"),
 ('drawer-hims',"__dbg.selectNode('hims')"),
 ('drawer-ondas',"__dbg.selectNode('ondas')"),
 ('drawer-oracle(excluded)',"__dbg.selectNode('oracle')"),
 ('drawer-plNode-longest',"(()=>{const n=__dbg.nodes.filter(x=>x.pl&&!x.isHub).sort((a,b)=>(b.name||'').length-(a.name||'').length)[0];__dbg.selectNode(n.id)})()"),
 ('drawer-thiel',"__dbg.selectNode('thiel')"),
 ('drawer-karp',"__dbg.selectNode('karp')"),
 ('drawer-anduril',"__dbg.selectNode('anduril')"),
 ('drawer-crusoe',"__dbg.selectNode('crusoe')"),
 ('drawer-erebor',"__dbg.selectNode('erebor')"),
 ('drawer-voyager',"__dbg.selectNode('voyager')"),
 ('drawer-vance',"__dbg.selectNode('vance')"),
 ('drawer-sacks',"__dbg.selectNode('sacks')"),
 ('drawer-dudum',"__dbg.selectNode('dudum')"),
 ('drawer-atomic',"__dbg.selectNode('atomic')"),
 ('a16z+drawer-a16z',"__dbg.selectNode('a16z')"),
 ('a16z+drawer-marc',"__dbg.selectNode('marc')"),
 ('a16z+drawer-naut',"__dbg.selectNode('naut')"),
 ('base+drawer-horowitz',"document.querySelector('#lens button[data-l=base]').click();__dbg.selectNode('horowitz')"),
 ('drawer-a16zad',"__dbg.selectNode('a16zad')"),
 ('drawer-pcast',"__dbg.selectNode('pcast')"),
 ('drawer-krishnan',"__dbg.selectNode('krishnan')"),
 ('drawer-coinbase',"__dbg.selectNode('coinbase')"),
 ('lineage',"document.querySelector('#lens button[data-l=lineage]').click()"),
 ('lineage-close',"document.querySelector('#lineX').click()"),
 ('ranking',"__dbg.setView('ranking')"),
 ('ranking-weights',"document.querySelector('#rfoot .wrow input').value=40;document.querySelector('#rfoot .wrow input').dispatchEvent(new Event('input'))"),
 ('ranking-all',"document.querySelector('#rtools .stab button[data-lane=\"all\"]').click()"),
 ('ranking-sel-ready',"document.querySelectorAll('#rtable tbody tr.clk, table tbody tr.clk')[1].click()"),
 ('ranking-sel-wait',"(()=>{const r=[...document.querySelectorAll('table tbody tr.clk')].filter(t=>t.classList.contains('waitr'));r[r.length-1].click()})()"),
 ('13f',"__dbg.setView('f13')"),
 ('13f-ff',"document.querySelector('#fbooks .fbook[data-book=ff]').click()"),
 ('darkhorse',"__dbg.setView('darkhorse')"),
 ('dh-sel',"document.querySelector('#eco-scroll .eco-co').click()"),
 ('ranking-wait-unfold',"__dbg.setView('ranking');document.querySelector('#rtbl .eco-more').click()"),
 ('ranking-pm',"(()=>{__dbg.setView('ranking');const id=Object.entries(MILESTONES.companies).sort((a,b)=>(b[1].items||[]).length-(a[1].items||[]).length)[0][0];const r=document.querySelector('#rtbl tr.clk[data-id=\"'+id+'\"]');if(r)r.click();document.querySelectorAll('#rfoot .pm-more,#rfoot .pm-it').forEach(d=>d.open=true)})()"),
 ('drawer-pm',"(()=>{__dbg.setView('network');__dbg.selectNode('palantir');if(document.querySelector('#v-network').classList.contains('drw-shut'))document.querySelector('#drwTog').click();document.querySelectorAll('#drawer .pm-more,#drawer .pm-it').forEach(d=>d.open=true)})()"),
 ('modal',"__dbg.setView('network');document.querySelector('#unvbtn').click()"),
]
def main():
    sizes=[tuple(int(v) for v in x.split('x')) for x in os.environ.get('SIZES','390x844,768x1024,1280x800,1440x900,1920x1080').split(',')]
    res={};total=0
    with sync_playwright() as p:
        kw={'executable_path':CHROME} if CHROME else {}
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],**kw)
        for theme in THEMES:
          for W,H in sizes:
            ctx=b.new_context(viewport={'width':W,'height':H},color_scheme=theme)
            ctx.add_init_script("try{localStorage.setItem('tn-theme','%s')}catch(e){}"%theme)
            pg=ctx.new_page();errs=[]
            pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
            pg.route('**/api/quotes**',lambda r:r.fulfill(status=200,content_type='application/json',body='{}'))
            pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(700)
            R={}
            for name,act in STEPS:
                try:pg.evaluate(act)
                except Exception as ex:
                    R[name]=[{'k':'step-failed','e':str(ex)[:120]}];total+=1;continue
                pg.wait_for_timeout(1100)
                f=pg.evaluate(JS)
                R[name]=f;total+=len(f)
                if name in('drawer-hims','drawer-palantir'):
                    R[name+' (drawer h)']=pg.evaluate("[document.querySelector('#drawer').clientHeight,document.querySelector('#drawer').scrollHeight]")
            if W>=1280:
                pg.evaluate("document.querySelector('#mclose').click();__dbg.setView('network');document.querySelector('#lens button[data-l=base]').click();__dbg.zoomK(__dbg.homeK()*1.3)");pg.wait_for_timeout(1500)  # 기본 화면이 권역 거품이라 한 단계 펼친 뒤 호버
                box=pg.evaluate("(()=>{const n=document.querySelector('g.node[data-id=hd]');if(!n)return null;const r=n.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
                if box:
                    pg.mouse.move(box[0],box[1]);pg.wait_for_timeout(500)
                    R['tooltip']=pg.evaluate(JS);total+=len(R['tooltip'])
                    tb=pg.evaluate("(()=>{const e=document.querySelector('#tip'),t=e.getBoundingClientRect();return [t.left,t.top,t.right,t.bottom,innerWidth,innerHeight,e.classList.contains('on')]})()")
                    if tb[6]==False:R['tooltip'].append({'k':'tooltip-not-shown'});total+=1
                    elif tb[0]<0 or tb[2]>tb[4] or tb[3]>tb[5]:R['tooltip'].append({'k':'tooltip-outside','r':tb});total+=1
            R['console_errors']=errs;total+=len(errs)
            res[f'{theme} {W}x{H}']=R;ctx.close()
        b.close()
    out=os.path.join(ROOT,'docs','textfit-qa.json');os.makedirs(os.path.dirname(out),exist_ok=True);json.dump(res,open(out,'w'),ensure_ascii=False,indent=1)
    print('wrote',out,'findings',total)
    for k,R in res.items():
        n=sum(len(v) for v in R.values() if isinstance(v,list) and v and isinstance(v[0],dict))+len(R.get('console_errors',[]))
        print(' ',k,n)
    return 0
if __name__=='__main__':
    sys.exit(main())
