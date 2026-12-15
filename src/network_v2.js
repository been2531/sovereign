/* ---------- 네트워크 v2/v3 : 시간 재생 · 자동 줌(지역 거품) · 이끄는 사람/영향받은 곳 ----------
   원칙: 새로 지어낸 데이터 없음. 날짜는 출처가 있는 것만 쓰고, 연도를 알 수 없는 연결·노드는 재생에서 뺀다(개수 표시).
   계보(LIN) 선은 links/adj 에 넣지 않는다(점수·레이아웃 불변) · 별도 목록 NV.gedges 로만 쓰고 시간 재생에서 점선 호로 본다. */
/* 노드가 생긴 해 · 출처가 있는 것만(주석 = 출처) */
const NV_NODE_YEAR={
  paypal:1998,      /* Valar 소개: Thiel이 1998년 PayPal 공동창업 */
  palantir:2004,    /* Valar·8VC 소개: 2004년 공동창업 */
  ff:2005,          /* Valar·Founders Fund 팀 페이지: 2005년 설립 */
  spacex:2002,      /* spacex.com/about: 2002년 설립 */
  e8vc:2015,        /* 8VC 소개·data.js 설명: 2015년 */
  anduril:2017,     /* a16z 발표(2017) */
  erebor:2025,      /* Business Insider·WIRED(2025) */
  varda:2021        /* varda.com/company: 2021년 설립 */
};
/* 계보 항목이 생긴 해(LIN 항목의 short/sub 에 이미 출처와 함께 적힌 연도) · 키는 LIN id 또는 '출발>도착' */
const NV_LIN_YR={spacex:2002,tesla:2004,palantir:2004,ff:2005,clarium:2002,valar:2010,linkedin:2003,yelp:2004,youtube:2005,yammer:2008,v8vc:2015,addepar:2009,anduril:2017,erebor:2025,varda:2021,redwood:2017,luckey:2017,generalmatter:2025,'ff>luckey':2014,
  'paypal>thiel':1998,'paypal>mccormack':2001};
/* 라벨 속 연도가 연결이 생긴 해가 아닌 경우 등, 연도를 믿을 수 없는 쌍 → 날짜 없음으로 둔다 */
const NV_OVR=new Map([['musk|paypal',null]])  /* X.com 은 1999년 창업 · 이 쌍의 연도는 출처가 없어 날짜 없음 */;
const nvIsStruct=n=>!!(n&&(n.plHub||n.plGroup||n.satHub||n.satGroup));
const nvPairKey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const nvNm=n=>String(n.name||'').replace(/ \(.*\)$/,'').replace(/ \/ .*/,'');
const nvYrOf=s=>{const m=String(s||'').match(/(?:^|[^0-9])((?:19|20)\d\d)(?![0-9])/g);if(!m)return null;const ys=m.map(x=>+x.replace(/\D/g,'')).filter(y=>y>=1995&&y<=2026);return ys.length?Math.min(...ys):null};
const nvConfLab={ok:'확인',pt:'부분확인',un:'미확인'};
NV.min=1998;NV.max=2026;NV.start=new Map();NV.gedges=[];NV.linNm={};NV.stat={};

/* ---- 계보 선 → 차트 노드(없으면 가상 노드 'lin:id') ---- */
(function(){
  const items=[LIN.gen0,...LIN.people,...LIN.gen1,...LIN.gen2],idOf={};
  items.forEach(it=>{const cid=it.id==='paypal'?'paypal':it.node;idOf[it.id]=(cid&&nid[cid])?cid:'lin:'+it.id;if(idOf[it.id].indexOf('lin:')===0)NV.linNm[idOf[it.id]]=it.name});
  LIN.edges.forEach(([f,t,k,why])=>{
    const a=idOf[f],b=idOf[t],y=NV_LIN_YR[f+'>'+t]!=null?NV_LIN_YR[f+'>'+t]:(NV_LIN_YR[t]!=null?NV_LIN_YR[t]:null);
    const both=!!(nid[a]&&nid[b]);
    const dup=both&&links.some(l=>(l.source===nid[a]&&l.target===nid[b])||(l.source===nid[b]&&l.target===nid[a]));
    NV.gedges.push({a,b,k,why,y,extra:both&&!dup});
  });
})();

/* ---- 날짜: 연결(links) 과 노드 시작 연도 ---- */
(function(){
  const gm=new Map();
  NV.gedges.forEach(e=>{if(e.y!=null&&nid[e.a]&&nid[e.b]){const k=nvPairKey(e.a,e.b);if(!gm.has(k)||e.y<gm.get(k))gm.set(k,e.y)}});
  let totE=0,datE=0;const dated=[],undated=[];
  links.forEach(l=>{
    const a=l.source,b=l.target;
    if(nvIsStruct(a)||nvIsStruct(b)){l._nvy=null;return}
    const key=nvPairKey(a.id,b.id);let y=null,src='';
    if(NV_OVR.has(key)){y=NV_OVR.get(key);src='override'}
    else{
      /* 후보 중 가장 이른 해 = 그 연결이 적어도 그때부터 있었다는 출처 있는 증거 */
      const cand=[];const yl=nvYrOf(l.label);if(yl!=null)cand.push([yl,'label']);
      if(gm.has(key))cand.push([gm.get(key),'lineage']);
      if(/창업|설립/.test(l.label||'')){const ya=NV_NODE_YEAR[a.id],yb=NV_NODE_YEAR[b.id];const yy=ya!=null&&yb!=null?Math.max(ya,yb):(ya!=null?ya:yb);if(yy!=null)cand.push([yy,'node'])}
      if(cand.length){cand.sort((p,q)=>p[0]-q[0]);y=cand[0][0];src=cand[0][1]}
    }
    l._nvy=y;totE++;if(y!=null){datE++;dated.push([a.id,b.id,y,src,l.label])}else undated.push([a.id,b.id])});
  let exE=0,exD=0;NV.gedges.forEach(e=>{if(e.extra){exE++;if(e.y!=null)exD++}});
  /* 노드 시작 연도 = 노드 자체 연도 / 붙은 연결 중 가장 이른 해 */
  const st=NV.start,upd=(id,y)=>{if(y==null)return;if(!st.has(id)||y<st.get(id))st.set(id,y)};
  Object.entries(NV_NODE_YEAR).forEach(([id,y])=>{if(nid[id])upd(id,y)});
  /* Palantir·위성 파트너 : 조사 근거의 날짜(relDate)가 있으면 그 해부터 */
  nodes.forEach(n=>{if(n.pl||n.sat)upd(n.id,nvYrOf(n.relDate))});
  links.forEach(l=>{if(l._nvy!=null&&!nvIsStruct(l.source)&&!nvIsStruct(l.target)){upd(l.source.id,l._nvy);upd(l.target.id,l._nvy)}});
  NV.gedges.forEach(e=>{if(e.y!=null){if(nid[e.a])upd(e.a,e.y);if(nid[e.b])upd(e.b,e.y)}});
  /* 유형·허브(구조 노드)는 아래 기업이 하나라도 생긴 해에 같이 */
  nodes.filter(n=>n.plGroup||n.satGroup).forEach(g=>{g.adj.forEach(({o})=>{if(o.pl||o.sat)upd(g.id,st.get(o.id))})});
  nodes.filter(n=>n.plHub||n.satHub).forEach(h=>{h.adj.forEach(({o})=>{if(o.plGroup||o.satGroup)upd(h.id,st.get(o.id))})});
  links.forEach(l=>{if(nvIsStruct(l.source)||nvIsStruct(l.target)){const a=st.get(l.source.id),b=st.get(l.target.id);l._nvy=(a!=null&&b!=null)?Math.max(a,b):null}});
  const real=nodes.filter(n=>!nvIsStruct(n));
  NV.stat={edgesTotal:totE+exE,edgesDated:datE+exD,edgesExcluded:(totE-datE)+(exE-exD),nodesTotal:real.length,nodesDated:real.filter(n=>st.has(n.id)).length,nodesExcluded:real.filter(n=>!st.has(n.id)).length,datedList:dated,undatedList:undated};
})();
function nvNodeOk(d){if(!NV.ready||NV.year==null)return true;const s=NV.start.get(d.id);return s!=null&&s<=NV.year}
function nvLinkOk(l){if(!NV.ready||NV.year==null)return true;const y=l._nvy;return y!=null&&y<=NV.year}

/* ---- 자동 줌(의미 줌) : 운용사 4곳만 접힌 거품 · 사람·기업은 펼친 차트 ---- */
const nvSs=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const NV_BUB=['ff','a16z','e8vc','baillie'];
const NV_PE_CORE=new Set(['thiel','musk','huang','karp']);
nodeSel.classed('n-pe',d=>d.isHub&&d.kind==='person'&&!NV_PE_CORE.has(d.id)).classed('n-co',d=>!d.isHub).classed('n-hub',d=>d.isHub&&!(d.kind==='person'&&!NV_PE_CORE.has(d.id)));
gL.attr('class','links');
linkSel.classed('lk-pe',d=>(d.source.isHub&&d.source.kind==='person'&&!NV_PE_CORE.has(d.source.id))||(d.target.isHub&&d.target.kind==='person'&&!NV_PE_CORE.has(d.target.id)));
const gLin=zoomG.append('g').attr('class','nvlins');
zoomG.node().insertBefore(gLin.node(),gN.node());
const gBub=zoomG.append('g').attr('class','nvbubs');
NV.bub=NV_BUB.filter(id=>nid[id]).map(id=>{
  const isCat=CHIP.some(c=>c[0]===id),lab=(isCat?CHIP:BOOKCHIP).find(c=>c[0]===id)[1];
  return {id,lab,n:isCat?nodes.filter(n=>n.cat===id).length:(BOOK[id]?BOOK[id].focus.size:0)};
});
const NV_BMAX=Math.max(1,...NV.bub.map(b=>b.n));
NV.bub.forEach(b=>{b.br=Math.round(34+16*Math.sqrt(b.n/NV_BMAX))});
const NV_FUND=new Set(NV_BUB);
nodeSel.classed('nv-fold',d=>NV_FUND.has(d.id));
const bubSel=gBub.selectAll('g.nvb').data(NV.bub).join('g').attr('class','nvb').attr('tabindex',0).attr('role','button')
  .attr('aria-label',d=>d.lab+' '+d.n+'곳 · 접힌 운용사').style('--i',(d,i)=>i)
  .on('click',(e,d)=>{e.stopPropagation();selectNode(d.id,{pan:true,zoom:1.05,fromClick:false})});
bubSel.append('title').text(d=>d.lab+' 운용사 · '+d.n+'곳 · 눌러서 보기');
bubSel.append('circle').attr('r',d=>d.br);
bubSel.append('text').attr('class','nb-n').attr('y',-3).attr('text-anchor','middle').text(d=>d.lab);
bubSel.append('text').attr('class','nb-c').attr('y',14).attr('text-anchor','middle').text(d=>d.n+'곳');
/* 운용사 4곳만 화면 크기가 일정한 거품. 사람 허브는 접지 않는다. */
const nvRM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function nvKe(k){
  if(NV.bubMode)return Math.min(k,.42);
  if(NV.unf<1)return Math.min(k,.42+(k-.42)*(1-Math.pow(1-NV.unf,3)));
  return k;
}
function nvEnterBub(){
  NV.bubMode=true;NV.unf=1;if(NV.unfT){NV.unfT.stop();NV.unfT=null}
  const el=svg.node();el.classList.add('nv-intro');clearTimeout(NV.introT);NV.introT=setTimeout(()=>el.classList.remove('nv-intro'),1400);
}
function nvExitBub(){
  if(!NV.bubMode)return;NV.bubMode=false;
  if(nvRM()){NV.unf=1;nvLod(state.k);return}
  NV.unf=0;const t0=performance.now();
  if(NV.unfT)NV.unfT.stop();
  NV.unfT=d3.timer(()=>{NV.unf=Math.min(1,(performance.now()-t0)/560);nvLod(state.k);if(NV.unf>=1){NV.unfT.stop();NV.unfT=null}});
}
/* 눈에 띄는 회사 = 랭킹 상위 12곳. 나머지는 작은 점으로 두었다가 가리키거나 확대하면 커진다 */
function nvTop(){
  if(NV.top)return NV.top;
  try{NV.top=new Set(rankOrder(rankPool()).ready.slice(0,12).map(o=>o.id))}catch(e){NV.top=new Set()}
  return NV.top;
}
const NV_DOT=.42,NV_FULLK=1.45;
function nvApplyTf(){const s=nodeScale();nodeSel.attr('transform',d=>`translate(${d.x||0},${d.y||0}) scale(${s*(d.ls||1)*(d.ms==null?1:d.ms)})`)}
function nvMinor(){
  if(!NV.ready)return;
  const quiet=typeof afQuiet==='function'&&afQuiet();
  const on=!quiet&&state.lens==='base'&&!NV.bubMode&&state.k<NV_FULLK&&NV.year==null,top=nvTop(),fs=on?focusSet():null;
  let ch=false;
  nodes.forEach(d=>{
    let t=1;
    if(quiet){
      const rev=d===state.sel||d===state.hover||NV.keep.has(d.id)||(NV.hl&&NV.hl.ids.has(d.id));
      if(rev||AF.sel.includes(d.id))t=1;
      else if(AF.ov.has(d.id))t=.7;
      else if(AF.inn.has(d.id))t=.34;
      else if(d.isHub)t=.5;
      else t=.22;
    }else if(on&&!d.isHub&&!d.lead&&!top.has(d.id)){
      const rev=d===state.sel||d===state.hover||NV.keep.has(d.id)||(fs&&fs.has(d.id))||(state.q&&matchQ(d))||(NV.hl&&NV.hl.ids.has(d.id));
      t=rev?1:NV_DOT;
    }
    if(d.mt!==t){d.mt=t;ch=true}
  });
  if(!ch)return;
  if(nvRM()){nodes.forEach(d=>d.ms=d.mt);nvApplyTf();queuePlace();return}
  if(NV.msT)return;
  NV.msT=d3.timer(()=>{
    let busy=false;
    nodes.forEach(d=>{const c=d.ms==null?1:d.ms,t=d.mt==null?1:d.mt;if(Math.abs(c-t)<.012)d.ms=t;else{d.ms=c+(t-c)*.26;busy=true}});
    nvApplyTf();
    if(!busy){NV.msT.stop();NV.msT=null;queuePlace()}
  });
}
function nvLod(k){
  if(!NV.ready)return;
  const on=state.lens==='base';
  if(on&&NV.bubMode&&(k>homeT.k*1.06||state.sel||state.q))nvExitBub();
  const ke=on?nvKe(k):k,co=on?nvSs(.52,.74,ke):1,pe=on?nvSs(.7,.9,ke):1,bd=on?nvSs(1.3,1.7,ke):1,far=1-co,el=svg.node();
  el.style.setProperty('--lod-co',co.toFixed(3));el.style.setProperty('--lod-pe',pe.toFixed(3));el.style.setProperty('--lod-bd',bd.toFixed(3));el.style.setProperty('--lod-lk',(on?.12+.88*co:1).toFixed(3));
  el.classList.remove('lod-far');el.classList.toggle('lod-nope',on&&pe<.25);el.classList.toggle('nv-faint',on);
  NV.band=!on?'mid':ke<1.3?'mid':'close';
  if(typeof afQuiet==='function'&&afQuiet()){
    el.style.setProperty('--lod-co','1');el.style.setProperty('--lod-lk','.18');
    NV.band='mid';
  }
  /* 운용사 4곳만 접힌 거품. 차트(사람·기업)는 그대로 둔다. */
  const showBub=on&&state.lens==='base';
  gBub.style('opacity',showBub?1:0).style('display',showBub?null:'none').style('pointer-events',showBub?'auto':'none');
  if(showBub){
    const tr=d3.zoomTransform(el),P=NV.bub.map(d=>{const n=nid[d.id];return {d,R:d.br,x:(n.x||0)*k+tr.x,y:(n.y||0)*k+tr.y}});
    const faces=['thiel','musk','huang','karp'].map(id=>{const n=nid[id];return n?{R:42,x:(n.x||0)*k+tr.x,y:(n.y||0)*k+tr.y,fix:1}:null}).filter(Boolean);
    for(let it=0;it<80;it++){let mv=false;
      const all=P.concat(faces);
      for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j];if(a.fix&&b.fix)continue;let dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy);const M=a.R+b.R+16;
        if(dd<M){if(dd<.01){dx=1;dy=0;dd=1}const f=(M-dd)/dd;if(a.fix){b.x+=dx*f;b.y+=dy*f}else if(b.fix){a.x-=dx*f;a.y-=dy*f}else{a.x-=dx*f/2;a.y-=dy*f/2;b.x+=dx*f/2;b.y+=dy*f/2}mv=true}}
      P.forEach(a=>{a.x=Math.max(a.R+16,Math.min((W||800)-a.R-128,a.x));a.y=Math.max(a.R+16,Math.min((H||600)-a.R-78,a.y))});
      if(!mv)break}
    P.forEach(a=>{a.d.sx=(a.x-tr.x)/k;a.d.sy=(a.y-tr.y)/k});
    bubSel.attr('transform',d=>`translate(${d.sx||0},${d.sy||0}) scale(${1/k})`).style('--c',d=>RG(d.id)||'#8a94a6');
  }
  nvMinor();
}
/* 라벨 정리 : 멀리서는 거품 이름만, 사람 라벨은 사람이 보일 때만 */
function nvHideLab(n){
  if(!NV.ready||state.lens!=='base')return false;
  if(n===state.sel||n===state.hover||(NV.hl&&NV.hl.ids.has(n.id)))return false;
  if(NV.band==='far')return true;
  if(n.mt!=null&&n.mt<1)return true;
  if(n.isHub&&n.kind==='person'&&!NV_PE_CORE.has(n.id)&&NV.band==='mid'&&!NV.keep.has(n.id))return true;
  return false;
}
NV.keep=new Set();

function nvName(id){return nid[id]?nvNm(nid[id]):(NV.linNm[id]||id)}
function nvCol(id){const n=nid[id];return n?LT(nodeColor(n),catColor(n.cat)):LT(C('n3'),K('#8792A6'))}
function nvClearHl(){const had=!!(NV.hl||NV.contact!=null);NV.hl=null;NV.contact=null;return had}
function nvDrawLin(){
  if(!NV.ready)return;
  const data=[];
  const ok=(a,b)=>nid[a]&&nid[b]&&visibleNode(nid[a])&&visibleNode(nid[b])&&nid[a].x!=null&&nid[b].x!=null;
  if(NV.year!=null){NV.gedges.forEach(e=>{if(e.extra&&e.y!=null&&e.y<=NV.year&&ok(e.a,e.b))data.push({a:nid[e.a],b:nid[e.b],conf:e.k==='s'?'ok':'pt',pth:0})})}
  const arc=d=>{const sx=d.a.x,sy=d.a.y,tx=d.b.x,ty=d.b.y,mx=(sx+tx)/2,my=(sy+ty)/2,dx=tx-sx,dy=ty-sy,L=Math.hypot(dx,dy)||1,o=Math.min(46,L*.16);return `M${sx},${sy}Q${mx-dy/L*o},${my+dx/L*o} ${tx},${ty}`};
  gLin.selectAll('path').data(data).join('path').attr('class',d=>'nvlin '+d.conf+(d.pth?' pth':'')).attr('d',arc);
}

/* ---- 시간 재생 ---- */
function nvYrLabel(){const l=$('#nvYrLab');if(l)l.textContent=NV.year==null?'현재':NV.year+'년';const r=$('#nvYr');if(r)r.value=NV.year==null?NV.max:NV.year;
  const ex=$('#nvEx');if(ex){const s=NV.stat;ex.textContent='제외 '+s.edgesExcluded;ex.title=`출처에 연도가 없는 연결 ${s.edgesExcluded}개(전체 ${s.edgesTotal}개)와 노드 ${s.nodesExcluded}개(전체 ${s.nodesTotal}개)는 재생에서 빼요. 연도를 지어내지 않아요.`;ex.classList.toggle('dim',NV.year==null)}
  const st=$('#stage');if(st)st.classList.toggle('nv-anim',NV.year!=null)}
function nvSetYear(y){
  NV.year=(y==null||y>=NV.max)?null:Math.max(NV.min,y);
  nvClearHl();
  nvYrLabel();refresh();
}
function nvStop(){if(NV.timer){clearInterval(NV.timer);NV.timer=null}NV.playing=false;const b=$('#nvPlay');if(b){b.textContent='▶';b.title='연도별로 연결이 생긴 순서대로 재생';b.classList.remove('on')}}
function nvPlay(){
  if(NV.playing){nvStop();return}
  NV.playing=true;const b=$('#nvPlay');b.textContent='■';b.title='재생 멈춤';b.classList.add('on');
  if(NV.year==null||NV.year>=NV.max)nvSetYear(NV.min);
  NV.timer=setInterval(()=>{const y=(NV.year==null?NV.min:NV.year)+1;if(y>=NV.max){nvSetYear(null);nvStop()}else nvSetYear(y)},NV.step||700);
}
function nvPlaceTime(){
  const t=$('#nvTime'),st=$('#stage'),lg=$('#legend');if(!t||!st)return;
  t.style.bottom='8px';
  if(lg&&!lg.hidden){const a=t.getBoundingClientRect(),b=lg.getBoundingClientRect();
    if(a.left<b.right+6&&a.right>b.left-6&&a.top<b.bottom+4&&a.bottom>b.top-4)t.style.bottom=Math.ceil(st.getBoundingClientRect().bottom-b.top+8)+'px'}
}

/* ---- 노드를 누르면 오른쪽 패널 맨 위에 : 이끄는 사람 / 영향받은 곳 ---- */
function nvConfOf(url,hasSrc){if(!url)return 'pt';return /wikipedia\.org/.test(url)?'pt':'ok'}
function nvQuick(d){
  if(nvIsStruct(d)||!d)return '';
  const c=LT(nodeColor(d),catColor(d.cat));
  const row=(id,nm,sub,conf,hub)=>{
    const inner=`${avHTML(nm,hub||id||null,c,28)}<span class="nv-t"><b>${esc(nm)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><i class="nv-dot ${conf}" title="${nvConfLab[conf]}"></i>`;
    return id&&nid[id]?`<button type="button" class="nv-row" data-id="${id}" title="${esc(nm)} · 노드로 이동">${inner}</button>`:`<div class="nv-row">${inner}</div>`};
  const lead=[],seen=new Set();
  leadersOf(d).forEach(x=>{if(seen.has(x.name))return;seen.add(x.name);lead.push(row(x.hub&&nid[x.hub]?x.hub:null,x.name,x.role,nvConfOf(x.url),x.hub))});
  ownersOf(d.id).forEach(pid=>{const p=nid[pid];if(!p||seen.has(p.name))return;seen.add(p.name);lead.push(row(pid,p.name,'소유·운영',nvConfOf(null),pid))});
  let infl=[];
  if(d.isHub&&d.kind==='person'){
    infl=d.adj.filter(a=>!a.o.isHub&&a.l.type!=='u'&&a.l.type!=='c').sort((a,b)=>scNum(b.o)-scNum(a.o)).slice(0,5).map(a=>row(a.o.id,nvNm(a.o),(a.l.label||'').split(/[·(]/)[0].trim().slice(0,22),a.l.type==='l'?'ok':'pt'));
  }else{
    infl=influencersOf(d).filter(x=>!x.ind&&x.rels.some(r=>r.type!=='미확인'&&r.type!=='연결')).slice(0,5).map(x=>{
      const rs=x.rels.filter(r=>r.type!=='미확인'&&r.type!=='연결'),best=rs.some(r=>r.url&&!/wikipedia\.org/.test(r.url));
      return row(x.id,nvNm(nid[x.id]),rs[0].type,best?'ok':'pt',x.id)});
  }
  if(!lead.length&&!infl.length)return '';
  const lg=`<span class="nv-lg"><i class="nv-dot ok"></i>확인<i class="nv-dot pt"></i>부분확인</span>`;
  const sec=(t,rows,first)=>rows.length?`<div class="nv-qs"><div class="nv-qh"><b>${t}</b>${first?lg:''}</div>${rows.join('')}</div>`:'';
  const isP=d.isHub&&d.kind==='person';
  return `<div class="nv-q">${sec('이끄는 사람',lead,true)}${sec(isP?'영향 준 곳':'영향받은 곳',infl,!lead.length)}</div>`;
}

/* ---- 화면 동기화(refresh 끝에서 호출) ---- */
function nvSync(){
  if(!NV.ready)return;
  NV.keep=new Set();
  if(state.sel&&state.lens==='base'){state.sel.adj.forEach(a=>NV.keep.add(a.o.id));NV.keep.add(state.sel.id)}
  if(NV.hl)NV.hl.ids.forEach(i=>NV.keep.add(i));
  nodeSel.classed('nv-keep',d=>NV.keep.has(d.id));
  linkSel.classed('nv-keep',d=>!!state.sel&&(d.source===state.sel||d.target===state.sel));
  nvDrawLin();nvLod(state.k);nvPlaceTime();
}

/* ---- 초기화 ---- */
(function(){
  const t=$('#nvTime');
  if(t){
    $('#nvPlay').onclick=nvPlay;
    $('#nvYr').min=NV.min;$('#nvYr').max=NV.max;
    $('#nvYr').oninput=e=>{nvStop();nvSetYear(+e.target.value)};
    nvYrLabel();
  }
  const lgt=$('#lgt'),lgm=$('#lgm');[lgt,lgm].forEach(b=>b&&b.addEventListener('click',()=>setTimeout(nvPlaceTime,60)));
  addEventListener('resize',()=>setTimeout(nvPlaceTime,150));
  bubSel.on('keydown',(e,d)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(d.id,{pan:true,zoom:1.05})}});
  NV.ready=true;
})();
