#!/usr/bin/env python3
"""화면 규칙 린트 — 빌드된 index.html을 headless 브라우저로 열어 RULES.md의 AUTO 화면 규칙을 검사한다.
실패하면 [규칙 이름]과 걸린 글/행을 그대로 찍고 종료코드 1.
검사 규칙(이름은 RULES.md와 같다):
  기업명 옆 괄호 별칭 금지 · 묶음 설명줄 금지 · 가나다 문구 금지 · 가나다 정렬 금지 · 묶음에는 순위 번호 금지
  정렬 점수 = 화면 점수 · 로고 또는 한글 배지 · 아이콘만 있는 조작 금지 · 출처 주소 있는 확인
  경보는 데이터 문구만 · 다음에 볼 공시(종목×시점) · 가격 급등 표현 금지 · AI 생태계 층 순서·회사 표시 · 평가 대기 접기 곳 수 일치
  탭 구성(다섯 개·단축키 1–5) · 약속 대비 실적(자료 있는 회사에만, 항목마다 상태·출처)
  차트 이름표 괄호 금지(이름 옆 괄호·점수 숫자 없음)
  네트워크 선택 포커스(이어진 곳은 가까이·크게, 나머지는 밀려 흐려짐, 이름 8곳 이하, 다시 누르면 복원)
  한 회사 패널(네트워크·랭킹·선점 같은 함수·같은 모양, 일곱 축 줄)
  패널 줄 쉬운 말(일곱 축 줄에 업계 말·약어·서류 이름 금지) · 패널 제목 짧게(4자 이하, 질문·문장 꼴 금지) · 패널 그래픽 우선(칩형 상태 금지, 칸 모양 그래프)
  로고 로컬 파일 · 깨진 그림 0 · 네트워크 글자 배지 금지 · 계보 펼침 · 아래 띠는 관점에 맞게 · 선점 층 자리
  비밀 한 줄·유일한 점(자료 있는 회사에만, 줄마다 상태·출처) · 경쟁 없는 계약 비중(확인된 값만 막대)
  틸 철학 고정(랭킹 옆 가중 슬라이더·다른 프리셋 없음, WT=W0)
  랭킹 헤더 하나(전체·코어·궤도·관찰 한 줄)
  포트폴리오 묶음 = 투자 의도(코어·성장·옵션 · 랭킹과 독립)
사용: python3 scripts/ui_rules_lint.py [--list]   (playwright 필요, 환경변수 CHROME 으로 브라우저 지정 가능)"""
import sys,os,re,collections
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
URL='file://'+os.path.abspath(os.path.join(ROOT,'index.html'))
VIEWS=['network','ranking','darkhorse','portfolio','f13']
FAIL=[]
def bad(rule,where,text):FAIL.append((rule,where,re.sub(r'\s+',' ',str(text)).strip()[:160]))

# 랭킹 표의 모든 줄(순위 행 + 묶음 머리글). 행 = data-id 가 있는 줄
ROWS=r"""()=>[...document.querySelectorAll('#rtbl tbody tr')].map(r=>{
 const id=r.dataset.id||null,rn=r.querySelector('.rn'),nm=r.querySelector('.rn-t b'),tk=r.querySelector('.rn-t small'),mk=r.querySelector('svg.dmk');
 const rk=r.querySelector('.rk-n'),cv=r.querySelector('.philbar b');
 let mark=null;
 if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;
  mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,
   nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
 return {id,cls:r.className,text:r.textContent.replace(/\s+/g,' ').trim(),title:rn?rn.getAttribute('title'):null,
  name:nm?nm.textContent.trim():null,tk:tk?tk.textContent.trim():null,rank:rk?rk.textContent.trim():null,cv:cv?cv.textContent.trim():null,mark}})"""
ICON=r"""()=>{const out=[];document.querySelectorAll('button,[role=button],a[href],summary,input[type=button]').forEach(e=>{
 if(!e.getClientRects().length)return;if(getComputedStyle(e).visibility==='hidden')return;
 const txt=(e.textContent||'').replace(/\s+/g,'');const lab=(e.getAttribute('aria-label')||e.getAttribute('title')||'').trim();
 const hasWord=/[A-Za-z가-힣0-9]{2,}/.test(txt);
 const imgAlt=[...e.querySelectorAll('img[alt]')].some(i=>i.alt.trim());
 if(!hasWord&&!lab&&!imgAlt)out.push(e.outerHTML.slice(0,140))});return out}"""
EVID=r"""()=>{const o=[];try{(PLINKS.connections||[]).forEach(c=>{if(c.confidence==='확인'&&!/^https?:\/\//.test(c.evidence_url||''))o.push((c.name||'')+' · '+(c.relationship_label||''))})}catch(e){}return o}"""

def check_mark(where,m,gap_max=16):
    if not m:bad('로고 또는 한글 배지',where,'이름 왼쪽에 로고/배지가 없음');return
    if m['w']<14 or m['h']<14:bad('로고 또는 한글 배지',where,'로고/배지가 너무 작음 %gx%g'%(m['w'],m['h']));return
    if m['img']:
        if not os.path.exists(os.path.join(ROOT,m['img'])):bad('로고 또는 한글 배지',where,'로고 파일 없음 '+m['img'])
    elif m['txt']:
        if not (re.search('[가-힣]',m['txt']) and len(m['txt'])<=4):bad('로고 또는 한글 배지',where,'로고가 없고 대체 배지가 한글 4자 이내가 아님: "%s"'%m['txt'])
    else:bad('로고 또는 한글 배지',where,'배지가 비어 있음')
    if m['nameLeft'] is not None:
        gap=m['nameLeft']-m['right']
        if gap<0 or gap>gap_max:bad('로고 또는 한글 배지',where,'로고/배지가 이름 바로 왼쪽이 아님(간격 %.0fpx)'%gap)
        if abs((m['top']+m['bottom'])/2-(m['nameTop']+m['nameBottom'])/2)>14:bad('로고 또는 한글 배지',where,'로고/배지와 이름의 세로 위치가 어긋남')
# 평가 대기 접기 + 새 탭의 표시 규칙 (데이터는 src/lens_data.js 의 ECO_* 표)
PRICE_HYPE=r'급등|폭등|급상승|급락|치솟|껑충|폭발|랠리|신고가|대박|사야|매수 추천|지금 사|수익 보장'
FOLD=r"""()=>{const t=document.querySelector('#rtbl'),more=t.querySelector('tr.rk-more .eco-more[data-fold=eco]')||[...t.querySelectorAll('tr.rk-more .eco-more')].find(b=>/관찰/.test(b.textContent||''));
 const rows=[...t.querySelectorAll('tbody tr')];let cur=null;const waitIds=[],cnt={};
 rows.forEach(r=>{if(r.classList.contains('rk-div')){cur=r.className.replace(/.*bd-/,'').trim();const c=r.querySelector('.rk-cnt');cnt[cur]=c?+c.textContent:null}else if(r.classList.contains('clk')&&cur==='wait')waitIds.push(r.dataset.id)});
 return {has:!!more,label:more?more.textContent.trim():'',open:more?more.getAttribute('aria-expanded'):null,waitIds,cnt:cnt.wait,added:(typeof ECO_ADDED!=='undefined'?ECO_ADDED:[])}}"""
def check_fold(pg,nrows):
    pg.evaluate("__dbg.setView('ranking')");pg.wait_for_timeout(300)
    f=pg.evaluate(FOLD)
    if not f['has']:bad('평가 대기 접기','랭킹 평가 대기','관찰 노드를 접는 토글이 없음');return
    seen=[i for i in f['waitIds'] if i in f['added']]
    if seen:bad('평가 대기 접기','랭킹 평가 대기','기본 상태에서 접혀야 할 관찰 노드가 보임: '+', '.join(seen[:4]))
    m=re.search(r'(\d+)곳',f['label']);folded=int(m.group(1)) if m else -1
    if f['cnt'] is None or f['cnt']!=len(f['waitIds'])+folded:bad('평가 대기 접기','랭킹 평가 대기','머리글 곳 수 %s ≠ 보이는 %d + 접힌 %d'%(f['cnt'],len(f['waitIds']),folded))
    if f['open']!='false' or '더 보기' not in f['label']:bad('평가 대기 접기','랭킹 평가 대기','접힌 상태 표시가 맞지 않음: '+f['label'])
    pg.evaluate("const b=document.querySelector('#rtbl .eco-more[data-fold=eco]')||[...document.querySelectorAll('#rtbl .eco-more')].find(x=>/관찰/.test(x.textContent||''));b&&b.click()");pg.wait_for_timeout(500)
    g=pg.evaluate(FOLD)
    shown=[i for i in g['waitIds'] if i in g['added']]
    if len(shown)!=folded or g['open']!='true':bad('평가 대기 접기','랭킹 평가 대기','펼쳤는데 관찰 노드 %d곳이 다 보이지 않음(%d)'%(folded,len(shown)))
    if g['cnt']!=len(g['waitIds']):bad('평가 대기 접기','랭킹 평가 대기','펼친 뒤 머리글 곳 수 %s ≠ 보이는 %d'%(g['cnt'],len(g['waitIds'])))
    for r in pg.evaluate("""()=>[...document.querySelectorAll('#rtbl tbody tr.clk')].map(r=>{const mk=r.querySelector('svg.dmk'),nm=r.querySelector('.rn-t b');let mark=null;
      if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
      return {id:r.dataset.id,name:nm?nm.textContent.trim():null,mark}})"""):
        if r['id'] in g['added']:check_mark('랭킹 행(펼침) %s'%(r['name'] or '?'),r['mark'])
    pg.evaluate("const b=document.querySelector('#rtbl .eco-more[data-fold=eco]')||[...document.querySelectorAll('#rtbl .eco-more')].find(x=>/관찰/.test(x.textContent||''));b&&b.click()");pg.wait_for_timeout(300)
ALERT=r"""()=>{const data=[];Object.entries(ECO_ALERT).forEach(([id,a])=>a.forEach(x=>data.push(Object.assign({id},x))));
 const cards=[...document.querySelectorAll('#dh-alert .eal')].map(c=>({id:c.dataset.id,text:(c.querySelector('.eal-t')||{textContent:''}).textContent.trim(),
  href:(c.querySelector('a.vl')||{}).href||'',st:((c.querySelector('.est')||{}).textContent||'').trim(),date:((c.querySelector('time')||{}).textContent||'').trim(),ty:((c.querySelector('.eal-ty')||{}).textContent||'').trim()}));
 const strip=(document.querySelector('#dh-alert')||{innerText:''}).innerText,top=document.querySelector('#dh-alert').getBoundingClientRect().top,stack=document.querySelector('#eco-scroll').getBoundingClientRect().top;
 return {data,cards,strip,above:top<=stack}}"""
ECO=r"""()=>{const bands=[...document.querySelectorAll('#eco-scroll .eco-band[data-k]')].map(b=>({k:b.dataset.k,h:(b.querySelector('h3')||{textContent:''}).textContent.trim(),sig:b.querySelector('.eco-sig'),
   link:(b.querySelector('.eco-sig a.vl')||{}).href||'',st:((b.querySelector('.eco-sig .est')||{}).textContent||'').trim(),chips:[...b.querySelectorAll('.eco-co')].map(c=>c.dataset.id),
   empty:!!b.querySelector('.eco-empty'),emptyTxt:((b.querySelector('.eco-empty')||{}).textContent||'').trim()})).map(b=>Object.assign(b,{sig:!!b.sig}));
 return {bands,layers:ECO_LAYERS.map(l=>l.k),names:ECO_LAYERS.map(l=>l.n),tags:ECO_TAG,signals:ECO_SIGNAL,cust:[...document.querySelectorAll('#eco-scroll .eco-cust .eco-co')].map(c=>c.dataset.id),
  fade:[...document.querySelectorAll('#eco-scroll .eco-co')].map(c=>({id:c.dataset.id,unv:c.classList.contains('unv'),op:+getComputedStyle(c).opacity,tip:c.title})),sig:Object.assign({},ECO_SIGNAL)}}"""
DECOR=r"""()=>{const out=[];
 for(const root of ['#eco-scroll','#dh-alert','#dh-cat']){const r0=document.querySelector(root);if(!r0)continue;
  r0.querySelectorAll('*').forEach(e=>{if(e.closest('svg'))return;if(e.children.length||(e.textContent||'').trim())return;
   const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;const r=e.getBoundingClientRect();if(r.width<3||r.height<3||r.width>16||r.height>16)return;
   const rad=parseFloat(cs.borderTopLeftRadius)||0;const rot=cs.transform!=='none';
   if(rad>=Math.min(r.width,r.height)/2-0.5||rot||e.tagName==='I')out.push(root+' '+e.tagName.toLowerCase()+'.'+(e.className||'')+' '+Math.round(r.width)+'x'+Math.round(r.height))});
  const bef=[...r0.querySelectorAll('*')].filter(e=>{if(e.closest('svg'))return false;const c=getComputedStyle(e,'::before'),a=getComputedStyle(e,'::after');
   return [c,a].some(p=>p.content!=='none'&&p.content!=='normal'&&parseFloat(p.width)<=16&&parseFloat(p.height)<=16&&(parseFloat(p.borderTopLeftRadius)||0)>=Math.min(parseFloat(p.width),parseFloat(p.height))/2-0.5)}).map(e=>root+' 가상 요소 '+e.className);
  out.push(...bef);
  r0.querySelectorAll('.eco-lg,.ed,.ea,.eco-nd').forEach(e=>out.push(root+' 범례/점 요소 '+e.className))}
 return out}"""
def check_decor(pg):
    for w in pg.evaluate(DECOR):bad('장식 점 금지','AI 생태계·선점 경보·공시',w)
TABS=['네트워크','랭킹','선점','포트폴리오','13F']
def check_header_dots(pg):
    """상단 날짜·시세 pill 앞 장식 점(span.dot) 금지."""
    n=pg.evaluate("document.querySelectorAll('header.top .pill .dot').length")
    if n:bad('장식 점 금지','상단 pill','span.dot %d개'%n)
def check_tabs(pg):
    labs=pg.evaluate("[...document.querySelectorAll('#tabs button')].map(b=>b.textContent.replace(/\\s+/g,' ').trim())")
    want=['%d%s'%(i+1,t) for i,t in enumerate(TABS)]
    if labs!=want:bad('탭 구성','상단 탭','탭은 %s 다섯 개여야 함 · 지금: %s'%(' · '.join(TABS),' · '.join(labs)))
    keys=pg.evaluate("document.querySelector('.bot .keys').textContent.replace(/\\s+/g,' ')")
    if '1–5 탭' not in keys:bad('탭 구성','바닥 안내','단축키 안내가 1–5 이 아님: '+keys)
    for old in ('promise','catalyst','eco'):
        if pg.evaluate("!!document.querySelector('#v-%s,[data-view=%s]')"%(old,old)):bad('탭 구성','없앤 탭 %s'%old,'화면에 흔적이 남아 있음')
    views=['network','ranking','darkhorse','portfolio','f13']
    for i,v in enumerate(views):
        pg.keyboard.press(str(i+1));pg.wait_for_timeout(120)
        cur=pg.evaluate("(document.querySelector('#tabs button.on')||{dataset:{}}).dataset.view")
        if cur!=v:bad('탭 구성','단축키 %d'%(i+1),'%s 탭이 열려야 하는데 %s'%(v,cur))
    cur0=pg.evaluate("document.querySelector('#tabs button.on').dataset.view")
    for k in ('6','7','8'):
        pg.keyboard.press(k);pg.wait_for_timeout(120)
        if pg.evaluate("document.querySelector('#tabs button.on').dataset.view")!=cur0:bad('탭 구성','단축키 '+k,'없앤 탭 단축키가 아직 동작함')
    pg.evaluate("__dbg.setView('eco')");pg.wait_for_timeout(200)
    if pg.evaluate("(document.querySelector('#tabs button.on')||{dataset:{}}).dataset.view")!='darkhorse':bad('탭 구성','#eco','옛 생태계 주소가 선점 화면을 열지 않음')
def check_promise(pg):
    """약속 대비 실적: 자료가 있는 회사에만, 항목마다 상태(확인/부분확인/미확인)와 출처 주소, 장식 점 없음"""
    pg.evaluate("__dbg.rstate.moreOpen=true;__dbg.rstate.ecoOpen=true;__dbg.setView('ranking')");pg.wait_for_timeout(500)
    ids=pg.evaluate("[...document.querySelectorAll('#rtbl tbody tr.clk')].map(r=>r.dataset.id)")
    n_with=0;n_without=0
    for i in ids:
        r=pg.evaluate("""(i)=>{const n=((MILESTONES.companies[i]||{}).items||[]).length;document.querySelector('#rtbl tr.clk[data-id="'+i+'"]').click();
         const pm=document.querySelector('#rfoot .pm');
         if(!pm)return {n,has:false,txt:/약속 대비 실적/.test(document.querySelector('#rfoot').textContent)};
         return {n,has:true,cnt:pm.querySelectorAll('.pm-it').length,
          bad:[...pm.querySelectorAll('.pm-it')].map(e=>{const st=(e.querySelector('.est')||{}).textContent,link=e.querySelector('.pm-l a[href^="http"]'),res=e.querySelector('.res');return (['확인','부분확인','미확인'].includes(st)?'':'상태 없음 ')+(link||st==='미확인'?'':'출처 없음 ')+(res?'':'결과 없음')}).filter(Boolean),
          dots:[...pm.querySelectorAll('i')].filter(e=>!e.classList.contains('est')&&!e.textContent.trim()).length,
          head:(pm.querySelector('h5em,h5 em')||{}).textContent}}""",i)
        if r['n']==0:
            n_without+=1
            if r['has'] or r['txt']:bad('약속 대비 실적','랭킹 %s'%i,'자료가 없는 회사인데 구간이 보임')
        else:
            n_with+=1
            if not r['has']:bad('약속 대비 실적','랭킹 %s'%i,'자료 %d건이 있는데 구간이 없음'%r['n']);continue
            if r['cnt']!=r['n']:bad('약속 대비 실적','랭킹 %s'%i,'항목 %d건인데 화면엔 %d건'%(r['n'],r['cnt']))
            for b in r['bad']:bad('약속 대비 실적','랭킹 %s'%i,b)
            if r['dots']:bad('장식 점 금지','약속 대비 실적 %s'%i,'빈 점 요소 %d개'%r['dots'])
    if n_with==0:bad('약속 대비 실적','랭킹','자료가 있는 회사를 하나도 못 찾음')
IMGS=r"""()=>[...document.querySelectorAll('img[src],image')].map(e=>e.getAttribute('src')||e.getAttribute('href')||e.getAttribute('xlink:href')).filter(Boolean)"""
LOADTEST=r"""async(hs)=>{const out=[];await Promise.all(hs.map(h=>new Promise(r=>{const im=new Image();im.onload=()=>{if(!im.naturalWidth)out.push(h);r()};im.onerror=()=>{out.push(h);r()};im.src=h})));return out}"""
def check_images(pg):
    """로고·사진은 전부 저장소 안 파일: 바깥 주소 금지 · 파일 있음 · 깨진 그림 0"""
    for nm in ('LOGOS','FACES','PFACES'):
        d=pg.evaluate(nm)
        for k,v in d.items():
            f=v.get('f','')
            if re.match(r'^(https?:)?//',f):bad('로고 로컬 파일','%s.%s'%(nm,k),'바깥 주소를 직접 씀: '+f)
            elif not os.path.exists(os.path.join(ROOT,'assets','logos' if nm=='LOGOS' else 'faces',f)):bad('로고 로컬 파일','%s.%s'%(nm,k),'파일 없음: '+f)
    seen=set()
    def scan(where):
        hs=sorted(set(pg.evaluate(IMGS)))
        for h in hs:
            if re.match(r'^(https?:)?//',h):bad('로고 로컬 파일',where,'바깥 주소 그림: '+h)
        new=[h for h in hs if h not in seen and not h.startswith('data:')];seen.update(new)
        for h in pg.evaluate(LOADTEST,new):bad('깨진 그림 0',where,h)
    for v in VIEWS:
        pg.evaluate("__dbg.setView('%s')"%v);pg.wait_for_timeout(600);scan('%s 탭'%v)
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
    pg.click('#lens button[data-l=lineage]');pg.wait_for_timeout(600);scan('계보');pg.click('#lens button[data-l=base]');pg.wait_for_timeout(300)
    pg.evaluate("__dbg.setView('ranking')");pg.wait_for_timeout(300)
    pg.evaluate("(()=>{const m=document.querySelector('#rtbl .eco-more');if(m)m.click()})()");pg.wait_for_timeout(300);scan('랭킹(펼침)')
    pg.evaluate("(()=>{const m=document.querySelector('#rtbl .eco-more[aria-expanded=true]');if(m)m.click()})()");pg.wait_for_timeout(200)
    # 네트워크 그림에는 한글 글자 배지가 없어야 한다(회사는 로고, 묶음은 선 아이콘, 그 밖은 영문 이니셜)
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
    for t in pg.evaluate("[...document.querySelectorAll('#gsvg text.tkb,#gsvg text.ini')].map(e=>e.textContent)"):
        if re.search('[가-힣]',t):bad('네트워크 글자 배지 금지','네트워크 노드',t)
def check_lineage(pg):
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
    strip=lambda:pg.evaluate("!!document.querySelector('#nvStrip')")
    if strip():bad('아래 띠는 관점에 맞게','전체','숨은 접점 줄이 있음')
    pg.click('#lens button[data-l=lineage]');pg.wait_for_timeout(700)
    r=pg.evaluate("""()=>({more:document.querySelectorAll('#lineage .ln-more').length,n:document.querySelectorAll('#lineage .ln-n').length,total:+document.querySelector('#lineage').dataset.total,
      strip:!!document.querySelector('#nvStrip'),dots:document.querySelectorAll('#lineage .ln-dot').length,
      noav:[...document.querySelectorAll('#lineage .ln-n')].filter(b=>!b.querySelector('.ln-av')).length,
      keyRing:document.querySelectorAll('#lineage .ln-av.k2,#lineage .ln-av.k3').length})""")
    if r['more']:bad('계보 펼침','계보','접힘 버튼 %d개'%r['more'])
    if r['n']!=r['total']:bad('계보 펼침','계보','칸 %d개만 보임 (전체 %d)'%(r['n'],r['total']))
    if r['strip']:bad('아래 띠는 관점에 맞게','계보','숨은 접점 줄이 있음')
    if r['dots']:bad('장식 점 금지','계보','점 요소 %d개'%r['dots'])
    if r['noav']:bad('계보 펼침','계보','사진·로고·이니셜이 없는 칸 %d개'%r['noav'])
    if r['keyRing']<2:bad('계보 펼침','계보','핵심 인물 테두리가 없음')
    pg.click('#lens button[data-l=base]');pg.wait_for_timeout(400)
    if strip():bad('아래 띠는 관점에 맞게','전체','숨은 접점 줄이 있음')
def check_eco_scores(pg):
    pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('#dh-filt button[data-f=all]').click()");pg.wait_for_timeout(200)
    leaps=pg.evaluate("__dbg.leapPool().map(x=>x.o.id)")
    chips=pg.evaluate("""()=>[...document.querySelectorAll('#eco-scroll .eco-band[data-k] .eco-co')].map(c=>({id:c.dataset.id,role:c.dataset.role,rk:c.dataset.rk,roleTxt:(c.querySelector('.eco-role')||{textContent:''}).textContent.trim(),sc:!!c.querySelector('.eco-sc'),bar:!!c.querySelector('.eco-bar'),h:Math.round(c.getBoundingClientRect().height),tr:c.querySelector('.eco-n').scrollWidth>c.querySelector('.eco-n').clientWidth+1,place:__dbg.ecoPlace(__dbg.nodes.find(n=>n.id===c.dataset.id))}))""")
    if not chips:bad('선점 층 자리','선점','칩이 없음')
    hs=set()
    for c in chips:
        hs.add(c['h'])
        if c['sc'] or c['bar']:bad('선점 층 자리','칩 %s'%c['id'],'철학 점수나 막대가 남아 있음')
        if c['place']!=c['role']:bad('선점 층 자리','칩 %s'%c['id'],'자리 %s ≠ %s'%(c['role'],c['place']))
        if c['role']=='leap':
            if c['roleTxt']!='선점 '+c['rk']:bad('선점 층 자리','칩 %s'%c['id'],'글자 %s'%c['roleTxt'])
        elif c['role']=='order':
            if c['roleTxt']!='질서':bad('선점 층 자리','칩 %s'%c['id'],'질서 글자가 아님: '+c['roleTxt'])
        elif c['role']=='seat':
            if c['roleTxt']:bad('선점 층 자리','칩 %s'%c['id'],'자리 글자가 있으면 안 됨: '+c['roleTxt'])
        else:bad('선점 층 자리','칩 %s'%c['id'],'알 수 없는 자리 '+str(c['role']))
        if c['tr']:bad('선점 층 자리','칩 %s'%c['id'],'이름이 잘림')
    if len(hs)>1:bad('선점 층 자리','칩 높이','칩 높이가 제각각: %s'%sorted(hs))
    got=[c['id'] for c in sorted((c for c in chips if c['role']=='leap'),key=lambda c:int(c['rk'] or 0))]
    if got!=leaps:bad('선점 층 자리','선점 후보','층에 올라온 순위 %s ≠ 후보 %s'%(got,leaps))
    order=pg.evaluate("""()=>[...document.querySelectorAll('#eco-scroll .eco-band[data-k] .eco-row')].map(r=>[...r.querySelectorAll('.eco-co')].map(c=>c.dataset.role==='leap'?1000-(+c.dataset.rk||0):c.dataset.role==='order'?100:0))""")
    for i,row in enumerate(order):
        if row!=sorted(row,reverse=True):bad('선점 층 자리','층 %d'%(i+1),'선점·질서·나머지 순이 아님: %s'%row)
    for f,role in (('leap','leap'),('order','order')):
        pg.evaluate("document.querySelector('#dh-filt button[data-f=%s]').click()"%f);pg.wait_for_timeout(200)
        badf=pg.evaluate("""(role)=>[...document.querySelectorAll('#eco-scroll .eco-band[data-k] .eco-co')].filter(c=>c.dataset.role!==role).map(c=>c.dataset.id)""",role)
        if badf:bad('선점 층 자리','필터 '+f,'다른 자리가 남음: '+', '.join(badf[:6]))
    pg.evaluate("document.querySelector('#dh-filt button[data-f=all]').click()");pg.wait_for_timeout(200)
def check_eco_alerts(pg):
    pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(500)
    a=pg.evaluate(ALERT)
    texts={x['text'] for x in a['data']}
    for x in a['data']:
        if x['type'] not in ('sold_out','supply_short','price_up'):bad('경보는 데이터 문구만',x['id'],'알 수 없는 종류 '+str(x['type']))
        if not re.match(r'https?://',x.get('source_url') or ''):bad('경보는 데이터 문구만',x['id'],'출처 주소가 없음')
        if x['st'] not in ('확인','부분확인','미확인'):bad('경보는 데이터 문구만',x['id'],'확인 표시가 없음')
        if re.search(PRICE_HYPE,x['text']):bad('가격 급등 표현 금지',x['id'],x['text'])
    last=None;ids=set()
    for c in a['cards']:
        if c['text'] not in texts:bad('경보는 데이터 문구만',c['id'],'화면 문구가 ECO_ALERT 에 없음: '+c['text'])
        if re.search(PRICE_HYPE,c['text']):bad('가격 급등 표현 금지',c['id'],c['text'])
        if not c['href'].startswith('http'):bad('경보는 데이터 문구만',c['id'],'출처 링크가 없음')
        if c['st'] not in ('확인','부분확인','미확인'):bad('경보는 데이터 문구만',c['id'],'확인 표시가 없음')
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}',c['date']):bad('경보는 데이터 문구만',c['id'],'날짜가 없음')
        if last is not None and c['date']>last:bad('경보 최신순','선점 맨 위 띠','%s(%s)가 앞의 %s 보다 늦은 날짜'%(c['id'],c['date'],last))
        last=c['date'];ids.add(c['id'])
    miss={x['id'] for x in a['data']}-ids
    if miss:bad('경보는 데이터 문구만','선점 맨 위 띠','경보가 있는데 카드가 없음: '+', '.join(sorted(miss)))
    check_decor(pg)
    if a['data'] and not a['above']:bad('경보는 데이터 문구만','선점','경보 띠가 가치사슬 위에 있지 않음')
    if re.search(PRICE_HYPE,a['strip']):bad('가격 급등 표현 금지','선점 맨 위 띠',a['strip'][:80])
    for r in pg.evaluate("""()=>[...document.querySelectorAll('#dh-alert .eal')].map(c=>{const mk=c.querySelector('svg.dmk'),nm=c.querySelector('.eal-n span');let mark=null;
      if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
      return {id:c.dataset.id,name:nm?nm.textContent.trim():null,mark}})"""):check_mark('경보 카드 %s'%r['name'],r['mark'])
    # 선점 후보·미발견 카드도 같은 규칙
    for r in pg.evaluate("""()=>[...document.querySelectorAll('#dh-leap .t3,#dh-watch .t3')].map(c=>{const mk=c.querySelector('svg.dmk'),nm=c.querySelector('.cn span');let mark=null;
      if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
      return {id:c.dataset.id,name:nm?nm.textContent.trim():null,mark}})"""):check_mark('선점 카드 %s'%r['name'],r['mark'])
    check_cats(pg)
    check_leap_layer(pg)
def check_cats(pg):
    """다음에 볼 공시: CATALYSTS 종목×시점(done 제외)이 경보 아래·가치사슬 위에 카드로. 일정 탭 없음."""
    pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(300)
    r=pg.evaluate("""()=>{const data=CATALYSTS.filter(c=>c.k!=='done').map(c=>({id:c.id||null,see:c.see||'',t:c.t||'',when:c.when||'',k:c.k||''}));
      const cards=[...document.querySelectorAll('#dh-cat .eal')].map(c=>({id:c.dataset.id,see:((c.querySelector('.eal-t')||{}).textContent||'').trim(),ty:((c.querySelector('.eal-ty')||{}).textContent||'').trim()}));
      const box=document.querySelector('#dh-cat'),eco=document.querySelector('#eco-scroll'),al=document.querySelector('#dh-alert');
      const above=box&&eco?box.getBoundingClientRect().top<=eco.getBoundingClientRect().top:false;
      const afterAlert=!al||!box||!al.children.length||box.getBoundingClientRect().top+1>=al.getBoundingClientRect().top;
      return {data,cards,above,afterAlert,hasTab:!!document.querySelector('#v-catalyst,[data-view=catalyst]'),head:((box&&box.querySelector('.eal-h span'))||{textContent:''}).textContent.trim()}}""")
    if r['hasTab']:bad('탭 구성','일정 탭','다음에 볼 공시를 넣으면서 일정 탭이 다시 생김')
    if r['head']!='다음에 볼 공시':bad('다음에 볼 공시','선점','머리글이 없음: '+r['head'])
    if not r['data']:bad('다음에 볼 공시','CATALYSTS','앞으로 볼 공시 행이 없음');return
    if not r['above']:bad('다음에 볼 공시','선점','가치사슬 위에 있지 않음')
    if not r['afterAlert']:bad('다음에 볼 공시','선점','경보 띠 아래에 있지 않음')
    if len(r['cards'])!=len(r['data']):bad('다음에 볼 공시','선점','데이터 %d행 · 카드 %d개'%(len(r['data']),len(r['cards'])))
    texts={c['see'] for c in r['cards']}
    for x in r['data']:
        if not x['id']:bad('다음에 볼 공시',x['t'] or '?','회사 id 없음')
        if not x['see']:bad('다음에 볼 공시',x['id'] or x['t'],'볼 것(see) 없음')
        if x['k'] not in ('date','plan','unv'):bad('다음에 볼 공시',x['id'] or x['t'],'날짜 종류 %s'%x['k'])
        if re.search(PRICE_HYPE,x['see']+' '+x['t']):bad('가격 급등 표현 금지','공시 '+str(x['id']),x['see'] or x['t'])
        hit=any(x['see'] in t for t in texts)
        if not hit:bad('다음에 볼 공시',x['id'] or x['t'],'카드에 볼 것이 없음: '+x['see'])
    for c in r['cards']:
        if c['ty'] not in ('확정일','예정','날짜 미확인'):bad('다음에 볼 공시',c['id'],'날짜 확신 표시 없음: '+c['ty'])
        if re.search(PRICE_HYPE,c['see']):bad('가격 급등 표현 금지','공시 카드 '+str(c['id']),c['see'])
    for row in pg.evaluate("""()=>[...document.querySelectorAll('#dh-cat .eal')].map(c=>{const mk=c.querySelector('svg.dmk'),nm=c.querySelector('.eal-n span');let mark=null;
      if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
      return {id:c.dataset.id,name:nm?nm.textContent.trim():null,mark}})"""):
        check_mark('공시 카드 %s'%row['name'],row['mark'])
def check_leap_layer(pg):
    """선점 층 성장: 네트워크가 기본. 요청 종목은 연결 없어도 병목+선행이면 후보. 성장만으로는 층 아님. LIVE에서 성장 확인 후 층 제외. 비상장 미약은 선점, 핵심 기반은 랭킹."""
    pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(400)
    r=pg.evaluate("""()=>{const hist=['nebius','micron','sndk'];
      /* 2026-10-11 리더 0점 규칙: Nebius 창업자 칸이 빠져 다섯 조건 유력→없음 · 점수 48 → 선점 연결 트랙 밖. 요청 종목 워치는 유지 */
      const liveWant=[];
      const grownOut=['micron','sndk'];
      const pool=__dbg.leapPool().map(x=>({id:x.o.id,sc:x.sc,track:x.track}));
      const cards=[...document.querySelectorAll('#dh-leap .t3')].map(c=>c.dataset.id);
      const chips=[...document.querySelectorAll('#eco-scroll .eco-co')].filter(c=>c.dataset.role==='leap').map(c=>({id:c.dataset.id,rk:c.dataset.rk,txt:(c.querySelector('.eco-role')||{}).textContent||''}));
      const leap=document.querySelector('#dh-leap'),cat=document.querySelector('#dh-cat'),al=document.querySelector('#dh-alert'),eco=document.querySelector('#eco-scroll');
      const afterAlert=!al||!leap||!al.children.length||leap.getBoundingClientRect().top+1>=al.getBoundingClientRect().top;
      const beforeCat=!cat||!leap||leap.getBoundingClientRect().top<=cat.getBoundingClientRect().top;
      const beforeEco=!eco||!leap||leap.getBoundingClientRect().top<=eco.getBoundingClientRect().top;
      const thenAt={micron:'2025-01-15',sndk:'2025-06-01',nebius:'2025-10-15'};
      const amazon=__dbg.CO.find(o=>o.id==='amazon');
      const armada=__dbg.CO.find(o=>o.id==='armada');
      const tesla=__dbg.CO.find(o=>o.id==='tesla');
      const nvidia=__dbg.CO.find(o=>o.id==='nvidia');
      const intel=__dbg.CO.find(o=>o.id==='intel');
      const palantir=__dbg.CO.find(o=>o.id==='palantir');
      const sndk=__dbg.CO.find(o=>o.id==='sndk');
      const wdc=__dbg.CO.find(o=>o.id==='wdc');
      const asked=['tesla','nvidia','palantir','intel','sndk','micron','nebius'];
      const watch=asked.map(id=>{const o=__dbg.CO.find(x=>x.id===id);const A=__dbg.netAccessOf(o)||{};return {id,watch:!!__dbg.investWatch(o),outside:!!A.outside,leap:!!__dbg.leapGate(o),ready:!!__dbg.evalReady(o)}});
      const gate=Object.fromEntries(hist.map(id=>[id,{ok:__dbg.leapGate(__dbg.CO.find(o=>o.id===id)),layerNow:!!__dbg.leapLayerGate(__dbg.CO.find(o=>o.id===id)),sc:__dbg.leapScore(__dbg.CO.find(o=>o.id===id)),tr:__dbg.leapTrack(__dbg.CO.find(o=>o.id===id)),then:__dbg.leapThen(__dbg.CO.find(o=>o.id===id),thenAt[id]),layerAsOf:!!__dbg.leapLayerGate(__dbg.CO.find(o=>o.id===id),thenAt[id]),grew:!!__dbg.leapGrowthOk(__dbg.CO.find(o=>o.id===id),thenAt[id]),lead:!!__dbg.leapLeadOk(__dbg.CO.find(o=>o.id===id),thenAt[id]),nowLead:!!__dbg.leapLeadOk(__dbg.CO.find(o=>o.id===id))}]));
      return {hist,liveWant,grownOut,pool,cards,chips,afterAlert,beforeCat,beforeEco,amazonLayer:!!__dbg.leapLayerGate(amazon),amazonLead:!!__dbg.leapLeadOk(amazon),amazonGrowth:!!__dbg.leapGrowthOk(amazon),armadaLeap:!!__dbg.leapGate(armada),armadaListed:!!__dbg.isListedCo(armada),teslaLeap:!!__dbg.leapGate(tesla),teslaRank:!!__dbg.evalReady(tesla),nvidiaLeap:!!__dbg.leapGate(nvidia),nvidiaRank:!!__dbg.evalReady(nvidia),intelRank:!!__dbg.evalReady(intel),palantirLeap:!!__dbg.leapGate(palantir),palantirRank:!!__dbg.evalReady(palantir),sndkOut:!!((__dbg.netAccessOf(sndk)||{}).outside),sndkWatch:!!__dbg.investWatch(sndk),wdcWatch:!!__dbg.investWatch(wdc),watch,gate}}""")
    if not r['afterAlert']:bad('선점 층 성장','선점','후보 카드가 경보 띠 아래에 있지 않음')
    if not r['beforeCat']:bad('선점 층 성장','선점','후보 카드가 다음에 볼 공시보다 위에 있지 않음')
    if not r['beforeEco']:bad('선점 층 성장','선점','후보 카드가 가치사슬 위에 있지 않음')
    if r['amazonLayer'] or r['amazonLead']:bad('선점 층 성장','amazon','성장만으로 층이 열리면 안 됨')
    if not r['amazonGrowth']:bad('선점 층 성장','amazon','대조군 성장 근거가 없음')
    for i in r['grownOut']:
        g=r['gate'][i]
        if g['ok'] or g['layerNow']:bad('선점 층 성장',i,'성장 확인 뒤 LIVE 층에 남음')
        if i in [x['id'] for x in r['pool']]:bad('선점 층 성장',i,'성장 확인 뒤 선점 풀에 남음')
        if i in r['cards']:bad('선점 층 성장',i,'성장 확인 뒤 선점 카드에 남음')
        if not g['nowLead']:bad('선점 층 성장',i,'선행 기록이 사라짐')
        if not g['then'] or not g['layerAsOf']:bad('선점 층 성장',i,'역사 asOf 층이 깨짐')
        if g['grew']:bad('선점 층 성장',i,'예전 날짜에 이미 매출 공시를 쓰고 있음')
        if not g['lead']:bad('선점 층 성장',i,'예전 날짜에 선행 공시가 없음')
    for i in r['liveWant']:
        g=r['gate'][i]
        if not g['ok']:bad('선점 층 성장',i,'자격이 안 됨')
        if not (g['sc']>0):bad('선점 층 성장',i,'점수가 0')
        if g['tr'] not in ('layer','both','lead','net'):bad('선점 층 성장',i,'트랙이 아님: '+str(g['tr']))
        if not g['nowLead']:bad('선점 층 성장',i,'선행 공시 없이 자격')
        if not g['then']:bad('선점 층 성장',i,'예전 날짜로 되감으면 자격이 안 됨')
        if g['grew']:bad('선점 층 성장',i,'예전 날짜에 이미 매출 공시를 쓰고 있음')
        if not g['lead']:bad('선점 층 성장',i,'예전 날짜에 선행 공시가 없음')
        if i not in [x['id'] for x in r['pool']]:bad('선점 층 성장',i,'선점 풀에 없음')
        if i not in r['cards']:bad('선점 층 성장',i,'선점 후보 카드에 없음')
    if not r['armadaLeap'] or r['armadaListed']:bad('선점 층 성장','armada','비상장 미약이 선점이 아님')
    if 'armada' not in [x['id'] for x in r['pool']]:bad('선점 층 성장','armada','선점 풀에 없음')
    if 'armada' not in r['cards']:bad('선점 층 성장','armada','선점 후보 카드에 없음')
    # 2026-10-16: Tesla는 매출 감소로 관찰(랭킹 밖)일 수 있음 · 선점이 아니기만 하면 됨
    if r['teslaLeap']:bad('선점 층 성장','tesla','핵심이 된 곳은 랭킹에 남고 선점이 아님')
    if r['nvidiaLeap'] or not r['nvidiaRank']:bad('선점 층 성장','nvidia','핵심이 된 곳은 랭킹에 남고 선점이 아님')
    if r['palantirLeap'] or not r['palantirRank']:bad('선점 층 성장','palantir','핵심이 된 곳은 랭킹에 남고 선점이 아님')
    if not r['watch'] or not any(w['id']=='intel' and w['watch'] for w in r['watch']):bad('선점 층 성장','intel','요청 종목이 워치가 아님')
    if not r['sndkOut'] or not r['sndkWatch']:bad('선점 층 성장','sndk','그래프 밖 요청 종목이 처리되지 않음')
    if r['wdcWatch']:bad('선점 층 성장','wdc','요청하지 않은 밖이 워치에 들어옴')
    for w in r['watch']:
        if not w['watch']:bad('선점 층 성장',w['id'],'요청 종목이 워치가 아님')
        if w['id'] in ('nvidia','palantir') and (w['leap'] or not w['ready']):bad('선점 층 성장',w['id'],'커진 요청 종목은 랭킹이어야 함')
        if w['id']=='intel' and w['leap']:bad('선점 층 성장',w['id'],'요청 종목이 선점이면 안 됨')
        if w['id'] in ('sndk','micron') and w['leap']:bad('선점 층 성장',w['id'],'성장 확인 뒤에도 LIVE 선점')
def check_eco_tab(pg):
    pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#dh-filt button[data-f=all]').click()");pg.wait_for_timeout(200)
    e=pg.evaluate(ECO)
    if [b['k'] for b in e['bands']]!=e['layers']:bad('AI 생태계 층 순서','AI 생태계 탭','층 순서가 ECO_LAYERS 와 다름: '+','.join(b['k'] for b in e['bands']))
    on=[i for b in e['bands'] for i in b['chips']]
    if len(on)!=len(set(on)):bad('AI 생태계 층 순서','AI 생태계 탭','한 회사가 두 번 나옴')
    for b in e['bands']:
        if not b['sig']:bad('AI 생태계 신호 줄','층 %s'%b['k'],'신호 줄이 없음')
        sg=e['signals'].get(b['k'])
        if sg:
            if not b['link'].startswith('http'):bad('AI 생태계 신호 줄','층 %s'%b['k'],'출처 링크가 없음')
            if b['st'] not in ('확인','부분확인','미확인'):bad('AI 생태계 신호 줄','층 %s'%b['k'],'확인 표시가 없음')
            if re.search(PRICE_HYPE,sg['text']):bad('가격 급등 표현 금지','층 %s 신호'%b['k'],sg['text'])
        elif '미확인' not in b['st']:bad('AI 생태계 신호 줄','층 %s'%b['k'],'신호가 없는데 미확인 표시가 없음')
        if not b['chips'] and not b['empty']:bad('AI 생태계 빈 층','층 %s'%b['k'],'회사가 없는데 빈 상태 문구가 없음')
    for f in e['fade']:
        if f['unv'] and f['op']>=0.9:bad('AI 생태계 상태 표현','AI 생태계 %s'%f['id'],'미확인 회사가 옅게 보이지 않음(투명도 %g)'%f['op'])
        if not f['unv'] and f['op']<0.9:bad('AI 생태계 상태 표현','AI 생태계 %s'%f['id'],'확인·부분확인 회사가 옅게 보임(투명도 %g)'%f['op'])
        if not re.search('확인|미확인|부분확인',f['tip']):bad('AI 생태계 상태 표현','AI 생태계 %s'%f['id'],'상태가 툴팁·aria-label 글로도 안 적힘')
    check_decor(pg)
    for r in pg.evaluate("""()=>[...document.querySelectorAll('#eco-scroll .eco-co')].map(c=>{const mk=c.querySelector('svg.dmk'),nm=c.querySelector('.eco-n');let mark=null;
      if(mk){const im=mk.querySelector('image'),tx=mk.querySelector('text'),b=mk.getBoundingClientRect(),n=nm?nm.getBoundingClientRect():null;mark={img:im?im.getAttribute('href'):null,txt:tx?tx.textContent.trim():null,w:b.width,h:b.height,right:b.right,top:b.top,bottom:b.bottom,nameLeft:n?n.left:null,nameTop:n?n.top:null,nameBottom:n?n.bottom:null}}
      return {id:c.dataset.id,name:nm?nm.textContent.trim():null,mark}})"""):
        check_mark('AI 생태계 %s'%r['name'],r['mark'])
        if r['name'] and re.search(r'\(|（|\bvia\b|경유| / ',r['name']):bad('기업명 옆 괄호 별칭 금지','AI 생태계 %s'%r['name'],r['name'])
    # 회사를 누르면 기존 회사 패널이 열린다
    if on:
        pg.evaluate("document.querySelector('#eco-scroll .eco-co').click()");pg.wait_for_timeout(300)
        if not pg.evaluate("!!document.querySelector('#eco-side .up')"):bad('AI 생태계 회사 패널','AI 생태계 탭','회사를 눌러도 상세 패널이 열리지 않음')
        pg.evaluate("document.querySelector('#eco-scroll .eco-co.on').click()")
JARGON=[
 # 풀어 쓰지 않은 업계 말(한글)
 '온톨로지','오케스트레이션','이질','이기종','레이어','스택','파이프라인','풀스택','하이퍼스케일','워크로드','워크플로','프레임워크','아키텍처','솔루션','인텔리전스','임베디드','에어갭','소버린','락인','수직계열화','디지털트윈','레드팀','에이전틱','온체인','스테이블코인','가이던스','컨센서스','어닝','워런트','컴퓨트','페이로드','가속기','밸류체인','벤치마크','엣지','디바이스','컨소시엄','파운드리','계층형','네오클라우드','프런티어','플러그인','인프라 레이어',
 # 영어 약어 · 서류 이름
 r'\bAPI\b',r'\bSDK\b',r'\bGPU',r'\bCPU',r'\bHBM',r'\bDRAM',r'\bNAND',r'\bHDD',r'NVLink',r'CUDA',r'\bRPO\b',r'\bFCF\b',r'\bIR\b',r'\bPR\b',r'DEF 14A',r'\b10-[KQ]\b',r'\b8-K\b',r'\b20-F\b',r'\b6-K\b',r'Form D',r'\bSEC\b',r'SC 13[DG]',r'FY\d',r'\bQ[1-4]\b',r'\d[QH][1-4]\b',r'\bH[12]\b',r'YoY',r'\bMOU\b',r'\bJV\b',r'\bSI\b',r'\bLFP\b',r'\bRAN\b',r'\bEDA\b',r'\bEUV\b',r'\bHPC\b',r'C-UAS',r'x402',r'\bOS\b',r'\bBPS\b',r'\bACP\b',r'\bSCA\b',r'\bOCI\b',r'\bZEE\b',r'NGC2',r'\bACES\b',r'\bHSR\b',r'\bUAM\b',r'AFOSI',r'\bDLA\b',r'\bMNO\b',r'eVTOL',r'\bEMS\b',r'\bCSP\b',r'\bXPU\b',r'\bTCV\b',r'\bSOCAMM\b',r'\bFDIC\b',r'\bDART\b',r'\bKRX\b',
 # 서류 이름 · 출처 말투가 줄 안에 남은 것
 r'Systems-of-Systems',r'Series [A-Z]\b',r'ARDP',r'sBLA',r'T-cell',r'USDC',r'AI-first',r'agentic',r'AI/ML',r'Edge AI',r'Constellation as',r'\bIT\b',r'\bDS(부문)?(?![A-Za-z])',
 '사업보고서','연차보고서 §','위키백과','§',
]
def _wb(t):
    # 한글 바로 옆에서도 단어 경계가 먹도록(\b 는 한글을 글자로 봄)
    if t.startswith(r'\b'):t=r'(?<![A-Za-z0-9])'+t[2:]
    if t.endswith(r'\b'):t=t[:-2]+r'(?![A-Za-z0-9])'
    return t
JARGON_RE=re.compile('|'.join(_wb(t) for t in JARGON))
# 말 바꾸기 뒤 조사가 틀어졌거나 이름이 잘린 흔적
BROKEN_RE=re.compile(r'(메모리이|메모리은|메모리가 이|위탁생산가|위탁생산이 이|수직이착륙기이|반도체이 |, \)|\(\)|\(,|\b[A-Z]$|\.\.\.$)')
def check_jargon(pg):
    """패널 줄 쉬운 말: 일곱 축 줄(접힌 상태에 보이는 한 줄)에 업계 말·영어 약어·서류 이름이 없어야 한다. 줄은 UPLINE 표나 upPlain 이 쉬운 말로 바꾼 표시용 글이고, 원문(근거)은 그대로"""
    rows=pg.evaluate("()=>__dbg.CO.filter(o=>!o.isHub).map(o=>({id:o.id,name:o.name,rows:__dbg.upAxes(o).map(r=>[r.n,r.st,r.line])}))")
    n=0;own=0
    for c in rows:
        for ax,st,line in c['rows']:
            if not line:continue
            n+=1
            m=JARGON_RE.search(line)
            if m:bad('패널 줄 쉬운 말','%s · %s'%(c['name'],ax),'「%s」 → %s'%(m.group(0),line))
            m=BROKEN_RE.search(line)
            if m:bad('패널 줄 쉬운 말','%s · %s'%(c['name'],ax),'조사·잘림 흔적 「%s」 → %s'%(m.group(0),line))
            if not st:bad('패널 줄 쉬운 말','%s · %s'%(c['name'],ax),'확인 상태가 없음')
            if len(line)>80:bad('패널 줄 쉬운 말','%s · %s'%(c['name'],ax),'한 줄이 너무 김(80자 넘음)(%d자)'%len(line))
    print('패널 줄 %d개 · 회사 %d곳 쉬운 말 검사'%(n,len(rows)))

def check_panel(pg):
    """한 회사 패널: 네트워크·랭킹·AI 생태계가 같은 함수(companyPanel)를 쓰고, 같은 회사는 세 곳에서 똑같이 보인다. 축은 일곱 줄(상태·미터·한 줄), 옛 막대·레이더·긴 목록 없음"""
    app=open(os.path.join(ROOT,'src/app.js'),encoding='utf-8').read()
    if not re.search(r'function companyPanel\(',app):bad('한 회사 패널 공통 함수','src/app.js','companyPanel 함수가 없음')
    for fn in ['renderDrawer','rSide','ecoSide']:
        m=re.search(r'function '+fn+r'\b.*?\n(?=function |\Z)',app,re.S)
        if not m or 'companyPanel(' not in m.group(0):bad('한 회사 패널 공통 함수','src/app.js function %s'%fn,'companyPanel 을 쓰지 않음')
    for old in ['philExplain','radar8','keyChips']:
        if re.search(r'\b'+old+r'\(',app):bad('한 회사 패널 공통 함수','src/app.js','옛 표시 %s 가 남아 있음'%old)
    ids=['palantir','spacex','archer','hd','oracle','nvidia','anduril','samsung']
    AXN=['창업자','새 구조','판 바뀜','쌓이는 힘','AI 가속','독점','비밀']
    for i in ids:
        pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
        pg.evaluate("__dbg.selectNode('%s')"%i);pg.wait_for_timeout(250)
        a=pg.evaluate("(()=>{const e=document.querySelector('#drawer .up');return e?e.outerHTML:null})()")
        pg.evaluate("__dbg.rstate.moreOpen=true;__dbg.rstate.ecoOpen=true;__dbg.setView('ranking')");pg.wait_for_timeout(300)
        pg.evaluate("document.querySelectorAll('.eco-more[aria-expanded=false],.rk-prev[aria-expanded=false]').forEach(b=>b.click())");pg.wait_for_timeout(300)
        pg.evaluate("(i)=>{if(__dbg.rstate.sel!==i){const r=document.querySelector('#rtbl tr.clk[data-id=\"'+i+'\"]');if(r)r.click()}}",i);pg.wait_for_timeout(300)
        b=pg.evaluate("(()=>{const e=document.querySelector('#rfoot .up');return e?e.outerHTML:null})()")
        pg.evaluate("__dbg.setView('darkhorse')");pg.wait_for_timeout(300)
        pg.evaluate("document.querySelector('#dh-filt button[data-f=all]').click()");pg.wait_for_timeout(150)
        c=pg.evaluate("(i)=>{const e=document.querySelector('#eco-scroll .eco-co[data-id=\"'+i+'\"]');if(!e)return 'none';if(!e.classList.contains('on'))e.click();const u=document.querySelector('#eco-side .up');return u?u.outerHTML:null}",i)
        nz=lambda t:re.sub(r'dm\d+|pf\d+|g\d{3,}','ID',t) if t else t
        a,b=nz(a),nz(b)
        if c not in ('none',None):c=nz(c)
        if a is None:bad('한 회사 패널','네트워크 %s'%i,'패널이 안 열림');continue
        if b is None:bad('한 회사 패널','랭킹 %s'%i,'패널이 안 열림');continue
        if a!=b:
            k=next((n for n,(x,y) in enumerate(zip(a,b)) if x!=y),min(len(a),len(b)))
            bad('한 회사 패널','%s'%i,'네트워크와 랭킹의 패널이 다름: …%s | %s'%(a[max(0,k-30):k+40],b[max(0,k-30):k+40]))
        if c not in ('none',None) and c!=a:bad('한 회사 패널','%s'%i,'선점의 패널이 다름')
        if c is None:bad('한 회사 패널','선점 %s'%i,'패널이 안 열림')
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
    pg.evaluate("__dbg.selectNode('palantir')");pg.wait_for_timeout(250)
    r=pg.evaluate("""()=>{const u=document.querySelector('#drawer .up');return {names:[...u.querySelectorAll('.up-r .up-rh b')].map(e=>e.textContent),
      est:[...u.querySelectorAll('.up-r')].map(e=>(e.querySelector('.est')||{}).textContent),meters:u.querySelectorAll('.up-r .up-m').length,
      lines:[...u.querySelectorAll('.up-r .up-l')].filter(e=>e.textContent.trim()).length,old:u.querySelectorAll('svg.rd8,.pe,.pe-axes,.ev-row').length+document.querySelectorAll('#drawer svg.rd8').length,
      head:{mk:!!u.querySelector('.up-h svg.dmk'),nm:!!u.querySelector('.up-h h4'),sc:!!u.querySelector('.up-sc b'),band:!!u.querySelector('.up-band')},
      side:[...u.querySelectorAll('.up-s b')].map(e=>e.textContent),more:!!u.querySelector('details.up-more > summary'),open:u.querySelector('details.up-more').open}}""")
    # 제목은 짧은 쉬운 말(공백 빼고 4자 이하), 문장·질문 꼴(…는가 · …인가 · ?) 금지
    for t in r['names']+r['side']+['옆 정보','더 보기','숨은 준비','열린 때']:
        if len(t.replace(' ',''))>4 or re.search(r'(는가|인가|할까|\?)$',t):bad('패널 제목 짧게','패널 제목','「%s」 — 공백 빼고 4자 이하의 쉬운 말이어야 함'%t)
    if r['names']!=AXN:bad('한 회사 패널','축 이름','일곱 줄 순서가 다름: '+', '.join(r['names']))
    if any(x not in ('확인','부분확인','미확인') for x in r['est']):bad('한 회사 패널','축 상태','확인/부분확인/미확인이 아닌 표시')
    if r['meters']!=7 or r['lines']!=7:bad('한 회사 패널','축 줄','미터 %d · 근거 한 줄 %d (각 7이어야 함)'%(r['meters'],r['lines']))
    if r['old']:bad('한 회사 패널','옛 표시','레이더·긴 근거 표가 남아 있음')
    if not all(r['head'].values()):bad('한 회사 패널','머리','로고·이름·확신·묶음 중 빠진 것 '+str(r['head']))
    if not r['more'] or r['open']:bad('한 회사 패널','자세히 보기','접힌 ‘자세히 보기’가 없음')
    for k in ['핵심도','연결','정부 계약']:
        if k not in r['side']:bad('한 회사 패널','옆 정보','%s 줄 없음'%k)
    g=pg.evaluate("""()=>{const u=document.querySelector('#drawer .up');const bd=e=>parseFloat(getComputedStyle(e).borderTopWidth)+parseFloat(getComputedStyle(e).borderRadius);
      return {segs:[...u.querySelectorAll('.up-r')].map(r=>r.querySelectorAll('.up-seg i').length),chip:[...u.querySelectorAll('.up-r .est')].filter(e=>getComputedStyle(e).borderTopWidth!=='0px').length,
        score:parseFloat(getComputedStyle(u.querySelector('.up-sc b')).fontSize),tiles:u.querySelectorAll('.up-tiles .up-s').length,bar:u.querySelectorAll('.up-sc .up-tr').length}}""")
    if any(x!=5 for x in g['segs']):bad('패널 그래픽 우선','축 줄','칸 5개짜리 그래프가 아닌 줄이 있음 '+str(g['segs']))
    if g['chip']:bad('패널 그래픽 우선','축 상태','상태가 글자 칩(테두리 상자)으로 나옴 %d곳'%g['chip'])
    if g['score']<36:bad('패널 그래픽 우선','확신 점수','확신 점수가 머리의 가장 큰 글씨가 아님(%gpx)'%g['score'])
    if g['tiles']<3:bad('패널 그래픽 우선','옆 정보','옆 정보가 타일로 나오지 않음')
    print('한 회사 패널 %d곳 · 네트워크=랭킹=선점 같은 모양 검사'%len(ids))
def check_unique(pg):
    """비밀 한 줄 · 유일한 점 · 경쟁 없는 계약 비중: 자료 없으면 칸 전체 숨김, 보이는 줄마다 상태+출처, 장식 점 없음, 확인된 계약 비중만 막대"""
    pg.evaluate("__dbg.setView('ranking')");pg.wait_for_timeout(500)
    ids=pg.evaluate("[...document.querySelectorAll('#rtbl tbody tr.clk')].map(r=>r.dataset.id)")
    seen={'uq':0,'none':0,'sec':0,'uniq':0,'hard':0,'gsh':0}
    OK=['확인','부분확인','미확인']
    for i in ids:
        r=pg.evaluate("""(i)=>{document.querySelector('#rtbl tr.clk[data-id="'+i+'"]').click();
         const f=document.querySelector('#rfoot'),uq=f.querySelector('.uq'),U=UNIQ[i],S=SECRET[i],L=SECLINE[i],G=GOVSHARE[i];
         const m=__dbg.secretMeta(i);
         const wantSec=!!(L&&S&&/^https?:/.test(S.src||'')&&m.screen==='in'&&['확인','부분확인','미확인'].includes(m.claim));
         const wantUniq=!!(U&&String(U.t||'').trim()&&/^https?:/.test(U.src||''));
         const rows=uq?[...uq.querySelectorAll('.uq-r')].map(e=>({k:(e.querySelector('.uq-h b')||{}).textContent,st:(e.querySelector('.est')||{}).textContent,
           link:!!e.querySelector('a.vl[href^="http"]'),txt:(e.querySelector('.uq-t')||{}).textContent||'',hard:!!e.querySelector('.uq-hd'),cnt:!!e.querySelector('.uq-c')})):[];
         const dots=uq?[...uq.querySelectorAll('i')].filter(e=>!e.classList.contains('est')).length:0;
         const gs=f.querySelector('.gsh');
         return {wantSec,wantUniq,hardWant:!!(U&&U.h===true&&wantUniq),cntWant:!!(L&&L.c&&wantSec),has:!!uq,rows,dots,
           gWant:!!(G&&G.st==='확인'&&/^https?:/.test(G.src||'')),gs:!!gs,gLink:gs?!!gs.querySelector('a.vl[href^="http"]'):false,
           gNum:gs?gs.querySelectorAll('.gsh-h b').length:0,gLines:gs?gs.querySelectorAll('.gsh-n').length:0,
           gW:gs?parseFloat(gs.querySelector('.gsh-bar i').style.width):null,gPct:gs?parseFloat(gs.querySelector('.gsh-h b').textContent):null}}""",i)
        w='랭킹 %s'%i
        exp=int(r['wantSec'])+int(r['wantUniq'])
        if exp==0:
            seen['none']+=1
            if r['has']:bad('비밀 한 줄','%s'%w,'자료가 없는데 칸이 보임')
        else:
            if not r['has'] or len(r['rows'])!=exp:bad('비밀 한 줄','%s'%w,'기대 %d줄인데 화면엔 %d줄'%(exp,len(r['rows'])));continue
            seen['uq']+=1
            for x in r['rows']:
                if x['st'] not in OK:bad('비밀 한 줄','%s %s'%(w,x['k']),'상태 표시 없음')
                if not x['link']:bad('비밀 한 줄','%s %s'%(w,x['k']),'출처 링크 없음')
                if not x['txt'].strip():bad('비밀 한 줄','%s %s'%(w,x['k']),'빈 줄')
                if re.search(r'§|fPE|going concern|MOU',x['txt']):bad('비밀 한 줄','%s %s'%(w,x['k']),'전문용어: '+x['txt'][:60])
            if r['dots']:bad('장식 점 금지','비밀 한 줄 %s'%i,'빈 점 요소 %d개'%r['dots'])
            if sum(1 for x in r['rows'] if x['hard'])!=int(r['hardWant']):bad('유일한 점','%s'%w,'‘한 줄로 설명하기 어려움’은 표시한 회사에만')
            if sum(1 for x in r['rows'] if x['cnt'])!=int(r['cntWant']):bad('비밀 한 줄','%s'%w,'반대 근거 줄은 있을 때만')
            seen['sec']+=r['wantSec'];seen['uniq']+=r['wantUniq'];seen['hard']+=r['hardWant']
        if r['gWant']!=r['gs']:bad('경쟁 없는 계약 비중','%s'%w,'확인된 값이 있을 때만 막대 (자료 %s, 화면 %s)'%(r['gWant'],r['gs']))
        if r['gs']:
            seen['gsh']+=1
            if not r['gLink']:bad('경쟁 없는 계약 비중','%s'%w,'출처 링크 없음')
            if r['gNum']!=1 or r['gLines']!=1:bad('경쟁 없는 계약 비중','%s'%w,'숫자 하나·설명 한 줄이어야 함')
            if r['gW'] is None or abs(max(r['gPct'],1)-r['gW'])>0.6:bad('경쟁 없는 계약 비중','%s'%w,'막대 길이와 숫자가 다름')
    for k in ('sec','uniq','gsh'):
        if seen[k]==0:bad('비밀 한 줄','랭킹','%s 항목을 하나도 못 찾음'%k)
    print('비밀 한 줄 %d곳 · 유일한 점 %d곳 · 어려움 표시 %d곳 · 계약 비중 막대 %d곳 · 칸 없음 %d곳 검사'%(seen['sec'],seen['uniq'],seen['hard'],seen['gsh'],seen['none']))
def check_focus(pg):
    """네트워크 선택 포커스: 노드를 누르면 이어진 곳은 가까이·살짝 커지고, 나머지는 살짝 밖으로 밀리며 흐려지고 이름이 사라진다.
    이름은 가까운 8곳 모두(겹치면 옮겨서), 선 모양은 종류별(색은 하나), 위쪽 선택 막대는 없고, ↑↓ 이웃 이동·Enter, 배경을 누르면 원래 자리로 돌아온다(점수·데이터는 그대로)"""
    import math
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(300)
    pg.click('#lens button[data-l=base]');pg.wait_for_timeout(900)  # 앞 검사가 관점을 바꿔 둘 수 있음 — 전체 관점에서 검사
    pg.evaluate("document.querySelector('#stage svg').dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_timeout(500)
    for i in ['palantir','spacex']:
        p0=pg.evaluate("Object.fromEntries(__dbg.nodes.filter(n=>n.x!=null).map(n=>[n.id,[n.x,n.y]]))")
        pg.evaluate("__dbg.selectNode('%s')"%i);pg.wait_for_timeout(900)
        r=pg.evaluate("""(i)=>{const F=__dbg.FC,nb=new Set(F.rank.keys());
          const lab=[...document.querySelectorAll('g.lab')].filter(g=>g.style.display!=='none').map(g=>g.__data__.id);
          const op=id=>{const e=document.querySelector('.node[data-id="'+id+'"]');return e?parseFloat(getComputedStyle(e).opacity):1};
          const vis=__dbg.nodes.filter(n=>{const e=document.querySelector('.node[data-id="'+n.id+'"]');return e&&e.style.display!=='none'});
          return {on:F.mode,order:F.order.slice(0,8),chip:!!document.querySelector('#fchip'),
          edges:[...document.querySelectorAll('path.link.hl')].map(e=>[e.getAttribute('class'),getComputedStyle(e).stroke,getComputedStyle(e).strokeDasharray]),nb:[...nb],lab,rest:vis.filter(n=>n.id!==i&&!nb.has(n.id)).map(n=>[n.id,op(n.id)]),fz:Object.fromEntries(__dbg.nodes.map(n=>[n.id,n.fz||1]))}}""",i)
        if not r['on'] or not r['nb']:bad('네트워크 선택 포커스','%s'%i,'선택해도 포커스 배치가 켜지지 않음');continue
        p1=pg.evaluate("Object.fromEntries(__dbg.nodes.filter(n=>n.x!=null).map(n=>[n.id,[n.x,n.y]]))")
        d=lambda P,k:math.hypot(P[k][0]-P[i][0],P[k][1]-P[i][1])
        nearer=sum(1 for k in r['nb'] if k in p0 and d(p1,k)<d(p0,k)-1)
        if nearer<len(r['nb'])*0.8:bad('네트워크 선택 포커스','%s'%i,'이어진 %d곳 중 가까워진 곳이 %d곳뿐'%(len(r['nb']),nearer))
        far=[k for k,_ in r['rest'] if k in p0 and d(p1,k)<d(p0,k)-1]
        if far:bad('네트워크 선택 포커스','%s'%i,'이어지지 않은 노드가 가까워짐: '+', '.join(far[:4]))
        big=[k for k,_ in r['rest'] if k in p0 and math.hypot(p1[k][0]-p0[k][0],p1[k][1]-p0[k][1])>24]
        if big:bad('네트워크 선택 포커스','%s'%i,'이어지지 않은 노드가 너무 멀리 밀림(24 초과): '+', '.join(big[:4]))
        lit=[k for k,o in r['rest'] if o>0.3]
        if lit:bad('네트워크 선택 포커스','%s'%i,'이어지지 않은 노드가 충분히 흐려지지 않음: '+', '.join(lit[:4]))
        if any(r['fz'][k]<=1.01 for k in r['nb']):bad('네트워크 선택 포커스','%s'%i,'이어진 노드가 커지지 않음')
        extra=[k for k in r['lab'] if k!=i and k not in r['nb']]
        if extra:bad('네트워크 선택 포커스','%s'%i,'이어지지 않은 노드에 이름이 남음: '+', '.join(extra[:4]))
        if len([k for k in r['lab'] if k in r['nb']])>8:bad('네트워크 선택 포커스','%s'%i,'이름이 8곳을 넘음')
        miss=[k for k in r['order'] if k not in r['lab']]
        if miss:bad('네트워크 선택 포커스','%s'%i,'가까운 8곳 이름이 빠짐(겹침을 피해 옮겨 놓아야 함): '+', '.join(miss))
        if r['chip']:bad('네트워크 선택 포커스','%s'%i,'위쪽 선택 막대가 남아 있음')
        ed=r['edges']
        if not ed or any('fk-' not in c for c,_,_ in ed):bad('네트워크 선택 포커스','%s'%i,'선택한 노드의 연결선이 종류별 선 모양을 쓰지 않음')
        if len({st for _,st,_ in ed})>1:bad('네트워크 선택 포커스','%s'%i,'연결선 색이 하나(강조색)가 아님: '+', '.join(sorted({st for _,st,_ in ed})[:3]))
        pg.evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}))");pg.wait_for_timeout(200)
        kb=pg.evaluate("__dbg.state.hover&&__dbg.state.hover.id")
        if kb!=r['order'][0]:bad('네트워크 선택 포커스','%s'%i,'↓ 키로 가장 가까운 이웃이 골라지지 않음(%s)'%kb)
        pg.evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");pg.wait_for_timeout(300)
        if pg.evaluate("__dbg.state.sel&&__dbg.state.sel.id")!=r['order'][0]:bad('네트워크 선택 포커스','%s'%i,'Enter 로 이웃으로 이동하지 않음')
        pg.evaluate("document.querySelector('#stage svg').dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_timeout(800)
        p2=pg.evaluate("Object.fromEntries(__dbg.nodes.filter(n=>n.x!=null).map(n=>[n.id,[n.x,n.y]]))")
        back=max(math.hypot(p2[k][0]-p0[k][0],p2[k][1]-p0[k][1]) for k in p0 if k in p2)
        if back>0.6:bad('네트워크 선택 포커스','%s'%i,'배경을 눌러도 원래 자리로 돌아오지 않음(차 %.1f)'%back)
    print('네트워크 선택 포커스 2곳 검사')

def check_focus_narrow(b):
    """좁은 화면(390px 폭): 선택하면 이름이 읽히는 줌으로 들어오고, 가까운 5곳 이름이 화면 안에 나오며, 위쪽 선택 막대는 없다"""
    ctx=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);pg=ctx.new_page()
    pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(800)
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(400)
    for i in ['palantir','spacex']:
        pg.evaluate("__dbg.selectNode('%s')"%i);pg.wait_for_timeout(2400)
        r=pg.evaluate("""()=>{const st=document.querySelector('#stage').getBoundingClientRect(),F=__dbg.FC;
          const vis=[...document.querySelectorAll('g.lab')].filter(g=>g.style.display!=='none');
          const ids=vis.map(g=>g.__data__.id),want=F.order.slice(0,5);
          const out=vis.filter(g=>{const r=g.querySelector('text').getBoundingClientRect();return r.left<st.left-1||r.right>st.right+1||r.top<st.top-1||r.bottom>st.bottom+1}).map(g=>g.__data__.id);
          return {missing:want.filter(x=>!ids.includes(x)),out,chip:!!document.querySelector('#fchip'),sw:document.documentElement.scrollWidth,ov:parseFloat(getComputedStyle(document.querySelector('.overlay')).opacity)}}""")
        if r['ov']<0.9:bad('네트워크 선택 포커스','390px %s'%i,'선택해도 이름이 읽히는 줌으로 들어오지 않음')
        if r['missing']:bad('네트워크 선택 포커스','390px %s'%i,'가까운 5곳 이름이 빠짐: '+', '.join(r['missing']))
        if r['out']:bad('네트워크 선택 포커스','390px %s'%i,'이름이 화면 밖으로 나감: '+', '.join(r['out']))
        if r['chip']:bad('네트워크 선택 포커스','390px %s'%i,'위쪽 선택 막대가 남아 있음')
        if r['sw']>390:bad('네트워크 선택 포커스','390px %s'%i,'가로 넘침 %d'%r['sw'])
    ctx.close()
    print('네트워크 선택 포커스 390px 2곳 검사')

def check_chart_labels(pg):
    """차트 이름표: 회사 이름 옆에 괄호 · 점수 숫자를 붙이지 않는다(점수는 옆 패널에). 기본 · 선택 · 전체 라벨 상태를 모두 본다"""
    pg.evaluate("__dbg.setView('network')");pg.wait_for_timeout(400)
    Q="""()=>[...document.querySelectorAll('g.lab')].filter(g=>g.style.display!=='none').map(g=>({id:g.__data__.id,t:g.querySelector('text').textContent.trim(),s:(g.querySelector('tspan.s')||{textContent:''}).textContent.trim(),chip:(g.querySelector('rect.chip')||{style:{display:'none'}}).style.display!=='none'}))"""
    seen=0
    for st in ['none','palantir','spacex','all']:
        if st=='all':
            pg.evaluate("__dbg.state.labelAll=true;__dbg.selectNode('palantir')")
        elif st!='none':pg.evaluate("__dbg.selectNode('%s')"%st)
        pg.wait_for_timeout(1000)
        for L in pg.evaluate(Q):
            seen+=1
            if re.search(r'[()（）\[\]]',L['t']):bad('차트 이름표 괄호 금지','%s · %s'%(L['id'],st),'이름표에 괄호: '+L['t'])
            if L['s'] or L['chip']:bad('차트 이름표 괄호 금지','%s · %s'%(L['id'],st),'이름 옆에 점수 숫자/상자가 붙음: '+L['t'])
            if re.search(r'[가-힣A-Za-z]\d{1,3}$',L['t']) and False:pass
    pg.evaluate("__dbg.state.labelAll=false")
    pg.evaluate("document.querySelector('#stage svg').dispatchEvent(new MouseEvent('click',{bubbles:true}))");pg.wait_for_timeout(500)
    print('차트 이름표 %d개 괄호·점수 검사'%seen)

def static_checks():
    rp=os.path.join(ROOT,'scripts','refresh_prices_snapshot.py')
    if os.path.exists(rp):
        rt=open(rp,encoding='utf-8').read()
        if re.search(r'rec\["tpe"\]\s*=\s*q\["tgt"\]',rt) or re.search(r'v\["tpe"\]\s*=\s*v\["tgt"\]',rt):
            bad('포트 시세·적정','refresh_prices_snapshot.py','tgt를 tpe(Trailing P/E)에 복사하면 안 됩니다')
    pj=os.path.join(ROOT,'src','prices.js')
    if os.path.exists(pj):
        pt=open(pj,encoding='utf-8').read()
        pm=re.search(r'const PRICES=(\{[\s\S]*\});',pt)
        if pm:
            try:
                import json
                prices=json.loads(pm.group(1))
                eq=[k for k,v in prices.items() if v.get('tgt') is not None and v.get('tpe') is not None and abs(float(v['tgt'])-float(v['tpe']))<1e-4]
                if eq:bad('포트 시세·적정','src/prices.js','tgt=tpe(잘못된 적정): '+', '.join(eq[:12])+((' …' if len(eq)>12 else '')))
                for sym in ('VOYG','VRT'):
                    if sym not in prices:bad('포트 시세·적정','src/prices.js',sym+' 스냅샷 없음')
            except Exception as e:
                bad('포트 시세·적정','src/prices.js','PRICES 파싱 실패: '+str(e)[:80])
    p=os.path.join(ROOT,'src/app.js')
    if not os.path.exists(p):return
    app=open(p,encoding='utf-8').read()
    if re.search(r'p\.tgt\s*=\s*\+p\.tpe|p\.tgt=\+p\.tpe',app):
        bad('포트 시세·적정','src/app.js','normPriceRec가 tpe를 tgt로 복사하면 안 됩니다')
    for fn in ['rankOrder','sortRows','rankNumbers','rankPool']:
        m=re.search(r'function '+fn+r'\b.*?\n(?=function |\Z)',app,re.S)
        if m and re.search(r"localeCompare|Intl\.Collator|'ko'",m.group(0)):
            ln=app[:m.start()].count('\n')+1
            bad('가나다 정렬 금지','src/app.js:%d function %s'%(ln,fn),'localeCompare/Collator 사용 — 순위 정렬에 이름순을 쓰면 안 됩니다')
    if re.search(r"wMode='custom'",app):
        bad('틸 철학 고정','src/app.js','커스텀 가중 모드가 남아 있음')
    wp=re.search(r'const WPRESETS=\{([^;]+)\};',app)
    if not wp:bad('틸 철학 고정','src/app.js','WPRESETS가 없음')
    elif re.search(r'(?:^|[,{])\s*(anchor|build|secret|custom)\s*:',wp.group(1)):
        bad('틸 철학 고정','src/app.js','틸 이외 가중 프리셋이 남아 있음')
    if re.search(r"#rfoot \.wrow input",app):
        bad('틸 철학 고정','src/app.js','랭킹 옆에 가중 슬라이더가 남아 있음')
    m=re.search(r'function pfHoldRow\b[\s\S]*?\n(?=function |\Z)',app)
    if m:
        body=m.group(0)
        if 'tgtCell(' in body or 'pxCell(' in body:
            bad('포트 시세·적정','src/app.js pfHoldRow','랭킹용 px/tgt 셀(보조 %)을 쓰면 안 됩니다')
        if re.search(r'저렴|비쌈',body):
            bad('포트 시세·적정','src/app.js pfHoldRow','저렴/비쌈 문구를 행에 넣으면 안 됩니다')
        if body.count('pf-hold-up')>1:
            bad('포트 시세·적정','src/app.js pfHoldRow','여유 % 열(.pf-hold-up)은 한 번만')
        if 'pf-hold-hit' in body:
            bad('포트 시세·적정','src/app.js pfHoldRow','행은 .pf-hold 그리드 한 줄(헤더와 동일 열)이어야 합니다')
def check_thiel_phil(pg):
    """틸 철학 고정: 철학 숫자는 W0만. 랭킹 옆에 슬라이더·다른 프리셋 없음. 유형 필터로 가중 불변."""
    pg.evaluate("__dbg.rstate.sel=null")
    pg.evaluate("__dbg.setView('ranking')")
    pg.evaluate("if(document.querySelector('#v-ranking').classList.contains('rk-shut')) document.querySelector('#rkTog').click()")
    pg.wait_for_timeout(400)
    r=pg.evaluate("""()=>{
      const foot=document.querySelector('#rfoot');
      const ranges=foot?foot.querySelectorAll('input[type=range]').length:0;
      const presets=[...foot?foot.querySelectorAll('button[data-mode],button.wpre'):[]].map(b=>b.textContent.trim());
      const h4=[...foot?foot.querySelectorAll('.wp > h4'):[]].map(h=>h.childNodes[0]?h.childNodes[0].textContent.trim():h.textContent.trim());
      const tog=(document.querySelector('#rkTog')||{}).textContent||'';
      const W0=__dbg.W0||{},WT=__dbg.WT||{};
      const keys=Object.keys(W0);
      const same=keys.length && keys.every(k=>WT[k]===W0[k]);
      const want={mono:20,dur:15,secret:15,sos:15,lead:15,para:10,network:5,ai:5,gov:0}; /* 2026-10-16 통일 규칙 */
      const thiel=Object.keys(want).every(k=>W0[k]===want[k]);
      const presetsKeys=Object.keys(__dbg.WPRESETS||{});
      const pltr=__dbg.CO.find(o=>o.id==='palantir');
      const sc0=__dbg.finalScore(pltr).philosophy;
      const labs=[...document.querySelectorAll('#rtools .port-stab button[data-lane]')].map(b=>(b.textContent||'').replace(/\\s*\\d+\\s*$/,'').trim());
      const meta=!!document.querySelector('#rtools .rk-meta');
      const typeBtns=[...document.querySelectorAll('#rtools button[data-t]')].map(b=>b.textContent.trim());
      const stabs=document.querySelectorAll('#rtools .port-stab').length;
      const btn=document.querySelector('#rtools button[data-lane=more]');
      if(btn)btn.click();
      const after=Object.keys(__dbg.W0||{}).every(k=>__dbg.WT[k]===__dbg.W0[k]);
      const sc1=__dbg.finalScore(pltr).philosophy;
      const all=document.querySelector('#rtools button[data-lane=all]');
      if(all)all.click();
      return {ranges,presets,h4,tog,same,thiel,presetsKeys,mode:__dbg.wMode,after,sc0,sc1,wt:{...WT},w0:{...W0},labs,meta,typeBtns,stabs};
    }""")
    if r['ranges']:bad('틸 철학 고정','랭킹 옆','가중 슬라이더가 있음')
    if r['presets']:bad('틸 철학 고정','랭킹 옆','가중 프리셋 버튼: '+', '.join(r['presets']))
    if not r['h4'] or r['h4'][0]!='틸 철학':bad('틸 철학 고정','랭킹 옆','패널 제목이 틸 철학이 아님: '+str(r['h4']))
    if '틸 철학' not in (r['tog'] or '') and r['tog'] not in ('›','>'):bad('틸 철학 고정','접힌 패널','글자가 틸 철학이 아님: '+repr(r['tog']))
    if r['mode']!='thiel':bad('틸 철학 고정','모드',str(r['mode']))
    if r['presetsKeys']!=['thiel']:bad('틸 철학 고정','프리셋',','.join(r['presetsKeys']))
    if not r['thiel'] or not r['same']:bad('틸 철학 고정','가중','WT='+str(r['wt'])+' W0='+str(r['w0']))
    if not r['after'] or abs(r['sc0']-r['sc1'])>1e-9:bad('틸 철학 고정','유형 필터','성장 필터가 철학 점수를 바꿈')
    if r['meta'] or r['stabs']!=1 or r['typeBtns']:bad('랭킹 헤더 하나','랭킹 헤더','숫자 줄·유형 필터가 남아 있음')
    if r['labs']!=['전체','코어','궤도','관찰']:bad('랭킹 헤더 하나','랭킹 헤더','필터가 전체·코어·궤도·관찰이 아님: '+str(r['labs']))
def _pf_px_overlap_js():
    return """()=>{
      const bad=[];
      for(const row of document.querySelectorAll('#v-portfolio .pf-hold')){
        const last=row.querySelector('.pf-last-col');
        const tgt=row.querySelector('.pf-tgt-col');
        const up=row.querySelector('.pf-hold-up');
        const nm=row.querySelector('.pf-hold-id b');
        if(last&&tgt){
          const lr=last.getBoundingClientRect(),tr=tgt.getBoundingClientRect();
          if(lr.right>tr.left+0.5) bad.push('시세·적정 겹침 '+((nm&&nm.textContent)||'?'));
        }
        if(tgt&&up){
          const tr=tgt.getBoundingClientRect(),ur=up.getBoundingClientRect();
          if(tr.right>ur.left+0.5&&Math.abs(tr.top-ur.top)<14) bad.push('적정·여유 겹침 '+((nm&&nm.textContent)||'?'));
        }
        if(nm){
          const nr=nm.getBoundingClientRect();
          if(nr.width<48&&(nm.textContent||'').replace(/…/g,'').length>2) bad.push('이름 칸 '+nr.width.toFixed(0)+'px · '+nm.textContent);
        }
        const notes=row.querySelectorAll('.tgt-note, .pf-hold-num small, .pxv small');
        if(notes.length) bad.push('행에 보조 % 글자 '+((nm&&nm.textContent)||'?'));
        const ups=row.querySelectorAll('.pf-hold-up');
        if(ups.length>1) bad.push('여유 % 열 중복 '+((nm&&nm.textContent)||'?'));
        const pct=[...row.textContent.matchAll(/[+-]?\\d+\\.\\d+%/g)].map(m=>m[0]);
        const upOnly=up&&up.textContent.trim();
        if(upOnly&&upOnly!=='—'&&pct.filter(x=>x===upOnly||x===upOnly.replace(/^\\+/,'')).length>1) bad.push('여유 % 두 번 '+((nm&&nm.textContent)||'?')+' '+upOnly);
      }
      return bad;
    }"""
def _pf_col_align_js():
    return """()=>{
      const tol=1;
      const bad=[];
      const pairs=[
        ['.pf-hdr-last','.pf-last-col'],
        ['.pf-hdr-tgt','.pf-tgt-col'],
        ['.pf-hdr-up','.pf-hold-up'],
        ['.pf-hdr-w','.pf-w-pct']
      ];
      for(const tier of document.querySelectorAll('#v-portfolio .pf-tier')){
        const hdr=tier.querySelector('.pf-tier-cols');
        if(!hdr) continue;
        for(const row of tier.querySelectorAll('.pf-hold')){
          const nm=(row.querySelector('.pf-hold-id b')||{}).textContent||'?';
          for(const [hsel,vsel] of pairs){
            const h=hdr.querySelector(hsel),v=row.querySelector(vsel);
            if(!h||!v) continue;
            const hr=h.getBoundingClientRect(),vr=v.getBoundingClientRect();
            if(Math.abs(vr.right-hr.right)>tol) bad.push(nm+' · '+vsel+' 헤더 right Δ'+(vr.right-hr.right).toFixed(1));
            if(Math.abs(vr.left-hr.left)>tol) bad.push(nm+' · '+vsel+' 헤더 left Δ'+(vr.left-hr.left).toFixed(1));
          }
        }
        const rows=[...tier.querySelectorAll('.pf-hold')];
        if(rows.length<2) continue;
        for(const vsel of ['.pf-last-col','.pf-tgt-col','.pf-hold-up','.pf-w-pct']){
          const a=rows[0].querySelector(vsel);
          if(!a) continue;
          const ar=a.getBoundingClientRect();
          for(const row of rows.slice(1)){
            const v=row.querySelector(vsel);
            if(!v) continue;
            const vr=v.getBoundingClientRect();
            if(Math.abs(vr.left-ar.left)>tol||Math.abs(vr.right-ar.right)>tol){
              bad.push('열 '+vsel+' · '+(row.querySelector('.pf-hold-id b')||{}).textContent+' vs '+rows[0].querySelector('.pf-hold-id b').textContent);
              break;
            }
          }
        }
      }
      return bad;
    }"""
def check_pf_px_overlap(pg):
    """포트 종목 행: 시세·적정 열 겹침·이름 칸 붕괴·여유 % 중복·헤더 열 정렬 (1280·1440)."""
    js=_pf_px_overlap_js()
    align=_pf_col_align_js()
    for vw in (1280,1440):
        pg.set_viewport_size({'width':vw,'height':900})
        pg.evaluate("__dbg.setView('portfolio')")
        pg.wait_for_timeout(450)
        for w in pg.evaluate(js):
            bad('포트 시세·적정','%dpx 포트 종목 행'%vw,w)
        for w in pg.evaluate(align):
            bad('포트 시세·적정','%dpx 열 정렬'%vw,w)
    pg.set_viewport_size({'width':1440,'height':900})
def check_pf_bands(pg):
    """포트폴리오 묶음 = 투자 의도(코어·성장·옵션). 랭킹 bandOf 와 같을 필요 없음."""
    pg.evaluate("__dbg.setView('portfolio')")
    pg.wait_for_timeout(400)
    r=pg.evaluate("""()=>{
      const cards=[...document.querySelectorAll('#v-portfolio .pf-tier h3')].map(h=>h.textContent.trim());
      const legs=[...document.querySelectorAll('#v-portfolio .pf-stack-lbl b')].map(b=>b.textContent.trim());
      const old=cards.concat(legs).filter(t=>t==='양산'||t==='수주'||t==='산업'||t==='위성');
      const picks=(__dbg.buildPortfolio()||{}).picks||[];
      const mismatch=picks.filter(p=>{const b=__dbg.pfBookOf(p.o);return !b||p.bucket!==b}).map(p=>p.o.id+':'+(p.bucket||''));
      return {cards,legs,old,mismatch};
    }""")
    if r['cards']!=['코어','성장','옵션']:bad('포트폴리오 묶음 = 투자 의도','포트 카드',str(r['cards']))
    exp=['코어','성장','옵션']
    legs=r['legs']
    ok=len(legs)>=2 and all(l in exp for l in legs)
    if ok:
        j=0
        for l in legs:
            while j<len(exp) and exp[j]!=l:j+=1
            if j>=len(exp):ok=False;break
            j+=1
    if not ok:bad('포트폴리오 묶음 = 투자 의도','포트 범례',str(legs))
    if r['old']:bad('포트폴리오 묶음 = 투자 의도','옛 이름',', '.join(r['old']))
    if r['mismatch']:bad('포트폴리오 묶음 = 투자 의도','종목 구간',', '.join(r['mismatch']))
def check_pf_px(pg):
    """포트 시세·적정 — 종목 행마다 시세·적정 라벨이 나란히."""
    pg.evaluate("__dbg.setView('portfolio')")
    pg.wait_for_timeout(400)
    r=pg.evaluate("""()=>{
      const rows=[...document.querySelectorAll('#pf-tiers .pf-row-main')];
      const miss=rows.filter(el=>!el.querySelector('.pf-px .tgth')||el.querySelectorAll('.pf-px .tgth').length<2).length;
      const labs=[...new Set([...document.querySelectorAll('#pf-tiers .pf-px .tgth')].map(e=>e.textContent.trim()))];
      return {n:rows.length,miss,labs};
    }""")
    if r['n'] and r['miss']:bad('포트 시세·적정','종목 행','시세·적정 라벨 없음 %d/%d'%(r['miss'],r['n']))
    if r['n'] and set(r['labs'])!={'시세','적정'}:bad('포트 시세·적정','라벨',str(r['labs']))
def main():
    static_checks()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],executable_path=os.environ.get('CHROME') or None)
        pg=b.new_page(viewport={'width':1440,'height':900})
        pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(1200)
        # 모든 탭의 보이는 글 + 툴팁에 '가나다', 아이콘만 있는 조작
        for v in VIEWS:
            pg.evaluate("__dbg.setView('%s')"%v);pg.wait_for_timeout(500)
            txt=pg.evaluate("document.querySelector('#v-%s').innerText"%v)
            attrs=pg.evaluate("""(v)=>[...document.querySelectorAll('#v-'+v+' [title],#v-'+v+' [aria-label]')].map(e=>(e.getAttribute('title')||'')+' '+(e.getAttribute('aria-label')||''))""",v)
            for t in [txt]+attrs:
                for m in re.finditer('가나다',t):bad('가나다 문구 금지','%s 탭'%v,t[max(0,m.start()-30):m.end()+30])
            for e in pg.evaluate(ICON):bad('아이콘만 있는 조작 금지','%s 탭'%v,e)
        for e in pg.evaluate(EVID):bad('출처 주소 있는 확인','연결 데이터','확인으로 표시했지만 출처 주소가 없음: '+e)
        check_eco_alerts(pg)
        check_header_dots(pg)
        check_tabs(pg)
        check_promise(pg)
        check_images(pg)
        check_lineage(pg)
        check_eco_scores(pg)
        check_unique(pg)
        check_focus(pg)
        check_chart_labels(pg)
        check_eco_tab(pg)
        # 랭킹 표. 앞선 로고 검사가 관찰 노드를 펼쳐 두면 기본 접힘과 묶음 순서가 흔들린다.
        pg.evaluate("__dbg.rstate.ecoOpen=false;__dbg.rstate.moreOpen=false;__dbg.rstate.waitOpen=false;__dbg.rstate.sel=null;__dbg.rstate.sort=null")
        pg.evaluate("__dbg.setView('ranking')");pg.wait_for_timeout(900)
        rows=pg.evaluate(ROWS)
        heads=[r for r in rows if not r['id'] and 'rk-empty' not in r['cls'] and 'rk-more' not in r['cls'] and r['text']]
        data=[r for r in rows if r['id']]
        seen=set()
        for r in data:
            nm=r['name'] or ''
            for label,t in (('이름',nm),('티커',r['tk'] or ''),('툴팁',r['title'] or '')):
                if re.search(r'\(|（|\bvia\b|경유|≡| / ',t) and (label,t) not in seen:
                    seen.add((label,t));bad('기업명 옆 괄호 별칭 금지','랭킹 행 %s(%s)'%(nm,label),t)
        for h in heads:
            t=h['text']
            if re.search(r'\d+\s*곳|\d+(\.\d+)?\s*[~–-]\s*\d+(\.\d+)?\s*점|\d+\s*묶음|같은 .*안|번호 없음|순 ·|순서|가나다|→',t):
                bad('묶음 설명줄 금지','랭킹 묶음 머리글',t)
        # 묶음(머리글 2개 이상 또는 '묶음' 글자)이 있으면 순위 번호가 없어야 한다
        if len(heads)>=2 or any('묶음' in h['text'] for h in heads):
            nums=[r for r in data if r['rank'] and re.fullmatch(r'\d+',r['rank'])]
            if nums:bad('묶음에는 순위 번호 금지','랭킹',' · '.join('%s %s'%(r['rank'],r['name']) for r in nums[:4])+(' … 외 %d곳'%(len(nums)-4) if len(nums)>4 else ''))
        # 정렬 점수 = 화면 점수: 순서는 철학 칸(.philbar)이다. 확신 칸은 순서에 쓰지 않는다.
        grp=[];cur=[]
        for r in rows:
            if not r['id']:
                if cur:grp.append(cur);cur=[]
            else:cur.append(r)
        if cur:grp.append(cur)
        for g in grp:
            sc=[(r['name'],float(r['cv'])) for r in g if r['cv'] and re.fullmatch(r'\d+(\.\d+)?',r['cv'])]
            for (a,x),(c,y) in zip(sc,sc[1:]):
                if y>x:bad('정렬 점수 = 화면 점수','랭킹','%s %g 아래에 %s %g — 화면 점수와 정렬 점수가 다름'%(a,x,c,y))
        # 같은 정렬 점수끼리 이름순으로 늘어서 있으면 가나다(이름순) 정렬
        try:
            adj=pg.evaluate("""()=>{const o={};__dbg.CO.forEach(c=>{try{const f=__dbg.finalScore(c);if(f)o[c.id]=+f.adj.toFixed(2)}catch(e){}});return o}""")
            run=[]
            def flush():
                if len(run)>=3:
                    ns=[n for _,n in run]
                    if ns==sorted(ns) and ns!=sorted(ns,reverse=True):bad('가나다 정렬 금지','랭킹','정렬 점수가 같은 %d곳이 이름순으로 나열: %s'%(len(ns),', '.join(ns[:5])))
            for r in data:
                i,n=r['id'],r['name']
                if run and adj.get(i) is not None and adj.get(i)==adj.get(run[-1][0]):run.append((i,n))
                else:flush();run=[(i,n)]
            flush()
        except Exception:pass
        # 모든 행: 로고 또는 짧은 한글 배지가 이름 바로 왼쪽에
        for r in data:check_mark('랭킹 행 %s'%(r['name'] or '?'),r['mark'])
        # 평가 대기 접기: 새 관찰 노드는 기본으로 접고, 펼치면 같은 규칙을 다시 통과해야 한다
        check_fold(pg,len(data))
        print('랭킹 행 %d개 · 머리글 %d개 검사'%(len(data),len(heads)))
        check_thiel_phil(pg)
        check_pf_bands(pg)
        check_pf_px_overlap(pg)
        check_pf_px(pg)
        check_panel(pg)
        check_jargon(pg)
        check_focus_narrow(b)
        b.close()
    seen=set();out=[]
    for f in FAIL:
        if f not in seen:seen.add(f);out.append(f)
    byr=collections.OrderedDict()
    for r,w,t in out:byr.setdefault(r,[]).append((w,t))
    lst='--list' in sys.argv
    print('화면 규칙 위반 %d곳 (규칙 %d개)'%(len(out),len(byr)))
    for r,v in byr.items():
        for w,t in v[:(len(v) if lst else 8)]:print('  ✗ [%s] %s: %s'%(r,w,t))
        if len(v)>8 and not lst:print('    … [%s] %d곳 더 (--list로 전부)'%(r,len(v)-8))
    sys.exit(1 if out else 0)
if __name__=='__main__':main()
