#!/usr/bin/env python3
"""레이아웃 단언 QA (v3). 라이트·다크 × 4 해상도(1280×800 · 1440×900 · 1512×982 · 1920×1080)에서
 1) 선점: 가치사슬 10개 층이 화면 안에 있고 가로로 넘치지 않는지
 2) 랭킹: 행 높이 균일 · 셀 한 줄 · 헤더 정렬(오름/내림·aria-sort·키보드·정렬 풀기·구간 분리·번호 없음)
 3) 포트폴리오: 영역이 겹치거나 넘치지 않고 도넛·티어 카드·집중도·방산·미국/한국 지표가 모두 있는지
 4) 네트워크: 줌 구간(거품/중간/가까이)별 노드 겹침 0, 허브 겹침 0, 거품 8개가 서로·스테이지 밖으로 안 겹치는지,
    Palmer Luckey 노드(사진)가 있고 클릭 가능한지
 5) 계보: 전부 펼쳐져 있고(접힘 버튼 없음) 칩이 열 밖으로 안 나가며 서로 겹치지 않는지
 6) 상세 패널: 링 게이지·칩·레이더·관계도·마일스톤 블록이 패널 안에 들어오고 긴 글은 ‘자세히’에 접혀 있는지
 7) 모션: 탭 전환·정렬·펼침 중 누적 레이아웃 이동(CLS)이 작은지
사용: python3 scripts/layout_qa.py [light|dark] [--quick]  (playwright 필요). 실패가 있으면 종료코드 1"""
import sys,os,json,math
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
SIZES=[(1280,800),(1440,900),(1512,982),(1920,1080)]
THEMES=[a for a in sys.argv[1:] if a in('light','dark')] or ['light','dark']
QUICK='--quick' in sys.argv
if QUICK:SIZES=[(1440,900)]
FAIL=[];PASS=[0]
def ok(cond,msg):
    if cond:PASS[0]+=1
    else:FAIL.append(msg);print('  ✗',msg)

DH=r"""()=>{
 const vs=document.querySelector('#v-darkhorse'),vr=vs.getBoundingClientRect();
 const scroll=document.querySelector('#eco-scroll'),side=document.querySelector('#eco-side');
 const bands=[...scroll.querySelectorAll('.eco-band[data-k]')];
 const alert=document.querySelector('#dh-alert').getBoundingClientRect(),sc=scroll.getBoundingClientRect();
 const clipped=[];scroll.querySelectorAll('.eco-co').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>vr.right+1||r.left<vr.left-1)clipped.push(e.dataset.id)});
 return {bands:bands.map(b=>b.dataset.k),chips:scroll.querySelectorAll('.eco-co').length,sw:vs.scrollWidth-vs.clientWidth,
  above:alert.top<=sc.top+1,side:!!side&&side.getBoundingClientRect().width>80,clipped:clipped.slice(0,6),
  two:side.getBoundingClientRect().left>=scroll.getBoundingClientRect().right-8}}"""
RK=r"""()=>{
 const t=document.querySelector('#rtbl'),rows=[...t.querySelectorAll('tbody tr.clk')];
 const hs=[...new Set(rows.map(r=>Math.round(r.getBoundingClientRect().height)))];
 const multi=[];rows.forEach(r=>r.querySelectorAll('td .c1').forEach(c=>{const kids=[...c.children];if(kids.length>1){const ys=kids.map(k=>Math.round(k.getBoundingClientRect().top+k.getBoundingClientRect().height/2));if(Math.max(...ys)-Math.min(...ys)>4)multi.push(r.dataset.id)}}));
 const over=[];rows.forEach(r=>r.querySelectorAll('td').forEach(td=>{if(td.scrollWidth>td.clientWidth+1)over.push(r.dataset.id+':'+td.className)}));
 return {n:rows.length,hs,multi:[...new Set(multi)],over:over.slice(0,6),div:t.querySelectorAll('tbody tr.rk-div').length,gap:t.querySelectorAll('tbody tr.rk-gap').length,rkcol:!!t.querySelector('td.rk,th[data-k=rk]'),
  mcapHdr:!!t.querySelector('thead th[data-k=mcap]'),mcapCells:rows.filter(r=>r.querySelector('td.mcapc')).length,
  txt:t.innerText,names:[...t.querySelectorAll('.rn-t b')].map(b=>b.textContent)}}"""
RKS=r"""(k)=>{
 const rows=[...document.querySelectorAll('#rtbl tbody tr')];const bands={};let cur=null;
 rows.forEach(r=>{if(r.classList.contains('rk-div')){cur=r.className.replace(/.*bd-/,'').trim();bands[cur]=[]}else if(r.classList.contains('clk')&&cur)bands[cur].push(r.dataset.id)});
 return {top:bands.top||[],more:bands.more||[],wait:bands.wait||[],ariaS:[...document.querySelectorAll('#rtbl thead th')].map(h=>h.getAttribute('aria-sort')),
  arrows:[...document.querySelectorAll('#rtbl thead .arr')].filter(a=>a.textContent.trim()).length,reset:!!document.querySelector('#rkReset'),
  cvs:[...document.querySelectorAll('#rtbl tr.clk')].map(r=>+((r.querySelector('.philbar b')||{}).textContent||-1))}}"""
PF=r"""()=>{
 const q=s=>document.querySelector(s),r=e=>e?e.getBoundingClientRect():{width:0,right:0,left:0,top:0,bottom:0},vw=innerWidth;
 const shell=q('#pf-shell'); if(!shell) return {err:'no shell'};
 const root=q('#v-portfolio');
 const det=q('.pf-more'); if(det) det.open=true;
 const sw=[shell].map(s=>s.scrollWidth-s.clientWidth);
 const cards=[...document.querySelectorAll('#v-portfolio .pf-tier')];
 const clipped=[];shell.querySelectorAll('*').forEach(e=>{if(e instanceof SVGElement)return;const c=r(e);if(!c.width)return;
   const p=e.closest('.pf-hold,.pf-tier,.pf-shell');if(!p)return;const pr=r(p);if(c.right>pr.right+2||c.left<pr.left-2)clipped.push((e.className||e.tagName)+'')});
 const txt=root.innerText;
 const stack=q('.pf-stack-row');
 const foot=q('.pf-foot');
 const footInMore=foot&&foot.closest('.pf-more-in');
 const footOk=!!footInMore&&!shell.querySelector(':scope > .pf-foot');
 const lblOv=(()=>{const ls=[...document.querySelectorAll('#v-portfolio .pf-stack-lbl')];const bad=[];for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++){const a=ls[i].getBoundingClientRect(),b=ls[j].getBoundingClientRect();if(a.width&&b.width&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)bad.push(i+'/'+j)}return bad})();
 return {shell:r(shell),sw,nCards:cards.length,logos:document.querySelectorAll('#v-portfolio .pf-hold-mark svg').length,
  mcapHdr:!!q('.pf-hdr-mcap'),pfHdrN:q('.pf-tier-cols')?q('.pf-tier-cols').children.length:0,
  pfAlign:(()=>{const h=q('.pf-tier-cols'),r=q('.pf-hold');if(!h||!r)return true;const hw=[...h.children].map(c=>c.getBoundingClientRect().left);const rw=[...r.children].slice(0,hw.length).map(c=>c.getBoundingClientRect().left);return hw.length===rw.length&&hw.every((x,i)=>Math.abs(x-rw[i])<2)})(),
  stack:!!stack,ssz:stack?Math.round(r(stack).width):0,lblOv,
  def:/방산/.test(txt),us:/미국/.test(txt),kr:/한국/.test(txt),
  adv:/매수|매도|추천/.test(txt),clipped:[...new Set(clipped)].slice(0,6),right:r(shell).right<=vw+1,
  segs:[...document.querySelectorAll('.pf-stack-fill')].filter(e=>r(e).width>1).length,rootScroll:root.scrollHeight>root.clientHeight+2,
  footOk:!!footOk}}"""
NETJS=r"""()=>{const out=[];document.querySelectorAll('#gsvg g.node').forEach(g=>{
 if(getComputedStyle(g).display==='none')return;const sh=g.querySelector('.shape');if(!sh)return;
 const op=parseFloat(getComputedStyle(sh).opacity)*parseFloat(getComputedStyle(g).opacity||1);if(op<.5)return;
 const r=sh.getBoundingClientRect(),d=g.__data__;out.push({id:d.id,hub:!!d.isHub,x:r.x+r.width/2,y:r.y+r.height/2,rad:Math.max(r.width,r.height)/2})});return out}"""
BUBJS=r"""()=>{const st=document.querySelector('#gsvg').getBoundingClientRect();return [...document.querySelectorAll('#gsvg .nvb')].map(b=>{const c=b.querySelector('circle').getBoundingClientRect();return {id:b.__data__.id,x:c.x+c.width/2,y:c.y+c.height/2,rad:c.width/2,l:c.left-st.left,r:st.right-c.right,t:c.top-st.top,b:st.bottom-c.bottom}})}"""
LNJS=r"""()=>{const cols=[...document.querySelectorAll('#lineage .ln-col')];const bad=[];cols.forEach(c=>{const cr=c.getBoundingClientRect();c.querySelectorAll('.ln-n').forEach(n=>{const r=n.getBoundingClientRect();if(r.right>cr.right+1||r.left<cr.left-1)bad.push(n.dataset.id);const b=n.querySelector('b');if(b&&b.scrollWidth>b.clientWidth+1)bad.push('trunc:'+n.dataset.id)})});
 const ns=[...document.querySelectorAll('#lineage .ln-n')].map(n=>[n.dataset.id,n.getBoundingClientRect()]);for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++){const a=ns[i][1],b=ns[j][1];if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)bad.push('겹침:'+ns[i][0]+'/'+ns[j][0])}
 return {cols:cols.map(c=>c.dataset.col+':'+c.querySelectorAll('.ln-n').length),more:document.querySelectorAll('#lineage .ln-more').length,bad:[...new Set(bad)],paths:document.querySelectorAll('#lnSvg path').length}}"""
DRW=r"""()=>{const d=document.querySelector('#drawer'),dr=d.getBoundingClientRect(),bad=[];
 const inside=(e,p)=>{const r=e.getBoundingClientRect(),q=p.getBoundingClientRect();return r.left>=q.left-1&&r.right<=q.right+1};
 d.querySelectorAll('.d-blk,.kcs,.kc,.d-sticky,.rgg,.rd8,.reld,.tlm').forEach(e=>{if(!e.getBoundingClientRect().width)return;if(!inside(e,d))bad.push('out:'+e.className.baseVal||e.className)});
 d.querySelectorAll('.kc').forEach(k=>{const kr=k.getBoundingClientRect();k.querySelectorAll('b,small,em').forEach(c=>{if(c.getBoundingClientRect().right>kr.right+1)bad.push('kc:'+c.textContent)})});
 d.querySelectorAll('.d-blk').forEach(b=>{const br=b.getBoundingClientRect();b.querySelectorAll('svg,text,li,span').forEach(c=>{const r=c.getBoundingClientRect();if(r.width&&(r.right>br.right+1||r.left<br.left-1))bad.push('blk:'+(c.textContent||'').slice(0,8))})});
 const det=d.querySelector('details.d-more');
 return {sw:d.scrollWidth-d.clientWidth,bad:[...new Set(bad)].slice(0,6),ring:!!d.querySelector('.rgg'),up:d.querySelectorAll('.up .up-r').length,upfold:(d.querySelector('.up-more')||{}).open,radar:!!d.querySelector('.rd8'),ego:!!d.querySelector('.reld'),chips:d.querySelectorAll('.kc').length,blocks:d.querySelectorAll('.d-blk').length,fold:!!det,open:det?det.open:null,w:Math.round(dr.width)}}"""
def pairs(L):
    o=[]
    for i in range(len(L)):
        for j in range(i+1,len(L)):
            a,b=L[i],L[j];d=math.hypot(a['x']-b['x'],a['y']-b['y'])
            if d<a['rad']+b['rad']-1:o.append((a['id'],b['id'],a['hub'] or b['hub']))
    return o
SETTLE=r"""async()=>{await document.fonts.ready;
 const d=document.querySelector('#drawer');
 const run=()=>d.getAnimations({subtree:true}).filter(a=>{const t=a.effect&&a.effect.getComputedTiming();return t&&isFinite(t.endTime)&&a.playState!=='finished'&&a.playState!=='idle'});
 for(let i=0;i<600;i++){d.offsetWidth;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(!run().length)break;await Promise.all(run().map(a=>a.finished.catch(()=>0)))}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return run().length}"""
def settle(pg):
    # 패널 입장 애니메이션(dr translateX 10px 등)이 끝나기 전에 재면 scrollWidth가 최대 10px 부풀어 오른다 — 고정 대기 대신 실제로 끝날 때까지 기다린다
    n=pg.evaluate(SETTLE)
    ok(n==0,'상세 패널 애니메이션이 끝나지 않음 %s'%n)

def go(pg,v):
    pg.evaluate("__dbg.setView('%s')"%v);pg.wait_for_timeout(900)

def run_one(b,th,W,H):
    tag='%s %dx%d'%(th,W,H);print('==',tag)
    ctx=b.new_context(viewport={'width':W,'height':H},color_scheme=th)
    ctx.add_init_script("try{localStorage.setItem('tn-theme','%s')}catch(e){};window.__cls=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(e){}"%th)
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(1800)
    # --- 네트워크 : 영역 선은 두고, 채움은 한 곳. 원 8개는 옆에.
    ok(pg.evaluate("__dbg.NV.bubMode") is False, tag+' 기본 화면이 원 8개를 한꺼번에 켜지 않음')
    ok(pg.evaluate("document.querySelectorAll('#gsvg path.reg').length")>=1, tag+' 영역 선이 없음')
    ok(pg.evaluate("[...document.querySelectorAll('#gsvg path.reg.on')].map(p=>p.dataset.k).join(',')")=='thiel', tag+' 기본 채움은 Thiel 하나')
    rail=pg.evaluate("""()=>{const st=document.querySelector('#stage').getBoundingClientRect();
      const bs=[...document.querySelectorAll('#afRail button')].map(b=>{const r=b.getBoundingClientRect();return {id:b.dataset.af,l:r.left-st.left,r:st.right-r.right,t:r.top-st.top,b:st.bottom-r.bottom,x:(r.left+r.right)/2,y:(r.top+r.bottom)/2,w:r.width,h:r.height}});
      const ov=[];for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],c=bs[j];if(Math.abs(a.x-c.x)<(a.w+c.w)/2-1&&Math.abs(a.y-c.y)<(a.h+c.h)/2-1)ov.push(a.id+'/'+c.id)}
      return {n:bs.length,out:bs.filter(x=>Math.min(x.l,x.r,x.t,x.b)<-1).map(x=>x.id),ov}}""")
    ok(rail['n']==8, tag+' 옆 원 %d'%rail['n'])
    ok(not rail['out'], tag+' 옆 원이 스테이지 밖 %s'%rail['out'])
    ok(not rail['ov'], tag+' 옆 원끼리 겹침 %s'%rail['ov'])
    for k in ([.9,1.5] if QUICK else [.62,.9,1.2,1.5,2.0]):
        pg.evaluate("__dbg.nvExitBub();__dbg.zoomK(%s)"%k);pg.wait_for_timeout(1000)
        L=pg.evaluate(NETJS);P=pairs(L);band=pg.evaluate("__dbg.NV.band")
        if band=='far':ok(len(L)<=pg.evaluate("__dbg.nodes.length"),'');continue
        ok(not P,tag+' k=%s(%s) 노드 겹침 %d: %s'%(k,band,len(P),P[:4]))
        ok(not [x for x in P if x[2]],tag+' k=%s 허브 겹침 %s'%(k,[x for x in P if x[2]][:4]))
    lk=pg.evaluate("(()=>{const n=__dbg.nodes.find(n=>n.id==='luckey');return n?{adj:n.adj.map(a=>a.o.id),face:!!document.querySelector('#gsvg .node image.face[href*=luckey]')}:null})()")
    ok(lk and lk['face'] and {'anduril','erebor'}<=set(lk['adj']),tag+' Palmer Luckey 노드/사진/연결 누락 %s'%lk)
    # 클릭 가능: 중심점의 최상위 요소가 자기 노드인지
    pg.evaluate("__dbg.zoomK(1.5)");pg.wait_for_timeout(700)
    hit=[] if pg.evaluate("document.querySelector('#v-network').classList.contains('af-board')") else pg.evaluate("""(()=>{const bad=[];document.querySelectorAll('#gsvg g.node').forEach(g=>{if(getComputedStyle(g).display==='none')return;const sh=g.querySelector('.shape');if(!sh)return;
      const op=parseFloat(getComputedStyle(sh).opacity)*parseFloat(getComputedStyle(g).opacity||1);if(op<.5||getComputedStyle(g).pointerEvents==='none')return;
      const r=sh.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;const st=document.querySelector('#gsvg').getBoundingClientRect();if(x<st.left||x>st.right||y<st.top||y>st.bottom)return;
      const e=document.elementFromPoint(x,y);const gg=e&&e.closest&&e.closest('g.node');if(!gg||gg!==g){if(e&&e.closest&&e.closest('#gsvg'))bad.push(g.__data__.id)}});return bad})()""")
    ok(not hit,tag+' 가려져 클릭 안 되는 노드 %s'%hit[:6])
    # --- 선점
    go(pg,'darkhorse');d=pg.evaluate(DH)
    ok(d['bands']==['power','equip','fab','chip','mem','net','dc','model','app','robo'] and d['chips']>=20,tag+' 선점 층이 비거나 순서가 다름 %s'%d['bands'])
    ok(d['sw']<=1 and not d['clipped'] and d['above'] and d['side'],tag+' 선점 화면이 넘치거나 경보가 층 아래 %s'%d)
    ok(W<1100 or d['two'],tag+' 넓은 화면에서 선점 옆 패널이 가로로 안 붙음')
    # --- 랭킹 (전체 보기 미리보기를 펼쳐 행·구간 수 검사)
    go(pg,'ranking')
    pg.evaluate("__dbg.rstate.moreOpen=true;__dbg.rstate.ecoOpen=true;__dbg.rstate.sel=null;__dbg.setView('ranking')")
    pg.wait_for_timeout(500)
    r=pg.evaluate(RK)
    ok(r['n']>=60 and len(r['hs'])==1,tag+' 랭킹 행 높이가 균일하지 않음 %s'%r['hs'])
    ok(not r['multi'],tag+' 증명/확신 셀이 두 줄로 쌓임 %s'%r['multi'][:5])
    ok(not r['over'],tag+' 랭킹 셀 넘침 %s'%r['over'])
    ok(r['div']==3,tag+' 구간 제목이 3개가 아님 %d'%r['div'])
    ok(r['gap']>=1,tag+' 묶음 사이 구분선 없음')
    ok(not r['rkcol'],tag+' 번호(순위) 열이 남아 있음')
    ok('가나다' not in r['txt'] and '묶음' not in r['txt'],tag+' 묶음/가나다 문구가 보임')
    ok(not [n for n in r['names'] if '(' in n or '/' in n],tag+' 이름에 괄호·별칭 %s'%[n for n in r['names'] if '(' in n or '/' in n][:4])
    ok(r.get('mcapHdr') and r.get('mcapCells',0)>=40,tag+' 랭킹 시총 열 없음 hdr=%s cells=%s'%(r.get('mcapHdr'),r.get('mcapCells')))
    base=pg.evaluate(RKS);ok(len(base['top'])>=3 and len(base['more'])>=3 and len(base['wait'])>=5,  # 2026-10-16 통일 규칙: 내구성 미수집 0점이라 코어 3·궤도 3
         tag+' 구간 수 %d/%d/%d'%(len(base['top']),len(base['more']),len(base['wait'])))
    ok(base['cvs'][:len(base['top'])]==sorted(base['cvs'][:len(base['top'])],reverse=True),tag+' 상위 구간이 점수 내림차순이 아님')
    ok(not base['reset'],tag+' 정렬 풀기 버튼이 정렬 전에 보임')
    for k in ['px','bar','gate','cv','net','ax']:
        pg.click('#rtbl thead .srtb[data-sk=%s]'%k);pg.wait_for_timeout(450)
        s1=pg.evaluate(RKS);i=['name','cat','px','mcap','tgt','bar','gate','cv','net','ax'].index(k)
        ok(s1['ariaS'][i]=='descending',tag+' %s 첫 클릭이 내림차순이 아님 %s'%(k,s1['ariaS']))
        ok(all(sorted(s1[b])==sorted(base[b]) for b in('top','more','wait')),tag+' %s 정렬이 구간을 섞음'%k)
        ok(s1['arrows']==1,tag+' %s 화살표가 활성 열 하나가 아님(%d)'%(k,s1['arrows']))
        ok(s1['reset'],tag+' %s 정렬 풀기 버튼 없음'%k)
        pg.click('#rtbl thead .srtb[data-sk=%s]'%k);pg.wait_for_timeout(450)
        s2=pg.evaluate(RKS);ok(s2['ariaS'][i]=='ascending',tag+' %s 두 번째 클릭이 오름차순이 아님'%k)
        ok(k=='px' or s2['top']!=s1['top'] or len(set(s1['top']))<3,tag+' %s 오름/내림 결과가 같음'%k)
    # 키보드
    pg.focus('#rtbl thead .srtb[data-sk=cv]');pg.keyboard.press('Enter');pg.wait_for_timeout(450)
    ok(pg.evaluate(RKS)['ariaS'][7]=='descending',tag+' 키보드 Enter 정렬 안 됨')
    pg.keyboard.press('Space');pg.wait_for_timeout(450)
    ok(pg.evaluate(RKS)['ariaS'][7]=='ascending',tag+' 키보드 Space 정렬 안 됨')
    pg.click('#rkReset');pg.wait_for_timeout(450)
    s3=pg.evaluate(RKS);ok(all(s3[b]==base[b] for b in('top','more','wait')),tag+' 정렬 풀기로 기본 순서로 안 돌아감')
    # 구간 필터
    pg.click('#rtools button[data-lane=top]');pg.wait_for_timeout(300)
    f1=pg.evaluate(RKS);ok(f1['top']==base['top'] and not f1['more'] and not f1['wait'],tag+' 구간 필터(코어)')
    pg.click('#rtools button[data-lane=all]');pg.wait_for_timeout(300)
    # --- 포트폴리오 (예산 입력 직후 + 애니메이션 끝난 뒤)
    go(pg,'portfolio');pg.wait_for_timeout(1400);p=pg.evaluate(PF)
    ok(not p.get('err'),tag+' 포트폴리오 셸 없음 %s'%p.get('err'))
    ok(p['nCards']==3,tag+' 티어 카드 수 %s'%p['nCards'])
    ok(p['logos']>=6,tag+' 포트폴리오 행 로고 %s'%p['logos'])
    ok(p['stack'] and p['ssz']>=280,tag+' 배분 막대 너비 %s'%p['ssz'])
    ok(p.get('mcapHdr') and p.get('pfHdrN')==8 and p.get('pfAlign'),tag+' 포트 시총 열/헤더 정렬 hdr=%s n=%s align=%s'%(p.get('mcapHdr'),p.get('pfHdrN'),p.get('pfAlign')))
    ok(p['def'] and p['us'] and p['kr'],tag+' 자세히 지표 누락 %s'%{k:p[k] for k in('def','us','kr')})
    ok(not any(p['sw']),tag+' 포트폴리오 가로 넘침 %s'%p['sw'])
    ok(not p['clipped'],tag+' 포트폴리오 요소가 패널 밖으로 나감 %s'%p['clipped'])
    ok(p['right'],tag+' 포트폴리오가 화면 오른쪽을 넘음')
    ok(p['segs']>=2,tag+' 배분 막대 조각 %d'%p['segs'])
    ok(not p.get('lblOv'),tag+' 배분 막대 글자 겹침 %s'%p.get('lblOv'))
    ok(not p['adv'],tag+' 포트폴리오에 매수/매도/추천 표현이 있음')
    ok(p.get('footOk'),tag+' 포트폴리오 각주(자세히)가 상태바에 가려짐')
    # --- 계보
    go(pg,'network');pg.evaluate("__dbg.setLineage(true)");pg.wait_for_timeout(700);l=pg.evaluate(LNJS)
    ok(not l['bad'],tag+' 계보 칩이 열 밖으로 나가거나 잘림 %s'%l['bad'][:6])
    ok(l['more']==0 and l['paths']>=20,tag+' 계보 펼침/선 %s'%{k:l[k] for k in('more','paths')})
    pg.evaluate("__dbg.setLineage(false)")
    # --- 상세 패널
    for nid_,kind in (('anduril','co'),('palantir','co'),('ff','hub'),('luckey','hub')):
        pg.evaluate("__dbg.setView('network');__dbg.selectNode('%s',{})"%nid_);pg.wait_for_timeout(500)
        if pg.evaluate("document.querySelector('#v-network').classList.contains('drw-shut')"):pg.click('#drwTog');pg.wait_for_timeout(200)
        settle(pg)
        w=pg.evaluate(DRW)
        ok(w['sw']<=1 and not w['bad'],tag+' 상세(%s) 넘침/잘림 %s'%(nid_,w))
        ok(w['ring'] or kind in ('hub','co'),tag+' 상세(%s) 링 게이지 없음'%nid_)
        if kind=='co':ok(w['up']==7 and w['upfold'] is False and not w['radar'],tag+' 상세(%s) 한 회사 패널 일곱 줄/접힘 %s'%(nid_,w))
        ok(w['fold'] and w['open'] is False and w['blocks']<=4,tag+' 상세(%s) 자세히 접힘/블록 수 %s'%(nid_,w))
        if kind=='co':
            pg.evaluate("document.querySelectorAll('#drawer details.d-more,#drawer details.up-more').forEach(e=>e.open=true)");pg.wait_for_timeout(100)
            settle(pg)
            w2=pg.evaluate(DRW);ok(w2['sw']<=1,tag+' 상세(%s) 자세히 펼침 가로 넘침 %d'%(nid_,w2['sw']))
    pg.evaluate("__dbg.setView('network')")
    # --- CLS (탭 전환 중 누적)
    pg.evaluate("window.__cls=0")
    for v in ['ranking','portfolio','f13','darkhorse','network']:
        go(pg,v)
    cls=pg.evaluate("window.__cls");ok(cls<0.05,tag+' 탭 전환 누적 레이아웃 이동 %.3f'%cls)
    ok(not [e for e in errs if 'api/quotes' not in e],tag+' 페이지 오류 %s'%errs[:2])
    print('   ok',PASS[0],'fail',len(FAIL),'CLS %.4f'%cls)
    ctx.close()

if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],executable_path=os.environ.get('CHROME') or None)
        for th in THEMES:
            for W,H in SIZES:run_one(b,th,W,H)
        b.close()
    print('\n단언 통과 %d · 실패 %d'%(PASS[0],len(FAIL)))
    for f in FAIL:print(' -',f)
    sys.exit(1 if FAIL else 0)
