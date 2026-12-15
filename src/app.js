(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=(n,d=2)=>n==null?'—':n.toFixed(d);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uniq=a=>[...new Set(a)];
/* ---------- 테마 (다크/라이트) ----------
   색 값의 단일 출처 = style.css 토큰. K=글자·UI(AA), G=도형·선(그래프), KB=채움 바탕. 다크에서는 원래 hex 그대로. */
const THEME_KEY='tn-theme';
const _tc={};
const _docEl=()=>(typeof document!=='undefined'&&document.documentElement)||{};
const themeNow=()=>((_docEl().dataset||{}).theme)==='light'?'light':'dark';
function tv(pre,h){
  h=String(h).toLowerCase();
  if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];
  const k=pre+h.slice(1);
  let v=_tc[k];
  if(v===undefined){
    v='';
    try{v=getComputedStyle(document.documentElement).getPropertyValue(k).trim()}catch(e){}
    if(typeof v!=='string')v='';
    _tc[k]=v||h;v=_tc[k];
  }
  return v;
}
const K=h=>tv('--k-',h),G=h=>tv('--g-',h),KB=h=>tv('--kb-',h);
/* 차분한 팔레트: 의미 색은 style.css의 --p-* 토큰 한 곳. acc=강조(선택·포커스·주요 막대) · n1~n4=중립 · ok/warn/bad=증명 단계·경고 전용 · person/capital/company/gov=노드 유형 */
const C=n=>{const k='--p-'+n;let v=_tc[k];if(v===undefined){v='';try{v=getComputedStyle(document.documentElement).getPropertyValue(k).trim()}catch(e){}if(typeof v!=='string')v='';_tc[k]=v||'#8a94a6';v=_tc[k]}return v};
const LT=(a,b)=>a;   /* 두 테마 모두 차분한 팔레트(C) · 값은 테마별 --p-* 토큰. b(옛 다크 원색)는 쓰지 않는다 */
/* 영역(권역) 테두리·이름표·상단 칩 8색 · style.css의 --rg-* 토큰(다크=풍부 / 라이트=차분). 노드·간선 색과 무관 */
const RG=k=>{const t='--rg-'+k;let v=_tc[t];if(v===undefined){v='';try{v=getComputedStyle(document.documentElement).getPropertyValue(t).trim()}catch(e){}if(typeof v!=='string')v='';_tc[t]=v;v=_tc[t]}return v};
const RGK=new Set(['thiel','musk','huang','karp','ff','a16z','e8vc','baillie']);
const _themed=[];
function themed(fn){
  const v=fn();
  _themed.push(()=>{const n=fn();if(Array.isArray(v)){v.length=0;v.push(...n)}else{Object.keys(v).forEach(k=>delete v[k]);Object.assign(v,n)}});
  return v;
}
function refreshThemeTokens(){Object.keys(_tc).forEach(k=>delete _tc[k]);_themed.forEach(f=>f())}
/* ---------- 모션 도우미: 숫자 올라가기 · 행 차례로 나타나기. 움직임 줄이기 설정이면 즉시 최종 상태 ---------- */
const reduceMotion=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const easeOut=t=>1-Math.pow(1-t,3);
function countUp(el,ms){
  if(!el||el.__cu)return;const txt=el.textContent.trim(),m=txt.match(/^(\d+(?:\.\d+)?)(.*)$/);if(!m||reduceMotion())return;
  const to=parseFloat(m[1]),dec=(m[1].split('.')[1]||'').length,tail=el.querySelector('*')?null:m[2];
  if(tail==null||!isFinite(to))return;
  el.__cu=1;const t0=performance.now(),D=ms||650;
  const step=now=>{const k=Math.min(1,(now-t0)/D),v=to*easeOut(k);el.textContent=v.toFixed(dec)+tail;if(k<1)requestAnimationFrame(step);else{el.textContent=txt;el.__cu=0}};
  el.textContent=(0).toFixed(dec)+tail;requestAnimationFrame(step);
}
function motionIn(root,sel){            /* root 안의 .cu 숫자를 올리고, 막대는 CSS(.mo-in)가 채운다 */
  if(!root)return;root.classList.remove('mo-in');void root.offsetWidth;
  if(reduceMotion())return;
  root.classList.add('mo-in');
  root.querySelectorAll(sel||'.cu').forEach(e=>countUp(e));
}
function motionRankIn(){
  const t=$('#rtbl');if(!t)return;
  t.querySelectorAll('tbody tr').forEach((r,i)=>r.style.setProperty('--i',Math.min(i,16)));
  motionIn(t);
}
/* ---------- 파생 값 ---------- */
function normPriceRec(r){
  if(!r)return null;
  const p={...r};
  if(p.tgtN==null&&p.n!=null)p.tgtN=+p.n;
  return p;
}
/* Yahoo 심볼: px 우선, 없으면 미국 티커(LEU/HII/VOYG/VRT 등 px:null 보완) */
function pxKeyOf(o){
  if(!o||o.isHub)return null;
  if(o.px)return o.px;
  const tk=String(o.tk||'').replace(/ ·.*/,'').trim();
  if(!tk||tk==='비상장'||/^—$/.test(tk))return null;
  if(/^[A-Z][A-Z0-9.]{0,6}$/.test(tk))return tk;
  return null;
}
if(typeof PRICES!=='undefined')Object.keys(PRICES).forEach(k=>{PRICES[k]=normPriceRec(PRICES[k])});
/* 저장된 종가(실시간 덮어쓰기 전) — 두 번째 시세와 비교용 */
const PX0=typeof PRICES!=='undefined'?Object.fromEntries(Object.entries(PRICES).map(([k,v])=>[k,v&&v.last])):{};
CO.forEach(o=>{
  if(o.st==='sub'&&o.c){ o.sc=+(((o.c.n||0)*.25)+((o.c.s||0)*.25)+((o.c.a||0)*.2)).toFixed(2); } // 독점 점수 미공개 → 부분합(계산치)
  const pk=o.px||pxKeyOf(o);
  o.p=normPriceRec(pk&&PRICES[pk])||null; o.excluded=false;
  o.logo=(typeof LOGOS!=='undefined'&&(LOGOS[o.id]||(o.logoKey&&LOGOS[o.logoKey])))||null;
});
function usdLast(o){
  if(!o||!o.p||o.p.last==null)return null;
  if(/\.KS$|\.T$/.test(o.px||''))return null;
  return o.p.last;
}
const byId=Object.fromEntries(CO.map(o=>[o.id,o]).concat(HUBS.map(h=>[h.id,h])));
const catColor=k=>LT(C('n3'),G(CATS[k].color));           /* 라이트: 클러스터는 중립 / 다크: 원래 클러스터 색 */
const catInk=k=>LT(C('n2'),K(CATS[k].color));
const GOV_IDS=new Set(['politics','pcast','a16zad','atomic','vance','sacks','kratsios','krishnan','trump','hegseth']);
const ROLE_LAB={person:'인물',capital:'자본·조직',company:'기업',gov:'정부·정책'};
function nodeRole(d){
  if(!d)return 'company';
  if(GOV_IDS.has(d.id))return 'gov';
  if(d.isHub){
    if(d.plHub||d.satHub||d.plGroup||d.satGroup)return 'company';
    return d.kind==='person'?'person':'capital';
  }
  return 'company';
}
const nodeColor=d=>LT(C(nodeRole(d)),catColor(d.cat));
const SHORT={pl:'Palantir 연결',tsl:'Tesla 연결',spx:'SpaceX 연결',nvl:'NVIDIA 연결',thiel:'Thiel 코어',musk:'Musk',huang:'Huang',karp:'Karp',hub:'허브·정치',a16z:'a16z',bio:'바이오'};
/* §11 TOP3(LEU·HII·Voyager) 세부 분해용 · 랭킹 배지와 무관(배지는 근거/관찰만) */
const TOP3ID={1:'leu',2:'hii',3:'voyager'};
const TOP3BY=Object.fromEntries(TOP3.map(t=>[TOP3ID[t.r],t]));
const TK2ID={SNOW:'snow',TEAM:'team',RCAT:'rcat',ACHR:'archer',ONDS:'ondas',VOYG:'voyager',HII:'hii',LEU:'leu',SPCX:'spacex',PLTR:'palantir',NVDA:'nvidia',TSLA:'tesla',ORCL:'oracle',PDYN:'pdyn',VERI:'veri',IBRX:'ibrx',RXRX:'rxrx',TEM:'tem',HIMS:'hims',NAUT:'naut',ABCL:'abcl',INKT:'inkt',BFLY:'bfly',IPX:'ipx',FLY:'fly',KRMN:'krmn',GSIT:'gsit',AMPX:'ampx',MU:'micron',IONQ:'ionq',CAI:'caris',U:'unity',AMBQ:'ambiq',HAWK:'hawkeye360',HTFL:'heartflow',ALMR:'alamar',KTOS:'kratos',PONY:'pony',XE:'xe',UMAC:'umac',BE:'bloom',SDGR:'sdgr',AEHR:'aehr',NVTS:'nvts',SYM:'sym',AUR:'aur',CRCL:'crcl',ASTS:'asts',TWST:'twst','000660':'skh','005930':'samsung','329180':'hd','267250':'hd','064350':'rotem',FROG:'frog',CAMT:'camt',NVMI:'nvmi',PDFS:'pdfs',RMBS:'rmbs',FORM:'form','6920':'lasertec','4186':'tokohka',SITM:'sitm',TSEM:'tsem',LSCC:'lscc'}
const scNum=o=>o&&o.sc!=null?o.sc:-1;
function scText(o){ if(o.sc==null)return '—'; if(o.st==='range')return '2.3~2.6'; return fmt(o.sc)+(o.st==='sub'?'*':''); }
function scNote(o){ return {total:'총점 / 5.00',range:'차순위 범위 (리포트)',sub:'부분합 · 독점 미공개',dh:'§11 정부계약 가중',none:'점수 미산정'}[o.st]; }
function cur(o){ const k=o.px||''; return k.endsWith('.KS')?'₩':k.endsWith('.T')?'¥':'$'; }

/* ---------- 시세 (무료 Yahoo · serve.py /api/quotes 프록시)
   스냅샷(PRICES) 위에 last/hi52/dd52·시총(mcap)·목표가(tgt) 덮어씀. fPE·EV/S는 스냅샷 유지.
   목표가는 Yahoo 애널리스트 평균(컨센서스) · 이 대시보드의 자체 적정가 모델이 아님.
   브라우저 직호출은 CORS/429 → 로컬 서버 프록시 필요. 지연 가능·틱 실시간 아님. */
const LIVE={status:'idle',asof:null,err:null,nOk:0,nFail:0,fx:null};
const PF_FX_SYM='JPY=X';
const PF_KRW_SYM='KRW=X';
function pfBookPxKeys(){
  const keys=[];
  try{
    (buildPortfolio().picks||[]).forEach(p=>{const k=pxKeyOf(p.o);if(k&&!keys.includes(k))keys.push(k)});
  }catch(_){}
  return keys;
}
function listedPxKeys(){
  const keys=pfBookPxKeys();
  CO.forEach(o=>{const k=pxKeyOf(o);if(k&&!keys.includes(k))keys.push(k)});
  return keys.slice(0,60);
}
function fmtLiveAsofKst(iso){
  if(!iso)return '';
  const d=new Date(iso);
  if(Number.isNaN(d.getTime()))return String(iso).slice(5,16);
  const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(d);
  const g=k=>(p.find(x=>x.type===k)||{}).value||'';
  return `${g('month')}-${g('day')} ${g('hour')}:${g('minute')} KST`;
}
function fmtPxNum(n){
  n=+n;if(!isFinite(n))return null;
  if(n>=1000)return Math.round(n).toLocaleString('en-US');
  if(n>=100)return n.toFixed(1);
  return n.toFixed(2);
}
function fmtLast(o){
  const p=o&&o.p;if(!p||p.last==null)return null;
  return fmtPxNum(p.last);
}
function pfFxKrwPerUsd(){
  if(LIVE.fx&&LIVE.fx.krw>0)return LIVE.fx.krw;
  const snap=typeof PRICES!=='undefined'&&PRICES[PF_KRW_SYM];
  return snap&&snap.last>0?+snap.last:null;
}
/* ---------- SEC 계산값 (src/sec_val.js ← scripts/sec_val.py) · 시총 = 주식 수 × 시세 · 없으면 Yahoo ---------- */
const SV=typeof SEC_VAL!=='undefined'&&SEC_VAL&&SEC_VAL.by?SEC_VAL:{as_of:null,by:{},px2:{}};
/* Yahoo와 10% 넘게 달라도 SEC 값을 쓰는 곳 (이유 필수) */
const SEC_MCAP_TRUST={PLTR:'Yahoo는 일부 주식 종류만 셈 · SEC 표지 A·B·F 합산'};
const QA={pxDiff:1.5,mcapDiff:10,finDays:135,shFresh:120,shMax:400,quoteDays:4};
const qaNow=()=>Date.now();
const qaDays=d=>d?(qaNow()-new Date(String(d).slice(0,10)+'T12:00:00Z').getTime())/864e5:null;
const qaMd=d=>String(d||'').slice(5,10);
function secSymOf(o){const s=o&&(o.px||pxKeyOf(o));return s&&!/\.KS$|\.T$|=X$/.test(s)?s:null}
function secValOf(o){const s=secSymOf(o);return s&&SV.by[s]||null}
function secMcapOf(o){
  const v=secValOf(o),last=o&&o.p&&o.p.last!=null?+o.p.last:null;
  if(!v||!(v.sh>0)||!(last>0))return null;
  const age=qaDays(v.shEnd);
  return age!=null&&age<=QA.shMax?v.sh*last:null;
}
/* 고를 시총 + 품질 표시 */
function mcapInfo(o){
  const p=o&&o.p,y=p&&p.mcap!=null&&+p.mcap>0&&isFinite(+p.mcap)?+p.mcap:null;
  const s=secMcapOf(o),v=secValOf(o),sym=secSymOf(o),flags=[];
  if(s==null)return {v:y,src:y!=null?'yahoo':null,flags};
  if(y==null)return {v:s,src:'sec',flags};
  const diff=(s/y-1)*100;
  if(Math.abs(diff)<=QA.mcapDiff)return {v:s,src:'sec',flags,diff};
  const trust=SEC_MCAP_TRUST[sym];
  const useSec=!!trust||qaDays(v.shEnd)<=QA.shFresh;
  if(!trust)flags.push(`시총 출처 차이 ${diff>0?'+':''}${diff.toFixed(0)}% (SEC ${fmtMcapUsd(s)} · Yahoo ${fmtMcapUsd(y)})`);
  return {v:useSec?s:y,src:useSec?'sec':'yahoo',flags,diff,trust};
}
function pfMcapNative(o){
  if(secSymOf(o))return mcapInfo(o).v;
  const p=o&&o.p,m=p&&p.mcap!=null?+p.mcap:null;
  return m>0&&isFinite(m)?m:null;
}
/* EV = 시총 + 차입 − (현금+단기·장기 투자) · EV/S·P/S = 최근 12개월 매출 기준. 없으면 스냅샷 값 */
function secLiq(v){return v&&v.cash!=null?(v.cash||0)+(v.sti||0)+(v.lti||0):null}
function valuationOf(o){
  const p=o&&o.p||{},v=secValOf(o),mi=secSymOf(o)?mcapInfo(o):null;
  if(v&&mi&&mi.src==='sec'&&v.rev>0){
    const liq=secLiq(v),ev=liq!=null?mi.v+(v.debt||0)-liq:null;
    return {ev,evs:ev!=null?ev/v.rev:null,ps:mi.v/v.rev,src:'sec'};
  }
  return {ev:null,evs:p.evrev!=null?+p.evrev:null,ps:p.ps!=null?+p.ps:null,src:'yahoo'};
}
function qaFinFlag(o){
  const v=secValOf(o);if(!v||!v.end)return null;
  const lim=v.ifrs||/20-F|40-F/.test(v.form||'')?QA.finDays+90:QA.finDays;
  return qaDays(v.end)>lim?`재무 지난 값 (${v.end} 기준${v.ifrs?' · 연간 공시':''})`:null;
}
function qaPxFlags(o){
  const p=o&&o.p,sym=secSymOf(o),f=[];
  if(!p||p.last==null)return f;
  const a=sym&&SV.px2&&SV.px2[sym],b=sym&&PX0[sym];
  if(a>0&&b>0){const d=(b/a-1)*100;if(Math.abs(d)>QA.pxDiff)f.push(`시세 출처 차이 ${d>0?'+':''}${d.toFixed(1)}% (Nasdaq $${fmtPxNum(a)})`)}
  if(!p.live&&qaDays(p.date)>QA.quoteDays)f.push(`시세 지난 값 (${qaMd(p.date)})`);
  return f;
}
/* 랭킹·포트 시총 = USD (미국 $ · 한국/일본은 환율로 환산) */
function pfMcapUsd(o){
  const m=pfMcapNative(o);
  if(m==null)return null;
  const sym=String(o.px||pxKeyOf(o)||'');
  if(/\.KS$/i.test(sym)){
    const krw=pfFxKrwPerUsd();
    return krw>0?m/krw:null;
  }
  if(/\.T$/i.test(sym)){
    const jpy=pfJpyPerUsd();
    return jpy>0?m/jpy:null;
  }
  return m;
}
function fmtMcapUsd(n){
  if(n==null||!isFinite(n)||n<=0)return '—';
  const a=Math.abs(n);
  if(a>=1e12){const v=n/1e12;return '$'+(v>=100?v.toFixed(0):v.toFixed(1).replace(/\.0$/,''))+'T'}
  if(a>=1e9){const v=n/1e9;return '$'+(v>=100?v.toFixed(0):v.toFixed(1).replace(/\.0$/,''))+'B'}
  if(a>=1e6)return '$'+Math.round(n/1e6)+'M';
  return '$'+Math.round(n).toLocaleString('en-US');
}
function mcapCell(o){
  const usd=pfMcapUsd(o);
  if(usd==null)return {html:'—',tip:'시총 없음 · Yahoo 스냅샷 또는 시세 갱신 후 표시'};
  const p=o&&o.p,live=!!(p&&p.live);
  const mi=secSymOf(o)?mcapInfo(o):null,v=secValOf(o);
  const qf=(mi?mi.flags:[]).concat(qaFinFlag(o)||[]);
  const src=mi&&mi.src==='sec'?`SEC 주식 수 ${qaMd(v.shEnd)} × ${live?'시세':'종가'}${mi.trust?' · '+mi.trust:''}`:(live?'Yahoo(지연 가능)':'스냅샷');
  const nat=pfMcapNative(o),sym=String(o.px||pxKeyOf(o)||'');
  let fxNote='';
  if(/\.KS$/i.test(sym)&&pfFxKrwPerUsd())fxNote=' · 원화→USD';
  else if(/\.T$/i.test(sym)&&pfJpyPerUsd())fxNote=' · 엔화→USD';
  return {html:`<span class="mcapv${live?' live':''}${qf.length?' qa':''}">${fmtMcapUsd(usd)}</span>`,tip:`시총 ${fmtMcapUsd(usd)} (${src}${fxNote}) · ${p&&p.date||''}${qf.length?' · '+qf.join(' · '):''}`,qa:qf};
}
function pfNumMcap(o){return fmtMcapUsd(pfMcapUsd(o))}
function pxCell(o){
  const p=o&&o.p;if(!p||p.last==null)return {html:'—',tip:'시세 없음'};
  const live=!!p.live,chg=p.chgPct,cls=chg==null?'':(chg<0?'neg':'pos');
  const chgHtml=chg==null?'':`<small class="${cls}">${chg>0?'+':''}${Number(chg).toFixed(1)}%</small>`;
  const qf=qaPxFlags(o);
  const tip=(live?'시세(Yahoo·지연 가능)':'스냅샷')+' · '+(p.liveAt||p.date||'')+(qf.length?' · '+qf.join(' · '):'');
  return {html:`<span class="pxv${live?' live':''}${qf.length?' qa':''}">${esc(cur(o)+fmtLast(o))}${chgHtml}</span>`,tip,qa:qf};
}
/* Yahoo 애널리스트 평균 목표가(컨센서스). 자체 적정가 아님. */
function tgtVsLast(p){
  const last=p&&p.last!=null?+p.last:null,tgt=p&&p.tgt!=null?+p.tgt:null;
  if(last==null||tgt==null||!isFinite(last)||!isFinite(tgt)||last<=0||tgt<=0)return {up:null,word:''};
  const up=(tgt/last-1)*100;
  const word=up>=12?'저렴':up<=-12?'비쌈':'적정';
  return {up,word};
}
function tgtCell(o){
  const p=o&&o.p,tgt=p&&p.tgt!=null?+p.tgt:null;
  if(tgt==null||!isFinite(tgt)||tgt<=0)return {html:'—',tip:'적정 없음 · Yahoo 애널리스트 평균'};
  const last=p.last!=null?+p.last:null;
  const vs=tgtVsLast(p);
  let cls='';
  if(vs.up!=null)cls=vs.up<0?'neg':'pos';
  const n=p.tgtN!=null?` · 애널리스트 ${p.tgtN}명`:'';
  const rec=p.rec&&p.rec!=='none'?` · ${p.rec}`:'';
  const tip=`Yahoo 애널리스트 평균 목표가${n}${rec} · 투자 권유 아님 · 철학 점수와 무관`;
  const upHtml=vs.up==null?'':`<small class="tgt-note ${cls}">${vs.up>0?'+':''}${vs.up.toFixed(1)}%${vs.word?' · '+vs.word:''}</small>`;
  return {html:`<span class="pxv tgt${p.live?' live':''}">${esc(cur(o)+fmtPxNum(tgt))}</span>${upHtml}`,tip};
}
function pfNumLast(o){
  const p=o&&o.p;
  if(!p||p.last==null)return '—';
  return esc(cur(o)+fmtLast(o));
}
function pfNumTgt(o){
  const p=o&&o.p,tgt=p&&p.tgt!=null?+p.tgt:null;
  if(tgt==null||!isFinite(tgt)||tgt<=0)return '—';
  return esc(cur(o)+fmtPxNum(tgt));
}
function pfNumUp(o){
  const vs=tgtVsLast(o&&o.p);
  if(vs.up==null)return {txt:'—',cls:''};
  const cls=vs.up<0?'is-neg':'is-pos';
  return {txt:`${vs.up>0?'+':''}${vs.up.toFixed(1)}%`,cls};
}
const PF_TIER_COLS=`<div class="pf-tier-cols" aria-hidden="true"><span class="pf-col-mark"></span><span class="pf-col-name"></span><span class="pf-hdr pf-hdr-last">시세</span><span class="pf-hdr pf-hdr-mcap">시총</span><span class="pf-hdr pf-hdr-tgt">적정</span><span class="pf-hdr pf-hdr-up">여유</span><span class="pf-hdr pf-hdr-w">비중</span><span class="pf-col-lock"></span></div>`;
function applyLiveQuote(sym,q,asof){
  if(!q||!q.ok||q.last==null)return false;
  const base=normPriceRec((typeof PRICES!=='undefined'&&PRICES[sym])?PRICES[sym]:null);
  const patch={
    last:q.last,
    hi52:q.hi52!=null?q.hi52:(base&&base.hi52)||null,
    dd52:q.dd52!=null?q.dd52:(base&&base.dd52)||null,
    chg:q.chg,chgPct:q.chgPct,
    live:true,
    date:q.marketTime?new Date(q.marketTime*1000).toISOString().slice(0,10):(asof||'').slice(0,10),
    liveAt:asof||null,
    source:q.source||'yahoo-chart'
  };
  if(q.tgt!=null&&isFinite(+q.tgt)&&+q.tgt>0){
    patch.tgt=+q.tgt;
    if(q.tgtN!=null)patch.tgtN=+q.tgtN;
    if(q.rec)patch.rec=q.rec;
  }
  if(q.mcap!=null&&isFinite(+q.mcap)&&+q.mcap>0)patch.mcap=+q.mcap;
  if(base)Object.assign(base,patch);
  let hit=false;
  CO.forEach(o=>{
    if(pxKeyOf(o)!==sym&&o.px!==sym)return;
    if(!o.px)o.px=sym;
    o.p=Object.assign({},base||o.p||{},patch);
    if(o.dd==null&&patch.dd52!=null)o.dd=patch.dd52;
    hit=true;
  });
  return hit;
}
function syncLivePill(){
  let el=$('#livePxPill');
  if(!el){
    const host=$('.top .pill.date');if(!host||!host.parentNode)return;
    el=document.createElement('span');el.id='livePxPill';el.className='pill livepx';
    host.insertAdjacentElement('afterend',el);
  }
  if(LIVE.status==='loading'){el.innerHTML='시세 불러오는 중';el.title='Yahoo chart via /api/quotes';return}
  if(LIVE.status==='ok'){
    const t=fmtLiveAsofKst(LIVE.asof);
    el.innerHTML=`시세 ${LIVE.nOk}종 · ${esc(t)}`;
    el.title=`무료 Yahoo 마지막 체결(지연 가능) · ${t} · 실패 ${LIVE.nFail} · TTL 60s · 투자 권유 아님`;
    el.classList.add('ok');el.classList.remove('err');return;
  }
  if(LIVE.status==='err'){
    el.innerHTML='시세 스냅샷';
    el.title=`시세 갱신 실패 · 스냅샷 유지. ${LIVE.err||''} · python3 serve.py 로 실행하면 /api/quotes 사용`;
    el.classList.add('err');el.classList.remove('ok');return;
  }
  el.innerHTML='시세 스냅샷';el.title='스냅샷 가격(PRICES) · 로컬 서버에서 시세 갱신';
}
function onLivePrices(){
  syncLivePill();
  /* 랭킹 표는 부팅 시 스냅샷으로 그려지므로, 시세 도착 후 항상 다시 그림 */
  if(typeof rTable==='function')rTable();
  if(typeof state!=='undefined'&&state.view==='ranking'&&typeof rSide==='function')rSide();
  if(typeof state!=='undefined'&&state.sel&&!state.sel.isHub&&typeof renderDrawer==='function')renderDrawer();
  if(typeof state!=='undefined'&&state.view==='portfolio'&&typeof renderPortfolio==='function')renderPortfolio();
}
async function refreshLivePrices(){
  const symbols=listedPxKeys();
  if(!symbols.includes(PF_FX_SYM))symbols.push(PF_FX_SYM);
  if(!symbols.includes(PF_KRW_SYM))symbols.push(PF_KRW_SYM);
  if(!symbols.length){LIVE.status='idle';syncLivePill();return}
  LIVE.status='loading';syncLivePill();
  try{
    const book=pfBookPxKeys().join(',');
    const q=book?'&book='+encodeURIComponent(book):'';
    const r=await fetch('/api/quotes?symbols='+encodeURIComponent(symbols.join(','))+q,{cache:'no-store'});
    if(!r.ok)throw new Error('HTTP '+r.status+(r.status===404?' · serve.py 프록시 필요':''));
    const j=await r.json();
    if(!j||!j.ok)throw new Error((j&&j.error)||'quote fail');
    let nOk=0,nFail=0;
    symbols.forEach(s=>{
      const q=j.quotes&&j.quotes[s];
      if(applyLiveQuote(s,q,j.asof))nOk++;else nFail++;
    });
    LIVE.asof=j.asof;LIVE.err=null;LIVE.nOk=nOk;LIVE.nFail=nFail;LIVE.status='ok';
    const fxq=j.quotes&&j.quotes[PF_FX_SYM];
    const krwq=j.quotes&&j.quotes[PF_KRW_SYM];
    const jpy=fxq&&fxq.ok&&fxq.last>0?+fxq.last:(typeof PRICES!=='undefined'&&PRICES[PF_FX_SYM]&&PRICES[PF_FX_SYM].last>0?+PRICES[PF_FX_SYM].last:null);
    const krw=krwq&&krwq.ok&&krwq.last>0?+krwq.last:(typeof PRICES!=='undefined'&&PRICES[PF_KRW_SYM]&&PRICES[PF_KRW_SYM].last>0?+PRICES[PF_KRW_SYM].last:null);
    LIVE.fx={jpy:jpy||null,krw:krw||null};
  }catch(e){
    LIVE.status='err';LIVE.err=String(e.message||e);LIVE.nOk=0;LIVE.nFail=symbols.length;
  }
  onLivePrices();
}

/* ---------- Tooltip ---------- */
const tip=$('#tip');
function showTip(html,ev){tip.innerHTML=html;tip.classList.add('on');moveTip(ev)}
function moveTip(ev){const w=tip.offsetWidth,h=tip.offsetHeight;let x=ev.clientX+16,y=ev.clientY+14;if(x+w>innerWidth-10)x=ev.clientX-w-16;if(y+h>innerHeight-10)y=innerHeight-h-10;tip.style.left=x+'px';tip.style.top=y+'px'}
function hideTip(){tip.classList.remove('on')}
function tipHTML(d){
  if(d.isHub){return `<h4>${esc(d.name)}<small>${d.kind==='person'?'인물':'펀드·조직'}${CORE_GRADE[d.id]?' · '+CORE_GRADE[d.id]+' '+GRADE_LAB[CORE_GRADE[d.id]]:''}</small></h4>${CORE_GRADE[d.id]?`<div class="row"><b>등급</b><span>${esc(GRADE_TIP[CORE_GRADE[d.id]])}</span></div>`:''}<div class="row"><b>설명</b><span>${esc(d.desc.length>130?d.desc.slice(0,128)+'…':d.desc)}</span></div>${d.unv?'<div class="row"><b>상태</b><span style="color:var(--amber)">미확인 노드 (리포트 근거 없음)</span></div>':''}<div class="hint">클릭 → 연결 기업과 상세 보기</div>`}
  const f=finalScore(d),e=evInfo(d),prS=proofScore(d),A=netAccessOf(d);
  const fin=f?Math.round(f.v):'—',phil=f?Math.round(f.phil):'—',pr=f&&f.proof!=null?Math.round(f.proof):'—';
  const mlab=(d.st==='none'||isUnscoredBio(d))?(f?'근거 부족 · 리포트 총점 없음':'점수 미산정'):(!e||e.thin?'근거 부족':'근거 충분');
  const mextra=prS&&prS.badge?' · 증명 얇음':'';
  const lane=scoreLane(d),disc=discoveryScore(d);
  const cov=e&&e.philosophyCoverage!=null?Math.round(e.philosophyCoverage*100)+'%':'—';
  const pCov=f&&f.proofCoverage!=null?Math.round(f.proofCoverage*100)+'%':(f&&f.proof==null?'미수집':'—');
  const accTxt=A?(A.outside?'네트워크 밖/미조사':`${Math.round(A.n8)} (계보 ${Math.round(A.lineage)} · 동맹 ${Math.round(A.coalition)})${A.aliasCores.length?' · 다른 이름으로 연결':''}`):'—';
  return `<h4>${esc(d.name)}<small>${esc(d.tk)}</small></h4>
  <div class="row"><b>점수</b><span><span class="sc">${fin}</span> <small style="color:var(--tx3)">순위·구간 기준 = 철학 ${phil}(축 가중 평균) × 증명 단계 · 증명 ${pr} · ${mlab}${mextra}</small></span></div>
  <div class="row"><b>접근권</b><span>${esc(accTxt)} <small style="color:var(--tx3)">· 철학의 한 축 · 열로 다시 더하지 않음</small></span></div>
  <div class="row"><b>확인·범위</b><span>확인 ${e?e.conf:0}/9 · 점수 범위 ${esc(rangeTxt(d))}</span></div>
  <div class="row"><b>상태</b><span>${esc(lane?lane.lab:'—')} · 발굴 ${esc(disc?discKo(disc.band):'—')} · 철학 항목 채움 ${cov} · 증명 항목 채움 ${pCov}</span></div>
  ${e?`<div class="row"><b>철학 근거</b><span>확인 ${e.conf} · 부분 ${e.part} · 미확인 ${e.unk} · 불리 ${e.bad||0} (미확인=0점 · 정보부족≠불리)</span></div>`:''}
  <div class="row"><b>미 정부</b><span>${esc(d.gov.length>110?d.gov.slice(0,108)+'…':d.gov)}</span></div>
  <div class="row"><b>판정</b><span>${esc(d.sos)}</span></div>
  ${d.flag?`<div class="row"><b>메모</b><span>${esc(d.flag)}</span></div>`:''}<div class="hint">클릭 → 철학 근거·출처 상세</div>`;
}

/* ---------- 그래프 데이터 ---------- */
const stage=$('#stage'),svg=d3.select('#gsvg');
const TH=themed(()=>({red:LT(C('bad'),G('#FF4D4D')),yel:LT(C('n2'),G('#FACC15'))}));
const EK=themed(()=>LT(({own:C('edge'),inv:C('edge'),sup:C('edge'),tie:C('edge'),c:C('bad'),u:C('n3'),p:C('edge')}),({own:G('#F5C542'),inv:G('#7DD3A8'),sup:G('#2EC4B6'),tie:G('#9FB3CF'),c:TH.red,u:TH.yel,p:G('#9FB3CF')})));
/* Palantir 연결 조사(palantir_links.json) → 노드 */
const PLT=PLINKS.types, PLC=PLINKS.connections;
const PLNAME={'Alphabet (Google Cloud)':'Alphabet','General Dynamics (Land Systems)':'GD Land Systems','General Dynamics Electric Boat':'GD Electric Boat','Boeing (Defense, Space & Security)':'Boeing BDS','Strategic Technology Consulting (Arcfield)':'Arcfield','World Wide Technology (WWT)':'WWT','Sierra Nevada Corporation (SNC)':'Sierra Nevada','LIG 디펜스&에어로스페이스 (구 LIG넥스원)':'LIG 디펜스&에어로','Accenture Federal Services':'Accenture Federal','RTX (Raytheon)':'RTX','USA TODAY Co.':'USA TODAY','Wejo Group (SPAC)':'Wejo','The Nuclear Company (TNC)':'The Nuclear Co.','McCarthy Building Companies':'McCarthy','Rackspace Technology':'Rackspace','Lumen Technologies':'Lumen','Dell Technologies':'Dell','Lear Corporation':'Lear','Sumitomo Corporation':'Sumitomo','L3Harris Technologies':'L3Harris','Booz Allen Hamilton':'Booz Allen','HCA Healthcare':'HCA','NCATS (NIH)':'NCATS','SOMPO Holdings':'SOMPO','Northrop Grumman':'Northrop'};
const PLLOGO={'Microsoft':'msft','Alphabet (Google Cloud)':'googl','Databricks':'databricks','Snowflake':'snow','Dell Technologies':'dell','Cisco':'csco','SAP':'sap','Rackspace Technology':'rxt','Zeta Global':'zeta','Lumen Technologies':'lumn','Lockheed Martin':'lmt','L3Harris Technologies':'lhx','General Dynamics (Land Systems)':'gd','General Dynamics Electric Boat':'gd','Boeing (Defense, Space & Security)':'ba','Shield AI':'shieldai','GE Aerospace':'geaero','Mercury Systems':'mrcy','Booz Allen Hamilton':'bah','Strategic Technology Consulting (Arcfield)':'arcfield','BAE Systems':'bae','RTX (Raytheon)':'rtx','Fannie Mae':'fannie',"Lowe's":'low','USA TODAY Co.':'tday','Lear Corporation':'lear','Airbus':'airbus','SOMPO Holdings':'sompo','HCA Healthcare':'hca','Walgreens':'walgreens','PG&E':'pcg','Accenture Federal Services':'acn','Deloitte':'deloitte','PwC':'pwc','LIG 디펜스&에어로스페이스 (구 LIG넥스원)':'lig','Fujitsu':'fujitsu','Sumitomo Corporation':'sumitomo','C3.ai':'c3ai','Vannevar Labs':'vannevar'};
const plTick=t=>{ if(!t||/비상장|비영리|정부|기구|상장폐지|^—$/.test(t))return ''; return t.split(/ [\/·(]/)[0].replace(/\.KS$/,'').trim(); };
const plGroups=Object.entries(PLT).map(([k,label])=>({id:'plg_'+k,name:label,kind:'group',cat:'pl',isHub:true,plGroup:true,ptype:k,tk:'',desc:`Palantir와 “${label}” 관계로 조사된 기업·단체(palantir_links.json, 2026-09-29). 확인/부분확인 구분과 근거 링크는 각 노드에서 볼 수 있어요.`}));
const GOVAMT=/[\d.,]+억 달러|[\d,]+만 달러|억 파운드/;
const plNodes=PLC.filter(x=>x.entity_kind==='company'&&!x.in_graph_id).map((x,i)=>{
  const short=PLNAME[x.name]||x.name.replace(/ \(.*\)$/,'');
  const opp=!!x.opposes_palantir_or_musk, tk=plTick(x.ticker);
  return {id:'pl'+i,name:short,fullname:x.name,tk:x.ticker,tkraw:x.ticker,px:null,cat:'pl',isHub:false,pl:true,ptype:x.relationship_type,conf:x.confidence,opp:opp,excluded:false,
   listed:!!tk,logoKey:PLLOGO[x.name]||null,sc:null,st:'none',c:null,ppl:'—',sos:'미조사 (점수 미산정)',rel:x.description,relDate:x.date,evidence:x.evidence_url,
   gov:x.US_gov_contract_line||'미 정부 계약 라인 미확인',govLine:x.US_gov_contract_line||null,flag:opp?x.opposes_reason:null,risk:x.note||'—',note:x.note,unv:[],src:[x.evidence_url],market:x.market,relLabel:x.relationship_label,defense:x.defense_related,usdom:x.us_domiciled,dd:x.market?x.market.dd52w_pct:null};
});
const plKnown=PLC.filter(x=>x.in_graph_id).reduce((m,x)=>{m[x.in_graph_id]=x;return m},{});
/* Tesla·SpaceX·NVIDIA 연결 조사. 이미 있는 기업은 복제하지 않음. */
const satGroups=[],satNodes=[];
HUBLINKS.hubs.forEach(h=>{
  Object.entries(h.types).forEach(([k,label])=>{
    const ptype=h.id+'|'+k;
    satGroups.push({id:h.id+'g_'+k,name:label,kind:'group',cat:h.cat,isHub:true,satGroup:true,hub:h.id,ptype,tk:'',desc:h.title+' · “'+label+'” ('+HUBLINKS.as_of+' 기준). 확인/부분확인과 근거 링크는 각 기업에서 볼 수 있어요.'});
  });
  h.connections.filter(x=>x.entity_kind==='company'&&!x.in_graph_id).forEach((x,i)=>{
    const tk=x.ticker&&!/비상장|^—$/.test(x.ticker)?x.ticker:'';
    satNodes.push({id:'sat_'+h.id+'_'+i,name:x.name,fullname:x.name,tk:x.ticker||'',tkraw:x.ticker||'',px:null,cat:h.cat,isHub:false,sat:true,hub:h.id,ptype:h.id+'|'+x.relationship_type,conf:x.confidence,listed:!!tk,sc:null,st:'none',c:null,ppl:h.ppl,sos:'미조사 (점수 미산정)',rel:x.description,relDate:x.date,evidence:x.evidence_url,gov:x.gov||'미 정부 계약 라인 미확인',flag:null,risk:x.note||'—',note:x.note||null,unv:[],src:[x.evidence_url],layer:x.layer||'고객·도입',relLabel:x.relationship_label});
  });
});
/* 접힌 위성 허브: 전체에서는 유형 그룹 대신 하나만 둠 */
const plHub={id:'plhub',name:'파트너',kind:'group',cat:'pl',isHub:true,plHub:true,tk:'',desc:`Palantir 연결 조사 ${plNodes.length}곳(palantir_links.json). 클릭하면 유형별로 펼치고, 유형을 누르면 기업이 나옵니다. 인물(Karp) 관점에서는 자동으로 펼칩니다.`,cnt:String(plNodes.length)};
const satHubs=HUBLINKS.hubs.map(h=>{
  const n=satNodes.filter(x=>x.hub===h.id).length;
  return {id:'sathub_'+h.id,name:h.title.replace(/ 연결$/,''),kind:'group',cat:h.cat,isHub:true,satHub:true,hub:h.id,tk:'',desc:`${h.title} 조사 ${n}곳(${HUBLINKS.as_of} 기준). 클릭하면 유형별로 펼쳐져요.`,cnt:String(n)};
});
const nodes=[...HUBS.map(h=>({...h,isHub:true})),...CO.map(o=>({...o,isHub:false})),plHub,...satHubs,...plGroups,...plNodes,...satGroups,...satNodes];
const nid=Object.fromEntries(nodes.map(n=>[n.id,n]));
const links=EDGES.filter(e=>nid[e[0]]&&nid[e[1]]).map(e=>({source:nid[e[0]],target:nid[e[1]],type:e[2],label:e[3]}));
links.push({source:nid.palantir,target:nid.plhub,type:'l',label:'Palantir 연결',pl:true});
plGroups.forEach(g=>links.push({source:nid.plhub,target:g,type:'l',label:'Palantir 연결 · '+g.name,pl:true,ptype:g.ptype}));
plNodes.forEach(n=>links.push({source:nid['plg_'+n.ptype],target:n,type:n.opp?'c':(n.conf==='확인'?'l':'p'),label:n.relLabel+(n.conf==='부분확인'?' (부분확인)':''),pl:true,ptype:n.ptype}));
const DBX=plNodes.find(n=>n.fullname==='Databricks'),SAI=plNodes.find(n=>n.fullname==='Shield AI');
if(DBX){links.push({source:nid.a16z,target:DBX,type:'l',label:'투자 · 2013 시리즈A부터 (위키백과)'});
 INFL_EX[DBX.id]=[['horowitz','이사회','이사 · Fortune·Bloomberg 2026-08-17 (DOJ 겸직 조사 보도, 결정 없음)','https://fortune.com/2026/08/17/andreessen-horowitz-boards-ai-trump-databricks-fivetran/']];
 LEADERS[DBX.id]=[['Ali Ghodsi','CEO·공동창업',null,WP+'Databricks']];}
if(SAI)links.push({source:nid.a16zad,target:SAI,type:'l',label:'AD 투자 목록 등재 (a16z.com)'});
satHubs.forEach(h=>links.push({source:nid[h.hub],target:h,type:'l',label:(HUBLINKS.hubs.find(x=>x.id===h.hub).title)}));
satGroups.forEach(g=>links.push({source:nid['sathub_'+g.hub],target:g,type:'l',label:(HUBLINKS.hubs.find(h=>h.id===g.hub).title)+' · '+g.name}));
satNodes.forEach(n=>links.push({source:nid[n.ptype.replace('|','g_')],target:n,type:n.conf==='확인'?'l':'p',label:n.relLabel+(n.conf==='부분확인'?' (부분확인)':'')}));
HUBLINKS.hubs.forEach(h=>h.connections.filter(x=>x.in_graph_id&&nid[x.in_graph_id]).forEach(x=>{
  const a=nid[h.id],b=nid[x.in_graph_id];
  if(links.some(l=>(l.source===a&&l.target===b)||(l.source===b&&l.target===a)))return;
  links.push({source:a,target:b,type:x.confidence==='확인'?'l':'p',label:x.label});
}));
function edgeKind(type,label,pl){
  if(type==='c')return 'c';
  if(type==='u')return 'u';
  if(type==='p')return 'p';
  if(pl)return 'tie';
  const t=label||'';
  if(/창업|CEO|이사회|인큐베이팅|소속|제출|X\.com|Confinity/.test(t))return 'own';
  if(/투자|지분|13F|13G|약정|보유|리드|참여|투자자/.test(t))return 'inv';
  if(/위탁생산|주 공급|메가팩토리|HBM|파운드리|팩토리|셀 공급|공급/.test(t))return 'sup';
  return 'tie';
}
links.forEach(l=>{l.ek=edgeKind(l.type,l.label,l.pl)});
nodes.forEach(n=>{n.adj=[];});
links.forEach(l=>{l.source.adj.push({o:l.target,l});l.target.adj.push({o:l.source,l});});
/* a16z 관점: 핵심(a16z 분류 + PCAST·Krishnan) → 1촌 → 1촌과 이어진 Thiel/Musk/Huang/Karp(겹침) */
const isA16Core=n=>n.cat==='a16z'||n.id==='pcast'||n.id==='krishnan';
const A16N=new Set();nodes.filter(isA16Core).forEach(n=>{A16N.add(n.id);n.adj.forEach(a=>A16N.add(a.o.id))});
const A16O=new Set();nodes.filter(n=>['thiel','musk','huang','karp'].includes(n.id)).forEach(l=>{if(l.adj.some(a=>A16N.has(a.o.id)&&!['thiel','musk','huang','karp'].includes(a.o.id)))A16O.add(l.id)});
const A16=new Set([...A16N,...A16O]);
const a16Cls=l=>state.lens!=='a16z'?'':(isA16Core(l.source)||isA16Core(l.target))?' bookl':((l.source.lead||l.target.lead)&&A16.has(l.source.id)&&A16.has(l.target.id))?' booko':'';
const LEAD=['thiel','musk','huang','karp'];
function packBook(seed,extra){
  const core=new Set(seed.filter(id=>nid[id]));
  const focus=new Set(core);
  (extra||[]).forEach(id=>{if(nid[id])focus.add(id)});
  core.forEach(id=>nid[id].adj.forEach(a=>focus.add(a.o.id)));
  const leads=new Set();
  LEAD.forEach(id=>{if(!focus.has(id)&&nid[id].adj.some(a=>focus.has(a.o.id)))leads.add(id)});
  return {core,focus,leads,near:new Set([...focus,...leads])};
}
const BOOK=themed(()=>({
  ff:{...packBook(['ff'],['erebor']),color:LT(C('acc'),G('#F5C542')),title:'Founders Fund'},
  a16z:{core:new Set(nodes.filter(isA16Core).map(n=>n.id)),focus:A16N,leads:A16O,near:A16,color:LT(C('acc'),G('#A3E635')),title:'a16z'},
  e8vc:{...packBook(['e8vc']),color:LT(C('acc'),G('#38BDF8')),title:'8VC'},
  baillie:{...packBook(['baillie']),color:LT(C('acc'),G('#C4B5FD')),title:'Baillie Gifford'}
}));
const BOOKLENS=new Set(Object.keys(BOOK));
const CAPITAL=new Set(['ff','a16z','e8vc','baillie']);
const CAPITAL_NEAR=(()=>{const s=new Set(CAPITAL);Object.values(BOOK).forEach(B=>B.near.forEach(id=>s.add(id)));return s})();
function bookNow(){return BOOK[state.lens]||null}
function bookCls(l){
  if(state.lens==='a16z')return a16Cls(l);
  const B=bookNow();if(!B)return '';
  if(B.focus.has(l.source.id)&&B.focus.has(l.target.id))return ' bookl';
  if(B.near.has(l.source.id)&&B.near.has(l.target.id))return ' booko';
  return '';
}
const MID=['spacex','palantir','nvidia','anduril','ff'];
const GOVLV={palantir:'amt',anduril:'amt',ondas:'amt',leu:'amt',voyager:'amt',rcat:'amt',hii:'amt',xe:'amt',spacex:'part'};
plNodes.forEach(n=>{if(n.govLine&&!n.opp&&!/직접 연방 계약 아님/.test(n.govLine))GOVLV[n.id]=GOVAMT.test(n.govLine)?'amt':'part'});
GOVLV.amazon='part';GOVLV.msft_=null;plNodes.filter(n=>n.opp&&n.govLine).forEach(n=>{GOVLV[n.id]='part'});
const UNVNODE=new Set(['hadrian']);
const INI={thiel:'PT',musk:'EM',huang:'JH',karp:'AK',vance:'JV',sacks:'DS',kratsios:'MK',marc:'MA',horowitz:'BH',krishnan:'SK',trump:'DT',hegseth:'PH',lonsdale:'JL',luckey:'PL'};
/* 허브 중 실제 회사·펀드는 그 회사 로고를 쓰고, 회사가 아닌 묶음(정치·자문위·파트너 갈래 등)은 글자 대신 단순한 선 아이콘을 쓴다 */
const HUB_LOGO={paypalmafia:'paypal',a16zad:'a16z',sathub_tesla:'tesla',sathub_spacex:'spacex',sathub_nvidia:'nvidia'};
const HUB_ICON={politics:'capitol',pcast:'people',plhub:'people',plg_a:'briefcase',plg_b:'shield',plg_c:'building',plg_d:'coins',plg_e:'link',plg_f:'globe',plg_g:'versus',
 teslag_a:'battery',teslag_b:'plug',teslag_c:'car',spacexg_a:'antenna',spacexg_b:'rocket',nvidiag_a:'chip',nvidiag_b:'chip',nvidiag_c:'cloud',thielmacro:'chart'};
const ICON_D={capitol:'M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
 people:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16.5 10.5a2.5 2.5 0 1 0 0-5M17 14.2c2.3.3 3.8 2 3.8 4.8',
 briefcase:'M4 8h16v11H4ZM9 8V5.5h6V8M4 13h16',shield:'M12 3.5 19 6v5.5c0 4.2-2.9 7.2-7 9-4.1-1.8-7-4.8-7-9V6Z',
 building:'M5 20V5h10v15M15 10h4v10M8 8.5h4M8 12h4M8 15.5h4M3 20h18',
 coins:'M12 6c-4 0-7 1.200-7 2.500S8 11 12 11s7-1.200 7-2.500S16 6 12 6ZM5 8.500v4C5 13.800 8 15 12 15s7-1.200 7-2.500v-4M5 12.500v3.500c0 1.300 3 2.500 7 2.500s7-1.200 7-2.500v-3.500',
 link:'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1',
 globe:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17ZM3.500 12h17M12 3.500c2.500 2.500 3.500 5.300 3.500 8.500s-1 6-3.500 8.500C9.500 18 8.500 15.200 8.500 12s1-6 3.500-8.500Z',
 versus:'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4',battery:'M4 8h14v8H4ZM18 10.500h2v3h-2ZM7 11v2M10 11v2',
 plug:'M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 0 1-11 0ZM12 17v4',car:'M4 15.500v-4l2-4.500h12l2 4.500v4ZM4 15.500v2h3v-2M17 15.500v2h3v-2M6 12h12',
 antenna:'M12 12v8M8.500 20h7M7.500 8.500a6 6 0 0 0 0 7M16.500 8.500a6 6 0 0 1 0 7M4.500 6a10 10 0 0 0 0 12M19.500 6a10 10 0 0 1 0 12',
 rocket:'M12 3c3 2.500 4.500 6 4.500 9.500L12 17l-4.500-4.500C7.500 9 9 5.500 12 3ZM9.500 17l-2 3.500M14.500 17l2 3.500M12 9.500v.1',
 chip:'M7 7h10v10H7ZM10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3',cloud:'M7 18a4 4 0 0 1-.5-8A5.500 5.500 0 0 1 17 8.500 4.800 4.800 0 0 1 17 18Z',
 chart:'M4 19V5M4 19h16M7.500 15l3.500-4 3 2.500 4.500-6'};
const HUBAB={atomic:'AT',ff:'FF',thielmacro:'TM',paypalmafia:'PM',mithril:'MC',fellowship:'TF',politics:'정치',a16z:'a16z',a16zad:'AD',pcast:'PC',e8vc:'8VC'};
nodes.forEach(n=>{
  n.lead=LEAD.includes(n.id); n.mid=MID.includes(n.id);
  n.unvN=!!n.unv&&n.isHub||UNVNODE.has(n.id);
  n.gov_=GOVLV[n.id]||null;
  const lg=LOGOS[n.id]||(n.logoKey&&LOGOS[n.logoKey])||(HUB_LOGO[n.id]&&LOGOS[HUB_LOGO[n.id]]);
  n.logo=lg||null;
  n.deg=n.adj.length;
  n.tkShort=n.pl?plTick(n.tkraw):(n.tk||'').replace(/ ·.*/,'');if(n.tkShort==='비상장')n.tkShort='';
});
/* 배치: 허브 앵커(비율) + 자식 부채꼴 */
const HOME={
 ff:['crusoe','scale','polymarket','varda','hadrian','substrate','generalmatter','armada','nominal'],
 thiel:['erebor','mithril','fellowship','paypalmafia','atomic','lonsdale','e8vc'],
 atomic:['hims','dudum'],
 paypalmafia:['paypal'],
 thielmacro:['amazon','xe'],
 musk:['tesla','neuralink','boring','lges','samsung','oracle','nasa','tmobile','united','panasonic'],
 politics:['trump','vance','hegseth','sacks','kratsios','pcast'],
 baillie:['net'],
 a16z:['a16z','marc','horowitz','a16zad','naut','coinbase','krishnan'],
 spacex:['asts','rklb'],
 nvidia:['skh','coreweave','nebius','intel','nokia','figure','hyundai','naver','apld','anthropic','openai','tsmc','micron','foxconn','joby','cohr','snps','lite','genb'],
 anduril:['rotem','kal','luckey'],
 palantir:['rxt','satl','hd','saronic','armada','method','lgcns','kt','twg','archer','ondas','voyager','rcat','pdyn','leu','hii','bbai','veri','plhub']
};
HOME.a16z.push(...[DBX,SAI].filter(Boolean).map(n=>n.id));
HOME.plhub=plGroups.map(g=>g.id);
plGroups.forEach(g=>{HOME[g.id]=plNodes.filter(n=>n.ptype===g.ptype&&n!==DBX&&n!==SAI).sort((a,b)=>(b.conf==='확인')-(a.conf==='확인')).map(n=>n.id);g.cnt=String(HOME[g.id].length)});
HUBLINKS.hubs.forEach(h=>{HOME[h.id]=[...(HOME[h.id]||[]),'sathub_'+h.id]});
satHubs.forEach(h=>{HOME[h.id]=satGroups.filter(g=>g.hub===h.hub).map(g=>g.id)});
satGroups.forEach(g=>{HOME[g.id]=satNodes.filter(n=>n.ptype===g.ptype).map(n=>n.id);g.cnt=String(HOME[g.id].length)});
const homeOf={};Object.entries(HOME).forEach(([h,a])=>a.forEach(c=>homeOf[c]=h));
const REGS=['thiel','musk','huang','karp','a16z','bio'];
function regOf(n){
  if(n.lead)return n.id;
  if(['anduril','politics','vance','sacks','kratsios','luckey'].includes(n.id))return null;
  let cur=n.id,g=0;
  if(REGS.includes(n.cat)&&!n.plGroup)return n.cat;
  while(homeOf[cur]&&g++<6){cur=homeOf[cur];const h=nid[cur];if(h.lead)return h.id;if(REGS.includes(h.cat))return h.cat;}
  return null;
}
nodes.forEach(n=>{n.reg=regOf(n)});
/* ---------- 철학축 근거 · 관점 공통 (모든 값은 report.md · data.js · palantir_links.json · milestones.json 에서만; 없으면 미확인) ---------- */
const AX=[
 {k:'mono',n:'독점·플랫폼 복리',s:'독점',q:'10년 뒤 경쟁력이 지금보다 강해지는가?',d:'고객·데이터·네트워크·생태계·개발자·자본·운영 경험이 쌓여 후발주자가 따라오기 어려워지는가.'},
 {k:'dur',n:'10년 내구성',s:'내구성',q:'10년 뒤에도 이 시장의 독점일까?',d:'공시·IR 숫자만: 전환 비용·네트워크 효과·규모의 경제·10배 기술/브랜드·고객 유지(재구매율)·계약 길이와 잔고·작은 시장에서 넓혀 가기. 항목마다 확인 2 · 부분 1, 최대 10. 6 이상 확인 · 3 이상 부분.'},
 {k:'network',n:'네트워크 접근권',s:'네트워크',q:'틸 계보·동맹 8노드에 얼마나 가까운가?',d:'핵심 8노드(Musk·Huang·Karp·Thiel·FF·8VC·a16z·Baillie)까지 독립 경로 근접도의 평균을 순위 대상 내 백분위(0~100)로 본 값. 계보(Thiel·FF·8VC·Karp)와 동맹(Huang·a16z·Baillie)을 나눠 보여 준다. 질서 적합도 축을 교체해 이중계산을 없앴다. 총점에 따로 더하지 않는다.'},
 {k:'sos',n:'시스템 핵심도',s:'시스템',q:'이 회사가 빠지면 시스템 전체가 약해지는가?',d:'제품 하나를 넘는 핵심 노드. 플랫폼에서 생태계, 핵심 인프라로 갈 수 있는가.'},
 {k:'gov',n:'정부·산업 검증',s:'정부',q:'누가 실제로 돈을 내고 이 기술을 검증하고 있는가?',d:'계약→배치→반복 구매→운영 데이터→추가 계약. 철학 가중 5(2026-12-10부터. 전에는 가중 0이라면서 증명의 운영 검증 축이 사실상 정부·산업 검증을 반영해 말과 실제가 달랐음). 증명의 운영 검증 축과는 별개 축이다. 국가가 이 네트워크에 행정·국방·인프라를 맡기는 뉴스도 증명 신호일 뿐 철학 가점이 아니다. 이 화면의 확인 칸은 미국 정부 계약 기록이고, 대기업·산업 고객의 반복 구매는 별도로 적기 전에는 미확인.'},
 {k:'secret',n:'역발상·비밀',s:'역발상',q:'시장이 아직 가격에 충분히 반영하지 않은 미래가 있는가?',d:'숨은 가설(기회)·비판이 맞는지(리스크)·스크린(대상/제외/보류)로 나눠 본다. 철학 가점은 숨은 가설만. 스크린 제외·보류는 점수 계산에서 빼고 약하다고 보지 않는다(모름≠약함). “AI가 크니 매출도 증가”는 비밀이 아니다. 국방·행정·인프라의 의사결정 레이어가 이 네트워크로 이전되는 구조가 비밀의 후보이다.'},
 {k:'para',n:'패러다임·유통 변화',s:'패러다임',q:'기존 시장에서 경쟁하는가, 아니면 새로운 게임을 만드는가?',d:'생산·유통·소비·운영·의사결정의 구조를 바꾸는가. 빠른 성장만으로는 부족.'},
 {k:'lead',n:'창업자·리더',s:'리더',q:'이 사람이 10년 동안 자본·인재·기술을 한 방향으로 몰 수 있는가?',d:'비전→인재→자본→기술→제품→고객→실행. 유명함만으로는 부족. 과도한 주식 보상비·지속 희석·무리한 설비 투자·조달 의존·비현실적 로드맵은 감점.'},
 {k:'ai',n:'AI 가속',s:'AI',q:'AI가 이 회사를 더 크게 만드는가, 아니면 더 강하게 만드는가?',d:'AI→사용→데이터→제품 개선→고객→플랫폼 강화 루프. 매출만 커지는 것은 약하게 본다.'}
];
/* 희석·과도한 자본 소진 근거 · data.js risk / report.md §8·§9 문구만. 없으면 미확인 */
const DIL={archer:'Boeing 사업부 인수로 19.75% 희석 · 분기 현금 소진 약 2.15억 달러',ondas:'잠재 희석증권·워런트 부채 $1,043,740천(분기보고서 2026-06-30) · 유통주 570,552,341주(2026-08-11). 6/30 이후 ATM·424B5 신규 조달 없음(재판매 등록만, 2026-10-08). 인수 주식·어닝아웃은 M&A 대가(표시만, 감점 제외)',pdyn:'ATM 증자 · 2년간 주식 수 +86%',coreweave:'부채·조달비용, 지속적 희석',leu:'대규모 증자(리스크)',rcat:'상반기 유상증자 2.59억 달러 · 가중평균 주식 수 약 +50%(§8)',xe:'H1 2026 주식 보상비 $4,390만(매출 약 45%) · 영업현금 -$1.65억 · 설비 투자 $1.06억(10-Q 2026-08-13)',kratos:'2026-02 follow-on 1,643만주 × $84(약 $1.38B, 424B5) · 성장·옵션 희석 감점(ATM 아님)',nebius:'Q2 2026 주주서한(2026-08-12): 2026-06-30까지 ATM 1,270만 Class A주·약 $2.8B(가중평균 $223.6/주), 잔여 ATM 1,230만주 · H1 2026 설비 투자 $81.3억 · 2025-09·11 424B5는 ATM 이전 프로그램',intel:'FY25 설비 투자 매출 대비 27.7%·주식 수 +15.6%(2025-04→2026-07)·Q2 2026 비현금 평가손 $125.3억',coinbase:'주식 보상비 FY25 $8.39억(매출 11.7%)·상반기 2026 $4.86억(18.5%) · 기본 가중평균 주식 FY25 2.601억→Q2 2.634억(+1.3%, 분기 보고서)',net:'주식 보상비 FY25 $4.51억(매출 20.8%)·상반기 2026 $2.74억(20.5%) · 기본 가중평균 주식 FY25 3.484억→Q2 3.543억(+1.7%, 분기 보고서) · 설비 투자 FY25 $3.16억',hims:'2026-08-10 공시 기준: 전환사채 $13.65억(2025말 $9.73억) · 주식 보상비 상반기 $7,900만(FY25 $1.35억) · Class A 주식 +2.8%(상반기) · 순손실 $8,630만',naut:'ATM 최대 $125M(2026-09-18 신고) · 가정가 $1.12 전량 매도 시 주식 수 +87.7% · 실제 매도량은 분기 보고 전까지 미확인',veri:'ATM 희석(H1 순조달 ~$9.4M) · 가중평균 주식 수 YoY 약 +89% · 전환사채 $45.6M(2026-11 만기) · going concern(10-Q)',ionq:'FY2025 주식 보상비 $3.12억(10-K XBRL) · 주식 수 2.97억(2025-07-30)→3.81억(2026-07-29) +28.3%(SEC) — 인수·주식 보상·에쿼티 조달 혼재(M&A 대가 vs ATM 분리 미정량) · Q2 GAAP 순손실 -$18.7억(대부분 비현금·인수 관련, 10-Q) · 현금 $12.4억(2026-06-30)'};
/* 리더 감점·재무 희석 축: 인수 주식·어닝아웃·인수 RSU 제외. ATM·워런트·유상증자 등 순수 조달만. 화면 DIL 문자열은 그대로. */
const DIL_FIN={ondas:'잠재 희석증권·워런트 부채 $1,043,740천(분기보고서 2026-06-30)',archer:'분기 현금 소진 약 2.15억 달러',nebius:'2026-06-30까지 ATM 1,270만 Class A주·총조달 약 $2.8B(주주서한 Q2 2026) · 6/30 잔여 ATM 1,230만주'};
function dilLeadPenalty(id){
  if(typeof DIL_FIN!=='undefined'&&Object.prototype.hasOwnProperty.call(DIL_FIN,id))return DIL_FIN[id]||null;
  const t=DIL[id]||'';
  if(!t)return null;
  if(/인수.*희석|주식 대가|어닝아웃|earnout/i.test(t)&&!/ATM|워런트|warrant|유상증자|going concern|전환사채|수시/.test(t))return null;
  return t;
}
const CIR='①②③④⑤⑥⑦⑧⑨'; /* 9칸(2026-12-10부터 정부·산업 검증도 가중 5로 평균에 포함) */
/* 계보 트리 데이터 · PayPal(Gen0) → 사람 → 그들이 만들거나 투자한 사업(Gen1, 서로 병렬) → 후속 창업(Gen2)
   st: 확인 = 회사·기관 공식 페이지/공시/보도자료 등 1차 출처 · 부분확인 = 언론·위키 등 2차 출처만 · 미확인 = 출처 없음(넣지 않음).
   표시 전용 · 점수·네트워크 그래프에는 반영하지 않는다. 이름·관계는 아래 출처에 있는 것만 적는다. */
const WPK='https://en.wikipedia.org/wiki/';
const U_PM=['PayPal Mafia (Wikipedia)',WPK+'PayPal_Mafia'];
const LIN={
  gen0:{id:'paypal',name:'PayPal',short:'1998–2002',st:'부분확인',sub:'Confinity(Thiel·Levchin)와 X.com(Musk)이 합병해 PayPal이 됐고 2002년 eBay에 팔렸어요.',src:[U_PM,['Max Levchin (Affirm IR)','https://investors.affirm.com/management/max-levchin']]},
  people:[
    {id:'thiel',name:'Peter Thiel',short:'공동창업·CEO',st:'확인',node:'thiel',sub:'1998년 PayPal을 공동창업해 이끌었어요.',src:[['Valar 소개','https://www.valar.com/']]},
    {id:'musk',name:'Elon Musk',short:'X.com 창업',st:'부분확인',node:'musk',sub:'X.com을 세웠고, 이것이 Confinity와 합쳐져 PayPal이 됐어요.',src:[U_PM]},
    {id:'levchin',name:'Max Levchin',short:'공동창업·CTO',st:'확인',sub:'PayPal 공동창업자이자 eBay 인수(2002)까지 CTO였어요.',src:[['Affirm IR','https://investors.affirm.com/management/max-levchin']]},
    {id:'nosek',name:'Luke Nosek',short:'공동창업',st:'부분확인',sub:'PayPal 공동창업자, Founders Fund 공동창업자(2005).',src:[U_PM,['Founders Fund 팀 페이지(보관본)','https://web.archive.org/web/20150811202155/http:/www.foundersfund.com/team/ken-howery/']]},
    {id:'howery',name:'Ken Howery',short:'CFO',st:'부분확인',sub:'PayPal CFO(위키), Founders Fund 공동창업자(FF 팀 페이지).',src:[U_PM,['Founders Fund 팀 페이지(보관본)','https://web.archive.org/web/20150811202155/http:/www.foundersfund.com/team/ken-howery/']]},
    {id:'hoffman',name:'Reid Hoffman',short:'임원(EVP)',st:'확인',sub:'PayPal 임원(EVP)이었고 2003년 LinkedIn을 공동창업했어요.',src:[['Greylock 소개','https://greylock.com/team/reid-hoffman/']]},
    {id:'botha',name:'Roelof Botha',short:'CFO',st:'확인',sub:'PayPal CFO였고 Sequoia 파트너로 YouTube에 투자했어요.',src:[['YouTube 블로그(2005)','https://blog.youtube/news-and-events/youtube-receives-35m-in-funding-from/']]},
    {id:'sacks',name:'David Sacks',short:'COO',st:'확인',node:'sacks',sub:'PayPal COO였고 Yammer를 세웠으며 Craft Ventures를 공동창업했어요.',src:[['Microsoft 발표(2012)','https://news.microsoft.com/source/2012/06/26/microsoft-to-acquire-yammer/'],['Craft Ventures','https://www.craftventures.com/team/david-sacks']]},
    {id:'stoppelman',name:'Jeremy Stoppelman',short:'기술 VP',st:'확인',sub:'PayPal 엔지니어링 VP였고 2004년 Yelp를 공동창업했어요.',src:[['Yelp IR','https://www.yelp-ir.com/governance/board-of-directors/person-details/default.aspx?ItemId=c603a16c-a295-415b-af8a-ab4047b08167']]},
    {id:'simmons',name:'Russel Simmons',short:'엔지니어',st:'확인',sub:'PayPal 동료였고 Yelp를 Stoppelman과 함께 세웠어요.',src:[['Yelp IR','https://www.yelp-ir.com/governance/board-of-directors/person-details/default.aspx?ItemId=c603a16c-a295-415b-af8a-ab4047b08167']]},
    {id:'ytf',name:'Hurley · Chen · Karim',short:'초기 직원',st:'부분확인',sub:'Chad Hurley·Steve Chen·Jawed Karim · PayPal 초기 직원 셋이 YouTube를 만들었어요. 회사 발표엔 ‘PayPal 출신’까지, 세 이름은 언론 기록이에요.',src:[['YouTube 블로그(2005)','https://blog.youtube/news-and-events/youtube-receives-35m-in-funding-from/'],['Business Insider','https://www.businessinsider.com/history-of-youtube']]},
    {id:'shah',name:'Premal Shah',short:'제품 매니저',st:'확인',sub:'PayPal 초기 제품 매니저였고 Kiva 공동창업자·사장이었어요.',src:[['Kiva 블로그','https://www.kiva.org/blog/thank-you-a-letter-from-premal-shah-kiva-co-founder-president'],['Carnegie','https://carnegie.org/great-immigrants/premal-shah/']]},
    {id:'rabois',name:'Keith Rabois',short:'임원',st:'부분확인',sub:'PayPal 임원이었고 2019~2024 Founders Fund 제너럴 파트너였어요.',src:[U_PM,['TechCrunch(2019)','https://techcrunch.com/2019/02/20/keith-rabois-is-leaving-khosla-ventures-for-founders-fund/']]},
    {id:'mccormack',name:'Andrew McCormack',short:'2001 합류',st:'확인',sub:'2001년 PayPal에 합류했고 Clarium 설립을 도왔어요.',src:[['Valar 소개','https://www.valar.com/']]},
    {id:'lonsdale',name:'Joe Lonsdale',short:'인턴(참고)',st:'부분확인',node:'lonsdale',sub:'스탠퍼드 재학 중 PayPal 재무팀 인턴. 정식 ‘PayPal Mafia’ 멤버로 보지 않는 시각이 많아요.',src:[['8VC 소개','https://www.8vc.com/team/joe-lonsdale'],U_PM]},
    {id:'gettings',name:'Nathan Gettings',short:'리스크·R&D 이사',st:'부분확인',sub:'PayPal 리스크·R&D 이사였고 Palantir·Affirm·RoboteX 공동창업에 참여했다고 위키가 전해요.',src:[U_PM]},
    {id:'selby',name:'Jack Selby',short:'기업개발 VP',st:'부분확인',sub:'PayPal 기업·해외개발 VP였고 Thiel과 Clarium Capital을 공동창업했다고 위키가 전해요.',src:[U_PM]},
    {id:'mcclure',name:'Dave McClure',short:'마케팅 이사',st:'부분확인',sub:'PayPal 마케팅 이사였고 500 Global을 공동창업했어요.',src:[U_PM]},
    {id:'wong',name:'Yishan Wong',short:'엔지니어링 매니저',st:'부분확인',sub:'PayPal 엔지니어링 매니저를 거쳐 Facebook에서 일했고 Reddit CEO, Terraformation 창업자가 됐어요.',src:[U_PM]},
    {id:'yupan',name:'Yu Pan',short:'공동창업 · UI',st:'부분확인',sub:'PayPal 공동창업자 중 한 명으로 UI·UX 설계를 맡았고 이후 Kiwi Crate를 공동창업했어요.',src:[U_PM]},
    {id:'jackson',name:'Eric M. Jackson',short:'《PayPal Wars》 저자',st:'부분확인',sub:'PayPal 출신으로 《The PayPal Wars》를 썼고 CapLinked를 공동창업했어요.',src:[U_PM]}
  ],
  gen1:[
    {id:'spacex',by:['musk'],name:'SpaceX',short:'2002',st:'확인',node:'spacex',sub:'2002년 Elon Musk가 설립.',src:[['SpaceX 소개','https://www.spacex.com/about']]},
    {id:'tesla',by:['musk'],name:'Tesla',short:'2004 합류',st:'확인',node:'tesla',sub:'창업자는 Eberhard·Tarpenning. Musk는 2004년 투자자·이사회 의장으로 합류했어요(창업 아님).',src:[['Tesla IR','https://ir.tesla.com/corporate/elon-musk'],['History of Tesla (Wikipedia)',WPK+'History_of_Tesla,_Inc']]},
    {id:'palantir',by:['thiel','lonsdale','gettings'],name:'Palantir',short:'2004',st:'확인',node:'palantir',sub:'2004년 공동창업 · Thiel, Lonsdale 외.',src:[['Valar 소개','https://www.valar.com/'],['8VC 소개','https://www.8vc.com/team/joe-lonsdale']]},
    {id:'ff',by:['thiel','howery','nosek','rabois'],name:'Founders Fund',short:'2005',st:'확인',node:'ff',sub:'2005년 Thiel·Howery·Nosek가 세운 펀드. ',src:[['Valar 소개','https://www.valar.com/'],['Founders Fund 팀 페이지(보관본)','https://web.archive.org/web/20150811202155/http:/www.foundersfund.com/team/ken-howery/']]},
    {id:'clarium',by:['thiel','mccormack','selby'],name:'Clarium Capital',short:'2002 헤지펀드',st:'확인',sub:'PayPal 매각 후 Thiel이 세운 글로벌 매크로 펀드.',src:[['Valar 소개','https://www.valar.com/']]},
    {id:'valar',by:['thiel','mccormack'],name:'Valar Ventures',short:'2010',st:'확인',sub:'2010년 McCormack·Fitzgerald·Thiel이 세운 벤처 펀드.',src:[['Valar 소개','https://www.valar.com/']]},
    {id:'linkedin',by:['hoffman'],name:'LinkedIn',short:'2003',st:'확인',sub:'2003년 Reid Hoffman이 공동창업.',src:[['Greylock 소개','https://greylock.com/team/reid-hoffman/']]},
    {id:'yelp',by:['stoppelman','simmons','levchin'],name:'Yelp',short:'2004',st:'확인',sub:'Stoppelman·Simmons가 2004년 설립. Levchin은 2005~2015 이사회 의장.',src:[['Yelp IR','https://www.yelp-ir.com/governance/board-of-directors/person-details/default.aspx?ItemId=c603a16c-a295-415b-af8a-ab4047b08167'],['Affirm IR (Levchin)','https://investors.affirm.com/management/max-levchin']]},
    {id:'youtube',by:['ytf','botha'],name:'YouTube',short:'2005',st:'확인',sub:'2005년 PayPal 출신들이 설립, Sequoia(Botha)가 첫 투자. 2006년 Google이 인수.',src:[['YouTube 블로그(2005)','https://blog.youtube/news-and-events/youtube-receives-35m-in-funding-from/'],['Google 발표(2006)','https://googlepress.blogspot.com/2006/10/google-to-acquire-youtube-for-165_09.html']]},
    {id:'affirm',by:['levchin','gettings'],name:'Affirm · Slide',short:'Levchin',st:'확인',sub:'Levchin이 Slide(2010 Google 인수)를 거쳐 Affirm을 세웠어요.',src:[['Affirm IR','https://investors.affirm.com/management/max-levchin']]},
    {id:'yammer',by:['sacks'],name:'Yammer · Craft',short:'Sacks',st:'확인',sub:'Yammer(2008, 2012년 Microsoft가 인수) → Craft Ventures 공동창업.',src:[['Microsoft 발표','https://news.microsoft.com/source/2012/06/26/microsoft-to-acquire-yammer/'],['Craft Ventures','https://www.craftventures.com/team/david-sacks']]},
    {id:'kiva',by:['shah'],name:'Kiva',short:'소액대출',st:'확인',sub:'Premal Shah가 공동창업한 소액대출 비영리 단체.',src:[['Kiva 블로그','https://www.kiva.org/blog/thank-you-a-letter-from-premal-shah-kiva-co-founder-president']]},
    {id:'mithril',by:['thiel'],name:'Mithril Capital',short:'Royan · Thiel',st:'부분확인',node:'mithril',sub:'Ajay Royan과 Peter Thiel이 세운 벤처 펀드(위키백과).',src:[['Mithril Capital (Wikipedia)',WPK+'Mithril_Capital']]},
    {id:'facebook',by:['thiel','hoffman'],name:'Facebook (Meta)',short:'초기 투자',st:'부분확인',sub:'Thiel은 첫 외부 투자자, Hoffman도 초기 투자자였다고 위키가 전해요.',src:[U_PM]},
    {id:'neuralink',by:['musk'],name:'Neuralink',short:'Musk',st:'부분확인',node:'neuralink',sub:'Musk가 세운 회사로 위키가 꼽아요.',src:[U_PM]},
    {id:'boring',by:['musk'],name:'The Boring Co.',short:'Musk',st:'부분확인',node:'boring',sub:'Musk가 세운 회사로 위키가 꼽아요.',src:[U_PM]},
    {id:'openai',by:['musk'],name:'OpenAI',short:'공동창업',st:'부분확인',node:'openai',sub:'Musk가 OpenAI 공동창업자로 꼽혀요(위키).',src:[U_PM]},
    {id:'geni',by:['sacks'],name:'Geni.com',short:'Sacks',st:'부분확인',sub:'Sacks가 Yammer 전에 세운 회사로 위키가 꼽아요.',src:[U_PM]},
    {id:'glow',by:['levchin'],name:'Glow',short:'공동창업',st:'부분확인',sub:'Levchin이 공동창업한 회사로 위키가 꼽아요.',src:[U_PM]},
    {id:'g500',by:['mcclure'],name:'500 Global',short:'공동창업',st:'부분확인',sub:'Dave McClure가 공동창업한 초기 투자사.',src:[U_PM]},
    {id:'reddit',by:['wong'],name:'Reddit · Terraformation',short:'CEO·창업',st:'부분확인',sub:'Yishan Wong이 Reddit CEO를 지냈고 Terraformation을 세웠어요.',src:[U_PM]},
    {id:'kiwi',by:['yupan'],name:'Kiwi Crate',short:'공동창업',st:'부분확인',sub:'Yu Pan이 공동창업한 회사.',src:[U_PM]},
    {id:'caplinked',by:['jackson'],name:'CapLinked',short:'공동창업',st:'부분확인',sub:'Eric M. Jackson이 공동창업한 회사.',src:[U_PM]},
    {id:'robotex',by:['gettings'],name:'RoboteX',short:'공동창업',st:'부분확인',sub:'Nathan Gettings가 참여한 로봇 회사로 위키가 꼽아요.',src:[U_PM]}
  ],
  gen2:[
    {id:'v8vc',under:['palantir'],name:'8VC',short:'2015',st:'확인',node:'e8vc',sub:'Palantir 공동창업자 Lonsdale이 2015년 세운 펀드 (Thiel·Palantir 소유 아님).',src:[['8VC 소개','https://www.8vc.com/team/joe-lonsdale'],['8VC (Wikipedia)',WPK+'8VC']]},
    {id:'addepar',under:['palantir'],name:'Addepar',short:'2009',st:'확인',sub:'Lonsdale과 전 Palantir 엔지니어 Jason Mirra가 2009년 설립.',src:[['Addepar 소개','https://addepar.com/about'],['Addepar 블로그','https://addepar.com/blog/10-years-in-reflecting-on-a-decade']]},
    {id:'anduril',under:['palantir','ff'],name:'Anduril',short:'2017',st:'확인',node:'anduril',sub:'Palantir 출신 공동창업자 Schimpf·Stephens·Grimm. Stephens는 Founders Fund 파트너, FF가 시드 투자.',src:[['a16z 발표','https://a16z.com/announcement/anduril/'],['TechCrunch','https://techcrunch.com/2017/10/19/anduril-trae-stephens-battlefield-vr-ar/']]},
    {id:'erebor',under:['ff'],name:'Erebor',short:'2025',st:'부분확인',node:'erebor',sub:'Anduril 공동창업자 Palmer Luckey가 세운 은행. 8VC·Founders Fund가 투자(보도) · WIRED는 Founders Fund 투자액을 1백만 달러로 전했어요.',src:[['WIRED','https://www.wired.com/story/palmer-luckey-joe-lonsdale-bank-erebor/'],['Business Insider','https://www.businessinsider.com/palmer-luckey-erebor-bank-executives-list-2025-7']]},
    {id:'varda',under:['ff','spacex'],name:'Varda Space',short:'2021',st:'확인',node:'varda',sub:'Will Bruey·Delian Asparouhov가 2021년 설립. Founders Fund에서 인큐베이팅했고 SpaceX 출신이 팀에 있어요.',src:[['Varda 소개','https://www.varda.com/company'],['TechCrunch','https://techcrunch.com/2020/12/08/space-manufacturing-startup-varda-incubated-at-founders-fund-emerges-with-9-million-in-funding/']]},
    {id:'redwood',under:['tesla'],name:'Redwood Materials',short:'2017',st:'부분확인',sub:'JB Straubel(Tesla 공동창업자·전 CTO)이 세운 배터리 재활용 기업. 창업자 JB Straubel은 Redwood 소개에서, Tesla 공동창업자 지위는 위키에서 확인.',src:[['Redwood 소개','https://www.redwoodmaterials.com/about/'],['History of Tesla (Wikipedia)',WPK+'History_of_Tesla,_Inc']]},
    {id:'luckey',under:['ff'],name:'Palmer Luckey',short:'Anduril 공동창업',st:'부분확인',node:'luckey',sub:'Founders Fund가 초기 투자한 Oculus의 창업자. 2014년 FF 리트릿에서 Trae Stephens를 만나 2017년 Anduril을 공동창업했고, 이후 Erebor를 세웠어요.',src:[['Anduril (Wikipedia)',WPK+'Anduril_Industries'],['Palmer Luckey (Wikipedia)',WPK+'Palmer_Luckey']]},
    {id:'stephens',under:['palantir','ff'],name:'Trae Stephens',short:'FF 파트너',st:'부분확인',sub:'초기 Palantir 직원이었다가 Founders Fund 파트너가 됐고, Anduril 공동창업자·의장이에요.',src:[['Trae Stephens (Wikipedia)',WPK+'Trae_Stephens'],['Anduril (Wikipedia)',WPK+'Anduril_Industries']]},
    {id:'schimpf',under:['palantir'],name:'Brian Schimpf',short:'Anduril CEO',st:'부분확인',sub:'Palantir 디렉터로 있다가 Anduril의 다섯째 공동창업자(CEO)로 합류했어요.',src:[['Anduril (Wikipedia)',WPK+'Anduril_Industries']]},
    {id:'nolan',under:['ff','spacex'],name:'Scott Nolan',short:'FF 파트너',st:'부분확인',sub:'SpaceX 출신 Founders Fund 파트너. 2025년 General Matter를 공동창업했어요.',src:[['Founders Fund (Wikipedia)',WPK+'Founders_Fund']]},
    {id:'genmatter',under:['ff'],name:'General Matter',short:'2025',st:'부분확인',node:'generalmatter',sub:'핵연료 스타트업. Palantir·Anduril에 이은 Founders Fund 인큐베이팅 셋째 회사로 꼽혀요.',src:[['Founders Fund (Wikipedia)',WPK+'Founders_Fund']]},
    {id:'valinor',under:['ff','palantir'],name:'Valinor',short:'2024',st:'부분확인',sub:'Founders Fund·General Catalyst·Red Cell이 인큐베이팅한 방산 회사. 공동창업자에 전 Palantir SVP Julie Bush, Trae Stephens가 있어요.',src:[['Palantir (Wikipedia)',WPK+'Palantir']]},
    {id:'epirus',under:['palantir'],name:'Epirus',short:'Lonsdale',st:'부분확인',sub:'Lonsdale이 공동창업한 대드론 회사. 8VC도 투자.',src:[['Joe Lonsdale (Wikipedia)',WPK+'Joe_Lonsdale'],['8VC (Wikipedia)',WPK+'8VC']]},
    {id:'opengov',under:['palantir'],name:'OpenGov',short:'Lonsdale',st:'부분확인',sub:'Lonsdale이 공동창업한 지방정부용 소프트웨어 회사.',src:[['Joe Lonsdale (Wikipedia)',WPK+'Joe_Lonsdale']]},
    {id:'ironclad',under:['palantir'],name:'Ironclad',short:'Palantir 출신',st:'부분확인',sub:'WSJ가 ‘Palantir 출신이 세운 회사’로 꼽은 곳(위키 인용).',src:[['Palantir (Wikipedia)',WPK+'Palantir']]},
    {id:'ta',under:['ff'],name:'Napoleon Ta',short:'FF 디렉터',st:'부분확인',sub:'2025-04 기준 Founders Fund 펀드 디렉터(Thiel·Stephens와 함께).',src:[['Founders Fund (Wikipedia)',WPK+'Founders_Fund']]},
    {id:'gross',under:['ff'],name:'Lauren Gross',short:'FF COO · 파트너',st:'부분확인',sub:'Founders Fund 유일한 여성 파트너이자 COO(법무·재무 등 비투자 업무).',src:[['Founders Fund (Wikipedia)',WPK+'Founders_Fund']]},
    {id:'solana',under:['ff'],name:'Mike Solana',short:'FF 파트너',st:'부분확인',sub:'Founders Fund의 주요 파트너로 위키가 꼽아요.',src:[['Founders Fund (Wikipedia)',WPK+'Founders_Fund']]}
  ]
};
/* 선: [from,to,종류(s=확인 · p=부분확인),설명] · 사람/사업끼리가 아니라 PayPal→사람→사업→후속만 잇는다(Gen1끼리는 선 없음 = 병렬) */
LIN.edges=[
  ...LIN.people.map(p=>['paypal',p.id,p.st==='확인'?'s':'p','PayPal 구성원']),
  ...LIN.gen1.flatMap(c=>c.by.map(b=>[b,c.id,'s',b==='botha'?'Sequoia 투자':'창업·참여'])),
  ...LIN.gen2.flatMap(c=>c.under.map(u=>[u,c.id,'s',['ff','spacex'].includes(u)||c.id==='erebor'?'투자·출신':'출신 창업']))
];
/* 근거가 2차 출처뿐이거나 간접인 연결은 부분확인(점선)으로 낮춘다 */
(()=>{const dn=(f,t)=>{const e=LIN.edges.find(x=>x[0]===f&&x[1]===t);if(e)e[2]='p'};
  const NEWP=new Set(['gettings','selby','mcclure','wong','yupan','jackson','mithril','facebook','neuralink','boring','openai','geni','glow','g500','reddit','kiwi','caplinked','robotex','luckey','stephens','schimpf','nolan','genmatter','valinor','epirus','opengov','ironclad','ta','gross','solana']);
  LIN.edges.forEach(e=>{if(NEWP.has(e[0])||NEWP.has(e[1]))e[2]='p'});
  dn('spacex','varda');dn('tesla','redwood');dn('ff','erebor');dn('ff','varda');dn('ytf','youtube');dn('rabois','ff');})();
(()=>{const L={'ff>luckey':'FF가 Oculus 초기 투자','ff>stephens':'FF 파트너','palantir>stephens':'Palantir 출신','palantir>schimpf':'Palantir 출신','ff>nolan':'FF 파트너','spacex>nolan':'SpaceX 출신','ff>ta':'FF 디렉터','ff>gross':'FF COO·파트너','ff>solana':'FF 파트너','ff>genmatter':'FF 인큐베이팅','ff>valinor':'FF 인큐베이팅','palantir>valinor':'Palantir 출신 공동창업','thiel>mithril':'공동창업','thiel>facebook':'첫 외부 투자','hoffman>facebook':'초기 투자'};
  LIN.edges.forEach(e=>{const l=L[e[0]+'>'+e[1]];if(l)e[3]=l})})();
const NET_OK=75; /* 접근권 이 값 이상이면 네트워크 축 확인, 0 초과 미만이면 부분확인, 0이면 미확인(밖) */
const ORDN={karp:'Karp',thiel:'Thiel',huang:'Huang',musk:'Musk'},L2O={K:'karp',T:'thiel',H:'huang',M:'musk'};
const STC=themed(()=>({'확인':LT(C('acc'),K('#34D399')),'부분확인':LT(C('accs'),K('#FBBF24')),'미확인':LT(C('n3'),K('#8792A6')),'불리':LT(C('bad'),K('#FF5468'))}));
const STG_N={por:'양산·프로그램 오브 레코드',award:'확정 계약·발주',cost:'비용분담·실증·임대',proto:'시제·프로토타입',line:'참여만 · 금액 미공시',ind:'산업 고객 검증',chips:'CHIPS 등 공장 보조금(조달 아님)',risk:'제한·리스크',none:'미확인'};
const STG_S={por:'양산',award:'확정',cost:'실증',proto:'시제',line:'참여',ind:'산업',chips:'보조금',risk:'제한',none:'미확인'};
const GOV_CONTRACT=new Set(['por','award','cost','proto']); /* 계약 단계. 산업·보조금·참여만은 계약 표시를 하지 않는다 */
const STG_C=themed(()=>({por:LT(C('acc'),K('#34D399')),award:LT(C('acc'),K('#60A5FA')),cost:LT(C('accs'),K('#A78BFA')),proto:LT(C('n2'),K('#F59E0B')),line:LT(C('n3'),K('#94A3B8')),ind:LT(C('accs'),K('#2DD4BF')),chips:LT(C('n3'),K('#FCD34D')),risk:LT(C('bad'),K('#FF5468')),none:LT(C('n3'),K('#7B8798'))}));
const PLL={a:'데이터·통합',b:'엣지·자율',c:'고객·도입',d:'투자·JV',e:'데이터·통합',f:'고객·도입',g:'경쟁·대립'};
const LAYORD=['허브·조직','컴퓨트·인프라','모델','데이터·통합','엣지·자율','부품','에너지·연료','고객·도입','투자·JV','단일 사업','미분류','경쟁·대립'];
function parseAmt(s){ if(!s)return null; const m=s.match(/([\d][\d,.]*)\s*(억|만)\s*달러/); if(!m)return null; const v=parseFloat(m[1].replace(/,/g,'')); return m[2]==='억'?v:v/10000; }
const fmtAmt=v=>v==null?'미확인':v>=1?(v>=10?String(Math.round(v*100)/100):v.toFixed(v%1===0?0:2).replace(/0$/,''))+'억 달러':Math.round(v*10000).toLocaleString('en-US')+'만 달러';
function govInfo(d){
  if(d._gi)return d._gi;
  let g=GOVD[d.id];
  if(!g&&d.pl&&d.govLine&&!/직접 연방 계약 아님/.test(d.govLine)){
    const t=d.govLine;const st=/양산|Program of Record/.test(t)?'por':/Prototype|시제/.test(t)?'proto':(/미공시|미확인|팀/.test(t)&&!/[억만] 달러/.test(t))?'line':'award';
    g={amt:parseAmt(t),txt:t,stage:st,stageTxt:STG_N[st],share:'미확인',cap:/상한|최대/.test(t),src:d.evidence};
  }
  if(!g)g={amt:null,txt:(d.gov&&!/미수록/.test(d.gov)&&d.gov!==UNV)?d.gov:'미 정부 계약 라인 미확인',stage:'none',stageTxt:STG_N.none,share:'미확인'};
  /* 확인 = 계약 단계 + 출처 주소 + 확인표(GOVX)에 올라 있음. 아니면 미확인 */
  const x=typeof GOVX!=='undefined'?GOVX[d.id]:null;
  g=Object.assign({},g,{ok:!!(x&&g.src&&/^https?:/.test(g.src)&&GOV_CONTRACT.has(g.stage)),ag:x?x.ag:null,dt:x?x.dt:null});
  return d._gi=g;
}
function peopleOf(d){
  if(d.pl)return {direct:['karp'],indirect:[]};
  const direct=[],indirect=[];
  String(d.ppl||'').split('·').forEach(tok=>{const t=tok.trim();const m=t.match(/^\(?([KTHM])/);if(!m)return;const o=L2O[m[1]];if(/^\(/.test(t)||/간접 연결|약함/.test(t)){if(!indirect.includes(o))indirect.push(o)}else if(!direct.includes(o))direct.push(o)});
  return {direct,indirect};
}
function primaryOrd(d){ if(d.reg&&ORDN[d.reg])return d.reg; const p=peopleOf(d).direct;return p[0]||null; }
function layerOf(d){ if(d.lead)return '_lead'; if(d.isHub)return '허브·조직'; if(d.pl)return PLL[d.ptype]||'미분류'; if(d.sat)return d.layer||'고객·도입'; return (REPORT[d.id]&&REPORT[d.id].layer)||'미분류'; }
function sosRole(d){
  if(d.isHub)return 'hub';
  const s=d.c&&d.c.s!=null?d.c.s:null,t=String(d.sos||'');
  if(s===5||/^(SoS|시스템) 핵심/.test(t))return 'core';
  if(s===0||/해당 없음/.test(t))return 'none';
  if(/^강/.test(t))return 'strong';
  if(s===3||/구성요소|^중/.test(t))return 'comp';
  return 'unk';
}
const SOSN={core:'통합자·핵심',strong:'과점 인프라(강)',comp:'구성요소',none:'해당 없음',unk:'미확인·판단 보류',hub:'인물·조직'};
const SOSC=themed(()=>({core:LT(C('acc'),K('#FBBF24')),strong:LT(C('accs'),K('#F59E0B')),comp:LT(C('n2'),K('#60A5FA')),none:LT(C('n3'),K('#7B8798')),unk:LT(C('n3'),K('#EAB308')),hub:LT(C('n3'),K('#94A3B8'))}));
const SOSRANK={core:5,strong:4,comp:3,none:1,unk:0,hub:-1};
const EXR={oracle:'Palantir 온톨로지 영역 진입 + 수주잔고 약 절반 OpenAI',coreweave:'OpenAI 대형 계약 (강등)',bbai:'Palantir 국방 AI 경쟁사',veri:'Palantir와 일부 경쟁(CEO 발언) · 전환사채·going concern',asts:'Starlink 직접 경쟁',rklb:'SpaceX 발사 경쟁',apld:'핵심 임차인 CoreWeave(OpenAI 측) → 플래그',amazon:'Kuiper–Starlink 경쟁 → 보유 사실만 기록'};
/* 질서 간선 강도: 창업·지분(core) > 공급(load) > 파트너(work). 공급만으로 네트워크 핵심이 되지 않게. */
const ORD_NODE={karp:['karp','palantir'],huang:['huang','nvidia'],musk:['musk','spacex','tesla'],thiel:['thiel','ff','thielmacro']};
const LINK_RANK={none:0,thin:1,opp:1,work:2,load:3,core:4};
const LINK_NET={core:100,load:42,work:28,thin:12,opp:0,none:5};
const LINK_LAB={core:'창업·지분',load:'공급·위탁',work:'파트너·통합',thin:'부분·미확인',opp:'대립',none:'간선 없음'};
const NET_SOS={core:100,strong:82,comp:32,unk:18,none:10,hub:0};
function linkWorth(type,label){
  if(type==='c')return 'opp';
  if(type==='u'||type==='p')return 'thin';
  const l=label||'';
  if(/창업|CEO|이사회|인큐베이팅/.test(l))return 'core';
  if(/투자|지분|13F|13G|약정|보유/.test(l))return 'core';
  if(/리드/.test(l)&&/시리즈|라운드/.test(l))return 'core';
  if(/위탁생산|주 공급|메가팩토리|HBM/.test(l))return 'load';
  return 'work';
}
function bestNetworkLink(d){
  const P=peopleOf(d),adj=((nid[d.id]||d).adj)||[];
  let best='none';
  const bits=[];
  P.direct.forEach(pid=>{
    const hubs=new Set(ORD_NODE[pid]||[pid]);
    const hits=adj.filter(a=>hubs.has(a.o.id));
    if(!hits.length){bits.push(ORDN[pid]+': 표기만 있고 관계 설명 없음');return;}
    hits.forEach(a=>{
      const w=linkWorth(a.l.type,a.l.label);
      if(LINK_RANK[w]>LINK_RANK[best])best=w;
      bits.push(ORDN[pid]+' · '+(a.l.label||'관계 미기재')+(w==='opp'?' (대립)':w==='thin'?' (부분·미확인)':''));
    });
  });
  adj.filter(a=>a.o.id==='anduril').forEach(a=>{bits.push('Anduril · '+(a.l.label||'관계 미기재')+' (틸 직접 지분 간선 아님)');});
  return {best,bits,direct:P.direct.length,indirect:P.indirect};
}
/* ---------- 네트워크 접근권 N8 (docs/philosophy_review.md §4 · docs/decisions_2026-10-03.md)
   핵심 8노드(Musk·Huang·Karp·Thiel·FF·8VC·a16z·Baillie) 각각까지의 「독립 경로」 근접도의 평균을 순위 대상 내 백분위(0~100)로.
   간선 가중 = 종류(own 1.0 · inv .9 · sup .7 · tie .5) × 확신(확인 1.0 · 부분 .6 · 미확인 .3), 대립(c) 제외.
   근접도 = exp(−Σ −ln 가중) × 0.5^(홉−1). 다른 코어 노드를 경유하지 않는 경로만.
   별칭(결정 7): Huang≡NVIDIA, Karp≡Palantir 는 거리 0(홉 0). 별칭 차량도 다른 코어의 독립 경로에서는 경유 불가.
   네트워크는 총점에 더하지 않는다(결정 1) · 접근권은 병렬 열, 조정 점수 배수만 정렬 키. */
const CORE8=['thiel','musk','huang','karp','ff','e8vc','a16z','baillie'];
const CORE_LINEAGE=['thiel','ff','e8vc','karp'],CORE_COALITION=['huang','a16z','baillie'];
const CORE_GRADE={thiel:'C1',ff:'C1',karp:'C1',e8vc:'C1',musk:'C1',a16z:'C2',baillie:'C2',huang:'C2'};
const GRADE_LAB={C1:'계보',C2:'동맹'};
const GRADE_TIP={C1:'C1 계보 코어 · PayPal/Palantir 창업·소유 계보에 속하는 사용자 정의 코어 (표시 전용 · 점수 할인 없음)',C2:'C2 동맹 코어 · 계보 밖이지만 사용자 정의 코어인 자본·인프라 동맹 (표시 전용 · 점수 할인 없음)'};
const CORE_ALIAS={huang:'nvidia',karp:'palantir'};            /* 코어 → 별칭 차량(기업) */
const ALIAS_VEH={nvidia:'huang',palantir:'karp'};             /* 차량 → 코어 */
const N8_EW={own:1,inv:.9,sup:.7,tie:.5},N8_TW={l:1,p:.6,u:.3},N8_DECAY=.5;
const N8_GROUP=/^(plg_|sathub_|plhub|teslag_|spacexg_|nvidiag_)/;
/* 랭킹 제외 기관(결정 8) · 기업이 아닌 정부·공공 기관은 네트워크 뷰에는 두되 순위에서 뺀다 */
const INSTITUTION_IDS=new Set(['nasa']);
const isInstitution=d=>!!d&&INSTITUTION_IDS.has(d.id);
const rankPool=()=>CO.filter(o=>!isInstitution(o));
const _n8={};
function netAccessAll(useAlias){
  if(useAlias===undefined)useAlias=true;
  const ck=useAlias?'a':'n';
  if(_n8[ck])return _n8[ck];
  const real=n=>!n.pl&&!n.sat&&!N8_GROUP.test(n.id);
  const ids=new Set(nodes.filter(real).map(n=>n.id));
  const E=new Map();   /* "a|b" → {a,b,w,alias} */
  const put=(a,b,w,alias)=>{const k=a<b?a+'|'+b:b+'|'+a,o=E.get(k);if(!o||o.w<w||alias)E.set(k,{a,b,w,alias:!!alias})};
  links.forEach(l=>{
    const s=l.source&&l.source.id||l.source,t=l.target&&l.target.id||l.target;
    if(l.type==='c'||!ids.has(s)||!ids.has(t))return;
    put(s,t,(N8_EW[l.ek]!=null?N8_EW[l.ek]:.5)*(N8_TW[l.type]!=null?N8_TW[l.type]:.6),false);
  });
  if(useAlias)Object.entries(CORE_ALIAS).forEach(([c,v])=>{if(ids.has(c)&&ids.has(v))put(c,v,1,true)});
  const adj=new Map();ids.forEach(i=>adj.set(i,[]));
  E.forEach(e=>{adj.get(e.a).push({to:e.b,w:e.w,alias:e.alias});adj.get(e.b).push({to:e.a,w:e.w,alias:e.alias})});
  /* 보드플립 스카우트는 백분위 분모에서만 제외(근접도·간선은 그대로) */
  const NET_PCT_EXCLUDE=new Set(['twst','umac','bloom','sdgr','aehr','nvts','sym','aur','crcl','qnt']);
  const poolAll=rankPool().map(o=>o.id);
  const poolPct=poolAll.filter(id=>!NET_PCT_EXCLUDE.has(id));
  const veh=new Set(Object.values(CORE_ALIAS));
  const prox={};poolAll.forEach(i=>prox[i]={});
  CORE8.forEach(c=>{
    const blocked=new Set();
    CORE8.forEach(x=>{if(x!==c){blocked.add(x);if(useAlias&&CORE_ALIAS[x])blocked.add(CORE_ALIAS[x])}});
    /* 비용 기준 최단(−ln 가중) + 홉 기준 최단(별칭 간선 0홉). 막힌 노드는 도착점은 되지만 경유하지 않는다. */
    const dist=new Map([[c,0]]),hop=new Map([[c,0]]),via=new Map([[c,false]]),done=new Set();
    for(;;){
      let u=null,du=Infinity;
      dist.forEach((d,k)=>{if(!done.has(k)&&d<du){du=d;u=k}});
      if(u==null)break;done.add(u);
      if(blocked.has(u))continue;
      (adj.get(u)||[]).forEach(e=>{
        const nd=du+(e.alias?0:-Math.log(e.w));
        if(!dist.has(e.to)||nd<dist.get(e.to)-1e-12){dist.set(e.to,nd);via.set(e.to,via.get(u)||e.alias)}
      });
    }
    const hq=[c],hd=new Map([[c,0]]);
    /* 0-1 BFS */
    const dq=[c];
    while(dq.length){
      const u=dq.shift();if(blocked.has(u))continue;
      (adj.get(u)||[]).forEach(e=>{const nh=hd.get(u)+(e.alias?0:1);if(!hd.has(e.to)||nh<hd.get(e.to)){hd.set(e.to,nh);if(e.alias)dq.unshift(e.to);else dq.push(e.to)}});
    }
    poolAll.forEach(i=>{
      if(!dist.has(i)||!hd.has(i)){prox[i][c]={p:0,hops:null,alias:false};return}
      const h=hd.get(i),p=Math.min(1,Math.exp(-dist.get(i))*Math.pow(N8_DECAY,Math.max(h,1)-1));
      prox[i][c]={p,hops:h,alias:useAlias&&(!!via.get(i)||(CORE_ALIAS[c]===i))};
    });
  });
  const mean=(i,L)=>L.reduce((s,c)=>s+prox[i][c].p,0)/L.length;
  const pct=(vals)=>vals.map(y=>y<=0?0:100*(vals.filter(x=>x<y).length+.5*vals.filter(x=>x===y).length)/vals.length);
  const rawAll=poolAll.map(i=>mean(i,CORE8)),rlAll=poolAll.map(i=>mean(i,CORE_LINEAGE)),rcAll=poolAll.map(i=>mean(i,CORE_COALITION));
  const rawPct=poolPct.map(id=>rawAll[poolAll.indexOf(id)]);
  const rlPct=poolPct.map(id=>rlAll[poolAll.indexOf(id)]);
  const rcPct=poolPct.map(id=>rcAll[poolAll.indexOf(id)]);
  const pnPct=pct(rawPct),plPct=pct(rlPct),pcPct=pct(rcPct);
  const rankInPct=(v,arr)=>pct(arr.concat(v))[arr.length];
  const out={};
  poolAll.forEach((i,k)=>{
    const j=poolPct.indexOf(i);
    const n8=j>=0?pnPct[j]:rankInPct(rawAll[k],rawPct);
    const lineage=j>=0?plPct[j]:rankInPct(rlAll[k],rlPct);
    const coalition=j>=0?pcPct[j]:rankInPct(rcAll[k],rcPct);
    /* 별칭 경유 표시 = 별칭을 쓰지 않은 계산보다 근접도가 실제로 올라간 코어만 */
    const base=useAlias?netAccessAll(false)[i]:null;
    const aliasCores=useAlias?CORE8.filter(c=>prox[i][c].alias&&prox[i][c].p>base.prox[c].p+1e-9):[];
    out[i]={n8,lineage,coalition,raw:rawAll[k],prox:prox[i],aliasCores,outside:rawAll[k]<=0,
      direct:CORE8.filter(c=>prox[i][c].hops===1)};
  });
  return _n8[ck]=out;
}
function netAccessOf(d){
  if(!d||d.isHub||isInstitution(d))return null;
  const all=netAccessAll();return all[d.id]||null;
}
/* 4인(틸·머스크·황·카프) + 4운용사(FF·8VC·a16z·Baillie) 그래프에 닿는 곳.
   요청 종목은 그래프 밖이어도 랭킹·선점·포트 처리. N8 계산은 rankPool 그대로. */
const ASKED_IDS=new Set(['tesla','nvidia','palantir','intel','sndk','micron','nebius','ionq']);
function askedCo(o){return !!(o&&ASKED_IDS.has(o.id))}
function inCoreNet(o){
  if(!o||o.isHub||isInstitution(o))return false;
  const A=netAccessOf(o);
  return !!(A&&!A.outside);
}
function investWatch(o){return inCoreNet(o)||askedCo(o)}
/* 포트 북: 코어(top)만 4인·4운용사 네트워크·요청 종목 필요. 성장·옵션은 게이트 통과면 그래프 밖도 허용. */
function pfListedBookCo(o){return !!(o&&!o.isHub&&isUsMarketCo(o)&&!oppOf(o))}
function pfBookNeedsNetWatch(intent){return intent==='top'}
/* 대립 관계(투자 규칙: 머스크·팔란티어 반대편 제외).
   출처가 확인된 수동 표만 쓴다(지금은 OpenAI = 머스크 소송 상대).
   palantir_links 의 opposes 플래그·대립(c) 간선은 사실 기록용이며 구간·포트·선점 제외에 쓰지 않는다
   (Oracle·Amazon·Rocket Lab·Veritone은 사용자 결정으로 해제 · 2026-10-07).
   대립이면 랭킹은 위성(이유 표시), 포트폴리오·선점에서 뺀다. 점수는 그대로 보여 준다. */
const OPP_MANUAL={openai:{who:'머스크',why:'머스크가 낸 소송의 상대(2026-05 1심 기각 · 항소 예고)',src:'https://apnews.com/article/musk-openai-trial-verdict-0b9b0bfaffe96f2c930341f52dfe4f8c'}};
const _opp={};
function oppOf(o){
  if(!o||o.isHub)return null;
  if(o.id in _opp)return _opp[o.id];
  const m=OPP_MANUAL[o.id];
  return _opp[o.id]=m?{who:m.who,why:m.why,src:m.src?[m.src]:[]}:null;
}

/* 슬롯별 1차 출처. report_rows.slot.{mono,sos,para} 우선, 없으면 PARA.src · REPORT.src[i].
   확인 라벨은 1차 URL(SEC·정부·회사 IR/보도)이 있을 때만 (SLOT_PRIMARY 대상). 2차·없음이면 부분확인으로 내린다. */
const SLOT_PRIMARY=new Set(['spacex','palantir','nvidia','anduril','tesla','hii','leu','voyager','skh','asml','nebius','ionq','samsung','xe','gev','armada','varda','nominal','method','archer','figure','hadrian','generalmatter','neuralink','saronic','ondas','rcat','pdyn','bbai','substrate','anello','openlight','googl','msft','cdns','crwd','klac','panw','ddog','arm','tsmc','kratos','pony','fly','caris','unity','hawkeye360','heartflow','alamar','umac']);
function srcKind(u){
  if(!u)return 'none'; u=String(u);
  if(!/^https?:/.test(u))return 'nonurl';
  if(/sec\.gov|usaspending|\.mil\b|defense\.gov|sam\.gov|\.gov\/|\.gov$|energy\.gov|nasa\.gov|federalregister|govinfo|congress\.gov|dart\.fss|opendart|kind\.krx/.test(u))return 'primary_gov';
  if(/wikipedia|techcrunch|reuters|bloomberg|cnbc|wsj|ft\.com|forbes|businessinsider|wired|theinformation|axios|semafor|breakingdefense|defensenews|defensescoop|spacenews|theverge|nytimes|washingtonpost|joongang|koreajoongang|chosun|hankyung|mk\.co|yna\.co|news1|newsis|bbc\.|cnn\.|yahoo\.|marketwatch|seekingalpha|barrons|investopedia|medium\.com|substack|twitter\.|https?:\/\/x\.com|youtube|reddit/.test(u))return 'secondary';
  if(/investor|newsroom|\/news\/|news\.|\/press|prnewswire|businesswire|globenewswire|\/ir\/|\/ir\b|ir\.|redcatholdings|bigbear\.ai|palladyneai|\/investors|samsungsemiconductor\.com|skhynix\.com|anduril\.com|voyagertechnologies\.com|nebius\.com|centrusenergy\.com|asml\.com|samsung\.com\/global|hadrian\.co|substrate\.com|anellophotonics\.com|openlightphotonics\.com|generalcatalyst\.com|towersemi\.com|armada\.ai|x-energy\.com|varda\.com|nominal\.io|figure\.ai|saronic\.com|gevernova\.com|generalmatter\.com|archer\.com/.test(u))return 'company';
  return 'other';
}
function isPrimarySrc(u){const k=srcKind(u);return k==='primary_gov'||k==='company'||k==='company_pr_wire'}
function gateConfirm(st,src,id){
  if(st!=='확인')return st;
  if(!SLOT_PRIMARY.has(id))return st; /* 나머지 종목은 2단계에서 이어서 */
  if(!src||!/^https?:/.test(String(src))||!isPrimarySrc(src))return '부분확인';
  return '확인';
}
/* 리더 축(2026-10-11 사용자 규칙): 업계 전체 표준을 만들었거나 새 시장을 연 창업자(Musk·Huang·Karp·Palmer Luckey)가 이끄는 회사만 점수.
   나머지(한 시장 표준을 만든 창업자, 일반 창업자 CEO, 비창업자 CEO)는 0점 — 플랫폼 힘은 독점·시스템 축에 이미 들어가 이중 계산하지 않는다.
   LEAD_FLIP_CO = 확인 가능, LEAD_FLIP_ALSO = 같은 창업자가 세운 회사 · 근거 상태(부분확인 등) 그대로 반영. */
const LEAD_FLIP_CO=new Set(['spacex','palantir','nvidia','tesla','anduril']);
const LEAD_FLIP_ALSO=new Set(['neuralink','boring','erebor']);
const leadFlipOk=id=>LEAD_FLIP_CO.has(id)||LEAD_FLIP_ALSO.has(id);
/* CUDA·온톨로지·FSD-Dojo급 판뒤집기 서사는 조립·M&A 내러티브보다 패러다임 축에서 우대 */
const PARA_BOARD_FLIP=new Set(['spacex','palantir','nvidia','tesla','anduril']);
const PARA_ASSEMBLY_RE=/Systems-of-Systems|조립한다고|조립\(|인수 집중|을 붙이|를 붙임|M&A|acquisition spree/i;
function leadAxisFromFounder(id,F,dl){
  if(!F){
    if(dl)return {st:'미확인',why:'리더 근거 미수집 · ⚠ 감점 후보: '+dl};
    return {st:'미확인',why:'창업자·리더 근거 미수집 · 희석·설비 투자 여부도 미확인'};
  }
  let st,why;
  if(!leadFlipOk(id)){
    return {st:'미확인',zero:true,why:F.why+' · 리더 점수 0: 업계 전체 표준·새 시장을 연 창업자(머스크·젠슨·카프·러키급)만 점수 · 플랫폼 힘은 다른 축에서 반영'};
  }
  const leadRuleDowngrade=F.st==='확인'&&!LEAD_FLIP_CO.has(id)&&id!=='anduril';
  if(id==='anduril'){
    st='확인';
    why='Palmer Luckey 공동창업(Oculus 판뒤집기 후 Anduril) · '+F.why;
  }else{
    st=gateConfirm(F.st,F.src,id);why=F.why;
    if(F.st==='확인'&&st!=='확인')why+=' · 1차 출처 없어 부분확인';
    if(leadRuleDowngrade){
      st='부분확인';
      why=F.why+' · CEO·창업자만으로는 리더 확인 불가 · 판뒤집기 실증 창업자급만 확인';
    }
  }
  if(dl&&st!=='불리'){
    if(st==='확인'){st='부분확인';why+=' ⚠ 감점: '+dl}
    else if(st==='부분확인'&&!leadRuleDowngrade){st='불리';why+=' ⚠ 감점: '+dl}
  }
  return {st,why};
}
function paraAxisSt(id,Pa,cnt,pst0,pSrc){
  const blob=(Pa.a||'')+(Pa.b||'')+(Pa.c||'')+(typeof COMPOUND!=='undefined'&&COMPOUND[id]?COMPOUND[id]:'');
  let pst=pst0;
  if(pst0==='확인'&&!PARA_BOARD_FLIP.has(id)&&PARA_ASSEMBLY_RE.test(blob))pst='부분확인';
  return gateConfirm(pst,pSrc,id);
}
function slotSrc(R,Pa,key){
  const slot=(R&&R.slot)||{};
  if(slot[key])return slot[key];
  if(key==='para'&&Pa&&Pa.src)return Pa.src;
  const arr=(R&&R.src)||[];
  if(key==='mono')return arr[0]||null;
  if(key==='sos')return arr[1]||arr[0]||null;
  if(key==='para')return arr[2]||arr[0]||null;
  return arr[0]||null;
}

function investPool(){return rankPool().filter(investWatch)}
/* 내구성·마지막 주자 축 (2026-10-16 통일 규칙). 공시·회사 IR 숫자만. 항목: sw 전환 비용 · ne 네트워크 효과 · sc 규모의 경제 · tx 10배 기술/브랜드 · nr 고객 유지(NRR 등) · bk 계약 길이·잔고 · sm 작은 시장에서 넓혀 가기.
   확인 2 · 부분확인 1 · 최대 10. 6 이상 → 확인, 3 이상 → 부분확인, 그 밑 → 미확인. 표에 없으면 미확인(0점). */
const DUR_LAB={sw:'전환 비용',ne:'네트워크 효과',sc:'규모의 경제',tx:'10배 기술',nr:'고객 유지',rt:'고객 유지',bk:'계약·잔고',sm:'작은 시장 확장'};
const DURABILITY={
  palantir:{items:[
    ['nr','확인','순 매출 유지율(NRR) 157%(Q2 2026)','https://investors.palantir.com/files/Palantir%20-%20Q2%202026%20Business%20Update.pdf'],
    ['bk','확인','RPO $4.9B(2026-06-30, 전년 $2.4B) · 미국 상업 잔여 계약 $6.238B','https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm'],
    ['sm','확인','정부 정보기관에서 시작 → 미국 상업 계약 $2.132B(+153%)로 확장','https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm'],
    ['sw','부분확인','플랫폼 도입이 복잡하고 길다(회사 공시 위험 문구)','https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm'],
    ['tx','부분확인','온톨로지 기반 AIP·Foundry(10-K 제품 설명, 10배 수치는 미확인)','https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm']]},
  nvidia:{items:[
    ['tx','확인','CUDA·NVLink 풀스택(10-K 제품 설명)','https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm'],
    ['sc','확인','공급·생산능력 약정 $279B(2026-07-26, 직전 분기 $119B)','https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm'],
    ['sw','부분확인','CUDA 생태계 위 개발(교체 비용 수치 미확인)','https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm'],
    ['ne','부분확인','개발자·파트너 생태계(수치 미확인)','https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm'],
    ['sm','부분확인','게임 GPU에서 데이터센터로 확장(10-K 부문)','https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm']]},
  ondas:{items:[
    ['bk','확인','수주 잔고 약 $613M(2026-06-30, 2025년 말 $68M) · FY2025 매출 $50.7M','https://www.sec.gov/Archives/edgar/data/1646188/000119312526347973/onds-ex99_1.htm'],
    ['sm','부분확인','카운터드론에서 시작 → 인수로 확장(자체 확장 수치 미확인)','https://www.sec.gov/Archives/edgar/data/1646188/000119312526347973/onds-ex99_1.htm']]},
  net:{items:[
    ['rt','확인','달러 기준 순유지율 120%(2026 Q2, 전년 114%)','https://cloudflare.net/files/doc_financials/2026/q2/Q2-26-Supplemental-Financial-Information.pdf'],
    ['bk','확인','RPO $2,732.0M(2026-06-30, +38% YoY, 12개월 내 64%)','https://www.sec.gov/Archives/edgar/data/1477333/000147733326000054/cloud-20260630.htm']]},
  tem:{items:[
    ['rt','확인','Insights 순매출유지율 126%(2025-12-31)','https://investors.tempus.com/static-files/1691f309-1916-4869-820d-60bae4c6844a'],
    ['bk','확인','다년 계약 RPO $395.3M(2026-06-30) · 잔여 TCV $1.1B+(2025말)','https://www.sec.gov/Archives/edgar/data/1717115/000119312526326090/tem-20260630.htm']]},
  tesla:{items:[
    ['ne','확인','슈퍼차저 커넥터 82,357개(2026 Q2, +17% YoY)','https://www.sec.gov/Archives/edgar/data/1318605/000162828026049213/exhibit991.htm'],
    ['sc','확인','에너지 저장 배치 13.5GWh(2026 Q2, +41% YoY), 메가팩 연 60GWh 설비','https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q2-2026-Update.pdf'],
    ['rt','부분확인','활성 FSD 구독 148만(+56% YoY, 유지율 수치는 미공시)','https://www.sec.gov/Archives/edgar/data/1318605/000162828026049213/exhibit991.htm']]},
  caris:{items:[
    ['sc','확인','누적 프로파일 113만건+, 매칭 84.5만건(2026-06-30)','https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm'],
    ['bk','부분확인','1년 초과 계약 RPO $17.2M(대부분 12개월 내)','https://www.sec.gov/Archives/edgar/data/2019410/000201941026000055/cai-20260630.htm']]},
  abcl:{items:[
    ['bk','부분확인','Jazz 계약 잔여 의무 $56.0M(12개월 내 $16.8M)','https://www.sec.gov/Archives/edgar/data/1703057/000170305726000046/abcl-20260630.htm'],
    ['sm','부분확인','임상 중 하류 지분 분자 12개 · 파트너 프로그램 35개(2025말 44개에서 감소=불리)','https://www.sec.gov/Archives/edgar/data/1703057/000170305726000044/q22026earningspressrelease.htm']]}
};
function durabilityOf(d){
  const R=DURABILITY[d&&d.id];if(!R)return null;
  const pts=R.items.reduce((s,i)=>s+(i[1]==='확인'?2:i[1]==='부분확인'?1:0),0);
  const v=Math.min(10,pts);
  const st=v>=6?'확인':v>=3?'부분확인':'미확인';
  return {v,st,items:R.items,src:R.items[0]&&R.items[0][3],why:`내구성 ${v}/10 · `+R.items.map(i=>`${DUR_LAB[i[0]]} ${i[1]}: ${i[2]}`).join(' · ')};
}
function evOf(d){
  if(d.isHub)return null; if(d._ev)return d._ev;
  const t3=TOP3BY[d.id],f3=t3?Object.fromEntries(t3.f):{},R=REPORT[d.id]||{},gi=govInfo(d);
  const E={},VST={'확인':5,'부분확인':2.5,'불리':.6},mk=(st,why,raw,src)=>({st,why,raw:raw==null?null:raw,v:VST[st]==null?null:VST[st],src:src||null});
  const mSrc=slotSrc(R,null,'mono');
  const m=d.c&&d.c.m!=null?d.c.m:(f3['독점']!=null?f3['독점']:null);
  if(m!=null)E.mono=mk(gateConfirm(m>=4?'확인':m>=2?'부분확인':'불리',mSrc,d.id),'리포트 독점 점수 '+m+'/5'+(R.why?' · '+R.why:'')+(COMPOUND[d.id]?' · '+COMPOUND[d.id]:'')+' (복리 근거는 별도 확인 필요)',m,mSrc);
  else if(COMPOUND[d.id])E.mono=mk(gateConfirm('부분확인',mSrc,d.id),COMPOUND[d.id]+' · 독점 점수는 별도',null,mSrc);
  else E.mono=mk('미확인',d.st==='sub'?'독점 점수 리포트 미공개':d.pl?'Palantir 연결만 확인 · 독점·복리 미조사':d.sat?'연결 조사만 확인 · 독점·복리 미조사':'리포트에 독점 점수 없음',null,mSrc);
  const nsc=d.c&&d.c.n!=null?d.c.n:(f3['네트워크']!=null?f3['네트워크']:null);
  const L=bestNetworkLink(d);
  const NA=netAccessOf(d);
  if(NA&&!NA.outside){
    const al=NA.aliasCores.length?' · 별칭 경유 '+NA.aliasCores.map(c=>c==='huang'?'Huang≡NVIDIA':'Karp≡Palantir').join('·'):'';
    const nb=(L.bits.length?' · '+L.bits.slice(0,2).join(' · '):'');
    E.network=mk(NA.n8>=NET_OK?'확인':'부분확인','접근권 '+Math.round(NA.n8)+' (계보 '+Math.round(NA.lineage)+' · 동맹 '+Math.round(NA.coalition)+')'+al+nb,NA.n8,(d.pl||d.sat)?d.evidence:slotSrc(R,null,'sos'));
    E.network.val=NA.n8/100;
  }else{
    E.network=mk('미확인',NA?'그래프에서 핵심 8노드와 닿는 독립 경로 없음 · 네트워크 밖 또는 아직 미조사(정보 부족≠불리)':'기관 · 순위 대상 아님',null);
  }
  const role=sosRole(d),sv=d.c&&d.c.s!=null?d.c.s:null,sSrc=slotSrc(R,null,'sos');
  const sst0=role==='core'||role==='strong'?'확인':role==='comp'?'부분확인':role==='none'?'불리':'미확인';
  const sst=gateConfirm(sst0,sSrc,d.id);
  E.sos=mk(sst,(d.sos&&!/미조사/.test(d.sos)?d.sos:'시스템 역할 미조사')+(sv!=null?' · 시스템 핵심도 점수 '+sv+'/5':'')+(R.why?' · '+R.why:'')+(sst0==='확인'&&sst!=='확인'?' · 1차 출처 없어 부분확인':''),sv,sSrc);
  const gst={por:'확인',award:'확인',cost:'부분확인',proto:'부분확인',line:'부분확인',ind:'부분확인',chips:'부분확인',risk:'불리',none:'미확인'}[gi.stage];
  const amtBit=gi.amt!=null?fmtAmt(gi.amt)+(gi.ref?'(참고)':'')+(gi.cap?' 상한/최대':'')+(gi.stage==='chips'?' 보조금':''):'금액 미확인';
  E.gov=mk(gst,(gi.stageTxt||STG_N[gi.stage])+' · '+amtBit+' · 매출 비중 '+(gi.share&&!/^미확인$/.test(gi.share)?gi.share:'미확인'),f3['정부']!=null?f3['정부']:null,gi.src);
  const S=SECRET[d.id];
  const sm=secretMeta(d.id);
  /* 철학 칸 st = claim(기회). critique·screen은 meta. 스크린 밖은 표시만(점수 분모 제외). */
  const secSt=sm.screen==='out'||sm.screen==='hold'?'미확인':(sm.claim||(S&&S.st)||'미확인');
  const secWhy=S?S.why:'리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음';
  E.secret=mk(secSt,secWhy,f3['약세 일시성']!=null?f3['약세 일시성']:null,S&&S.src);
  E.secret.meta=sm;
  const Pa=PARA[d.id]||{},cnt=[Pa.a,Pa.b,Pa.c].filter(Boolean).length,pSrc=slotSrc(R,Pa,'para');
  const pst0=cnt===3?'확인':cnt?'부분확인':'미확인';
  const pSt=paraAxisSt(d.id,Pa,cnt,pst0,pSrc);
  let pWhy=cnt?('기술 변화: '+(Pa.a||'미확인')+' · 산업 경제·유통 변화: '+(Pa.b||'미확인')+' · 단계: '+(Pa.c||'미확인')):'기술 변화·산업 경제 변화·단계 모두 미확인';
  if(pst0==='확인'&&pSt!=='확인')pWhy+=' · 조립·M&A 내러티브는 판뒤집기급 패러다임 확인 불가';
  E.para=mk(pSt,pWhy,null,pSrc);
  E.para.late=Pa.k==='late';
  const F=FOUNDER[d.id],dlPen=dilLeadPenalty(d.id);
  const ld=leadAxisFromFounder(d.id,F,dlPen);
  E.lead=mk(ld.st,ld.why,null,F&&F.src);
  if(ld.zero)E.lead.zero=true;
  E.lead.pen=dlPen||null;
  const A=AIACC[d.id];E.ai=A?mk(A.st,A.why,null,A.src):mk('미확인','AI 가속 구체 증거 미수집',null);
  const Du=durabilityOf(d);
  E.dur=Du?mk(Du.st,Du.why,Du.v,Du.src):mk('미확인','내구성 근거 미수집(공시 숫자 없음 = 0점)',null);
  if(Du)E.dur.items=Du.items;
  return d._ev=E;
}
const evCount=d=>{const E=evOf(d);if(!E)return null;const c={'확인':0,'부분확인':0,'미확인':0,'불리':0};AX.forEach(a=>{if(WT[a.k])c[E[a.k].st]++});return c};   /* 9칸 전부 센다(2026-12-10부터 정부·산업 검증도 가중 5) */
/* 숨은 가설 vs 반론 vs screen · SECRET.claim/critique/screen 우선, 없으면 st/why에서 유도(발명 없음).
   claim: 시장이 덜 반영한 미래(기회) · critique: 비판이 단기적으로 맞는지(리스크 라벨, 철학 가점 아님)
   screen: in=할인/비밀 스크린 안 · out=벤치마크·SoS 코어 등 스크린 밖 · hold=분석 보류 */
function secretMeta(id){
  const S=typeof SECRET!=='undefined'?SECRET[id]:null;
  if(!S)return {kind:'none',claim:'미확인',critique:'미확인',screen:'hold',tag:'미분석',hint:'§7·§8 비밀 분석 없음',recognition:'unknown',evidenceKinds:[],hasEvidence:false};
  const w=String(S.why||'');
  let screen=S.screen||null;
  if(!screen){
    if(/할인 스크린 밖|스크린 제외|스크린 밖/.test(w))screen='out';
    else if(/분석 보류|분석 없음/.test(w))screen='hold';
    else screen='in';
  }
  let claim=S.claim||null,critique=S.critique||null;
  if(!claim||!critique){
    if(S.st==='확인'){claim=claim||'확인';critique=critique||'부분확인'}
    else if(S.st==='부분확인'){claim=claim||'부분확인';critique=critique||(/희석|비판도 사실|혼재|조건부|욕먹을|판단 보류/.test(w)?'부분확인':'미확인')}
    else if(S.st==='불리'){claim=claim||'불리';critique=critique||'확인'}
    else {claim=claim||'미확인';critique=critique||'미확인'}
  }
  /* recognition: known | partially_recognized | under_recognized | unknown · claim 점수와 별개 메타 */
  let recognition='unknown';
  if(screen==='out')recognition='known';
  else if(claim==='확인'&&screen==='in')recognition='under_recognized';
  else if(claim==='부분확인')recognition='partially_recognized';
  else if(claim==='불리'||critique==='확인')recognition='known';
  if(typeof FIN_MA!=='undefined'&&FIN_MA[id]&&critique==='부분확인'&&/희석 비판|지분 희석/.test(w)&&!/ATM|워런트|warrant|going concern|전환사채|수시|death-spiral/i.test(w))critique='미확인';
  /* evidenceKinds: why·src에 적힌 구체 사실만(주관적 “비밀스러움” 가점 금지) */
  const evidenceKinds=[];
  if(/계약|발주|수주|PoR|Program of Record|양산/.test(w))evidenceKinds.push('contract');
  if(/기술|병목|플랫폼|온톨로지|Lattice|HBM|독점적|복제/.test(w))evidenceKinds.push('technology');
  if(/공급|위탁|채널|의존/.test(w))evidenceKinds.push('supply_chain');
  if(/데이터|운영 데이터/.test(w))evidenceKinds.push('data');
  if(/고객|NVIDIA|Tesla|Palantir|산업/.test(w))evidenceKinds.push('customer');
  if(S.src)evidenceKinds.push('sourced');
  const hasEvidence=!!(S.src||evidenceKinds.length);
  const pack=(kind,tag)=>({kind,claim,critique,screen,tag,hint:w,recognition,evidenceKinds,hasEvidence,src:S.src||null});
  if(screen==='out')return pack('outside','스크린 밖');
  if(screen==='hold'&&S.st==='미확인')return pack('outside','분석 보류');
  if(claim==='확인')return pack('claim','숨은 기회');
  if(claim==='부분확인')return pack('mixed','조건부 비밀');
  if(claim==='불리'||critique==='확인')return pack('critique','비판이 맞음');
  return pack('none','미분석');
}
const secretChip=sm=>{
  if(!sm)return '';
  const col={claim:LT(C('acc'),K('#34D399')),mixed:LT(C('n2'),K('#FBBF24')),critique:LT(C('warn'),K('#FF5468')),outside:LT(C('n3'),K('#8792A6')),none:LT(C('n3'),K('#8792A6'))}[sm.kind]||LT(C('n3'),K('#8792A6'));
  return `<span class="tag" style="border-color:${col}66;color:${col}" title="${esc('숨은 가설 '+sm.claim+' · 비판 '+sm.critique+' · 스크린 '+({in:'대상',out:'제외',hold:'보류'}[sm.screen]||sm.screen)+' · '+sm.hint)}">${esc(sm.tag)}</span>`;
};
/* 피터 틸 철학 가중치: 독점·비밀·리더·시스템 중심.
   2026-12-10 변경: 정부·산업(gov) 가중 0→5, 패러다임(para) 10→5. gov가 가중 0이라면서
   증명의 운영 검증 축을 통해 최종 점수를 좌우하던 말·실제 불일치를 끝낸다. para는 칸 개수 세기라
   측정 근거가 가장 약해 5를 gov로 옮겼다. 가중 합 100 유지. 유형(핵심 기반·성장 중·숨은 후보)은
   필터일 뿐, 이 숫자를 바꾸지 않는다. */
/* 2026-10-16 통일 규칙: 내구성(마지막 주자) 15 추가 · 독점 25→20 · 비밀 20→15 · 네트워크 10→5. 합 100. 봇 스킬과 같은 숫자. */
const W0={mono:20,dur:15,secret:15,sos:15,lead:15,para:5,network:5,ai:5,gov:5};
const WPRESETS={thiel:{lab:'틸 철학',hint:'피터 틸 철학 · 독점·비밀·리더·시스템',w:{...W0}}};
let wMode='thiel';
const WT={...W0};
const SCV={'확인':1,'부분확인':.5,'불리':0};
/* 철학축 근거 점수(0~100). 2026-12-10 변경: 미확인 축은 분모에서 제외(전에는 0점으로 평균에 포함).
   비밀 축의 보류(분석 보류)와 스크린 밖과 같은 규칙을 전 축에 적용한다. 단, 리더 0점(판뒤집기
   창업자가 아님)은 근거를 보고 매긴 0점이라 평균에 포함한다. v=확인한 축의 가중 평균.
   cov=확인한 축 가중/전체 가중(확인 범위). 점수 하나만 보지 말고 확인 N/9·점수 구간(하한~상한)과 함께 본다.
   비밀 축 점수는 claim만(critique 비가점). */
function score8(d){
  const E=evOf(d);if(!E)return null;let tw=0,kw=0,sum=0,n=0,conf=0,unkW=0;
  AX.forEach(a=>{
    const w=WT[a.k];if(!w)return;
    tw+=w;
    if(a.k==='secret'){
      const sm=E.secret&&E.secret.meta||secretMeta(d.id);
      if(sm.screen==='out'||sm.screen==='hold'){tw-=w;return;} /* 스크린 밖·보류: 둘 다 평균에서 제외 */
      const s=sm.claim||E.secret.st;
      if(SCV[s]!=null){kw+=w;sum+=w*SCV[s];n++;if(s==='확인')conf++}
      else unkW+=w;
      return;
    }
    const s=E[a.k].st;
    /* 통일 규칙: 네트워크도 확인 1 · 부분 0.5 (봇과 같이 누구나 다시 계산). 값(N8) 없으면 미확인 */
    if(a.k==='network'){
      if(E.network.val!=null&&SCV[s]!=null){kw+=w;sum+=w*SCV[s];n++;if(s==='확인')conf++}
      else unkW+=w;
      return;
    }
    /* 리더 0점: 근거를 보고 매긴 0점이라 평균에 포함(미확인 아님) */
    if(a.k==='lead'&&E.lead&&E.lead.zero){kw+=w;n++;return}
    if(SCV[s]!=null){kw+=w;sum+=w*SCV[s];n++;if(s==='확인')conf++}
    else unkW+=w;
  });
  return kw?{v:sum/kw*100,cov:kw/tw,n,conf,evalW:kw,unkW,tw}:{v:0,cov:0,n:0,conf:0,evalW:0,unkW:tw,tw};
}

/* ---------- 증명 단계 (성장·재무·운영검증)
   철학 점수(score8)와 계산은 분리. 순위는 철학 점수만 쓴다.
   확신 = 철학 × 증명 배수. 화면의 병렬 열이고 정렬 키가 아니다.
   YoY%·stage만으로 올리지 않음 · 매출 규모·계약 금액·비상장 대리를 반영.
   재무≤1(심각 희석·going concern)이면 증명 상한 35. */
const GROWTH={
  pdyn:{v:7,why:'Q2 2026 매출 +470%(회사 IR) · 기저 작음·ATM 희석과 병기',qRev:5.8e6},
  rcat:{v:6,why:'Q2 2026 매출 +527% YoY(IR) · 컨센서스 미달·Gauntlet 탈락과 병기',qRev:3.2e6},
  naut:{v:1,why:'2026 Q2 첫 매출 $0.2M · 성장 증명 단계 아님(회사 실적)',qRev:2e5},
  veri:{v:3,why:'Q2 2026 매출 $24.3M(+4.6% YoY) · H1은 전년 대비 소폭 감소 · 순손실 지속(회사 IR)',qRev:24.3e6},
  ionq:{v:6,why:'Q2 2026 매출 $80.05M(SEC XBRL 2026-06-30) vs Q2 2025 $20.69M → YoY +287%; 회사 organic +132%(실적 PR). 분기 <$100M 규모캡',qRev:80.05e6}
};
/* ind·chips는 조달 확정이 아님. award/por는 금액 보정 전 상한. */
const STG_PROOF={por:10,award:9,cost:7,proto:5,ind:4,line:4,chips:2,risk:1};
const isPrivateCo=d=>!d.px&&(/비상장|^$|^—$/.test(String(d.tk||'').split('·')[0].trim())||!d.tk);
function parseQRevUsd(why){
  const m=String(why||'').match(/([\d,]+)\s+vs\s+([\d,]+)/);
  return m?+m[1].replace(/,/g,''):null;
}
/* 분기 매출 규모 캡 · 소형 베이스 고성장(XE·Ondas류)이 대형과 같은 8을 못 받게. */
function growthScaleCap(qRev){
  if(qRev==null||!(qRev>0))return null;
  if(qRev<100e6)return 4;   /* <$100M */
  if(qRev<250e6)return 5;
  if(qRev<500e6)return 6;
  if(qRev<1e9)return 7;
  return null;
}
/* 통일 규칙(2026-10-16): 규모 캡은 점수를 깎지 않고 설명으로만 남긴다. */
function applyGrowthScale(g,qRev){
  if(!g)return null;
  const rev=qRev!=null?qRev:parseQRevUsd(g.why);
  const cap=growthScaleCap(rev);
  if(cap==null)return {...g,qRev:rev||null};
  return {...g,why:g.why+` · 참고: 분기 매출 약 $${(rev/1e6).toFixed(0)}M(작은 기저)`,qRev:rev};
}
/* 성장 점수표(사용자 규칙 · 봇과 같음): 100%+ 10 · 50%+ 8 · 30%+ 6 · 15%+ 4 · 5%+ 2 · 그 밑 0 */
const growthRubric=p=>p>=100?10:p>=50?8:p>=30?6:p>=15?4:p>=5?2:0;
/* 주당 매출 YoY(가중평균 주식 수 · 공시). 표에 없으면 표지 주식 수로 근사. */
const RPS_GROWTH={
  ondas:{pct:302,why:'주당 매출 +302%(Q2 2026 $83.772M/500.709M주 vs Q2 2025 $6.273M/150.653M주, 가중평균 · 10-Q)',src:'https://www.sec.gov/Archives/edgar/data/1646188/000119312526349288/onds-20260630.htm'}
};
function revYoyPct(why){const m=String(why||'').match(/YoY ([+-]?[\d.,]+)%/);return m?+m[1].replace(/,/g,''):null}
function rpsGrowthOf(d){
  if(RPS_GROWTH[d.id])return RPS_GROWTH[d.id];
  const s=typeof SEC_AUTO!=='undefined'&&SEC_AUTO.byId&&SEC_AUTO.byId[d.id];
  const r=s&&s.growth?revYoyPct(s.growth.why):null,sh=s&&s.num&&s.num.sh?s.num.sh.pct:null;
  if(r==null||sh==null)return null;
  const pct=((1+r/100)/(1+sh/100)-1)*100;
  return {pct,why:`주당 매출 약 ${pctTxt(pct)}(매출 ${pctTxt(r)} · 표지 주식 수 ${pctTxt(sh)})`,approx:true};
}
function guidePlusOne(d){
  const R=typeof PROOF_FORWARD!=='undefined'&&PROOF_FORWARD?PROOF_FORWARD[d.id]:null,g=R&&R.guide;
  if(!g||!(g.low>0&&g.prior>0)||!/^https?:/.test(String(g.src||'')))return null;
  const pct=(g.low/g.prior-1)*100;
  return pct>=50?pct:null;
}
function sharesMovedPct(d){const s=typeof SEC_AUTO!=='undefined'&&SEC_AUTO.byId&&SEC_AUTO.byId[d.id];return s&&s.num&&s.num.sh?s.num.sh.pct:null}
/* 계약 금액(억$)으로 stage 점수 상한. Golden Dome 0.84 ≠ HII급. */
function valAmtCap(stage,amt,txt){
  let v=STG_PROOF[stage];if(v==null)return null;
  if(amt!=null&&amt>=0){
    if(amt<0.1)return Math.min(v,4);
    if(amt<0.5)return Math.min(v,5);
    if(amt<1)return Math.min(v,6);
    if(amt<3)return Math.min(v,7);
    if(amt<10)return Math.min(v,8);
    return v;
  }
  /* 금액 칸 비움: 미공개·대조전이면 보수. 확정 초대형(합계/공동 ≥50억)만 stage 유지 */
  if(stage==='award'||stage==='por'){
    const t=String(txt||'');
    if(/미공개|미확인|넣지 않음|대조 전/.test(t)&&!/(합계|공동 패키지).{0,12}([5-9]\d|\d{3,})억/.test(t))
      return Math.min(v,6);
    if(/(합계|공동 패키지).{0,12}([5-9]\d|\d{3,})억/.test(t)||/\b([5-9]\d|\d{3,})억 달러/.test(t))
      return v;
    return Math.min(v,7);
  }
  return v;
}
function growthAxis(d){
  let g=null,qHint=null;
  const pm=typeof PROOF_MANUAL!=='undefined'&&PROOF_MANUAL[d.id]&&PROOF_MANUAL[d.id].growth;
  if(pm){g={v:pm.v,why:pm.why+(pm.src?' · '+pm.src:'')};qHint=pm.qRev||null}
  else if(GROWTH[d.id]){g={v:GROWTH[d.id].v,why:GROWTH[d.id].why};qHint=GROWTH[d.id].qRev||null}
  else{
    const kr=typeof KR_PROOF!=='undefined'&&KR_PROOF.byId&&KR_PROOF.byId[d.id];
    if(kr&&kr.growth){g={v:kr.growth.v,why:kr.growth.why+' · 자동(네이버)'};qHint=kr.growth.qRev||null}
    else{
      const s=typeof SEC_AUTO!=='undefined'&&SEC_AUTO.byId&&SEC_AUTO.byId[d.id];
      if(s&&s.growth){
        const r=revYoyPct(s.growth.why),sh=sharesMovedPct(d);
        if(r!=null){
          let pct=r,why=s.growth.why;
          if(sh!=null&&Math.abs(sh)>15){const R=rpsGrowthOf(d);if(R){pct=R.pct;why+=' · 주식 수 15% 넘게 변해 '+R.why}}
          let v=growthRubric(pct);
          const gp=guidePlusOne(d);if(gp!=null&&v<10){v+=1;why+=` · 회사 전망 ${pctTxt(gp)} → +1`}
          g={v,why:why+' · 자동(SEC)'};
        }else g={v:s.growth.v,why:s.growth.why+' · 자동(SEC)'};
      }
    }
  }
  if(g)return applyGrowthScale(g,qHint);
  /* 비상장 · 공개 YoY 없음 → 양산/수주 stage로 성장 대리(약한 신호 · 근거 없을 때만) */
  if(isPrivateCo(d)){
    const gi=govInfo(d);
    if(gi.stage==='por')return {v:5,why:'비상장 · 공개 매출 YoY 없음 · 양산(PoR) 수주로 성장 대리',qRev:null};
    if(gi.stage==='award')return {v:4,why:'비상장 · 공개 매출 YoY 없음 · 확정 발주로 성장 대리',qRev:null};
  }
  return null;
}
/* 재무 축 = 숫자만. 문구 속 단어(희석·부채 등)로 점수를 매기지 않는다.
   · 주식 수 1년 변화(SEC 표지 주식 수): -2% 이하(자사주 매입) 6 · 3% 미만 5 · 8% 미만 4 · 15% 미만 3 · 40% 미만 2 · 그 이상 1
   · 최근 분기 순손실이면 3 이하 · 주식 수를 모르고 흑자면 4 · 장기부채가 총자산의 50% 이상이면 1점 낮춤
   · 공시에 적힌 계속기업 의문은 1, ATM(수시 주식 매도) 사용은 2 이하 (FIN_FLAG)
   · 숫자가 없으면 수동 근거 → 한국 실적 → 기존 대리값. DIL·risk 문구는 설명으로만 붙인다. */
const FIN_FLAG={
  veri:{gc:true,atm:true,src:'https://www.sec.gov/Archives/edgar/data/1615165/000162828026056828/veri-20260630.htm',atmSrc:'https://www.sec.gov/Archives/edgar/data/1615165/000119312526410799/d59624d424b5.htm',note:'10-Q going concern · ATM 424B5'},
  pdyn:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1826681/000119312526008931/pdyn-20260109.htm',note:'S-3 2026-01 ATM'},
  naut:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1808805/000180880526000047/nautilusbiotechnology-pros.htm',note:'424B5 2026-09-18 ATM'},
  planet:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1836833/000119312526382016/pl-20260731.htm',atmSrc:'https://www.sec.gov/Archives/edgar/data/1836833/000114036126024104/ny20075555x2_424b5.htm',note:'424B5 2026-06-05 $1.5B ATM · 7/31까지 $122.4M 매도(10-Q)'},
  oust:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1816581/000119312526214703/d339707d424b5.htm',atmSrc:'https://www.sec.gov/Archives/edgar/data/1816581/000119312526295469/d101562d424b5.htm',note:'2026-05 ATM $100M 소진(~$98M) · 2026-07 후속 공모(424B5)'},
  aip:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1667011/000162828026007726/aip-20251231.htm',atmSrc:'https://www.sec.gov/Archives/edgar/data/1667011/000119312525316098/d424b5.htm',note:'Jefferies ATM 최대 $75M · H1 2026 순조달 ~$72.5M(8-K)'},
  rxrx:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1601830/000160183026000041/rxrx-2026atm.htm',note:'424B5 2026-02 ATM'},
  satl:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1874315/000143774926010357/satl20260327_424b5.htm',note:'424B5 2026-03 ATM'},
  joby:{atm:true,src:'https://www.sec.gov/Archives/edgar/data/1819848/000162828026055507/atm424b5.htm',note:'424B5 2026-08 ATM'},
  /* 인수인 공모(ATM 아님): 12개월 안이면 재무 2 이하 + 옵션 선정 −2. ATM과 달리 옵션 탈락은 아님 */
  abcl:{offer:{date:'2026-08-12',shares:20512823,net:187.0e6,src:'https://www.sec.gov/Archives/edgar/data/1703057/000119312526349353/d20959d8k.htm',prosSrc:'https://www.sec.gov/Archives/edgar/data/1703057/000119312526349333/d112521d424b5.htm'},note:'2026-08-12 인수인 공모 17,435,897주+사전납입 워런트 3,076,926주 · 주당 $9.75 · 순 $187.0M(8-K)'},
  nebius:{atm:true,src:'https://assets.nebius.com/assets/a6ecfd85-a6cb-4967-8ef7-9a25bd261f9c/SHLQ226.pdf',atmSrc:'https://assets.nebius.com/assets/a6ecfd85-a6cb-4967-8ef7-9a25bd261f9c/SHLQ226.pdf',note:'Q2 2026 주주서한: 2026-06-30까지 ATM Class A 1,270만주·약 $2.8B(가중평균 $223.6/주)'}
};
/* M&A로 발행한 주식·어닝아웃은 재무 희석 축에서 제외. shPct=조달 위주 1년 변화 · omitSh=주식 수 감점 전면 제외 · cap=순수 조달 상한(점수). */
const FIN_MA={
  ondas:{shPct:66.6,shPctWarr:86.8,why:'인수 대가 80.67M주 제외 · 2025-07~2026-06 공모 137.64M주(기초 206.73M주의 +66.6%), 사전납입 워런트 41.79M주 포함 +86.8%(10-Q·10-K 주주자본변동표)',src:'https://www.sec.gov/Archives/edgar/data/1646188/000119312526349288/onds-20260630.htm'},
  archer:{omitSh:true,why:'Boeing 사업부 인수 19.75% 희석은 재무 축 감점 제외',src:'https://investors.archer.com/news/news-details/2026/Archer-Announces-Second-Quarter-2026-Results-Announces-Deal-with-Boeing-to-Shape-Physical-AI-Future-of-Aerospace-and-Defense/'},
  /* CapEx·SBC GAAP 순손실 vs FY2026 영업현금 +$89.7M·현금 $15.9B(10-K) · 희석은 주식 수 축으로 반영 */
  /* apld omitNi 삭제(2026-10-16): SBC는 반복 비용이라 순손실 판단에서 빼지 않는다 */
  /* YoY +28.3%(SEC 2025-07-30→2026-07-29). M&A 클로징 주식(8-K·10-Q) 약 3,497만주 제외 → 조달·SBC·워런트 잔여 ~16.5%로 재무 축 산정 */
  ionq:{shPct:16.5,why:'M&A 대가 주식(클로징 2025-09~2026-01): Oxford 25,372,150·Vector 6,080,379·Skyloom 2,761,679·Seed 752,264(8-K) ≈11.8%p · 잔여 ~16.5%p=주식 보상+2025-07-09 공모·워런트 행사 등(분해 미완)',src:'https://www.sec.gov/Archives/edgar/data/1824920/0001193125-26-341001/ionq-20260630.htm'},
  crwd:{shPct:8,why:'SEC companyfacts 표지 주식 수 YoY +308%는 Class A/B 태그 혼재로 부적합 · FY26 Q2 10-Q·주식 보상 맥락에서 조달·보상 위주 ~8%p로 재산정',src:'https://www.sec.gov/Archives/edgar/data/1535527/000153552726000010/crwdfy202610k.htm'},
  klac:{shPct:5,why:'SEC companyfacts 표지 주식 수 YoY +890%는 태그 오류 · FY26 10-K 발행주식 변화 ~5%p로 재산정',src:'https://www.sec.gov/Archives/edgar/data/0319201/000031920126000024/klac-20260630.htm'},
  hawkeye360:{omitSh:true,why:'2026-05 IPO 1년 주식 +33%는 공모 희석 · ATM 미확인(연구)',src:'https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results'},
  heartflow:{omitSh:true,why:'2025 IPO 1년 주식 +89%는 공모·SBC · ATM 미확인(연구)',src:'https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm'},
  alamar:{omitSh:true,why:'2026-04 IPO 1년 주식 변화는 공모 효과 · ATM 미확인(연구)',src:'https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results'}
};
/* 일회성 비용: 분기 순손실 판단에서 공시된 일회성 항목(구조조정·퇴직, 손상, 소송 합의, 인수 일회성 비용)만 뺀다. 주식 보상(SBC)은 반복 비용이라 빼지 않는다.
   자동 = SEC_VAL.by[티커].ot(XBRL 같은 분기 태그·접수번호). 태그가 없을 때만 아래 표에 {end,items:[[범주,금액,근거,출처]]} 로 적는다(모든 회사 같은 규칙). 세금 효과는 무시(세전 금액). */
const FIN_ONE_TIME={};
function finOneTimeOf(d,end){
  const m=FIN_ONE_TIME[d.id];
  if(m&&m.end===end)return {sum:m.items.reduce((s,i)=>s+i[1],0),items:m.items,manual:true};
  const v=typeof secValOf==='function'?secValOf(d):null,ot=v&&v.ot;
  if(ot&&ot.end===end&&ot.sum>0)return {sum:ot.sum,items:ot.items,manual:false};
  return null;
}
const FIN_OFFER_DAYS=365,PF_OPT_OFFER_PEN=2;
function finOfferFresh(x){
  if(!x||!x.date)return false;
  const t=new Date(String(x.date)+'T12:00:00Z').getTime(),now=optionGateAsOfMs();
  return t<=now&&now-t<=FIN_OFFER_DAYS*864e5;
}
const FIN_OT_LAB={restructuring:'구조조정',impairment:'손상',litigation:'소송',acquisition:'인수 일회성'};
const finShV=p=>p<=-2?6:p<3?5:p<8?4:p<15?3:p<40?2:1;
const finShKinds=p=>{const k=[];if(p<=-2)k.push('buyback');else if(p>=40)k.push('severe_dilution');else if(p>=8)k.push('dilution');return k};
const pctTxt=p=>(p>0?'+':'')+(Math.abs(p)<10?p.toFixed(1):Math.round(p))+'%';
function finNote(d){
  const t=[DIL[d.id],(d.risk&&d.risk!==UNV&&d.risk!=='—')?String(d.risk):''].filter(Boolean).join(' · ');
  return t?' · 참고(점수 미반영): '+(t.length>140?t.slice(0,138)+'…':t):'';
}
function finAxis(d){
  const s=typeof SEC_AUTO!=='undefined'&&SEC_AUTO.byId&&SEC_AUTO.byId[d.id];
  const num=s&&s.num,flag=FIN_FLAG[d.id];
  if(num||flag){
    let v=null,rpsOk=false;const bits=[],kinds=[];
    const ma=typeof FIN_MA!=='undefined'&&FIN_MA[d.id];
    if(num&&num.sh&&num.sh.pct!=null){
      const p=num.sh.pct;
      if(ma&&ma.omitSh){
        bits.push(`주식 수 1년 ${pctTxt(p)}(SEC ${num.sh.prev_end}→${num.sh.end}) · ${ma.why}`+(ma.src?' · '+ma.src:''));
      }else{
        const pScore=ma&&ma.shPct!=null?ma.shPct:p;
        const fundPct=ma&&ma.shPctWarr!=null?ma.shPctWarr:pScore;
        const R=fundPct>0?rpsGrowthOf(d):null;
        if(R&&R.pct>fundPct){rpsOk=true;bits.push(`${R.why} > 조달 희석 ${pctTxt(fundPct)} → 희석 감점 없음`)}
        else v=finShV(pScore);
        if(ma&&ma.shPct!=null){
          bits.push(`주식 수 1년 ${pctTxt(p)}(SEC ${num.sh.prev_end}→${num.sh.end}) · ${ma.why} → 조달 위주 ${pctTxt(pScore)}`+(ma.src?' · '+ma.src:''));
        }else bits.push(`주식 수 1년 ${pctTxt(p)}(SEC ${num.sh.prev_end}→${num.sh.end})`);
        if(!rpsOk)kinds.push(...finShKinds(pScore));
      }
    }else bits.push('주식 수 변화 미확인');
    if(num&&num.ni&&num.ni.val!=null){
      const ot=num.ni.val<0?finOneTimeOf(d,num.ni.end):null;
      const otTxt=ot?ot.items.map(i=>(FIN_OT_LAB[i[0]]||i[0])+' $'+Math.round(i[1]/1e6).toLocaleString('en-US')+'M').join('·')+(ot.manual?'(수동 표)':'(SEC 같은 분기)'):'';
      if(ot&&num.ni.val+ot.sum>=0){
        if(v==null)v=4;bits.push(`순손실 $${(Math.abs(num.ni.val)/1e6).toLocaleString('en-US',{maximumFractionDigits:0})}M(SEC ${num.ni.end})이지만 일회성 ${otTxt} 빼면 흑자 → 손실 상한 없음`);
      }else if(num.ni.val<0){
        if(ot)bits.push(`일회성 ${otTxt} 빼도 순손실`);
        if(false&&ma&&ma.omitNi){
          bits.push(`순손실 $${(Math.abs(num.ni.val)/1e6).toLocaleString('en-US',{maximumFractionDigits:0})}M(SEC ${num.ni.end}) · ${ma.why}`+(ma.src?' · '+ma.src:''));
        }else{v=Math.min(v==null?3:v,3);kinds.push('operating_loss');bits.push(`순손실 $${(Math.abs(num.ni.val)/1e6).toLocaleString('en-US',{maximumFractionDigits:0})}M(SEC ${num.ni.end})`)}
      }
      else{if(v==null)v=4;bits.push(`순이익 흑자(SEC ${num.ni.end})`)} /* 주식 수를 모르면 흑자여도 4(중립) */
    }
    if(num&&num.debt&&num.debt.ratio!=null&&num.debt.ratio>=.5){
      kinds.push('debt');bits.push(`장기부채 총자산의 ${Math.round(num.debt.ratio*100)}%(SEC ${num.debt.end})`);if(v!=null)v=Math.max(1,v-1);
    }
    if(flag&&flag.atm&&!rpsOk){kinds.push('ATM');v=Math.min(v==null?2:v,2);bits.push('ATM 주식 매도 사용'+((flag.atmSrc||flag.src)?' · '+(flag.atmSrc||flag.src):''))}
    if(flag&&flag.offer&&finOfferFresh(flag.offer)&&!rpsOk){kinds.push('offering');v=Math.min(v==null?2:v,2);bits.push(`유상증자(공모) ${flag.offer.date} 순 $${Math.round(flag.offer.net/1e6)}M`+(flag.offer.src?' · '+flag.offer.src:''))}
    if(flag&&flag.gc){kinds.push('going_concern');v=1;bits.push('계속기업 의문(공시)'+(flag.src?' · '+flag.src:''))}
    if(ma&&ma.cap!=null&&v!=null&&v>ma.cap){v=ma.cap;bits.push(ma.capWhy||'순수 조달 리스크 상한')}
    if(flag&&flag.src)bits.push(flag.src);
    if(v!=null)return {v,why:bits.join(' · ')+' · 자동(SEC)'+finNote(d),riskKinds:kinds,numeric:true};
  }
  const pm=typeof PROOF_MANUAL!=='undefined'&&PROOF_MANUAL[d.id]&&PROOF_MANUAL[d.id].fin;
  if(pm)return {v:pm.v,why:pm.why+(pm.src?' · '+pm.src:'')+finNote(d)};
  const kr=typeof KR_PROOF!=='undefined'&&KR_PROOF.byId&&KR_PROOF.byId[d.id];
  if(kr&&kr.fin)return {v:kr.fin.v,why:kr.fin.why+' · 자동(네이버)'+finNote(d)};
  const risk=String(d.risk||'');
  /* 상장·growth 근거 있는데 재무 숫자 없음 = 악재 미검출(대리) */
  const hasGrowth=(s&&s.growth)||(kr&&kr.growth)||(typeof PROOF_MANUAL!=='undefined'&&PROOF_MANUAL[d.id]&&PROOF_MANUAL[d.id].growth);
  if(hasGrowth)return {v:5,why:'재무 숫자 미수집 · 악재 미검출(대리 · 우량 재무 확정 아님)'+finNote(d)};
  /* 비상장 · 희석 재앙 문구 없으면 약한 대리 */
  if(isPrivateCo(d)&&!DIL[d.id]&&!/희석|ATM|going concern|전환사채|유상증자/.test(risk))
    return {v:4,why:'비상장 · 희석·적자 공시 라인 미확인 · 재무 대리(약)'};
  return null;
}
function valAxis(d){
  const gi=govInfo(d);
  if(gi.stage&&gi.stage!=='none'&&STG_PROOF[gi.stage]!=null){
    let v=valAmtCap(gi.stage,gi.amt,gi.txt||gi.stageTxt);
    if(gi.cap)v=Math.min(v,5);
    /* 산업 검증(ind): 초대형 분기매출이면 양산 반복으로 소폭 상향 */
    if(gi.stage==='ind'){
      const s=typeof SEC_AUTO!=='undefined'&&SEC_AUTO.byId&&SEC_AUTO.byId[d.id];
      const rev=s&&s.growth?parseQRevUsd(s.growth.why):null;
      if(rev!=null&&rev>=10e9)v=Math.max(v,6);
      else if(rev!=null&&rev>=1e9)v=Math.max(v,5);
    }
    const amt=gi.amt!=null?(' · '+fmtAmt(gi.amt)):'';
    const cap=gi.cap?' · 상한/공유(확정 의무 아님)':'';
    const scaled=(gi.amt!=null||gi.stage==='award'||gi.stage==='por')&&v<STG_PROOF[gi.stage]?' · 금액·규모 보정':'';
    return {v,why:(gi.stageTxt||STG_N[gi.stage])+amt+cap+scaled+(gi.txt&&gi.txt!==gi.stageTxt?' · '+String(gi.txt).slice(0,90):'')};
  }
  if((d.pl||d.sat)&&d.conf==='확인')return {v:5,why:'연결 확인 · 정부·산업 계약 라인은 미확인'};
  return null;
}
/* Technology vs Commercial · optional 수동 필드 우선, 없으면 gov stage에서 유도. val 평균식은 유지. */
const TECH_STAGES=new Set(['proto','cost','chips','line']);
const COMM_STAGES=new Set(['por','award','ind']);
function techProofOf(d){
  const pm=typeof PROOF_MANUAL!=='undefined'&&PROOF_MANUAL[d.id]&&PROOF_MANUAL[d.id].technologyProof;
  if(pm&&pm.v!=null)return {v:pm.v,why:pm.why||'수동 기술 증명',src:pm.src||null,stage:pm.stage||null};
  const gi=govInfo(d);
  if(!gi.stage||gi.stage==='none')return null;
  if(TECH_STAGES.has(gi.stage)||gi.stage==='risk'){
    const v=valAmtCap(gi.stage,gi.amt,gi.txt||gi.stageTxt);
    return {v,why:(gi.stageTxt||gi.stage)+' · 기술·실증 단계',stage:gi.stage,src:gi.src||null};
  }
  /* 상업 단계여도 기술 배치는 전제 · 약한 대리로만 표기 */
  if(COMM_STAGES.has(gi.stage))return {v:Math.min(valAmtCap(gi.stage,gi.amt,gi.txt)||4,6),why:(gi.stageTxt||gi.stage)+' · 상업 단계(기술 작동 전제 · 별도 기술 증명 아님)',stage:gi.stage,src:gi.src||null,derived:true};
  return null;
}
function commercialProofOf(d){
  const pm=typeof PROOF_MANUAL!=='undefined'&&PROOF_MANUAL[d.id]&&PROOF_MANUAL[d.id].commercialProof;
  if(pm&&pm.v!=null)return {
    v:pm.v,why:pm.why||'수동 상업 증명',src:pm.src||null,stage:pm.stage||null,
    firstCustomer:pm.firstCustomer||null,firstCommercialOrder:pm.firstCommercialOrder||null,
    production:pm.production||null,repeatOrder:pm.repeatOrder||null,
    scaledDeployment:pm.scaledDeployment||null,recurringRevenue:pm.recurringRevenue||null,
    proofOfRevenue:pm.proofOfRevenue||null
  };
  const gi=govInfo(d);
  if(!gi.stage||gi.stage==='none')return null;
  if(COMM_STAGES.has(gi.stage)){
    const v=valAmtCap(gi.stage,gi.amt,gi.txt||gi.stageTxt);
    return {v,why:(gi.stageTxt||gi.stage)+' · 상업·계약 검증',stage:gi.stage,src:gi.src||null,
      production:gi.stage==='por'||null,firstCommercialOrder:gi.stage==='award'||gi.stage==='por'||null,
      scaledDeployment:gi.stage==='por'||(gi.amt!=null&&gi.amt>=3)||null};
  }
  if(TECH_STAGES.has(gi.stage))return {v:Math.min(valAmtCap(gi.stage,gi.amt,gi.txt)||3,4),why:(gi.stageTxt||gi.stage)+' · 기술·실증(상업 반복 전)',stage:gi.stage,src:gi.src||null,derived:true};
  return null;
}
const THIN_PROOF_CAP=70;
function proofScore(d){
  if(d.isHub)return null;
  if(d._pr)return d._pr;
  const axes={growth:growthAxis(d),fin:finAxis(d),val:valAxis(d)};
  const have=Object.values(axes).filter(Boolean);
  const technologyProof=techProofOf(d),commercialProof=commercialProofOf(d);
  if(!have.length)return d._pr={v:null,cov:0,n:0,axes,thin:true,proofCoverage:0,technologyProof,commercialProof};
  /* 통일 규칙: 성장 비중을 낮춤(성장 20 · 재무 40 · 검증 40, 있는 칸만 다시 나눔). 내구성은 철학 축(dur)에 있다. */
  const PW={growth:.2,fin:.4,val:.4};
  const tw=Object.keys(axes).filter(k=>axes[k]).reduce((s,k)=>s+PW[k],0);
  let v=Object.keys(axes).filter(k=>axes[k]).reduce((s,k)=>s+axes[k].v*PW[k],0)/tw*10;
  const gcFin=!!(axes.fin&&axes.fin.riskKinds&&axes.fin.riskKinds.includes('going_concern'));
  if(gcFin)v=Math.min(v,35);
  /* val만 있으면 상한 40. 비상장 대리로 2축+면 캡 해제 */
  if(have.length===1&&axes.val)v=Math.min(v,40);
  /* 결정 9: 「실증 축」이 1개뿐이면 증명 점수 상한 70 + 「증명 얇음」 배지. 실증 축 = 성장·운영검증·(대리가 아닌) 재무.
     재무가 ‘악재 미검출’·‘비상장 대리(약)’ 기본값이면 근거로 세지 않는다. 점수식·증명 단계(thin 기준)는 그대로. */
  const rawV=v;
  const proxyFin=!!(axes.fin&&/악재 미검출|재무 대리\(약\)/.test(axes.fin.why||''));
  const evN=have.length-(proxyFin?1:0);
  if(evN===1)v=Math.min(v,THIN_PROOF_CAP);
  return d._pr={v,cov:have.length/3,n:have.length,evN,thinEv:evN===1,badge:have.length<2||evN===1,axes,thin:have.length<2,proofCoverage:have.length/3,technologyProof,commercialProof,capped:v<rawV,rawV};
}
function invalidateScores(){
  const wipe=o=>{if(!o||o.isHub)return;delete o._ev;delete o._pr;delete o._ei;delete o._net;delete o._disc;delete o._lane;delete o._fs;delete o._pg;delete o._pi;delete o._cv;delete o._bd};
  CO.forEach(wipe);nodes.forEach(wipe);plNodes.forEach(wipe);satNodes.forEach(wipe);
}
/* 네트워크 핵심도 · SoS 역할이 주축. 공급(load) 간선은 창업·지분(core)보다 낮게.
   HBM 공급사처럼 매출 YoY만으로 상위를 치지 못하게 최종 점수에 직접 넣음. */
/* 유효 edge type · 연결 수가 아니라 유형 다양성 메타(점수 비곱) */
const EDGE_TYPES=['founder','ownership','board','investment','customer','government','supply','technology','platform','integration','partnership'];
const EDGE_TYPE_MAX=EDGE_TYPES.length;
/* optional 수동 centrality · 없으면 unknown(null). 유명도만으로 채우지 않음 */
const SOS_CENTRALITY=typeof SOS_CENT!=='undefined'?SOS_CENT:{};
function classifyEdgeLabel(type,label){
  const l=label||'';
  if(type==='c')return null;
  if(/이사회/.test(l))return 'board';
  if(/창업|CEO|인큐베이팅/.test(l))return 'founder';
  if(/투자|시리즈|라운드|리드/.test(l))return 'investment';
  if(/지분|13F|13G|약정|보유/.test(l))return 'ownership';
  if(/위탁생산|주 공급|메가팩토리|HBM|공급/.test(l))return 'supply';
  if(/고객|도입|배치/.test(l))return 'customer';
  if(/플랫폼|온톨로지|Lattice|API/.test(l))return 'platform';
  if(/통합|오케스트|ShipOS|Maven/.test(l))return 'integration';
  if(/기술|공동개발|라이선스/.test(l))return 'technology';
  if(/정부|국방|DOE|Army|해군|USAspending|계약/.test(l))return 'government';
  if(type==='l'||type==='p'||type==='u')return 'partnership';
  return null;
}
function networkDiversityOf(d){
  const types=new Set();
  const adj=((nid[d.id]||d).adj)||[];
  adj.forEach(a=>{
    const ty=classifyEdgeLabel(a.l&&a.l.type,a.l&&a.l.label);
    if(ty)types.add(ty);
  });
  const gi=govInfo(d);
  if(gi.stage==='por'||gi.stage==='award'||gi.stage==='cost')types.add('government');
  if(gi.stage==='ind')types.add('customer');
  const list=[...types];
  return {types:list,nTypes:list.length,maxTypes:EDGE_TYPE_MAX,ratio:list.length/EDGE_TYPE_MAX};
}
function sosCentralityOf(d){
  const man=SOS_CENTRALITY[d.id];
  if(man&&man.v!=null&&man.why)return {v:man.v,why:man.why,src:man.src||null,unknown:false};
  return {v:null,why:'시스템 중심성 근거 미수집 · 역할과 따로 봄 · 유명하다고 중심은 아님',src:null,unknown:true};
}
function netCoreScore(d){
  if(d.isHub)return null;
  if(d._net)return d._net;
  const role=sosRole(d);
  const L=bestNetworkLink(d);
  const sos=NET_SOS[role]!=null?NET_SOS[role]:18;
  const link=LINK_NET[L.best]!=null?LINK_NET[L.best]:5;
  const nsc=d.c&&d.c.n!=null?d.c.n:null;
  let v,why;
  if(nsc!=null){
    v=sos*.6+link*.25+(nsc/5*100)*.15;
    why=`시스템 ${SOSN[role]||role} · 연결 ${LINK_LAB[L.best]||L.best} · 리포트 네트워크 ${nsc}/5`;
  }else{
    v=sos*.7+link*.3;
    why=`시스템 ${SOSN[role]||role} · 연결 ${LINK_LAB[L.best]||L.best} · 리포트 네트워크 미기재`;
  }
  const diversity=networkDiversityOf(d);
  const centrality=sosCentralityOf(d);
  return d._net={v,role,sosRole:role,link:L.best,nsc,why,networkDiversity:diversity,sosCentrality:centrality};
}
function finalScore(d){
  if(d.isHub)return null;
  if(d._fs)return d._fs;
  const ax=score8(d);if(!ax)return null;
  const pr=proofScore(d);
  const proof=pr.v;
  const net=netCoreScore(d);
  const nv=net?net.v:0;
  const thesis=ax.v;
  const g=proofGateOf(d);
  /* 철학 점수 = score8 (0~100). 랭킹 구간·정렬은 이 값.
     확신 = 철학 × 증명 배수. 병렬 표시. 접근권 열(N8)은 철학 축에 이미 들어간 값을 다시 더하지 않는다.
     adj·mult·v 는 확신 호환 이름(adj=확신, mult=1). */
  const conf=Math.round(thesis*(g?g.mult:1)*10)/10;
  const mult=1;
  const adj=conf;
  const A=netAccessOf(d);
  /* 레거시(참고·회귀용): 철학×0.4 + 증명×0.3 + SoS연결×0.3. 정렬에 쓰지 않음. */
  const mix=proof==null?{thesisW:.7,proofW:0,netW:.3}:{thesisW:.4,proofW:.3,netW:.3};
  const legacy=thesis*mix.thesisW+(proof==null?0:proof*mix.proofW)+nv*mix.netW;
  const normalized=proof==null?null:(thesis*.4+proof*.3+nv*.3);
  const v=conf;
  return d._fs={v,conviction:conf,adj,mult,access:A,philosophy:thesis,legacy,normalized,phil:thesis,thesis,proof,net:nv,netWhy:net&&net.why,mix,gate:g,
    cov:pr.cov,n:pr.n,axes:pr.axes,thin:pr.thin||(evInfo(d)&&evInfo(d).thin),
    proofCoverage:pr.proofCoverage,technologyProof:pr.technologyProof,commercialProof:pr.commercialProof,proofThin:!!pr.badge,proofCapped:!!pr.capped};
}
/* 랭킹에 쓰는 철학 점수 = score8. 증명·접근권 열은 같이 보여 주되 이 값에 다시 더하지 않는다. */
function philosophyScore(d){
  const f=finalScore(d);if(!f)return null;
  const ax=score8(d);
  return {v:f.philosophy,thesis:f.thesis,proof:f.proof,net:f.net,mix:f.mix,why:philMixWhy(f),cov:ax?ax.cov:0,conf:ax?ax.conf:0};
}
function philMixWhy(f){
  if(!f)return '';
  const gate=f.gate?f.gate.lab+' ×'+f.gate.mult:'—';
  return `철학 ${f.thesis.toFixed(1)} = 확인한 축의 가중 평균(확인 1 · 부분확인 0.5 · 불리 0 · 미확인 평균에서 제외). 확신 ${f.v.toFixed(1)} = 철학 × 증명 단계 ${gate}. 접근권은 철학의 한 축이고, 접근권 열은 다시 더하지 않음`;
}
const philNum=o=>{const f=finalScore(o);return f?f.phil:-1};
/* 순서·구간·표의 큰 숫자는 모두 이 점수(= 철학 × 증명 단계, 화면 점수). 철학은 옆 열에 따로 보여 준다 */
const rankNum=o=>{const f=finalScore(o);return f?f.v:-1};
const proofNum=o=>{const f=finalScore(o);return f&&f.proof!=null?f.proof:-1};
const netNum=o=>{const f=finalScore(o);return f&&f.net!=null?f.net:-1};
const adjNum=o=>{const f=finalScore(o);return f?f.adj:-1};
const confNum=o=>{const e=evInfo(o);return e?e.conf:0};
const accNum=o=>{const A=netAccessOf(o);return A?A.n8:0};
/* 정렬: 점수(철학 × 증명 단계) → 확인 N/9 → 데이터 순서. 구간(코어 80)과 같은 숫자. 접근권 열은 정렬에 안 씀. */
const dispName=o=>String(o.name||'').replace(/ \(.*\)/,'');
/* 점수가 같을 때는 이름이 아니라 원래 데이터 순서를 따른다(이름순 정렬 금지) */
const byName=(a,b)=>CO.indexOf(a)-CO.indexOf(b);
const byIdDesc=(a,b)=>String(b.id||'').localeCompare(String(a.id||''),'en');
const tieRank=(a,b)=>{const dv=rankNum(b)-rankNum(a);if(Math.abs(dv)>1e-9)return dv;return byIdDesc(a,b)||philNum(b)-philNum(a)||confNum(b)-confNum(a)||byName(a,b)};
const cmpAdj=(a,b)=>tieRank(a,b);
const covNum=o=>{const e=evInfo(o);return e&&e.philosophyCoverage!=null?e.philosophyCoverage:0};
/* 평가 대기 정렬: 철학 점수 → 확인 N/9 → 철학 확인 범위 → 리포트 총점 → 데이터 순서 */
const waitCmp=(a,b)=>tieRank(a,b)||covNum(b)-covNum(a)||scNum(b)-scNum(a);
/* 점수가 매겨진 곳(상위+근거 더 필요, 점수순)과 평가 대기. 화면 번호 순위는 없다. 기관(NASA 등)은 제외(결정 8). */
function rankOrder(pool){
  pool=pool||rankPool();
  const ready=pool.filter(evalReady).sort(rankBy==='rep'?(a,b)=>scNum(b)-scNum(a):cmpAdj);
  const wait=pool.filter(o=>!evalReady(o)).sort(waitCmp);
  return {ready,wait};
}
const rangeTxt=o=>{const b=philInterval(o);return b?`${Math.round(b.mn)}~${Math.round(b.mx)}`:'—'};

const finalNum=o=>{const f=finalScore(o);return f?f.v:-1};

/* ---------- 확신 사다리 (Conviction)
   연결(네트워크) → 철학 적합 → 증명 하한 → 선점 → 확신 축적.
   랭킹/선점은 합산 「철학」라벨을 쓰지 않고 세 축을 병렬로 본다(S4).
   미확인을 0점으로 위장하지 않음: 구간·확인 범위·평가 대기를 분리.
   투자 권유 아님 · 리서치 우선순위·확신 추적 UI. */
const GATE_ORD={PASS:4,WEAK:3,COND:2,FAIL:1,NONE:0};
const GATE_COL=themed(()=>({PASS:LT(C('ok'),K('#34D399')),WEAK:LT(C('warn'),K('#FBBF24')),COND:LT(C('warn'),K('#60A5FA')),FAIL:LT(C('bad'),K('#FF5468')),NONE:LT(C('n3'),K('#8792A6'))}));
const CV_LAB={anchor:'핵심 기반',ready:'확신',fit:'적합',wait:'평가 대기',observe:'근거 부족'};
const CV_COL=themed(()=>({anchor:LT(C('n1'),K('#F5C542')),ready:LT(C('n2'),K('#34D399')),fit:LT(C('n2'),K('#60A5FA')),wait:LT(C('n3'),K('#94A3B8')),observe:LT(C('n3'),K('#64748B'))}));
/* 앞으로의 근거(PROOF_FORWARD · src/proof_manual.js): 회사 매출 전망 하단 ≥ 전년 +30% 또는 수주 잔고·RPO ≥ 전년 +50%.
   출처(https) 없거나 숫자 없으면 null(중립). meta.asOf보다 maxAgeDays 넘게 오래되면 안 씀. 증명 단계만 한 칸 올린다(점수식 그대로). */
const FWD_GUIDE_MIN=30,FWD_BACKLOG_MIN=50;
function forwardProofOf(d){
  const R=d&&typeof PROOF_FORWARD!=='undefined'&&PROOF_FORWARD?PROOF_FORWARD[d.id]:null;
  if(!R)return null;
  const M=typeof PROOF_FORWARD_META!=='undefined'&&PROOF_FORWARD_META||{};
  const gMin=M.guideMin!=null?+M.guideMin:FWD_GUIDE_MIN,bMin=M.backlogMin!=null?+M.backlogMin:FWD_BACKLOG_MIN;
  const asOf=M.asOf?new Date(String(M.asOf)+'T12:00:00Z').getTime():null,maxAge=(M.maxAgeDays!=null?+M.maxAgeDays:200)*864e5;
  const fresh=x=>{if(!x.date||asOf==null)return true;const t=new Date(String(x.date)+'T12:00:00Z').getTime();return t<=asOf&&asOf-t<=maxAge};
  const okSrc=x=>/^https?:\/\//.test(String(x&&x.src||''));
  const out={hits:[],rows:[]};
  const g=R.guide;
  if(g&&okSrc(g)&&g.low>0&&g.prior>0&&fresh(g)){
    const pct=(g.low/g.prior-1)*100;
    const row={k:'guide',pct,ok:pct>=gMin,txt:`회사 전망 ${g.period} ${pctTxt(pct)}(전년 ${g.priorPeriod} 대비)`,src:g.src,date:g.date};
    out.rows.push(row);if(row.ok)out.hits.push(row);
  }
  const b=R.backlog;
  if(b&&okSrc(b)&&b.val>0&&b.prior>0&&fresh(b)){
    const pct=(b.val/b.prior-1)*100;
    const row={k:'backlog',pct,ok:pct>=bMin,txt:`${b.kind==='RPO'?'계약 잔고':'수주 잔고'} ${pctTxt(pct)}(${b.priorEnd}→${b.end})`,src:b.src,date:b.date};
    out.rows.push(row);if(row.ok)out.hits.push(row);
  }
  if(!out.rows.length)return null;
  out.lift=out.hits.length>0;
  return out;
}
function proofGateOf(d){
  if(!d||d.isHub)return null;
  if(d._pg)return d._pg;
  const pr=proofScore(d);
  if(!pr||pr.v==null)return d._pg={id:'NONE',lab:'미수집',mult:0.85,why:'증명 축 미수집'};
  /* 통일 규칙: 재무 때문에 FAIL은 계속기업 의문일 때만 */
  const fin=pr.axes&&pr.axes.fin,badFin=!!(fin&&fin.riskKinds&&fin.riskKinds.includes('going_concern'));
  const adj=pr.v;
  let id,lab,mult,why;
  if(badFin||(pr.n>=2&&adj<35)){id='FAIL';lab='미달';mult=.6;why=badFin?'재무·희석 문제가 커서 미달':`증명 점수 ${Math.round(adj)} · 근거 ${pr.n}/3칸 · 35 미만`}
  else if(pr.thin||pr.n<=1){id='COND';lab='조건부';mult=.85;why=`증명 근거가 얇아 조건부 · 근거 ${pr.n}/3칸`}
  else if(adj>=45){id='PASS';lab='통과';mult=1;why=`증명 점수 ${Math.round(adj)} · 근거 ${pr.n}/3칸`}
  else{id='WEAK';lab='약함';mult=.9;why=`증명 점수 ${Math.round(adj)}(35~45) · 근거 ${pr.n}/3칸`}
  /* 앞으로의 근거: 최대 한 칸(FAIL→WEAK · WEAK→PASS). 재무 1 이하는 올리지 않음. PASS·COND는 그대로 */
  const fw=forwardProofOf(d);let base=null;
  if(fw&&fw.lift&&!badFin&&(id==='FAIL'||id==='WEAK')){
    base=id;
    if(id==='FAIL'){id='WEAK';lab='약함';mult=.9}else{id='PASS';lab='통과';mult=1}
    why+=` · 앞으로의 근거로 한 칸 위: ${fw.hits.map(h=>h.txt).join(' · ')}`;
  }
  return d._pg={id,lab,mult,why,v:adj,n:pr.n,fwd:fw,liftedFrom:base};
}
/* 철학축 구간: 미확인 축을 0 / 1로 둔 하한·상한. 점 추정과 함께 항상 병기. */
function philInterval(d){
  if(!d||d.isHub)return null;
  if(d._pi)return d._pi;
  const E=evOf(d);if(!E)return null;
  let tw=0,mn=0,mx=0,evalW=0,unkW=0;
  AX.forEach(a=>{
    const w=WT[a.k];if(!w)return;
    let st=E[a.k]&&E[a.k].st;
    if(a.k==='secret'){
      const sm=E.secret&&E.secret.meta||secretMeta(d.id);
      if(sm.screen==='out'||sm.screen==='hold')return;
      st=sm.claim||st;
    }
    tw+=w;
    /* 리더 0점: 근거를 보고 매긴 0점이라 확인한 축으로 센다(구간을 넓히지 않음) */
    if(a.k==='lead'&&E.lead&&E.lead.zero){evalW+=w;return}
    if(SCV[st]!=null){const v=a.k==='network'&&E.network.val!=null?E.network.val:SCV[st];mn+=w*v;mx+=w*v;evalW+=w}
    else{mn+=0;mx+=w;unkW+=w}
  });
  if(!tw)return d._pi={mn:0,mx:0,pt:0,evalW:0,unkW:0,cov:0};
  const pt=evalW?mn/evalW*100:0; /* pt=확인한 축의 가중 평균(score8과 같은 수). mn/mx는 미확인 0/1 경계 */
  return d._pi={mn:mn/tw*100,mx:mx/tw*100,pt,evalW,unkW,cov:evalW/tw};
}
/* 관찰군 · isObserve와 동일 조건(호이스팅/테스트 절단 대비 여기에도 둠) */
function isObserveCo(d){return !d||d.isHub||d.st==='none'||(typeof isUnscoredBio==='function'&&isUnscoredBio(d))}
/* 랭킹 구간 = 증거 성숙도(코어 · 궤도 · 관찰). 포트폴리오 의도와 분리. 번호 순위는 없다.
   · 코어 = 확인 2칸 이상 + 점수 구간 하한(반올림) 80 이상 + 확인 범위 45% 이상
   · 궤도 = 확인 2칸 이상 + 범위 45% 이상 + 점수 구간 하한 55~79(얇은 부분확인만으로는 성장·옵션 급이 아님)
   · 관찰 = 범위 45% 미만 / 확인 0~1칸 / 점수 구간 하한 55 미만. 0점이 아니라 근거 부족
   · 2026-12-10: 구간 판정은 점 추정(화면 점수)이 아니라 점수 구간 하한으로 한다. 미확인을 평균에서
     빼면 점 추정은 오르지만 구간이 넓은 종목이 점 추정만으로 코어/궤도에 오르는 것을 막는다.
   점수 차 5점 이내는 같은 덩어리(사이에만 옅은 구분선). */
const BAND={N:2,M:2,S:80,O:55,G:5,COV:.45};
const BAND_LAB={top:'코어',more:'궤도',wait:'관찰'};
/* 조선·미사일 등 성숙 방산 프라임 — 코어 랭킹·포트 book(top) 제외 */
const PF_CORE_BOOK_BLOCK=new Set(['hii','lmt','gd','rtx']);
/* 봇 판정 ↔ 대시보드 칸 (2026-10-16 통일 규칙, 봇 스킬과 같은 표).
   MONOPOLY: 확신 ≥80 · 독점·시스템·내구성 확인 · PASS → 코어
   CONTENDER: 55~80, 또는 45~55 플랫폼(시스템·독점 확인) → 성장 · 45~55 그 밖 → 옵션
   COMPETITOR: 45 미만 또는 FAIL → 담지 않음
   NOT ENOUGH DATA: 9축 중 확인·부분확인 4축 미만 → 관찰 */
const VERDICT_LAB={MONOPOLY:'MONOPOLY',CONTENDER:'CONTENDER',COMPETITOR:'COMPETITOR',NED:'NOT ENOUGH DATA'};
function verdictOf(d){
  if(!d||d.isHub)return null;
  const E=evOf(d),f=finalScore(d),g=proofGateOf(d);
  if(!E||!f)return {id:'NED',lab:VERDICT_LAB.NED,tier:'wait'};
  const keys=AX.filter(a=>WT[a.k]).map(a=>a.k);
  const known=keys.filter(k=>E[k]&&(E[k].st==='확인'||E[k].st==='부분확인')).length;
  if(known<4)return {id:'NED',lab:VERDICT_LAB.NED,tier:'wait',v:f.v};
  const full=k=>E[k]&&E[k].st==='확인',sc=f.v,gid=g?g.id:'NONE';
  if(gid==='FAIL'||sc<45)return {id:'COMPETITOR',lab:VERDICT_LAB.COMPETITOR,tier:null,v:sc};
  if(sc>=80&&full('mono')&&full('sos')&&full('dur')&&gid==='PASS')return {id:'MONOPOLY',lab:VERDICT_LAB.MONOPOLY,tier:'top',v:sc};
  if(sc>=55||(full('sos')&&full('mono')))return {id:'CONTENDER',lab:VERDICT_LAB.CONTENDER,tier:'more',platform:sc<55,v:sc};
  return {id:'CONTENDER',lab:VERDICT_LAB.CONTENDER,tier:'wait',v:sc};
}
function bandOf(d){
  if(!d||d.isHub)return null;
  if(d._bd)return d._bd;
  let id='wait',why='근거 부족';
  const e=evInfo(d),f=finalScore(d);
  const op=oppOf(d);
  if(op)return d._bd={id:'wait',lab:BAND_LAB.wait,why:'대립 관계 · '+op.who+' 반대편',opp:true};
  /* 관찰(리포트 st=none 등)은 위성에 두고 접기 UI를 유지. 점수가 보이면 why에 '점수 없음'을 쓰지 않음 */
  if(isObserveCo(d)){
    if(e&&f){
      const cov=e.philosophyCoverage!=null?e.philosophyCoverage:0;
      if(cov<BAND.COV)why=`근거 부족 · 확인 범위 ${Math.round(cov*100)}%`;
      else if(e.conf<BAND.M)why=`근거 부족 · 확인 ${e.conf}/9`;
      else why=`근거 부족 · 확인 ${e.conf}/9 · 확인 범위 ${Math.round(cov*100)}%`;
    }else if(!f)why='점수 미산정';
    return d._bd={id:'wait',lab:BAND_LAB.wait,why};
  }
  if(e&&f){
    const cov=e.philosophyCoverage!=null?e.philosophyCoverage:0,sc=Math.round(f.v);
    /* 구간 판정은 점수 구간 하한으로 한다(위 BAND 주석). 하한 = 철학 구간 하한 × 증명 배수. */
    const iv=philInterval(d),mult=f.gate?f.gate.mult:1;
    const scLo=iv?Math.round(iv.mn*mult):sc;
    if(cov<BAND.COV)why=`근거 부족 · 확인 범위 ${Math.round(cov*100)}%`;
    else if(e.conf<BAND.M)why=`근거 부족 · 확인 ${e.conf}/9`;
    else if(e.conf>=BAND.N&&scLo>=BAND.S){
      if(PF_CORE_BOOK_BLOCK.has(d.id)){id='more';why=`확인 ${e.conf}/9 · 점수 ${sc}(하한 ${scLo}) · ${BAND_LAB.more}(성숙 방산)`}
      else{id='top';why=`확인 ${e.conf}/9 · 점수 ${sc}(하한 ${scLo})`}
    }
    else if(e.conf>=BAND.M&&scLo>=BAND.O){id='more';why=`확인 ${e.conf}/9 · 점수 ${sc}(하한 ${scLo}) · 하한 ${BAND.S} 이상이면 ${BAND_LAB.top}`}
    else{why=`근거 부족 · 확인 ${e.conf}/9 · 점수 ${sc}(하한 ${scLo}) · 하한 ${BAND.O} 이상이면 ${BAND_LAB.more}`}
  }else if(!f){
    why='점수 미산정';
  }
  return d._bd={id,lab:BAND_LAB[id],why};
}
/* 순위권(=상위+근거 더 필요) 여부. 점수가 매겨지는 대상 */
function evalReady(d){const b=bandOf(d);return !!b&&b.id!=='wait'}
function bandGroups(rows){
  const out=[];let cur=null;
  rows.forEach(o=>{
    const v=rankNum(o);
    if(!cur||cur.top-v>BAND.G+1e-9){cur={top:v,bottom:v,rows:[]};out.push(cur)}
    cur.rows.push(o);cur.bottom=Math.min(cur.bottom,v);
  });
  return out;
}
function rankBands(pool){
  pool=pool||rankPool();
  const top=[],more=[],wait=[];
  pool.forEach(o=>{const b=bandOf(o);if(b)(b.id==='top'?top:b.id==='more'?more:wait).push(o)});
  const byV=(a,b)=>tieRank(a,b)||covNum(b)-covNum(a)||scNum(b)-scNum(a);
  top.sort(byV);more.sort(byV);wait.sort(waitCmp);
  return {top,more,wait,topG:bandGroups(top),moreG:bandGroups(more)};
}
function convictionOf(d){
  if(!d||d.isHub)return null;
  if(d._cv)return d._cv;
  const e=evInfo(d),f=finalScore(d),g=proofGateOf(d),band=philInterval(d);
  const net=f?f.net:0,thesis=f?f.thesis:0,conf=e?e.conf:0;
  let tiers=[];
  try{const pt=typeof portTier==='function'?portTier(d):null;tiers=pt&&pt.tiers?pt.tiers:[]}catch(_e){tiers=[]}
  const c5=typeof candidate5==='function'?candidate5(d):null;
  const gem=(c5&&c5.kind==='cand')||tiers.includes('anchor');
  let id='wait',why='';
  /* discoveryTier/leapGate 비호출(순환 방지). SECRET hold≠회사 전체 관찰. */
  if(isObserveCo(d)){id='observe';const bd=bandOf(d);why=f?(bd&&bd.why||'근거 부족')+' · 리포트 총점 없음':'점수 미산정'}
  else if(!evalReady(d)){id='wait';why=`확인 ${conf}/9 · 확인 범위 ${e?Math.round(e.philosophyCoverage*100):0}% · 근거 더 필요`}
  else if(gem){id='anchor';why=c5&&c5.kind==='cand'?'후보 5/5 · 이미 빛나는 자리':'핵심 기반 증명 단계'}
  else if(g&&(g.id==='PASS'||g.id==='WEAK')&&net>=40&&thesis>=45){id='ready';why=`철학 ${Math.round(thesis)} · 증명 ${g.lab} · 연결 ${Math.round(net)}`}
  else{id='fit';why=`철학 적합 · 확인 ${conf}/9 · 증명 ${g?g.lab:'—'} · 연결 ${Math.round(net)} · 확신 축적 중`}
  return d._cv={
    id,lab:CV_LAB[id],color:CV_COL[id],why,
    ready:evalReady(d),thesis,net,proof:f?f.proof:null,
    gate:g,band,conf,cov:e?e.philosophyCoverage:0
  };
}
const gateNum=o=>{const g=proofGateOf(o);return g?GATE_ORD[g.id]||0:0};
const cvTag=cv=>{
  if(!cv)return '';
  return `<span class="cvchip cv-${cv.id}" style="--c:${cv.color}" title="${esc(cv.why)}">${esc(cv.lab)}</span>`;
};
const gateChip=g=>{
  if(!g)return '<span class="gatechip gate-NONE">—</span>';
  const col=GATE_COL[g.id]||GATE_COL.NONE;
  return `<span class="gatechip gate-${g.id}" style="--c:${col}" title="${esc(g.why)}">${esc(g.lab)}</span>`;
};

/* ---------- Discovery Score · Score Lane (Final과 합치지 않음 · 투자 추천 아님) ----------
   Discovery = 추가 조사 가치. 철학·네트워크 강하고 증명이 비거나 얇을 때 HIGH.
   Lane = 핵심 / 부상 / 검증 / 주시 (id는 core/emerging/proven/watch). */
const DISC_KO={HIGH:'높음',MED:'중간',LOW:'낮음',NONE:'없음'};
function discKo(band){return DISC_KO[band]||band||'—'}
function discoveryScore(d){
  if(d.isHub)return null;
  if(d._disc)return d._disc;
  const f=finalScore(d),e=evInfo(d),net=netCoreScore(d),sm=secretMeta(d.id);
  if(!f)return d._disc={v:null,band:'NONE',why:'점수 없음'};
  const phil=f.phil,proof=f.proof,nv=f.net;
  const cov=e?e.philosophyCoverage:0;
  const pCov=f.proofCoverage!=null?f.proofCoverage:(proof==null?0:1);
  const secretEdge=(sm.recognition==='under_recognized'||sm.recognition==='partially_recognized')&&sm.hasEvidence;
  let v=0;
  v+=Math.min(40,phil*0.4);
  v+=Math.min(30,nv*0.3);
  if(secretEdge)v+=12;
  else if(sm.recognition==='under_recognized')v+=4;
  v+=Math.min(10,cov*10);
  /* 증명 공백·얇음이 조사 트리거 · 이미 증명된 코어는 Discovery에서 내림 */
  if(proof==null)v+=14;
  else if(proof<40)v+=12;
  else if(proof<50)v+=6;
  else if(proof>=55)v-=22; /* 증명 충분 → 조사 후보 아님 */
  else v-=8;
  v=Math.max(0,Math.min(100,v));
  const band=v>=70?'HIGH':v>=50?'MED':v>=30?'LOW':'NONE';
  const why=`철학 ${Math.round(phil)} · 네트워크 ${Math.round(nv)} · 증명 ${proof==null?'미수집':Math.round(proof)} · philCov ${(cov*100).toFixed(0)}% · secret ${sm.recognition}`;
  return d._disc={v,band,why,philosophyCoverage:cov,proofCoverage:pCov};
}
function scoreLane(d){
  if(d.isHub)return null;
  if(d._lane)return d._lane;
  /* isObserve와 동일 조건 · 호이스팅/테스트 절단 시에도 동작 */
  if(!d||d.st==='none'||(typeof isUnscoredBio==='function'&&isUnscoredBio(d)))
    return d._lane={id:'watch',lab:'주시',why:'관찰·총점 미산정 · 정보 부족≠불리'};
  const f=finalScore(d),e=evInfo(d),pr=proofScore(d);
  if(!f)return d._lane={id:'watch',lab:'주시',why:'점수 없음'};
  const phil=f.phil,proof=f.proof,nv=f.net,thin=!!(e&&e.thin);
  const cov=e?e.philosophyCoverage:0;
  if(thin||cov<0.35)return d._lane={id:'watch',lab:'주시',why:`근거/확인 범위 부족 · conf ${e?e.conf:0}/9 · cov ${(cov*100).toFixed(0)}%`};
  if(f.legacy>=70&&proof!=null&&proof>=50&&nv>=70&&!thin)
    return d._lane={id:'core',lab:'핵심',why:`종합 ${Math.round(f.legacy)} · 증명 ${Math.round(proof)} · 연결 ${Math.round(nv)} · 근거 충분`};
  if(phil>=65&&nv>=60&&(proof==null||proof<50))
    return d._lane={id:'emerging',lab:'부상',why:`철학 ${Math.round(phil)} · 연결 ${Math.round(nv)} · 증명 ${proof==null?'미수집':Math.round(proof)} (조사 후보)`};
  if(proof!=null&&proof>=55&&(phil<65||nv<60))
    return d._lane={id:'proven',lab:'검증',why:`증명 ${Math.round(proof)} · 철학·연결은 상대적으로 약함`};
  return d._lane={id:'watch',lab:'주시',why:'조건 미충족 · 추가 조사'};
}

/* ---------- 포트폴리오 유형 증명 단계 (다중 가능)
   FF·a16z·8VC·Baillie의 “거대기업 선정” 필터 → 핵심 기반 / 성장 중 / 숨은 후보.
   레이어 겹침 정상: portTiers[]로 복수 배지. portTier()는 우선순위(핵심 기반>성장 중>숨은 후보) primary.
   핵심 기반: mono·sos는 확인 필수(부분만으로는 불가에 가깝게), lead는 부분+. */
const PORT=themed(()=>({
  anchor:{id:'anchor',lab:'핵심 기반',cls:'ok',color:LT(C('n1'),K('#34D399')),hint:'이미 독점·시스템 위치가 굳은 핵심 기업'},
  build:{id:'build',lab:'성장 중',cls:'blue',color:LT(C('n2'),K('#60A5FA')),hint:'새 질서를 만드는 중인 기업'},
  secret:{id:'secret',lab:'숨은 후보',cls:'gold',color:LT(C('n2'),K('#F5C542')),hint:'시장이 아직 모르는 숨은 가설'},
  none:{id:'none',lab:'미분류',cls:'unv',color:LT(C('n3'),K('#8792A6')),hint:'아직 어느 유형에도 해당하지 않음 · 지켜보는 중'}
}));
const axPart=E=>k=>{const s=E[k]&&E[k].st;return s==='확인'||s==='부분확인'};
const axFull=E=>k=>E[k]&&E[k].st==='확인';
function portTiers(d){
  if(d.isHub)return [];
  const E=evOf(d);if(!E)return [];
  const e=evInfo(d),f=finalScore(d),pr=proofScore(d);
  const ok=axPart(E),full=axFull(E);
  const fin=pr&&pr.axes&&pr.axes.fin,gr=pr&&pr.axes&&pr.axes.growth,val=pr&&pr.axes&&pr.axes.val;
  const badFin=!!(fin&&fin.v<=1);
  const phil=f?f.phil:-1,proof=f&&f.proof!=null?f.proof:null;
  const conf=e?e.conf:0,part=e?e.part:0;
  const out=[];

  /* 핵심 기반 · mono·sos 확인 + lead 부분+ · 증명≥45 · 희석 재앙 제외 */
  const corePhil=full('mono')&&full('sos')&&ok('lead');
  const coreProof=pr&&!pr.thin&&proof!=null&&proof>=45&&!badFin;
  const coreScore=(phil>=50&&(proof==null||proof>=40))||(phil>=45&&proof!=null&&proof>=55);
  if(corePhil&&coreProof&&conf>=4&&coreScore){
    const hits=['독점','시스템 핵심도'].filter((_,i)=>full(['mono','sos'][i])).concat(ok('lead')&&!full('lead')?['리더(부분)']:full('lead')?['리더']:[]);
    out.push({...PORT.anchor,why:'독점·시스템 핵심도가 확인되고 리더도 어느 정도 확인 · 증명 점수 45 이상 · 확인 4/9 이상 · 희석 위험 없음',hits});
  }

  /* 성장 중 · a16z: 플랫폼·국방 수요·스케일 */
  const gAxes=['sos','para','network','ai'].filter(ok).length;
  const gSignal=(gr&&gr.v>=5)||(val&&val.v>=6)||full('para');
  if(gAxes>=2&&gSignal&&!badFin&&conf>=3&&phil>=30){
    const hits=[['sos','시스템 핵심도'],['para','새 패러다임'],['network','네트워크'],['ai','AI']].filter(x=>ok(x[0])).map(x=>x[1]);
    if(gr&&gr.v>=5)hits.push('성장');
    if(val&&val.v>=6)hits.push('가치평가');
    out.push({...PORT.build,why:'시스템 핵심도·새 패러다임·네트워크·AI 중 2개 이상 + 성장·패러다임 신호 · 확인 3/9 이상',hits});
  }

  /* 숨은 후보 · claim/mixed 또는 early·para · critique≠철학 가점 · late 제외 */
  const Pk=(typeof PARA!=='undefined'&&PARA[d.id]||{}).k;
  const early=Pk==='early', listed=isListedCo(d);
  const sm=E.secret&&E.secret.meta||secretMeta(d.id);
  const claimOk=sm.claim==='확인'||sm.claim==='부분확인';
  const secretOpp=claimOk; /* critique-only(claim 불리)는 기회 아님 */
  const paraEdge=full('para')&&(early||!listed);
  const moonEdge=secretOpp||paraEdge||(full('para')&&early)||(sm.claim==='확인');
  const moonAmb=ok('mono')||ok('sos')||ok('para');
  const thinOk=!pr||pr.thin||proof==null;
  const moonProofOk=thinOk||secretOpp;
  const dilOk=!badFin||secretOpp;
  if(moonEdge&&moonAmb&&dilOk&&moonProofOk&&(conf+part)>=2&&Pk!=='late'){
    const hits=[];
    if(sm.claim==='확인')hits.push('숨은 가설 확인');
    else if(sm.claim==='부분확인')hits.push('조건부 숨은 가설');
    if(sm.kind==='critique')hits.push('비판이 맞음 → 초기·새 패러다임 후보만');
    if(ok('para'))hits.push(full('para')?'새 패러다임':'새 패러다임(부분)');
    if(ok('mono'))hits.push('독점');
    if(ok('sos'))hits.push('시스템 핵심도');
    if(early)hits.push('초기 단계');
    if(!listed)hits.push('비상장');
    if(badFin&&secretOpp)hits.push('희석 우려가 있으나 숨은 기회');
    out.push({...PORT.secret,why:'숨은 가설이 있거나 초기·새 패러다임 후보 · 이미 늦은 기업은 제외 · 비판은 가점이 아님',hits});
  }
  return out;
}
function portTier(d){
  if(d.isHub)return null;
  const all=portTiers(d);
  if(!all.length){
    const E=evOf(d),pr=proofScore(d),e=evInfo(d);
    const sm=E&&E.secret&&E.secret.meta||secretMeta(d.id);
    const claimOk=sm&&(sm.claim==='확인'||sm.claim==='부분확인');
    const badFin=!!(pr&&pr.axes&&pr.axes.fin&&pr.axes.fin.v<=1);
    const conf=e?e.conf:0;
    return {...PORT.none,why:badFin&&!claimOk?'재무·희석 문제로 제외(숨은 가설도 없음)':conf<2?'근거 너무 얇음':'핵심 기반·성장 중·숨은 후보 어느 조건도 아직 충족하지 못함',hits:[],all:[],tiers:[]};
  }
  const order={anchor:0,build:1,secret:2};
  const primary=all.slice().sort((a,b)=>(order[a.id]??9)-(order[b.id]??9))[0];
  return {...primary,all,tiers:all.map(t=>t.id)};
}
const portTag=t=>t&&t.id!=='none'?`<span class="tag ${t.cls}" title="${esc(t.hint)} · ${esc(t.why)}">${esc(t.lab)}</span>`:'';
const portTags=d=>{
  const t=portTier(d);if(!t)return '';
  const list=t.all&&t.all.length?t.all:[t.id!=='none'?t:null].filter(Boolean);
  return list.map(portTag).join('');
};

/* ---------- 다섯 조건 후보 (overview 문장 코드화 · 최종 점수와 별개)
   핵심 노드 · 해자 · 창업자 · 검증자 · 미래 미반영. 5/5=후보 · 4/5=유력 */
function candidate5(d){
  if(d.isHub)return null;
  const E=evOf(d);if(!E)return null;
  const sm=E.secret&&E.secret.meta||secretMeta(d.id);
  const pr=proofScore(d);
  const role=sosRole(d);
  const hubNear=(peopleOf(d).direct||[]).length>0;
  const part=st=>st==='확인'||st==='부분확인';
  const checks={
    node:{ok:role==='core'||role==='strong'||hubNear,lab:'핵심 노드',st:role==='core'||role==='strong'?'확인':hubNear?'부분확인':'미확인'},
    moat:{ok:part(E.mono.st),lab:'해자',st:E.mono.st},
    founder:{ok:part(E.lead.st),lab:'창업자',st:E.lead.st},
    verifier:{ok:(pr&&!pr.thin&&pr.v!=null)||part(E.gov.st),lab:'검증자',st:pr&&!pr.thin?'확인':E.gov.st},
    future:{ok:part(sm.claim)||(sm.screen==='in'&&part(E.secret.st)),lab:'미래 미반영',st:sm.screen==='out'||sm.screen==='hold'?'스크린 밖':sm.claim}
  };
  const n=Object.values(checks).filter(c=>c.ok).length;
  return {n,checks,kind:n>=5?'cand':n===4?'near':'no',lab:n>=5?'후보':n===4?'유력':n+'/5'};
}
const candTag=c=>{
  if(!c||c.kind==='no')return '';
  const col=c.kind==='cand'?LT(C('acc'),K('#34D399')):LT(C('n2'),K('#FBBF24'));
  return `<span class="tag" style="border-color:${col}66;color:${col}" title="다섯 조건 ${c.n}/5">${esc(c.lab)}</span>`;
};

/* ---------- 발견 레이어: 보석 · 원석 · 미발견
   기존 증명 단계만 묶음. 리포트 sc·최종 점수 변경 없음. 겹치면 보석 > 원석 > 미발견. */
const DISC=themed(()=>({
  gem:{id:'gem',lab:'보석',cls:'gem',color:LT(C('acc'),K('#F5C542')),hint:'이미 빛나는 핵심 · 후보 5/5 또는 핵심 기반'},
  rough:{id:'rough',lab:'원석',cls:'rough',color:LT(C('accs'),K('#FBBF24')),hint:'곧 크게 성장할 수 있는 후보 · 초기 단계·숨은 가설·유력 후보'},
  fog:{id:'fog',lab:'미발견',cls:'fog',color:LT(C('n3'),K('#94A3B8')),hint:'점수 미산정 · 숨은 가설 분석 보류 · 근거 부족'}
}));
const isBioObs=o=>o&&(o.cat==='bio'||o.id==='hims'||o.id==='naut');
const isUnscoredBio=o=>isBioObs(o)&&(o.st==='none'||o.sc==null);
/* 상장: 티커가 있고 비상장이 아님. SpaceX는 2026-06 Nasdaq 상장(SPCX · SEC 424B4 2026-06-12, CIK 1181412). */
function isListedCo(o){
  if(!o||o.isHub)return false;
  const tk=String(o.tk||'').replace(/ ·.*/,'').trim();
  if(!tk||tk==='비상장'||/^—$/.test(tk))return false;
  return true;
}
/* 선점·포트 초점: 미국 시장 상장만. .KS/.T(한국·일본)는 네트워크·랭킹에는 남기되 배분·선점 덱에서는 제외.
   테제: AI 시대 선두는 미국 네트워크, 유럽 지연·중국 추격 · 한국 OEM·공급망은 연결 조사용. */
function isUsMarketCo(o){
  if(!isListedCo(o))return false;
  const px=String(o.px||'');
  if(/\.KS$|\.T$/i.test(px))return false;
  return true;
}
function leapKrLike(o){
  const px=String(o&&o.px||''),tk=String(o&&o.tk||'');
  return /\.KS$|\.T$/i.test(px)||/\.KS$|\.T$/i.test(tk);
}
/* 선점 시장: 미국 상장 + 비상장. 한국·일본 상장은 랭킹만. 포트 배분은 isUsMarketCo(상장만). */
function leapMarketOk(o){
  if(!o||o.isHub||isUnscoredBio(o)||isInstitution(o))return false;
  if(leapKrLike(o))return false;
  return true;
}
/* 선점 자격 두 갈래(합산 아님). 할인·저가 사냥 아님. 핵심 기반·비판 확정 제외.
   작을 때(비상장 연결)도 후보. 커져 핵심 기반이 되면 랭킹만.
   대상 = 4인·4운용사 네트워크에 닿는 곳. 요청 종목은 그래프 밖이어도 같다.
   망 = 네트워크 근접 ∧ (초기|숨은 가설|유력|시스템 핵심) ∧ 철학 흔적. late는 망에서 제외.
   층 = 병목 층 자리 ∧ 선행 공시(LEAP_THEN: 설계·물량·가격·설비). 요청 종목은 연결 없이도 됨.
   이미 커진 매출 공시(AIACC·성장 축)만으로는 층 자격이 없다.
   LIVE 역규칙: 선행은 있으나 성장·매출 급등이 이미 확인되면 층 선점에서 내린다(역사 asOf는 유지).
   경보 띠는 점수에 쓰지 않는다. */
function leapLayerKey(o){
  const t=typeof ECO_TAG!=='undefined'&&ECO_TAG[o.id];
  if(!t||!t.l||t.role==='customer')return null;
  return t.l;
}
function leapLayerName(k){
  const L=(typeof ECO_LAYERS!=='undefined'?ECO_LAYERS:[]).find(x=>x.k===k);
  return L?L.n:k;
}
/* 병목 층: 전력·칩·메모리·광·데이터센터·장비·파운드리. 응용·모델은 연결 트랙. */
function leapBottleneck(k){return ['power','chip','mem','net','dc','equip','fab'].includes(k)}
function leapDated(when,asOf){if(!asOf)return true;if(!when)return false;return when<=asOf}
const LEAD_LAB={design:'설계에 들어감',lock:'물량이 먼저 잠김',price:'가격을 올리기 시작',capex:'설비를 먼저 늘림'}
function leapLeadOk(o,asOf){
  const rows=(typeof LEAP_THEN!=='undefined'&&LEAP_THEN[o.id])||[];
  const part=st=>st==='확인'||st==='부분확인';
  const hit=rows.filter(r=>part(r.st)&&leapDated(r.when,asOf)).sort((a,b)=>a.when<b.when?-1:1)[0];
  return hit?{st:hit.st,k:hit.k,when:hit.when,t:hit.t}:null;
}
function leapGrowthOk(o,asOf){
  const E=evOf(o),part=st=>st==='확인'||st==='부분확인';
  const A=typeof AIACC!=='undefined'&&AIACC[o.id];
  /* 시점 되감기: 그 날짜 이후 매출 공시는 아직 없는 것으로 본다. */
  if(E&&E.ai&&part(E.ai.st)&&leapDated(A&&A.when,asOf))return {st:E.ai.st,k:'ai',when:A&&A.when};
  if(asOf)return null;
  const g=growthAxis(o);
  if(g&&g.v>=4)return {st:g.v>=7?'확인':'부분확인',k:'growth'};
  return null;
}
function leapLayerGate(o,asOf){
  const k=o&&leapLayerKey(o);
  const ld=leapLeadOk(o,asOf);
  /* 시세·숫자가 커진 뒤 공시가 아니라, 그보다 앞선 병목 공시만 층 자격. */
  if(!(k&&leapBottleneck(k)&&ld))return false;
  /* LIVE 선점(asOf 없음): 선행 뒤 성장·매출 급등이 이미 확인되면 층으로 들이지 않음.
     역사 asOf(leapThen)는 leapGrowthOk가 이후 공시를 무시하므로 그대로 통과. */
  if(!asOf){
    const gr=leapGrowthOk(o);
    const g=growthAxis(o);
    /* AIACC st=확인 또는 성장축 매출 급등(v≥7→확인). AIACC 부분확인에 가려져도 급등이면 제외. */
    const grown=(gr&&gr.st==='확인')||(g&&g.v>=7);
    if(grown){
      const gWhen=gr&&gr.when;
      /* 둘 다 날짜 있으면 성장이 선행보다 늦을 때만 제외(동시·이전이면 공정). when 없으면 확인만으로 제외. */
      if(!gWhen||!ld.when||gWhen>ld.when)return false;
    }
  }
  return true;
}
function leapNetGate(o){
  const sm=secretMeta(o.id);
  const Pk=(typeof PARA!=='undefined'&&PARA[o.id]||{}).k;
  const claimOk=sm.claim==='확인'||sm.claim==='부분확인';
  const early=Pk==='early';
  const c5=candidate5(o);
  const cand=c5&&c5.kind==='near';
  const role=sosRole(o);
  const sosOk=role==='core'||role==='strong';
  const net=netCoreScore(o);
  const hubNear=(peopleOf(o).direct||[]).length>0;
  const netOk=(net&&net.v>=35)||sosOk||hubNear;
  const signal=early||claimOk||cand||sosOk;
  const e=evInfo(o);
  const philTrace=!!(e&&(e.conf>=1||e.part>=1||claimOk||early));
  return netOk&&signal&&philTrace;
}
function leapGate(o){
  if(!leapMarketOk(o)||!investWatch(o))return false;
  if(oppOf(o))return false;
  const sm=secretMeta(o.id);
  if(sm.kind==='critique'||sm.claim==='불리')return false;
  const c5=candidate5(o);
  const t=portTier(o);
  /* 후보 5/5·핵심 기반은 선점 아님 · 랭킹에 남김 · convictionOf 호출 금지(discoveryTier↔순환) */
  if((c5&&c5.kind==='cand')||(t&&t.tiers&&t.tiers.includes('anchor')))return false;
  if(leapLayerGate(o))return true;
  const Pk=(typeof PARA!=='undefined'&&PARA[o.id]||{}).k;
  if(Pk==='late')return false;
  return leapNetGate(o);
}
/* 그 날짜에 선행 공시가 나와 있었으면 선점이 잡았는지. 그 뒤의 매출 공시는 아직 없는 것으로 본다. */
function leapThen(o,asOf){
  if(!leapMarketOk(o)||!investWatch(o))return false;
  if(oppOf(o))return false;
  const sm=secretMeta(o.id);
  if(sm.kind==='critique'||sm.claim==='불리')return false;
  const c5=candidate5(o);
  const t=portTier(o);
  if((c5&&c5.kind==='cand')||(t&&t.tiers&&t.tiers.includes('anchor')))return false;
  return leapLayerGate(o,asOf);
}
function netOpenRows(o){return (typeof NET_OPEN!=='undefined'&&o&&NET_OPEN[o.id])||[]}
function netOpenOk(o,hub,asOf){
  const part=st=>st==='확인'||st==='부분확인';
  const hit=netOpenRows(o).filter(r=>part(r.st)&&(!hub||r.hub===hub)&&leapDated(r.when,asOf)).sort((a,b)=>a.when<b.when?-1:1)[0];
  return hit||null;
}
function netOpenAt(hub,asOf){
  return CO.filter(o=>!o.isHub&&netOpenOk(o,hub,asOf)).map(o=>o.id);
}
function leapTrack(o){
  if(!leapGate(o))return null;
  const layer=leapLayerGate(o),net=leapNetGate(o);
  const gr=leapGrowthOk(o),ld=leapLeadOk(o);
  /* 성장 확인으로 층이 닫히면 연결만 남김. layer+growth만으로 both 아님. */
  if(layer&&net)return 'both';
  if(layer)return (ld&&!gr)?'lead':'layer';
  return 'net';
}
function discoveryTier(d){
  if(!d||d.isHub)return null;
  const c5=candidate5(d);
  const t=portTier(d);
  const tiers=t&&t.tiers?t.tiers:[];
  if((c5&&c5.kind==='cand')||tiers.includes('anchor'))
    return {...DISC.gem,why:c5&&c5.kind==='cand'?'다섯 조건 후보 5/5':('핵심 기반'+(c5&&c5.kind==='near'?' · 유력':''))};
  if((c5&&c5.kind==='near')||tiers.includes('secret')||leapGate(d)){
    const bits=[];
    if(c5&&c5.kind==='near')bits.push('유력 4/5');
    if(tiers.includes('secret'))bits.push('숨은 후보');
    if(leapGate(d))bits.push('선점 증명 단계');
    return {...DISC.rough,why:bits.join(' · ')};
  }
  const sm=secretMeta(d.id);
  if(d.sc==null||d.st==='none'||sm.screen==='hold'||isUnscoredBio(d))
    return {...DISC.fog,why:sm.screen==='hold'?'숨은 가설 분석 보류':(d.sc==null||d.st==='none'?'점수 미산정':'점수 없음')};
  return null;
}
const discTag=t=>{
  if(!t)return '';
  return `<span class="tag ${t.cls}" style="border-color:${t.color}66;color:${t.color}" title="${esc(t.hint)} · ${esc(t.why||'')}">${esc(t.lab)}</span>`;
};

/* 선점 점수: 연결 트랙 + 층 성장 트랙. 합산 최종점수 아님. 52주 할인·저가 없음. */
function leapWhy(o){
  const bits=[];
  const sm=secretMeta(o.id);
  const c5=candidate5(o);
  const Pk=(typeof PARA!=='undefined'&&PARA[o.id]||{}).k;
  const disc=discoveryTier(o);
  const role=sosRole(o);
  const E=evOf(o);
  const tr=leapTrack(o);
  const lyr=leapLayerKey(o),gr=leapGrowthOk(o),ld=leapLeadOk(o);
  if(disc)bits.push(disc.lab);
  if(tr==='layer'||tr==='both'||tr==='lead'){
    if(lyr)bits.push(leapLayerName(lyr)+' 자리');
    if(ld)bits.push(LEAD_LAB[ld.k]||'매출이 늘기 전');
    if(gr&&gr.k==='ai')bits.push('AI로 매출이 늘음');
    else if(gr&&gr.k==='growth')bits.push('매출이 늘음');
  }
  if(!isListedCo(o))bits.push('비상장');
  if(Pk==='early')bits.push('초기 단계 · 질서 형성 전');
  if(sm.claim==='확인')bits.push('숨은 가설 확인');
  else if(sm.claim==='부분확인')bits.push('숨은 가설 일부');
  if(c5&&c5.kind==='cand')bits.push('후보 5/5');
  else if(c5&&c5.kind==='near')bits.push('유력 4/5');
  if(role==='core')bits.push('시스템 핵심');
  else if(role==='strong')bits.push('시스템 강');
  if(E&&(tr==='net'||tr==='both')){
    if(E.network&&(E.network.st==='확인'||E.network.st==='부분확인'))bits.push('네트워크');
    if(E.mono&&(E.mono.st==='확인'||E.mono.st==='부분확인'))bits.push('독점');
    if(E.para&&(E.para.st==='확인'||E.para.st==='부분확인'))bits.push('판이 바뀜');
  }
  return bits.length?bits.join(' · '):'성장 후보';
}
function leapAxisBonus(E,k,full,half){
  if(!E||!E[k])return 0;
  if(E[k].st==='확인')return full;
  if(E[k].st==='부분확인')return half;
  return 0;
}
function leapScore(o){
  let s=0;
  const sm=secretMeta(o.id);
  const c5=candidate5(o);
  const Pk=(typeof PARA!=='undefined'&&PARA[o.id]||{}).k;
  const f=finalScore(o);
  const pr=proofScore(o);
  const role=sosRole(o);
  const E=evOf(o);
  const t=portTier(o);
  const g=proofGateOf(o);
  const e=evInfo(o);
  /* 선점 UX: 미반영 신호 → 철학 근거 → 네트워크 근접 (합산 최종점수 아님) */
  if(Pk==='early')s+=32;
  if(sm.claim==='확인')s+=30;else if(sm.claim==='부분확인')s+=16;
  if(c5&&c5.kind==='cand')s+=18;else if(c5&&c5.kind==='near')s+=10;
  if(role==='core')s+=18;else if(role==='strong')s+=12;
  if(f&&f.net>0)s+=Math.min(22,f.net/4.5);
  if(f&&f.thesis>0)s+=Math.min(18,f.thesis/6);
  if(e)s+=Math.min(10,e.conf*2.5);
  s+=leapAxisBonus(E,'mono',8,4);
  s+=leapAxisBonus(E,'sos',6,3);
  s+=leapAxisBonus(E,'para',6,3);
  s+=leapAxisBonus(E,'lead',5,2);
  if(g&&g.id==='PASS')s+=8;else if(g&&g.id==='WEAK')s+=4;
  else if(g&&g.id==='FAIL')s-=12;
  if(pr&&pr.thin)s-=4;
  if(t&&t.tiers){
    if(t.tiers.includes('secret'))s+=8;
    else if(t.tiers.includes('build'))s+=5;
  }
  if(sm.kind==='critique'||sm.claim==='불리')s-=35;
  const lyr=leapLayerKey(o),gr=leapGrowthOk(o),ld=leapLeadOk(o);
  if(lyr&&leapBottleneck(lyr)&&ld){
    s+=ld.st==='확인'?22:14;
    s+=14;
    if(ld.k==='design'||ld.k==='lock')s+=8;
    else if(ld.k==='price'||ld.k==='capex')s+=6;
    /* 뒤늦게 커진 숫자는 확인일 뿐, 선행보다 작게. */
    if(gr)s+=gr.st==='확인'?6:3;
    if(!leapNetGate(o))s+=18;
  }
  return s;
}
function leapPool(){
  const cmp=(a,b)=>b.sc-a.sc||(b.f?b.f.thesis:0)-(a.f?a.f.thesis:0)||(b.f?b.f.net:0)-(a.f?a.f.net:0);
  /* 이름·층 좌석 할당 없음. leapGate·leapScore 순으로 상위 14.
     메모리·DC·비상장도 규칙·근거로만 들어오고, 마이크론·샌디스크·네비우스 이름을 박지 않는다. */
  return CO.filter(o=>leapGate(o))
    .map(o=>({o,sc:leapScore(o),f:finalScore(o),c5:candidate5(o),disc:discoveryTier(o),cv:convictionOf(o),g:proofGateOf(o),why:leapWhy(o),track:leapTrack(o)}))
    .sort(cmp)
    .slice(0,14);
}

/* ---------- 근거 반영 점수 (v6)
 근거 반영 점수 = 확인한 철학축 가중합(확인 1 · 부분확인 .5 · 불리 0) ÷ 확인한 축 가중치합 × 100 · 미확인은 평균에서 제외.
 근거 완성도 = '확인' 축 수 N/9. N<4 → 근거 부족(순위에는 남고 배지만 단다. 노드만 작고 점선). */
const EVMIN=4;
function evInfo(o){
  if(o._ei)return o._ei;const E=evOf(o);if(!E)return null;
  let tw=0,sum=0,conf=0,part=0,unk=0,bad=0,coverW=0;
  /* 9축 전부 센다(2026-12-10부터 정부·산업 검증도 가중 5).
     비밀 축 스크린 밖·보류는 평균에서 제외. 미확인 축도 평균에서 제외(전에는 0점으로 평균에 포함).
     '채운 칸'은 확인·부분·불리 + 리더 0점(근거를 본 0점). v=확인한 축의 가중 평균. */
  AX.forEach(a=>{
    const w=WT[a.k];if(!w)return;
    let s;
    if(a.k==='secret'){
      const sm=E.secret&&E.secret.meta||secretMeta(o.id);
      if(sm.screen==='out'||sm.screen==='hold')return;
      s=sm.claim||E.secret.st;
    }else s=E[a.k].st;
    tw+=w;sum+=w*(SCV[s]||0);
    /* 리더 0점 규칙: 근거는 본 칸(채운 칸) · 점수만 0 */
    if(a.k==='lead'&&E.lead&&E.lead.zero){coverW+=w;return}
    if(s==='확인')conf++;else if(s==='부분확인')part++;else if(s==='미확인')unk++;else if(s==='불리')bad++;
    if(s==='확인'||s==='부분확인'||s==='불리')coverW+=w;
  });
  /* philosophyCoverage: 채운(확인·부분·불리) 칸 가중 / 전체 가중. 점수에 곱하지 않는 메타 */
  const philosophyCoverage=tw?coverW/tw:0;
  const v=coverW?sum/coverW*100:0;return o._ei={
    v,conf,part,unk,bad,thin:conf<EVMIN,
    confirmedAxisCount:conf,partialAxisCount:part,unfavorableAxisCount:bad,unknownAxisCount:unk,
    philosophyCoverage
  };
}
const evLbl=o=>{const e=evInfo(o);return e?`근거 ${e.conf}/9`:''};
const TOPCAND=CO.filter(o=>o.sc!=null&&o.st==='total');
const evSorted=TOPCAND.filter(o=>!evInfo(o).thin).sort((a,b)=>adjNum(b)-adjNum(a)||evInfo(b).v-evInfo(a).v||b.sc-a.sc);
const evThin=TOPCAND.filter(o=>evInfo(o).thin).sort((a,b)=>adjNum(b)-adjNum(a)||b.sc-a.sc||evInfo(b).v-evInfo(a).v);
const repSorted=TOPCAND.slice().sort((a,b)=>b.sc-a.sc);
let rankBy='ev';
const RB_TXT={ev:'틸 철학 = 독점·비밀·리더·시스템 중심 축 평균(0~100). 확인 1, 부분확인 0.5, 불리 0, 미확인은 평균에서 제외. 순서와 구간은 점수(= 철학 × 증명 단계)로 잡아요. 접근권 열은 다시 더하지 않아요.',rep:'리포트 원점수순(독점·중복·시스템 핵심도·접근). 철학·증명은 반영하지 않음'};
/* 근거 반영순이어도 한 줄로 잇는다. 근거 부족은 순위에서 빼지 않고 배지만 단다. */
function rankRows(rows,primary){
  const cmp=(a,b)=>rankBy==='ev'?(rankNum(b)-rankNum(a)||philNum(b)-philNum(a)||confNum(b)-confNum(a)||primary(a,b)||scNum(b)-scNum(a)):primary(a,b);
  return {main:rows.slice().sort(rankBy==='rep'?primary:cmp),thin:[]};
}
const cmpBase=(a,b)=>rankBy==='ev'?cmpAdj(a,b):scNum(b)-scNum(a);
/* 그래프 라벨 강조 = 순위권(확인≥2) 상위 · 철학축순. 리포트 st와 무관 */
const philTop=CO.filter(o=>!o.isHub&&evalReady(o)&&!isUnscoredBio(o))
  .sort(cmpAdj);
const TOP15=new Set(philTop.slice(0,15).map(o=>o.id));
nodes.forEach(n=>{
  if(n.lead)n.r=32;
  else if(n.plHub||n.satHub)n.r=20;
  else if(n.plGroup||n.satGroup)n.r=17;
  else if(n.isHub)n.r=n.kind==='person'?19:(n.id==='ff'?22:n.unv?16:19);
  else{
    const e=evInfo(n);n.ev=e;const v=(e&&e.v)||0;
    const degN=Math.min(1,(n.deg||0)/12);
    n.prom=0.64*(v/100)+0.36*degN;
    n.r=15+15*n.prom;
  }
  n.hw=n.r;
  n.showScore=!n.isHub&&TOP15.has(n.id)&&finalNum(n)>=0;
  n.labFs=n.lead?18:(n.plHub||n.satHub)?15:(n.plGroup||n.satGroup)?14:n.isHub?16:(TOP15.has(n.id)?14:13);
  n.labW=n.lead?800:n.isHub?760:(TOP15.has(n.id)?720:620);
  n.dflt=n.lead||(n.isHub&&!n.unv&&!n.plGroup&&!n.satGroup)||n.plHub||n.satHub||n.plGroup||n.satGroup||TOP15.has(n.id)||n.id==='politics'||['hims','naut','rxrx','tem','ibrx','nebius','rxt','satl','net','baillie','trump','hegseth','vance','lonsdale','luckey'].includes(n.id);
});
function radarSVG(d,S){
  const E=evOf(d),R=52,N=8,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [Math.cos(a)*r,Math.sin(a)*r]};
  let g='';[1,2,3,4,5].forEach(l=>{g+=`<polygon points="${AX.map((_,i)=>pt(i,R*l/5).map(x=>x.toFixed(1)).join(',')).join(' ')}" class="rg${l===5?' o':''}"/>`});
  AX.forEach((a,i)=>{const p=pt(i,R);g+=`<line x1="0" y1="0" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" class="ra"/>`});
  const num=AX.map((a,i)=>E[a.k].v!=null?pt(i,R*E[a.k].v/5):null);
  const pts=num.filter(Boolean);
  if(pts.length>=3)g+=`<polygon points="${pts.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')}" class="rf" style="--c:${S}"/>`;
  else if(pts.length===2)g+=`<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[1][0]}" y2="${pts[1][1]}" stroke="${S}" stroke-width="2"/>`;
  AX.forEach((a,i)=>{const e=E[a.k],p=e.v!=null?pt(i,R*e.v/5):pt(i,R*.5),c=STC[e.st];
    g+=e.v!=null?`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="${c}" stroke="${KB('#0b0e14')}" stroke-width="1.2"/>`:`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="${e.st==='미확인'?'2 1.6':''}"/>`;
    const lp=pt(i,R+13),anc=Math.abs(lp[0])<4?'middle':lp[0]>0?'start':'end';
    g+=`<text x="${lp[0].toFixed(1)}" y="${(lp[1]+3.5).toFixed(1)}" text-anchor="${anc}" class="rl">${a.s}</text>`;});
  return `<svg class="radar" viewBox="-92 -76 184 152" role="img" aria-label="철학 근거 레이더 (점 = 리포트 점수, 빈 원 = 근거 상태만)">${g}</svg>`;
}

const CL={
 thiel:{p:[.085,.15],dir:70,span:170,r0:62,dr:52},
 ff:{p:[.255,.305],dir:170,span:260,r0:92,dr:66},
 thielmacro:{p:[.29,.08],dir:250,span:150,r0:58,dr:50},
 paypalmafia:{p:[.115,.36],dir:145,span:120,r0:50,dr:44},
 politics:{p:[.46,.16],dir:110,span:280,r0:108,dr:58},
 baillie:{p:[.62,.20],dir:-50,span:70,r0:78,dr:48},
 musk:{p:[.915,.15],dir:130,span:170,r0:74,dr:60},
 huang:{p:[.915,.55],dir:0,span:1,r0:0,dr:0},
 karp:{p:[.075,.6],dir:0,span:1,r0:0,dr:0},
 spacex:{p:[.52,.30],dir:270,span:200,r0:56,dr:44},
 anduril:{p:[.5,.51],dir:-55,span:55,r0:84,dr:48},
 a16z:{p:[.5,.80],dir:90,span:200,r0:60,dr:46},
 bio:{p:[.78,.86],dir:210,span:150,r0:52,dr:40},
 palantir:{p:[.30,.66],dir:100,span:300,r0:92,dr:66},
 nvidia:{p:[.715,.66],dir:70,span:270,r0:88,dr:66}
};
let W=0,H=0,VW=0,VH=0,lensTitles=[],lensDeco=[];
const plState={open:new Set(),all:false,force:new Set(),hubs:new Set()};
function legendH(){const l=document.getElementById('legend');return l?l.offsetHeight:30}
function legendOpen(){const l=document.getElementById('legend');return !l||!l.classList.contains('shut')}
const state={off:new Set(),showUnv:true,labelAll:false,q:'',sel:null,hover:null,k:1,view:'network',lens:'base'};
/* 네트워크 v2 상태(코드: network_v2.js) */
const NV={bubMode:false,unf:1,year:null,ready:false,playing:false,timer:null,contact:null,band:'mid',keep:new Set(),cards:[]};
const baseLike=()=>state.lens==='base'||state.lens==='capital'||BOOKLENS.has(state.lens);
const hubOpen=key=>state.lens==='order'||plState.hubs.has(key);
function closeHub(key){
  plState.hubs.delete(key);
  if(key==='pl'){Object.keys(PLT).forEach(k=>plState.open.delete(k));[...plState.force].forEach(i=>{if(nid[i]&&nid[i].pl)plState.force.delete(i)})}
  else{const pref=key+'|';[...plState.open].forEach(k=>{if(k.startsWith(pref))plState.open.delete(k)});[...plState.force].forEach(i=>{const n=nid[i];if(n&&n.sat&&n.hub===key)plState.force.delete(i)})}
}
function toggleHub(key){if(plState.hubs.has(key))closeHub(key);else plState.hubs.add(key);applyPl()}
const plVisible=n=>{
  if(n.plHub)return !state.off.has('pl')&&(baseLike()||state.lens==='order');
  if(n.satHub)return !state.off.has(n.cat)&&(baseLike()||state.lens==='order');
  if(n.plGroup)return !state.off.has('pl')&&(baseLike()||state.lens==='order')&&hubOpen('pl');
  if(n.satGroup)return !state.off.has(n.cat)&&(baseLike()||state.lens==='order')&&hubOpen(n.hub);
  if(n.sat){
    if(state.off.has(n.cat))return false;
    if(plState.force.has(n.id))return true;
    if(!hubOpen(n.hub))return false;
    if(state.lens==='order')return plState.all||(n.conf==='확인'&&n.listed)||plState.open.has(n.ptype);
    if(!plState.open.has(n.ptype))return false;
    return plState.all||(n.conf==='확인'&&n.listed);
  }
  if(!n.pl)return true;
  if((n===DBX||n===SAI)&&!state.off.has('pl'))return true;
  if(state.off.has('pl'))return false;
  if(plState.force.has(n.id))return true;
  if(!hubOpen('pl'))return false;
  if(state.lens==='order')return plState.all||(n.conf==='확인'&&n.listed)||plState.open.has(n.ptype);
  if(!plState.open.has(n.ptype))return false;
  return plState.all||(n.conf==='확인'&&n.listed);
};
const visibleNode=d=>{
  if(!nvNodeOk(d))return false;
  if(state.lens==='capital')return CAPITAL_NEAR.has(d.id)&&!state.off.has(d.cat)&&plVisible(d);
  return !state.off.has(d.cat)&&plVisible(d);
};
function layout(animate){
  focusReset();
  W=stage.clientWidth;H=stage.clientHeight;VW=W;VH=H;
  if(!baseLike()){lensLayout();return}
  lensTitles=[];lensDeco=[];nodes.forEach(n=>{n.ls=1;n.lop=1;const B=bookNow();n.lensLab=!!(B&&B.focus.has(n.id)&&!n.lead)});
  const P={},tgt={};
  Object.entries(CL).forEach(([id,c])=>{P[id]=[c.p[0]*W,c.p[1]*H];tgt[id]=P[id]});
  Object.entries(HOME).forEach(([hid,kids])=>{
    let c=CL[hid],pc=P[hid]||tgt[hid];
    if(!pc)return; /* 접힌 위성·유형은 아직 좌표가 없음 */
    if(!c){const pp=tgt.palantir||pc,a=Math.atan2(pc[1]-pp[1],pc[0]-pp[0])*180/Math.PI;c={dir:a,span:150,r0:50,dr:44};}
    const list=kids.map(k=>nid[k]).filter(n=>n&&visibleNode(n)).sort((a,b)=>scNum(b)-scNum(a));
    const dr=c.dr||60;let ri=0,idx=0,placed=[];
    while(idx<list.length){
      const R=c.r0+ri*dr, span=Math.min(c.span,300)*Math.PI/180;
      const spacing=(ri===0?50:54);
      const cap=Math.max(1,Math.min(list.length-idx,Math.floor(R*span/spacing)+1));
      const seg=list.slice(idx,idx+cap);const order=[];
      seg.forEach((n,i)=>{ if(i%2===0)order.push(n); else order.unshift(n); });
      order.forEach((n,i)=>{
        const a=(c.dir*Math.PI/180)+(cap===1?0:(-span/2+span*i/(cap-1)));
        placed.push([n.id,pc[0]+Math.cos(a)*R,pc[1]+Math.sin(a)*R]);
      });
      idx+=cap;ri++;
    }
    placed.forEach(([id,x,y])=>tgt[id]=[x,y]);
  });
  const padX=40,top=40,bot=legendH()+14;
  nodes.forEach(n=>{
    const t=tgt[n.id]||(n.pl&&tgt['plg_'+n.ptype])||(n.sat&&tgt[n.ptype.replace('|','g_')])||[W/2,H/2];
    n.tx=Math.max(padX,Math.min(W-padX,t[0]));n.ty=Math.max(top+n.r,Math.min(H-bot-n.r,t[1]));
  });
  relax();
}

/* 포트폴리오 묶음 = 투자 의도(코어 · 성장 · 옵션). 랭킹 bandOf 와 독립. 넣는 조건은 증명·재무·돈이 오간 단계. 배분은 화면 점수. */
const PF_CAP=.28;
/* 옵션 한 종목 상한(예산 대비 · 고정 Ondas 포함 · 2026-10-12). 넘친 돈은 코어 → 성장 → 옵션 순, Palantir보다 커지지 않게 */
const PF_OPT_CAP=.12;
function pfCapPctOf(p){return p&&p.bucket==='wait'?Math.min(PF_CAP,PF_OPT_CAP):PF_CAP}
/* 성장·옵션 book: 주당 시세 상한 없음(2026-10-10). 배분은 정수 주·구간 재분배·잔돈 로직만 적용. */
/* Owner book blocklist (PF_EXCLUDE) — ranking 유지, pfBookOf null (자동 picks 제외) */
const PF_EXCLUDE=new Set(['archer','rklb','voyager']);
function pfExcluded(o){return !!(o&&PF_EXCLUDE.has(o.id))}
/* 성장(more) 의도: 랭킹 BAND.O(55)보다 높게 — BAND.O 잔여(냉각·DC 임대 등) 제외 */
const PF_GROWTH_MIN=60;
/* mid 엔진 picks 상한(할당 quota 아님 — 자격 있는 만큼만, 빈 성장 슬롯 허용) */
const PF_PICK_N={more:3,wait:3};
const PF_BOOK={
  top:{lab:'코어',hint:'기반 · 증명 통과·점수 80 이상',tone:'anchor'},
  more:{lab:'성장',hint:'다음 코어 · 증명 통과·궤도 준비',tone:'build'},
  wait:{lab:'옵션',hint:'작게 · 아직 증명 덜 됐지만 유일성·버틸힘·가까운 촉매가 있는 이름',tone:'secret'}
};
const PF_ORDER=['top','more','wait'];
const PF_SIZE={
  large:{lab:'크게',hint:'코어 비중',w:{top:.50,more:.30,wait:.20}},
  mid:{lab:'보통',hint:'균형',w:{top:.40,more:.35,wait:.25}},
  small:{lab:'작게',hint:'성장·옵션 비중',w:{top:.30,more:.40,wait:.30}}
};
const PF_LS='tn-pf-v1';
const PF_LS_REL=PF_LS+'-rel-'; /* 사용자가 고정 해제한 종목만 기록 — 빈 locks 저장만으로 기본 고정이 사라지지 않음 */
const PF_DEFAULT_LOCKS={palantir:{locked:true},ondas:{locked:true,bucket:'wait'}};
const pfState={budget:2000,size:'mid',locks:{}};
function pfLockReleased(id){
  try{return localStorage.getItem(PF_LS_REL+id)==='1'}catch(err){return false}
}
function pfMarkLockReleased(id){
  try{localStorage.setItem(PF_LS_REL+id,'1')}catch(err){}
}
function pfClearLockReleased(id){
  try{localStorage.removeItem(PF_LS_REL+id)}catch(err){}
}
function pfApplyDefaultLocks(){
  let ch=false;
  Object.entries(PF_DEFAULT_LOCKS).forEach(([id,def])=>{
    if(!CO.some(o=>o.id===id)||pfLockReleased(id))return;
    const cur=pfState.locks[id];
    if(!cur||!cur.locked){
      pfState.locks[id]={...def,...cur,locked:true,bucket:def.bucket||cur&&cur.bucket};
      ch=true;
    }else if(def.bucket&&cur.bucket!==def.bucket){
      pfState.locks[id]={...cur,bucket:def.bucket};
      ch=true;
    }
  });
  return ch;
}
function pfHydrate(){
  try{
    const raw=localStorage.getItem(PF_LS);
    if(raw){
      const j=JSON.parse(raw);
      if(j.budget!=null&&!Number.isNaN(+j.budget))pfState.budget=+j.budget;
      if(j.size&&PF_SIZE[j.size])pfState.size=j.size;
      if(j.locks&&typeof j.locks==='object')pfState.locks=j.locks;
    }
  }catch(err){}
  if(!pfState.locks||typeof pfState.locks!=='object')pfState.locks={};
  if(pfApplyDefaultLocks())pfPersist();
}
function pfLockedInBucket(pool,locks,bucket){
  locks=locks||{};
  const out=[];
  pool.forEach(x=>{
    const L=locks[x.o.id];
    if(!L||!L.locked)return;
    const b=L.bucket||pfBookOf(x.o);
    if(b===bucket)out.push(x);
  });
  return out;
}
/* 고정 종목은 PF_PICK_N quota 를 쓰지 않음 — quota 는 고정 제외 풀에서만 자른다 */
function pfSlicePool(pool,bucket,n,locks){
  if(!(n>0))return [...pool];
  locks=locks||pfState.locks||{};
  const locked=pfLockedInBucket(pool,locks,bucket);
  const lockedIds=new Set(locked.map(x=>x.o.id));
  let unlocked=pool.filter(x=>!lockedIds.has(x.o.id));
  if(bucket==='wait')
    unlocked=[...unlocked].sort((a,b)=>pfOptionPickScore(b)-pfOptionPickScore(a)||b.sc-a.sc||byName(a.o,b.o));
  else unlocked=[...unlocked].sort((a,b)=>b.sc-a.sc||byName(a.o,b.o));
  const unlockCap=Math.max(0,n-locked.length);
  if(unlocked.length>unlockCap)unlocked=unlocked.slice(0,unlockCap);
  const seen=new Set(),take=[];
  locked.concat(unlocked).forEach(x=>{if(seen.has(x.o.id))return;seen.add(x.o.id);take.push(x);});
  return take;
}
function pfPersist(){
  try{localStorage.setItem(PF_LS,JSON.stringify({budget:pfState.budget,size:pfState.size,locks:pfState.locks}))}catch(err){}
}
function pfSnapLock(id,pick){
  if(!pick)return;
  pfState.locks[id]={locked:true,bucket:pick.bucket,pct:pick.pctTotal,sc:pick.sc};
  pfPersist();
}
function pfToggleLock(id){
  const L=pfState.locks[id];
  if(L&&L.locked){
    delete pfState.locks[id];
    if(PF_DEFAULT_LOCKS[id])pfMarkLockReleased(id);
    pfPersist();renderPortfolio();return
  }
  pfClearLockReleased(id);
  const {picks}=buildPortfolioEngine();
  const pick=picks.find(p=>p.o.id===id);
  if(pick)pfSnapLock(id,pick);
  else{
    const o=CO.find(c=>c.id===id);
    const b=pfBookOf(o);
    if(o&&b)pfState.locks[id]={locked:true,bucket:b,pct:0,sc:finalScore(o)?finalScore(o).v:0};
    pfPersist();
  }
  renderPortfolio();
}
function pfCapIterate(picks,budget){
  if(!(budget>0)||picks.length<2)return;
  for(let guard=0;guard<24;guard++){
    const over=picks.filter(p=>p.dollars/budget>pfCapPctOf(p)+1e-9);
    if(!over.length)break;
    let spill=0;
    over.forEach(p=>{const cap=budget*pfCapPctOf(p);spill+=p.dollars-cap;p.dollars=cap});
    /* 넘친 돈: 코어 먼저 → 성장 → 옵션(구간 안에서는 점수 비례) */
    for(const t of PF_ORDER){
      if(spill<=1e-9)break;
      const room=picks.filter(p=>p.bucket===t&&p.dollars/budget<pfCapPctOf(p)-1e-9);
      const rs=room.reduce((s,p)=>s+p.sc,0);
      if(!room.length||!rs)continue;
      let used=0;
      room.forEach(p=>{const add=Math.min(spill*(p.sc/rs),budget*pfCapPctOf(p)-p.dollars);p.dollars+=add;used+=add});
      spill-=used;
    }
    if(spill>1e-9)break;
  }
}
function applyPortfolioLocks(eng,budget,locks){
  locks=locks||{};
  budget=Math.max(0,+budget||0);
  const lockedIds=Object.keys(locks).filter(id=>locks[id]&&locks[id].locked);
  let lockedPct=0;
  const lockedPicks=[];
  lockedIds.forEach(id=>{
    const o=CO.find(c=>c.id===id);
    if(!o)return;
    const L=locks[id],engPick=eng.picks.find(p=>p.o.id===id);
    const bucket=L.bucket||(engPick&&engPick.bucket)||pfBookOf(o);
    if(!bucket)return;
    let pct=L.pct!=null?+L.pct:(engPick?engPick.pctTotal:0);
    if(!(pct>0)&&engPick)pct=engPick.pctTotal;
    lockedPct+=pct;
    const pr=proofScore(o),f=finalScore(o);
    lockedPicks.push({o,sc:engPick?engPick.sc:(f?f.v:0),pr,f,proof:pr&&pr.v!=null?pr.v:null,bucket,dollars:budget*pct,pctTotal:pct,locked:true,def:isDefenseCo(o)});
  });
  if(lockedPct>1+1e-9&&lockedPicks.length){
    const scale=1/lockedPct;
    lockedPicks.forEach(p=>{p.pctTotal*=scale;p.dollars=budget*p.pctTotal});
    lockedPct=1;
  }
  const rem=Math.max(0,1-lockedPct);
  const unlocked=eng.picks.filter(p=>!(locks[p.o.id]&&locks[p.o.id].locked));
  const uPct=unlocked.reduce((s,p)=>s+p.pctTotal,0)||1;
  const unlockedPicks=unlocked.map(p=>({...p,locked:false,pctTotal:rem*(p.pctTotal/uPct),dollars:budget*rem*(p.pctTotal/uPct)}));
  let picks=[...lockedPicks,...unlockedPicks];
  pfCapIterate(picks,budget);
  picks.forEach(p=>{p.pctTotal=budget?p.dollars/budget:0});
  picks.sort((a,b)=>b.dollars-a.dollars);
  lockedIds.forEach(id=>{
    const p=picks.find(x=>x.o.id===id);
    if(p&&locks[id]&&locks[id].locked&&(locks[id].pct==null||!(locks[id].pct>0)))pfSnapLock(id,p);
  });
  return {...eng,budget,picks,used:picks.reduce((s,x)=>s+x.dollars,0),defense:picks.filter(p=>p.def).map(p=>p.o.id)};
}
function pfWhyOut(o){
  if(oppOf(o))return '대립 관계';
  const sm=secretMeta(o.id);
  if(sm.kind==='critique'||sm.claim==='불리')return '비판이 맞음';
  const g=proofGateOf(o);
  if(!g||g.id!=='PASS')return '증명 '+(g?g.lab:'없음');
  const pr=proofScore(o);
  const fin=pr&&pr.axes&&pr.axes.fin;
  if(!fin||fin.v<3)return '재무·희석';
  const stage=pr.commercialProof&&pr.commercialProof.stage;
  if(stage!=='por'&&stage!=='award'&&stage!=='ind')return '돈이 오간 단계 아님';
  return null;
}
function pfParaK(o){
  return o&&(typeof PARA!=='undefined'&&PARA[o.id]&&PARA[o.id].k)||null;
}
/* 성숙 방산 프라임(조선·미사일): 패러다임·시스템·독점 확인 + late → 다음 코어·옵션 아님 */
function pfMatureDefensePrime(o){
  if(!isDefenseCo(o)||pfParaK(o)!=='late')return false;
  const E=evOf(o);if(!E)return false;
  const full=k=>E[k]&&E[k].st==='확인';
  return full('para')&&full('sos')&&full('mono');
}
/* L1 전력·원료 + DOE/정부 award·cost만으로 enrichment — 4/5·5/5 없으면 다음 코어(성장) 아님 · 옵션은 가능 */
/* DC·L1 냉각: net 선점만으로 궤도 점수+early를 성장으로 올리지 않음 (apld·vrt; nebius는 점수≥PF_GROWTH_MIN) */
function pfGrowthDcNetLeap(o){
  const tag=typeof ECO_TAG!=='undefined'&&ECO_TAG[o.id];
  if(!tag||!leapGate(o)||leapTrack(o)!=='net')return false;
  return tag.l==='dc'||(tag.l==='power'&&tag.pl==='L1');
}
function pfGrowthCapacityBottleneck(o){
  if(o.isHub)return false;
  const tag=typeof ECO_TAG!=='undefined'&&ECO_TAG[o.id];
  if(!tag||tag.l!=='power')return false;
  const gi=govInfo(o);
  if(!gi||gi.stage==='none')return false;
  if(gi.stage!=='award'&&gi.stage!=='cost')return false;
  /* DOE ARDP 등 cost-share·실증만 → 상업 원전 전(X-Energy) · 성장 아님 */
  if(gi.stage==='cost'&&tag.l==='power')return true;
  const c5=candidate5(o);
  if(c5&&(c5.kind==='cand'||c5.kind==='near'))return false;
  return true;
}
/* 옵션 picks 제외: Centrus급 확정가 enrichment award. ARDP cost-share(X-Energy)는 옵션 경쟁 가능 */
function pfOptionBottleneckExclude(o){
  if(!pfGrowthCapacityBottleneck(o))return false;
  const gi=govInfo(o);
  return !!(gi&&gi.stage==='award');
}
/* 선점만으로 성장 후보: early·층·both/lead. 연결(net) 트랙 단독은 다음 코어 아님(Vertiv 등) */
function pfGrowthLeapOk(o){
  if(!leapGate(o))return false;
  if(pfParaK(o)==='early')return true;
  if(leapLayerGate(o))return true;
  const tr=leapTrack(o);
  return tr==='both'||tr==='layer'||tr==='lead';
}
function pfGrowthCharacter(o){
  if(pfMatureDefensePrime(o))return false;
  if(pfGrowthCapacityBottleneck(o))return false;
  const Pk=pfParaK(o);
  /* late = 이미 커진·시세 반영 패러다임. 선점(다음 층) 없으면 성장(다음 코어) 아님 */
  if(Pk==='late'&&!leapGate(o))return false;
  if(Pk==='early')return true;
  if(pfGrowthLeapOk(o))return true;
  const pt=portTier(o),tiers=pt&&pt.tiers||[];
  if(tiers.includes('build')||tiers.includes('secret')){
    /* build/secret 티어만으로 다음 코어 아님(선점·M&A 조립 등 — Voyager) */
    if(pfParaK(o)==='early'&&!pfGrowthLeapOk(o))return false;
    return true;
  }
  const c5=candidate5(o);
  return !!(c5&&(c5.kind==='cand'||c5.kind==='near'));
}
/* ---------- 옵션 게이트 · OPTION_RUNWAY/OPTION_CATALYST (src/option_gate_data.js) ---------- */
const OPT_COMM_PROOF=new Set(['award','por','ind']);
const OPT_TECH_PROOF=new Set(['proto','cost','chips','line','risk']);
const OPT_CAT_HORIZON_MS=18*30.44*24*3600*1000;
function optionGateAsOfMs(){
  const d=typeof OPTION_GATE_AS_OF!=='undefined'?OPTION_GATE_AS_OF:'2026-10-08';
  return new Date(String(d)+'T12:00:00Z').getTime();
}
/* 버틸힘 재료: SEC 계산(신선하면 우선) → OPTION_RUNWAY 스냅샷·수동 → SEC(지난 값). 둘 다 없으면 null = 중립 */
function secRunwayRec(id){
  const o=byId[id],v=o&&secValOf(o);
  if(!v||(v.ocf==null&&v.cash==null))return null;
  const liq=secLiq(v),stale=!!qaFinFlag(o);
  const r={kind:'SEC',liquidity:liq,cash:v.cash,sti:v.sti,lti:v.lti,end:v.ocfEnd||v.end,stale,src:v.cik?`https://data.sec.gov/api/xbrl/companyfacts/CIK${String(v.cik).padStart(10,'0')}.json`:null};
  if(v.ocf!=null&&v.ocf>=0){r.fcfPositive=true;r.label='OCF+';return r}
  if(v.ocf!=null&&liq!=null){r.annualBurn=-v.ocf;r.years=liq/r.annualBurn;return r}
  return null;
}
function optionRunwayRec(id){
  const s=secRunwayRec(id),m=typeof OPTION_RUNWAY!=='undefined'&&OPTION_RUNWAY&&OPTION_RUNWAY[id]||null;
  if(s&&!s.stale)return s;
  return m||s||null;
}
/* 버틸힘 = (현금 + 단기투자) ÷ 연율화 OCF 소진. 스냅샷 years는 참고용 — 런타임은 cash+sti 재계산. */
function optionRunwayYears(r){
  if(!r)return null;
  if(r.fcfPositive)return null;
  const burn=r.annualBurn;
  if(!(burn>0))return r.years!=null?r.years:null;
  const liq=r.liquidity!=null?+r.liquidity:((r.cash||0)+(r.sti||0)+(r.lti||0));
  if(liq>0)return liq/burn;
  return r.years!=null?r.years:null;
}
function optionRunwayLabel(r){
  if(!r)return '미확인';
  if(r.fcfPositive)return r.label||'OCF+';
  const y=optionRunwayYears(r);
  if(y==null)return r.label||r.why||'미확인';
  return y>=10?`~${Math.round(y)}y`:`~${y.toFixed(1)}y`;
}
function pfOptionHpUniqueness(id){
  const H=typeof HIDDEN_PREP!=='undefined'&&HIDDEN_PREP[id];
  if(!H)return false;
  const keys=(typeof HP_KEYS!=='undefined'&&HP_KEYS.length)?HP_KEYS:['fund','repeat','std','next'];
  return keys.some(k=>{const s=H[k]&&H[k].st;return s==='확인'||s==='부분확인'});
}
function pfOptionUniquenessOk(o){
  if(pfParaK(o)==='late')return false;
  if(pfMatureDefensePrime(o))return false;
  /* ARDP cost-share(X-Energy)는 옵션 admit 가능 · Centrus급 award만 pfOptionBottleneckExclude */
  if(pfOptionBottleneckExclude(o))return false;
  const sm=secretMeta(o.id);
  if(pfGrowthDcNetLeap(o)&&leapTrack(o)==='net'){
    if(!(sm.claim==='확인'||sm.claim==='부분확인'))return false;
  }
  if(sm.claim==='확인'||sm.claim==='부분확인')return true;
  if(pfOptionHpUniqueness(o.id))return true;
  if(leapGate(o))return true;
  return false;
}
function pfOptionRunwayOk(id){
  const r=optionRunwayRec(id);
  if(!r)return true; /* 자료 없음 = 중립(—) · 탈락 사유 아님 */
  if(r.fcfPositive)return true;
  const y=optionRunwayYears(r);
  return y==null||y>=2;
}
function pfOptionDilutionOk(o){
  const fin=finAxis(o);
  const pr=proofScore(o);
  const fv=(pr&&pr.axes&&pr.axes.fin&&pr.axes.fin.v)??(fin&&fin.v);
  const kinds=(fin&&fin.riskKinds)||[];
  return fv!=null&&fv>=2&&!kinds.includes('going_concern')&&!kinds.includes('ATM');
}
function pfOptionCatalystOf(id,o){
  let c=typeof OPTION_CATALYST!=='undefined'&&OPTION_CATALYST&&OPTION_CATALYST[id];
  if(!c){
    const gi=govInfo(o);
    if(gi&&/202[6-8]-/.test(String(gi.txt||''))){
      const m=String(gi.txt).match(/(202[6-8]-\d{2}(-\d{2})?)/);
      if(m)c={date:m[1].length===7?m[1]+'-28':m[1],event:gi.stageTxt||String(gi.txt).slice(0,80),kind:'INFERENCE',src:gi.src};
    }
  }
  return c&&c.date?c:null;
}
function pfOptionCatalystOk(o){
  const c=pfOptionCatalystOf(o.id,o);
  if(!c||!c.date)return false;
  const t=new Date(String(c.date)+'T12:00:00Z').getTime();
  return t<=optionGateAsOfMs()+OPT_CAT_HORIZON_MS;
}
function pfOptionProofOk(o){
  const g=proofGateOf(o);
  if(!g||g.id==='FAIL'||g.id==='NONE')return false;
  if(g.id!=='PASS'&&g.id!=='WEAK')return false;
  const cp=commercialProofOf(o),tp=techProofOf(o);
  if(cp&&cp.v!=null&&OPT_COMM_PROOF.has(cp.stage))return true;
  if(tp&&tp.v!=null&&(OPT_TECH_PROOF.has(tp.stage)||OPT_COMM_PROOF.has(tp.stage)||tp.derived))return true;
  return false;
}
function pfOptionBaseOk(o){
  if(!pfListedBookCo(o))return false;
  if(oppOf(o))return false;
  const sm=secretMeta(o.id);
  if(sm.kind==='critique'||sm.claim==='불리')return false;
  const e=evInfo(o),f=finalScore(o);
  if(!e||!f)return false;
  const sc=Math.round(f.v);
  return sc>=30&&e.conf>=1;
}
function pfOptionWhyNot(o){
  if(!pfOptionBaseOk(o))return null;
  if(!pfOptionUniquenessOk(o))return '유일성';
  if(!pfOptionRunwayOk(o.id))return '버틸힘';
  if(!pfOptionDilutionOk(o))return '희석';
  if(!pfOptionCatalystOk(o))return '촉매';
  if(!pfOptionProofOk(o))return '증명';
  return null;
}
function pfOptionCharacter(o){return pfOptionUniquenessOk(o)}
function pfBookIntentOf(o){
  if(!pfListedBookCo(o))return null;
  const e=evInfo(o),f=finalScore(o),g=proofGateOf(o);
  if(!e||!f)return null;
  const sc=Math.round(f.v),cov=e.philosophyCoverage!=null?e.philosophyCoverage:0;
  if(g.id==='PASS'&&e.conf>=2&&cov>=BAND.COV&&sc>=BAND.S&&!PF_CORE_BOOK_BLOCK.has(o.id))return 'top';
  if((g.id==='PASS'&&e.conf>=2&&cov>=BAND.COV&&sc>=BAND.O&&sc>=PF_GROWTH_MIN)||(g.id==='WEAK'&&e.conf>=2&&cov>=BAND.COV&&sc>=Math.max(65,PF_GROWTH_MIN))){
    /* 2026-10-12 R1: 「early·선점 없음·80 미만 → 성장 건너뜀」 삭제(텐버거 백테스트). 증명 통과·확인≥2·점수≥60이면 early여도 성장 */
    if(pfGrowthCharacter(o))return 'more';
  }
  if(sc>=30&&e.conf>=1&&pfOptionUniquenessOk(o))return 'wait';
  return null;
}
/* 옵션 picks: 유일성 · runway≥~2y(또는 OCF+) · 희석 moderate · 18mo 촉매 · 증명 WEAK/PASS(계약·실증 포함). */
function pfOptionAdmit(o){
  return pfOptionBaseOk(o)&&!pfOptionWhyNot(o);
}
const PF_OPT_PICK={
  finalTie:0.08,
  uniqMax:14,
  boardMax:12,
  techMax:12,
  aiMul:4,
  commTieMax:4,
  growthTieMax:2
};
const PF_AI_LEVERAGE_W=PF_OPT_PICK.aiMul;
function optionBoardFlipRec(id){return typeof OPTION_BOARD_FLIP!=='undefined'&&OPTION_BOARD_FLIP&&OPTION_BOARD_FLIP[id]||null}
function pfOptionBoardFlipOf(o){
  const r=o&&optionBoardFlipRec(o.id);
  if(r&&String(r.line||'').trim()){
    const st=r.st||'부분확인';
    let pts=0;
    if(st==='확인')pts=PF_OPT_PICK.boardMax;
    else if(st==='부분확인')pts=Math.round(PF_OPT_PICK.boardMax*0.67);
    if(PARA_BOARD_FLIP.has(o.id))pts=Math.min(PF_OPT_PICK.boardMax,pts+3);
    else if(pfParaK(o)==='early')pts=Math.min(PF_OPT_PICK.boardMax,pts+2);
    return {line:String(r.line).trim(),st,src:r.src||null,pts};
  }
  if(PARA_BOARD_FLIP.has(o.id))return {line:'초기 판뒤집기급 서사(코어 벤치)',st:'확인',src:null,pts:PF_OPT_PICK.boardMax};
  if(pfParaK(o)==='early'){
    const P=typeof PARA!=='undefined'&&PARA[o.id];
    const ln=P&&P.a?String(P.a).slice(0,78):'';
    return {line:ln||'미확인',st:ln?'부분확인':'미확인',src:P&&P.src||null,pts:ln?4:0};
  }
  return {line:'미확인',st:'미확인',src:null,pts:0};
}
function pfOptionUniqPoints(o){
  let u=0;
  const sm=secretMeta(o.id);
  if(sm.claim==='확인')u+=8;
  else if(sm.claim==='부분확인')u+=5;
  if(pfOptionHpUniqueness(o.id))u+=4;
  if(leapGate(o))u+=3;
  if(pfOptionUniquenessOk(o)&&u<3)u+=3;
  return Math.min(PF_OPT_PICK.uniqMax,u);
}
function pfOptionTechPoints(o){
  let t=0;
  const tp=techProofOf(o),cp=commercialProofOf(o);
  const stage=tp&&tp.stage;
  if(stage){
    if(OPT_TECH_PROOF.has(stage))t+=6;
    else if(OPT_COMM_PROOF.has(stage))t+=3;
    else if(tp.derived)t+=3;
  }
  const g=govInfo(o);
  if(g&&GOV_CONTRACT.has(g.stage)&&/^https?:/.test(String(g.src||''))){
    if(g.stage==='por'||g.stage==='award')t+=3;
    else if(g.stage==='proto'||g.stage==='cost')t+=2;
  }
  if(cp&&cp.v!=null&&OPT_COMM_PROOF.has(cp.stage)&&!stage)t+=2;
  return Math.min(PF_OPT_PICK.techMax,t);
}
function pfOptionCommGrowthTie(o){
  let s=0;
  const cp=commercialProofOf(o);
  if(cp&&cp.v!=null)s+=Math.min(PF_OPT_PICK.commTieMax,(+cp.v/6)*PF_OPT_PICK.commTieMax);
  const gr=growthAxis(o);
  if(gr&&gr.v!=null)s+=Math.min(PF_OPT_PICK.growthTieMax,(+gr.v/10)*PF_OPT_PICK.growthTieMax);
  return s;
}
function pfOptionPickBreakdown(x){
  const o=x.o;
  const ai=pfOptionAiLeverageOf(o),bf=pfOptionBoardFlipOf(o);
  let pen=0;
  if(pfOptionBottleneckExclude(o))pen+=16;
  const tag=typeof ECO_TAG!=='undefined'&&ECO_TAG[o.id];
  if(tag&&tag.l==='dc'&&pfGrowthDcNetLeap(o))pen+=8;
  const fk=(finAxis(o)||{}).riskKinds||[];
  if(fk.includes('offering'))pen+=PF_OPT_OFFER_PEN;
  const parts={
    finalTie:+(x.sc*PF_OPT_PICK.finalTie).toFixed(2),
    uniq:pfOptionUniqPoints(o),
    board:bf.pts,
    tech:pfOptionTechPoints(o),
    ai:ai.score!=null&&ai.score>0?ai.score*PF_OPT_PICK.aiMul:0,
    commTie:+pfOptionCommGrowthTie(o).toFixed(2),
    penalty:pen
  };
  parts.total=parts.finalTie+parts.uniq+parts.board+parts.tech+parts.ai+parts.commTie-parts.penalty;
  return parts;
}
function optionAiLeverageRec(id){return typeof OPTION_AI_LEVERAGE!=='undefined'&&OPTION_AI_LEVERAGE&&OPTION_AI_LEVERAGE[id]||null}
function pfOptionAiLeverageOf(o){
  const r=o&&optionAiLeverageRec(o.id);
  if(!r)return {score:null,st:'미확인',line:'AI 접목 근거 미수집',src:null,catalyst:null};
  const sc=r.score;
  const n=sc==null||sc===''?null:Math.min(3,Math.max(0,+sc));
  return {score:n,st:r.st||'미확인',line:String(r.line||'').trim(),src:r.src||null,catalyst:r.catalyst||null};
}
/* 옵션 picks 순위: 유일성·판뒤집기·기술증명·AI 접목 중심. 매출·상업은 소량 tie-breaker. 게이트(버틸힘·희석·촉매·가격)는 별도. */
function pfOptionPickScore(x){
  return pfOptionPickBreakdown(x).total;
}
function pfJpyPerUsd(){
  if(LIVE&&LIVE.fx&&LIVE.fx.jpy>0)return LIVE.fx.jpy;
  const snap=typeof PRICES!=='undefined'&&PRICES[PF_FX_SYM];
  return snap&&snap.last>0?+snap.last:null;
}
function pfSharePriceUsd(o){
  const px=pfSharePrice(o);
  if(!(px>0))return null;
  const sym=String(o.px||pxKeyOf(o)||'');
  if(/\.T$/i.test(sym)){
    const jpy=pfJpyPerUsd();
    return jpy>0?px/jpy:null;
  }
  if(/\.KS$/i.test(sym))return null;
  return px;
}
function pfTierPriceOk(o,tier){
  if(!tier||tier==='top')return true;
  const usd=pfSharePriceUsd(o);
  return usd==null||usd>0;
}
function pfAtmFundedGrowth(o){
  const flag=typeof FIN_FLAG!=='undefined'&&FIN_FLAG[o&&o.id];
  return !!(flag&&flag.atm);
}
/* 성장 book 후보(스캔·리포트): intent more 게이트 + ATM 제외 */
function pfGrowthBookEligible(o){
  if(pfBookIntentOf(o)!=='more')return false;
  if(pfWhyOut(o))return false;
  if(pfAtmFundedGrowth(o))return false;
  return pfTierPriceOk(o,'more');
}
function pfBookOf(o){
  if(!pfListedBookCo(o))return null;
  if(pfExcluded(o))return null;
  const vd=verdictOf(o);
  if(vd&&vd.id==='COMPETITOR')return null;
  const intent=pfBookIntentOf(o);
  if(!intent)return null;
  if(pfBookNeedsNetWatch(intent)&&!investWatch(o))return null;
  if(intent==='wait'){
    if(!pfOptionAdmit(o))return null;
    return 'wait';
  }
  if(intent==='more'){
    if(pfWhyOut(o))return null;
    if(pfAtmFundedGrowth(o))return null;
    return 'more';
  }
  if(pfWhyOut(o))return null;
  return intent;
}
function pfHeldBack(){
  const out=[];
  CO.forEach(o=>{
    if(!o||o.isHub||!isUsMarketCo(o)||!investWatch(o)||pfBookOf(o))return;
    const pr=proofScore(o);
    const stage=pr&&pr.commercialProof&&pr.commercialProof.stage;
    if(stage!=='por'&&stage!=='award'&&stage!=='ind')return;
    const why=pfWhyOut(o);if(!why)return;
    out.push({o,why,sc:pr&&pr.v!=null?pr.v:0});
  });
  /* 방산이 하나도 안 들어가면 빠진 방산을 먼저 보여 준다 */
  const noDef=!CO.some(o=>pfBookOf(o)&&isDefenseCo(o));
  out.sort((a,b)=>(noDef?(isDefenseCo(b.o)-isDefenseCo(a.o)):0)||b.sc-a.sc||byName(a.o,b.o));
  return out.slice(0,4);
}
/* 방산 = 출처 있는 미 국방 기관 계약(양산이거나 $1억 이상 확정 발주). 투자 규칙: 방산 필수 */
function isDefenseCo(o){
  const g=o&&!o.isHub?govInfo(o):null;
  /* 확인표(GOVX) 기관이 국방 쪽이거나, 계약 단계 + 출처 주소가 있는 계약 문구가 국방 기관을 적은 경우 */
  const DEF=/국방|육군|해군|공군|우주군|해병|DARPA|미사일방어/;
  if(!g||!GOV_CONTRACT.has(g.stage)||!/^https?:/.test(String(g.src||'')))return false;
  const dod=(g.ok&&g.ag?DEF.test(String(g.ag)):DEF.test(String(g.txt||'')))||/_9700_/.test(String(g.src)); /* USAspending 9700 = 국방부 */
  return dod&&(g.ok||g.stage==='por'||(g.amt!=null&&g.amt>=1)); /* 확인표에 없는 소액 연구 계약($1억 미만)은 방산으로 안 봄 */
}
function buildPortfolioEngine(){
  const sz=PF_SIZE[pfState.size]||PF_SIZE.mid;
  const budget=Math.max(0,+pfState.budget||0);
  const pools={top:[],more:[],wait:[]};
  CO.forEach(o=>{
    const b=pfBookOf(o);if(!b||!pools[b])return;
    const pr=proofScore(o),f=finalScore(o);
    /* 배분 = 랭킹 화면 점수(철학 × 증명 단계). 증명 점수만으로 나누지 않는다 */
    pools[b].push({o,sc:f.v,pr,f,proof:pr.v,def:isDefenseCo(o)});
  });
  const locks=pfState.locks||{};
  PF_ORDER.forEach(k=>pools[k].sort((a,b)=>b.sc-a.sc));
  if(PF_PICK_N.more>0)pools.more=pfSlicePool(pools.more,'more',PF_PICK_N.more,locks);
  if(PF_PICK_N.wait>0)pools.wait=pfSlicePool(pools.wait,'wait',PF_PICK_N.wait,locks);
  const live=PF_ORDER.filter(b=>pools[b].length);
  const wsum=live.reduce((s,b)=>s+sz.w[b],0)||1;
  const picks=[];
  live.forEach(b=>{
    const take=pools[b];
    const sum=take.reduce((s,x)=>s+x.sc,0)||1;
    const bucket$=budget*(sz.w[b]/wsum);
    take.forEach(x=>picks.push({...x,bucket:b,dollars:bucket$*(x.sc/sum),locked:false}));
  });
  pfCapIterate(picks,budget);
  picks.forEach(p=>{p.pctTotal=budget?p.dollars/budget:0});
  picks.sort((a,b)=>b.dollars-a.dollars);
  const used=picks.reduce((s,x)=>s+x.dollars,0);
  return {sz,budget,picks,used,pools,defense:picks.filter(p=>p.def).map(p=>p.o.id)};
}
function pfSharePrice(o){
  const p=o&&o.p,last=p&&p.last!=null?+p.last:null;
  return last>0&&isFinite(last)?last:null;
}
function pfRedistWeight(p){
  const t=+p.targetDollars||0;
  return (p.locked?2:1)*Math.max(t,0);
}
const PF_TIER_REDIST_W={top:3,more:2,wait:1};
function pfCrossTierWeight(p){
  const tw=PF_TIER_REDIST_W[p.bucket]||1;
  return tw*pfRedistWeight(p);
}
/* 잔돈: 코어(Palantir → 다른 코어, 싼 주 먼저) → 성장 → 옵션 · Ondas는 엔진 목표 주수 상한(잠금≠잔돈 흡수) */
function pfSpendRank(p){
  const tier={top:0,more:1,wait:2}[p.bucket]??9;
  if(p.bucket==='top')return tier*1000+(p.o.id==='palantir'?0:100);
  if(p.bucket==='wait')return tier*1000+(p.o.id==='ondas'?0:200);
  return tier*1000;
}
function pfOndasReferenceTargetDollars(budget){
  const sz=PF_SIZE[pfState.size]||PF_SIZE.mid;
  const eng=buildPortfolioEngine();
  const locks=pfState.locks||{};
  const pools={top:(eng.pools.top||[]).slice(),more:[],wait:(eng.pools.wait||[]).slice()};
  if(PF_PICK_N.wait>0)pools.wait=pfSlicePool(pools.wait,'wait',PF_PICK_N.wait,locks);
  const live=PF_ORDER.filter(b=>(pools[b]||[]).length);
  const wsum=live.reduce((s,b)=>s+sz.w[b],0)||1;
  let ondas$=0;
  live.forEach(b=>{
    const take=pools[b];
    const sum=take.reduce((s,x)=>s+x.sc,0)||1;
    const bucket$=budget*(sz.w[b]/wsum);
    take.forEach(x=>{if(x.o.id==='ondas')ondas$=bucket$*(x.sc/sum);});
  });
  return Math.min(ondas$,budget*PF_OPT_CAP);
}
function pfLeftoverShareCap(p){
  if(p.o&&p.o.id==='ondas'&&p.sharePx>0){
    if(p.ondasCapShares!=null&&p.ondasCapShares>=0)return p.ondasCapShares;
    const t=+p.targetDollars||0;
    return Math.max(0,Math.floor(t/p.sharePx));
  }
  return Infinity;
}
function pfTagOndasWholeShareCap(picks,budget){
  const p=picks.find(x=>x.o&&x.o.id==='ondas');
  if(!p||!(p.sharePx>0))return;
  const ref=pfOndasReferenceTargetDollars(budget);
  p.ondasCapDollars=ref;
  p.ondasCapShares=Math.max(0,Math.floor(ref/p.sharePx));
}
function pfTrimOndasAboveTarget(picks){
  const p=picks.find(x=>x.o&&x.o.id==='ondas');
  if(!p||!(p.sharePx>0))return 0;
  const max=pfLeftoverShareCap(p);
  if(!isFinite(max))return 0;
  let freed=0;
  const px=p.sharePx;
  while((p.shares||0)>max){
    p.shares--;
    p.actualDollars=p.shares*px;
    freed+=px;
  }
  return freed;
}
/* 성장이 잔돈을 먼저 쓴 뒤 Ondas가 기준(성장 슬롯 없을 때 목표%)보다 낮으면 성장 1주씩 풀어 옵션(Ondas) 보충 */
function pfFreePoolForOndasReference(picks,budget){
  if(!(budget>0))return 0;
  const ond=picks.find(x=>x.o&&x.o.id==='ondas');
  if(!ond||!(ond.sharePx>0))return 0;
  const ref=pfOndasReferenceTargetDollars(budget);
  const refPct=ref/budget;
  const cap=pfLeftoverShareCap(ond);
  if((ond.shares||0)>=cap||ond.shares*ond.sharePx/budget>=refPct-0.02)return 0;
  const gp=picks.filter(x=>x.bucket==='more'&&x.sharePx>0&&x.shares>0).sort((a,b)=>b.shares*b.sharePx-a.shares*a.sharePx);
  if(!gp.length)return 0;
  const c=gp[0],px=c.sharePx;
  c.shares--;
  c.actualDollars=c.shares*px;
  return px;
}
function pfPickShareCap(budget,p){return Math.max(0,+budget||0)*(p?pfCapPctOf(p):PF_CAP);}
function pfTrimOverCapShares(picks,budget){
  if(!(pfPickShareCap(budget)>0))return 0;
  let freed=0;
  for(let g=0;g<512;g++){
    const over=picks.filter(p=>p.sharePx>0&&p.shares>0&&p.shares*p.sharePx>pfPickShareCap(budget,p)+1e-6);
    if(!over.length)break;
    over.sort((a,b)=>{
      const tb={more:0,wait:1,top:2},ta=tb[a.bucket]??1,tb2=tb[b.bucket]??1;
      return ta-tb2||b.shares*b.sharePx-a.shares*a.sharePx;
    });
    const p=over[0],px=p.sharePx;
    p.shares--;
    p.actualDollars=p.shares*px;
    freed+=px;
  }
  return freed;
}
function pfTrimUntilCoreAtLeastGrowth(picks){
  let freed=0;
  for(let g=0;g<512;g++){
    const core=picks.filter(p=>p.bucket==='top').reduce((s,p)=>s+(p.actualDollars||0),0);
    const growth=picks.filter(p=>p.bucket==='more').reduce((s,p)=>s+(p.actualDollars||0),0);
    if(core+1e-6>=growth)break;
    const gp=picks.filter(p=>p.bucket==='more'&&p.sharePx>0&&p.shares>0).sort((a,b)=>b.shares*b.sharePx-a.shares*a.sharePx);
    if(!gp.length)break;
    const p=gp[0],px=p.sharePx;
    p.shares--;
    p.actualDollars=p.shares*px;
    freed+=px;
  }
  return freed;
}
function pfPalantirDollars(picks){
  const pal=picks.find(p=>p.o.id==='palantir');
  if(!pal||!(pal.sharePx>0))return 0;
  return (pal.shares||0)*pal.sharePx;
}
function pfPalantirStrictlyLeads(picks){
  const pal$=pfPalantirDollars(picks);
  if(!(pal$>0))return false;
  return !picks.some(p=>p.o.id!=='palantir'&&p.sharePx>0&&p.shares>0&&p.shares*p.sharePx>=pal$-1e-9);
}
/* Palantir가 $·% 모두 1위 — SpaceX 등 다른 코어·성장·옵션 포함 */
function pfTrimUntilPalantirStrictLead(picks){
  const pal=picks.find(p=>p.o.id==='palantir');
  if(!pal||!(pal.sharePx>0))return 0;
  let freed=0;
  for(let g=0;g<512;g++){
    const pal$=pfPalantirDollars(picks);
    if(!(pal$>0))break;
    const viol=picks.filter(p=>p.o.id!=='palantir'&&p.sharePx>0&&p.shares>0&&p.shares*p.sharePx>=pal$-1e-9);
    if(!viol.length)break;
    viol.sort((a,b)=>{
      const tb={more:0,wait:1,top:2};
      return (tb[a.bucket]??1)-(tb[b.bucket]??1)||b.shares*b.sharePx-a.shares*a.sharePx;
    });
    const p=viol[0],px=p.sharePx;
    p.shares--;
    p.actualDollars=p.shares*px;
    freed+=px;
  }
  return freed;
}
function pfPalantirLeadPct(picks,budget){
  const pal=picks.find(p=>p.o.id==='palantir');
  if(!pal||!(pal.sharePx>0)||!(pal.shares>0)||!(budget>0))return 1;
  return pal.shares*pal.sharePx/budget;
}
function pfMinAffordableSharePx(picks,budget){
  const palLead=pfPalantirLeadPct(picks,budget);
  let m=Infinity;
  picks.forEach(p=>{
    const px=p.sharePx;
    if(!(px>0))return;
    const next=(p.shares||0)*px+px,cap=pfPickShareCap(budget,p);
    if(cap>0&&next>cap+1e-6)return;
    if(p.o.id!=='palantir'&&budget>0&&next/budget>palLead+1e-9)return;
    if((p.shares||0)+1>pfLeftoverShareCap(p))return;
    m=Math.min(m,px);
  });
  return m;
}
function pfOndasBelowReference(picks,budget){
  const ond=picks.find(x=>x.o&&x.o.id==='ondas');
  if(!ond||!(ond.sharePx>0)||!(budget>0))return false;
  const ref=pfOndasReferenceTargetDollars(budget)/budget;
  const pct=(ond.shares||0)*ond.sharePx/budget;
  return pct+1e-9<ref-0.02&&(ond.shares||0)<pfLeftoverShareCap(ond);
}
function pfGreedySpendLeftover(picks,pool,budget){
  if(!(pool>0))return 0;
  const holdGrowth=pfOndasBelowReference(picks,budget);
  const order=picks.filter(p=>p.sharePx>0).slice().sort((a,b)=>{
    const r=pfSpendRank(a)-pfSpendRank(b);
    return r||a.sharePx-b.sharePx;
  });
  let spent=0;
  const needPalLead=!pfPalantirStrictlyLeads(picks);
  for(let guard=0;guard<4096&&pool>=0.005;guard++){
    let bought=false;
    const palLead=pfPalantirLeadPct(picks,budget);
    const palOnly=needPalLead&&!pfPalantirStrictlyLeads(picks);
    for(const p of order){
      if(palOnly&&p.o.id!=='palantir')continue;
      if(holdGrowth&&p.bucket==='more')continue;
      const px=p.sharePx;
      if(!(px>0)||pool+1e-6<px)continue;
      if((p.shares||0)+1>pfLeftoverShareCap(p))continue;
      const next=(p.shares||0)*px+px,cap=pfPickShareCap(budget,p);
      if(cap>0&&next>cap+1e-6)continue;
      if(p.o.id!=='palantir'&&budget>0&&next/budget>palLead+1e-9)continue;
      p.shares=(p.shares||0)+1;
      p.actualDollars=p.shares*px;
      pool-=px;
      spent+=px;
      bought=true;
      break;
    }
    if(!bought)break;
  }
  return spent;
}
/* 잔돈·못 산 목표$: 구간별 정수 주 후 pro-rata(테스트·가중 검증용) */
function pfRedistLeftoverPool(picks,pool){
  for(let guard=0;guard<48&&pool>=0.005;guard++){
    const recv=picks.filter(p=>p.sharePx>0);
    if(!recv.length)break;
    const wsum=recv.reduce((s,p)=>s+pfCrossTierWeight(p),0);
    if(!(wsum>0))break;
    let spent=0;
    recv.forEach(p=>{
      const slice=pool*(pfCrossTierWeight(p)/wsum);
      const add=Math.floor(slice/p.sharePx);
      if(add>0){
        const cost=add*p.sharePx;
        p.shares+=add;
        p.actualDollars=(p.actualDollars||0)+cost;
        spent+=cost;
      }
    });
    if(spent<0.005)break;
    pool-=spent;
  }
  return pool;
}
function pfEnforceShareCap(picks,budget){
  const freed=pfTrimOverCapShares(picks,budget);
  picks.forEach(p=>{
    p.dollars=+(p.actualDollars||0);
    p.pctTotal=budget?p.dollars/budget:0;
  });
  return freed;
}
/* 구간 안에서만: 목표$ → 정수 주, 못 사는 목표$는 같은 구간 다른 종목에 pro-rata(고정 종목 가중 2×) */
function pfWholeSharesTier(picks){
  if(!picks.length)return;
  picks.forEach(p=>{
    p.targetDollars=+p.dollars||0;
    const px=pfSharePrice(p.o);
    p.sharePx=px;
    if(!(px>0)){p.shares=0;p.cantBuyAtTarget=false;p.needOneShare=false;p.actualDollars=0;return;}
    p.cantBuyAtTarget=px>p.targetDollars;
    p.shares=p.cantBuyAtTarget?0:Math.floor(p.targetDollars/px);
    p.actualDollars=p.shares*px;
    p.needOneShare=p.shares===0&&px>0;
  });
}
/* 0주 종목에 1주 넣기(2026-10-12): 1주가 목표 금액보다 비싸 0주가 된 종목은 남는 돈 + 다른 종목 줄이기로 1주를 맞춘다.
   줄이는 순서: 고정 안 된 것 먼저 → 같은 구간 → 다른 구간(성장 → 코어, 옵션은 맨 끝), 같은 구간이면 금액 큰 것부터. 어느 종목도 1주 밑으로 안 내림. Palantir는 줄이지 않음.
   1주가 한 종목 상한(옵션 12%·전체 28%)보다 크거나 Palantir 금액 이상이면 안 넣는다. 맞춘 뒤 코어 ≥ 성장도 지켜야 함. 못 맞추면 되돌리고 이유를 남긴다. */
const PF_ZERO_WHY={pal:'1주가 Palantir보다 큼',cap:'1주가 한도보다 큼',cash:'예산 부족'};
function pfFitOneShare(picks,pool,budget){
  let spentNet=0;
  const zeros=picks.filter(p=>p.sharePx>0&&!(p.shares>0)).sort((a,b)=>({top:0,more:1,wait:2}[a.bucket]-{top:0,more:1,wait:2}[b.bucket])||b.sc-a.sc);
  for(const z of zeros){
    z.zeroWhy=null;
    const px=z.sharePx,pal$=pfPalantirDollars(picks);
    if(z.o.id!=='palantir'&&pal$>0&&px>=pal$-1e-9){z.zeroWhy='pal';continue}
    if(px>pfPickShareCap(budget,z)+1e-6||px>budget+1e-6){z.zeroWhy='cap';continue}
    const snap=picks.map(p=>[p,p.shares,p.actualDollars]);
    let cash=pool;
    const tierOrd=z.bucket==='top'?{top:0,more:1,wait:2}:z.bucket==='more'?{more:0,top:1,wait:2}:{wait:0,more:1,top:2};
    const donors=()=>picks.filter(p=>p!==z&&p.o.id!=='palantir'&&p.sharePx>0&&p.shares>1)
      .sort((a,b)=>(!!a.locked-!!b.locked)||(tierOrd[a.bucket]??3)-(tierOrd[b.bucket]??3)||b.shares*b.sharePx-a.shares*a.sharePx);
    while(cash+1e-6<px){
      const d=donors()[0];if(!d)break;
      d.shares--;d.actualDollars=d.shares*d.sharePx;cash+=d.sharePx;
    }
    const core=()=>picks.filter(p=>p.bucket==='top').reduce((s,p)=>s+(p.actualDollars||0),0);
    const growth=()=>picks.filter(p=>p.bucket==='more').reduce((s,p)=>s+(p.actualDollars||0),0);
    let ok=cash+1e-6>=px;
    if(ok){z.shares=1;z.actualDollars=px;cash-=px;ok=core()+1e-6>=growth()&&pfPalantirStrictlyLeads(picks)}
    if(!ok){snap.forEach(([p,sh,ad])=>{p.shares=sh;p.actualDollars=ad});z.zeroWhy='cash';continue}
    spentNet+=pool-cash;pool=cash;
  }
  return spentNet;
}
function pfApplyWholeShares(result){
  const budget=Math.max(0,+result.budget||0);
  const byTier={top:[],more:[],wait:[]};
  result.picks.forEach(p=>{(byTier[p.bucket]||byTier.wait).push(p);});
  PF_ORDER.forEach(t=>pfWholeSharesTier(byTier[t]||[]));
  const allPicks=PF_ORDER.flatMap(t=>byTier[t]||[]);
  pfTagOndasWholeShareCap(allPicks,budget);
  let invested=allPicks.reduce((s,p)=>s+(p.actualDollars!=null?p.actualDollars:p.dollars||0),0);
  let pool=Math.max(0,budget-invested);
  for(let guard=0;guard<256;guard++){
    let progress=false;
    const fCap=pfTrimOverCapShares(allPicks,budget);
    const fCore=pfTrimUntilCoreAtLeastGrowth(allPicks);
    const fPal=pfTrimUntilPalantirStrictLead(allPicks);
    const fOnd=pfTrimOndasAboveTarget(allPicks);
    const fOndRef=pfFreePoolForOndasReference(allPicks,budget);
    pool+=fCap+fCore+fPal+fOnd+fOndRef;
    progress=progress||fCap+fCore+fPal+fOnd+fOndRef>0.005;
    const spent=pfGreedySpendLeftover(allPicks,pool,budget);
    pool-=spent;
    progress=progress||spent>0.005;
    if(!progress)break;
  }
  pool-=pfFitOneShare(allPicks,pool,budget);
  pool-=pfGreedySpendLeftover(allPicks,pool,budget);
  allPicks.forEach(p=>{
    if(!(p.sharePx>0)){p.needOneShare=false;return;}
    p.dollars=+(p.actualDollars||0);
    p.pctTotal=budget?p.dollars/budget:0;
    p.needOneShare=p.shares===0;
  });
  result.picks=allPicks.sort((a,b)=>b.dollars-a.dollars);
  invested=result.picks.reduce((s,p)=>s+p.dollars,0);
  result.used=invested;
  result.leftoverCash=Math.max(0,budget-invested);
  return result;
}
function buildPortfolio(){
  pfHydrate();
  const eng=buildPortfolioEngine();
  return pfApplyWholeShares(applyPortfolioLocks(eng,eng.budget,pfState.locks));
}
pfHydrate();

/* ---------- 관점 레이아웃 ---------- */
function packCluster(list,step){
  const pts=[];let i=0,k=0;
  while(i<list.length){
    if(k===0){pts.push([0,0]);i++;k++;continue}
    const R=k*step,cap=Math.max(6,Math.floor(2*Math.PI*R/step)),m=Math.min(cap,list.length-i);
    for(let j=0;j<m;j++){const ang=-Math.PI/2+(j/m)*2*Math.PI+k*.5;pts.push([Math.cos(ang)*R,Math.sin(ang)*R]);}
    i+=m;k++;
  }
  const rad=k<=1?step*.6:(k-1)*step+step*.62;
  return {pts,rad};
}
function flowClusters(cl,maxW,step,gap,tH){
  let x=0,y=0,rowH=0,W_=0;const out=[];
  cl.forEach(c=>{const p=packCluster(c.list,step),dm=p.rad*2;
    if(x>0&&x+dm>maxW){x=0;y+=rowH+gap+tH;rowH=0}
    out.push({c,p,cx:x+p.rad,cy:y+tH+p.rad});
    x+=dm+gap;rowH=Math.max(rowH,dm);W_=Math.max(W_,x-gap);
  });
  return {items:out,w:W_,h:y+tH+rowH};
}
function setPos(n,x,y){n.tx=x;n.ty=y}
function lensLayout(){
  const vis=nodes.filter(n=>visibleNode(n)&&true);
  lensTitles=[];lensDeco=[];
  nodes.forEach(n=>{n.ls=1;n.lop=1;n.lensLab=!n.isHub&&(state.lens==='sos'||state.lens==='order')});
  const L=state.lens,STEP=L==='order'?68:76;
  if(L==='order'){
    const groups={thiel:[],musk:[],karp:[],huang:[],pol:[]};
    vis.forEach(n=>{
      if(n.lead)return;
      let o;
      if(n.plHub||n.plGroup||n.pl)o='karp';
      else if(n.satHub||n.sat||n.satGroup)o=n.hub==='nvidia'?'huang':'musk';
      else if(n.isHub)o=(n.cat==='hub'||n.cat==='a16z')?'pol':(n.cat||'thiel');
      else o=primaryOrd(d0(n))||'pol';
      if(o==='pl')o='karp';
      if(o==='tsl'||o==='spx')o='musk';
      if(o==='nvl')o='huang';
      (groups[o]||groups.pol).push(n);
    });
    function d0(n){return n}
    const blocks={};
    ['thiel','musk','karp','huang','pol'].forEach(o=>{
      const by={};groups[o].forEach(n=>{const l=layerOf(n);(by[l]=by[l]||[]).push(n)});
      const cl=Object.keys(by).sort((a,b)=>LAYORD.indexOf(a)-LAYORD.indexOf(b)||by[b].length-by[a].length).map(l=>({title:l,list:by[l].sort((a,b)=>scNum(b)-scNum(a)||b.deg-a.deg)}));
      const bw=o==='pol'?300:(cl.length>3?660:560);
      const fl=flowClusters(cl,bw,STEP,22,22);
      blocks[o]={fl,o};
    });
    const HEAD=100,PADG=70;
    const w1=Math.max(blocks.thiel.fl.w,blocks.karp.fl.w),w2=Math.max(blocks.musk.fl.w,blocks.huang.fl.w);
    const h1=Math.max(blocks.thiel.fl.h,blocks.musk.fl.h)+HEAD,h2=Math.max(blocks.karp.fl.h,blocks.huang.fl.h)+HEAD;
    const X={thiel:0,karp:0,musk:w1+PADG,huang:w1+PADG},Y={thiel:0,musk:0,karp:h1+PADG*.7,huang:h1+PADG*.7};
    const TW=w1+w2+PADG;
    ['thiel','musk','karp','huang'].forEach(o=>{
      const b=blocks[o],cw=o==='thiel'||o==='karp'?w1:w2,ox=X[o]+(cw-b.fl.w)/2,oy=Y[o]+HEAD;
      const lead=nid[o];setPos(lead,X[o]+cw/2,Y[o]+34);
      lensTitles.push({id:'t_'+o,text:REGNAME[o],x:X[o]+cw/2,y:Y[o]-6,c:catColor(o)});
      lensDeco.push({t:'glow',cx:X[o]+cw/2,cy:Y[o]+(b.fl.h+HEAD)/2,rx:cw/2+50,ry:(b.fl.h+HEAD)/2+40,c:catColor(o)});
      b.fl.items.forEach(it=>{
        it.c.list.forEach((n,i)=>setPos(n,ox+it.cx+it.p.pts[i][0],oy+it.cy+it.p.pts[i][1]));
        lensTitles.push({id:'lt_'+o+it.c.title,text:it.c.title,x:ox+it.cx,y:oy+it.cy-it.p.rad-8,c:K('#9AA7BA'),sm:true});
        lensDeco.push({t:'ring',cx:ox+it.cx,cy:oy+it.cy,r:it.p.rad+8,c:catColor(o)});
      });
    });
    const pb=blocks.pol,py=Math.max(Y.karp+h2,Y.huang+h2)+PADG*.6;
    if(groups.pol.length){
      const ox=TW/2-pb.fl.w/2;
      pb.fl.items.forEach(it=>{it.c.list.forEach((n,i)=>setPos(n,ox+it.cx+it.p.pts[i][0],py+50+it.cy+it.p.pts[i][1]));
        lensTitles.push({id:'lt_pol',text:'정치 브랜치 · 미확인 노드',x:ox+it.cx,y:py+50+it.cy-it.p.rad-8,c:K('#9AA7BA'),sm:true});});
      VH=py+50+pb.fl.h+40;
    }else VH=Y.karp+h2+40;
    VW=TW;
    // 좌표를 양수 여백으로
    nodes.forEach(n=>{if(n.tx!=null&&vis.includes(n)){n.tx+=50;n.ty+=60}});
    lensTitles.forEach(t=>{t.x+=50;t.y+=60});lensDeco.forEach(d=>{d.cx+=50;d.cy+=60});
    VW+=100;VH+=90;
  }else if(L==='sos'){
    const rings=['core','strong','comp','none','unk'];
    const by={};rings.forEach(r=>by[r]=[]);
    const side=[];
    vis.forEach(n=>{if(n.lead)return; if(n.isHub)side.push(n); else by[sosRole(n)].push(n)});
    side.sort((a,b)=>(a.kind==='person'?0:1)-(b.kind==='person'?0:1));
    const ordIdx=n=>['thiel','musk','huang','karp'].indexOf(primaryOrd(n)||'');
    rings.forEach(r=>by[r].sort((a,b)=>(ordIdx(a)<0)-(ordIdx(b)<0)||ordIdx(a)-ordIdx(b)||scNum(b)-scNum(a)));
    const leadR=148;
    let rad=0,prev=leadR+118;const RR={};
    rings.forEach(r=>{const n=by[r].length;if(!n){RR[r]=null;return}
      const need=n*STEP/(2*Math.PI*.86);
      rad=Math.max(prev+96,need);RR[r]=rad;prev=rad;});
    const cx=rad+170,cy=rad+150;
    const leadAng={thiel:-90,musk:0,huang:90,karp:180};
    ['thiel','musk','huang','karp'].forEach(id=>{const n=nid[id];if(!n||!vis.includes(n))return;const a=leadAng[id]*Math.PI/180;setPos(n,cx+Math.cos(a)*leadR,cy+Math.sin(a)*leadR)});
    lensDeco.push({t:'ring',cx,cy,r:leadR+86,c:K('#E7E1D6'),dash:true});
    lensTitles.push({id:'sr_origin',text:'출발점 · 네 사람',x:cx,y:cy-leadR-86-10,c:K('#E7E1D6'),sm:true});
    lensDeco.push({t:'glow',cx,cy,rx:rad+90,ry:rad+90,c:LT(C('acc'),K('#FBBF24'))});
    rings.forEach(r=>{const n=by[r].length;if(!n)return;
      const R=RR[r];
      const label=SOSN[r]+' · '+n;
      const px=[...label].reduce((a,c)=>a+(c.charCodeAt(0)>255?10.2:6.2),14);
      const need=px/2/0.32+46;
      const gapDeg=Math.max(36,Math.min(74,Math.asin(Math.min(.94,need/R))*2*180/Math.PI));
      lensDeco.push({t:'ring',cx,cy,r:R+30,c:SOSC[r],dash:true});
      const start=(-90+gapDeg/2)*Math.PI/180,span=(360-gapDeg)*Math.PI/180;
      by[r].forEach((nn,i)=>{const ang=start+(n===1?span/2:span*(n<2?0:i/(n-1)));setPos(nn,cx+Math.cos(ang)*R,cy+Math.sin(ang)*R)});
      lensTitles.push({id:'sr_'+r,text:label,x:cx,y:cy-R-30-6,c:SOSC[r],sm:true});
    });
    const pitch=112,colW=188,cols=side.length>12?2:1,rows=Math.max(1,Math.ceil(side.length/cols));
    const stripX=cx+rad+300,span=(rows-1)*pitch,sideTop=Math.max(120,cy-span/2);
    side.forEach((n,i)=>{const c=i%cols,r=Math.floor(i/cols);setPos(n,stripX+c*colW,sideTop+r*pitch)});
    const bandW=cols*colW+36,bandH=span+pitch+8;
    lensDeco.push({t:'band',x:stripX-colW/2-8,y:sideTop-78,w:bandW,h:bandH+62,c:K('#94A3B8')});
    lensTitles.push({id:'sr_side',text:'인물·조직 · '+side.length,x:stripX-colW/2+8,y:sideTop-58,c:K('#94A3B8'),sm:true,anc:'start'});
    VW=stripX+(cols-1)*colW+colW/2+48;VH=Math.max(cy*2,sideTop+span+pitch+48);
  }
  nodes.forEach(n=>{if(n.tx==null||!vis.includes(n)){if(n.pl){const g=nid['plg_'+n.ptype];n.tx=g?g.tx:VW/2;n.ty=g?g.ty:VH/2}else{n.tx=n.tx==null?VW/2:n.tx;n.ty=n.ty==null?VH/2:n.ty}}});
  relax();
}

function boxOf(n){
  const L=n.ls||1,lens=!baseLike();
  const hw=Math.max(n.hw*L+(n.lead?13:7),(n.dflt||n.lensLab)?(lens?38:n.isHub?66:56):0),lh=(n.dflt||n.lensLab)?(lens?22:24):9;
  return {hw,top:n.r*L+(n.lead?13:7),bot:n.r*L+lh+(n.lead?6:0)};
}
function relax(){
  const vis=nodes.filter(visibleNode);
  vis.forEach(n=>{n.bx=boxOf(n);n.x=n.tx;n.y=n.ty;});
  const pad=5;
  for(let it=0;it<600;it++){
    let moved=0;
    for(let i=0;i<vis.length;i++){const A=vis[i];
      for(let j=i+1;j<vis.length;j++){const B=vis[j];
        const ox=(A.bx.hw+B.bx.hw+pad)-Math.abs(A.x-B.x);
        if(ox<=0)continue;
        const aTop=A.y-A.bx.top,aBot=A.y+A.bx.bot,bTop=B.y-B.bx.top,bBot=B.y+B.bx.bot;
        const oy=Math.min(aBot,bBot)-Math.max(aTop,bTop)+pad;
        if(oy<=0)continue;
        const fa=A.lead?0:1,fb=B.lead?0:1;
        if(!fa&&!fb)continue;
        const wa=fa/(fa+fb),wb=fb/(fa+fb);
        if(ox<oy){const dir=A.x<B.x?-1:1;A.x+=dir*ox*wa;B.x-=dir*ox*wb;}
        else{const dir=(A.y+(A.bx.bot-A.bx.top)/2)<(B.y+(B.bx.bot-B.bx.top)/2)?-1:1;A.y+=dir*oy*wa;B.y-=dir*oy*wb;}
        moved++;
      }
    }
    vis.forEach(n=>{if(n.lead)return;n.x+=(n.tx-n.x)*.012;n.y+=(n.ty-n.y)*.012;
      n.x=Math.max(n.bx.hw+6,Math.min(VW-n.bx.hw-6,n.x));n.y=Math.max(n.bx.top+30,Math.min(VH-n.bx.bot-10,n.y));});
    if(!moved&&it>40)break;
  }
  if(baseLike())collideNodes(vis);
  nodes.forEach(n=>{if(!visibleNode(n)&&(n.pl||n.sat)){const g=nid[n.pl?'plg_'+n.ptype:n.ptype.replace('|','g_')];if(g){n.x=g.x;n.y=g.y}}n.fx=n.fy=null});
}
/* 겹침 방지 : 사각 밀어내기 뒤에 원 충돌(d3.forceCollide)을 한 번 더 건다.
   반지름 = 노드 반지름 × 화면 배율 + 링·점수 호·배지·라벨 여유. 허브/리드(고정점)는 안 움직이고 나머지가 비킨다. */
const COLL_Z=1.34;
function collRad(n){
  const base=n.cap?Math.max(n.hw||0,(n.capH||0)/2,n.r):n.r;
  const deco=n.lead?15:n.isHub?9:(n.sc!=null?9:6)+(n.gov_||n.unvN?3:0);
  return base*COLL_Z+deco+(n.dflt?6:2);
}
function collideNodes(vis){
  const ns=vis.filter(n=>!n.isHub||!n.lead);
  vis.forEach(n=>{n.cr=collRad(n);if(n.lead){n.fx=n.x;n.fy=n.y}});
  const sim=d3.forceSimulation(vis).alpha(1).alphaDecay(0).velocityDecay(.5).force('x',null).force('y',null)
    .force('c',d3.forceCollide(n=>n.cr).strength(1).iterations(4)).stop();
  for(let i=0;i<260;i++)sim.tick();
  vis.forEach(n=>{n.fx=n.fy=null;n.vx=n.vy=0});
}
/* ---------- 렌더 ---------- */
const zoomG=svg.append('g');
const gD=zoomG.append('g').attr('class','deco'),gR=zoomG.append('g').attr('class','regions'),gL=zoomG.append('g'),gN=zoomG.append('g');
const gO=svg.append('g').attr('class','overlay');
const gRT=gO.append('g'),gEL=gO.append('g'),gLab=gO.append('g');
const isCross=l=>!(homeOf[l.target.id]===l.source.id||homeOf[l.source.id]===l.target.id||(l.source.lead&&l.target.mid)||(l.target.lead&&l.source.mid));
links.forEach(l=>{l.cross=isCross(l);const h=(l.source.id+l.target.id);let s=0;for(let i=0;i<h.length;i++)s=(s*31+h.charCodeAt(i))|0;l.sgn=(s&1)?1:-1;});
const EKO={tie:0,p:1,u:2,sup:3,inv:4,own:5,c:6};
const linkSel=gL.selectAll('path').data(links).join('path').attr('class',d=>'link '+d.ek).attr('stroke',d=>EK[d.ek]);
linkSel.sort((a,b)=>(EKO[a.ek]||0)-(EKO[b.ek]||0));
const nodeSel=gN.selectAll('g').data(nodes,d=>d.id).join('g').attr('class',d=>'node'+(d.lead?' big':d.mid?' mid':'')+(d.isHub?' hub':'')).attr('data-id',d=>d.id);
const STARP='M0,-5.2L1.5,-1.6L5.2,-1.6L2.3,0.7L3.4,4.5L0,2.3L-3.4,4.5L-2.3,0.7L-5.2,-1.6L-1.5,-1.6Z';
const SHIELD='M0,-6.5L5.6,-4.2V0.6C5.6,3.8 2.9,5.8 0,7C-2.9,5.8 -5.6,3.8 -5.6,0.6V-4.2Z';
function badge(g,kind,x,y){
  const b=g.append('g').attr('class','bdg '+kind).attr('transform',`translate(${x},${y}) scale(.68)`);
  b.append('title').text({ex:'제외 · 명단에서 빠진 기업',unv:'미확인 · 출처로 확인되지 않은 연결',dh:'선점 후보 · 선점 탭에서 확인',govA:'미국 정부 계약 금액이 공개돼 있어요',govP:'미국 정부 사업 참여(금액은 미공개)'}[kind]||'');
  if(kind==='ex'){b.append('circle').attr('r',7.6).attr('fill',TH.red).attr('stroke','#fff').attr('stroke-width',1.4);b.append('path').attr('d','M-3,-3L3,3M3,-3L-3,3').attr('stroke','#fff').attr('stroke-width',2).attr('stroke-linecap','round');}
  else if(kind==='unv'){b.append('circle').attr('r',7.6).attr('fill',TH.yel).attr('stroke','#111').attr('stroke-width',1.2);b.append('text').attr('dy','.36em').attr('class','bt').text('?');}
  else if(kind==='dh'){b.append('circle').attr('r',8).attr('fill',KB('#0b0f16')).attr('stroke',catColor('dh')).attr('stroke-width',1.4);b.append('path').attr('d',STARP).attr('transform','scale(1.05)').attr('fill',catColor('dh'));}
  else if(kind==='govA'||kind==='govP'){const A=kind==='govA';b.append('path').attr('d',SHIELD).attr('fill',A?LT(C('gov'),G('#2F5BD2')):KB('#0b0f16')).attr('stroke',A?'#fff':LT(C('gov'),G('#8FB0FF'))).attr('stroke-width',1.3).attr('stroke-dasharray',A?null:'2.2 1.6');b.append('path').attr('d',STARP).attr('transform','scale(.62) translate(0,-.6)').attr('fill',A?'#fff':LT(C('gov'),G('#8FB0FF')));}
}
function faceImg(g,d,r){
  const cid='cf-'+d.id;g.append('clipPath').attr('id',cid).append('circle').attr('r',r-2.2);
  g.append('circle').attr('class','faceBg').attr('r',r-2.2).attr('fill',KB('#0b0e14'));
  g.append('image').attr('class','face').attr('href','assets/faces/'+FACES[d.id].f).attr('x',-r).attr('y',-r).attr('width',2*r).attr('height',2*r).attr('preserveAspectRatio','xMidYMid slice').attr('clip-path',`url(#${cid})`);
  g.append('title').text(d.name+' · 사진: Wikimedia Commons ('+FACES[d.id].lic+')');
}
function fitFs(txt,r,mx){const l=Math.max(1,[...txt].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.6:1),0));return Math.min(mx,(r*1.7)/(l*.62))}
function initials(n){const w=n.name.replace(/[()·.]/g,' ').split(/\s+/).filter(Boolean);if(/[가-힣]/.test(n.name))return n.name.replace(/\s/g,'').slice(0,2);return (w.length>1?w.slice(0,3).map(x=>x[0]).join(''):n.name.slice(0,3)).toUpperCase()}
/* 로고·사진이 없는 허브는 그림 아이콘 대신 짧은 한글 글자 배지로 표시한다(아이콘만으로는 뜻이 안 읽혀서). */
const HUBTX={thielmacro:'매크로',paypalmafia:'페이팔',atomic:'아토믹',politics:'정치',a16zad:'AD',pcast:'자문위',e8vc:'8VC',plhub:'파트너',plg_a:'상업',plg_b:'방산',plg_c:'고객',plg_d:'투자',plg_e:'AIP',plg_f:'해외',plg_g:'경쟁',teslag_a:'배터리',teslag_b:'충전',teslag_c:'고객',spacexg_a:'통신',spacexg_b:'발사',nvidiag_a:'시스템',nvidiag_b:'설계',nvidiag_c:'클라우드',sathub_tesla:'Tesla',sathub_spacex:'SpaceX',sathub_nvidia:'NVIDIA'};
const hubTxt=d=>HUBTX[d.id]||String(d.name||'').replace(/\(.*$/,'').trim().slice(0,3);
{
  let defs=svg.select('defs');
  if(defs.empty())defs=svg.insert('defs',':first-child');
  if(defs.select('#nglow').empty()){
    const f=defs.append('filter').attr('id','nglow').attr('x','-70%').attr('y','-70%').attr('width','240%').attr('height','240%');
    f.append('feGaussianBlur').attr('in','SourceGraphic').attr('stdDeviation','2.8');
  }
}
function buildNodeShape(d){
  const g=d3.select(this),c=LT(nodeColor(d),catColor(d.cat)),ring=d.unvN?TH.yel:c,r=d.r;
  g.append('circle').attr('class','selring').attr('r',(d.cap?d.hw:r)+10).attr('fill','none');
  if(d.lead){
    g.append('circle').attr('class','glow').attr('r',r+10).attr('fill',c).attr('fill-opacity',.55).attr('filter','url(#nglow)');
    g.append('circle').attr('class','halo').attr('r',r+11).attr('fill','none').attr('stroke',c).attr('stroke-opacity',.55).attr('stroke-dasharray','2.4 4.5').attr('stroke-width',1.6);
    g.append('circle').attr('class','shape').attr('r',r).attr('fill',c).attr('stroke',c).attr('stroke-width',3.6);
    if(FACES[d.id])faceImg(g,d,r);else g.append('text').attr('class','ini').attr('dy','.36em').text(INI[d.id]);
  }else if(d.isHub&&d.kind==='person'){
    g.append('circle').attr('class','glow').attr('r',r+7).attr('fill',d.unv?TH.yel:c).attr('fill-opacity',.5).attr('filter','url(#nglow)');
    g.append('circle').attr('class','shape').attr('r',r).attr('fill',d.unv?KB('#1b2230'):c).attr('fill-opacity',d.unv?1:.9).attr('stroke',ring).attr('stroke-width',2.8).attr('stroke-dasharray',d.unv?'4 3':null);
    if(FACES[d.id])faceImg(g,d,r);else g.append('text').attr('class','ini sm').attr('dy','.36em').style('fill',d.unv?TH.yel:K('#0b0e14')).text(INI[d.id]||initials(d));
    if(d.unvN)badge(g,'unv',r*.75,-r*.75);
  }else if(d.isHub){
    const S=r*1.25;
    if(d.cap){
      const bw=d.capW/2,bh=d.capH/2;
      g.append('rect').attr('class','shape').attr('x',-bw).attr('y',-bh).attr('width',d.capW).attr('height',d.capH).attr('rx',6).attr('fill',KB('#F4F6FA')).attr('stroke',ring).attr('stroke-width',2.4).attr('stroke-dasharray',d.unv?'4 3':null);
      const cid='cp-'+d.id;g.append('clipPath').attr('id',cid).append('rect').attr('x',-bw+1.2).attr('y',-bh+1.2).attr('width',d.capW-2.4).attr('height',d.capH-2.4).attr('rx',5);
      g.append('image').attr('href','assets/logos/'+d.logo.f).attr('x',-(d.capW-12)/2).attr('y',-(d.capH-8)/2).attr('width',d.capW-12).attr('height',d.capH-8).attr('preserveAspectRatio','xMidYMid meet').attr('clip-path',`url(#${cid})`);
    }else if(d.logo){
      g.append('rect').attr('class','shape').attr('x',-S).attr('y',-S).attr('width',2*S).attr('height',2*S).attr('rx',6).attr('fill',KB('#F4F6FA')).attr('stroke',ring).attr('stroke-width',2.4).attr('stroke-dasharray',d.unv?'4 3':null);
      const iw=S*1.5;g.append('image').attr('href','assets/logos/'+d.logo.f).attr('x',-iw/2).attr('y',-iw/2).attr('width',iw).attr('height',iw).attr('preserveAspectRatio','xMidYMid meet');
    }else{
      g.append('rect').attr('class','shape').attr('x',-S).attr('y',-S).attr('width',2*S).attr('height',2*S).attr('rx',6).attr('fill',c).attr('fill-opacity',d.unv?.08:.28).attr('stroke',ring).attr('stroke-width',2.4).attr('stroke-linejoin','round').attr('stroke-dasharray',d.unv?'4 3':null);
      if(HUB_ICON[d.id]){const ic=g.append('g').attr('class','hub-ico').attr('transform',`scale(${(S*1.25/24).toFixed(3)}) translate(-12,-12)`);ic.append('path').attr('d',ICON_D[HUB_ICON[d.id]])}else{const ht=hubTxt(d);g.append('text').attr('class','tkb hubtx').attr('dy','.36em').style('font-size',fitFs(ht,S*1.05,15)+'px').style('fill',d.unv?TH.yel:null).text(ht);}
    }
    if(d.unvN)badge(g,'unv',(d.cap?d.capW/2:S)*.8,-(d.cap?d.capH/2:S)*.8);
  }else{
    const dim=(d.pl||d.sat)&&d.conf==='부분확인';
    const thin=d.ev&&d.ev.thin;
    const disc=discoveryTier(d);
    const discId=disc&&disc.id;
    /* 발견 레이어: 보석=강한 glow · 원석=amber 이중 링 · 미발견=낮은 채도+점선 (크기·본색 유지) */
    const glowC=discId==='gem'?DISC.gem.color:discId==='rough'?DISC.rough.color:c;
    const glowOp=discId==='gem'?.72+(d.prom||0)*.2:discId==='rough'?.55+(d.prom||0)*.2:discId==='fog'?.22+(d.prom||0)*.12:thin?.42+(d.prom||0)*.22:.5+(d.prom||0)*.32;
    if(!d.cap)g.append('circle').attr('class','glow').attr('r',r+(discId==='gem'?11:8)).attr('fill',glowC).attr('fill-opacity',glowOp).attr('filter','url(#nglow)');
    if(discId==='gem'){
      g.append('circle').attr('class','disc-ring gem').attr('r',(d.cap?d.capH/2:r)+7).attr('fill','none').attr('stroke',DISC.gem.color).attr('stroke-width',2.2).attr('stroke-opacity',.85);
    }else if(discId==='rough'){
      g.append('circle').attr('class','disc-ring rough').attr('r',(d.cap?d.capH/2:r)+6.5).attr('fill','none').attr('stroke',DISC.rough.color).attr('stroke-width',1.8).attr('stroke-opacity',.9);
      g.append('circle').attr('class','disc-ring rough2').attr('r',(d.cap?d.capH/2:r)+9).attr('fill','none').attr('stroke',DISC.rough.color).attr('stroke-width',1.2).attr('stroke-opacity',.45).attr('stroke-dasharray','2.5 3');
    }
    g.append('circle').attr('class','track').attr('r',(d.cap?d.capH/2:r)+5).attr('fill','none').style('display',d.cap?'none':null);
    if(d.sc!=null&&!d.cap){
      const arc=d3.arc().innerRadius(r+3).outerRadius(r+6).startAngle(0).endAngle(Math.PI*2*Math.max(.03,Math.min(1,d.ev.v/100)));
      g.append('path').attr('class','sarc').attr('d',arc()).attr('fill',c).attr('opacity',d.st==='sub'||d.st==='range'?.6:1);
    }
    const fogDash=discId==='fog';
    const sw=(thin||fogDash?2.7:3.1)+(d.prom||0)*(thin||fogDash?.4:.9);
    const dash=(d.unvN||dim||thin||fogDash)?(fogDash?'2.6 2.8':(thin&&!d.unvN&&!dim?'3.2 2.4':'5 3')):null;
    let bw=r,bh=r;
    const fillOp=discId==='fog'?.72:1;
    if(d.cap&&d.logo){
      bw=d.capW/2;bh=d.capH/2;
      g.append('rect').attr('class','shape').attr('x',-bw).attr('y',-bh).attr('width',d.capW).attr('height',d.capH).attr('rx',bh).attr('fill',KB('#F4F6FA')).attr('fill-opacity',fillOp).attr('stroke',ring).attr('stroke-width',sw).attr('stroke-dasharray',dash);
      if(d.sc!=null){g.append('rect').attr('x',-bw+4).attr('y',bh+3.5).attr('width',d.capW-8).attr('height',3).attr('rx',1.5).attr('fill','rgba(255,255,255,.14)');g.append('rect').attr('x',-bw+4).attr('y',bh+3.5).attr('width',(d.capW-8)*Math.min(1,d.sc/5)).attr('height',3).attr('rx',1.5).attr('fill',c);}
    }else{
      g.append('circle').attr('class','shape').attr('r',r).attr('fill',d.logo?KB('#F4F6FA'):d3.color(c).darker(thin||fogDash?.85:.95)).attr('fill-opacity',d.logo?fillOp:1).attr('stroke',ring).attr('stroke-width',sw).attr('stroke-dasharray',dash);
    }
    if(d.logo){
      const cid='cp-'+d.id;
      const cp=g.append('clipPath').attr('id',cid);
      if(d.cap)cp.append('rect').attr('x',-bw+1.2).attr('y',-bh+1.2).attr('width',d.capW-2.4).attr('height',d.capH-2.4).attr('rx',bh-1.2);else cp.append('circle').attr('r',r-1.2);
      const a=d.logo.a;let iw,ih;
      if(d.cap){iw=d.capW-14;ih=d.capH-9}else if(a>1.35){iw=r*1.68;ih=iw/a}else{iw=r*1.44;ih=r*1.44}
      g.append('image').attr('href','assets/logos/'+d.logo.f).attr('x',-iw/2).attr('y',-ih/2).attr('width',iw).attr('height',ih).attr('preserveAspectRatio','xMidYMid meet').attr('clip-path',`url(#${cid})`).attr('opacity',(dim?.8:1)*(discId==='fog'?.75:1));
    }else{
      const t=(d.tkShort&&!/^\d+$/.test(d.tkShort))?d.tkShort:initials(d);
      g.append('text').attr('class','tkb').attr('dy','.36em').style('font-size',fitFs(t,r,17)+'px').attr('opacity',discId==='fog'?.8:1).text(t);
    }
    const bx=d.cap?bw*.86:r*.72,by=d.cap?-bh*.9:-r*.72;
    if(d.unvN)badge(g,'unv',bx,by);
    if(d.gov_)badge(g,d.gov_==='amt'?'govA':'govP',d.cap?bw*.86:r*.78,d.cap?bh*.9:r*.78);
  }
}
nodeSel.each(buildNodeShape);
function rebuildNodes(){nodeSel.each(function(){d3.select(this).selectAll('*').remove()});nodeSel.each(buildNodeShape)}
/* 라벨 (화면 좌표 오버레이) */
const fmtSc=o=>o.st==='range'?'2.3~2.6':fmt(o.sc)+(o.st==='sub'?'*':'');
const fmtFinal=o=>{const f=finalScore(o);return f&&f.v>=0?String(Math.round(f.v)):'';};
const chartLab=n=>n.name.replace(/ \(.*\)$/,'').replace(/ \/ .*/,'');
const labSel=gLab.selectAll('g.lab').data(nodes,d=>d.id).join('g').attr('class',d=>'lab'+(d.lead?' lead':d.isHub?' hubl':''));
labSel.each(function(d){
  const g=d3.select(this);g.append('path').attr('class','leader');g.append('rect').attr('class','chip').attr('rx',7).style('display','none');
  const t=g.append('text').style('font-size',d.labFs+'px').style('font-weight',d.labW);
  t.append('tspan').attr('class','n').text(chartLab(d));
  if(d.plHub||d.satHub||d.plGroup||d.satGroup)t.append('tspan').attr('class','c').attr('dx',5);
  if(!d.isHub)t.append('tspan').attr('class','s').attr('dx',6).text('');
});
function ringColor(d){
  const L=state.lens;
  if(L==='order'){const o=primaryOrd(d);return o?catColor(o):K('#64748B')}
  if(L==='sos')return SOSC[sosRole(d)];
  return d.unvN?TH.yel:LT(nodeColor(d),catColor(d.cat));
}
function baseFill(d){return LT(nodeColor(d),catColor(d.cat))}
function lensSuffix(d){
  if(d.isHub)return '';
  const L=state.lens;
  if(L==='order'){const P=peopleOf(d);return P.direct.map(o=>ORDN[o][0]).join('·')}
  if(L==='sos')return '';
  return ''; /* 지도 이름표에는 점수 숫자를 붙이지 않는다(점수는 옆 패널에) */
}
function applyLensStyle(anim){
  const B=bookNow();
  svg.attr('data-lens',state.lens).attr('data-book',B?state.lens:null).style('--book',B?B.color:null);
  const sel=nodeSel.filter(d=>!d.isHub);
  const tr=x=>anim?x.transition().duration(600):x;
  tr(sel.select('.shape')).attr('stroke',d=>ringColor(d));
  tr(sel.select('.sarc')).attr('fill',d=>baseLike()?LT(nodeColor(d),catColor(d.cat)):ringColor(d));
  labSel.select('tspan.s').text(d=>lensSuffix(d)).attr('class',d=>'s'+(!baseLike()&&!d.isHub?' lz':''));
  labSel.each(d=>{d.lw=null});
}
function linkPath(d){
  if(d.source.x==null||d.target.x==null||d.source.y==null||d.target.y==null)return '';
  const sx=d.source.x,sy=d.source.y,tx=d.target.x,ty=d.target.y;
  if(!d.cross)return `M${sx},${sy}L${tx},${ty}`;
  const mx=(sx+tx)/2,my=(sy+ty)/2,dx=tx-sx,dy=ty-sy,L=Math.hypot(dx,dy)||1,o=Math.min(60,L*.14)*d.sgn;
  d.cx=mx-dy/L*o;d.cy=my+dx/L*o;return `M${sx},${sy}Q${d.cx},${d.cy} ${tx},${ty}`;
}
function midPt(d){ if(!d.cross)return [(d.source.x+d.target.x)/2,(d.source.y+d.target.y)/2]; return [.25*d.source.x+.5*d.cx+.25*d.target.x,.25*d.source.y+.5*d.cy+.25*d.target.y]; }
/* 스테이지가 좁거나 줌아웃일수록 라벨을 더 촘촘히. 고정 +12/+14 아님. */
const chartDens=(k=1)=>{
  if(!W)return 0;
  let lv=W<560?2:W<900?1:0;
  if(k<.8)lv=Math.max(lv,2);
  else if(k<.98)lv=Math.max(lv,1);
  return lv;
};
const nodeScale=()=>{
  const k=isFinite(state.k)&&state.k>0?state.k:1;
  const z=Math.max(.95,Math.min(1.58,1.2*Math.pow(Math.max(k,.35),-.4)));
  const f=W<480?.7:W<640?.8:W<900?.9:1;
  return z*f;
};
const hullLine=d3.line().curve(d3.curveCatmullRomClosed.alpha(.55));
const REGNAME={thiel:'THIEL 코어',musk:'MUSK 질서',huang:'HUANG · NVIDIA 질서',karp:'KARP · PALANTIR 질서',a16z:'A16Z 네트워크',bio:'바이오 후보'};
const REGSHORT={thiel:'THIEL',musk:'MUSK',huang:'HUANG',karp:'KARP',a16z:'A16Z',bio:'BIO'};
const hubCntNum=n=>{const s=String(n.cnt||'');const m=s.match(/(\d+)\s*$/);return m?m[1]:s};
const isCntHub=n=>!!(n&&(n.plHub||n.satHub||n.plGroup||n.satGroup));
/* 드로어 칩: 칸 폭으로 몇 개 보여줄지 잡음 (고정 N 아님) */
function chipCap(avgPx=86,minN=2,maxN=14){
  const el=$('#drawerCol')||$('#drawer');
  const w=el&&el.clientWidth?el.clientWidth:280;
  return Math.max(minN,Math.min(maxN,Math.floor((w-36)/avgPx)));
}
/* 관계도: 드로어 폭에 맞게 둘레 노드 수 */
function radialCap(minN=6,maxN=16){
  const el=$('#drawerCol')||$('#drawer');
  const w=el&&el.clientWidth?el.clientWidth:280;
  return Math.max(minN,Math.min(maxN,Math.floor((w-48)/26)));
}
let regRects=[];
/* 영역 초점: 선은 전부 두고, 채움은 한 곳(기본 Thiel). 다른 버튼을 누르면 그 한 곳으로 바뀐다. */
const AF_ORDER=[['thiel','Thiel'],['musk','Musk'],['huang','Huang'],['karp','Karp'],['ff','FF'],['a16z','a16z'],['e8vc','8VC'],['baillie','Baillie']];
const AF={sel:['thiel'],inn:new Set(),ov:new Set(),_ids:new Map()};
const afHere=()=>state.view==='network'&&state.lens==='base'&&!lineageOn;
const afQuiet=()=>afHere()&&!state.sel&&!state.q&&state.k<1.22&&(!NV||NV.year==null);
function afStruct(n){return !!(n&&(n.plHub||n.plGroup||n.satHub||n.satGroup))}
function afIds(k){
  if(AF._ids.has(k))return AF._ids.get(k);
  const ids=new Set();
  const add=n=>{if(!n||n.isHub||afStruct(n))return;ids.add(n.id)};
  nodes.forEach(n=>{if(n.reg===k)add(n)});
  const B=BOOK[k];if(B)B.focus.forEach(id=>add(nid[id]));
  const h=nid[k];
  if(h)h.adj.forEach(a=>{if(a.l&&a.l.type!=='c'&&a.l.type!=='u')add(a.o)});
  AF._ids.set(k,ids);return ids;
}
function afRecompute(){
  if(AF.sel.length>1)AF.sel=AF.sel.slice(-1);
  AF.inn=new Set();AF.sel.forEach(k=>afIds(k).forEach(id=>AF.inn.add(id)));
  AF.ov=new Set();
}
function afToggle(k){
  if(!AF_ORDER.some(x=>x[0]===k))return;
  AF.sel=[k];
  afRecompute();
  if(lineageOn)setLineage(false);
  if(state.lens!=='base'){setLens('base');return}
  renderChips();refresh();
}
function hullOf(ns){
  const pts=[];
  (ns||[]).forEach(n=>{
    if(!n||!isFinite(n.x)||!isFinite(n.y))return;
    const rr=Math.max(20,(n.hw||n.r||16)+(n.dflt?26:18)),ry=Math.max(16,(n.r||16)+(n.dflt?26:18));
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2;pts.push([n.x+Math.cos(a)*rr,n.y+Math.sin(a)*ry])}
  });
  return pts.length>=3?d3.polygonHull(pts):null;
}
function afChrome(){
  afRecompute();
  const here=afHere();
  const rail=$('#afRail'),card=$('#afCard');
  if(rail){
    rail.hidden=!here;
    rail.innerHTML=here?AF_ORDER.map(([k,lab])=>{
      const on=AF.sel.includes(k);
      return `<button type="button" class="afb${on?' on':''}" data-af="${k}" style="--c:${RG(k)||'#8a94a6'}" aria-pressed="${on?'true':'false'}" title="${esc(lab)} 영역"><i></i>${lab}</button>`;
    }).join(''):'';
    $$('button[data-af]',rail).forEach(b=>b.onclick=()=>afToggle(b.dataset.af));
  }
  if(card){card.hidden=true;card.innerHTML=''}
  if(svg)svg.classed('af-on',here).classed('af-quiet',afQuiet());
  const key=here?(AF.sel[0]||''):'';
  if(key!==afBoardShown){afBoardShown=key;afRenderBoard()}
  else afMarkSel();
}
let afBoardShown='';
function afNice(n){return String((n&&(n.figure||n.name))||'').replace(/ \(.*\)$/,'').replace(/ \/ .*/,'')}
function afCardMark(n){
  const fc=faceOf(n.name,n.isHub?n.id:null);
  if(fc&&(n.isHub||n.kind==='person'||n.lead))return `<span class="afc-av ph"><img src="assets/faces/${fc.f}" alt=""></span>`;
  const lg=logoOf(n);
  if(lg)return `<span class="afc-av lg"><img src="assets/logos/${lg.f}" alt=""></span>`;
  return `<span class="afc-av ini">${esc(koBadge(n))}</span>`;
}
function afCardHTML(n,i,lead){
  const sc=shownScore(n);
  const on=state.sel&&state.sel.id===n.id;
  const sub=n.isHub?(n.kind==='person'?'인물':'펀드'):(n.tk?String(n.tk).replace(/ ·.*/,''):(SHORT&&SHORT[n.cat])||'');
  const score=sc==null?'<b class="na">·</b><small>미산정</small>':`<b>${sc}</b><small>철학</small>`;
  return `<button type="button" class="afc${lead?' lead':''}${on?' on':''}" data-id="${esc(n.id)}" style="--i:${Math.min(i,16)}"><span class="afc-avw">${afCardMark(n)}</span><span class="afc-t"><b>${esc(afNice(n))}</b><small>${esc(sub)}</small></span><span class="afc-s">${score}</span></button>`;
}
function afRenderBoard(){
  const el=$('#afBoard');if(!el)return;
  const here=afHere();
  const root=$('#v-network');
  if(root)root.classList.toggle('af-board',here);
  el.hidden=!here;
  if(!here){el.innerHTML='';return}
  const k=AF.sel[0];
  const lab=(AF_ORDER.find(x=>x[0]===k)||[])[1]||k;
  const c=RG(k)||'#8a94a6';
  const hub=nid[k];
  const ids=[...afIds(k)].map(id=>nid[id]).filter(Boolean).sort((a,b)=>{
    const sa=shownScore(a),sb=shownScore(b);
    return (sb==null?-1:sb)-(sa==null?-1:sa)||afNice(a).localeCompare(afNice(b));
  });
  el.style.setProperty('--c',c);
  el.innerHTML=`<div class="afb-h"><i></i><div><b>${esc(lab)}</b><small>${ids.length}곳</small></div></div><div class="afb-grid">${hub?afCardHTML(hub,0,true):''}${ids.map((n,i)=>afCardHTML(n,i+1,false)).join('')}</div>`;
  el.onclick=e=>{if(e.target.closest('.afc'))return;clearSel()};
  $$('#afBoard .afc').forEach(b=>b.onclick=ev=>{ev.stopPropagation();selectNode(b.dataset.id,{fromClick:true});setDrw(false,true)});
}
function afMarkSel(){
  const id=state.sel&&state.sel.id;
  $$('#afBoard .afc').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
}
function afZoom(){if(svg)svg.classed('af-quiet',afQuiet())}
function drawRegions(){
  if(!baseLike()){gR.selectAll('path.reg,path.reg-ov,circle.reg-dot').remove();return}
  const focus=afHere();
  const on=new Set(focus?AF.sel:[]);
  const by={};
  nodes.forEach(n=>{if(n.reg&&visibleNode(n)&&isFinite(n.x)){(by[n.reg]=by[n.reg]||[]).push(n)}});
  if(focus)on.forEach(k=>{
    if(by[k]&&by[k].length>=3)return;
    const ns=[...afIds(k)].map(id=>nid[id]).filter(n=>n&&visibleNode(n)&&isFinite(n.x));
    if(ns.length)by[k]=ns;
  });
  const keys=focus?[...on]:[...new Set([...REGS,...on])];
  const data=[];
  keys.forEach(k=>{
    const hull=hullOf(by[k]||[]);if(!hull)return;
    const c=(RGK.has(k)&&RG(k))||(CATS[k]?catColor(k):'#8a94a6');
    data.push({k,hull,c,on:on.has(k)});
  });
  const s=gR.selectAll('path.reg').data(data,d=>d.k);
  s.exit().remove();
  s.enter().append('path').attr('class','reg').merge(s).attr('d',d=>hullLine(d.hull)).attr('data-k',d=>d.k).classed('on',d=>!!d.on&&focus).attr('fill',d=>d.c).attr('stroke',d=>d.c);
  gR.selectAll('path.reg-ov,circle.reg-dot').remove();
}
function draw(){linkSel.attr('d',linkPath);const s=nodeScale();nodeSel.attr('transform',d=>`translate(${d.x||0},${d.y||0}) scale(${s*(d.ls||1)*(d.ms==null?1:d.ms)*(d.fz||1)})`);drawRegions();nvDrawLin();queuePlace();}
/* 숨김 노드는 좌표가 없을(NaN) 수 있다 → 관점 전환 보간·간선 경로에 NaN이 새지 않게 목표(tx,ty)로 채운다 */
function fixPos(prev,to){nodes.forEach((n,i)=>{const t=to[i],p=prev[i];if(!isFinite(t[0]))t[0]=isFinite(n.tx)?n.tx:0;if(!isFinite(t[1]))t[1]=isFinite(n.ty)?n.ty:0;if(!isFinite(p[0]))p[0]=t[0];if(!isFinite(p[1]))p[1]=t[1]})}
let animT=null;
function animateTo(fromPos,ms){
  if(animT)animT.stop();
  const to=nodes.map(n=>[n.x,n.y]);
  animT=d3.timer(e=>{const t=Math.min(1,e/ms),k=d3.easeCubicInOut(t);nodes.forEach((n,i)=>{const f=fromPos[i];n.x=f[0]+(to[i][0]-f[0])*k;n.y=f[1]+(to[i][1]-f[1])*k});draw();if(t>=1){animT.stop();animT=null}});
}
/* 드래그 */
nodeSel.call(d3.drag().clickDistance(4).on('start',(e,d)=>{d.moved=true}).on('drag',(e,d)=>{d.x=d.fx=e.x;d.y=d.fy=e.y;draw()}).on('end',(e,d)=>{}));
/* 줌 */
const zoom=d3.zoom().scaleExtent([.4,3.6]).filter(e=>(!e.button||e.type==='wheel')&&!e.target.closest('.node')).on('zoom',e=>{if(!e.transform||!isFinite(e.transform.k))return;zoomG.attr('transform',e.transform);state.k=e.transform.k;const s=nodeScale();nodeSel.attr('transform',d=>`translate(${d.x||0},${d.y||0}) scale(${s*(d.ls||1)*(d.ms==null?1:d.ms)*(d.fz||1)})`);nvLod(e.transform.k);afZoom();queuePlace();});
svg.call(zoom);
nodeSel.on('dblclick',(e,d)=>{e.stopPropagation();e.preventDefault();selectNode(d.id,{pan:true,zoom:Math.max(state.k*1.8,1.7)})});
function setLeg(shut,save){
  $('#legend').classList.toggle('shut',!!shut);
  if(save){try{localStorage.setItem('tn-leg',shut?'1':'0')}catch(err){}}
}
$('#lgt').onclick=()=>{setLeg(!$('#legend').classList.contains('shut'),true);relayout()};
$('#lgm').onclick=()=>{$('#legend').classList.toggle('min');$('#lgm').textContent=$('#legend').classList.contains('min')?'자세히':'간단히';relayout()};
let homeT=d3.zoomIdentity;
function fitHome(){
  const vis=nodes.filter(visibleNode);
  const xs=vis.map(n=>n.x),ys=vis.map(n=>n.y);
  const minY=Math.min(...ys);
  const above=lensTitles.reduce((m,t)=>Math.min(m,t.y),minY);
  const yPad=Math.min(150,Math.max(40,minY-above+72));
  const x0=Math.min(...xs)-60,x1=Math.max(...xs)+60,y0=minY-yPad,y1=Math.max(...ys)+44;
  const HE=Math.max(200,H-legendH()-6);
  const k=Math.max(baseLike()?.5:.24,Math.min(1.25,Math.min(W/(x1-x0),HE/(y1-y0))));
  homeT=d3.zoomIdentity.translate(W/2-(x0+x1)/2*k,HE/2-(y0+y1)/2*k).scale(k);
}
$('#zi').onclick=()=>svg.transition().duration(300).call(zoom.scaleBy,1.35);
$('#zo').onclick=()=>svg.transition().duration(300).call(zoom.scaleBy,1/1.35);
$('#zr').onclick=()=>{
  if(animT){animT.stop();animT=null}
  nodes.forEach(n=>{n.fx=n.fy=null});
  focusReset();const prev=nodes.map(n=>[n.x,n.y]);
  layout();fitHome();drawDeco();
  const to=nodes.map(n=>[n.x,n.y]);
  fixPos(prev,to);
  nodes.forEach((n,i)=>{n.x=prev[i][0];n.y=prev[i][1]});
  refresh();
  svg.transition().duration(550).call(zoom.transform,homeT);
  animT=d3.timer(e=>{const t=Math.min(1,e/550),k=d3.easeCubicInOut(t);nodes.forEach((n,i)=>{n.x=prev[i][0]+(to[i][0]-prev[i][0])*k;n.y=prev[i][1]+(to[i][1]-prev[i][1])*k});draw();if(t>=1){animT.stop();animT=null}});
};


function drawDeco(){
  const gid=(i)=>'gdg'+i;
  let defs=svg.select('defs');if(defs.empty())defs=svg.insert('defs',':first-child');
  defs.selectAll('radialGradient.gl').remove();
  const glows=lensDeco.filter(d=>d.t==='glow');
  glows.forEach((d,i)=>{const g=defs.append('radialGradient').attr('class','gl').attr('id',gid(i));g.append('stop').attr('offset','0%').attr('stop-color',d.c).attr('stop-opacity',.17);g.append('stop').attr('offset','100%').attr('stop-color',d.c).attr('stop-opacity',0);});
  gD.selectAll('*').remove();
  glows.forEach((d,i)=>gD.append('ellipse').attr('cx',d.cx).attr('cy',d.cy).attr('rx',d.rx).attr('ry',d.ry).attr('fill',`url(#${gid(i)})`));
  lensDeco.forEach(d=>{
    if(d.t==='ring')gD.append('circle').attr('class','gd f').attr('cx',d.cx).attr('cy',d.cy).attr('r',d.r).attr('stroke',d.c).attr('fill',d.c).style('stroke-dasharray',d.dash?'2 8':null);
    else if(d.t==='band')gD.append('rect').attr('class','gd f band').attr('x',d.x).attr('y',d.y).attr('width',d.w).attr('height',d.h).attr('rx',16).attr('stroke',d.c).attr('fill',d.c);
  });
}
function applyLens(anim){
  focusReset();const prev=nodes.map(n=>[n.x,n.y]);
  renderLegendLens();
  layout();fitHome();
  const to=nodes.map(n=>[n.x,n.y]);
  fixPos(prev,to);
  nodes.forEach((n,i)=>{n.x=prev[i][0];n.y=prev[i][1]});
  drawDeco();applyLensStyle(anim);
  $$('#lens button').forEach(b=>{
    const on=b.dataset.l===state.lens;
    const bookCap=BOOKLENS.has(state.lens)&&b.dataset.l==='capital';
    b.classList.toggle('on',on);
    b.classList.toggle('rel',!!bookCap);
    b.setAttribute('aria-selected',on||bookCap?'true':'false');
  });
  moveThumb();renderLensNote();renderLegendLens();renderChips();
  refresh();
  svg.transition().duration(anim?750:0).ease(d3.easeCubicOut).call(zoom.transform,homeT);
  if(animT)animT.stop();
  if(!anim){nodes.forEach((n,i)=>{n.x=to[i][0];n.y=to[i][1]});draw();return}
  gD.style('opacity',0).transition().delay(250).duration(500).style('opacity',1);
  animT=d3.timer(e=>{const t=Math.min(1,e/800),k=d3.easeBackOut.overshoot(.7)(t);nodes.forEach((n,i)=>{n.x=prev[i][0]+(to[i][0]-prev[i][0])*k;n.y=prev[i][1]+(to[i][1]-prev[i][1])*k});draw();if(t>=1){animT.stop();animT=null}});
}
function moveThumb(){const on=$('#lens button.on'),th=$('#lens .thumb');if(!th)return;if(!on){th.style.width='0px';th.style.opacity='0';return}th.style.opacity='1';th.style.width=on.offsetWidth+'px';th.style.transform=`translateX(${on.offsetLeft-3}px)`}
const LENSN={
 base:'전체',
 order:'인물 · Thiel · Musk · Huang · Karp',
 sos:'연결 · 가운데가 핵심',
 gov:'정부 · 금액 확인분',
 capital:'자본 · FF · a16z · 8VC · Baillie',
 ff:'Founders Fund',
 a16z:'a16z',
 e8vc:'8VC',
 baillie:'Baillie Gifford'
};
function renderLensNote(){const el=$('#lensnote');if(!el)return;const t=['ff','a16z','e8vc','baillie'].includes(state.lens)?LENSN[state.lens]:'';el.textContent=t;el.title=t;el.hidden=!t}
function renderLegendLens(){
  const L=state.lens,box=$('#lgLens'),lg=$('#legend');lg.dataset.lens=L;
  let h='';
  if(L==='order')h='<span class="lgh">인물</span>'+['thiel','musk','karp','huang'].map(o=>`<span class="k" style="--c:${catColor(o)}"><i></i>${ORDN[o]}</span>`).join('')+'<span class="k" style="--c:'+K('#64748B')+'"><i></i>인물 미확인·정치</span>';
  else if(L==='sos')h='<span class="lgh">연결</span>'+['core','strong','comp','none','unk'].map(r=>`<span class="k" style="--c:${SOSC[r]}"><i></i>${SOSN[r]}</span>`).join('')+'<span class="k" style="--c:'+K('#E7E1D6')+'"><i></i>가운데 네 사람 = 출발점</span><span class="k" style="--c:'+K('#94A3B8')+'"><i></i>오른쪽 = 인물·조직</span>';
  else if(L==='capital')h='<span class="lgh">자본</span>'+[['ff','Founders Fund'],['a16z','a16z'],['e8vc','8VC'],['baillie','Baillie Gifford']].map(([id,nm])=>`<span class="k" style="--c:${BOOK[id].color}"><i></i>${nm}</span>`).join('')+'<span class="k" style="--c:'+K('#64748B')+'"><i></i>연계 포함</span>';
  else if(BOOK[L])h=`<span class="lgh">장부</span><span class="k" style="--c:${BOOK[L].color}"><i></i>${esc(BOOK[L].title)} 확인</span><span class="k" style="--c:${BOOK[L].color}"><i class="ho"></i>함께 보이는 연결</span><span class="k" style="--c:${K('#64748B')}"><i></i>흐림 = 이 장부에서 미확인</span>`;
  box.innerHTML=h;
}
function setLens(l,anim=true){
  if(typeof lineageOn!=='undefined'&&lineageOn)setLineage(false);
  if(!['base','order','sos','capital',...BOOKLENS].includes(l)||l===state.lens&&anim)return;
  state.lens=l;$('#v-network').dataset.lens=l;
  if(l==='capital'&&state.sel&&!CAPITAL_NEAR.has(state.sel.id)){state.sel=null;state.hover=null}
  if(state.view==='network'&&stage.clientWidth>0)applyLens(anim);
  syncSide();
  if(state.view==='ranking')rTable();
}
$$('#lens button').forEach(b=>b.onclick=()=>{if(b.dataset.l==='lineage')setLineage(!lineageOn);else setLens(b.dataset.l)});
/* ---------- 계보 트리 · 표시 전용 (점수·그래프에 반영 안 함) ----------
   PayPal → 사람 → 사업·펀드(서로 병렬, 계승 사슬 아님) → 후속 창업. 항상 전부 펼쳐 보인다(접기 없음).
   칸마다 사진(사람) 또는 로고(회사). 실선 = 확인, 점선 = 부분확인. 핵심 인물(대시보드에 노드가 있거나 후속 연결 3곳 이상)은 사진에 강조색 테두리,
   연결이 많을수록 테두리가 굵다. */
let lineageOn=false,lnSel=null;
const LN_ST={'확인':'ok','부분확인':'p'};
const lnAll=()=>[LIN.gen0,...LIN.people,...LIN.gen1,...LIN.gen2];
const LN_LOGO={yammer:'craft',facebook:'meta',v8vc:'e8vc',genmatter:'generalmatter'};
function lnChain(id){ /* 선택한 항목의 조상·후손 전체 */
  const seen=new Set([id]);
  let q=[id];while(q.length){const x=q.pop();LIN.edges.forEach(([f,t])=>{if(t===x&&!seen.has(f)){seen.add(f);q.push(f)}})}
  q=[id];while(q.length){const x=q.pop();LIN.edges.forEach(([f,t])=>{if(f===x&&!seen.has(t)){seen.add(t);q.push(t)}})}
  return seen;
}
const lnIni=n=>{const w=String(n).replace(/\(.*$/,'').split(/[\s·]+/).filter(x=>/^[A-Za-z]/.test(x));return ((w[0]||'?')[0]+(w.length>1?w[1][0]:'')).toUpperCase()};
function lnDeg(id){return LIN.edges.filter(e=>e[0]===id).length}
function lnAvatar(c){
  const person=LIN.people.some(p=>p.id===c.id)||['luckey','stephens','schimpf','nolan','ta','gross','solana'].includes(c.id);
  const fc=person?(FACES[c.id]||PFACES[c.id]):null;
  const lg=!person?(LOGOS[LN_LOGO[c.id]||c.id]||(c.node&&LOGOS[c.node])):null;
  const key=person&&(c.node||lnDeg(c.id)>=3),ring=key?(lnDeg(c.id)>=5?' k3':' k2'):'';
  if(fc)return `<span class="ln-av ph${ring}"><img src="assets/faces/${fc.f}" alt="" loading="lazy"></span>`;
  if(lg)return `<span class="ln-av lg"><img src="assets/logos/${lg.f}" alt="" loading="lazy"></span>`;
  return `<span class="ln-av ini${ring}">${esc(lnIni(c.name))}</span>`;
}
function lnChip(c){
  const st=LN_ST[c.st]||'p';
  return `<button type="button" class="ln-n st-${st}${c.id==='paypal'?' g0':''}" id="lg-${c.id}" data-id="${c.id}" title="${esc(c.name+' · '+c.st)}">${lnAvatar(c)}<span class="ln-t"><b>${esc(c.name)}</b><small>${esc(c.short||'')}</small></span><em class="ln-st">${esc(c.st)}</em></button>`;
}
function lnDetail(){
  const el=$('#lnDet');if(!el)return;
  const c=lnAll().find(x=>x.id===lnSel);
  if(!c){el.innerHTML='<span class="ln-hint">항목을 누르면 연결과 근거가 보여요</span>';return}
  const go=c.node&&nid[c.node]?`<button type="button" class="mini wide" data-go="${c.node}">대시보드에서 보기 ›</button>`:'';
  el.innerHTML=`<span class="ln-dn st-${LN_ST[c.st]||'p'}">${esc(c.st)}</span><b>${esc(c.name)}</b><span class="ln-ds">${esc(c.sub||'')}</span>${lnLinks(c.src)}${go}`;
  $$('#lnDet [data-go]').forEach(b=>b.onclick=()=>{setLineage(false);goNode(b.dataset.go)});
}
function lnLinks(src){return src&&src.length?'<span class="ln-src">'+src.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`).join('')+'</span>':''}
function lnApply(){
  const on=lnSel?lnChain(lnSel):null;
  $$('#lineage .ln-n').forEach(b=>{b.classList.toggle('sel',b.dataset.id===lnSel);b.classList.toggle('dim',!!on&&!on.has(b.dataset.id))});
  $$('#lnSvg path').forEach(p=>{const h=on&&on.has(p.dataset.f)&&on.has(p.dataset.t);p.classList.toggle('hl',!!h);p.classList.toggle('dim',!!on&&!h)});
  lnDetail();
}
let lnOnly=false;
function renderLineage(){
  const el=$('#lineage');if(!el)return;
  const L=LIN;
  const pi=id=>L.people.findIndex(p=>p.id===id);
  const g1=[...L.gen1].sort((a,b)=>Math.min(...a.by.map(pi))-Math.min(...b.by.map(pi)));
  const gi=id=>g1.findIndex(c=>c.id===id);
  const g2=[...L.gen2].sort((a,b)=>Math.min(...a.under.map(u=>{const k=gi(u);return k<0?99:k}))-Math.min(...b.under.map(u=>{const k=gi(u);return k<0?99:k})));
  const chain=lnSel?lnChain(lnSel):null;
  const colHTML=(key,t,arr,cls)=>{
    const base=lnOnly?arr.filter(c=>c.st==='확인'||(chain&&chain.has(c.id))):arr;
    return `<div class="ln-col ${cls||''}" data-col="${key}"><h6>${t}${t?`<em>${base.length}</em>`:''}</h6>${base.map(lnChip).join('')}</div>`;
  };
  const n0=lnAll().length-1,nok=lnAll().filter(c=>c.id!=='paypal'&&c.st==='확인').length;
  el.dataset.total=n0+1;
  el.innerHTML=`<div class="ln-head"><h4>계보<small>PayPal 출신 · 점수와 무관 · ${n0}곳 중 확인 ${nok}</small></h4>
    <div class="ln-key"><span class="ln-lg"><s class="solid"></s>확인</span><span class="ln-lg"><s class="dash"></s>부분확인</span><button type="button" class="mini${lnOnly?' on':''}" id="lnOnly" aria-pressed="${lnOnly}" title="확인된 곳만 보기">확인만 보기</button><button type="button" class="mini" id="lineX" aria-label="계보 닫기" title="닫기 (Esc)">닫기</button></div></div>
   <div class="ln-body" id="lnBody"><svg class="ln-svg" id="lnSvg" aria-hidden="true"></svg>
    ${colHTML('c0','',[L.gen0],'c0')}${colHTML('p','사람',L.people)}${colHTML('g1','사업 · 펀드',g1)}${colHTML('g2','후속 창업 · 파트너',g2)}
   </div>
   <div class="ln-det" id="lnDet"></div>`;
  $$('#lineage .ln-n').forEach(b=>b.onclick=()=>{lnSel=lnSel===b.dataset.id?null:b.dataset.id;renderLineage()});
  const fo=$('#lnOnly');if(fo)fo.onclick=()=>{lnOnly=!lnOnly;renderLineage()};
  const x=$('#lineX');if(x)x.onclick=()=>setLineage(false);
  requestAnimationFrame(()=>{drawLineageEdges();lnApply()});
}
function drawLineageEdges(){
  const body=$('#lnBody'),sv=$('#lnSvg');if(!body||!sv||$('#lineage').hidden)return;
  const R=body.getBoundingClientRect();
  sv.setAttribute('width',R.width);sv.setAttribute('height',R.height);
  const pt=(id,right)=>{const e=$('#lg-'+id);if(!e)return null;const r=e.getBoundingClientRect();return [(right?r.right:r.left)-R.left,r.top-R.top+r.height/2]};
  sv.innerHTML=LIN.edges.map(([f,t,k,why])=>{
    const a=pt(f,1),b=pt(t,0);if(!a||!b)return '';
    const m=(a[0]+b[0])/2;
    return `<path d="M${a[0]},${a[1]}C${m},${a[1]} ${m},${b[1]} ${b[0]},${b[1]}" class="ln-e ${k}" data-f="${f}" data-t="${t}"><title>${esc(why)}</title></path>`;
  }).join('');
  lnApply();
}
function setLineage(on){
  const el=$('#lineage');if(!el)return;
  lineageOn=!!on;el.hidden=!on;
  const lb=$('#lens button[data-l=lineage]');
  $$('#lens button').forEach(b=>{const act=on?b===lb:b.dataset.l===state.lens;b.classList.toggle('on',act);b.setAttribute('aria-selected',act?'true':'false')});
  $('#v-network').dataset.lens=on?'lineage':state.lens;
  if(on){lnSel=null;renderLineage()}
  moveThumb();
  afChrome();
  if(state.view==='network')requestAnimationFrame(()=>{if(typeof relayout==='function')relayout()});
}
addEventListener('resize',()=>{if(lineageOn)drawLineageEdges()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lineageOn)setLineage(false)});


/* ---------- 가시성 / 강조 ---------- */
function matchQ(d){if(!state.q)return true;const q=state.q.toLowerCase();return (d.name+' '+(d.tk||'')+' '+d.id+' '+(ALIAS[d.id]||'')).toLowerCase().includes(q)}
const ALIAS={thiel:'틸 피터',musk:'머스크 일론 elon',huang:'젠슨 황 jensen',karp:'카프 알렉스',vance:'밴스 벤스 jd vance',sacks:'삭스',trump:'트럼프 도널드 donald',hegseth:'헤그세스 헤그셋 피트 pete',lonsdale:'론스데일 조셉 조 joe lonsdale 8vc',luckey:'럭키 러키 팔머 palmer luckey oculus 오큘러스',e8vc:'8vc 에이트브이씨 벤처',baillie:'베일리 기포드 gifford',hims:'힘스 hers',nebius:'네비우스 nbis',rxt:'랙스페이스 rackspace',satl:'사텔로직 satellogic',net:'클라우드플레어 cloudflare',kratsios:'크라초스',ff:'파운더스 펀드 founders fund',thielmacro:'틸 매크로 13f',samsung:'삼성',skh:'하이닉스 sk',hd:'현대중공업 hd현대',lges:'엘지 에너지',naver:'네이버',hyundai:'현대차',lgcns:'lg cns',kt:'케이티',leu:'centrus 센트러스',hii:'huntington 헌팅턴',voyager:'보이저',rcat:'red cat 레드캣',xe:'x-energy',pdyn:'palladyne 팔라딘',ondas:'온다스',archer:'아처',veri:'베리톤 veritone veri',armada:'아마다 armada ai galleon',method:'메소드 method security cardinal',nominal:'노미널 nominal 하드웨어 테스트',bbai:'빅베어 bigbear',palantir:'팔란티어',nvidia:'엔비디아',spacex:'스페이스x xai',tesla:'테슬라',anduril:'안두릴',oracle:'오라클',amazon:'아마존',anthropic:'앤트로픽',openai:'오픈ai',marc:'마크 앤드리슨 안드리슨 a16z andreessen',horowitz:'벤 호로위츠 호로위트 a16z',a16z:'a16z 앤드리슨 호로위츠 andreessen horowitz',a16zad:'american dynamism 아메리칸 다이너미즘 a16z',naut:'노틸러스 nautilus 프로테오믹스 proteomics',rxrx:'리커전 recursion 바이오테크바이오',tem:'템퍼스 tempus ai 정밀의료',ibrx:'이뮤니티바이오 immunitybio anktiva',abcl:'앱셀레라 abcellera',inkt:'밍크 mink inkt 세포치료',bfly:'버터플라이 butterfly 초음파',coinbase:'코인베이스',pcast:'pcast 과학기술자문위 백악관',krishnan:'크리슈난 스리람',tsmc:'티에스엠씨 tsmc 대만 파운드리',micron:'마이크론 micron mu',foxconn:'폭스콘 foxconn 혼하이 hon hai',nasa:'나사 nasa',tmobile:'티모바일 tmobile starlink',united:'유나이티드 united ual',panasonic:'파나소닉 panasonic 테슬라 배터리',rotem:'현대로템 로템 064350',kal:'대한항공 코리안에어 korean air',joby:'조비 joby 잡비',cohr:'코히런트 coherent',snps:'시높시스 synopsys',lite:'루멘텀 lumentum',genb:'제너레이트 generate biomedicine'};
function focusSet(){
  const f=state.sel||state.hover;if(!f)return null;
  const s=new Set([f.id]);f.adj.forEach(a=>s.add(a.o.id));return s;
}
function linkVisible(l){return visibleNode(l.source)&&visibleNode(l.target)&&(state.showUnv||l.type!=='u')&&nvLinkOk(l)}
NV.hl=null;   /* 숨은 접점 카드를 눌렀을 때만 쓰는 강조(ids·lk·pair). 두 노드 경로 기능은 없음 */
function nbrSets(f){const n1=new Set([f.id]);f.adj.forEach(a=>{if(linkVisible(a.l))n1.add(a.o.id)});const n2=new Set();n1.forEach(id=>{if(id===f.id)return;nid[id].adj.forEach(a=>{if(!n1.has(a.o.id)&&linkVisible(a.l))n2.add(a.o.id)})});return {n1,n2}}
/* ---------- 선택 포커스 : 이어진 곳은 가까이, 나머지는 살짝 밖으로 (표시만 바뀌고 점수·순위·데이터는 그대로) ---------- */
const FOCUS_MS=400,FOCUS_LABELS_MAX=8;
const focusN=()=>W<600?5:FOCUS_LABELS_MAX; /* 좁은 화면은 5곳 */
const FC={mode:false,active:false,off:null,t:null,nb:new Map(),rank:new Map(),lrank:new Map(),order:[],kb:null};
const isFL=id=>FC.mode&&state.sel&&FC.lrank.has(id)&&FC.lrank.get(id)<focusN();
const LKW={own:1,inv:.9,sup:.85,tie:.75,c:.55,p:.7,u:.5};
const reduceMo=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const linkStr=l=>(LKW[l.ek]!=null?LKW[l.ek]:.7)*(l.type==='u'?.65:l.type==='p'?.85:1);
function focusPlan(sel){
  const vis=nodes.filter(visibleNode),bp=n=>[n._bx!=null?n._bx:n.x,n._by!=null?n._by:n.y];
  const [sx,sy]=bp(sel),str=new Map();
  sel.adj.forEach(a=>{if(a.o===sel||!visibleNode(a.o)||!linkVisible(a.l))return;const s=linkStr(a.l);if(!str.has(a.o.id)||str.get(a.o.id)<s)str.set(a.o.id,s)});
  const tg=new Map(),free=[],fixed=[];
  vis.forEach(n=>{
    const [bx,by]=bp(n);
    if(n===sel){tg.set(n.id,[bx,by]);fixed.push({id:n.id,x:bx,y:by,fx:bx,fy:by,cr:collRad(n)});return}
    const dx=bx-sx,dy=by-sy,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
    if(str.has(n.id)){
      const s=str.get(n.id);
      let r=Math.min(d,Math.max(d*(1-(.2+.34*s)),(collRad(sel)+collRad(n))*(1.05-.12*s)+6));
      if(d>2)r=Math.min(r,d-2); /* 이미 붙어 있어도 포커스 시 조금 더 당겨 이웃 전원이 가까워지게 */
      free.push({id:n.id,x:sx+ux*r,y:sy+uy*r,r,cr:collRad(n)*.92,n});
    }else{const p=16*Math.exp(-d/380);tg.set(n.id,[bx+ux*p,by+uy*p]);fixed.push({id:n.id,x:bx+ux*p,y:by+uy*p,fx:bx+ux*p,fy:by+uy*p,cr:collRad(n)*.8})}
  });
  if(free.length){
    const sim=d3.forceSimulation([...free,...fixed]).alpha(1).alphaDecay(0).velocityDecay(.45).force('x',null).force('y',null)
      .force('c',d3.forceCollide(o=>o.cr).strength(1).iterations(3))
      .force('r',d3.forceRadial(o=>o.r==null?0:o.r,sx,sy).strength(o=>o.r==null?0:.55)).stop();
    for(let i=0;i<140;i++)sim.tick();
  }
  const nb=new Map(),fz=new Map();
  free.sort((a,b)=>Math.hypot(a.x-sx,a.y-sy)-Math.hypot(b.x-sx,b.y-sy)).forEach((o,i)=>{tg.set(o.id,[o.x,o.y]);nb.set(o.id,str.get(o.id));fz.set(o.id,1.2)});
  const rank=new Map();free.forEach((o,i)=>rank.set(o.id,i));
  /* 이름표 순서 : 묶음(허브·그룹) 노드는 빼고 가까운 순 */
  const lrank=new Map(),order=[];free.filter(o=>!(o.n.plHub||o.n.satHub||o.n.plGroup||o.n.satGroup)).forEach((o,i)=>{lrank.set(o.id,i);order.push(o.id)});
  fz.set(sel.id,1.1);
  return {tg,fz,nb,rank,lrank,order};
}
function focusGo(plan){
  if(FC.t){FC.t.stop();FC.t=null}
  FC.mode=!!plan;
  if(!plan&&!FC.active){applyFocus();queuePlace();return}
  if(plan&&!FC.active)nodes.forEach(n=>{n._bx=n.x;n._by=n.y});
  FC.active=true;
  const from=nodes.map(n=>[n.x,n.y,n.fz||1]);
  const to=plan?nodes.map(n=>{const p=plan.tg.get(n.id);return p?[p[0],p[1],plan.fz.get(n.id)||1]:[n.x,n.y,1]}):nodes.map(n=>[n._bx!=null?n._bx:n.x,n._by!=null?n._by:n.y,1]);
  if(plan){FC.nb=plan.nb;FC.rank=plan.rank;FC.lrank=plan.lrank;FC.order=plan.order}
  const fin=()=>{if(!plan){nodes.forEach(n=>{n._bx=n._by=null;n.fz=1});FC.active=false;FC.nb=new Map();FC.rank=new Map();FC.lrank=new Map();FC.order=[]}FC.t=null;focusChip();queuePlace()};
  const step=k=>{nodes.forEach((n,i)=>{n.x=from[i][0]+(to[i][0]-from[i][0])*k;n.y=from[i][1]+(to[i][1]-from[i][1])*k;n.fz=from[i][2]+(to[i][2]-from[i][2])*k});draw()};
  applyFocus();
  const dur=reduceMo()?0:FOCUS_MS;
  if(!dur){step(1);fin();return}
  const t0=performance.now();
  FC.t=d3.timer(()=>{const k=Math.min(1,(performance.now()-t0)/dur);step(d3.easeCubicOut(k));if(k>=1){FC.t.stop();fin()}});
}
function focusApply(){
  if(state.view!=='network'||!baseLike()||animT)return;
  const s=state.sel;
  if(FC.off&&(!s||FC.off!==s.id))FC.off=null;
  if(!s||s.isHub||s.plHub||s.satHub||s.plGroup||s.satGroup||FC.off===s.id||!visibleNode(s)){focusGo(null);focusChip();return}
  const plan=focusPlan(s);
  focusGo(plan);
  FC.kb=null;focusChip();
  /* 줌이 너무 멀면 회사 이름이 안 보이는 단계라서, 이름이 읽히는 줌까지만 선택한 노드를 가운데로 당겨 확대 */
  const zoomIn=()=>{const t=d3.zoomTransform(svg.node()),need=.9;
   if(state.sel!==s||!FC.mode)return;
   if(typeof NV!=='undefined'&&NV.ready&&state.lens==='base'&&t.k<need)svg.transition().duration(650).ease(d3.easeCubicInOut).call(zoom.transform,d3.zoomIdentity.translate(W/2-s.x*need,H/2-s.y*need).scale(need))};
  zoomIn();setTimeout(zoomIn,reduceMo()?0:950); /* 처음 거품 화면에서 나오는 동안은 한 번 더 */
}
function focusChip(){ /* 선택 막대(#fchip)는 두지 않는다. 이웃 이동은 키만 받는다. */ }
function focusKb(dir){
  if(!FC.mode||!FC.order.length)return false;
  const i=FC.order.indexOf(FC.kb);
  const j=i<0?(dir>0?0:FC.order.length-1):(i+dir+FC.order.length)%FC.order.length;
  FC.kb=FC.order[j];state.hover=nid[FC.kb];applyFocus();queuePlace();focusChip();return true;
}
function focusKbGo(){
  if(!FC.kb)return false;const id=FC.kb;FC.kb=null;state.hover=null;selectNode(id,{pan:true});return true;
}
function focusToggle(d){FC.off=FC.off===d.id?null:d.id;focusApply()}
function focusReset(){
  if(FC.t){FC.t.stop();FC.t=null}
  if(FC.active)nodes.forEach(n=>{if(n._bx!=null){n.x=n._bx;n.y=n._by}n._bx=n._by=null;n.fz=1});
  FC.active=false;FC.mode=false;FC.nb=new Map();FC.rank=new Map();FC.lrank=new Map();FC.order=[];FC.kb=null;focusChip();
}
function applyFocus(){
  const fs=[];if(state.sel)fs.push(state.sel);if(state.hover&&state.hover!==state.sel)fs.push(state.hover);
  const P=NV.hl;let n1=null,n2=null;
  if(fs.length){n1=new Set();n2=new Set();fs.forEach(f=>{const s=nbrSets(f);s.n1.forEach(x=>n1.add(x));s.n2.forEach(x=>n2.add(x))});n1.forEach(x=>n2.delete(x))}
  const touch=l=>fs.some(f=>l.source===f||l.target===f);
  nodeSel.style('opacity',d=>{
    if(P)return P.ids.has(d.id)?1:.1;
    if(state.q&&!matchQ(d)&&!(n1&&n1.has(d.id)))return .12;
    if(n1)return n1.has(d.id)?1:FC.mode&&state.sel?(n2.has(d.id)?.2:.1):n2.has(d.id)?.38:.12;
    const B=bookNow();if(B&&!B.near.has(d.id))return .14;return 1});
  linkSel.attr('class',d=>'link '+d.ek+(!P&&fs.length&&touch(d)?' hl'+(FC.mode&&state.sel?' fk-'+d.ek:''):'')+(P&&P.lk.has(d)?' pth':'')+bookCls(d))
   .style('opacity',d=>{
    if(P)return P.lk.has(d)?1:.03;
    if(n1){if(touch(d))return 1;const a=n1.has(d.source.id),b=n1.has(d.target.id);if(a&&b)return .5;if((a&&n2.has(d.target.id))||(b&&n2.has(d.source.id)))return .22;return .03}
    if(state.q)return (matchQ(d.source)||matchQ(d.target))?.9:.05;return null});
  nodeSel.classed('kb',d=>FC.kb===d.id&&FC.mode);
  syncLegendTypes();nvMinor();
}
function syncLegendTypes(){
  const vn=nodes.filter(visibleNode),cs=new Set(vn.map(n=>n.cat));
  const lk=new Set(links.filter(linkVisible).map(l=>l.ek));
  const sp=(sel)=>[...document.querySelectorAll('#legend '+sel)];
  const TS='.lg-light';
  const cl=sp('.lgr.xtra'+TS+' .cl'),CK=[];
  cl.forEach((e,i)=>e.style.display=(CK[i]&&!cs.has(CK[i]))?'none':'');
  const ln=sp('.lgr'+TS+':not(.xtra):not(.mk2):not(.lensr) i.ln'),LK=['own','inv','sup','tie','c','u','p'];
  ln.forEach((e,i)=>{const s=e.parentElement;if(LK[i])s.style.display=lk.has(LK[i])?'':'none'});
  const mk=sp('.lgr.mk2 > span:not(.lgh)'),has=[vn.some(n=>n.unvN),vn.some(n=>n.gov_==='amt'),vn.some(n=>n.gov_&&n.gov_!=='amt')];
  mk.forEach((e,i)=>{if(i<has.length)e.style.display=has[i]?'':'none'});
}
function refresh(){
  const f=state.sel||state.hover,ns=focusSet();
  afRecompute();
  nodeSel.style('display',d=>visibleNode(d)?null:'none')
   .classed('sel',d=>d===state.sel||(NV.hl&&NV.hl.pair.includes(d)))
   .classed('af-in',d=>afHere()&&AF.inn.has(d.id)).classed('af-ov',d=>afHere()&&AF.ov.has(d.id)).classed('af-core',d=>afHere()&&AF.sel.includes(d.id));
  if(svg)svg.classed('af-on',afHere()).classed('af-quiet',afQuiet());
  linkSel.style('display',d=>linkVisible(d)?null:'none');
  applyFocus();
  d3.selectAll('.pulse').remove();
  if(state.sel){nodeSel.filter(d=>d===state.sel).insert('circle','.shape').attr('class','pulse').attr('r',d=>(d.cap?d.hw:d.r)+4)}
  if(nid.plhub){const m=plNodes.length,v=plNodes.filter(visibleNode).length;nid.plhub.cnt=hubOpen('pl')?`${v}/${m}`:String(m)}
  satHubs.forEach(h=>{const m=satNodes.filter(n=>n.hub===h.hub),v=m.filter(visibleNode).length;h.cnt=hubOpen(h.hub)?`${v}/${m.length}`:String(m.length)});
  plGroups.forEach(g=>{const m=plNodes.filter(n=>n.ptype===g.ptype),v=m.filter(visibleNode).length;g.cnt=plState.open.has(g.ptype)?`${v}/${m.length}`:`${m.length}`;});
  satGroups.forEach(g=>{const m=satNodes.filter(n=>n.ptype===g.ptype),v=m.filter(visibleNode).length;g.cnt=plState.open.has(g.ptype)?`${v}/${m.length}`:`${m.length}`;});
  labSel.select('tspan.c').text(d=>' '+d.cnt);
  labSel.each(function(d){d.lw=null});
  drawSats();drawRegions();queuePlace();syncLists();nvSync();
}
const updateLabels=()=>queuePlace();
/* ---------- 라벨 배치 (충돌 회피 + 리더 라인) ---------- */
let placeRaf=0;
function queuePlace(){if(placeRaf)return;placeRaf=requestAnimationFrame(()=>{placeRaf=0;placeLabels()})}
const rectHit=(a,b,m=0)=>a.x0<b.x1+m&&a.x1>b.x0-m&&a.y0<b.y1+m&&a.y1>b.y0-m;
function measure(d,el){
  const t=el.querySelector('text');const key=state.lens+'|'+t.textContent+'|'+(state.sel===d?1:0);if(d.lw&&d.lwk===key)return d.lw;d.lwk=key;let w=0;try{w=Math.max(t.getComputedTextLength(),t.getBBox().width)}catch(e){}
  if(!w){w=[...t.textContent].reduce((a,c)=>a+(c.charCodeAt(0)>255?d.labFs:d.labFs*.58),0)+8}
  return d.lw=w;
}
let lastPlaced=[];
function placeLabels(){
  if(!W||state.view!=='network')return;
  const t=d3.zoomTransform(svg.node()),k=t.k,ns=nodeScale(),dLv=chartDens(k);
  const vis=nodes.filter(visibleNode);
  const rectOf={};
  vis.forEach(n=>{const ls=(n.ls||1)*(n.fz||1),sx=n.x*k+t.x,sy=n.y*k+t.y,ex=n.lead?12:8,hw=(n.cap?n.hw:n.r+ex)*k*ns*ls+(n.cap?4:0),hh=(n.cap?n.capH/2+8:n.r+ex)*k*ns*ls;rectOf[n.id]={x0:sx-hw,x1:sx+hw,y0:sy-hh,y1:sy+hh,cx:sx,cy:sy}});
  if(state.sel&&satLeaders(state.sel).length&&rectOf[state.sel.id]){const R0=rectOf[state.sel.id],ls0=state.sel.ls||1;R0.x0-=32*k*ns*ls0}
  const f=state.sel||null,nb=f?focusSet():null,all=state.labelAll||k>1.55;
  const shortLab=n=>{
    const full=n.name.replace(/ \(.*\)$/,'').replace(/ \/ .*/,'');
    const lim=dLv>=2?3:dLv>=1?4:5;
    const w=[...full].reduce((a,c)=>a+(c.charCodeAt(0)>255?1:.55),0);
    if(w<=lim+1.2)return full;
    return [...full].slice(0,lim).join('');
  };
  const sameMark=(n,s)=>{const m=(n.tkShort||initials(n)||'').toUpperCase().replace(/[^A-Z0-9가-힣]/g,''),u=(s||'').toUpperCase().replace(/[^A-Z0-9가-힣]/g,'');return !u||(!!m&&u===m)};
  const shortTier=dLv>=2?3:dLv>=1?4:5;
  const cands=[];
  vis.forEach(n=>{
    let tier=99;
    if(nvHideLab(n))return;
    if(FC.mode&&state.sel&&!NV.hl&&n!==state.sel&&n!==state.hover&&!isFL(n.id))return;
    const Bk=bookNow();
    if(Bk&&!state.q&&!(f?(nb&&nb.has(n.id)):Bk.near.has(n.id))&&n!==state.sel&&n!==state.hover)return;
    if(NV.hl){if(NV.hl.ids.has(n.id))cands.push({n,tier:0});return}
    if(n===state.sel||n===state.hover||(NV.hl&&NV.hl.pair.includes(n)))tier=0;
    else if(isFL(n.id))tier=1;
    else if(n.lead&&(!f||(nb&&nb.has(n.id))))tier=(bookNow()&&!state.q)?2:1;
    else if(!f&&!state.q&&(n.id==='trump'||n.id==='hegseth'||n.id==='lonsdale'||n.id==='luckey'))tier=1;
    else if(n.mid&&!f&&baseLike())tier=1;
    else if(Bk&&!f&&!state.q&&Bk.near.has(n.id))tier=n.isHub?2:4;
    else if(f){ if(nb&&nb.has(n.id))tier=n.isHub?2:3; }
    else if(state.q){ if(matchQ(n))tier=2; else if(n.lead)tier=1; }
    else if(n.isHub&&!n.unv&&(n.dflt))tier=2;
    else if(n.dflt||n.lensLab)tier=4;
    else if(!n.pl&&!sameMark(n,shortLab(n)))tier=5;
    else if(all)tier=6;
    else if(nb&&nb.has(n.id))tier=3;
    if(tier<99)cands.push({n,tier});
  });
  cands.sort((a,b)=>a.tier-b.tier||(isFL(a.n.id)&&isFL(b.n.id)?FC.lrank.get(a.n.id)-FC.lrank.get(b.n.id):0)||(scNum(b.n)-scNum(a.n))||b.n.deg-a.n.deg);
  const placed=[];const obst=[];
  regRects.forEach(r=>obst.push(r));
  const nodeRects=vis.map(n=>({id:n.id,...rectOf[n.id]}));
  const place=(n,w,h,tier)=>{
    const R=rectOf[n.id];if(!R)return null;
    const opts=[
      {x0:R.cx-w/2,y0:R.y1+1,a:'middle'},{x0:R.cx-w/2,y0:R.y0-h-1,a:'middle'},{x0:R.x1+2,y0:R.cy-h/2,a:'start'},{x0:R.x0-2-w,y0:R.cy-h/2,a:'end'}];
    [1,5].forEach(gp=>{[0,-.5,.5,-1,1,-1.5,1.5].forEach(f=>{
      opts.push({x0:R.x1+gp,y0:R.cy-h/2+f*h*.9,a:'start'},{x0:R.x0-gp-w,y0:R.cy-h/2+f*h*.9,a:'end'});
      opts.push({x0:R.cx-w/2+f*w*.45,y0:R.y1+gp,a:'middle'},{x0:R.cx-w/2+f*w*.45,y0:R.y0-h-gp,a:'middle'});
    })});
    [9,14,20,28].forEach(gp=>{[[1,0],[-1,0],[0,1],[0,-1],[.75,.75],[-.75,.75],[.75,-.75],[-.75,-.75]].forEach(([dx,dy])=>{
      const cx=R.cx+dx*((R.x1-R.x0)/2+gp),cy=R.cy+dy*((R.y1-R.y0)/2+gp);
      opts.push({x0:dx>.3?cx:dx<-.3?cx-w:cx-w/2,y0:dy>.3?cy:dy<-.3?cy-h:cy-h/2,a:dx>.3?'start':dx<-.3?'end':'middle'});
    })});
    opts.push({x0:R.x1+1,y0:R.y1-h*.6,a:'start'},{x0:R.x0-1-w,y0:R.y1-h*.6,a:'end'},{x0:R.x1+1,y0:R.y0-h*.4,a:'start'},{x0:R.x0-1-w,y0:R.y0-h*.4,a:'end'},{x0:R.cx-w/2-w*.35,y0:R.y1+1,a:'middle'},{x0:R.cx-w/2+w*.35,y0:R.y1+1,a:'middle'},{x0:R.cx-w/2-w*.35,y0:R.y0-h-1,a:'middle'},{x0:R.cx-w/2+w*.35,y0:R.y0-h-1,a:'middle'});
    if(isFL(n.id)){[40,56,76,100].forEach(gp=>{for(let q=0;q<16;q++){const an=q*Math.PI/8,dx=Math.cos(an),dy=Math.sin(an),cx=R.cx+dx*((R.x1-R.x0)/2+gp),cy=R.cy+dy*((R.y1-R.y0)/2+gp);opts.push({x0:dx>.3?cx:dx<-.3?cx-w:cx-w/2,y0:dy>.3?cy:dy<-.3?cy-h:cy-h/2,a:dx>.3?'start':dx<-.3?'end':'middle'})}})}
    let best=null,bestScore=1e9;
    for(const o of opts){
      const b={x0:o.x0,y0:o.y0,x1:o.x0+w,y1:o.y0+h};
      if(isFL(n.id)){const dx=Math.max(4-b.x0,Math.min(0,W-4-b.x1)),dy=Math.max(4-b.y0,Math.min(0,H-4-b.y1));b.x0+=dx;b.x1+=dx;b.y0+=dy;b.y1+=dy}
      else if(b.x0<14||b.y0<14||b.x1>W-14||b.y1>H-14)continue;
      let ov=0;
      for(const p of placed)if(rectHit(b,p,1))ov+=1000;
      for(const q of nodeRects)if(q.id!==n.id&&rectHit(b,q,0)){const ar=Math.max(0,Math.min(b.x1,q.x1)-Math.max(b.x0,q.x0))*Math.max(0,Math.min(b.y1,q.y1)-Math.max(b.y0,q.y0));ov+=(tier<=1?300+Math.min(500,ar/6):1000)}
      for(const q of obst)if(rectHit(b,q,0))ov+=tier<=1?15:1000;
      if(o.leader)ov+=2;
      if(ov<bestScore){best=Object.assign({b},o);bestScore=ov;if(ov===0)break}
    }
    if(!best)return null;
    if(bestScore>=1000&&!(tier<=1))return null;
    return best;
  };
  /* 지역·관점 이름표 · 좁으면 THIEL / 파트너 식으로 짧게 */
  regRects=[];
  let items;
  if(baseLike()){
    items=REGS.filter(k=>vis.some(n=>n.reg===k)).map(kk=>{
      const ns_=vis.filter(n=>n.reg===kk);const top=d3.min(ns_,n=>n.y-(n.dflt?n.r+30:n.r+24)),cx=d3.mean(ns_.filter(n=>!n.pl),n=>n.x);
      const text=dLv>=2?(REGSHORT[kk]||REGNAME[kk].split(/[·\s]/)[0]):dLv>=1?(REGSHORT[kk]||REGNAME[kk].split('·')[0].trim()):REGNAME[kk];
      return {key:kk,text,color:RGK.has(kk)?RG(kk):catInk(kk),sx:Math.max(70,Math.min(W-90,cx*k+t.x)),sy:Math.max(14,Math.min(H-8,top*k+t.y+12)),anc:'middle'};});
  }else{
    items=lensTitles.map((d,i)=>{
      let text=d.text;
      if(dLv>=1&&text){const m=String(text).match(/^(.+?)\s*[·•]\s*(\d+)/);text=m?(dLv>=2?'+'+m[2]:m[1].trim()+' +'+m[2]):(dLv>=2?String(text).split(/[·\s]/)[0]:text)}
      return {key:d.id||('l'+i),text,color:d.c,sx:d.x*k+t.x,sy:d.y*k+t.y,anc:d.anc||'middle',sm:d.sm||dLv>=1};
    }).filter(d=>d.sx>-40&&d.sx<W+40&&d.sy>0&&d.sy<H);
  }
  const rt=gRT.selectAll('text.rt').data(items,d=>d.key);
  rt.exit().remove();
  const rtm=rt.enter().append('text').attr('class','rt').merge(rt);
  rtm.each(function(d){
    const dim=afHere()&&AF.sel.length&&d.key&&!AF.sel.includes(d.key);
    d3.select(this).attr('class','rt'+(d.sm?' sm':'')).attr('x',d.sx).attr('y',d.sy).attr('fill',d.color).style('text-anchor',d.anc).style('opacity',dim?.42:null).text(d.text);
    const w=this.getComputedTextLength?this.getComputedTextLength():120;
    const x0=d.anc==='start'?d.sx:d.anc==='end'?d.sx-w:d.sx-w/2;
    regRects.push({x0,x1:x0+w,y0:d.sy-9,y1:d.sy+9});
  });
  regRects.forEach(r=>obst.push(r));
  {const lg=document.getElementById('legend'),sg=stage.getBoundingClientRect();if(lg){const r=lg.getBoundingClientRect();const R={x0:r.left-sg.left-2,x1:r.right-sg.left+2,y0:r.top-sg.top-2,y1:r.bottom-sg.top+2};placed.push(R)}}
  labSel.style('display','none');gLab.selectAll('path.leader').classed('on',false);
  lastPlaced=[];
  cands.forEach(({n,tier})=>{
    const el=labSel.filter(d=>d===n).node();if(!el)return;
    const g=d3.select(el);
    const full=n.name.replace(/ \(.*\)$/,'').replace(/ \/ .*/,'');
    const asTk=!n.isHub&&!n.logo&&!!n.tkShort;
    const cntHub=isCntHub(n);
    /* 조사 허브: 선택/호버가 아니면 +N 우선. 좁거나 줌아웃이면 더 세게. */
    const preferPlus=cntHub&&n!==state.sel&&n!==state.hover&&(dLv>=1||tier>=2);
    const short=!cntHub&&tier>=shortTier&&n!==state.sel&&n!==state.hover&&!n.lead&&!n.isHub;
    const paint=(mode)=>{
      const cntEl=g.select('tspan.c');
      if(cntHub){
        const num=hubCntNum(n);
        if(mode==='plus'){g.select('tspan.n').text('+'+num);if(!cntEl.empty())cntEl.text('').attr('dx',0)}
        else if(mode==='short'){g.select('tspan.n').text(shortLab(n));if(!cntEl.empty())cntEl.text(num?' +'+num:'').attr('dx',4)}
        else{g.select('tspan.n').text(full);if(!cntEl.empty())cntEl.text(n.cnt?' '+n.cnt:'').attr('dx',5)}
      }else{
        g.select('tspan.n').text(asTk?n.tkShort:(mode==='short'?shortLab(n):full));
        if(!cntEl.empty())cntEl.text('').attr('dx',0);
      }
      const tk=g.select('tspan.t');if(!tk.empty()){tk.text((mode!=='full'||asTk)?'':(n.tkShort||''));tk.attr('dx',mode==='full'&&!asTk?5:0)}
      const scEl=g.select('tspan.s');if(!scEl.empty()){scEl.text(mode==='full'?lensSuffix(n):'');scEl.attr('dx',mode==='full'?6:0)}
    };
    const modes=preferPlus?['plus','short','full']:(short||asTk)?['short','plus','full']:['full','short','plus'];
    let placedOne=null,usedH=n.labFs*1.3+3;
    for(const mode of modes){
      if(cntHub&&mode==='short'&&dLv>=2)continue;
      if(!cntHub&&mode==='plus')continue;
      paint(mode);
      if(asTk&&n!==state.sel&&n!==state.hover&&!isFL(n.id)&&(mode!=='full'||!lensSuffix(n))){g.style('display','none');placedOne='skip';break}
      const fs=((mode==='plus'||mode==='short')?12.5:n.labFs)*(FC.mode&&state.sel&&FC.nb.has(n.id)?1.14:1);
      g.select('text').style('font-size',fs+'px');
      n.lw=null;g.style('display',null);
      const w=measure(n,el)+8,h=fs*1.3+3;
      const p=place(n,w,h,tier);
      if(p){placedOne=p;usedH=h;break}
    }
    if(!placedOne||placedOne==='skip'){g.style('display','none');return}
    const p=placedOne;
    placed.push(p.b);lastPlaced.push({id:n.id,b:p.b});
    const tx=p.a==='start'?p.b.x0+4:p.a==='end'?p.b.x1-4:(p.b.x0+p.b.x1)/2;
    g.select('text').attr('x',tx).attr('y',p.b.y0+usedH/2).style('text-anchor',p.a);
    g.classed('sel',n===state.sel);
    {const st=g.select('tspan.s').node(),chip=g.select('rect.chip');
     if(st&&st.textContent){try{const bb=st.getBBox();chip.attr('x',bb.x-4).attr('y',bb.y+1).attr('width',bb.width+8).attr('height',Math.max(10,bb.height-2)).style('display',null)}catch(e){chip.style('display','none')}}else chip.style('display','none');}
    {const ld=g.select('path.leader').style('display',null).classed('on',false),R=rectOf[n.id];
     if(R&&isFL(n.id)){const b=p.b,gx=Math.max(R.x0-b.x1,b.x0-R.x1,0),gy=Math.max(R.y0-b.y1,b.y0-R.y1,0);
      if(Math.hypot(gx,gy)>12){const px=Math.max(b.x0,Math.min(b.x1,R.cx)),py=Math.max(b.y0,Math.min(b.y1,R.cy));ld.attr('d',`M${R.cx},${R.cy}L${px},${py}`).classed('on',true)}}}
  });
  drawEdgeLabels(placed,nodeRects,rectOf,t);
}
function drawEdgeLabels(placed,nodeRects,rectOf,t){
  if(!placed)return;
  const f=state.sel||null;let data=[];
  if(NV.hl){data=[...NV.hl.lk].filter(l=>l.label)}
  else if(f){
    data=links.filter(l=>(l.source===f||l.target===f)&&linkVisible(l)&&l.label);
    if(data.length>9){const hv=state.hover;data=data.filter(l=>hv&&(l.source===hv||l.target===hv));}
  }
  const s=gEL.selectAll('g.elab').data(data,d=>d.source.id+d.target.id);
  s.exit().remove();
  const en=s.enter().append('g').attr('class','elab');en.append('rect').attr('rx',7);en.append('text').attr('dy','.34em');
  const all=en.merge(s);
  all.attr('class',d=>'elab '+d.ek).style('display',null);
  all.each(function(d){
    const g=d3.select(this),tx=g.select('text').text(d.label);const w=(tx.node().getComputedTextLength?tx.node().getComputedTextLength():d.label.length*9)+14,h=20;
    const [wx,wy]=midPt(d);const sx=wx*t.k+t.x,sy=wy*t.k+t.y;
    let ok=null;
    for(const off of [0,-16,16,-30,30,-46,46]){
      const b={x0:sx-w/2,x1:sx+w/2,y0:sy+off-h/2,y1:sy+off+h/2};
      if(b.x0<3||b.x1>W-3||b.y0<3||b.y1>H-3)continue;
      if(placed.some(p=>rectHit(b,p,1))||nodeRects.some(q=>rectHit(b,q,-4)))continue;
      ok=b;break;
    }
    if(!ok){g.style('display','none');return}
    placed.push(ok);
    g.select('rect').attr('x',ok.x0-0).attr('y',ok.y0).attr('width',w).attr('height',h);
    g.select('text').attr('x',(ok.x0+ok.x1)/2).attr('y',(ok.y0+ok.y1)/2);
    g.attr('transform',null);
  });
}

/* ---------- 상호작용 ---------- */
const hist=[];let hi=-1;
nodeSel.on('mouseenter',(e,d)=>{state.hover=d;showTip(tipHTML(d),e);applyFocus();queuePlace()})
 .on('mousemove',e=>moveTip(e))
 .on('mouseleave',()=>{state.hover=null;hideTip();applyFocus();queuePlace()})
 .on('click',(e,d)=>{e.stopPropagation();if(state.sel===d&&!d.isHub&&FC.mode!==undefined&&(FC.mode||FC.off===d.id)){focusToggle(d);return}selectNode(d.id,{fromClick:true})});
svg.on('click',()=>clearSel());
const GH0='';
function setGh(m){const e=$('#ghint');if(!e)return;const t=m||'';e.textContent=t;e.hidden=!t}
setGh();
function clearSel(){ const hadHl=nvClearHl(); if(!state.sel&&!state.q&&!hadHl)return; state.sel=null;renderDrawer();refresh();renderTrail();focusApply();afMarkSel(); }
function selectNode(id,o={}){
  const d=nid[id];if(!d)return;
  if(d.pl&&d.opp&&state.off.has('ex')){state.off.delete('ex');renderChips()}
  if(state.off.has(d.cat)&&!(d.pl&&d.opp)){state.off.delete(d.cat);renderChips()}
  if(d.plHub&&!o.noToggle&&o.fromClick){toggleHub('pl');}
  if(d.satHub&&!o.noToggle&&o.fromClick){toggleHub(d.hub);}
  if((d.pl||d.sat)&&!visibleNode(d)){plState.force.add(d.id);plState.open.add(d.ptype);if(d.pl)plState.hubs.add('pl');if(d.sat)plState.hubs.add(d.hub);applyPl();}
  if((d.plGroup||d.satGroup)&&!o.noToggle){ if(plState.open.has(d.ptype)&&o.fromClick){plState.open.delete(d.ptype);[...plState.force].forEach(i=>{if(nid[i].ptype===d.ptype)plState.force.delete(i)});}else{plState.open.add(d.ptype);if(d.plGroup)plState.hubs.add('pl');if(d.satGroup)plState.hubs.add(d.hub);} applyPl(); }
  if(!o.fromHist){ hist.length=hi+1; if(hist[hi]!==id){hist.push(id);hi=hist.length-1;} }
  nvClearHl();
  state.sel=d;renderDrawer();refresh();renderTrail();focusApply();afMarkSel();
  if(o.pan)panTo(d, o.zoom);
}
function panTo(d,zoomK){
  const k=zoomK||Math.max(state.k,1.05);
  const t=d3.zoomTransform(svg.node());
  const inView=(d.x*t.k+t.x>70&&d.x*t.k+t.x<W-70&&d.y*t.k+t.y>50&&d.y*t.k+t.y<H-60);
  if(inView&&!zoomK)return;
  svg.transition().duration(650).ease(d3.easeCubicInOut).call(zoom.transform,d3.zoomIdentity.translate(W/2-d.x*k,H/2-d.y*k).scale(k));
}
function histBack(){ if(!state.sel){ if(hi>=0)selectNode(hist[hi],{fromHist:true,pan:true}); return;} if(hi>0){hi--;selectNode(hist[hi],{fromHist:true,pan:true})} }
function histFwd(){ if(hi<hist.length-1){hi++;selectNode(hist[hi],{fromHist:true,pan:true})} }
$('#hb').onclick=histBack;$('#hf').onclick=histFwd;
function renderTrail(){
  $('#hb').disabled=!(hi>0||(!state.sel&&hi>=0));$('#hf').disabled=!(hi<hist.length-1);
  const start=Math.max(0,hi-4);
  const items=hist.slice(start,Math.min(hist.length,start+7)).map((id,i)=>({id,i:start+i}));
  $('#trail').innerHTML=items.length?items.map((x,j)=>`${j?'<s>›</s>':''}<button data-i="${x.i}" data-id="${x.id}" class="${x.i===hi&&state.sel?'cur':''}" style="--c:${LT(nodeColor(nid[x.id]),catColor(nid[x.id].cat))}">${esc(nid[x.id].name.replace(/ \(.*\)$/,'').replace(/ \/ .*/,''))}</button>`).join(''):'<span class="empty">노드를 클릭하면 이동 경로가 여기에 쌓여요</span>';
  $$('#trail button').forEach(b=>b.onclick=()=>{hi=+b.dataset.i;selectNode(b.dataset.id,{fromHist:true,pan:true})});
}
function applyPl(){
  focusReset();const prev=nodes.map(n=>[n.x,n.y]);
  layout();fitHome();drawDeco();
  const to=nodes.map(n=>[n.x,n.y]);
  fixPos(prev,to);
  nodes.forEach((n,i)=>{n.x=prev[i][0];n.y=prev[i][1]});
  refresh();
  svg.transition().duration(600).call(zoom.transform,homeT);
  if(animT)animT.stop();
  animT=d3.timer(e=>{const t=Math.min(1,e/600),k=d3.easeCubicInOut(t);nodes.forEach((n,i)=>{n.x=prev[i][0]+(to[i][0]-prev[i][0])*k;n.y=prev[i][1]+(to[i][1]-prev[i][1])*k});draw();if(t>=1){animT.stop();animT=null}});
  renderPlbar();
}
function renderPlbar(){
  const box=$('#plbar');if(box)box.style.display='none';
}
/* 칩 · 사람 필터 + 운용사 장부 */
const CHIP=[['thiel','Thiel'],['musk','Musk'],['huang','Huang'],['karp','Karp']];
const BOOKCHIP=[['ff','FF','Founders Fund'],['a16z','a16z','a16z'],['e8vc','8VC','8VC'],['baillie','Baillie','Baillie Gifford']];
function renderChips(){
  const box=$('#chips');
  /* 영역 8곳은 차트 오른쪽 버튼(#afRail)만 고른다. 여기에는 표시 스위치만 둔다. */
  box.innerHTML=`<button class="chip tog sep ${state.showUnv?'':'off'}" data-t="unv" title="점선(미확인) 연결 표시/숨김"><i></i>미확인 연결</button><button class="chip tog ${state.labelAll?'':'off'}" data-t="lab" title="모든 노드 라벨 표시"><i></i>전체 라벨</button>`;
  $('.chip[data-t=unv]',box).onclick=()=>{state.showUnv=!state.showUnv;renderChips();refresh()};
  $('.chip[data-t=lab]',box).onclick=()=>{state.labelAll=!state.labelAll;renderChips();refresh()};
  renderPlbar();afChrome();
}

/* ---------- 좌측 패널 ---------- */
/* ranked = 4인·4운용사에 닿는 곳 + 요청 종목. N8 백분위는 rankPool. */
const ranked=investPool();
/* 사이드 막대(리포트 점수 토글용): 전체 CO. */
function baseSplit(){
  const rows=ranked.slice();
  const S=rankRows(rows,(a,b)=>scNum(b)-scNum(a));
  const key=o=>rankBy==='ev'?Math.round(rankNum(o)*10)/10:o.sc;
  let last=null,r=0;S.main.forEach(o=>{const k=key(o);if(k!==last){r++;last=k}o.rank=r});
  return S;
}
baseSplit();
const evChip=o=>{const e=evInfo(o);return `<small class="evc${e.thin?' thin':''}" title="근거 완성도 ${e.conf}/9 (확인 축 수)${e.thin?' · 근거 부족':''}">·${e.conf}/9</small>`};
function srow(o){
  const c=LT(nodeColor(o),catColor(o.cat));
  const thin=rankBy==='ev'&&evInfo(o)&&evInfo(o).thin;
  return `<button class="srow${thin?' thin':''}" data-id="${o.id}" style="--c:${c}"><span class="rk">${o.rank==null?'·':o.rank}</span><span class="nm" title="${esc(o.name)} ${esc(o.tk)}"><i style="--c:${c}"></i>${esc(o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,''))} <small>${esc(o.tk.replace(/ ·.*/,''))}</small></span><span class="sc">${fmt(o.sc)}${evChip(o)}</span><span class="bar"><i style="--w:${o.sc/5*100}%"></i></span></button>`;
}
function evWatchLbl(o){
  const e=evInfo(o);if(!e)return {lab:'미확인',thin:true};
  if(e.thin)return {lab:'얇음',thin:true};
  if(e.conf>=4)return {lab:'충분',thin:false};
  return {lab:'보강',thin:false};
}
function catId(c){return c.id||TK2ID[c.who]||null}
function catWhenKey(w){
  if(!w)return 9e12;
  let m;
  if(m=/^(\d{4}-\d{2}-\d{2})$/.exec(w))return +new Date(m[1]);
  if(m=/^(\d{4}-\d{2})-말$/.exec(w))return +new Date(m[1]+'-25');
  if(m=/^(\d{4}-\d{2})$/.exec(w))return +new Date(m[1]+'-15');
  if(/Q4$/.test(w))return +new Date('2026-11-15');
  if(w==='2026-12')return +new Date('2026-12-15');
  return 8e12;
}
function catsOf(id){
  return CATALYSTS.filter(c=>catId(c)===id).slice().sort((a,b)=>catWhenKey(a.when)-catWhenKey(b.when)||String(a.t).localeCompare(String(b.t),'ko'));
}
function nextCat(id){return catsOf(id).find(c=>c.k!=='done')||null}
function catWatch(o){
  const hit=nextCat(o.id);
  if(hit){const s=`${hit.col} · ${hit.see||hit.t}`;return s.length>46?s.slice(0,44)+'…':s}
  const t3=TOP3BY[o.id];
  if(t3&&t3.cat){const s=String(t3.cat).split(/[.;]/)[0].trim();return s.length>46?s.slice(0,44)+'…':s}
  return '';
}
function catCo(c){
  const id=catId(c);
  if(id&&nid[id])return nid[id];
  const n=(typeof OBS_NOTE!=='undefined'&&id)?OBS_NOTE[id]:null;
  if(n&&n.co)return {id,name:n.co.name,tk:n.co.tk,cat:CATS[n.co.cat]?n.co.cat:'hub',p:n.co.p||null,noNode:true};
  return {id:id||c.who,name:(c.t||c.who||'').split(/\s+/)[0],tk:c.who||'',cat:'hub',noNode:true};
}
function catGo(id){
  if(!id)return;
  if(nid[id]){goNode(id);return}
  setView('darkhorse');
  const el=document.querySelector('#dh-obs .obs[data-id="'+id+'"]');
  if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
}
/* 사이드: 랭킹과 같은 구간. 코어 전체(번호 없음) 다음에 성장 점수 상위 3. */
const TOP_MORE=3;
function listedTop(){
  const B=rankBands(ranked);
  [...B.top,...B.more,...B.wait].forEach(o=>{o.wrank=null;const f=finalScore(o)||{v:-1,phil:-1,proof:null,net:0};o.wfinal=f.v;o.wphil=f.thesis;o.wproof=f.proof;o.wnet=f.net;o.wadj=f.adj;const A=netAccessOf(o);o.wacc=A&&!A.outside?A.n8:null;o.waccA=A});
  return {B,top:B.top,more:B.more.slice(0,TOP_MORE),nMore:B.more.length};
}
function watchRow(o){
  const c=LT(nodeColor(o),catColor(o.cat)),e=evWatchLbl(o),ord=primaryOrd(o);
  const rawTk=(o.tk||'').replace(/ ·.*/,'').split('·')[0].trim();
  const tk=esc(!rawTk||rawTk==='비상장'||rawTk==='—'? '비상장' : rawTk);
  const nm=esc(o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,''));
  const ordLab=ord?ORDN[ord]:'미확인';
  const ordC=ord?catColor(ord):K('#64748B');
  const fin=o.wfinal!=null&&o.wfinal>=0?Math.round(o.wfinal):'—';
  const phil=o.wphil!=null&&o.wphil>=0?Math.round(o.wphil):'—';
  const pr=o.wproof!=null?Math.round(o.wproof):'—';
  const acc=o.wacc!=null?Math.round(o.wacc):'—';
  const ei=evInfo(o);
  const pt=portTier(o);
  const tiers=(pt&&pt.all&&pt.all.length?pt.all.map(t=>t.lab):pt&&pt.id!=='none'?[pt.lab]:[]).join('+');
  const rk='·';
  const wait=bandOf(o).id!=='top';
  return `<button class="srow watch${e.thin?' thin':''}${wait?' wait':''}" data-id="${o.id}" style="--c:${c}" title="${esc(o.name)} · ${tk} · 철학 ${phil} · 확신 ${fin} (철학 × 증명 단계) · 접근권 ${acc}${o.waccA&&o.waccA.aliasCores.length?' (별칭 경유)':''} · 확인 ${ei?ei.conf:0}/9 · 범위 ${rangeTxt(o)}${tiers?' · '+tiers:''}">
    <span class="rk">${rk}</span>
    <span class="wbody">
      <span class="wtop"><b class="wtk">${tk}</b><span class="wnm">${nm}</span><span class="wphil" title="철학 점수. 순위 기준">${phil}</span></span>
      <span class="wmeta"><em class="word" style="--c:${ordC}">${esc(ordLab)}</em><em class="wev${e.thin?' thin':''}">${ei?ei.conf:0}/9</em><em class="wrep" title="철학 · 증명 · 네트워크 접근">${tiers?esc(tiers)+' · ':''}철학 ${phil} · 증명 ${pr} · 접근 ${acc}</em></span>
      ${catWatch(o)?`<span class="wcat">${esc(catWatch(o))}</span>`:''}
    </span>
  </button>`;
}
function baseList(){
  const L=listedTop();
  return `<div class="sdiv"><b>${BAND_LAB.top}</b><i class="rk-cnt">${L.top.length}</i></div>`+L.top.map(o=>watchRow(o)).join('')
    +(L.more.length?`<div class="sdiv"><b>${BAND_LAB.more}</b><i class="rk-cnt">${L.nMore}</i></div>`+L.more.map(o=>watchRow(o)).join(''):'');
}
const rbSeg=()=>`<div class="seg sm rbseg" title="${esc(RB_TXT[rankBy])}"><button data-r="ev" class="${rankBy==='ev'?'on':''}">틸 철학</button><button data-r="rep" class="${rankBy==='rep'?'on':''}">리포트 점수</button><i class="thumb"></i></div>`;
function fitSegs(root){
  $$('.seg',root||document).forEach(seg=>{
    const on=$('button.on',seg),th=$('.thumb',seg);
    if(!on||!th)return;
    if(on.offsetWidth<8){seg.classList.remove('ready');return}
    th.style.width=on.offsetWidth+'px';
    th.style.transform=`translateX(${on.offsetLeft-3}px)`;
    seg.classList.add('ready');
  });
}
function bindRb(root){$$('.rbseg button',root).forEach(b=>b.onclick=()=>{rankBy=b.dataset.r;refreshRanks()});fitSegs(root)}
function refreshRanks(){syncSide();rTools();rTable();}

/* ---------- 관점별 랭킹 공통 ---------- */
const UNIV=CO.slice();
const thinDot=o=>rankBy==='ev'&&!o.isHub&&evInfo(o)&&evInfo(o).thin;
const evPart=rows=>rows;
function lensRank(lens){
  const scv=o=>o.sc==null?-1:o.sc;
  if(lens==='order'){
    const g={thiel:[],musk:[],karp:[],huang:[],none:[]};
    UNIV.forEach(o=>{const p=primaryOrd(o);(g[p||'none']).push(o)});
    plNodes.filter(n=>govInfo(n).stage!=='none'||n.conf==='확인').forEach(()=>{});
    const groups=['karp','huang','musk','thiel','none'].map(k=>({k,title:k==='none'?'질서 미확인':ORDN[k]+' 질서',c:k==='none'?K('#64748B'):catColor(k),rows:evPart(g[k].sort((a,b)=>cmpBase(a,b)||b.deg-a.deg))})).filter(x=>x.rows.length);
    return {basis:rankBy==='ev'?'질서 안 철학 점수 · 근거 부족은 배지':'질서 내 리포트 총점',groups};
  }
  if(lens==='sos'){
    const sv=o=>o.c&&o.c.s!=null?o.c.s:-1;
    const rows=evPart(UNIV.slice().sort((a,b)=>sv(b)-sv(a)||SOSRANK[sosRole(b)]-SOSRANK[sosRole(a)]||cmpBase(a,b)));
    return {basis:rankBy==='ev'?'시스템 핵심도 점수 · 동점은 철학':'시스템 핵심도 점수 · 동점은 리포트 총점',groups:[{k:'all',title:'',rows}]};
  }
  const rows=UNIV.filter(o=>o.sc!=null&&o.st!=='dh').sort(cmpBase);
  return {basis:rankBy==='ev'?'철학 점수':'리포트 총점',groups:[{k:'all',title:'',rows}]};
}
const SIDEB={base:'철학 점수',order:'인물별',sos:'연결 역할',capital:'운용사',a16z:'a16z',ff:'Founders Fund',e8vc:'8VC',baillie:'Baillie'};
function sideRow(o,i,lens){
  const c=LT(nodeColor(o),catColor(o.cat)),nm=esc(o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,''));
  const tk=`<small>${esc((o.tk||'').replace(/ ·.*/,''))}</small>`;
  let right='',extra='';
  if(lens==='sos'){const s=o.c&&o.c.s!=null?o.c.s:null,r=sosRole(o);right=s==null?'<span class="sc um">미확인</span>':`<span class="sc">${s}<small>/5</small></span>`;extra=`<i class="stg" style="--c:${SOSC[r]}">${{core:'핵심',strong:'강',comp:'구성',none:'해당無',unk:'?'}[r]}</i>`}
  else right=`<span class="sc">${o.sc==null?'—':scText(o)}</span>`;
  if(!o.isHub&&lens!=='a16z'){const e=evInfo(o);if(e)extra+=`<i class="stg evb${e.thin?' thin':''}" style="--c:${e.thin?LT(C('warn'),K('#FBBF24')):LT(C('acc'),K('#34D399'))}" title="근거 완성도 ${e.conf}/9${e.thin?' · 근거 부족':''}">${e.conf}/9</i>`}
  return `<button class="srow${thinDot(o)?' thin':''}" data-id="${o.id}" style="--c:${c}"><span class="rk">${i}</span><span class="nm" title="${esc(o.name)} ${esc(o.tk||'')}"><i style="--c:${c}"></i><span class="nt">${nm} ${tk}</span>${extra}</span>${right}</button>`;
}
function a16Side(){
  const row=(n,r)=>{const c=LT(nodeColor(n),catColor(n.cat));return `<button class="srow a16r" data-id="${n.id}" style="--c:${c}"><span class="rk"><i style="--c:${c}"></i></span><span class="nm" title="${esc(n.name)}"><span class="nt">${esc(n.name.replace(/ \(.*\)/,''))}</span></span><span class="sc"><small>${r}</small></span></button>`};
  const hub=['a16z','marc','horowitz','a16zad'].map(id=>nid[id]);
  const link=n=>{const l=nid.a16z.adj.concat(nid.a16zad.adj).find(a=>a.o===n);return l?l.l:null};
  const co=nodes.filter(n=>!n.isHub&&A16N.has(n.id)||n===DBX||n===SAI).filter((n,i,a)=>a.indexOf(n)===i&&n.id!=='pcast');
  const cos=co.map(n=>({n,l:link(n)})).filter(x=>x.l&&x.l.type!=='p').sort((a,b)=>scNum(b.n)-scNum(a.n)||b.n.deg-a.n.deg);
  const dg=nodes.filter(n=>n.isHub&&A16N.has(n.id)&&!['a16z','marc','horowitz','a16zad'].includes(n.id)&&!n.lead);
  return `<div class="subh">허브 <small>${hub.length}</small></div>`+hub.map(n=>row(n,n.kind==='person'?'인물':'조직')).join('')
   +`<div class="subh">포트폴리오·지분 <small>${cos.length}곳</small></div>`+cos.slice(0,6).map(x=>row(x.n,(x.l.label||'').replace(/ \(.*\)/,'').slice(0,10))).join('')
   +`<div class="subh">정치·인맥 <small>${dg.length+A16O.size}</small></div>`+dg.slice(0,3).map(n=>row(n,'연결')).join('');
}
function bookSide(id){
  const B=BOOK[id];
  const row=(n,r)=>{const c=LT(nodeColor(n),catColor(n.cat));return `<button class="srow a16r" data-id="${n.id}" style="--c:${c}"><span class="rk"><i style="--c:${c}"></i></span><span class="nm" title="${esc(n.name)}"><span class="nt">${esc(n.name.replace(/ \(.*\)/,''))}</span></span><span class="sc"><small>${esc(r)}</small></span></button>`};
  if(id==='e8vc'){
    const tag={l:'확인',p:'부분',u:'미확인',c:'대립'};
    const cos=[];
    B.core.forEach(hid=>nid[hid].adj.forEach(a=>{if(!a.o.isHub&&!a.o.lead)cos.push({n:a.o,t:a.l.type,lab:(a.l.label||'').replace(/ \(.*\)/,'').slice(0,18)})}));
    cos.sort((a,b)=>({l:0,p:1,u:2,c:3}[a.t]-{l:0,p:1,u:2,c:3}[b.t])||scNum(b.n)-scNum(a.n));
    return `<div class="subh">운용사</div>`+row(nid.e8vc,'조직')+`<div class="subh">이 장부 <small>${cos.length}곳</small></div>`+cos.map(x=>row(x.n,(tag[x.t]||'')+(x.lab?' · '+x.lab:''))).join('');
  }
  const tag={l:'확인',p:'부분',u:'미확인',c:'대립'};
  const cos=[];
  B.core.forEach(hid=>nid[hid].adj.forEach(a=>{if(!a.o.isHub&&!a.o.lead)cos.push({n:a.o,t:a.l.type,lab:(a.l.label||'').replace(/ \(.*\)/,'').slice(0,18)})}));
  if(id==='ff'&&nid.erebor&&!cos.some(c=>c.n.id==='erebor'))cos.push({n:nid.erebor,t:'l',lab:'후원 보도'});
  cos.sort((a,b)=>({l:0,p:1,u:2,c:3}[a.t]-{l:0,p:1,u:2,c:3}[b.t])||scNum(b.n)-scNum(a.n));
  const hubs=[...B.core].map(i=>nid[i]).filter(Boolean);
  return `<div class="subh">운용사</div>`+hubs.map(n=>row(n,'조직')).join('')+`<div class="subh">이 장부 <small>${cos.length}곳</small></div>`+cos.map(x=>row(x.n,(tag[x.t]||'')+(x.lab?' · '+x.lab:''))).join('');
}
function syncSide(){
  const lens=state.lens,box=$('#slist');
  $('#sh-b').textContent=lens==='base'?'철학 점수 · 확신·접근권은 병렬':(SIDEB[lens]||'');
  {const w=$('#rbwrap');
   if(lens==='base'){w.style.display='none';w.innerHTML=''}
   else if(lens==='order'||lens==='sos'){w.style.display='';w.innerHTML=rbSeg();bindRb(w)}
   else{w.style.display='none';w.innerHTML=''}}
  $('#sh-t').textContent=lens==='base'?'Top10':lens==='order'?'인물':lens==='sos'?'연결':lens==='capital'?'자본':BOOK[lens]?BOOK[lens].title:'';
  if(lens==='base')box.innerHTML=baseList();
  else if(lens==='capital')box.innerHTML=['ff','a16z','e8vc','baillie'].map(id=>{const n=nid[id];const c=LT(nodeColor(n),catColor(n.cat));return `<button class="srow" data-id="${n.id}" style="--c:${c}"><span class="rk"><i style="--c:${c}"></i></span><span class="nm" title="${esc(n.name)}"><span class="nt">${esc(n.name.replace(/ \(.*\)/,''))}</span></span><span class="sc"><small>운용사</small></span></button>`}).join('');
  else if(lens==='a16z')box.innerHTML=a16Side();
  else if(BOOK[lens])box.innerHTML=bookSide(lens);
  else{
    const R=lensRank(lens);let h='';
    if(lens==='order')h=R.groups.filter(g=>g.k!=='none').map(g=>`<div class="subh"><b style="--c:${g.c}"><i></i>${g.title}</b><small>${g.rows.length}곳</small></div>`+g.rows.slice(0,3).map((o,i)=>sideRow(o,i+1,lens)).join('')).join('');
    else{const rows=R.groups[0].rows;const known=rows.filter(o=>o.c&&o.c.s!=null);
      h=known.slice(0,10).map((o,i)=>sideRow(o,i+1,lens)).join('');
      const um=rows.filter(o=>!known.includes(o));
      if(um.length)h+=`<div class="subh">미확인 <small>${um.length}곳 · 정렬 마지막</small></div>`+um.slice(0,2).map(o=>sideRow(o,'—',lens)).join('');}
    box.innerHTML=h;
  }
  $$('#v-network #slist .srow[data-id]').forEach(b=>b.onclick=()=>selectNode(b.dataset.id,{pan:true,zoom:1.15}));
  syncLists();
}
function syncLists(){ $$('#v-network .srow[data-id]').forEach(b=>b.classList.toggle('sel',!!state.sel&&b.dataset.id===state.sel.id)); const s=$('#v-network .srow.sel');if(s)s.scrollIntoView({block:'nearest',behavior:'smooth'}); }

/* ---------- 우측 드로어 ---------- */
const KPIS=[['연결','33','개',''],['최고','5.00','/5','SpaceX · Palantir'],['13F','$419','M','Thiel Macro Q2'],['SpaceX','5.5','%','틸·FF 지분']];
function overview(){
  return `<div class="ov dr"><h4>Thiel Network</h4>
  <p class="th">미국 국방·행정·인프라가 맡기는 민간 축을 보고, 아직 덜 반영된 자리를 찾습니다.</p>
  <div class="lens ax8">${AX.map((x,i)=>`<span title="${esc(x.q)}"><b>${CIR[i]}</b>${esc(x.s||x.n)}</span>`).join('')}</div>
  <div class="kp">${KPIS.map(k=>`<div class="kpi"><div class="l">${k[0]}</div><div class="v">${k[1]}<small>${k[2]}</small></div>${k[3]?`<div class="n">${k[3]}</div>`:''}</div>`).join('')}</div>
  <div class="d-sec"><h5>바로가기</h5><div class="go">${LEAD.map(id=>`<button data-id="${id}" style="--c:${LT(nodeColor(nid[id]),catColor(nid[id].cat))}">${nid[id].name}</button>`).join('')}<button data-id="palantir" style="--c:${LT(C('company'),K('#a78bfa'))}">Palantir</button><button data-id="spacex" style="--c:${LT(C('company'),K('#5aa9ff'))}">SpaceX</button><button data-id="anduril" style="--c:${LT(C('company'),K('#f0c257'))}">Anduril</button></div></div></div>`;
}
function connSection(d){
  const items=d.adj.map(a=>({o:a.o,l:a.l})).filter(x=>true);
  const people=items.filter(x=>x.o.isHub).sort((a,b)=>b.o.r-a.o.r);
  const cos=items.filter(x=>!x.o.isHub).sort((a,b)=>scNum(b.o)-scNum(a.o));
  const row=x=>{const o=x.o,t=x.l.type,lab=x.l.label||'소속';
    return `<button class="crow ${t}" data-id="${o.id}" title="${esc(o.name+' · '+lab)}" style="--c:${LT(nodeColor(o),catColor(o.cat))}"><i></i><span class="t"><b>${esc(o.name.replace(/ \(.*\)$/,''))}</b><small>${t==='c'?'⚔ ':t==='u'?'? ':''}${esc(lab)}${o.isHub?'':' · '+esc(o.tk.replace(/ ·.*/,''))}</small></span>${o.isHub?`<span class="s"><small>${o.kind==='person'?'인물':'조직'}</small></span>`:`<span class="s">${o.sc==null?'<small>미산정</small>':scText(o)}</span>`}</button>`};
  return `<div class="d-sec"><h5>연결된 항목 <em>${items.length}곳 · 클릭하면 이동</em></h5><div class="conn">${people.length?`<div class="grp">인물 · 펀드 · 조직 (${people.length})</div>`+people.map(row).join(''):''}${cos.length?`<div class="grp">기업 · 점수순 (${cos.length})</div>`+cos.map(row).join(''):''}</div></div>`;
}
function marketSection(d){
  if(d.p){const p=d.p,c=cur(d);const px=fmtLast(d)||p.last;
    const src=p.live?`시세 · ${(p.liveAt||p.date||'').replace('T',' ').replace('Z',' UTC')} · Yahoo(지연 가능)`:`${p.date||'—'} 스냅샷 · Yahoo, 교차검증 미확인`;
    const chg=p.chgPct!=null?`<div><span>당일</span><b style="color:${p.chgPct<0?LT(C('bad'),K('#ff8e9c')):LT(C('n1'),K('#7ee081'))}">${p.chgPct>0?'+':''}${Number(p.chgPct).toFixed(2)}%</b></div>`:'';
    const tg=tgtCell(d),vs=tgtVsLast(p);
    const tgtBlk=p.tgt!=null&&+p.tgt>0?`<div><span>적정</span><b title="${esc(tg.tip)}">${c}${fmtPxNum(+p.tgt)}${vs.up!=null?` <small class="${vs.up<0?'neg':'pos'}">${vs.up>0?'+':''}${vs.up.toFixed(1)}%</small>`:''}</b></div>`:'';
    return `<div class="d-sec"><h5>시장 데이터 <em>${esc(src)}</em></h5><div class="mkt"><div><span>${p.live?'시세':'종가'}</span><b>${c}${px}</b></div>${tgtBlk}${chg}<div><span>52주 고점 대비</span><b style="color:${p.dd52<0?LT(C('bad'),K('#ff8e9c')):LT(C('n1'),K('#7ee081'))}">${p.dd52!=null?p.dd52+'%':'—'}</b></div><div><span>fPE</span><b>${p.fpe!=null&&p.fpe>0?p.fpe.toFixed(1):'—'}</b></div><div><span>EV/S</span><b>${(()=>{const e=valuationOf(d).evs;return e!=null&&isFinite(e)?e.toFixed(1):'—'})()}</b></div></div></div>`}
  if(d.pl&&d.market){const m=d.market;return `<div class="d-sec"><h5>시장 데이터 <em>${esc(m.asof||'')}</em></h5><div class="mkt"><div><span>종가</span><b>${m.last!=null?m.last:'—'}</b></div><div><span>52주 고점 대비</span><b style="color:${LT(C('bad'),K('#ff8e9c'))}">${m.dd52w_pct!=null?m.dd52w_pct+'%':'—'}</b></div><div><span>공매도 비중</span><b>${m.short_float_pct!=null?m.short_float_pct+'%':'—'}</b></div><div><span>시총($B)</span><b>${m.mcap_usd?(m.mcap_usd/1e9).toFixed(1):'—'}</b></div></div></div>`}
  if(d.pl)return `<div class="d-sec"><h5>시장 데이터</h5><p style="color:var(--tx3)">${d.listed?'가격 데이터 미수록 (미확인)':'비상장·비영리·해외 · 시장 가격 없음'}</p></div>`;
  if(d.dd!=null)return `<div class="d-sec"><h5>시장 데이터 <em>09-28 · 리포트 §8~11</em></h5><div class="mkt"><div><span>52주 고점 대비</span><b style="color:${LT(C('bad'),K('#ff8e9c'))}">${d.dd}%</b></div></div></div>`;
  return `<div class="d-sec"><h5>시장 데이터</h5><p style="color:var(--tx3)">${d.tk==='비상장'?'비상장 · 시장 가격 없음':'가격 데이터 미수록 (미확인)'}</p></div>`;
}
function scoreSection(d){
  const t3=TOP3BY[d.id];
  if(t3)return `<div class="d-sec"><h5>점수 구성 <em>§11 정부계약 가중 · 각 5점</em></h5><div class="brk">${t3.f.map(([l,v])=>`<div><span>${l}</span><span class="bar"><i style="--w:${v/5*100}%;--c:${LT(nodeColor(d),catColor(d.cat))}"></i></span><em>${v}</em></div>`).join('')}</div></div>`;
  if(d.c&&d.st!=='sub'&&d.st!=='dh')return `<div class="d-sec"><h5>점수 구성 <em>가중치 30/25/25/20</em></h5><div class="brk">${[['독점 30%','m'],['중복 25%','n'],['시스템 핵심도 25%','s'],['접근 20%','a']].map(([l,k])=>`<div><span>${l}</span><span class="bar"><i style="--w:${d.c[k]==null?0:d.c[k]/5*100}%;--c:${LT(nodeColor(d),catColor(d.cat))}"></i></span><em>${d.c[k]==null?'—':d.c[k]}</em></div>`).join('')}</div><p style="color:var(--tx3);font-size:11.5px;margin-top:5px">이 네 칸은 리포트 원표다. 근거 순위의 질서 축은 중복·접근 숫자로 올리지 않고, 간선에 적힌 관계가 지분·창업·공급인지 파트너십·통합인지만 본다.</p></div>`;
  if(d.c&&d.st==='sub')return `<div class="d-sec"><h5>점수 구성 <em>부분합</em></h5><div class="brk">${[['중복 25%','n'],['시스템 핵심도 25%','s'],['접근 20%','a']].map(([l,k])=>`<div><span>${l}</span><span class="bar"><i style="--w:${d.c[k]==null?0:d.c[k]/5*100}%;--c:${LT(nodeColor(d),catColor(d.cat))}"></i></span><em>${d.c[k]==null?'?':d.c[k]}</em></div>`).join('')}</div><p style="color:var(--amber);font-size:11.5px;margin-top:5px">독점 점수는 리포트 미공개(미확인) → 위 3요소로 계산한 부분합이에요. 다른 행과 직접 비교 불가.</p></div>`;
  return `<div class="d-sec"><h5>점수 구성</h5><p style="color:var(--tx3)">${d.st==='range'?'리포트는 차순위 범위(2.3~2.6)만 기재 · 개별 요소 점수 미확인':d.st==='dh'?'§11 정부계약 가중 · 5점 순위와 별개. 요소별 세부는 Centrus·HII·Voyager만 공개':d.sc==null?'점수 미산정':'요소별 점수 미공개 (미확인)'}</p></div>`;
}

const MSC=themed(()=>({ok:LT(C('acc'),K('#34D399')),late:LT(C('warn'),K('#FBBF24')),bad:LT(C('bad'),K('#FF5468')),prog:LT(C('accs'),K('#60A5FA')),unv:LT(C('n3'),K('#8792A6'))}));
const MSN={ok:'달성',late:'지연·부분',bad:'미달',prog:'진행중',unv:'미확인'};
/* ---------- 약속 대비 실적: 회사 패널의 한 구간 (src/milestones.json) · 자료가 없는 회사는 구간을 아예 두지 않는다 ----------
   확인 = 결과가 나왔고 출처 주소가 있음 · 부분확인 = 아직 진행중이거나 출처가 한쪽뿐 · 미확인 = 조사했지만 확인 못함 */
function pmState(it){
  if(it.status==='미확인')return '미확인';
  if(it.status==='진행중')return '부분확인';
  return /^https?:/.test(it.actual_url||it.url||'')?'확인':'부분확인';
}
/* ===== 한 회사 패널 · 네트워크 · 랭킹 · 선점이 같은 함수를 쓴다(companyPanel). 표시 전용 — 점수·가중·묶음은 그대로 ===== */
const UP_ST=s=>s==='확인'||s==='부분확인'?s:'미확인';
/* 근거 한 줄: 화면용 쉬운 말. 원문(출처 표)은 그대로 두고 여기서만 다듬는다.
   1) UPLINE(회사·축별 직접 쓴 한 줄)이 있으면 그걸 쓴다 2) 없으면 공시 이름·괄호 출처·약어를 걷어 내고 첫 토막만 쓴다 */
const UP_SRCW='10-K|10-Q|8-K|6-K|20-F|DEF 14A|Form D|424B[0-9]|DART|KRX|TDnet|위키백과|페이지|사업보고서|대본|Newsroom|블로그|주주서한|\\bIR\\b|\\bPR\\b|SEC|BusinessWire|Business Wire|PR Newswire|GlobeNewswire|Newswire|보도|USAspending|뉴스룸|준비발언|컨퍼런스콜|회사 주장|회사 지표|회사 발표|회사·|업계|리포트';
const UP_SUB=[[/\bFY\s?(\d{4})\b/g,'$1 회계연도'],[/\b(\d{4})\s?Q([1-4])\b/g,'$1년 $2분기'],[/\bQ([1-4])\s?(\d{4})\b/g,'$2년 $1분기'],[/\b([1-4])Q(\d\d)\b/g,'20$2년 $1분기'],[/\bH1\s?(\d{4})\b/g,'$1년 상반기'],[/\bYoY\b/g,'전년 대비'],[/\bMOU\b/g,'양해각서'],
 [/HBM4E|HBM4|HBM/g,'AI용 고성능 메모리'],[/\bDRAM\b/g,'D램'],[/\bNAND\b/g,'낸드'],[/\bHDD\b/g,'하드디스크'],[/\bGPU\b/g,'AI 반도체'],[/\bCPU\b/g,'서버용 칩'],[/파운드리/g,'반도체 위탁생산'],[/\beVTOL\b/g,'전기 수직이착륙기'],[/컨소시엄/g,'연합'],[/\bRPO\b/g,'남은 계약 금액'],[/AI 팩토리|AI Factory/g,'AI 데이터센터'],[/컴퓨트/g,'컴퓨팅'],[/프런티어 모델/g,'최전선 AI 모델'],[/이기종/g,'서로 다른 종류의'],[/AI 가속기|가속기/g,'AI 반도체'],[/하이퍼스케일러/g,'대형 클라우드 업체'],[/워크플로/g,'업무 흐름'],[/페이로드/g,'탑재체'],[/\bJV\b/g,'합작회사'],[/\bSI\b/g,'시스템 구축']];
function upPlain(t){
  let s=String(t||'').replace(/\(§[^)]*\)/g,'').replace(/§\d+(-\d+)?[:\s]*/g,'').replace(/[⚠⚑]\s*/g,'');
  /* 앞머리 공시 이름: "10-Q(2026-06-30, SEC): …" "DEF 14A(2026-04-30): …" "8-K 별첨(…): …" */
  s=s.replace(new RegExp('^(?:[A-Za-z0-9]+\\s)?(?:'+UP_SRCW+')[^:]{0,40}:\\s*'),'');
  s=s.replace(/^(?:\d{4}-\d\d(?:-\d\d)?\s)?[^:()]{0,24}(?:실적|발표)\([^)]*\):\s*/,'');
  /* 괄호 안이 출처 표기면 걷어 냄 */
  for(let i=0;i<3;i++)s=s.replace(new RegExp('\\s?[\\(（][^()（）]*(?:'+UP_SRCW+')[^()（）]*[\\)）]?','g'),'');
  s=s.replace(/\s?\(\s*\)/g,'');
  UP_SUB.forEach(([r,v])=>{s=s.replace(r,v)});
  s=s.replace(/([가-힣A-Za-z0-9)]) — (?=[가-힣A-Za-z(])/g,'$1, ').replace(/([을를]) 통해/g,'$1 거쳐').replace(/,\s*\)/g,')');
  return s.replace(/\s+/g,' ').replace(/[,·\s]+$/,'').trim();
}
function upLine(t,n,key){
  let s=upPlain(t);
  s=s.split(/\s·\s|(?<![A-Z])\.\s/)[0].trim();
  if(/미수집|미조사/.test(s))s='아직 근거 없음';
  n=n||78;
  return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s;
}
function upAxes(o){
  const E=evOf(o),R=REPORT[o.id]||{},rsrc=(R.src||[])[0]||null,Pa=PARA[o.id]||{};
  const rows=[];
  const UK={'창업자':'창업자','새 구조':'구조','판 바뀜':'판','쌓이는 힘':'플랫폼','AI 가속':'AI','독점':'독점','비밀':'비밀'},OV=(typeof UPLINE!=='undefined'&&UPLINE[o.id])||{};
  const add=(n,q,st,line,src,full,counter)=>rows.push({n,q,st:UP_ST(st),line:OV[UK[n]]||line||'',src:OKURL(src)?src:null,full:upPlain(full||''),counter:counter||''});
  const L=E.lead;
  add('창업자','한 방향으로 10년 끌고 갈 사람인가',L.st,upLine(L.why),L.src,L.why.replace(/\(§[^)]*\)/g,'').replace(/§\d+(-\d+)?[:\s]*/g,''),L.pen?'희석 주의: '+L.pen:'');
  const ps=Pa.a||Pa.b?E.para.st:'미확인';
  add('새 구조','없던 산업 구조를 만드는가',Pa.a?ps:'미확인',Pa.a?upLine(Pa.a):'아직 근거 없음',Pa.a?E.para.src:null,[Pa.a,Pa.c&&('단계: '+Pa.c)].filter(Boolean).join(' · '));
  add('판 바뀜','기술·데이터가 기존 유통을 바꾸는가',Pa.b?ps:'미확인',Pa.b?upLine(Pa.b):'아직 근거 없음',Pa.b?E.para.src:null,Pa.b||'');
  const cp=COMPOUND[o.id];
  add('쌓이는 힘','시간이 갈수록 가치가 쌓이는가',cp?'부분확인':'미확인',cp?upLine(cp):'아직 근거 없음',cp?rsrc:null,cp||'');
  const A=E.ai;
  add('AI 가속','AI가 이 회사를 키우는가',A.st,upLine(A.why),A.src,A.why.replace(/\(§[^)]*\)/g,'').replace(/§\d+(-\d+)?[:\s]*/g,''));
  const U=typeof UNIQ!=='undefined'?UNIQ[o.id]:null,hasU=U&&String(U.t||'').trim()&&OKURL(U.src);
  add('독점','남이 못 하는 것이 있는가',hasU?U.st:'미확인',hasU?upLine(U.t,90):'아직 근거 없음',hasU?U.src:null,hasU?U.t:'');
  const L2=typeof SECLINE!=='undefined'?SECLINE[o.id]:null,S=typeof SECRET!=='undefined'?SECRET[o.id]:null,m=secretMeta(o.id);
  const hasS=L2&&S&&OKURL(S.src)&&m.screen==='in'&&['확인','부분확인','미확인'].includes(m.claim);
  add('비밀','시장이 아직 모르는 것이 있는가',hasS?m.claim:'미확인',hasS?upLine(L2.l,90):'아직 근거 없음',hasS?S.src:null,hasS?L2.l:'',hasS?(L2.c||''):'');
  return rows;
}
function upSeg(n,f,cls){let s='';for(let i=0;i<n;i++)s+=`<i${i<f?' class="on"':''} style="--k:${i}"></i>`;return `<span class="up-seg ${cls||''}" aria-hidden="true">${s}</span>`}
function upMeter(st){return upSeg(5,st==='확인'?5:st==='부분확인'?3:0,'up-m '+(st==='확인'?'ok':st==='부분확인'?'part':'unv'))}
function upSide(o){
  const E=evOf(o),A=netAccessOf(o),gi=govInfo(o),sv=o.c&&o.c.s!=null?o.c.s:null;
  const rows=[];
  const add=(k,v,st,vis,wide)=>rows.push(`<div class="up-s${st==='미확인'?' unv':''}${wide?' wide':''}"><b>${k}</b><span>${v}</span>${vis||''}</div>`);
  add('핵심도',sv!=null?`<em>${sv}</em>/5 · ${UP_ST(E.sos.st)}`:'미확인',sv!=null?UP_ST(E.sos.st):'미확인',upSeg(5,sv!=null?Math.round(sv):0,'up-m '+(sv!=null?'ok':'unv')));
  const nOk=A&&!A.outside;
  add('연결',nOk?`<em>${(o.adj||[]).length}</em>곳 · 접근권 ${Math.round(A.n8)}`:'네트워크 밖이거나 미조사',nOk?'확인':'미확인',nOk?`<span class="up-tr" style="--w:${Math.max(4,Math.min(100,A.n8))}%"><i></i></span>`:'');
  const STEP=['proto','cost','award','por'],si=STEP.indexOf(gi.stage),gOk=gi.ok&&gi.stage!=='none';
  add('정부 계약',gOk?`<em>${esc(STG_S[gi.stage])}</em>`+(gi.amt!=null?' · '+esc(fmtAmt(gi.amt)):''):'미확인',gi.ok?'확인':'미확인',gOk&&si>=0?upSeg(4,si+1,'up-m ok up-st'):'');
  const al=alertsOf(o.id).slice().sort((a,b)=>a.date<b.date?1:-1);
  if(al.length)add('살펴볼 곳',esc((ALERT_LAB[al[0].type]||'알림')+' · '+al[0].date)+(al.length>1?' 외 '+(al.length-1)+'건':''),'확인','',true);
  const nc=nextCat(o.id);
  if(nc)add('다음 공시',esc(nc.col+' · '+(nc.see||nc.t)),nc.k==='date'?'확인':nc.k==='done'?'확인':'부분확인','',true);
  const M=MILESTONES.companies[o.id],its=(M&&M.items)||[];
  if(its.length){const cnt={};its.forEach(i=>cnt[i.status_class]=(cnt[i.status_class]||0)+1);
    add('약속 실적',`<em>${cnt.ok||0}</em>/${its.length}건 달성`,'확인',`<span class="up-tr" style="--w:${Math.round(100*(cnt.ok||0)/its.length)}%"><i></i></span>`,true)}
  return `<div class="up-side"><h5>옆 정보</h5><div class="up-tiles">${rows.join('')}</div></div>`;
}
function upAlertCards(o){
  return alertsOf(o.id).slice().sort((a,b)=>a.date<b.date?1:-1).map(a=>`<div class="eco-al"><div class="eco-alh"><b>${esc(ALERT_LAB[a.type]||'')}</b><time>${esc(a.date)}</time></div><p>${esc(a.text)}</p><div class="eal-ft"><a class="vl" href="${esc(a.source_url)}" target="_blank" rel="noopener" title="${esc(a.source_url)}">${esc(HOST(a.source_url))}</a><i class="est ${stCls(a.st)}">${esc(a.st)}</i></div></div>`).join('');
}
function upScoreMix(o){
  const f=finalScore(o),A=netAccessOf(o);if(!f)return '';
  const m=(k,v,w,un)=>`<div class="up-sm${un?' unv':''}"><span>${k}</span><b>${v}</b><i style="--w:${Math.max(0,w)}%"></i></div>`;
  return `<div class="up-mix">${m('철학',Math.round(f.philosophy),f.philosophy)}${m('증명',f.proof==null?'—':Math.round(f.proof),f.proof==null?0:f.proof,f.proof==null)}${m('확신',f.v.toFixed(1),f.v)}${m('접근권',A&&!A.outside?Math.round(A.n8):'—',A?A.n8:0,!A||A.outside)}</div>`;
}

/* ---------- 숨은 준비 4칸(HIDDEN_PREP) · 표시 전용 · 점수·구간·순위와 무관 ---------- */
const HP_ORDER=(typeof HP_KEYS!=='undefined'&&HP_KEYS.length)?HP_KEYS:['fund','repeat','std','next'];
const HP_TITLE=(typeof HP_LAB!=='undefined')?HP_LAB:{fund:'매출 전 자금',repeat:'다시 사는 고객',std:'나만의 표준',next:'다음 판'};
const HP_TIP=(typeof HP_HINT!=='undefined')?HP_HINT:{};
function hpOf(id){return (typeof HIDDEN_PREP!=='undefined'&&HIDDEN_PREP[id])?HIDDEN_PREP[id]:null}
function hpSlot(k,s){
  const st=UP_ST(s&&s.st),sc=st==='확인'?'ok':st==='미확인'?'unv':'part';
  const claim=String((s&&s.claim)||'').trim()||'아직 근거 없음';
  const detail=String((s&&s.detail)||'').trim();
  const srcs=((s&&s.src)||[]).filter(x=>x&&/^https?:\/\//.test(x.url||''));
  const links=srcs.map(x=>`<a class="vl" href="${esc(x.url)}" target="_blank" rel="noopener" title="${esc(x.url)}">${esc(x.label||HOST(x.url))}</a>`).join('');
  const more=(detail||links)?`<details class="hp-more"><summary>더 보기</summary><div class="hp-bd">${detail?`<p>${esc(detail)}</p>`:''}${links?`<div class="hp-l">${links}</div>`:''}</div></details>`:'';
  return `<div class="hp-s${st==='미확인'?' unv':''}" title="${esc(HP_TIP[k]||'')}">
   <div class="hp-h"><b>${esc(HP_TITLE[k]||k)}</b><i class="est ${sc}">${esc(st)}</i></div>
   <p class="hp-c">${esc(claim)}</p>${more}</div>`;
}
function hpBlock(d){
  if(!d)return '';
  const H=hpOf(d.id);if(!H)return '';
  const slots=HP_ORDER.map(k=>hpSlot(k,H[k]||{st:'미확인',claim:'아직 근거 없음',src:[]})).join('');
  return `<div class="hp"><h5>숨은 준비<em>점수 아님</em></h5><div class="hp-g">${slots}</div></div>`;
}
function hpMini(id){
  const H=hpOf(id);if(!H)return '';
  const cells=HP_ORDER.map(k=>{
    const s=H[k]||{st:'미확인'},st=UP_ST(s.st),sc=st==='확인'?'ok':st==='미확인'?'unv':'part';
    return `<div class="hp-m${st==='미확인'?' unv':''}" title="${esc((HP_TITLE[k]||k)+' · '+st+' · '+(s.claim||''))}"><span>${esc(HP_TITLE[k]||k)}</span><i class="est ${sc}">${esc(st)}</i></div>`;
  }).join('');
  return `<div class="hp-mini" aria-label="숨은 준비"><b>숨은 준비</b><div class="hp-mg">${cells}</div></div>`;
}
const OPEN_HUB={thiel:'틸',musk:'머스크',huang:'황',karp:'카프',ff:'파운더스 펀드'};
function optionBoardFlipBlock(o){
  if(!o||o.isHub)return '';
  const intent=pfBookIntentOf(o);
  const bf=pfOptionBoardFlipOf(o);
  const show=intent==='wait'||optionBoardFlipRec(o.id)||optionAiLeverageRec(o.id);
  if(!show)return '';
  const st=bf.st||'미확인';
  const sc=st==='확인'?'ok':st==='미확인'?'unv':'part';
  const src=OKURL(bf.src)?`<a class="vl" href="${esc(bf.src)}" target="_blank" rel="noopener" title="${esc(bf.src)}">출처</a>`:'';
  return `<div class="up-ai up-bf"><div class="up-ai-h"><b>판 뒤집기 포인트</b><i class="est ${sc}">${esc(st)}</i>${src}</div><p>${esc(bf.line||'미확인')}</p></div>`;
}
function optionAiLineBlock(o){
  if(!o||o.isHub)return '';
  const rec=optionAiLeverageRec(o.id);
  if(!rec)return '';
  const ai=pfOptionAiLeverageOf(o);
  const lab=ai.score==null?'미확인':ai.score+'/3';
  const sc=ai.st==='확인'?'ok':ai.st==='미확인'?'unv':'part';
  const src=OKURL(ai.src)?`<a class="vl" href="${esc(ai.src)}" target="_blank" rel="noopener" title="${esc(ai.src)}">출처</a>`:'';
  return `<div class="up-ai"><div class="up-ai-h"><b>AI 접목</b><i class="est ${sc}">${esc(lab)}</i>${src}</div><p>${esc(ai.line)}</p></div>`;
}
function openBlock(d){
  if(!d)return '';
  const rows=netOpenRows(d).filter(r=>r.st==='확인'||r.st==='부분확인');
  if(!rows.length)return '';
  const items=rows.slice().sort((a,b)=>a.when<b.when?-1:1).map(r=>{
    const y=String(r.when||'').slice(0,4);
    const who=OPEN_HUB[r.hub]||r.hub;
    const st=UP_ST(r.st),sc=st==='확인'?'ok':'part';
    const src=/^https?:\/\//.test(r.src||'')?`<a class="vl" href="${esc(r.src)}" target="_blank" rel="noopener" title="${esc(r.src)}">출처</a>`:'';
    return `<div class="opn-s"><div class="hp-h"><b>${esc(y+' · '+who)}</b><i class="est ${sc}">${esc(st)}</i>${src}</div><p class="hp-c">${esc(r.t)}</p></div>`;
  }).join('');
  return `<div class="hp opn"><h5>열린 때<em>점수 아님</em></h5><div class="opn-g">${items}</div></div>`;
}
function companyPanel(o){
  if(!o||o.isHub)return '';
  const f=finalScore(o),scored=f&&!isObserve(o)&&f.philosophy>=0,b=bandOf(o),tk=String(o.tk||'').replace(/ ·.*/,''),p=o.p,chg=p&&p.chgPct!=null?Number(p.chgPct):null;
  const px=p&&p.last!=null?esc(cur(o)+fmtLast(o)):'';
  const rows=upAxes(o);
  const nm=esc(String(o.figure||o.name).replace(/ \(.*\)$/,'').replace(/\s*\/.*$/,''));
  const ax=rows.map((r,k)=>`<div class="up-r${r.st==='미확인'?' unv':''}" style="--i:${k}" title="${esc(r.q)}"><div class="up-rh"><b>${esc(r.n)}</b>${upMeter(r.st)}<i class="est ${r.st==='확인'?'ok':r.st==='미확인'?'unv':'part'}">${r.st}</i>${r.src?`<a class="up-src" href="${esc(r.src)}" target="_blank" rel="noopener" title="출처 · ${esc(r.src)}" aria-label="${esc(r.n)} 출처">${LKI}</a>`:''}</div><p class="up-l">${esc(r.line)}</p></div>`).join('');
  const full=rows.filter(r=>r.full||r.counter).map(r=>`<div class="up-f"><b>${esc(r.n)}</b>${r.full?`<p>${esc(r.full)}</p>`:''}${r.counter?`<p class="up-fc">${esc(r.counter)}</p>`:''}</div>`).join('');
  const al=upAlertCards(o);
  return `<div class="up" data-id="${o.id}"><div class="up-h"><span class="up-mk">${markHTML(o,40)}</span><div class="up-t"><h4 title="${esc(o.name)}">${nm}</h4><small>${esc(tk)}${px?' · '+px:''}${chg!=null?` <em class="${chg<0?'neg':'pos'}">${chg>0?'+':''}${chg.toFixed(1)}%</em>`:''}</small>${b?`<span class="up-band">${esc(b.lab)}</span>`:''}</div><div class="up-sc" title="철학 점수 ${scored?Math.round(f.philosophy):'—'} · 확신 ${f?f.v.toFixed(1):'—'} = 철학 × 증명 단계"><b>${scored?Math.round(f.philosophy):'—'}</b><small>철학</small><span class="up-tr" style="--w:${scored?Math.max(3,Math.min(100,f.philosophy)):0}%"><i></i></span></div></div>
  ${optionBoardFlipBlock(o)}${optionAiLineBlock(o)}<div class="up-ax">${ax}</div>${upSide(o)}${hpBlock(o)}${openBlock(o)}
  <details class="up-more"><summary>더 보기</summary><div class="up-body">${full?`<div class="up-full">${full}</div>`:''}${uniqBlock(o)}${govBlock(o)}${promiseBlock(o)}${al?`<div class="eco-als">${al}</div>`:''}<div class="d-blk"><h5>사람 · 영향</h5>${relDiagram(o)}</div>${upScoreMix(o)}</div></details></div>`;
}
function upActs(pre){
  return `<div class="up-acts"><button type="button" class="btn2" id="${pre}-net">네트워크에서 보기</button><button type="button" class="btn2" id="${pre}-clr">선택 해제</button><button type="button" class="btn2" id="${pre}-px">시세 새로고침</button></div>`;
}
/* 비밀 한 줄 · 유일한 점 · 표시 전용(점수·순위와 무관). 근거(상태+출처)가 있는 줄만 보이고 없으면 칸 전체를 숨긴다 */
const OKURL=u=>/^https?:\/\//.test(u||'');
function uqRow(label,txt,st,src,extra,more){
  const sc=st==='확인'?'ok':st==='미확인'?'unv':'part';
  const a=(u,t)=>OKURL(u)?`<a class="vl" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(u)}">${t}</a>`:'';
  return `<div class="uq-r${st==='미확인'?' unv':''}"><div class="uq-h"><b>${label}</b><i class="est ${sc}">${st}</i>${a(src,'출처')}${more?a(more,'보조 출처'):''}</div><p class="uq-t">${esc(txt)}</p>${extra||''}</div>`;
}
function uniqBlock(d){
  if(!d)return '';
  const rows=[];
  const L=typeof SECLINE!=='undefined'?SECLINE[d.id]:null,S=typeof SECRET!=='undefined'?SECRET[d.id]:null;
  if(L&&S&&OKURL(S.src)){
    const m=secretMeta(d.id);
    if(m.screen==='in'&&['확인','부분확인','미확인'].includes(m.claim))
      rows.push(uqRow('비밀 한 줄',L.l,m.claim,S.src,L.c?`<p class="uq-c"><b>반대로 보면</b>${esc(L.c)}</p>`:''));
  }
  const U=typeof UNIQ!=='undefined'?UNIQ[d.id]:null;
  if(U&&String(U.t||'').trim()&&OKURL(U.src)&&['확인','부분확인','미확인'].includes(U.st)){
    const hard=U.h===true&&String(U.hn||'').trim()?`<p class="uq-hd"><b>한 줄로 설명하기 어려움</b>${esc(U.hn)}${OKURL(U.hsrc)&&U.hsrc!==U.src?` <a class="vl" href="${esc(U.hsrc)}" target="_blank" rel="noopener" title="${esc(U.hsrc)}">출처</a>`:''}</p>`:'';
    rows.push(uqRow('유일한 점',U.t,U.st,U.src,hard,OKURL(U.src2)?U.src2:''));
  }
  return rows.length?`<div class="uq">${rows.join('')}</div>`:'';
}
/* 경쟁 없는 계약 비중 · USAspending에서 직접 센 값이 '확인'일 때만 막대를 보인다(점수와 무관) */
function govShareBar(d){
  const G=typeof GOVSHARE!=='undefined'?GOVSHARE[d.id]:null;
  if(!G||G.st!=='확인'||!OKURL(G.src)||!(G.pct>=0))return '';
  const p=Math.round(G.pct),usd=n=>n>=1e9?'$'+(n/1e9).toFixed(n>=1e10?0:1)+'B':'$'+Math.round(n/1e6)+'M';
  return `<div class="gsh"><div class="gsh-h"><span>경쟁 없는 계약 비중</span><b>${G.pct<1?'1% 미만':p+'%'}</b></div><div class="gsh-bar" role="img" aria-label="경쟁 없는 계약 비중 ${p}%"><i style="width:${Math.max(p,1)}%"></i></div>
   <div class="gsh-n">경쟁 없음이 곧 독점은 아님</div><div class="gsh-m">${esc(G.period)} · ${usd(G.total)} 중 ${usd(G.nc)} · <a class="vl" href="${esc(G.src)}" target="_blank" rel="noopener" title="${esc(G.src)}">USAspending</a></div></div>`;
}
function promiseBlock(d){
  if(!d)return '';
  const M=MILESTONES.companies[d.id];
  const its=((M&&M.items)||[]).slice().sort((a,b)=>String(b.date)<String(a.date)?-1:String(b.date)>String(a.date)?1:0);
  if(!its.length)return '';
  const cnt={};its.forEach(i=>cnt[i.status_class]=(cnt[i.status_class]||0)+1);
  const keys=['ok','late','bad','prog','unv'].filter(k=>cnt[k]);
  const bar=keys.map(k=>`<span style="flex:${cnt[k]};background:${k==='unv'?K('#8792A6'):MSC[k]}" title="${MSN[k]} ${cnt[k]}"></span>`).join('');
  const item=i=>{
    const st=pmState(i),sc=st==='확인'?'ok':st==='미확인'?'unv':'part';
    const a=/^https?:/.test(i.url||'')?`<a class="vl" href="${esc(i.url)}" target="_blank" rel="noopener" title="${esc(i.url)}">약속 출처</a>`:'';
    const b=/^https?:/.test(i.actual_url||'')&&i.actual_url!==i.url?`<a class="vl" href="${esc(i.actual_url)}" target="_blank" rel="noopener" title="${esc(i.actual_url)}">실적 출처</a>`:'';
    return `<details class="pm-it"><summary><span class="pm-m"><span class="res ${i.status_class}">${esc(i.status)}</span><i class="est ${sc}">${st}</i><time>${esc(i.date_label||i.date)}</time></span><span class="pm-p">${esc(i.promise)}</span></summary>
     <div class="pm-b">${i.actual?`<p class="pm-a"><b>실적</b>${esc(i.actual)}</p>`:'<p class="pm-a unv">실적 미확인</p>'}<div class="pm-l">${a}${b}<span>기준일 ${esc(i.as_of||'미확인')}</span></div></div></details>`;
  };
  const head=its.slice(0,3),rest=its.slice(3);
  return `<div class="pm"><h5>약속 대비 실적<em>${its.length}건</em></h5><div class="pm-bar">${bar}</div><div class="pm-n">${keys.map(k=>`${MSN[k]} ${cnt[k]}`).join(' · ')}</div>
   <div class="pm-ls">${head.map(item).join('')}</div>${rest.length?`<details class="pm-more"><summary>나머지 ${rest.length}건</summary><div class="pm-ls">${rest.map(item).join('')}</div></details>`:''}</div>`;
}
const link=(u,t)=>u?`<a class="lki" href="${esc(u)}" target="_blank" rel="noopener" title="${esc((t||'출처')+' · '+u)}">${LKI}</a>`:'';
function proofBlock(d){
  const f=finalScore(d),pr=proofScore(d);if(!f||!pr)return '';
  const lab={growth:'성장',fin:'재무·희석',val:'운영 검증'};
  const rows=Object.entries(lab).map(([k,n])=>{
    const a=pr.axes[k];
    if(!a)return `<div class="pr-row unv"><span class="nm">${esc(n)}</span><span class="ev unv">자료 없음</span><span class="why">아직 공시·수치 없음 → 평균에서 제외 (0점 페널티 아님)</span></div>`;
    const col=LT(a.v>=4?C('acc'):C('n3'),a.v>=7?K('#34D399'):a.v>=4?K('#FBBF24'):K('#FF5468'));
    const lab=a.v>=7?'강함':a.v>=4?'보통':'약함';
    return `<div class="pr-row" style="--c:${col}"><span class="nm">${esc(n)}</span><span class="ev" style="--c:${col}" title="0~10 · 높을수록 근거 강함">${lab} ${a.v}</span><span class="why">${esc(a.why)}</span></div>`;
  }).join('');
  const prTxt=f.proof==null?'자료 없음':Math.round(f.proof);
  const tech=pr.technologyProof,comm=pr.commercialProof;
  const split=(tech||comm)?`<div class="pr-list" style="margin-top:6px">
    ${tech?`<div class="pr-row"><span class="nm">기술 증명</span><span class="ev" title="0~10">${tech.v>=7?'강함':tech.v>=4?'보통':'약함'} ${tech.v}</span><span class="why">${esc(tech.why)}</span></div>`:'<div class="pr-row unv"><span class="nm">기술 증명</span><span class="ev unv">자료 없음</span><span class="why">기존 val 유지 · 별도 기술 근거 없음</span></div>'}
    ${comm?`<div class="pr-row"><span class="nm">상업 증명</span><span class="ev" title="0~10">${comm.v>=7?'강함':comm.v>=4?'보통':'약함'} ${comm.v}</span><span class="why">${esc(comm.why)}</span></div>`:'<div class="pr-row unv"><span class="nm">상업 증명</span><span class="ev unv">자료 없음</span><span class="why">기존 val 유지 · 별도 상업 근거 없음</span></div>'}
  </div>`:'';
  const net=netCoreScore(d);
  const div=net&&net.networkDiversity?` · 다양성 ${net.networkDiversity.nTypes}/${net.networkDiversity.maxTypes}`:'';
  const cent=net&&net.sosCentrality?` · centrality ${net.sosCentrality.unknown?'unknown':net.sosCentrality.v}`:'';
  const norm=f.normalized==null?'자료 없음':Math.round(f.normalized);
  return `<div class="ev-sum pr-sum"><h5>증명 단계 <em>성장 · 재무 · 운영검증 · 수집 ${pr.n}/3${pr.thin?' · 얇음':''}</em></h5>
   <div class="pr-head"><b>${Math.round(f.philosophy)}</b><span>철학 ${f.philosophy.toFixed(1)} · 순위 기준. 확신 ${f.v.toFixed(1)} = 철학 × 증명 단계(${f.gate?f.gate.lab+' ×'+f.gate.mult:'—'}) · 증명 ${prTxt}${pr.capped?' (증명 근거가 1칸뿐이라 상한 70)':''}${pr.badge?' · 증명 근거 얇음':''} · 접근권 ${f.access&&!f.access.outside?Math.round(f.access.n8):'—'}(다시 더하지 않음) · 리포트 원점수 ${Math.round(f.legacy)} · 연결 ${f.net!=null?Math.round(f.net):'—'}</span></div>
   <div class="pr-list">${rows}</div>${split}
   <p class="tl-note">증명은 출처가 있는 칸만 셉니다. 증명 근거가 1칸뿐이면 증명 점수는 최대 70이고 ‘증명 근거 얇음’으로 표시해요. 연결 점수(다양성·중심성${div}${cent})는 단계 판정에만 쓰고 총점에는 들어가지 않아요. 심각한 희석·계속기업 의문이 있으면 증명 점수를 35 이하로 낮추되, 순손실만으로 과하게 낮추지는 않아요.</p></div>`;
}
function evidenceBlock(d){
  const E=evOf(d);if(!E)return '';
  const cnt=evCount(d),sc=score8(d),ax=AX,e=evInfo(d),f=finalScore(d);
  const opp=false;
  const c=e.conf,base=LT(nodeColor(d),catColor(d.cat));
  const rdy=c>=6?'ok':opp?'bad':'';
  const sm=E.secret&&E.secret.meta;
  const secOut=sm&&(sm.screen==='out'||sm.screen==='hold');
  const trueUnk=cnt['미확인']-(secOut?1:0);
  const msg=c>=5?`확인된 근거 ${c}/9 · 남은 칸만 출처로 채우면 확신이 더 단단해집니다.`
    :`<b>${e.thin?'근거 부족 · 투자 확신은 보류':'근거 보강 필요'}</b> · 확인 ${c}/9 · 부분 ${cnt['부분확인']} · 미확인 ${cnt['미확인']}${secOut?(sm.screen==='hold'?'(숨은 가설 칸은 분석 보류 → 평균에서 제외)':'(숨은 가설 칸은 스크린 밖 → 평균에서 제외)'):''}. <b>불리는 철학 점수에 0점 · 미확인은 평균에서 제외</b>(숨은 가설 칸 보류·스크린 밖은 평균에서 제외)${trueUnk>0?' · 진짜 빈칸 '+trueUnk+'축은 출처를 더 모아야 해요':''}.`;
  const rows=ax.map((a,i)=>{const x=E[a.k];const col=STC[x.st];
    const secExtra=a.k==='secret'&&x.meta?` ${secretChip(x.meta)} <small style="color:var(--tx3)">기회 ${esc(x.meta.claim)} · 비판 ${esc(x.meta.critique)} · 스크린 ${esc(x.meta.screen)}</small>`:'';
    const govNote=a.k==='gov'?' <small style="color:var(--tx3)">(철학 가중 5 · 증명의 운영 검증 축과는 별개)</small>':'';
    return `<div class="ev-row" style="--c:${col}" title="${esc(a.q)}"><span class="no">${CIR[i]}</span><span class="nm">${esc(a.n)}</span><span class="ev ${x.st==='미확인'?'unv':''}" style="--c:${col}">${x.st}</span><span class="q">“${esc(a.q)}”</span><span class="why">${esc(x.why)}${secExtra}${govNote}${x.src?link(x.src,'출처'):''}</span></div>`}).join('');
  const secNote=sm?` · 숨은 후보 ${esc(sm.tag)}`:'';
  const c5=candidate5(d);
  return `<div class="ev-sum"><h5>투자 근거 <em>확인 ${e.conf} · 부분 ${cnt['부분확인']} · 미확인 ${cnt['미확인']} · 불리 ${cnt['불리']} · 철학 ${sc?sc.v.toFixed(0):'—'}${secNote}</em></h5>
   <div class="ev-top2">${axisBars(d)}<div class="rdw">${radarSVG(d,base)}</div></div>
   <div class="ev-leg2"><span style="--c:${STC['확인']}"><i></i>확인(=1)</span><span style="--c:${STC['부분확인']}"><i></i>부분(=0.5)</span><span style="--c:${STC['불리']}"><i></i>불리(=0)</span><span style="--c:${STC['미확인']}" class="u"><i></i>미확인(평균에서 제외)</span></div>
   ${sm?`<div class="ev-ready" style="margin-top:6px"><b>숨은 가설 vs 반론</b> · ${secretChip(sm)} 기회 ${esc(sm.claim)} · 비판 ${esc(sm.critique)} · 스크린 ${esc(sm.screen)}. 철학 점수에는 <b>기회</b>만 반영하고, 비판은 위험 표시일 뿐입니다. 스크린 밖·보류는 평균에서 뺍니다.</div>`:''}
   ${c5?`<div class="ev-ready" style="margin-top:6px"><b>다섯 조건</b> · ${candTag(c5)||(c5.n+'/5')} ${Object.values(c5.checks).map(x=>`<span class="tag" style="border-color:${x.ok?LT(C('acc')+'88',K('#34D399')+'66'):LT(C('n3')+'88',K('#8792A6')+'66')};color:${x.ok?LT(C('acc'),K('#34D399')):LT(C('n3'),K('#8792A6'))}">${esc(x.lab)}</span>`).join(' ')}</div>`:''}
   <div class="ev-ready ${rdy}">${msg}</div>
   <details class="vd ev-acc"><summary>축별 근거·출처 8건 펼치기</summary><div class="ev-list">${rows}</div></details>
   <p class="tl-note" style="margin-top:8px">틸 철학 ${sc?sc.v.toFixed(0):'—'}/100 · 확신 ${f?f.v.toFixed(1):'—'} = 철학 × 증명 배수 (네트워크 접근권은 더하지 않음) · 범위 ${esc(rangeTxt(d))} · 확인 ${c}/9${e.thin?' 미만이면 ‘근거 부족’':''}. ※숨은 가설 칸 보류·스크린 밖은 평균에서 제외. 정부·산업 검증 칸은 가중 5로 평균에 포함.</p></div>`+proofBlock(d)+portBlock(d);
}
function portBlock(d){
  const t=portTier(d);if(!t)return '';
  const sm=secretMeta(d.id);
  const list=t.all&&t.all.length?t.all:[t.id!=='none'?t:null].filter(Boolean);
  const heads=list.length?list.map(x=>`<b style="color:${x.color};margin-right:8px">${esc(x.lab)}</b>`).join(''):`<b style="color:${t.color}">${esc(t.lab)}</b>`;
  const hits=list.length?list.flatMap(x=>(x.hits||[]).map(h=>`<span class="tag" style="border-color:${x.color}66;color:${x.color}">${esc(h)}</span>`)):['<span class="tag unv">해당 축 없음</span>'];
  const whys=list.map(x=>esc(x.why)).join(' · ')||esc(t.why);
  return `<div class="ev-sum port-sum"><h5>운용사 시각 <em>핵심 기반 · 성장 중 · 숨은 후보</em></h5>
   <div class="pr-head">${heads}<span>${list.map(x=>esc(x.hint)).join(' · ')||esc(t.hint)}</span></div>
   <p class="tl-note" style="margin:6px 0 4px">${whys}</p>
   <div class="port-hits">${hits.join('')} ${secretChip(sm)}</div>
   <p class="tl-note">한 기업이 여러 유형에 걸칠 수 있어요. 핵심 기반은 이미 자리 잡은 기업, 성장 중은 새 판을 짜는 기업, 숨은 후보는 시장이 아직 모르는 가설이에요.</p></div>`;
}
function orderSection(d){
  const P=peopleOf(d),R=REPORT[d.id]||{},col=o=>catColor(o);
  const chips=P.direct.map(o=>`<span class="ochip" style="--c:${col(o)}"><i></i>${ORDN[o]} 직접</span>`).join('')+P.indirect.map(o=>`<span class="ochip ind" style="--c:${col(o)}"><i></i>${ORDN[o]} 간접 연결</span>`).join('');
  const pr=primaryOrd(d);
  return `<div class="d-sec"><h5>${CIR[1]} 어떤 질서에 속하나</h5><div class="ochips">${chips||'<span class="tag unv">연결된 질서 미확인</span>'}</div>
   <div class="kv" style="margin-top:8px"><b>주된 질서</b><span>${pr?ORDN[pr]+' 질서':'미확인'}</span><b>레이어</b><span>${esc(layerOf(d)==='_lead'?'—':layerOf(d))}${d.pl?' <small style="color:var(--tx3)">(Palantir 연결 유형)</small>':d.sat?' <small style="color:var(--tx3)">(연결 조사 유형)</small>':R.layer&&R.layer!=='미분류'?' <small style="color:var(--tx3)">(대시보드 분류 · 리포트 근거 한 줄 기준)</small>':''}</span>${R.why?`<b>근거</b><span>${esc(R.why)}</span>`:''}</div></div>`;
}
function thielSection(d){
  const E=evOf(d),t3=TOP3BY[d.id],sm=E.secret&&E.secret.meta;
  const one=(k,extra)=>{const e=E[k],a=AX.find(x=>x.k===k);return `<div class="kv"><b>${a.s}</b><span><span class="ev ${e.st==='미확인'?'unv':''}" style="--c:${STC[e.st]}">${e.st}</span> ${esc(e.why)}${extra||''}</span></div>`};
  const Pa=PARA[d.id]||{};
  const secExtra=sm?` ${secretChip(sm)} <small style="color:var(--tx3)">기회 ${esc(sm.claim)} · 비판 ${esc(sm.critique)} · 스크린 ${esc(sm.screen)}</small>`:'';
  return `<div class="d-sec"><h5>틸 관점 (독점·비밀) <em>${d.sos?esc(String(d.sos).slice(0,24)):''}</em></h5>
   <div class="verdict"><small>시스템 핵심도 / 판정</small>${esc(d.sos)}${t3?`<br><span style="color:var(--tx2)">${esc(t3.why)}</span>`:''}</div>
   <div style="display:grid;gap:6px;margin-top:8px">${one('mono')}${one('secret',secExtra)}${one('para',E.para.late?' <em style="color:var(--amber);font-style:normal">· 이미 가격에 반영됐을 수 있음</em>':'')}</div>
   ${t3?`<p style="margin-top:6px"><b style="color:var(--tx)">반증 조건 · </b>${esc(t3.ref)}</p>`:''}</div>`;
}
function sosSection(d){
  const r=sosRole(d),sv=d.c&&d.c.s!=null?d.c.s:null;
  return `<div class="d-sec"><h5>${CIR[2]} 시스템 핵심도 <em>${sv!=null?'점수 '+sv+'/5':'점수 미확인'}</em></h5><div class="kv"><b>역할</b><span><span class="ochip" style="--c:${SOSC[r]}"><i></i>${SOSN[r]}</span></span><b>리포트 판정</b><span>${esc(d.sos)}</span><b>연결 수</b><span>${d.deg}곳 (그래프 기준)</span></div></div>`;
}


/* ---------- 사람·영향·네트워크 (v4) ---------- */
const PERSONS=['thiel','musk','huang','karp','vance','sacks','kratsios','dudum','marc','horowitz','krishnan','trump','hegseth','lonsdale','luckey'];
const FUND_OWNER={ff:'thiel',thielmacro:'thiel',atomic:'thiel',a16z:['marc','horowitz'],a16zad:['marc','horowitz']};
const ownersOf=id=>[].concat(FUND_OWNER[id]||[]);
const ORG_OF={nvidia:'huang',palantir:'karp',spacex:'musk',tesla:'musk'};
const RELC=themed(()=>({'간접 연결':LT(C('n3'),K('#8792A6')),'창업·경영':LT(C('n1'),K('#F5C542')),'투자·후원':LT(C('n2'),K('#34D399')),'제휴·거래':LT(C('n2'),K('#60A5FA')),'대립·경쟁':LT(C('bad'),K('#FF5468')),'미확인':LT(C('n3'),K('#FBBF24')),'연결':LT(C('n3'),K('#8792A6'))}));
function relType(l,t){ if(t==='c')return '대립·경쟁'; if(t==='u')return '미확인'; l=l||''; if(/창업|CEO|경영|이사회/.test(l))return '창업·경영'; if(/투자|지분|시리즈|리드|인큐베이팅|13F|13G|약정|후원/.test(l))return '투자·후원'; if(/제휴|파트너|컨소시엄|MOU|JV|공급|임차|위탁|계약|통합|고객|플랫폼|공동개발|참여/.test(l))return '제휴·거래'; return '연결'; }
function iniOf(nm){ nm=String(nm).replace(/\(.*?\)/g,'').trim(); if(/[가-힣]/.test(nm))return nm.replace(/\s/g,'').slice(0,2); const w=nm.split(/[\s·]+/).filter(Boolean); return (w.length>1?w[0][0]+w[w.length-1][0]:nm.slice(0,2)).toUpperCase(); }
const PFLIST=Object.values(PFACES);
function faceOf(name,hub){ if(hub&&FACES[hub])return FACES[hub]; const n=String(name||''); if(/[·&]/.test(n)&&!/\(/.test(n))return null; return PFLIST.find(p=>p.alias.some(a=>n.includes(a)))||null; }
function avHTML(name,hub,c,sz){ const f=faceOf(name,hub); sz=sz||34;
  return f?`<img class="pn-av" style="--c:${c};width:${sz}px;height:${sz}px" src="assets/faces/${f.f}" alt="${esc(name)}" title="사진: Wikimedia Commons · ${esc(f.lic)} · ${esc(f.by)}">`:`<span class="pn-av ini" style="--c:${c};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.34)}px">${esc(iniOf(name))}</span>`; }
const srcA=(u,t)=>u?`<a class="pn-src" href="${esc(u)}" target="_blank" rel="noopener" title="${esc((t||'출처 열기')+' · '+u)}">${LKI}</a>`:'';
function influencersOf(d){
  const by={};
  const add=(pid,rel,ind)=>{const e=by[pid]=by[pid]||{id:pid,rels:[],ind:true};if(!ind)e.ind=false;
    const dup=e.rels.find(r=>r.type===rel.type&&(r.viaId||'')===(rel.viaId||''));
    if(dup){if(rel.url&&!dup.url)dup.url=rel.url;if(rel.text&&dup.text&&!dup.text.includes(rel.text.slice(0,12)))dup.text2=rel.text;return}
    e.rels.push(rel)};
  const TY={'투자':'투자·후원','이사회':'창업·경영'};
  d.adj.forEach(a=>{const o=a.o,l=a.l;
    if(PERSONS.includes(o.id)){add(o.id,{type:relType(l.label,l.type),text:l.label||'',viaId:null,src:'리포트·data.js'})}
    else if(FUND_OWNER[o.id]){if(l.type==='u')return;
      ownersOf(o.id).forEach(own=>add(own,{type:l.type==='c'?'대립·경쟁':'투자·후원',text:(o.id==='atomic'?'Atomic 경유 · 틸은 Atomic 초기 투자자(TechCrunch); '+(l.label||''):(l.label||'')),via:o.name.replace(/ \(.*\)/,''),viaId:o.id,src:'리포트·data.js'}))}
    else if(ORG_OF[o.id]&&!o.isHub&&o.id!==d.id){const pid=ORG_OF[o.id];
      add(pid,{type:l.type==='c'?'대립·경쟁':l.type==='u'?'미확인':(t=>t==='투자·후원'?t:'제휴·거래')(relType(l.label,l.type)),text:l.label||'',via:o.name.replace(/ \(.*\)/,''),viaId:o.id,src:'리포트·data.js'})}
  });
  (INFL_EX[d.id]||[]).forEach(([pid,type,text,url])=>{const ow=ownersOf(pid);(ow.length?ow:[pid]).forEach(own=>add(own,{type:TY[type]||type,text,via:ow.length?nid[pid].name:null,viaId:ow.length?pid:null,url,src:'공개 출처'}))});
  if(d.pl){add('karp',{type:d.opp?'대립·경쟁':'제휴·거래',text:(d.relLabel||'Palantir 연결')+(d.conf?' ('+d.conf+')':''),via:'Palantir',viaId:'palantir',src:'palantir_links.json',url:d.evidence})}
  const P=peopleOf(d);
  P.direct.forEach(o=>{if(!by[o])add(o,{type:'연결',text:'리포트 연결 표기 (관계 유형 미확인)',src:'리포트'})});
  P.indirect.forEach(o=>{if(!by[o])add(o,{type:'연결',text:'간접 연결 · 리포트 표기(직접 관계 아님)',src:'리포트'},true)});
  return Object.values(by).sort((a,b)=>(a.ind-b.ind)||(PERSONS.indexOf(a.id)-PERSONS.indexOf(b.id)));
}
function leadersOf(d){ return (LEADERS[d.id]||[]).map(([name,role,hub,url])=>({name,role,hub,url})); }
function netTagsOf(d){
  const t=[],has=id=>d.adj.some(a=>a.o.id===id),lk=id=>d.adj.find(a=>a.o.id===id);
  const P=peopleOf(d);
  if(d.id==='paypal'||has('paypalmafia'))t.push({n:'PayPal Mafia',go:'paypalmafia',why:'2000년 X.com(머스크)·Confinity(틸) 합병 공동창업 · 리포트가 확인한 범위'});
  const ff=lk('ff');if(ff&&ff.l.type!=='u')t.push({n:'Founders Fund 포트폴리오',go:'ff',why:'FF 관계: '+(ff.l.label||'투자')});else if(ff)t.push({n:'Founders Fund (부분확인)',go:'ff',why:'FF 관계: '+(ff.l.label||'')+' · 2차 출처만 확인',u:1});
  if(['palantir','anduril'].includes(d.id))t.push({n:'Palantir–Anduril 컨소시엄',go:d.id==='palantir'?'anduril':'palantir',why:'Lattice+AIP/Maven 컨소시엄 결성, Golden Dome 소프트웨어 공동 개발(리포트 §1, 보도)'});
  if(['scale','saronic'].includes(d.id))t.push({n:'Palantir–Anduril 컨소시엄 (논의)',go:'anduril',why:'합류 논의 · FT 보도를 리포트가 인용. 확정 아님',u:1});
  if(P.direct.includes('musk')||has('musk')||has('spacex'))t.push({n:'Musk 생태계',go:'musk',why:'Musk 직접 연결 또는 SpaceX(xAI·X) 경유'});
  if(d.id==='nvidia'||has('nvidia'))t.push({n:'NVIDIA 생태계',go:'nvidia',why:d.id==='nvidia'?'플랫폼 중심(GPU·NVLink·CUDA-X)':'NVIDIA 관계: '+(lk('nvidia').l.label||'')});
  if(d.pl||d.id==='palantir'||(has('palantir')&&lk('palantir').l.type!=='c'))t.push({n:'Palantir 파트너망',go:'palantir',why:d.pl?'palantir_links.json: '+(d.relLabel||''):'Palantir 관계: '+(d.id==='palantir'?'온톨로지 중심':(lk('palantir').l.label||''))});
  if(has('palantir')&&lk('palantir').l.type==='c')t.push({n:'Palantir 경쟁·대립',go:'palantir',why:lk('palantir').l.label||'',bad:1});
  if(['hims','atomic'].includes(d.id)||has('atomic'))t.push({n:'Atomic 스튜디오',go:'atomic',why:'Atomic이 인큐베이팅·공동창업 (Hims 보도자료·Atomic 블로그)'});
  if(d.id==='naut'||d.id==='coinbase'||has('a16z')||has('a16zad')||d.id==='a16z'||d.id==='a16zad'){const l=lk('a16z')||lk('a16zad');t.push({n:'a16z 네트워크',go:d.id==='a16z'?'marc':'a16z',why:d.cat==='a16z'&&!l?'a16z 허브':'a16z 관계: '+(l?l.l.label:''),a16:1,part:l&&l.l.type==='p'})}
  if(d.cat==='bio'||['hims','naut','rxrx','tem','ibrx','abcl','inkt','bfly'].includes(d.id))t.push({n:'바이오 후보(붐 가설)',go:d.id==='rxrx'?'tem':'rxrx',why:'선점 탭 · 폭발 직전·생태계 선구축 관찰 묶음. 점수 미산정 · 매수 권유 아님'});
  if(d.id==='rxrx'||has('rxrx')){const l=lk('nvidia');if(l)t.push({n:'NVIDIA BioNeMo·BioHive',go:'nvidia',why:l.l.label||'NVIDIA 제휴'})}
  if(d.id==='tem'||d.id==='rxrx'){const l=lk(d.id==='tem'?'rxrx':'tem');if(l)t.push({n:'Recursion ↔ Tempus',go:d.id==='tem'?'rxrx':'tem',why:l.l.label||'데이터·RNA 모델'})}
  if(has('marc')||has('horowitz')||has('pcast')||has('krishnan')){const o=lk('marc')||lk('horowitz')||lk('pcast')||lk('krishnan');if(!(d.id==='a16z'))t.push({n:o.o.id==='pcast'?'PCAST (2026-03)':o.o.id==='krishnan'?'전 a16z GP':'a16z 인맥',go:o.o.id,why:o.l.label||'',a16:1})}
  if(has('thielmacro'))t.push({n:'Thiel Macro 13F 보유',go:'thielmacro',why:lk('thielmacro').l.label||''});
  if(has('vance')||has('politics'))t.push({n:'정치 브랜치',go:'politics',why:'리포트 §4: 정권과 가까운 투자자 · '+(lk('vance')?lk('vance').l.label:'')});
  return t;
}
function peopleBlock(d){
  const c=LT(nodeColor(d),catColor(d.cat)),L=leadersOf(d),I=influencersOf(d),T=netTagsOf(d);
  const lead=L.length?L.map(x=>{const inner=`${avHTML(x.name,x.hub,c,36)}<span class="pn-t"><b title="${esc(x.name)}">${esc(x.name)}</b><small>${esc(x.role)}</small></span>`;
    return `<div class="pn-row">${x.hub?`<button class="pn-who" data-id="${x.hub}" title="${esc(x.name)} · 노드로 이동">${inner}</button>`:`<div class="pn-who">${inner}</div>`}${srcA(x.url)}</div>`}).join(''):`<div class="pn-unv">미확인 · 이끄는 사람을 이번 조사에서 확인하지 못했어요${d.pl?' (Palantir 연결 조사는 관계 검증까지만 수행)':''}</div>`;
  const infl=I.length?I.map(x=>{const pn=nid[x.id];const rel=x.rels.slice(0,3).map(r=>`<span class="pn-rel"><em class="pn-ty" style="--c:${RELC[r.type]}">${r.type}</em> <span class="pn-tx">${esc(r.text||'')}${r.text2?' · '+esc(r.text2):''}${r.via&&!/경유/.test(r.text||'')?` <small>· ${esc(r.via)} 경유</small>`:''}</span>${r.url?srcA(r.url):`<small class="pn-so">${esc(r.src)}</small>`}</span>`).join('');
    return `<button class="pn-row pn-inf${x.ind?' ind':''}" data-id="${x.id}" title="${esc(pn.name)} · 노드로 이동">${avHTML(pn.name,x.id,LT(nodeColor(pn),catColor(pn.cat)),34)}<span class="pn-t"><b title="${esc(pn.name)}">${esc(pn.name)}${x.ind?' <small>간접 연결</small>':''}</b>${rel}</span></button>`}).join(''):`<div class="pn-unv">미확인 · 허브 인물(Thiel·Musk·Huang·Karp·Vance·Sacks)과의 관계 근거 없음</div>`;
  const oc=[...peopleOf(d).direct.map(o=>[o,0]),...peopleOf(d).indirect.map(o=>[o,1])];
  const ord=oc.map(([o,i])=>`<button class="nchip${i?' ind':''}" data-id="${o}" style="--c:${catColor(o)}" title="${ORDN[o]} 질서 ${i?'(간접 연결)':'(직접)'} · 인물 노드로 이동"><i></i>${ORDN[o]} 질서${i?' 간접 연결':''}</button>`).join('');
  const tags=T.map(x=>`<button class="nchip nm${x.bad?' bad':''}${x.u?' unv':''}" data-id="${x.go}" style="--c:${LT(x.bad?C('bad'):x.u?C('n3'):C('n2'),x.bad?K('#FF5468'):x.u?K('#FBBF24'):x.a16?K('#A3E635'):K('#9FB3CF'))}" title="${esc(x.why)}"><i></i>${esc(x.n)}${x.part?' (부분확인)':''}</button>`).join('');
  const cos=d.adj.filter(a=>!a.o.isHub).sort((a,b)=>scNum(b.o)-scNum(a.o)),cap=chipCap(90,2,12),show=cos.slice(0,cap);
  const cc=show.map(a=>`<button class="nchip co" data-id="${a.o.id}" style="--c:${LT(nodeColor(a.o),catColor(a.o.cat))}" title="${esc(a.o.name+' · '+(a.l.label||''))}"><i></i>${esc(a.o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,''))}</button>`).join('')+(cos.length>cap?`<span class="nchip more" title="아래 ‘연결된 항목’에서 전체 ${cos.length}곳 확인">+${cos.length-cap}</span>`:'');
  return `<div class="pn-blk"><h5>사람·영향·네트워크 <em title="출처: 리포트·data.js·palantir_links.json·공개 출처(링크). 근거 없으면 미확인">출처 있는 것만 · 없으면 미확인</em></h5>
   <div class="pn-h">① 이끄는 사람</div>${lead}
   <div class="pn-h">② 영향을 주는 사람 <small>투자자·후원자·제휴 허브</small></div>${infl}
   <div class="pn-h">③ 속한 네트워크</div><div class="nchips">${ord}${tags}${!ord&&!tags?'<span class="pn-unv">미확인</span>':''}</div>
   ${cc?`<div class="pn-h sub">연결 기업 (점수순)</div><div class="nchips">${cc}</div>`:''}</div>`;
}
function hubPeopleBlock(d){
  if(d.kind==='person'){
    const leads=[],infl={};
    Object.entries(LEADERS).forEach(([cid,arr])=>{const it=arr.find(x=>x[2]===d.id);if(it&&nid[cid])leads.push({o:nid[cid],role:it[1],url:it[3]})});
    nodes.filter(o=>!o.isHub&&!o.pl).forEach(o=>{const I=influencersOf(o);const x=I.find(y=>y.id===d.id);if(x&&!leads.some(l=>l.o===o))(infl[x.ind?'간접 연결':x.rels[0].type]=infl[x.ind?'간접 연결':x.rels[0].type]||[]).push({o,x})});
    const grp=['투자·후원','제휴·거래','창업·경영','대립·경쟁','미확인','연결','간접 연결'].filter(k=>infl[k]);
    const cchip=(o,t,c,ttl)=>`<button class="nchip co" data-id="${o.id}" style="--c:${c||LT(nodeColor(o),catColor(o.cat))}" title="${esc(ttl||o.name)}"><i></i>${esc(o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,''))}</button>`;
    const net=(PEOPLE_NET[d.id]||[]).map(([pid,txt,url])=>{const pn=nid[pid];return `<div class="pn-row"><button class="pn-who" data-id="${pid}" title="${esc(pn.name)} · 노드로 이동">${avHTML(pn.name,pid,LT(nodeColor(pn),catColor(pn.cat)),32)}<span class="pn-t"><b title="${esc(pn.name)}">${esc(pn.name)}</b><small>${esc(txt)}</small></span></button>${srcA(url)}</div>`}).join('');
    const pf=PROFILE[d.id];
    return `<div class="pn-blk"><h5>회사·영향·인맥 <em title="출처: 리포트·data.js·공개 출처(링크)">리포트·공개 출처</em></h5>
     ${pf?`<p class="pn-p">${esc(pf.role)} ${pf.src.map(u=>srcA(u)).join(' ')}</p>`:''}
     <div class="pn-h">이끄는·창업한 곳</div><div class="pn-list">${leads.length?leads.map(l=>`<div class="pn-row"><button class="pn-who" data-id="${l.o.id}" title="${esc(l.o.name)}"><span class="pn-dot" style="--c:${LT(nodeColor(l.o),catColor(l.o.cat))}"></span><span class="pn-t"><b title="${esc(l.o.name)}">${esc(l.o.name.replace(/ \(.*\)/,''))}</b><small>${esc(l.role)}</small></span></button>${srcA(l.url)}</div>`).join(''):'<div class="pn-unv">미확인 · 이끄는 회사 근거 없음</div>'}</div>
     <div class="pn-h">영향을 주는 곳 <small>투자·후원·제휴</small></div>${grp.length?grp.map(k=>`<div class="pn-g"><em class="pn-ty" style="--c:${RELC[k]}">${k} ${infl[k].length}</em><div class="nchips">${infl[k].sort((a,b)=>scNum(b.o)-scNum(a.o)).map(({o,x})=>cchip(o,k,null,o.name+' · '+x.rels[0].text+(x.rels[0].via?' · '+x.rels[0].via+' 경유':''))).join('')}</div></div>`).join(''):'<div class="pn-unv">미확인 · 이 인물이 영향을 주는 회사의 근거가 리포트·data.js에 없음</div>'}
     ${d.id==='karp'?`<p class="pn-p" style="margin-top:6px">Palantir 파트너 ${plNodes.length}곳은 인물 관점 Karp 영역과 <button class="nchip" data-id="plhub" style="--c:${LT(C('company'),K('#F472B6'))}"><i></i>파트너</button> 위성에서 펼칩니다.</p>`:''}
     ${net?`<div class="pn-h">관련 인물</div>${net}`:''}</div>`;
  }
  const L=leadersOf(d);
  if(!L.length)return '';
  return `<div class="pn-blk"><h5>사람 <em title="출처: 공개 출처(링크). 없으면 미확인">공개 출처</em></h5>${L.map(x=>`<div class="pn-row">${x.hub?`<button class="pn-who" data-id="${x.hub}">`:'<div class="pn-who">'}${avHTML(x.name,x.hub,LT(nodeColor(d),catColor(d.cat)),34)}<span class="pn-t"><b title="${esc(x.name)}">${esc(x.name)}</b><small>${esc(x.role)}</small></span>${x.hub?'</button>':'</div>'}${srcA(x.url)}</div>`).join('')}</div>`;
}
/* 선택한 기업의 리더를 그래프에 작은 위성(얼굴/이니셜)으로 붙임 */
function satLeaders(d){ return d&&!d.isHub?leadersOf(d).slice(0,2):[]; }
function drawSats(){
  d3.selectAll('g.sat').remove();
  const d=state.sel;if(!d||!visibleNode(d))return;
  const L=satLeaders(d);if(!L.length)return;
  nodeSel.filter(x=>x===d).each(function(){
    const g=d3.select(this),R=(d.cap?d.hw:d.r),c=LT(nodeColor(d),catColor(d.cat)),rs=12;
    L.forEach((x,i)=>{
      const a=(i===0?200:160)*Math.PI/180,dist=R+rs+5;
      const px=Math.cos(a)*dist,py=Math.sin(a)*dist*(d.cap?.9:1)+(d.cap?(i===0?-8:8):0);
      const s=g.append('g').attr('class','sat').attr('transform',`translate(${px},${py})`);
      s.insert('line',':first-child').attr('class','satl').attr('stroke',c).attr('x1',-px).attr('y1',-py).attr('x2',0).attr('y2',0);
      s.append('circle').attr('r',rs).attr('class','satbg').attr('fill',KB('#0b0e14')).attr('stroke',c);
      const fc_=faceOf(x.name,x.hub);
      if(fc_){const cid='sat-'+d.id+i;s.append('clipPath').attr('id',cid).append('circle').attr('r',rs-1.6);s.append('image').attr('href','assets/faces/'+fc_.f).attr('x',-rs).attr('y',-rs).attr('width',2*rs).attr('height',2*rs).attr('preserveAspectRatio','xMidYMid slice').attr('clip-path',`url(#${cid})`)}
      else s.append('text').attr('class','satt').attr('dy','.35em').text(iniOf(x.name));
      s.append('title').text(x.name+' · '+x.role+(x.hub?' · 클릭하면 노드로 이동':''));
      s.on('click',e=>{e.stopPropagation();if(x.hub&&nid[x.hub])selectNode(x.hub,{pan:true,fromClick:true})}).on('mouseenter',e=>{e.stopPropagation();hideTip()}).on('mousemove',e=>e.stopPropagation());
    });
  });
}


/* ---------- v6 드로어 시각 컴포넌트 ---------- */
const LKI='<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.3-2.3a3 3 0 0 0-4.2-4.2L7.6 4.2"/><path d="M9.5 6.5a3 3 0 0 0-4.2 0L3 8.8A3 3 0 0 0 7.2 13l1.2-1.2"/></svg>';
let dmk=0;
function logoOf(o){
  if(!o)return null;
  if(o.logo)return o.logo;
  if(typeof LOGOS==='undefined')return null;
  return LOGOS[o.id]||(o.logoKey&&LOGOS[o.logoKey])||null;
}
/* 로고가 없는 기업의 대체 배지: 한글 4자 이내. 영어 머리글자는 쓰지 않는다(새 기업은 여기에 한 줄 추가, 없으면 업종 이름) */
const KOBADGE={asml:'에이에스',lrcx:'램리서치',wdc:'웨스턴',nominal:'노미널',method:'메소드',veri:'베리톤',joby:'조비',armada:'아르마다',cohr:'코히런트',naut:'노틸러스',erebor:'에레보',hims:'힘스',rxrx:'리커전',united:'UA항공',satl:'새틀로',ibrx:'이뮤니',inkt:'밍크',net:'플레어',abcl:'앱셀라',bfly:'버터플',genb:'제너레',
  /* 로고가 있어도 파일이 빠질 때를 위한 대체 배지(#26에서 늘어난 회사) */
  coreweave:'코어위브',samsung:'삼성',naver:'네이버',figure:'피규어',paypal:'페이팔',boring:'보링',tempus:'템퍼스',tem:'템퍼스',rklb:'로켓랩',nebius:'네비우스',intel:'인텔',nokia:'노키아',bbai:'빅베어',asts:'AST',apld:'어플라이드',amazon:'아마존',coinbase:'코인베이스',rxt:'랙스페이스',micron:'마이크론',foxconn:'폰하이',tmobile:'티모바일',snps:'시놉시스',lite:'루멘텀',twg:'TWG',leu:'센트러스',hii:'HII',voyager:'보이저',rcat:'레드캣',pdyn:'팰러딘',ondas:'온다스',xe:'엑스에너지',polymarket:'폴리마켓',archer:'아처',generalmatter:'제너럴',
  /* 선점 탭 관찰 카드에만 나오는 네트워크 밖 회사 */
  ipx:'이페리온',fly:'파이어플',krmn:'카르만',gsit:'지에스',ampx:'앰프리',
  caris:'카리스',unity:'유니티',ambiq:'앰비큐',hawkeye360:'호크아',heartflow:'하트플',alamar:'알라마'};
function koBadge(o){
  if(KOBADGE[o.id])return KOBADGE[o.id];
  const nm=String(o.name||'').replace(/\s*[(/].*$/,'').trim();
  if(/[가-힣]/.test(nm))return nm.replace(/\s/g,'').slice(0,4);
  const h=String((SHORT&&SHORT[o.cat])||'').match(/[가-힣]+/);
  return h?h[0].slice(0,4):'기업';
}
function markSVG(o,cx,cy,r,ring){
  const id='dm'+(dmk++),c=ring||LT(nodeColor(o),catColor(o.cat));let s='';
  const fc=faceOf(o.name,o.isHub?o.id:null);
  const lg=logoOf(o);
  s+=`<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r-1.6}"/></clipPath>`;
  if(fc&&(o.isHub||o.lead)){s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${KB('#0b0e14')}" stroke="${c}" stroke-width="2.4"/><image href="assets/faces/${fc.f}" x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`}
  else if(lg){const a=lg.a||1,iw=a>1.35?r*1.7:r*1.4,ih=a>1.35?iw/a:r*1.4;s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${KB('#F4F6FA')}" stroke="${c}" stroke-width="2.4"/><image href="assets/logos/${lg.f}" x="${cx-iw/2}" y="${cy-ih/2}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid meet" clip-path="url(#${id})"/>`}
  else if(o.isHub){s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${d3.color(c).darker(1.6)}" stroke="${c}" stroke-width="2.4"/><text x="${cx}" y="${cy}" dy=".36em" class="rdt" style="font-size:${fitFs(hubTxt(o),r,12).toFixed(1)}px">${esc(hubTxt(o))}</text>`}
  else{const tx=o.isHub?(o.tkShort||initials(o)):koBadge(o);s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${d3.color(c).darker(1.7)}" stroke="${c}" stroke-width="2.4"/><text x="${cx}" y="${cy}" dy=".36em" class="rdt" style="font-size:${fitFs(tx,r,12).toFixed(1)}px">${esc(tx)}</text>`}
  return s;
}
function markHTML(o,sz){return `<svg class="dmk" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}">${markSVG(o,sz/2,sz/2,sz/2-2)}</svg>`}
function gauge8(d,sz){
  const E=evOf(d),R=sz/2-2,r0=R-5,cnt=evCount(d),ei=evInfo(d),AXW=AX.filter(a=>WT[a.k]),NA=AXW.length;let s='';
  AXW.forEach((a,i)=>{const st=E[a.k].st,a0=i*2*Math.PI/NA+.07,a1=(i+1)*2*Math.PI/NA-.07;
    const p=d3.arc().innerRadius(r0).outerRadius(R).startAngle(a0).endAngle(a1)();
    s+=st==='미확인'?`<path d="${p}" fill="none" stroke="${G('#5b6678')}" stroke-width=".9" stroke-dasharray="2 1.6" transform="translate(${sz/2},${sz/2})"><title>${esc(a.n)} · 미확인</title></path>`:`<path d="${p}" fill="${STC[st]}" transform="translate(${sz/2},${sz/2})"><title>${esc(a.n)} · ${st}</title></path>`});
  return `<svg class="g8" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}">${s}<text x="${sz/2}" y="${sz/2-1}" class="g8n" text-anchor="middle" dy=".35em">${ei?ei.conf:cnt['확인']}</text><text x="${sz/2}" y="${sz/2+11}" class="g8s" text-anchor="middle">/${NA}</text></svg>`;
}
function dHead(d){
  const c=LT(nodeColor(d),catColor(d.cat)),close=`<button class="d-x" id="dx" title="선택 해제 (Esc)">✕</button>`;
  const po=d.isHub?null:primaryOrd(d);
  const chips=`<span class="d-cat" style="--c:${c}"><i></i>${SHORT[d.cat]||d.cat}${d.isHub?' · '+(d.kind==='person'?'인물':'펀드·조직'):''}</span>${po?`<span class="d-cat ord" style="--c:${catColor(po)}"><i></i>${ORDN[po]} 질서</span>`:''}${d.isHub&&CORE_GRADE[d.id]?gradeTag(d.id):''}`;
  if(d.isHub){
    const cos=d.adj.filter(a=>!a.o.isHub).length;
    return `<div class="d-sticky"><div class="dsk-l">${markHTML(d,46)}<div class="dsk-t"><h3 title="${esc(d.name)}">${esc(d.name.replace(/ \(.*\)$/,''))}</h3><div class="dsk-c">${chips}</div></div></div><div class="dsk-r"><div class="dsk-n">${cos}</div><div class="dsk-l2">연결 기업</div></div>${close}</div>`;
  }
  const e=evInfo(d),f=finalScore(d),tk=String(d.tk||'').replace(/ ·.*/,'');
  const A=netAccessOf(d);
  const fin=f?Math.round(f.v):'—',phil=f?Math.round(f.phil):'—',pr=f&&f.proof!=null?Math.round(f.proof):'—',nt=A&&!A.outside?Math.round(A.n8):'—';
  const disc=discoveryTier(d),lane=scoreLane(d),dscore=discoveryScore(d);
  const cov=e&&e.philosophyCoverage!=null?Math.round(e.philosophyCoverage*100)+'%':'—';
  const pCov=f&&f.proofCoverage!=null?Math.round(f.proofCoverage*100)+'%':(f&&f.proof==null?'미수집':'—');
  const norm=f&&f.normalized!=null?Math.round(f.normalized):'미수집';
  const thinP=proofScore(d)&&proofScore(d).badge;
  const statusTip=`레인 ${lane?lane.lab:'—'} · 발굴 ${dscore?discKo(dscore.band):'—'}`;
  return `<div class="d-sticky"><div class="dsk-l">${markHTML(d,46)}<div class="dsk-t"><h3 title="${esc(d.figure||d.name)}">${esc((d.figure||d.name).replace(/ \(.*\)$/,''))}</h3><div class="dsk-tk">${esc(tk)}</div><div class="dsk-c">${chips}${discTag(disc)}${e.thin?'<span class="d-cat thin"><i></i>근거 부족</span>':''}</div></div></div>
   <div class="dsk-r" title="확신 = 철학 × 증명 단계 · 접근권은 총점에 더하지 않음 · 레거시 ${norm} · ${esc(statusTip)}">${gauge8(d,54)}<div class="dsk-sc"><b>${fin}</b><small>확신</small><em>철학 ${phil} · 증명 ${pr} · 접근권 ${nt}</em><em>확인 ${e?e.conf:0}/9 · 범위 ${esc(rangeTxt(d))}${thinP?' · 증명 얇음':''}</em></div></div>${close}</div>`;
}
function relShort(name){
  const n=String(name).replace(/ \(.*\)/,'').trim();
  const last=n.split(/\s+/).filter(Boolean).pop()||n;
  return last.length>12?last.slice(0,11)+'…':last;
}
function relDiagram(d){
  const L=leadersOf(d).slice(0,3),lh=new Set(L.map(x=>x.hub).filter(Boolean));
  const I=influencersOf(d).filter(x=>nid[x.id]&&!lh.has(x.id)).slice(0,5);
  const items=[
    ...L.map(x=>({id:x.hub||'',name:x.name,role:'이끄는 사람',title:x.name+' · '+x.role,col:RELC['창업·경영'],who:{name:x.name,lead:true}})),
    ...I.map(x=>{const ty=x.ind?'간접 연결':(x.rels[0].type||'연결');const pn=nid[x.id];return {id:x.id,name:pn.name,role:ty,title:pn.name+' · '+x.rels.map(r=>r.type).join(', '),col:RELC[ty]||K('#8792A6'),dash:ty==='미확인'||x.ind,who:pn}}),
  ];
  const W=440,H=300,cx=220,cy=146,R=90,LR=116;
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,.1)"/>`;
  if(!items.length){
    s+=markSVG(d,cx,cy,30,LT(nodeColor(d),catColor(d.cat)));
    s+=`<text x="${cx}" y="${cy+58}" class="rdn" text-anchor="middle">이끄는 사람 · 영향 미확인</text>`;
    return `<svg class="reld orbit" viewBox="0 0 ${W} ${H}" role="img" aria-label="관계도: 회사 가운데, 사람 미확인">${s}</svg>`;
  }
  items.forEach((it,i)=>{
    const a=-Math.PI/2+i*2*Math.PI/items.length;
    const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
    s+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rde" stroke="${it.col}"${it.dash?' stroke-dasharray="3.2 3" opacity=".55"':''}/>`;
  });
  s+=markSVG(d,cx,cy,30,LT(nodeColor(d),catColor(d.cat)));
  items.forEach((it,i)=>{
    const a=-Math.PI/2+i*2*Math.PI/items.length,c=Math.cos(a),sn=Math.sin(a);
    const x=cx+c*R,y=cy+sn*R,lx=cx+c*LR,ly=cy+sn*LR;
    const anchor=c>0.42?'start':c<-0.42?'end':'middle';
    s+=`<g class="rdk"${it.id?` data-id="${it.id}"`:''}><title>${esc(it.title)}</title>${markSVG(it.who,x,y,16,it.col)}<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" class="rdn" text-anchor="${anchor}" dominant-baseline="middle">${esc(relShort(it.name))}</text></g>`;
  });
  const seen=[];items.forEach(it=>{if(!seen.some(s=>s.role===it.role))seen.push(it)});
  const lg=seen.map(it=>`<span style="--c:${it.col}"><i${it.dash?' class="d"':''}></i>${esc(it.role)}</span>`).join('');
  return `<svg class="reld orbit" viewBox="0 0 ${W} ${H}" role="img" aria-label="관계도: 회사 로고가 가운데, 이끄는 사람과 영향을 주는 사람이 둘레">${s}</svg><div class="rlg">${lg}</div>`;
}
function radialDiagram(d,items,ttl,bare){
  const N=items.length,R=Math.min(104,60+N*4),cx=150,cy=R+34,H=cy+R+34;let s='';
  items.forEach((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/Math.max(N,1),x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R,o=it.o;
    s+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="rde" stroke="${it.c}"${it.dash?' stroke-dasharray="4 3"':''}/>`;});
  items.forEach((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/Math.max(N,1),x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R,o=it.o,nm=o.name.replace(/ \(.*\)/,'').replace(/ \/ .*/,'').slice(0,11);
    const ly=y+(Math.sin(a)>0.2?25:Math.sin(a)<-0.2?-19:25);
    s+=`<g data-id="${o.id}" class="rdk"><title>${esc(o.name+' · '+it.t)}</title>${markSVG(o,x,y,15,it.c)}<text x="${x.toFixed(1)}" y="${ly.toFixed(1)}" class="rdn" text-anchor="middle">${esc(nm)}</text></g>`});
  s+=markSVG(d,cx,cy,26,LT(nodeColor(d),catColor(d.cat)));
  if(!N)s+=`<text x="${cx}" y="${cy+50}" class="rdn" text-anchor="middle">연결 기업 미확인</text>`;
  const seen={};items.forEach(i=>seen[i.t]=i.c);
  const lg=Object.keys(seen).map(k=>`<span style="--c:${seen[k]}"><i></i>${k}</span>`).join('');
  if(bare)return `<svg class="reld rad" viewBox="0 0 300 ${H}" role="img" aria-label="${ttl}">${s}</svg><div class="rlg">${lg}</div>`;
  return `<div class="d-sec"><h5>${ttl} <em>${N}곳 · 클릭하면 이동</em></h5><svg class="reld rad" viewBox="0 0 300 ${H}" role="img" aria-label="${ttl}">${s}</svg><div class="rlg">${lg}</div></div>`;
}
function hubRadial(d,bare){
  let items=[];
  const cap=radialCap(6,16);
  if(d.kind==='person'){
    Object.entries(LEADERS).forEach(([cid,arr])=>{const it=arr.find(x=>x[2]===d.id);if(it&&nid[cid])items.push({o:nid[cid],c:RELC['창업·경영'],t:'창업·경영'})});
    nodes.filter(o=>!o.isHub&&!o.pl).forEach(o=>{const x=influencersOf(o).find(y=>y.id===d.id);if(x&&!items.some(i=>i.o===o)){const ty=x.ind?'간접 연결':x.rels[0].type;items.push({o,c:RELC[ty]||K('#8792A6'),t:ty,dash:x.ind||ty==='미확인'})}});
    const ord={'창업·경영':0,'투자·후원':1,'제휴·거래':2,'대립·경쟁':3,'미확인':4,'연결':5,'간접 연결':6};
    items.sort((a,b)=>(ord[a.t]-ord[b.t])||(scNum(b.o)-scNum(a.o)));
    items=items.slice(0,cap);
    return radialDiagram(d,items,'회사 관계도 (인물 중심)',bare);
  }
  d.adj.filter(a=>!a.o.isHub).sort((a,b)=>scNum(b.o)-scNum(a.o)).slice(0,cap).forEach(a=>{const ty=relType(a.l.label,a.l.type);items.push({o:a.o,c:RELC[ty]||K('#8792A6'),t:ty,dash:a.l.type==='u'||a.l.type==='p'})});
  return radialDiagram(d,items,'연결 기업 관계도',bare);
}
const AXV={'확인':100,'부분확인':55,'불리':22,'미확인':0};
function axisBars(d){
  const E=evOf(d);
  return `<div class="axb">${AX.map((a,i)=>{const e=E[a.k],st=e.st;return `<div class="axr${st==='미확인'?' unv':''}" title="${esc(a.q)} · ${esc(e.why)}"><span class="an">${a.s}</span><span class="ab"><i style="--w:${AXV[st]}%;--c:${STC[st]}"></i></span><span class="as" style="--c:${STC[st]}">${st==='부분확인'?'부분':st}</span></div>`}).join('')}</div>`;
}
const HOST=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
function srcIcons(urls){
  const u=[...new Set((urls||[]).filter(Boolean))];if(!u.length)return '';
  return `<div class="d-sec srcl"><h5>출처 <em>${u.length}개 · 아이콘에 마우스를 올리면 주소</em></h5><div class="srci-w">${u.map(x=>`<a class="srci" href="${esc(x)}" target="_blank" rel="noopener" title="${esc(x)}">${LKI}<span>${esc(HOST(x))}</span></a>`).join('')}</div></div>`;
}
function vCards(d){
  const sv=d.c&&d.c.s!=null?d.c.s:null,r=sosRole(d);
  const dots=[1,2,3,4,5].map(i=>`<i class="${sv!=null&&i<=sv?'on':''}"></i>`).join('');
  const sos=`<div class="vc ss" style="--c:${SOSC[r]}"><div class="vk">${CIR[2]} 시스템 핵심도</div>
   <div class="vv${sv==null?' unv':''}">${sv==null?'미확인':sv}<small>${sv==null?'':'/ 5'}</small></div>
   <div class="vdots${sv==null?' unv':''}">${dots}</div>
   <div class="vs"><span class="ochip" style="--c:${SOSC[r]}"><i></i>${SOSN[r]}</span></div>
   <details class="vd"><summary>판정</summary><p>${esc(d.sos)}</p></details></div>`;
  return `<div class="vcards">${sos}</div>`;
}

/* ⑨는 ①~⑧과 동급 점수가 아니다. 간선이 있으면 누구인지 보여주고, 왜 겹쳤는지는 기존 상태만 나란히 둔다. */
function smartMoney(d){
  const rows=[],by={};
  const stOf=t=>t==='l'?'확인':t==='p'?'부분확인':t==='c'?'대립':t==='u'?'미확인':'미확인';
  const who={ff:['ff','Founders Fund'],a16z:['a16z','a16z'],a16zad:['a16zad','a16z American Dynamism'],baillie:['bg','Baillie Gifford'],thiel:['thiel','Thiel'],thielmacro:['thiel','Thiel'],musk:['musk','Musk'],huang:['huang','Huang'],karp:['karp','Karp']};
  const put=(key,name,st,why)=>{if(by[key])return;by[key]={name,st,why};rows.push(by[key])};
  (d.adj||[]).forEach(a=>{
    const w=who[a.o.id];if(!w)return;
    const lab=a.l.label||'그래프 간선';
    put(w[0],w[1],stOf(a.l.type),a.o.id==='thielmacro'?'Thiel Macro · '+lab:lab);
  });
  (INFL_EX[d.id]||[]).forEach(([pid,type,text])=>{
    const partial=/부분확인/.test(text||'');
    const st=partial?'부분확인':(type==='투자'?'확인':'부분확인');
    const w=who[pid];
    if(w){
      const cur=by[w[0]];
      if(!cur)put(w[0],w[1],st,text);
      else{
        if(cur.st==='미확인'&&st!=='미확인'){cur.st=st;cur.why=text}
        else if(text&&text.length>(cur.why||'').length)cur.why=text;
      }
    }
    if(/8VC/.test(text||'')&&!by['8vc'])put('8vc','8VC','확인',text);
  });
  return rows;
}
function fmtMc(n,c){
  if(n==null||!isFinite(n))return '미확인';
  if(c==='₩')return n>=1e12?(n/1e12).toFixed(n>=1e13?0:1)+'조 원':n>=1e8?Math.round(n/1e8).toLocaleString('en-US')+'억 원':'₩'+Math.round(n).toLocaleString('en-US');
  if(c==='¥')return n>=1e12?(n/1e12).toFixed(1)+'조 엔':n>=1e8?Math.round(n/1e8).toLocaleString('en-US')+'억 엔':'¥'+Math.round(n).toLocaleString('en-US');
  const a=Math.abs(n),u=a>=1e12?[1e12,'T']:a>=1e9?[1e9,'B']:a>=1e6?[1e6,'M']:[1,''],v=n/u[0];
  return '$'+(u[1]?v.toFixed(v>=100?0:1):Math.round(v).toLocaleString('en-US'))+(u[1]?' '+u[1]:'');
}
function longLens(d){
  const E=evOf(d);if(!E)return '';
  const c5=candidate5(d);
  const sm=E.secret&&E.secret.meta||secretMeta(d.id);
  const priceLate=!!E.para.late;
  const futureSt=priceLate?'반영 가능':(sm.screen==='out'||sm.screen==='hold'?'스크린 밖':sm.claim);
  const priceWhy=priceLate?'패러다임 기록이 이미 가격에 상당 부분 반영됐을 수 있다고 적혀 있다. 회사 평가의 감점이 아니라, 이 질문의 가격 공백 관문을 통과하지 못한 표시.':E.secret.why;
  const pr=proofScore(d);
  const verSt=(pr&&!pr.thin&&pr.v!=null)?'확인':E.gov.st;
  const gates=[
    ['핵심',c5?c5.checks.node.st:E.sos.st,E.sos.why],
    ['해자',E.mono.st,E.mono.why],
    ['창업자',E.lead.st,E.lead.why],
    ['검증자',verSt,E.gov.why],
    ['미래',futureSt,priceWhy]
  ];
  const n=c5?c5.n:gates.filter(g=>g[1]==='확인'||g[1]==='부분확인').length;
  const pill=st=>{const col=st==='반영 가능'||st==='스크린 밖'?LT(C('n2'),K('#FBBF24')):(st==='대립'?LT(C('bad'),K('#FF5468')):(STC[st]||LT(C('n3'),K('#8792A6'))));return `<span class="ev ${st==='미확인'||st==='스크린 밖'?'unv':''}" style="--c:${col}">${esc(st)}</span>`};
  const money=smartMoney(d);
  const mrows=money.length?money.map(r=>`<div class="mny" style="--c:${r.st==='대립'?LT(C('bad'),K('#FF5468')):(STC[r.st]||LT(C('n3'),K('#8792A6')))}"><span class="nm">${esc(r.name)}</span>${pill(r.st)}<span class="why">${esc(r.why)}</span></div>`).join('')
    :'<p class="tl-note">확인된 스마트머니 간선 없음</p>';
  const ccy=cur(d),p=d.p;
  const num=v=>v==null?'—':(typeof v==='number'?(Math.abs(v)>=100?v.toFixed(0):v.toFixed(1)):esc(String(v)));
  let px;
  if(p){
    const last=p.last>=1000?Math.round(p.last).toLocaleString('en-US'):p.last;
    px=`<div class="mkt"><div><span>종가</span><b>${ccy}${last}</b></div><div><span>시총</span><b>${pfMcapNative(d)!=null?fmtMc(pfMcapNative(d),ccy):'—'}</b></div><div><span>P/S</span><b>${num(valuationOf(d).ps)}</b></div><div><span>EV/S</span><b>${num(valuationOf(d).evs)}</b></div><div><span>fPE</span><b>${num(p.fpe)}</b></div><div><span>52주</span><b>${p.dd52!=null?p.dd52+'%':'—'}</b></div></div>`;
  }else if(d.tk==='비상장')px='<p class="tl-note">비상장</p>';
  else px='';
  const risk=d.risk&&d.risk!=='—'&&d.risk!=='미확인'?d.risk:'';
  const candLine=c5?`${c5.n}/5`:String(n)+'/5';
  return `<div class="flt"><h5>관문 <em>${esc(candLine)}</em></h5>
   <div class="gates">${gates.map(g=>`<div class="g"><b>${esc(g[0])}</b>${pill(g[1])}<span class="w" title="${esc(g[2])}">${esc(String(g[2]||'').slice(0,72))}</span></div>`).join('')}</div>
   <h5>스마트머니</h5>
   ${mrows}
   <h5>Tier</h5>
   ${(()=>{const t=portTier(d);if(!t)return '<p class="tl-note">—</p>';const list=t.all&&t.all.length?t.all:[t];return list.map(x=>`<div class="pr-head"><b style="color:${x.color}">${esc(x.lab)}</b><span>${esc(x.hint||'')}</span></div>`).join('');})()}
   ${px}
   ${DIL[d.id]||risk?`<p class="tl-note">${DIL[d.id]?esc(DIL[d.id]):''}${risk?(DIL[d.id]?' · ':'')+esc(risk):''}</p>`:''}</div>`;
}
function xPostsBlock(id){
  const xp=typeof X_POSTS!=='undefined'&&X_POSTS.byId&&X_POSTS.byId[id];
  if(!xp)return '';
  const sig=typeof X_POSTS!=='undefined'&&X_POSTS.signals&&X_POSTS.signals.naut_buzz&&id==='naut'?X_POSTS.signals.naut_buzz:null;
  const un=xp.username?('@'+xp.username):'';
  const prof=xp.profile?link(xp.profile,un||'X'):'';
  const conf=xp.confidence&&xp.confidence!=='high'?` · 매칭 ${esc(xp.confidence)}`:'';
  const items=xp.items||[];
  if(!items.length&&!sig){
    if(!xp.empty&&!un)return '';
    return `<div class="d-sec"><h5>X 최근 포스트 <em>${X_POSTS.as_of||''} · 신호(점수 아님)${conf}</em></h5><p class="note">${prof||''} · 최근 비리트윗 포스트 없음${xp.note?' · '+esc(xp.note):''}</p></div>`;
  }
  const buzz=sig?`<p class="note">$NAUT X 7일 ${sig.total_posts||'?'}건 · 피크 ${(sig.by_day||[]).reduce((m,d)=>Math.max(m,d.count||0),0)} (${esc(sig.note||'alc2022·카운트 스냅샷')})</p>`:'';
  const list=items.length?`<ul class="x-posts">${items.map(p=>`<li><small>${esc((p.created_at||'').slice(0,10))}${p.likes!=null?' · ♥ '+p.likes:''}</small><p data-quote lang="en">${esc(p.text||'')}</p>${p.url?link(p.url,'원문'):''}</li>`).join('')}</ul>`:'';
  return `<div class="d-sec"><h5>X 최근 포스트 <em>${X_POSTS.as_of||''} · 신호(점수 아님)${conf}</em></h5><p class="note">${prof} · 최대 5건 · 비리트윗</p>${buzz}${list}</div>`;
}
function surveyBlock(id){
  const h=HUBLINKS.hubs.find(x=>x.id===id);if(!h)return '';
  const neu=h.connections.filter(x=>!x.in_graph_id),old=h.connections.filter(x=>x.in_graph_id);
  return `<div class="d-sec"><h5>${esc(h.title)} <em>새로 ${neu.length}곳 · ${HUBLINKS.as_of} · 점수는 없음</em></h5><ul>${neu.map(x=>`<li><b>${esc(x.name)}</b> <small>${esc(x.ticker)}</small> · ${esc(x.confidence)} · ${esc(x.description)} ${link(x.evidence_url,'출처')}</li>`).join('')}</ul>${old.length?`<p class="note">이미 있는 노드에 선만 추가: ${old.map(x=>esc(x.name)+' · '+esc(x.label)).join(' · ')} ${link(old[0].evidence_url,'출처')}</p>`:''}${h.skipped&&h.skipped.length?`<p class="note">이번엔 넣지 않음. ${h.skipped.map(s=>esc(s.name)+' · '+esc(s.reason)).join(' ')}</p>`:''}</div>`;
}
/* ---------- 오른쪽 상세 패널 v3 : 한눈에 보는 그림 위주, 긴 글은 ‘자세히’ 안에 ---------- */
const IC={
 gov:'<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
 ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
 px:'<path d="M3 17l5-5 4 4 8-9"/><path d="M15 7h5v5"/>',
 co:'<circle cx="12" cy="7" r="3"/><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M10.5 9.5L6.5 14.5M13.5 9.5l4 5"/>',
 ppl:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20c.8-4 3.5-6 7-6s6.2 2 7 6"/>'
};
const icon=k=>`<svg class="kci" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
function ringGauge(v,sz,lab){
  const R=sz/2-5,C=2*Math.PI*R,p=v==null||!isFinite(v)?0:Math.max(0,Math.min(100,v)),c=sz/2;
  return `<svg class="rgg" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" role="img" aria-label="${esc(lab||'점수')} ${v==null?'없음':Math.round(v)}"><circle class="rg-t" cx="${c}" cy="${c}" r="${R}"/><circle class="rg-v" cx="${c}" cy="${c}" r="${R}" transform="rotate(-90 ${c} ${c})" style="--c:${C.toFixed(1)};--o:${(C*(1-p/100)).toFixed(1)}"/><text class="rg-n" x="${c}" y="${c}" dy=".1em" text-anchor="middle">${v==null?'—':Math.round(v)}</text><text class="rg-l" x="${c}" y="${c+11}" text-anchor="middle">${esc(lab||'')}</text></svg>`;
}
function dHead2(d){
  const c=LT(nodeColor(d),catColor(d.cat)),close=`<button class="d-x" id="dx" title="선택 해제 (Esc)" aria-label="선택 해제">✕</button>`;
  if(d.isHub){
    const cos=d.adj.filter(a=>!a.o.isHub).length;
    return `<div class="d-sticky d2"><div class="dsk-l">${markHTML(d,46)}<div class="dsk-t"><h3 title="${esc(d.name)}">${esc(d.name.replace(/ \(.*\)$/,''))}</h3><div class="dsk-c"><span class="d-cat" style="--c:${c}"><i></i>${SHORT[d.cat]||d.cat} · ${d.kind==='person'?'인물':'펀드·조직'}</span></div></div></div><div class="dsk-r"><div class="dsk-n">${cos}</div><div class="dsk-l2">연결 기업</div></div>${close}</div>`;
  }
  const f=finalScore(d),tk=String(d.tk||'').replace(/ ·.*/,''),v=f&&f.v>=0&&!isObserve(d)?f.v:null;
  const disc=discoveryTier(d),e=evInfo(d);
  return `<div class="d-sticky d2"><div class="dsk-l">${markHTML(d,46)}<div class="dsk-t"><h3 title="${esc(d.figure||d.name)}">${esc((d.figure||d.name).replace(/ \(.*\)$/,''))}</h3><div class="dsk-tk">${esc(tk)}</div><div class="dsk-c"><span class="d-cat" style="--c:${c}"><i></i>${SHORT[d.cat]||d.cat}</span>${e&&e.thin?'<span class="d-cat thin"><i></i>근거 부족</span>':''}</div></div></div><div class="dsk-r" title="확신 점수 · 철학 ${f?Math.round(f.phil):'—'} · 증명 ${f&&f.proof!=null?Math.round(f.proof):'—'}">${ringGauge(v,58,'확신')}</div>${close}</div>`;
}
function renderDrawer(){
  const box=$('#drawer'),d=state.sel;
  if(!d){box.innerHTML=overview();box.scrollTop=0;bindDrawer();return}
  const c=LT(nodeColor(d),catColor(d.cat));let h;
  const close=`<button class="d-x" id="dx" title="선택 해제 (Esc)">✕</button>`;
  if(d.isHub){
    const cos=d.adj.filter(a=>!a.o.isHub).slice();['a16z','a16zad'].forEach(fid=>{if(ownersOf(fid).includes(d.id)&&nid[fid])nid[fid].adj.forEach(a=>{if(!a.o.isHub&&a.l.type!=='u'&&!cos.some(c=>c.o===a.o))cos.push(a)})});const top=cos.slice().sort((a,b)=>scNum(b.o)-scNum(a.o))[0];
    const tie={atomic:'스타트업 스튜디오. 틸(초기 투자자, TechCrunch)→Atomic→Hims & Hers. Founders Fund 법인의 Atomic 출자는 미확인',dudum:'Hims & Hers 공동창업자·CEO, Atomic 파트너',thiel:'창업·투자 (Founders Fund, Thiel Macro 13F, Palantir 공동창업, PayPal)',musk:'SpaceX·Tesla·Neuralink·Boring 창업/CEO, OpenAI 공동창업(이후 소송)',huang:'NVIDIA 창업·CEO, 투자·제휴 네트워크의 중심',karp:'Palantir CEO, 국방·정부 AI 파트너 네트워크의 중심',marc:'a16z 공동창업 → Anduril·Coinbase·Databricks·Nautilus 등 투자, PCAST 위원(정권 자문), Vance(Narya)·Atomic 초기 투자로 Thiel 네트워크와 겹침',horowitz:'a16z 공동창업 → Databricks 이사, Anduril 시리즈H 공동 리드 펀드의 GP',a16z:'VC. 포트폴리오: Anduril(Thiel FF와 공동 투자자)·xAI/SpaceX(Musk 질서)·Databricks(Palantir 파트너)·Nautilus(13.9%). Palantir 자체는 투자 목록에 없음(미확인)',a16zad:'a16z의 국방·산업 투자 팀. Anduril·Hadrian·Saronic·Shield AI 등 (a16z.com 목록)',pcast:'2026-03 임명된 대통령 자문기구 · Sacks·Kratsios 공동의장, Andreessen·Huang 위원',krishnan:'a16z GP → 백악관 AI 고문(2025-01~2026-06). Sacks와 AI 실행계획 공동 집필(2차)'}[d.id];
    const lk=d.adj.filter(a=>!a.o.isHub),ok=lk.filter(a=>a.l.type==='l').length;
    h=`<div class="dr dr2">${dHead2(d)}
    <div class="kcs"><span class="kc" title="연결된 기업 수">${icon('co')}<b>${lk.length}</b><small>연결 기업</small></span><span class="kc" title="확인된 연결">${icon('ok')}<b>${ok}/${lk.length}</b><small>확인된 연결</small></span>${top?`<span class="kc crowc" data-id="${top.o.id}" role="button" tabindex="0" title="연결 기업 중 점수가 가장 높은 곳">${icon('ppl')}<b>${esc(nvNm(top.o))}</b><small>최고점</small></span>`:''}</div>
    <div class="d-blk"><h5>연결 관계</h5>${hubRadial(d,true)}</div>
    ${tie?`<p class="d-one">${tie.split(/[.·]/)[0].trim()}</p>`:''}
    <details class="vd d-more"><summary>자세히</summary>
    ${d.unv?'<div class="flag" style="border-color:rgba(255,180,84,.4);color:var(--amber);background:rgba(255,180,84,.07)">⚑ 미확인 노드 · 리포트에 근거가 없어 연결을 검증하지 못했어요.</div>':''}
    <div class="d-sec"><h5>설명</h5><p>${esc(d.desc)}</p></div>
    ${d.plHub?`<div class="d-sec"><h5>파트너 위성</h5><p>유형 ${plGroups.length}개 · 조사 ${plNodes.length}곳. ${hubOpen('pl')?'펼쳐진 상태':'접힌 상태'}예요.</p><div class="btns" style="margin-top:8px"><button type="button" id="plhubTog">${hubOpen('pl')?'유형 접기':'유형 펼치기'}</button><button type="button" id="plAllTog">${plState.all?'확인·상장만':'부분확인·비상장까지'}</button></div><div class="conn" style="margin-top:8px">${plGroups.map(g=>`<button class="crow" data-id="${g.id}" style="--c:${LT(C('company'),K('#F472B6'))}"><i></i><span class="t"><b>${esc(g.name)}</b><small>${(HOME[g.id]||[]).length}곳</small></span></button>`).join('')}</div></div>`:''}
    ${d.satHub?`<div class="d-sec"><h5>${esc(d.name)} 위성</h5><p>${hubOpen(d.hub)?'펼쳐진 상태':'접힌 상태'} · 유형을 누르면 기업이 나옵니다.</p><div class="btns" style="margin-top:8px"><button type="button" id="sathubTog">${hubOpen(d.hub)?'유형 접기':'유형 펼치기'}</button></div></div>`:''}
    ${tie?`<div class="d-sec"><h5>엮여 있는 것</h5><p>${tie}</p></div>`:''}
    <details class="vd"><summary>사람·회사 목록 (출처 포함)</summary>${hubPeopleBlock(d)}</details>
    ${FACES[d.id]?`<p class="tl-note">사진: <a href="${FACES[d.id].page}" target="_blank" rel="noopener">Wikimedia Commons</a> · ${esc(FACES[d.id].by)} · ${esc(FACES[d.id].lic)} (assets/faces/SOURCES.md)</p>`:''}
    ${connSection(d)}
    ${xPostsBlock(d.id)}
    ${['thiel','thielmacro','ff','a16z','baillie'].includes(d.id)?'<div class="d-sec"><button class="link-btn" data-go="f13" data-book="'+(d.id==='thiel'?'thielmacro':d.id)+'">13F·지분 탭에서 보기 →</button></div>':''}</details></div>`;
  }else{
    const t3=TOP3BY[d.id];
    h=`<div class="dr dr2"><div class="up-bar">${close}</div>${companyPanel(d)}
    <details class="vd d-more"><summary>그 밖의 자료</summary>
    ${d.flag?`<div class="flag">⚑ ${esc(d.flag)}</div>`:''}
    ${nvQuick(d)}
    <details class="vd"><summary>사람·영향·네트워크 (출처 포함)</summary>${peopleBlock(d)}</details>
    ${evidenceBlock(d)}
    ${longLens(d)}
    ${vCards(d)}
    ${marketSection(d)}
    ${orderSection(d)}${thielSection(d)}${scoreSection(d)}<div class="d-sec"><h5>관계 요약</h5><p>${esc(d.rel)}</p></div>
    <div class="d-sec"><h5>리스크</h5><p>${esc(d.risk)}</p>${t3?`<p style="margin-top:4px"><b style="color:var(--tx)">촉매 · </b>${esc(t3.cat)}</p>`:''}</div>
    ${connSection(d)}
    ${xPostsBlock(d.id)}
    ${surveyBlock(d.id)}
    ${d.id==='palantir'?`<div class="d-sec"><h5>Palantir 연결 조사 중 미확인 <em>${PLINKS.unverified.length}건 · 그래프에는 넣지 않음</em></h5><ul>${PLINKS.unverified.map(u=>`<li class="u"><b>${esc(u.name)}</b> · ${esc(u.claim)} · ${esc(u.reason)}</li>`).join('')}</ul></div>`:''}
    ${(d.unv&&d.unv.length)||(t3&&t3.warn)?`<div class="d-sec"><h5>미확인 항목</h5><ul>${(d.unv||[]).map(u=>`<li class="u">${esc(u)}</li>`).join('')}</ul></div>`:''}
    ${usdLast(d)!=null&&usdLast(d)<10?'<div class="d-sec"><button class="link-btn" data-go="darkhorse">선점 탭에서 보기 →</button></div>':''}
    ${srcIcons((d.pl||d.sat)?[d.evidence]:(d.src||[]))}
    </details></div>`;
  }
  box.innerHTML=h;box.scrollTop=0;bindDrawer();
}
function bindDrawer(){
  const box=$('#drawer');
  $$('[data-id]',box).forEach(b=>b.onclick=()=>selectNode(b.dataset.id,{pan:true}));
  $$('[data-go]',box).forEach(b=>b.onclick=()=>{if(b.dataset.book)f13Book=b.dataset.book;setView(b.dataset.go)});
  const x=$('#dx');if(x)x.onclick=()=>clearSel();
  const pt=$('#plhubTog');if(pt)pt.onclick=()=>toggleHub('pl');
  const pa=$('#plAllTog');if(pa)pa.onclick=()=>{plState.all=!plState.all;if(plState.all){plState.hubs.add('pl');Object.keys(PLT).forEach(k=>plState.open.add(k))}applyPl();renderDrawer()};
  const st=$('#sathubTog');if(st&&state.sel&&state.sel.satHub)st.onclick=()=>toggleHub(state.sel.hub);
}

/* ---------- 검색 ---------- */
const qEl=$('#q'),sres=$('#sres');let sact=0,sres_list=[];
function doSearch(){
  const q=qEl.value.trim().toLowerCase();state.q=q;
  if(!q){sres.classList.remove('on');sres_list=[];if(state.view==='network')refresh();return}
  sres_list=nodes.filter(n=>matchQ(n)).sort((a,b)=>(b.lead?9:b.isHub?4:0)-(a.lead?9:a.isHub?4:0)+ (scNum(b)-scNum(a))*.01).slice(0,8);sact=0;
  sres.innerHTML=sres_list.length?sres_list.map((n,i)=>`<button data-id="${n.id}" class="${i===0?'act':''}"><i style="--c:${LT(nodeColor(n),catColor(n.cat))}"></i><b>${esc(n.name.replace(/ \(.*\)$/,''))}</b><small>${n.isHub?(n.kind==='person'?'인물':'조직'):esc(n.tk.replace(/ ·.*/,''))}${!n.isHub&&n.sc!=null?' · '+scText(n):''}</small></button>`).join(''):'<div class="none">검색 결과가 없어요</div>';
  sres.classList.add('on');
  $$('button',sres).forEach(b=>b.onmousedown=e=>{e.preventDefault();pickSearch(b.dataset.id)});
  if(state.view==='network')refresh();
}
function pickSearch(id){qEl.value='';state.q='';sres.classList.remove('on');qEl.blur();goNode(id);}
qEl.addEventListener('input',doSearch);
qEl.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!sres_list.length)return;sact=(sact+(e.key==='ArrowDown'?1:-1)+sres_list.length)%sres_list.length;$$('button',sres).forEach((b,i)=>b.classList.toggle('act',i===sact))}
  else if(e.key==='Enter'&&sres_list[sact]){pickSearch(sres_list[sact].id)}
  else if(e.key==='Escape'){qEl.value='';doSearch();qEl.blur();e.stopPropagation()}
});
qEl.addEventListener('blur',()=>setTimeout(()=>sres.classList.remove('on'),120));
qEl.addEventListener('focus',()=>{if(qEl.value)doSearch()});

/* ---------- 뷰 전환 ---------- */
const VIEWS=['network','ranking','darkhorse','portfolio','f13'];
function canonView(v){return v==='eco'?'darkhorse':v}
function setView(v,noHash){
  if(v!=='network')focusReset();
  v=canonView(v);
  if(!VIEWS.includes(v))v='network';
  state.view=v;
  $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.view===v));
  $$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
  if(!noHash&&location.hash!=='#'+v)history.replaceState(null,'','#'+v);
  if(v==='network'){requestAnimationFrame(()=>{if(stage.clientWidth!==W||stage.clientHeight!==H)relayout();fitSegs($('#v-network'))});}
  if(v==='ranking'){rstate.anim=true;rTable();rSide();requestAnimationFrame(()=>fitSegs($('#v-ranking')))}
  if(v==='portfolio')renderPortfolio();
  if(v==='f13')renderBook();
  if(v==='darkhorse')renderEco();
}
function goNode(id){
  setView('network',true);history.replaceState(null,'','#n/'+id);
  requestAnimationFrame(()=>{ if(stage.clientWidth!==W||stage.clientHeight!==H)relayout(); selectNode(id,{pan:true,zoom:nid[id]&&nid[id].isHub&&!nid[id].lead?1.1:null}); });
}
$$('#tabs button').forEach(b=>b.onclick=()=>setView(b.dataset.view));
/* 리사이즈 시 뷰를 home으로 되돌리지 않음 · 예전엔 ResizeObserver마다 zoom이 리셋돼 드래그·휠 확대가 바로 풀림 */
function relayout(resetView){
  const prevW=W,prevH=H;
  const t=d3.zoomTransform(svg.node());
  layout();fitHome();drawDeco();draw();focusApply();
  if(resetView||!prevW||!prevH){
    svg.call(zoom.transform,homeT);
  }else{
    const k=t.k,cx=(prevW/2-t.x)/k,cy=(prevH/2-t.y)/k;
    svg.call(zoom.transform,d3.zoomIdentity.translate(W/2-cx*k,H/2-cy*k).scale(k));
  }
  if(state.sel)refresh();
}
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(state.view==='network'&&stage.clientWidth>0)relayout();if(state.view==='ranking')fitSegs($('#v-ranking'));if(state.view==='network')fitSegs($('#rbwrap'))},120)});
if(typeof ResizeObserver!=='undefined'){
  let roT;new ResizeObserver(()=>{clearTimeout(roT);roT=setTimeout(()=>{if(state.view==='network'&&stage.clientWidth>0&&(stage.clientWidth!==W||stage.clientHeight!==H))relayout()},120)}).observe(stage);
}

/* ---------- 랭킹 (철학 점수 = 축 가중 평균 · 확신·접근권은 병렬 열) ----------
   헤더는 전체 · 코어 · 궤도 · 관찰 하나. 번호 순위는 두지 않는다.
   철학 점수 차 5점 이내는 같은 덩어리(사이에만 옅은 구분선). 기본 순서는 철학 점수.
   머리글을 누르면 각 구간 안에서 그 열 기준으로 다시 정렬. 행 클릭 → 우측 설명. */
const rstate={tier:'all',lane:'all',sel:null,sort:null,anim:true,ecoOpen:false,moreOpen:false,waitOpen:false};
/* 전체 보기에서 긴 구간은 앞 N곳만. 코어는 전부. 성장 10 = 코어 5와 한 화면에 맞춤. */
const BAND_PREVIEW={more:10}; /* 위성은 ECO 관찰 접기 유지 · 성장만 앞 10 */
function portCounts(rows){
  const c={all:rows.length,anchor:0,build:0,secret:0,none:0};
  rows.forEach(o=>{
    const t=portTier(o);if(!t)return;
    const ids=t.tiers&&t.tiers.length?t.tiers:[t.id];
    let hit=false;
    ids.forEach(id=>{if(c[id]!=null){c[id]++;hit=true}});
    if(!hit)c.none++;
  });
  return c;
}
/* 관찰 = 총점 없는 관찰군. 그 외는 철학 확인 N/9로 근거 충분·부족.
   위성 구간만 근거 부족 칩. 코어·성장 기본 화면은 이름만. */
function isObserve(o){return isObserveCo(o)}
function measureBadge(o){
  if(isObserve(o))return finalScore(o)?'<span class="tag unv" title="리포트에 총점이 없는 종목 · 화면 점수는 있으나 근거가 얇아요 · 나쁘다는 뜻은 아니에요">근거 부족</span>':'<span class="tag unv" title="리포트에 총점이 없는 종목 · 정보가 적을 뿐 나쁘다는 뜻은 아니에요">점수 미산정</span>';
  const e=evInfo(o);
  const cov=e&&e.philosophyCoverage!=null?` · 확인 범위 ${Math.round(e.philosophyCoverage*100)}%`:'';
  if(!e||e.thin)return `<span class="tag unv" title="철학 확인 &lt;4/9 · 순위는 유지${esc(cov)}">근거 부족</span>`;
  return ''; /* 근거 충분은 기본값 · 뱃지 생략 */
}
function laneBadge(o){
  const L=scoreLane(o);if(!L)return '';
  const col={core:LT(C('acc'),K('#34D399')),emerging:LT(C('accs'),K('#60A5FA')),proven:LT(C('n1'),K('#F5C542')),watch:LT(C('n3'),K('#94A3B8'))}[L.id]||LT(C('n3'),K('#94A3B8'));
  return `<span class="tag" style="border-color:${col}66;color:${col}" title="${esc(L.why)}">${esc(L.lab)}</span>`;
}
function discBadge(o){
  const D=discoveryScore(o);if(!D||D.band==='NONE')return '';
  const col={HIGH:LT(C('acc'),K('#FBBF24')),MED:LT(C('accs'),K('#60A5FA')),LOW:LT(C('n3'),K('#94A3B8'))}[D.band]||LT(C('n3'),K('#94A3B8'));
  return `<span class="tag" style="border-color:${col}66;color:${col}" title="발굴(조사 가치·투자추천 아님) ${esc(D.why)}">발굴 ${esc(discKo(D.band))}</span>`;
}
/* 랭킹 행: 예외만 1개. 레인·발굴은 title로. */
function rankNameBadge(o){
  const m=measureBadge(o);if(m)return m;
  const pr=proofScore(o);
  if(pr&&pr.badge)return '<span class="tag" title="실증 근거 1축 이하(수집 &lt;2/3 또는 재무가 기본값) · 증명 상한 70 · 순위 유지">증명 얇음</span>';
  return '';
}
function rankNameTip(o){
  const cv=convictionOf(o),L=scoreLane(o),e=evInfo(o),g=proofGateOf(o);
  const bits=[cv?`단계 ${cv.lab}`:null,`레인 ${L?L.lab:'—'}`,g?`증명 ${g.lab}`:null,e?`확인 ${e.conf}/9`:null].filter(Boolean);
  return bits.join(' · ');
}
function rTools(){
  const pool=ranked;
  const B=rankBands(pool);
  const lanes=[['all','전체',pool.length],['top',BAND_LAB.top,B.top.length],['more',BAND_LAB.more,B.more.length],['wait',BAND_LAB.wait,B.wait.length]].map(([id,lab,n])=>
    `<button data-lane="${id}" class="${rstate.lane===id?'on':''}">${lab} ${n}</button>`).join('');
  const reset=rstate.sort?`<button type="button" class="rk-reset" id="rkReset">정렬 풀기</button>`:'';
  $('#rtools').innerHTML=`<div class="stab port-stab" title="코어 · 궤도 · 관찰 · 증거 성숙도 필터. 철학 점수는 바뀌지 않습니다. 대상 ${pool.length}곳(4인·4운용사 네트워크 + 따로 본 곳)">${lanes}</div>${reset}`;
  $$('#rtools .stab button[data-lane]').forEach(b=>b.onclick=()=>{rstate.lane=b.dataset.lane;rTools();rTable()});
  const rr=$('#rkReset');if(rr)rr.onclick=()=>rankSortClick('rk');
}
const nmCell=o=>`<span class="nm" title="${esc(o.name)}">${esc(String(o.name).replace(/ \(.*\)/,''))}<small>${esc((o.tk||'').replace(/ ·.*/,''))}</small></span>`;
/* 'US 정부 계약' 작은 블록: 단계·기관·금액·시점·원문. 확인(출처 있는 계약)/미확인 하나만 표시 */
function govBlock(d){
  if(!d)return '';
  const g=govInfo(d),c=STG_C[g.stage];
  const amt=g.amt==null?'<span class="unv">미확인</span>':esc(fmtAmt(g.amt))+(g.cap?'<small>상한</small>':g.ref?'<small>참고</small>':'');
  const row=(k,v)=>`<b>${k}</b><span>${v}</span>`;
  return `<div class="gvb${g.ok?' ok':''}" style="--c:${c}"><div class="gvh"><span>US 정부 계약</span><em class="gvs ${g.ok?'ok':'unv'}">${g.ok?'확인':'미확인'}</em></div>
   <div class="gvk">${row('단계',g.stage==='none'||(!g.ok&&GOV_CONTRACT.has(g.stage))?'<span class="unv">미확인</span>':`<i class="gmk" style="--c:${c}">${STG_S[g.stage]}</i>`)}${row('기관',g.ag?esc(g.ag):'<span class="unv">미확인</span>')}${row('금액',amt)}${row('시점',g.dt?esc(g.dt):'<span class="unv">미확인</span>')}${row('출처',g.src?`<a class="vl" href="${esc(g.src)}" target="_blank" rel="noopener" title="${esc(HOST(g.src))}">${esc(HOST(g.src))}</a>`:'<span class="unv">없음</span>')}</div>${govShareBar(d)}</div>`;
}
/* 랭킹 행의 작은 표시: 출처 있는 계약이 확인된 때만 단계 이름 한 단어 */
function govMark(o){
  const g=govInfo(o);
  return g.ok?`<i class="gmk" style="--c:${STG_C[g.stage]}" title="미 정부 계약 확인 · ${esc(STG_S[g.stage])}">${STG_S[g.stage]}</i>`:'';
}
function rankNameCell(o){
  const nm=dispName(o).replace(/\s*\/.*$/,'').replace(/\s*\(.*$/,'').trim();
  const tk=(o.tk||'').replace(/ ·.*/,'')||'—';
  const bd=bandOf(o);
  /* 위성 구간만 근거 부족 칩 · 코어·성장 기본 화면은 이름만 */
  const chip=(bd&&bd.id==='wait')?measureBadge(o):'';
  return `<span class="rn" title="${esc(nm)}">${markHTML(o,30)}<span class="rn-t"><b>${esc(nm)}</b><small>${esc(tk)}${govMark(o)}</small></span>${chip?`<span class="rbads">${chip}</span>`:''}</span>`;
}
/* 정렬 가능한 열: 시세(등락률)·철학·증명·확신·네트워크·확인. 각 구간 안에서만 정렬. '정렬 풀기'를 누르면 기본(점수 묶음) 순서로 돌아간다 */
const SORT_LAB={px:'시세 등락률',bar:'점수',gate:'증명',cv:'철학',net:'네트워크 접근권',ax:'확인 N/9'};
const SORTK={
  px:o=>{const p=o.p;return p&&p.chgPct!=null&&isFinite(+p.chgPct)?+p.chgPct:null},
  bar:o=>{const f=finalScore(o);return f&&f.v>=0?f.v:null},
  gate:o=>{const g=proofGateOf(o);if(!g||g.id==='NONE')return null;const f=finalScore(o);return GATE_ORD[g.id]*1000+(f&&f.proof!=null?f.proof:0)},
  cv:o=>{const f=finalScore(o);return f&&f.thesis>=0?f.thesis:null},
  net:o=>{const A=netAccessOf(o);return A&&!A.outside?A.n8:null},
  ax:o=>{const e=evInfo(o);return e?e.conf:null}
};
function sortRows(arr){
  const s=rstate.sort;if(!s)return arr;const f=SORTK[s.k],d=s.dir==='asc'?1:-1;
  return arr.map((o,i)=>({o,i,v:f(o)})).sort((x,y)=>{
    if(x.v==null&&y.v==null)return x.i-y.i;if(x.v==null)return 1;if(y.v==null)return -1;   /* 값 없음은 항상 맨 아래 */
    return x.v!==y.v?(x.v-y.v)*d:x.i-y.i;                                                  /* 같으면 원래 순위 유지(안정) */
  }).map(x=>x.o);
}
function rHead(cs){
  const s=rstate.sort;
  return `<thead><tr>${cs.map(([k,l,cls,tip])=>{
    const isRk=k==='rk',sortable=isRk||!!SORTK[k];
    if(!sortable)return `<th class="${cls||''}" data-k="${k}"${tip?` title="${esc(tip)}"`:''}>${l}</th>`;
    const act=isRk?!s:(s&&s.k===k),dir=isRk?'asc':(act?s.dir:null);
    const aria=act?(dir==='asc'?'ascending':'descending'):'none';
    const t=isRk?'기본 순서로':(tip?tip+' · ':'')+SORT_LAB[k]+' 순으로 정렬 · 누를 때마다 높은순/낮은순';
    return `<th class="${cls||''} srt${act?' act':''}" data-k="${k}" aria-sort="${aria}"><button type="button" class="srtb" data-sk="${k}" title="${esc(t)}">${l}<i class="arr" aria-hidden="true">${act?(dir==='asc'?'↑':'↓'):''}</i></button></th>`}).join('')}</tr></thead>`}
function rankSortClick(k){
  const s=rstate.sort;
  if(k==='rk')rstate.sort=null;
  else if(!s||s.k!==k)rstate.sort={k,dir:'desc'};
  else rstate.sort={k,dir:s.dir==='desc'?'asc':'desc'};
  rTable();rTools();
  const fb=document.querySelector('#rtbl thead .srtb[data-sk="'+k+'"]');if(fb)fb.focus({preventScroll:true});
}
function tblBind(){
  $$('#rtbl thead .srtb').forEach(b=>b.onclick=()=>rankSortClick(b.dataset.sk));
  $$('#rtbl .eco-more').forEach(b=>b.onclick=()=>{rstate.ecoOpen=!rstate.ecoOpen;rTable()});
  $$('#rtbl .rk-prev').forEach(b=>b.onclick=()=>{
    const id=b.dataset.band;if(id==='more')rstate.moreOpen=!rstate.moreOpen;else if(id==='wait')rstate.waitOpen=!rstate.waitOpen;rTable();
  });
  $$('#rtbl tr.clk').forEach(r=>{
    r.classList.toggle('on',r.dataset.id===rstate.sel);
    r.onclick=()=>{
      rstate.sel=r.dataset.id===rstate.sel?null:r.dataset.id;
      if(rstate.sel)setRk(false,true);
      $$('#rtbl tr.clk').forEach(x=>x.classList.toggle('on',x.dataset.id===rstate.sel));
      rSide();
    };
  });
}
/* 네트워크 접근권 표시 조각 · 계보(C1)/동맹(C2) 나눔과 별칭 경유 */
const COREN={thiel:'Thiel',musk:'Musk',huang:'Huang',karp:'Karp',ff:'Founders Fund',e8vc:'8VC',a16z:'a16z',baillie:'Baillie'};
const ALIAS_LAB={huang:'Huang≡NVIDIA',karp:'Karp≡Palantir'};
const gradeTag=id=>{const g=CORE_GRADE[id];return g?`<span class="gradetag g-${g}" title="${esc(GRADE_TIP[g])}">${g} ${GRADE_LAB[g]}</span>`:''};
const aliasTag=(A)=>A&&A.aliasCores&&A.aliasCores.length?`<em class="aliasm" title="별칭 경유 · ${esc(A.aliasCores.map(c=>ALIAS_LAB[c]).join(' · '))} 은(는) 거리 0으로 계산해 근접도가 올라갔습니다">별칭 경유</em>`:'';
function accessCell(o){
  const A=netAccessOf(o);
  if(!A)return '<td class="netc"><div class="hbar netbar"><b>—</b></div></td>';
  const w=Math.max(0,Math.min(100,A.n8));
  const tip=`네트워크 접근권 ${A.n8.toFixed(0)} (0~100) = 핵심 8노드 독립 경로 근접도의 평균을 순위 대상 내 백분위로 · 계보(Thiel·FF·8VC·Karp) ${A.lineage.toFixed(0)} · 동맹(Huang·a16z·Baillie) ${A.coalition.toFixed(0)}${A.aliasCores.length?' · 별칭 경유 '+A.aliasCores.map(c=>ALIAS_LAB[c]).join('·'):''}${A.outside?' · 그래프에서 8노드와 닿는 경로 없음(네트워크 밖 또는 미조사)':''} · 철학의 접근권 축에 이미 반영 · 이 열은 다시 더하지 않음`;
  return `<td class="netc" title="${esc(tip)}"><div class="hbar netbar"><b class="cu">${A.outside?'—':Math.round(A.n8)}${A.aliasCores.length?'<sup class="als">≡</sup>':''}${A.outside?'<small class="band">밖</small>':''}</b><div class="tr"><i class="m" style="--c:${LT(C('acc'),K('#34D399'))};--w:${w}%"></i></div></div></td>`;
}
function rankRowHTML(o,ready){
  const e=evInfo(o),cc=LT(nodeColor(o),catColor(o.cat));
  const f=finalScore(o)||{v:-1,thesis:-1,proof:null,net:0,adj:-1,mult:1};
  const cv=convictionOf(o),g=proofGateOf(o),pr=proofScore(o),A=netAccessOf(o);
  const scored=f.philosophy>=0;
  const tip=`${rankNameTip(o)} · 점수 ${f.v>=0?f.v.toFixed(1):'—'} = 철학 ${scored?f.philosophy.toFixed(1):'—'} × 증명 ${g?g.lab+' ×'+g.mult:'—'} · 접근권 ${A?Math.round(A.n8):'—'}(다시 더하지 않음)`;
  const ax=AX.filter(a=>WT[a.k]).map(a=>{
    const st=evOf(o)[a.k].st;
    return `<i class="ax-${st==='확인'?'ok':st==='부분확인'?'part':st==='불리'?'bad':'unk'}" style="--c:${STC[st]}" title="${esc(a.n)} · ${st}"></i>`;
  }).join('');
  const px=pxCell(o),mc=mcapCell(o),tg=tgtCell(o);
  const lay=layerOf(o);
  const layLab=lay==='_lead'||lay==='미분류'?(SHORT[o.cat]||o.cat):lay;
  const barW=Math.max(0,f.v);
  const thinProof=!!(pr&&pr.badge);
  const gateCell=`<div class="c1">${gateChip(g)}<b class="pn${thinProof?' thinp':''}">${f.proof!=null?Math.round(f.proof):'—'}</b></div>`;
  return `<tr class="clk ${ready?'':'waitr'} ${e&&e.thin?'thinr':''} ${o.id===rstate.sel?'on':''}" data-id="${o.id}" title="${esc(tip)}">
     <td class="nmcell">${rankNameCell(o)}</td>
     <td class="catc" title="${esc(layLab)}"><span class="catpill" style="--c:${cc}">${esc(String(layLab).replace(/·.*$/,'').slice(0,10))}</span></td>
     <td class="pxc" title="${esc(px.tip)}">${px.html}</td>
     <td class="mcapc" title="${esc(mc.tip)}">${mc.html}</td>
     <td class="tgtc" title="${esc(tg.tip)}">${tg.html}</td>
     <td class="barc"><div class="hbar philbar" title="점수 ${f.v<0?'—':f.v.toFixed(1)} = 철학 ${f.thesis<0?'—':f.thesis.toFixed(1)} × 증명 ${g?g.lab+' ×'+g.mult:'—'} · 이 점수로 순서와 구간을 잡아요"><b class="cu">${f.v<0?'—':Math.round(f.v)}</b><div class="tr"><i class="m ${!ready||(e&&e.thin)?'thin':''}" style="--c:${cc};--w:${barW}%"></i></div></div></td>
     <td class="gatec" title="${esc(g?g.why:'—')}${pr&&pr.capped?' · 실증 1축 → 상한 70':''}">${gateCell}</td>
     <td class="cvc" title="철학 ${f.thesis<0?'—':f.thesis.toFixed(1)} · 미확인 축을 0 / 1로 둔 범위 ${esc(rangeTxt(o))} · 칩: ${esc(cv?cv.lab+' · '+cv.why:'—')}"><div class="c1"><b class="cvn cu">${f.thesis<0?'—':Math.round(f.thesis)}</b><span class="cvbar"><i style="--w:${f.thesis<0?0:Math.max(0,Math.min(100,f.thesis))}%"></i></span>${cvTag(cv)}</div></td>
     ${accessCell(o)}
     <td class="axc"><span class="axs" title="확인 ${e?e.conf:0}/9">${ax}</span><b class="evbadge ${e&&e.thin?'thin':''}">${e?e.conf:0}</b></td></tr>`;
}
const BAND_DESC={top:'코어 · 확인 2/9 이상 · 점수 80 이상',more:'궤도 · 확인 2/9 이상 · 점수 55~79 · 근거가 쌓이면 코어',wait:'관찰 · 확인 1/9 이하 · 점수 55 미만 · 0점이 아니라 아직 얇음'};
function rTable(){
  const B=rankBands(ranked);
  const tf=o=>{if(rstate.tier==='all')return true;const t=portTier(o);return !!t&&((t.tiers&&t.tiers.includes(rstate.tier))||t.id===rstate.tier)};
  const NC=10;
  const bandRows=(id,list,groups)=>{
    if(rstate.lane!=='all'&&rstate.lane!==id)return '';
    const rowOf=o=>rankRowHTML(o,id!=='wait');
    let n=0,chunks=[];
    if(rstate.sort||!groups){
      const L=sortRows(list.filter(tf));n=L.length;if(n)chunks=[{gap:false,rows:L}];
    }else{
      groups.forEach(g=>{const L=g.rows.filter(tf);if(!L.length)return;chunks.push({gap:!!chunks.length,rows:L});n+=L.length});
    }
    if(!n)return '';
    const flat=chunks.flatMap(c=>c.rows);
    /* 전체 보기 · 긴 구간만 앞 N곳. 구간 필터·선택이 접힌 곳이면 펼침 */
    const cap=rstate.lane==='all'&&BAND_PREVIEW[id]!=null?BAND_PREVIEW[id]:Infinity;
    const wantPrev=flat.length>cap;
    const opened=id==='more'?rstate.moreOpen:id==='wait'?rstate.waitOpen:true;
    const open=!wantPrev||opened||flat.some(o=>o.id===rstate.sel);
    let rows='';
    if(id==='wait'&&ECO_ADDED.length&&!wantPrev){
      /* 관찰 노드 기본 접기(평가 대기 접기). 위성 미리보기를 쓸 때는 아래 공통 경로 */
      const fold=new Set(ECO_ADDED),base=flat.filter(o=>!fold.has(o.id)),hid=flat.filter(o=>fold.has(o.id));
      const ecoOpen=hid.length&&(rstate.ecoOpen||hid.some(o=>o.id===rstate.sel));
      rows=base.map(o=>rankRowHTML(o,false)).join('');
      if(hid.length)rows+=`<tr class="rk-more"><td colspan="${NC}"><button type="button" class="eco-more" data-fold="eco" aria-expanded="${ecoOpen?'true':'false'}">관찰 ${hid.length}곳 ${ecoOpen?'접기':'더 보기'}</button></td></tr>`+(ecoOpen?hid.map(o=>rankRowHTML(o,false)).join(''):'');
    }else{
      let left=open?Infinity:cap;
      chunks.forEach(c=>{
        if(left<=0)return;
        const L=c.rows.slice(0,left);if(!L.length)return;
        if(c.gap&&rows)rows+=`<tr class="rk-gap" aria-hidden="true"><td colspan="${NC}"></td></tr>`;
        rows+=L.map(rowOf).join('');left-=L.length;
      });
      if(wantPrev){
        const lab=open?'접기':`더 보기 · 전체 ${n}곳`;
        rows+=`<tr class="rk-more"><td colspan="${NC}"><button type="button" class="rk-prev" data-band="${id}" aria-expanded="${open?'true':'false'}">${lab}</button></td></tr>`;
      }
    }
    return `<tr class="rk-div bd-${id}" title="${esc(BAND_DESC[id])}"><td colspan="${NC}"><span class="rk-div-l"><b>${BAND_LAB[id]}</b><i class="rk-cnt">${n}</i></span></td></tr>`+rows;
  };
  const body=bandRows('top',B.top,B.topG)+bandRows('more',B.more,B.moreG)+bandRows('wait',B.wait,null)
    ||`<tr class="rk-empty"><td colspan="${NC}">조건에 맞는 기업이 없습니다.</td></tr>`;
  const head=rHead([
    ['name','기업'],
    ['cat','섹터'],
    ['px','시세'],
    ['mcap','시총','','Yahoo 시가총액 · USD(한국·일본은 환율 환산) · 스냅샷/지연 시세'],
    ['tgt','적정','','Yahoo 애널리스트 평균 목표가 · 시세 대비 % · 저렴/적정/비쌈은 ±12% 기준 · 투자 권유 아님'],
    ['bar','점수','','점수 = 철학 × 증명 단계(0~100). 이 숫자로 순서를 잡고 구간을 나눠요(코어는 80 이상·확인 2/9 이상). 철학은 오른쪽 열'],
    ['gate','증명','','성장·재무·운영검증. 1축뿐이면 상한 70과 증명 얇음. 철학에 다시 더하지 않아요'],
    ['cv','철학','','틸 철학 = 독점·비밀·리더·시스템 중심 축 평균(0~100). 확인 1, 부분확인 0.5, 불리 0, 미확인은 평균에서 제외. 정부·산업 검증도 가중 5로 들어갑니다. 증명 단계를 곱하기 전 값 · 칩은 확신 단계'],
    ['net','네트워크 접근권','','핵심 8노드까지 거리의 백분위(0~100). 철학의 접근권 축에 이미 들어가 있어 이 열은 다시 더하지 않아요'],
    ['ax','확인 N/9','','철학 7칸 중 확인된 칸 수 · 정부 계약은 점수에서 빼요']
  ]);
  const h=`<colgroup><col class="c-nm"><col class="c-cat"><col class="c-px"><col class="c-mcap"><col class="c-tgt"><col class="c-bar"><col class="c-gate"><col class="c-cv"><col class="c-net"><col class="c-ax"></colgroup>`+head+'<tbody>'+body+'</tbody>';
  const tb=$('#rtbl'),first=new Map();
  if(!rstate.anim)$$('#rtbl tr.clk').forEach(r=>first.set(r.dataset.id,r.getBoundingClientRect().top));
  tb.innerHTML=h;
  tblBind();
  if(rstate.anim){motionRankIn();rstate.anim=false}
  else if(first.size&&!reduceMotion()){      /* 정렬이 바뀌면 행이 새 자리로 부드럽게 이동(FLIP) */
    $$('#rtbl tr.clk').forEach(r=>{const t0=first.get(r.dataset.id);if(t0==null)return;const dy=t0-r.getBoundingClientRect().top;
      if(Math.abs(dy)>1&&r.animate)r.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.22,.9,.28,1)'})});
  }
}
function weightsPanel(){
  const pc=portCounts(ranked);
  return `<div class="wp"><h4>틸 철학</h4>
   <p class="tl-note">순위는 피터 틸 철학입니다. 독점·비밀·리더·시스템이 크고, 정부 계약은 증명에만 씁니다. 유형 필터로 이 점수는 바뀌지 않습니다.</p>
   ${AX.map((a,i)=>`<div class="wrow" title="${esc(a.q)}"><span class="l">${CIR[i]} ${esc(a.s||a.n)}</span><span class="wbar" aria-hidden="true"><i style="--w:${(WT[a.k]/40)*100}%"></i></span><b>${WT[a.k]}</b></div>`).join('')}
   </div>
   <div class="wp port-wp"><h4>유형 분류 <em>핵심 기반 ${pc.anchor} · 성장 중 ${pc.build} · 숨은 후보 ${pc.secret}</em></h4>
   <ul class="port-rules">
    <li><b style="color:${PORT.anchor.color}">핵심 기반</b> · 이미 독점·시스템 위치가 굳은 핵심 기업</li>
    <li><b style="color:${PORT.build.color}">성장 중</b> · 새 질서를 만드는 중인 기업</li>
    <li><b style="color:${PORT.secret.color}">숨은 후보</b> · 시장이 아직 모르는 숨은 가설</li>
   </ul></div>`;
}
function applyWeightMode(mode){
  wMode='thiel';Object.assign(WT,W0);rSide();afterWeightChange();
}
function afterWeightChange(){
  invalidateScores();
  rTable();
  syncSide();
  renderPortfolio();
  if(state.sel&&!state.sel.isHub)renderDrawer();
}
function bindRankWeightUI(){}
function rSide(){
  const box=$('#rfoot');
  const o=rstate.sel?nid[rstate.sel]:null;
  if(o&&!o.isHub){
    box.innerHTML=companyPanel(o)+upActs('pe')+`<details class="rk-wdet"><summary>틸 철학 · 유형</summary>${weightsPanel()}</details>`;
    const gn=$('#pe-net'),gc=$('#pe-clr'),gp=$('#pe-px');
    if(gn)gn.onclick=()=>goNode(o.id);
    if(gc)gc.onclick=()=>{rstate.sel=null;rTable();rSide()};
    if(gp)gp.onclick=()=>refreshLivePrices();
  }else{
    box.innerHTML=`<p class="rk-hint">행을 선택하면 연결·철학·증명·확신 단계가 열립니다.</p>${weightsPanel()}`;
  }
  bindRankWeightUI();
}
rTools();rTable();rSide();
syncLivePill();
refreshLivePrices();
setInterval(()=>{if(document.visibilityState==='visible')refreshLivePrices()},5*60*1000);

/* ---------- 포트폴리오 화면 (묶음 식은 위 PF_* · buildPortfolio) ---------- */
/* 국방 계약 근거: 기업의 정부 매출 설명(gov)에 군·국방 발주처나 프로그램이 적힌 곳. 새로 만든 판정이 아니라 이미 적힌 글에서 읽는다 */
const DEF_RE=/(육군|해군|공군|우주군|해병|국방부 ESI|Golden Dome|CDAO|ONR|STRATFI|DARPA|IDIQ|방산|국방 계약)/;
function defenseLine(o){const g=String(o.gov||''),m=g.match(DEF_RE);return m?g.slice(0,110):null}
const PF_TONE={anchor:'var(--p-acc)',build:'color-mix(in oklab,var(--p-acc) 55%,var(--panel))',secret:'color-mix(in oklab,var(--p-acc) 28%,var(--panel))'};
function pfStackBar(picks,budget,byB){
  if(!picks.length)return '<div class="pf-none">배분할 종목이 없어요</div>';
  const tot=budget||picks.reduce((s,p)=>s+p.dollars,0)||1;
  const cells=PF_ORDER.map(t=>{
    const pc=byB[t]/tot*100;
    const showLbl=pc>=1;
    const flex=pc>0?Math.max(pc,3):0;
    const lbl=showLbl?`<span class="pf-stack-lbl"><b>${PF_BOOK[t].lab}</b><em class="cu">${pc.toFixed(0)}%</em></span>`:'';
    const zero=pc<=0?' pf-stack-zero':'';
    return `<div class="pf-stack-cell pf-stack-${t}${zero}" data-t="${t}" style="flex:${flex.toFixed(2)} 1 0;min-width:${pc>0?'0':'0'}" title="${esc(PF_BOOK[t].lab)} ${pc.toFixed(0)}%">${pc>0?`<i class="pf-stack-fill" style="--c:${PF_TONE[PF_BOOK[t].tone]}"></i>`:''}${lbl}</div>`;
  }).join('');
  return `<div class="pf-alloc" role="img" aria-label="코어·성장·옵션 배분"><div class="pf-stack-row">${cells}</div></div>`;
}
function pfHoldRow(p){
  const o=p.o,nm=esc(o.name.replace(/ \(.*\)/,'')),tk=esc((o.tk||'').replace(/ ·.*/,''));
  const v=p.sc!=null?Math.round(p.sc):null;
  const pr=p.pr&&p.pr.v!=null?Math.round(p.pr.v):null;
  const why=p.pr&&p.pr.commercialProof&&p.pr.commercialProof.why?String(p.pr.commercialProof.why).slice(0,72):'';
  const up=pfNumUp(o);
  const pxq=qaPxFlags(o),mcc=mcapCell(o);
  const tipPx=(o.p&&o.p.live?'시세(Yahoo·지연)':'스냅샷')+' · '+(o.p&&o.p.date||'')+(pxq.length?' · '+pxq.join(' · '):'');
  const lk=!!(pfState.locks[o.id]&&pfState.locks[o.id].locked);
  const lkBtn=`<button type="button" class="pf-hold-lock${lk?' on':''}" data-lock="${o.id}" aria-pressed="${lk?'true':'false'}" title="${lk?'고정됨 · 비중·구간 유지':'비중·구간 고정'}">${lk?'고정됨':'고정'}</button>`;
  const tip=`${nm} · 점수 ${v==null?'—':v} · 증명 ${pr==null?'—':pr}${why?' · '+esc(why):''}`;
  const sh=p.shares!=null?+p.shares:0;
  const shLab=sh>0?`${sh}주`:(p.zeroWhy&&PF_ZERO_WHY[p.zeroWhy]?'0주 · '+PF_ZERO_WHY[p.zeroWhy]:(p.needOneShare?'0주 · 1주 필요':'0주'));
  const tipMc=mcc.tip;
  return `<article class="pf-hold${lk?' is-lock':''}" data-pid="${o.id}" data-id="${o.id}" role="button" tabindex="0" title="${tip}"><span class="pf-hold-mark">${markHTML(o,36)}</span><span class="pf-hold-id"><b>${nm}</b><em>${tk}</em></span><span class="pf-col pf-hold-last pf-last-col${pxq.length?' qa':''}" title="${esc(tipPx)}">${pfNumLast(o)}</span><span class="pf-col pf-hold-mcap pf-mcap-col${mcc.qa&&mcc.qa.length?' qa':''}" title="${esc(tipMc)}">${pfNumMcap(o)}</span><span class="pf-col pf-hold-tgt pf-tgt-col" title="Yahoo 애널리스트 평균">${pfNumTgt(o)}</span><span class="pf-col pf-hold-up ${up.cls}">${up.txt}</span><span class="pf-col pf-hold-w"><span class="pf-w-pct cu">${(p.pctTotal*100).toFixed(1)}%</span><small class="pf-w-amt">$${Math.round(p.dollars).toLocaleString('en-US')}</small><small class="pf-w-sh cu">${shLab}</small></span>${lkBtn}</article>`;
}
function renderPortfolio(fromInput){
  const shell=$('#pf-shell');if(!shell)return;
  const {budget,picks,leftoverCash}=buildPortfolio();
  const byB={top:0,more:0,wait:0};picks.forEach(p=>byB[p.bucket]+=p.dollars);
  const cashLine=leftoverCash>0?`<p class="pf-cash cu">여유 현금 $${Math.round(leftoverCash).toLocaleString('en-US')}</p>`:'';
  const held=pfHeldBack();
  const nLock=picks.filter(p=>p.locked).length;
  const stack=pfStackBar(picks,budget,byB);
  const tierBlocks=PF_ORDER.map(t=>{
    const ps=picks.filter(p=>p.bucket===t);
    const rows=ps.map(pfHoldRow).join('');
    const body=rows?`<div class="pf-tier-table">${PF_TIER_COLS}<div class="pf-tier-rows">${rows}</div></div>`:'<p class="pf-tier-empty">이 구간 종목 없음</p>';
    return `<section class="pf-tier pf-card" data-tier="${t}"><header class="pf-tier-hd"><h3>${PF_BOOK[t].lab}</h3><span class="pf-tier-meta">${ps.length}종</span></header>${body}</section>`;
  }).join('');
  const w=picks.map(p=>p.pctTotal).sort((a,b)=>b-a),top3=w.slice(0,3).reduce((s,x)=>s+x,0),top1=w[0]||0,hhi=w.reduce((s,x)=>s+x*x,0),eff=hhi?1/hhi:0;
  const word=top3<.45?'분산':top3<.65?'보통':'집중';
  const defPicks=picks.filter(p=>defenseLine(p.o)),defW=defPicks.reduce((s,p)=>s+p.pctTotal,0);
  const pool=CO.filter(o=>!o.isHub&&!isInstitution(o)&&!isObserve(o));
  const defPool=pool.filter(o=>defenseLine(o));
  const mk={us:0,kr:0,jp:0,other:0};pool.forEach(o=>{const px=String(o.px||'');if(isUsMarketCo(o))mk.us++;else if(/\.KS$/i.test(px))mk.kr++;else if(/\.T$/i.test(px))mk.jp++;else mk.other++});
  const skip=held.length?`<p class="pf-more-line">넣지 않음 · ${held.map(h=>esc(h.o.name.replace(/ \(.*\)/,''))+' · '+esc(h.why)).join(' · ')}</p>`:'';
  shell.innerHTML=`<header class="pf-top"><div><h2 class="pf-title">포트폴리오</h2><p class="pf-lead">${picks.length}종목${nLock?` · 고정 ${nLock}`:''}</p></div><label class="pf-bud">예산 <span>$</span><input type="number" id="pf-bud" min="0" step="500" value="${budget}" inputmode="decimal"></label></header>
  ${stack}${cashLine}
  <div class="pf-board">${tierBlocks}</div>
  <details class="pf-more"><summary>자세히</summary><div class="pf-more-in">
    <dl class="pf-stats"><div><dt>집중</dt><dd><b class="cu">${(top3*100).toFixed(0)}%</b> 상위 3종 · ${word} · 1위 ${(top1*100).toFixed(0)}% · 실효 ${eff.toFixed(1)}</dd></div>
    <div><dt>방산</dt><dd><b class="cu">${(defW*100).toFixed(0)}%</b> 비중 · ${defPicks.length}/${picks.length}종 · 풀 ${defPool.length}곳</dd></div>
    <div><dt>시장</dt><dd>미국 ${mk.us} · 한국 ${mk.kr} · 일본 ${mk.jp} · 기타 ${mk.other} <span class="pf-more-sub">(풀 ${pool.length}곳)</span></dd></div></dl>
    ${skip}
    <p class="pf-more-line">옵션 넣는 법 · 미국 상장만 · 점수 30+ · 비판·대립 제외 · 유일성(비밀·숨은 준비·선점) · 현금 runway 약 2년 이상(또는 영업현금 흑자) · 희석 과하지 않음 · 18개월 안 촉매 · 증명 약해도 됨(계약·실증·데모). runway·촉매 숫자는 SEC·공시 스냅샷.</p>
    <p class="pf-foot">한 종목 ${Math.round(PF_CAP*100)}% 상한 · 옵션 한 종목 ${Math.round(PF_OPT_CAP*100)}% · 적정은 Yahoo 애널리스트 평균 · 투자 권유 아님</p></div></details>`;
  $('#pf-bud').onchange=$('#pf-bud').oninput=()=>{pfState.budget=+($('#pf-bud').value)||0;pfPersist();renderPortfolio($('#pf-bud'))};
  const hl=id=>{$$('#v-portfolio [data-pid]').forEach(e=>e.classList.toggle('pf-hl',e.dataset.pid===id));$$('#v-portfolio .pf-stack-cell').forEach(e=>e.classList.toggle('dim',!!id))};
  $$('#v-portfolio .pf-hold').forEach(r=>{r.onclick=e=>{if(e.target.closest('.pf-hold-lock'))return;goNode(r.dataset.id)};r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goNode(r.dataset.id)}};r.onmouseenter=()=>hl(r.dataset.id);r.onmouseleave=()=>hl(null)});
  $$('#v-portfolio .pf-hold-lock').forEach(b=>{b.onclick=e=>{e.stopPropagation();pfToggleLock(b.dataset.lock)}});
  if(fromInput){$('#v-portfolio').classList.remove('mo-in');const i=$('#pf-bud');i.focus();}else motionIn($('#v-portfolio'));
}
renderPortfolio();

/* ---------- 13F · 다섯 운용사 ---------- */
const GRP=themed(()=>({amazon:['Amazon',LT(C('n2'),K('#ffb454'))],power:['전력 유틸리티 5종',LT(C('acc'),K('#f0c257'))],energy:['에너지 (Vista, 아르헨티나 셰일)',LT(C('accs'),K('#5aa9ff'))],nuclear:['원전 (X-Energy)',LT(C('n3'),K('#2fd6c4'))]}));
const gcol=g=>GRP[g][1];
const gfill=g=>themeNow()==='light'?d3.interpolateRgb(gcol(g),'#ffffff')(.55):gcol(g);
const shade=(d,i)=>d3.color(gfill(d.data.g)).brighter((i%5)*.12-.1).formatHex();
let f13Book='thielmacro';
const FBOOKS=[
 {id:'thielmacro',node:'thielmacro',name:'Thiel Macro',ev:'13F 원문',meta:'8종목 · $419M',sub:'2026 Q2 · 제출 2026-08-14 · 기준 2026-06-30'},
 {id:'ff',node:'ff',name:'Founders Fund',ev:'13F 일부 · 라운드',meta:'확인한 라운드',sub:'제출된 13F는 Growth II의 SpaceX뿐'},
 {id:'a16z',node:'a16z',name:'a16z',ev:'포트폴리오 · 공시',meta:'목록·라운드·공시',sub:'운용사 하나의 13F가 아닙니다'},
 {id:'e8vc',node:'e8vc',name:'8VC',ev:'포트폴리오 · 후원',meta:'확인 3곳',sub:'Anduril·Saronic(8vc.com) · Erebor 후원 보도'},
 {id:'baillie',node:'baillie',name:'Baillie Gifford',ev:'13G · 13F 부분',meta:'Cloudflare 4.6%',sub:'Cloudflare 13G만 원문. 13F 세 종목은 2차 집계'}
];
const OVL=[
 {id:'spacex',c:{ff:'y',a16z:'y',baillie:'p'}},
 {id:'erebor',c:{ff:'y',a16z:'y',e8vc:'y'}},
 {id:'anduril',c:{ff:'y',a16z:'y',e8vc:'y'}},
 {id:'hadrian',c:{ff:'p',a16z:'y'}},
 {id:'amazon',c:{thielmacro:'y',baillie:'p'},ex:true},
 {id:'crusoe',c:{ff:'y'}},
 {id:'scale',c:{ff:'y'}},
 {id:'hims',c:{ff:'y'}},
 {id:'neuralink',c:{ff:'y'}},
 {id:'boring',c:{ff:'y'}},
 {id:'polymarket',c:{ff:'y'}},
 {id:'varda',c:{ff:'y'}},
 {id:'generalmatter',c:{ff:'y'}},
 {id:'armada',c:{ff:'y'}},
 {id:'nominal',c:{ff:'y'}},
 {id:'method',c:{a16z:'y'}},
 {id:'saronic',c:{a16z:'y',e8vc:'y'}},
 {id:'naut',c:{a16z:'y'}},
 {id:'coinbase',c:{a16z:'y'}},
 {id:'openai',c:{a16z:'p'}},
 {id:'nvidia',c:{baillie:'p'}},
 {id:'net',c:{baillie:'y'}},
 {id:'xe',c:{thielmacro:'y'}}
];
const ovHits=r=>Object.values(r.c).length;
const OVORD=['spacex','erebor','anduril','hadrian','amazon'];
OVL.sort((a,b)=>ovHits(b)-ovHits(a)||(OVORD.indexOf(a.id)<0?99:OVORD.indexOf(a.id))-(OVORD.indexOf(b.id)<0?99:OVORD.indexOf(b.id)));
const FLINES={
 ff:[
  ['spacex','y','SpaceX','2008 시리즈C 리드. 13G 5.5%(A주 427,306,025, 2026-08-14 제출, 기준 6/30)는 틸과 공동이에요. FF 단독 지분으로 \1않아요. FF II 2.3% · FF IV 1.0% · Lembas II 0.7% · FF III 0.5% · FF Growth II 0.3%.'],
  ['spacex','y','Growth II 13F','SpaceX A주 22,839,450주, 평가 $3.90B, 그 13F의 100%, 2026 Q2 신규. FF II~VII와 Growth Mgmt는 2026년 1·2분기 13F 미제출(사유 미확인). FF LP는 13F를 내지 않아요.'],
  ['anduril','y','Anduril','2025 시리즈G 리드.'],
  ['crusoe','y','Crusoe','시리즈D 리드.'],
  ['scale','y','Scale AI','시리즈F 참여.'],
  ['neuralink','y','Neuralink','시리즈D 리드.'],
  ['boring','y','Boring Company','시리즈C 참여.'],
  ['polymarket','y','Polymarket','시리즈B 리드.'],
  ['varda','y','Varda','인큐베이팅.'],
  ['generalmatter','y','General Matter','인큐베이팅.'],
  ['armada','y','Armada','Series B(2026-05) 기존 투자자 · 회사 블로그·CNBC. 라운드 공동리드(Overmatch·BlackRock·8090)는 아님.'],
  ['nominal','y','Nominal','Series B-2 $80M 리드(2026-03, 가치 $10억). Trae Stephens·Anduril 엔지니어링 인용(GlobeNewswire).'],
  ['hims','y','Hims & Hers','시리즈B(2018) 등 기관 투자. SEC 8-K 2020.'],
  ['erebor','y','Erebor','Founders Fund·8VC 후원. Business Insider 2025-07.'],
  ['hadrian','p','Hadrian','시리즈C 공동 리드는 2차 출처만 확인. 네트워크 선은 미확인(점선)으로 둡니다.']
 ],
 a16z:[
  ['anduril','y','Anduril','시리즈H(2026-05) 공동 리드. American Dynamism 투자 목록에도 있어요.'],
  ['spacex','y','SpaceX · xAI','xAI 시리즈B·C 참여 (x.ai).'],
  ['hadrian','y','Hadrian','a16z American Dynamism 투자 목록.'],
  ['saronic','y','Saronic','a16z American Dynamism 투자 목록.'],
  ['erebor','y','Erebor','투자 목록 등재. 신규 라운드는 협의 중 보도예요.'],
  ['naut','y','Nautilus','계열 펀드 6,263,235주 = 4.9%. 13D/A 2026-09-11(9/9 5% 아래로). 2026-04 DEF 14A 때는 13.9%.'],
  ['coinbase','y','Coinbase','2013년 $25M 투자. a16z 투자 목록.'],
  ['method','y','Method Security','Seed 리드 · Seed+Series A 합산 $26M(2025-11 PR Newswire·Axios). Cardinal Program은 Palantir(2026-09-10).'],
  ['openai','p','OpenAI','투자 목록에는 있으나 Musk 소송 상대라 연결은 부분확인으로 내렸습니다.'],
  [null,'n','Palantir','a16z 투자 목록에 없습니다. 빈 칸이며 보유 부재의 증명은 아닙니다.']
 ],
 e8vc:[
  ['anduril','y','Anduril','8vc.com/companies/anduril 포트폴리오.'],
  ['saronic','y','Saronic','8vc.com/companies/saronic · Fund IV.'],
  ['erebor','y','Erebor','Founders Fund·8VC 후원. Business Insider 2025-07, Reuters(FT 인용).'],
  [null,'n','그 밖','Overland AI 등 그래프에 없는 포트는 미수록.']
 ],
 baillie:[
  ['net','y','Cloudflare','Schedule 13G. Class A 14,598,594주, 표기 4.6%(Item 4(b) 4.55%). 제출 2026-07-24, 기준 2026-06-30. 단독 처분 14,598,594 · 단독 의결 9,125,643.'],
  ['spacex','p','SpaceX','13F-HR 0001088875-26-000057(제출 2026-08-06, 기준 2026-06-30)의 2차 집계 약 5,140만 주. SEC 원문 표는 이번 조회가 막혀 부분확인이에요.'],
  ['nvidia','p','NVIDIA','같은 13F의 2차 집계 41,888,806주. 부분확인.'],
  ['amazon','p','Amazon','같은 13F의 2차 집계 26,917,866주. 부분확인. Kuiper는 Starlink와 경쟁. 보유 사실만 기록.'],
  [null,'n','Tesla · Palantir · Hims','이 세 종목의 Baillie 보유는 미확인이에요.']
 ]
};
const THIEL_FACTS=[
 ['Founders Fund·틸 → SpaceX','5.5<small>%</small>','SpaceX A주 <b class="gold">427,306,025주</b> (13G, 2026-08-14 제출, 기준일 6/30). 단독 1,745만 주 · 공동 4.099억 주. 이 5.5%는 틸과 FF의 공동 지분이에요.','FF II 1.75억 주(2.3%) · FF IV 7,427만(1.0%) · Lembas II 5,297만(0.7%) · FF III 3,570만(0.5%) · FF Growth II 2,284만(0.3%). 9/28 종가 $145.47 기준 <b class="gold">약 $62.2B</b>(추정).'],
 ['FF Growth II 13F · SpaceX','$3.90<small>B</small>','A주 22,839,450주, 13F 100% 비중, 2026Q2 신규(1분기는 보유 0건).','FF 운용 주체 대부분(FF II~VII, Growth Mgmt)은 2026년 1·2분기 13F <b>미제출 · 사유 미확인</b>. FF LP 자체는 13F를 내지 않아요.'],
 ['Palantir 매도 (Form 4)','2.0<small>M주</small>','2026-03-04 제출(거래일 3/2): 틸 보유 법인 STS Holdings II가 <b class="gold">200만 주 매도</b> ($140.97~146.80).','2025-11-14 수립한 10b5-1 사전 매매계획에 따른 것. 매도 후 간접 보유 약 6,887만 주(Form 4 기재 합). 매도 금액 약 $2.8~2.9억은 단순 계산치.'],
 ['그 밖의 공시','—','Chemomab: Rivendell 2017-9가 2,263만 주(4.6%, 12/31), 5% 미만 하락. ETHZilla: FF Consumer Growth II·틸 <b>0%</b>(전량 정리). BitMine: 2026Q1 13F 0건 → 정리로 보이나 시점 <b>미확인</b>.','NVIDIA 13F(2026Q2)에는 SpaceX 1.228억 주(209.8억 달러, 신규), Coherent 778만 주, Intel 47.3%가 잡힙니다. 13F 한계: 비상장(Anduril·Crusoe) 제외, 분기 말 기준·최대 45일 지연.']
];
const stTag=s=>s==='y'?'<span class="tag ok">확인</span>':s==='p'?'<span class="tag gold">부분</span>':'<span class="tag unv">미확인</span>';
function paintBooks(){
  $$('#fbooks .fbook').forEach(b=>b.classList.toggle('on',b.dataset.book===f13Book));
  $$('#fov th[data-book]').forEach(b=>b.classList.toggle('on',b.dataset.book===f13Book));
}
function renderMatrix(){
  const head='<th class="co">회사</th>'+FBOOKS.map(b=>`<th data-book="${b.id}">${esc(b.name.replace('Founders Fund','FF').replace('Baillie Gifford','Baillie').replace('Thiel Macro','Thiel'))}</th>`).join('')+'<th>겹침</th>';
  const body=OVL.map(r=>{
    const n=nid[r.id];
    const cells=FBOOKS.map(b=>{const s=r.c[b.id]||'n';return `<td><i class="ovm ${s}" title="${s==='y'?'확인':s==='p'?'부분확인':'원문 미확인'}"></i></td>`}).join('');
    return `<tr class="clk" data-id="${r.id}"><td class="co"><b>${esc(n?n.name.replace(/ \(.*\)$/,''):r.id)}</b>${r.ex?' <span class="tag ex">제외</span>':''}</td>${cells}<td class="hits">${ovHits(r)}</td></tr>`;
  }).join('');
  $('#fov').innerHTML=`<table class="ovt"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  $$('#fov tr.clk').forEach(tr=>tr.onclick=()=>goNode(tr.dataset.id));
  $$('#fov th[data-book]').forEach(th=>th.onclick=()=>{f13Book=th.dataset.book;paintBooks();renderBook()});
}
function buildTreemap(){
  const box=$('#tmap');if(!box)return;
  const Wd=372,Hd=232,root=d3.hierarchy({children:F13}).sum(d=>d.v).sort((a,b)=>b.value-a.value);
  d3.treemap().size([Wd,Hd]).paddingInner(3).round(true)(root);
  const tot=root.value;
  const svgS=d3.select(box).append('svg').attr('viewBox',`0 0 ${Wd} ${Hd}`).attr('role','img').attr('aria-label','Thiel Macro 13F 트리맵');
  const g=svgS.selectAll('g.tl').data(root.leaves()).join('g').attr('class','tl').attr('transform',d=>`translate(${d.x0},${d.y0})`).style('cursor','pointer');
  g.append('title').text(d=>`${d.data.n} · $${d.data.v.toFixed(2)}M · ${d.data.p}% · 직전 분기 0 → 신규`);
  g.append('rect').attr('rx',5).attr('width',d=>d.x1-d.x0).attr('height',d=>d.y1-d.y0).attr('fill',(d,i)=>shade({data:d.data},i)).attr('fill-opacity',.95).attr('stroke',KB('#0b0f16')).attr('stroke-width',1);
  g.each(function(d){const w=d.x1-d.x0,h=d.y1-d.y0,s=d3.select(this);
    if(w>46&&h>34){s.append('text').attr('class','tt').attr('x',8).attr('y',20).text(d.data.t);
      s.append('text').attr('class','tp').attr('x',8).attr('y',36).text(d.data.p+'%');
      if(h>52&&w>80)s.append('text').attr('class','tn').attr('x',8).attr('y',h-9).text('$'+d.data.v.toFixed(1)+'M');
      s.append('path').attr('class','tar').attr('d','M0,5L5,-4L10,5Z').attr('transform',`translate(${w-18},${18})`);
      s.append('text').attr('class','tnw').attr('x',w-8).attr('y',h>52?h-9:32).attr('text-anchor','end').text('신규');
    }else if(w>24&&h>16){s.append('text').attr('class','tt').style('font-size','9px').attr('x',w/2).attr('y',h/2+3).attr('text-anchor','middle').text(d.data.t)}
  });
  g.on('click',(e,d)=>{if(d.data.t==='AMZN')goNode('amazon');if(d.data.t==='XE')goNode('xe')});
  const gs=Object.keys(GRP).map(k=>({k,v:d3.sum(F13.filter(f=>f.g===k),f=>f.v)}));
  const ep=d3.sum(F13.filter(f=>f.g!=='amazon'),f=>f.v)/tot*100;
  box.insertAdjacentHTML('beforeend',`<div class="stk" title="자산군 비중">${gs.map(x=>`<i style="flex:${x.v};background:${gfill(x.k)}" title="${GRP[x.k][0]} ${(x.v/tot*100).toFixed(1)}%"><b>${(x.v/tot*100).toFixed(0)}%</b></i>`).join('')}</div><div class="tmlg"><span class="tag">$${tot.toFixed(1)}M</span></div>`);
  $('#grp').innerHTML=gs.map(x=>`<div style="--c:${gcol(x.k)}"><i></i><span>${GRP[x.k][0]}</span><b>${(x.v/tot*100).toFixed(1)}%</b></div>`).join('');
  $('#hold').innerHTML=`<thead><tr><th>종목</th><th style="text-align:right">주식 수</th><th style="text-align:right">평가액(6/30)</th><th style="text-align:right">비중</th><th>변동</th></tr></thead><tbody>`+F13.map((f,i)=>{const nd=f.t==='AMZN'?'amazon':f.t==='XE'?'xe':'';return `<tr data-t="${f.t}" class="${nd?'clk':''}" ${nd?`data-id="${nd}"`:''}><td><span class="sw" style="--c:${shade({data:f},i)}"></span><b>${f.t}</b> <span style="color:var(--tx3)">${f.n}</span></td><td class="n" style="text-align:right">${f.sh.toLocaleString('en-US')}</td><td class="n" style="text-align:right;color:var(--tx)">$${f.v.toFixed(2)}M</td><td class="n" style="text-align:right">${f.p}%</td><td><span class="tag ok">신규</span></td></tr>`}).join('')+`<tr><td><b>합계</b></td><td></td><td class="n" style="text-align:right;color:var(--gold);font-weight:700">$418.67M</td><td class="n" style="text-align:right">100%</td><td></td></tr></tbody>`;
  $$('#hold tr.clk').forEach(r=>r.onclick=()=>goNode(r.dataset.id));
}
function bookHead(b){
  const go=b.node?`<button class="link-btn" data-id="${b.node}">네트워크 →</button>`:'';
  return `<div class="ph sm slim"><h3>${esc(b.name)}</h3><p class="vmeta">${esc(b.meta)}</p>${go}</div>`;
}
function renderBook(){
  const b=FBOOKS.find(x=>x.id===f13Book)||FBOOKS[0];
  paintBooks();
  if(b.id==='thielmacro'){
    $('#fdetail').innerHTML=bookHead(b)+`<div class="fb"><div class="tmap" id="tmap"></div><div class="grp" id="grp"></div><div class="tscroll" style="flex:none;max-height:280px"><table class="tbl sm hold" id="hold"></table></div><div class="facts" id="facts">${THIEL_FACTS.map(f=>`<div class="fact"><div class="k">${f[0]}</div><div class="big">${f[1]}</div><p>${f[2]}</p></div>`).join('')}</div></div>`;
    buildTreemap();
  }else{
    const rows=(FLINES[b.id]||[]).map(r=>`<button class="f-line" ${r[0]?`data-id="${r[0]}"`:''}>${stTag(r[1])}<span><b>${esc(r[2])}</b><br>${r[3]}</span></button>`).join('');
    $('#fdetail').innerHTML=bookHead(b)+`<div class="fb"><div class="f-lines">${rows}</div></div>`;
  }
  $$('#fdetail [data-id]').forEach(el=>el.onclick=()=>goNode(el.dataset.id));
}
$('#fbooks').innerHTML=FBOOKS.map(b=>`<button type="button" class="fbook${b.id===f13Book?' on':''}" data-book="${b.id}" title="${esc(b.sub)}"><span class="nm">${esc(b.name)}</span><span class="meta">${esc(b.meta)}</span></button>`).join('');
$$('#fbooks .fbook').forEach(btn=>btn.onclick=()=>{f13Book=btn.dataset.book;renderBook()});
renderMatrix();
renderBook();

/* 선점 후보 카드 · 점수식은 leapGate 옆 */
/* X 붐 관찰(리서치 스냅샷). 점수 아님. research/x_network.json signals */
const XBUZZ={naut:{label:'$NAUT X 7일 493·피크189',src:'alc2022+X counts 2026-10-02'}};
function clinicalObs(id){
  const c=typeof CLINICAL_AUTO!=='undefined'&&CLINICAL_AUTO.byId&&CLINICAL_AUTO.byId[id];
  return c&&c.label?c:null;
}
function fogWatchPool(){
  /* 미발견 덱: Fog 티어 전체(바이오 + Armada/Method/Nominal/VERI 등). leap 본순위 제외. */
  return CO.filter(o=>{
    if(o.isHub)return false;
    const t=discoveryTier(o);
    return t&&t.id==='fog';
  }).map(o=>{
    const last=usdLast(o);
    const dd=o.p&&o.p.dd52!=null?o.p.dd52:(o.dd!=null?o.dd:null);
    const bits=[];
    const disc=discoveryTier(o);
    if(disc)bits.push(disc.why||disc.lab);
    if(isBioObs(o))bits.push('바이오');
    if(dd!=null)bits.push('52주 '+(dd>0?'+':'')+dd+'%');
    if(last!=null)bits.push('$'+((last<10)?last.toFixed(2):String(Math.round(last*100)/100)));
    const Pk=(typeof PARA!=='undefined'&&PARA[o.id]||{}).k;
    if(Pk==='early')bits.push('초기 단계');
    if(XBUZZ[o.id])bits.push(XBUZZ[o.id].label);
    const ct=clinicalObs(o.id);
    if(ct)bits.push(ct.label);
    if(o.sc==null||o.st==='none')bits.push('점수 미산정');
    return {o,last,dd,bio:isBioObs(o),why:bits.join(' · '),buzz:XBUZZ[o.id]||null,clinical:ct,disc};
  }).sort((a,b)=>(b.bio?1:0)-(a.bio?1:0)||(a.dd??0)-(b.dd??0)||(a.last??9e9)-(b.last??9e9));
}
function renderLeap(){
  const box=$('#dh-leap');if(!box)return;
  const rows=leapPool();
  /* 검증 n = leap_events out-of-sample 건수(고정). 수익률은 아직 증명하지 않음. */
  const leapNote='검증 21건 · 선행 공시만 · 수익률 미증명';
  box.innerHTML=`<div class="dh-leap-h"><span>선점 후보</span><small>${rows.length}곳</small></div><p class="dh-leap-note">${esc(leapNote)}</p>`+rows.map(({o,f,c5,why,sc,disc,cv,g,track},i)=>{
    const last=usdLast(o);
    const px=last!=null?(last<10?last.toFixed(2):String(Math.round(last*100)/100)):'—';
    const phil=f&&f.thesis>=0?Math.round(f.thesis):'—';
    const net=f&&f.net!=null?Math.round(f.net):'—';
    const rk=i+1;
    const top=rk<=3?' hot':'';
    const tr=track==='lead'?'선행':track==='layer'?'층':track==='both'?'층·연결':'연결';
    const ld=leapLeadOk(o);
    const lead=ld?`<i class="est ${ld.st==='확인'?'ok':ld.st==='부분확인'?'part':'unv'}" title="${esc(ld.t||'')}">${esc(ld.st)}</i>`:'';
    const tipBits=[o.name,'#'+rk,why,cv?cv.lab:null,disc&&disc.lab,c5&&c5.kind==='near'?'유력':null].filter(Boolean);
    return `<div class="t3 leap${top}" data-id="${o.id}" data-track="${esc(track||'')}" title="${esc(tipBits.join(' · '))}">
     <div class="rk-num">${rk}</div>
     <div class="hd">
      <div class="hd-main">
       <div class="cn">${markHTML(o,26)}<span>${esc(o.name.replace(/ \(.*\)/,''))}</span></div>
       <div class="tags"><em class="eal-ty">${esc(tr)}</em>${lead}</div>
       <div class="sb">${esc(o.tk)}${last!=null?' · $'+px:''}${g?' · '+g.lab:''}</div>
      </div>
      <div class="tot" title="선점 신호">${Math.round(sc)}</div>
     </div>
     <div class="mets"><div><span title="피터 틸 철학">철학</span><b>${phil}</b></div><div><span title="네트워크 근접">연결</span><b>${net}</b></div><div><span>신호</span><b>${Math.round(sc)}</b></div></div></div>`;
  }).join('')||'<p class="sub">후보 없음</p>';
  $$('#dh-leap .t3').forEach(c=>c.onclick=()=>goNode(c.dataset.id));
}
function renderFogWatch(){
  const box=$('#dh-watch');if(!box)return;
  const rows=fogWatchPool();
  if(!rows.length){box.innerHTML='';return}
  box.innerHTML=`<div class="dh-leap-h"><span>미발견</span><small>${rows.length}</small></div>`+rows.map(({o,last,why,buzz,clinical,disc,bio})=>{
    const px=last!=null?(last<10?last.toFixed(2):String(Math.round(last*100)/100)):'—';
    const buzzTag=buzz?' <span class="tag" title="'+esc(buzz.src)+'">X붐</span>':'';
    const ctTag=clinical?' <span class="tag" title="'+esc(clinical.src||'')+'">임상</span>':'';
    const bioTag=bio?' <span class="tag bio">바이오</span>':'';
    const right=last!=null?'$'+px:(o.tk==='비상장'||!o.tk?'비상장':px);
    return `<div class="t3 watch" data-id="${o.id}" title="${esc(o.name)} · ${esc(why)}"><div class="rk-num muted">·</div>
     <div class="hd">
      <div class="hd-main">
       <div class="cn">${markHTML(o,24)}<span>${esc(o.name.replace(/ \(.*\)/,''))}</span></div>
       <div class="tags">${discTag(disc)}${bioTag}${buzzTag}${ctTag}</div>
       <div class="sb">${esc(o.tk||'비상장')}</div>
      </div>
      <div class="tot">${right}</div>
     </div></div>`;
  }).join('');
  $$('#dh-watch .t3').forEach(c=>c.onclick=()=>goNode(c.dataset.id));
}
renderLeap();
renderFogWatch();

/* ---------- 선점 맨 위: 지금 살펴볼 곳 (공시 문구만 옮김 · 점수·구간·순위에 쓰지 않음) ---------- */
const listName=o=>dispName(o).replace(/\s*\/.*$/,'').replace(/\s*\(.*$/,'').trim();
const ALERT_LAB={sold_out:'완판',supply_short:'공급 부족',price_up:'가격 인상'};
const stCls=st=>st==='확인'?'ok':st==='부분확인'?'part':'unv';
function alertsOf(id){return (typeof ECO_ALERT!=='undefined'&&ECO_ALERT[id])||[]}
function latestAlert(id){return alertsOf(id).slice().sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0)[0]||null}
function renderAlerts(){
  const box=$('#dh-alert');if(!box)return;
  const rows=(typeof ECO_ALERT==='undefined'?[]:Object.keys(ECO_ALERT)).map(id=>({o:nid[id],a:latestAlert(id)})).filter(r=>r.o&&r.a)
    .sort((x,y)=>x.a.date<y.a.date?1:x.a.date>y.a.date?-1:0);
  if(!rows.length){box.innerHTML='';return}
  box.innerHTML=`<div class="eal-h"><span>지금 살펴볼 곳</span><small>공시에 적힌 말을 옮긴 것 · 매수 신호 아님</small></div><div class="eal-g">`+rows.map(({o,a})=>{
    const nm=listName(o);
    return `<article class="eal" data-id="${o.id}"><div class="eal-hd"><button type="button" class="eal-n" title="${esc(nm)}">${markHTML(o,26)}<span>${esc(nm)}</span></button><em class="eal-ty">${esc(ALERT_LAB[a.type]||'')}</em></div>
     <p class="eal-t">${esc(a.text)}</p>
     <div class="eal-ft"><a class="vl" href="${esc(a.source_url)}" target="_blank" rel="noopener" title="${esc(a.source_url)}">${esc(HOST(a.source_url))}</a><i class="est ${stCls(a.st)}">${esc(a.st)}</i><time datetime="${esc(a.date)}">${esc(a.date)}</time></div></article>`;
  }).join('')+'</div>';
  $$('#dh-alert .eal').forEach(c=>c.onclick=e=>{if(e.target.closest('a'))return;goNode(c.dataset.id)});
}
renderAlerts();

/* ---------- 선점: 다음에 볼 공시 (CATALYSTS 종목×시점 · 표시 전용 · 점수·구간·순위와 무관) ---------- */
function renderCats(){
  const box=$('#dh-cat');if(!box)return;
  const rows=CATALYSTS.filter(c=>c.k!=='done').slice().sort((a,b)=>catWhenKey(a.when)-catWhenKey(b.when)||String(a.id||'').localeCompare(String(b.id||''),'ko')||String(a.t).localeCompare(String(b.t),'ko'));
  if(!rows.length){box.innerHTML='';return}
  const TAG={date:'확정일',plan:'예정',unv:'날짜 미확인',done:'결과'};
  box.innerHTML=`<div class="eal-h"><span>다음에 볼 공시</span><small>종목×시점 · 매수 신호 아님 · 점수 없음</small></div><div class="eal-g cat-g">`+rows.map(c=>{
    const o=catCo(c),nm=listName(o),id=catId(c);
    return `<article class="eal cat${o.noNode?' cat-nn':''}" data-id="${esc(id||'')}" title="${esc(c.n||'')}">
     <div class="eal-hd"><button type="button" class="eal-n" title="${esc(nm)}">${markHTML(o,26)}<span>${esc(nm)}</span></button><em class="eal-ty">${esc(TAG[c.k]||c.tag||'')}</em></div>
     <p class="eal-t"><b class="cat-when">${esc(c.col)}</b> ${esc(c.see||c.t)}</p>
     <div class="eal-ft"><span class="cat-ev">${esc(c.t)}</span><time datetime="${esc(c.when)}">${esc(c.when.replace(/^2026-/,''))}</time></div></article>`;
  }).join('')+'</div>';
  $$('#dh-cat .eal').forEach(c=>c.onclick=()=>catGo(c.dataset.id));
}
renderCats();

/* ---------- 선점: 관찰 카드 (OBS_NOTE 문구만 옮김 · 점수·구간·순위에 쓰지 않음) ---------- */
function renderObserve(){
  const box=$('#dh-obs');if(!box)return;
  /* 네트워크 노드가 아닌 관찰 회사(co)는 이름·시세만 가진 표시용 객체로 그린다. 점수·순위·구간 계산에는 들어가지 않는다 */
  const obsCo=(id,n)=>n&&n.co?{id,name:n.co.name,tk:n.co.tk,cat:CATS[n.co.cat]?n.co.cat:'hub',p:n.co.p||null,px:null,noNode:true}:null;
  const rows=(typeof OBS_NOTE==='undefined'?[]:Object.keys(OBS_NOTE)).map(id=>({o:nid[id]||obsCo(id,OBS_NOTE[id]),n:OBS_NOTE[id]})).filter(r=>r.o&&r.n);
  if(!rows.length){box.innerHTML='';return}
  const lk=(u,l,st)=>`<a class="vl" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(u)}">${esc(l||HOST(u))}</a><i class="est ${stCls(st)}">${esc(st)}</i>`;
  box.innerHTML=`<div class="dh-leap-h"><span>관찰</span><small>후보 아님 · 점수 없음 · 매수 신호 아님</small></div><div class="obs-g">`+rows.map(({o,n})=>{
    const nm=listName(o),last=usdLast(o),stk=n.stake||[],mx=stk.length?Math.max.apply(null,stk.map(x=>x.v)):1;
    const chg=n.run?Math.round((n.run.to/n.run.from-1)*100):null;
    const bars=stk.map((x,i)=>`<div class="obs-b"><span>${esc(x.l)}</span><div class="obs-bt"><i class="${i?'now':'was'}" style="width:${Math.round(x.v/mx*100)}%"></i></div><b>${x.v}%</b></div>`).join('');
    const mets=`<div class="obs-m">${last!=null?`<div><span>종가</span><b>$${last.toFixed(2)}</b></div>`:''}${chg!=null?`<div><span>${n.run.days}거래일</span><b>+${chg}%</b></div>`:''}${o.p&&o.p.dd52!=null?`<div><span>52주 고점 대비</span><b>${o.p.dd52}%</b></div>`:''}</div>`;
    const nx=n.next.map((x,i)=>`<li><b class="obs-no">${i+1}</b><div><p class="obs-t">${esc(x.t)}</p><p class="obs-now">${esc(x.now)}</p><p class="obs-l">${lk(x.src,'',x.st)}</p></div></li>`).join('');
    return `<article class="obs${o.noNode?' obs-nn':''}" data-id="${o.id}">
     <div class="obs-l1"><button type="button" class="eal-n" title="${esc(nm)}">${markHTML(o,30)}<span>${esc(nm)}</span></button>${o.noNode&&o.tk?`<small class="obs-tk">${esc(o.tk)}</small>`:''}<em class="eal-ty">${esc(n.tag)}</em></div>
     <p class="obs-ctx">${esc(n.ctx)}</p>
     ${bars?`<div class="obs-bars" aria-label="a16z 지분 변화">${bars}</div>`:''}${mets}
     <p class="obs-src">${n.srcs.map(x=>lk(x.u,x.l,x.st)).join(' ')}<time datetime="${esc(n.date)}">${esc(n.date)}</time></p>
     ${n.secret?`<div class="obs-sec"><h4>비밀 후보<em>가설</em><i class="est ${stCls(n.secret.st)}">${esc(n.secret.st)}</i></h4><p>${esc(n.secret.t)}</p><p class="obs-sc">출처 ${esc(n.secret.src)}</p></div>`:''}${hpMini(o.id)}
     <div class="obs-nx"><h4>다음에 볼 것</h4><ol>${nx}</ol></div></article>`;
  }).join('')+'</div>';
  $$('#dh-obs .obs').forEach(c=>c.onclick=e=>{if(e.target.closest('a'))return;if(nid[c.dataset.id])goNode(c.dataset.id)});
}
renderObserve();

/* ---------- 선점 안의 가치사슬 (표시 전용)
   층마다 선점 후보(leap 순위)와 질서(증명 통과 + 돈이 오간 단계)를 같이 본다.
   철학 점수로 줄을 세우지 않는다. ---------- */
const ecoSel={id:null};
const ecoFilt={v:'all'};
const ECO_ST={ok:'확인',part:'부분확인',unv:'미확인'};
/* 상태는 점이 아니라 칩의 진하기로: 확인·부분확인 = 보통, 미확인 = 옅게. 확인 2칸 이상 = 확인 · 1칸 또는 부분확인 있음 = 부분확인 · 그 밖 = 미확인 (랭킹 '확인 N/9'과 같은 값) */
function ecoState(o){
  let e=null;try{e=evInfo(o)}catch(_e){e=null}
  const c=e?e.conf:0,p=e?e.part:0;
  return {k:c>=2?'ok':(c>=1||p>=1)?'part':'unv',conf:c};
}
/* 랭킹 표의 철학 점수와 같은 값(축 가중 평균, 반올림). 평가 대기·관찰 회사는 null. 선점 층 칩에는 쓰지 않는다 */
function shownScore(o){const f=finalScore(o);return f&&!isObserve(o)&&f.philosophy>=0?Math.round(f.philosophy):null}
/* 질서: 비판이 확정되지 않았고, 증명을 통과했으며, 돈이 오간 단계(양산·수주·산업) */
function ecoPaid(o){
  if(!o||o.isHub)return false;
  const sm=secretMeta(o.id);
  if(sm.kind==='critique'||sm.claim==='불리')return false;
  const g=proofGateOf(o);
  if(!g||g.id!=='PASS')return false;
  const pr=proofScore(o);
  const stage=pr&&pr.commercialProof&&pr.commercialProof.stage;
  return stage==='por'||stage==='award'||stage==='ind';
}
function ecoPlace(o){
  if(!o)return 'seat';
  if(leapPool().some(x=>x.o.id===o.id))return 'leap';
  if(ecoPaid(o))return 'order';
  return 'seat';
}
function ecoBoard(){
  const rk={},why={};
  leapPool().forEach((x,i)=>{rk[x.o.id]=i+1;why[x.o.id]=x.why});
  return {rk,why};
}
function ecoMembers(layerKey,board){
  const ids=Object.keys(ECO_TAG).filter(id=>ECO_TAG[id].l===layerKey&&nid[id]&&!nid[id].isHub);
  const info=id=>{
    const o=nid[id],s=ecoState(o),rank=board.rk[id]||0,order=!rank&&ecoPaid(o);
    return {id,o,s,role:rank?'leap':order?'order':'seat',rk:rank,order,why:board.why[id]||'',i:ids.indexOf(id)};
  };
  return ids.map(info).sort((a,b)=>(a.rk||99)-(b.rk||99)||(b.order?1:0)-(a.order?1:0)||a.i-b.i);
}
function ecoShow(m){
  if(ecoFilt.v==='leap')return m.role==='leap';
  if(ecoFilt.v==='order')return m.role==='order';
  return true;
}
function ecoChip(m){
  const o=m.o,nm=listName(o),role=m.role||'seat';
  const lab=role==='leap'?'선점 '+m.rk:role==='order'?'질서':role==='customer'?'고객':'';
  const al=latestAlert(o.id);
  const tip=[nm,ECO_ST[m.s.k],lab,m.why,al?(ALERT_LAB[al.type]||''):''].filter(Boolean).join(' · ');
  return `<button type="button" class="eco-co ${role}${m.s.k==='unv'?' unv':''}${o.id===ecoSel.id?' on':''}" data-id="${o.id}" data-role="${role}" data-rk="${m.rk||''}" title="${esc(tip)}" aria-label="${esc(tip)}">${markHTML(o,24)}<span class="eco-n">${esc(nm)}</span>${lab?`<em class="eco-role">${esc(lab)}</em>`:''}</button>`;
}
function ecoSignal(k){
  const g=typeof ECO_SIGNAL!=='undefined'?ECO_SIGNAL[k]:null;
  if(!g||!g.text)return `<p class="eco-sig"><i class="est unv">최근 신호 미확인</i></p>`;
  const link=g.src&&/^https?:/.test(g.src)?`<a class="vl" href="${esc(g.src)}" target="_blank" rel="noopener" title="${esc(g.src)}">${esc(HOST(g.src))}</a>`:'';
  return `<p class="eco-sig"><span>${esc(g.text)}</span>${link}<i class="est ${stCls(g.st)}">${esc(g.st||'미확인')}</i></p>`;
}
function renderEco(){
  const box=$('#eco-scroll');if(!box)return;
  const view=box.closest('.view');
  const top=view?view.scrollTop:0;
  const board=ecoBoard();
  $$('#dh-filt button').forEach(b=>b.classList.toggle('on',b.dataset.f===ecoFilt.v));
  const bands=ECO_LAYERS.map(L=>{
    const all=ecoMembers(L.k,board);
    const mem=all.filter(ecoShow);
    const nL=all.filter(x=>x.role==='leap').length,nO=all.filter(x=>x.role==='order').length;
    const ct=[nL?`선점 ${nL}`:'',nO?`질서 ${nO}`:''].filter(Boolean).join(' · ');
    return `<section class="eco-band" data-k="${L.k}">
     <h3 title="${esc(L.d)}">${esc(L.n)}${ct?`<small class="eco-ct">${esc(ct)}</small>`:''}</h3>${ecoSignal(L.k)}
     <div class="eco-row">${mem.length?mem.map(ecoChip).join(''):'<p class="eco-empty">이 층에 해당하는 회사가 없습니다.</p>'}</div></section>`;
  }).join('');
  const cu=Object.keys(ECO_TAG).filter(id=>ECO_TAG[id].role==='customer'&&nid[id]).map(id=>({id,o:nid[id],s:ecoState(nid[id]),role:'customer'}));
  const cust=ecoFilt.v==='all'&&cu.length?`<section class="eco-band eco-cust"><h3>고객</h3><div class="eco-row">${cu.map(ecoChip).join('')}</div></section>`:'';
  box.innerHTML=bands+cust;
  if(view)view.scrollTop=top;
  const open=id=>{
    ecoSel.id=id&&id===ecoSel.id?null:id;
    $$('#eco-scroll .eco-co').forEach(x=>x.classList.toggle('on',x.dataset.id===ecoSel.id));
    ecoSide();
    if(ecoSel.id&&innerWidth<=1100){const s=$('#eco-side');if(s)s.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
  };
  $$('#eco-scroll .eco-co').forEach(b=>b.onclick=()=>open(b.dataset.id));
  ecoSide();
}
$$('#dh-filt button').forEach(b=>b.onclick=()=>{ecoFilt.v=b.dataset.f;renderEco()});
function ecoSide(){
  const box=$('#eco-side');if(!box)return;
  const o=ecoSel.id?nid[ecoSel.id]:null;
  if(!o){box.innerHTML='<p class="rk-hint">회사를 누르면 근거가 열립니다.</p>';return}
  box.innerHTML=companyPanel(o)+upActs('eco-pe');
  const gn=$('#eco-pe-net'),gc=$('#eco-pe-clr'),gp=$('#eco-pe-px');
  if(gn)gn.onclick=()=>goNode(o.id);
  if(gc)gc.onclick=()=>{ecoSel.id=null;$$('#eco-scroll .eco-co').forEach(x=>x.classList.remove('on'));ecoSide()};
  if(gp)gp.onclick=()=>refreshLivePrices();
}

/* ---------- 선점맵: 위 leap 순위 × 최종 · 로고 ---------- */
function leapLogo(o){return logoOf(o)}
function buildScatter(){
  const box=$('#dhsc'),lgd=$('#dh-lgd'),dh=$('#dhdate');
  if(!box)return;
  const rows=leapPool().map((x,i)=>Object.assign({},x,{rk:i+1}));
  const pts=rows.map(({o,f,sc,rk,cv,g})=>{
    const thin=!!(evInfo(o)&&evInfo(o).thin);
    const conf=evInfo(o)?evInfo(o).conf:0;
    const usd=usdLast(o);
    const pxLab=usd!=null?('$'+((usd<10)?usd.toFixed(2):String(Math.round(usd*100)/100))):(o.p&&o.p.last!=null?(cur(o)+Number(o.p.last).toLocaleString('en-US')):'—');
    return {o,rk,sc,f,cv,g,y:f&&f.thesis>=0?f.thesis:0,thin,conf,logo:leapLogo(o),pxLab};
  });
  const asofLabel=(typeof AS_OF!=='undefined')?`코어 ${AS_OF.coreUS} · 바이오 ${AS_OF.bio}`:'';
  if(dh)dh.textContent=asofLabel;

  const n=Math.max(pts.length,1);
  const w=1100,h=520,m={l:56,r:48,t:36,b:56};
  const x=d3.scaleLinear().domain([0.5,n+0.5]).range([m.l,w-m.r]);
  const y=d3.scaleLinear().domain([0,100]).range([h-m.b,m.t]);
  let s=`<defs>
    <filter id="dhglow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    ${pts.map((p,i)=>{const r=p.rk<=3?22:18;return `<clipPath id="dhclip${i}"><circle cx="0" cy="0" r="${r-1.8}"/></clipPath>`;}).join('')}
  </defs>`;
  [0,25,50,75,100].forEach(v=>{
    s+=`<line x1="${m.l}" x2="${w-m.r}" y1="${y(v)}" y2="${y(v)}" class="sg${v===50?' mid':''}"/>`;
    s+=`<text x="${m.l-10}" y="${y(v)+4}" class="sx" text-anchor="end">${v}</text>`;
  });
  pts.forEach(p=>{
    s+=`<line x1="${x(p.rk)}" x2="${x(p.rk)}" y1="${m.t}" y2="${h-m.b}" class="sg v"/>`;
    s+=`<text x="${x(p.rk)}" y="${h-m.b+20}" class="sx" text-anchor="middle">#${p.rk}</text>`;
  });
  s+=`<text x="${(m.l+w-m.r)/2}" y="${h-8}" class="sa" text-anchor="middle">선점 순위 →</text>`;
  s+=`<text transform="translate(16,${(m.t+h-m.b)/2}) rotate(-90)" class="sa" text-anchor="middle">철학 →</text>`;

  pts.forEach((p,i)=>{
    const c=LT(nodeColor(p.o),catColor(p.o.cat)),R=p.rk<=3?22:18;
    const cx=x(p.rk),cy=y(p.y);
    const nm=({hd:'HD현대',hyundai:'현대차',skh:'SK하이닉스',leu:'Centrus',voyager:'Voyager',xe:'X-Energy',hii:'HII',rcat:'Red Cat',rotem:'현대로템',lgcns:'LG CNS',samsung:'삼성전자',ondas:'Ondas',nokia:'Nokia',tesla:'Tesla'}[p.o.id])
      ||p.o.name.replace(/ \(.*\)/,'').replace(/ Technologies| Energy| Aviation| Group| Biotechnology| Holdings| Huntington Ingalls/g,'').slice(0,12);
    const phil=p.f&&p.f.thesis>=0?Math.round(p.f.thesis):'—';
    const tip=`${esc(p.o.name)} · 선점 #${p.rk} · 철학 ${phil} · 신호 ${Math.round(p.sc)} · 연결 ${p.f&&p.f.net!=null?Math.round(p.f.net):'—'} · ${p.cv?p.cv.lab:''} · ${p.pxLab} · 확인 ${p.conf}/9${p.thin?' · 근거 부족':''}`;
    let mark='';
    if(p.logo){
      const a=p.logo.a||1; let iw=R*1.75,ih=iw/a; if(a<=1.35){iw=R*1.6;ih=R*1.6}
      mark=`<circle cx="0" cy="0" r="${R}" fill="${KB('#F4F6FA')}" stroke="${c}" stroke-width="${p.rk<=3?2.8:2}"${p.thin?' stroke-dasharray="3.5 2.5"':''}/>
       <image href="assets/logos/${p.logo.f}" x="${-iw/2}" y="${-ih/2}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid meet" clip-path="url(#dhclip${i})"/>`;
    }else{
      mark=`<circle cx="0" cy="0" r="${R}" fill="${c}" fill-opacity=".88" stroke="${c}" stroke-width="1.8"${p.thin?' stroke-dasharray="3.5 2.5"':''}/>
       <text x="0" y="4" text-anchor="middle" class="si">${esc((p.o.tk||p.o.name).slice(0,3))}</text>`;
    }
    const labelBelow=p.rk%2===0;
    s+=`<g class="sp${p.rk<=3?' hot':''}" data-id="${p.o.id}" transform="translate(${cx},${cy})" filter="url(#dhglow)">
      <title>${tip}</title>${mark}
      <g class="rkball" transform="translate(${-R*0.82},${-R*0.82})"><circle r="9.5" fill="${KB('#0b0e14')}" stroke="${LT(C('acc'),G('#f0c257'))}" stroke-width="1.4"/><text y="3.8" text-anchor="middle">${p.rk}</text></g>
      <text class="sl" x="0" y="${labelBelow?R+16:-(R+10)}" text-anchor="middle">${esc(nm)}</text></g>`;
  });

  box.innerHTML=`<svg viewBox="0 0 ${w} ${h}" class="dhsvg leapmap" role="img" aria-label="선점맵: 선점 순위와 철학">${s}</svg>`;
  $$('#dhsc .sp').forEach(e=>e.onclick=()=>goNode(e.dataset.id));
  if(lgd)lgd.innerHTML=`<span><i class="lgc" style="--c:${LT(C('acc'),K('#f0c257'))}"></i>선점 상위 1–3위</span><span><i class="lgc" style="--c:${K('#8792A6')}"></i>4위 이하</span><span class="sub">점선 링 = 근거 부족(&lt;4/9) · 가격 축 없음</span>`;
}
buildScatter();

/* ---------- 미확인/출처 모달 ---------- */
const UNVL=[
 ['§5 · 전체','합병 후 NVIDIA의 SpaceX 지분 규모 · Palantir–SpaceX 직접 제휴 · KT–Palantir 계약 금액·범위(파트너십 자체는 한국금융신문 2025-09로 확인) · Hadrian FF 공동 리드(2차 출처) · SK하이닉스 HBM4 점유율 약 70% · Anduril 1,000억 달러 라운드 · Boring Co. 2026-09 라운드 · 현재 시가총액 수치'],
 ['§11 · 정부계약 가중','HII·LEU의 하락 원인 · HII 단독 수령액(공동 패키지 766억 달러는 USNI 2026-07-29로 확인) · HII·LEU·Mercury·Red Cat·Kratos 미 정부 매출 비중(%) · X-Energy 10억 달러 추가 지원 확정 여부 · Kratos–Anduril 협력 내용 · Compass 틸 지분'],
 ['§11-0 · Ondas','Customer A 실명 · DZYNE 편입 후 공군 매출 비중'],
 ['§10 · Ondas/Archer','Ondas 인수 회사 매출 분리 금액·워런트 수·현재 현금 · Archer 2025년 제작 대수·월 2대 달성 여부·ADA 운항·Stellantis 자금 · Insitu 매출(회사 주장뿐)'],
 ['v5 · NAUT','tau proteoform Nature Methods(2026, DOI 10.1038/s41592-026-03188-6) 1차 확인 · “유일한 회사·APOE 유전형 시그니처·$4–5B”는 미검증/의견 · 정부계약·NIH·Thiel망 연결 공시 0건=미확인 · 철학 점수 미산정 · ATM $125M은 한도(실제 매도량 미확인) · X붐은 신호(랭킹 미반영)'],
 ['v5 · a16z','Palantir·Anthropic은 a16z 투자 목록에 없음(연결선 없음) · Erebor 신규 라운드는 협의 중 보도라 목록 등재 링크만 · Sacks–a16z 직접 관계는 PCAST·Krishnan(2차 보도) 경유뿐 · OpenAI 링크는 Musk 소송 상대라 하향(점선) · Boyle·Ulevitch 등 개인 노드 미추가 · Databricks/Fivetran 이사회 DOJ 조사는 위험 메모일 뿐 판단 없음 · Brian Schimpf·Andrew Dudum·Sujal Patel·Parag Mallick 등은 라이선스 사진 미확인 → 이니셜'],
 ['다음에 볼 공시','Micron 9/30은 결과 반영. FINRA 10/9·3분기 실적·관찰(IPX·FLY·KRMN·NAUT) 시점은 선점 탭 「다음에 볼 공시」에 종목×시점으로 둠(발표일 미확인 다수)'],
 ['이 대시보드','Sacks·Kratsios·Mithril·Thiel Fellowship 노드(리포트 미수록·연결 미검증) · Voyager 전환사채 4.49억(§8·9) vs 4.9억 달러(§11) 상충 · 차순위 9개사 개별 점수 · OpenAI 요소별 점수 · Yahoo fPE/EV·S 교차검증']
];
$('#unvl').innerHTML=UNVL.map(u=>`<div><b>${u[0]}</b><br>${u[1]}</div>`).join('');
$('#srcs').innerHTML=`<li>리서치 리포트 §1–11 · 4인 네트워크 × 시스템 핵심도 리서치 리포트 (2026-09-29 KST). 랭킹·리포트 점수는 이 기준</li><li>증명 자동 수집: SEC 공시 데이터(41사) · 네이버 금융 분기 실적(한국 10사) · 수동 입력(Anduril 매출 등)</li><li>2026-10-01 추가: Micron FY26 Q4 8-K · Anduril–Voyager $60M+</li><li>가격 기준일: 코어 미국 09-28 / 한국·일본 09-29 · 바이오 관찰 8종 Yahoo 2026-10-02 <small>예상 PER·EV/매출 교차검증 미확인 · 선점 화면 점수는 리포트 점수와 다름</small></li><li>SEC 공시 원자료 · 공매도 공시 원자료 · 리포트의 근거 데이터(이 화면은 리포트 수치만 사용)</li><li>SEC EDGAR 13F/13G/Form 4 (Thiel Macro LLC, Founders Fund Growth II Mgmt, NVIDIA)</li><li>USAspending.gov API 조회 2026-09-29 · Ondas 10-Q(2026Q2) · FINRA 공매도 공시(2026-09-15 결제일)</li><li>정부 관점 2026-10-01: GAO-26-107882 Table 2·Appendix I · Joby IR · USAspending Scale·Varda · USNI HII · Oracle ESI · OpenAI for Government · Reuters JWCC · army.mil Hadrian</li>`;
const pl=uniq(CO.flatMap(o=>o.src||[])).filter(u=>/sec\.gov|ir\.|investor|reuters|usaspending|nvidia|spacex|voyager|red/i.test(u)).slice(0,14);
$('#srcl').innerHTML=pl.map(u=>`<li><a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\//,'').slice(0,80)}${u.length>88?'…':''}</a></li>`).join('')+'<li><small>전체 출처 URL은 report.md 각 표의 “출처” 열과 노드 상세 패널에 있어요.</small></li>';
const modal=$('#modal');
$('#unvbtn').onclick=()=>modal.classList.add('on');$('#mclose').onclick=()=>modal.classList.remove('on');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('on')};

/* ---------- 키보드 ---------- */
addEventListener('keydown',e=>{
  const inInput=document.activeElement&&document.activeElement.tagName==='INPUT';
  if(e.key==='Escape'){ if(modal.classList.contains('on')){modal.classList.remove('on');return} if(!inInput){if(NV.playing)nvStop();else clearSel()} return;}
  if(inInput||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='/'){e.preventDefault();qEl.focus();qEl.select();return}
  if(/^[1-5]$/.test(e.key)){setView(VIEWS[+e.key-1]);return}
  if(e.code==='BracketLeft'&&!e.shiftKey){e.preventDefault();setSide(!$('#v-network').classList.contains('side-shut'),true);if(state.view==='network')requestAnimationFrame(relayout);return}
  if(e.code==='BracketRight'&&!e.shiftKey){e.preventDefault();if(state.view==='ranking')setRk(!$('#v-ranking').classList.contains('rk-shut'),true);else{setDrw(!$('#v-network').classList.contains('drw-shut'),true);if(state.view==='network')requestAnimationFrame(relayout)}return}
  if(state.view==='network'&&state.sel&&FC.mode){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(focusKb(e.key==='ArrowDown'?1:-1)){e.preventDefault();return}}
    if(e.key==='Enter'&&focusKbGo()){e.preventDefault();return}
  }
  if(state.view==='network'){ if(e.key==='ArrowLeft'){e.preventDefault();histBack()} if(e.key==='ArrowRight'){e.preventDefault();histFwd()} }
});

/* ---------- 초기화 ---------- */
function paintSide(){
  const shut=$('#v-network').classList.contains('side-shut'),b=$('#sideTog');
  b.setAttribute('aria-expanded',shut?'false':'true');
  b.title=shut?'왼쪽 패널 펼치기 ([)':'왼쪽 패널 접기 ([)';
  b.textContent=shut?'랭킹':'‹';
}
function setSide(shut,save){
  $('#v-network').classList.toggle('side-shut',!!shut);
  paintSide();
  if(!shut)requestAnimationFrame(()=>fitSegs($('#rbwrap')));
  if(save){try{localStorage.setItem('tn-side',shut?'1':'0')}catch(err){}}
}
$('#sideTog').onclick=()=>{setSide(!$('#v-network').classList.contains('side-shut'),true);if(state.view==='network')requestAnimationFrame(relayout)};
try{const s=localStorage.getItem('tn-side');setSide(s==null?innerWidth<1600:s==='1',false)}catch(err){setSide(innerWidth<1600,false)}
function paintDrw(){
  const shut=$('#v-network').classList.contains('drw-shut'),b=$('#drwTog');
  b.setAttribute('aria-expanded',shut?'false':'true');
  b.title=shut?'오른쪽 패널 펼치기 (])':'오른쪽 패널 접기 (])';
  b.textContent=shut?'상세':'›';
}
function setDrw(shut,save){
  $('#v-network').classList.toggle('drw-shut',!!shut);
  paintDrw();
  if(save){try{localStorage.setItem('tn-drw',shut?'1':'0')}catch(err){}}
}
$('#drwTog').onclick=()=>{setDrw(!$('#v-network').classList.contains('drw-shut'),true);if(state.view==='network')requestAnimationFrame(relayout)};
try{const d=localStorage.getItem('tn-drw');setDrw(d==null?true:d==='1',false)}catch(err){setDrw(true,false)}
function paintRk(){
  const shut=$('#v-ranking').classList.contains('rk-shut'),b=$('#rkTog');
  if(!b)return;
  b.setAttribute('aria-expanded',shut?'false':'true');
  b.title=shut?'오른쪽 패널 펼치기':'오른쪽 패널 접기';
  b.textContent=shut?'틸 철학':'›';
}
function setRk(shut,save){
  $('#v-ranking').classList.toggle('rk-shut',!!shut);
  paintRk();
  if(save){try{localStorage.setItem('tn-rk',shut?'1':'0')}catch(err){}}
}
if($('#rkTog'))$('#rkTog').onclick=()=>setRk(!$('#v-ranking').classList.contains('rk-shut'),true);
try{const r=localStorage.getItem('tn-rk');setRk(r==null?true:r==='1',false)}catch(err){setRk(true,false)}

/* 좌·우 패널 너비 드래그 (접힌 상태에선 핸들 숨김) */
(function bindPanelSplit(){
  const vn=$('#v-network');
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const apply=(which,px,save)=>{
    const key=which==='side'?'--side-w':'--drw-w';
    vn.style.setProperty(key,px+'px');
    if(save){try{localStorage.setItem(which==='side'?'tn-side-w':'tn-drw-w',String(px))}catch(e){}}
  };
  try{
    const sw=localStorage.getItem('tn-side-w'),dw=localStorage.getItem('tn-drw-w');
    if(sw)apply('side',clamp(+sw,160,420),false);
    if(dw)apply('drw',clamp(+dw,260,560),false);
  }catch(e){}
  function start(which,e){
    if(which==='side'&&vn.classList.contains('side-shut'))return;
    if(which==='drw'&&vn.classList.contains('drw-shut'))return;
    e.preventDefault();
    const split=which==='side'?$('#splitL'):$('#splitR');
    split.classList.add('on');document.body.classList.add('split-drag');
    const x0=e.clientX||(e.touches&&e.touches[0].clientX);
    const w0=which==='side'?($('#side').getBoundingClientRect().width):($('#drawerCol').getBoundingClientRect().width);
    const onMove=ev=>{
      const x=ev.clientX||(ev.touches&&ev.touches[0].clientX);if(x==null)return;
      const dx=x-x0;
      const nw=which==='side'?clamp(w0+dx,160,Math.min(420,innerWidth*.4)):clamp(w0-dx,260,Math.min(560,innerWidth*.5));
      apply(which,Math.round(nw),false);
      if(state.view==='network')relayout();
    };
    const onUp=()=>{
      split.classList.remove('on');document.body.classList.remove('split-drag');
      removeEventListener('pointermove',onMove);removeEventListener('pointerup',onUp);removeEventListener('pointercancel',onUp);
      const cur=which==='side'?($('#side').getBoundingClientRect().width):($('#drawerCol').getBoundingClientRect().width);
      apply(which,Math.round(cur),true);
      if(state.view==='network'){relayout();if(state.sel)renderDrawer()}
    };
    addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);
  }
  const l=$('#splitL'),r=$('#splitR');
  if(l)l.addEventListener('pointerdown',e=>start('side',e));
  if(r)r.addEventListener('pointerdown',e=>start('drw',e));
})();

/* 모바일 네트워크 scrim 탭 → 사이드/드로어 닫기 */
(function(){
  const vn=$('#v-network');if(!vn)return;
  vn.addEventListener('click',e=>{
    if(e.target!==vn)return;
    if(!matchMedia('(max-width:1100px)').matches)return;
    let ch=false;
    if(!vn.classList.contains('side-shut')){setSide(true,true);ch=true}
    if(!vn.classList.contains('drw-shut')){setDrw(true,true);ch=true}
    if(ch)requestAnimationFrame(relayout);
  });
})();

/* ---------- 테마 전환 ---------- */
function applyThemeChange(){
  refreshThemeTokens();
  invalidateScores();
  rebuildNodes();
  linkSel.attr('stroke',d=>EK[d.ek]);
  if(state.view==='network'&&stage.clientWidth>0)applyLens(false);else applyLensStyle(false);
  drawDeco();renderLegendLens();drawRegions();renderChips();refresh();
  syncSide();renderDrawer();renderTrail();
  rTools();rTable();rSide();
  renderPortfolio();renderMatrix();renderBook();renderLeap();renderFogWatch();renderAlerts();renderEco();buildScatter();
  syncThemeBtn();
}
function syncThemeBtn(){
  const b=$('#themeTog');if(!b)return;
  const light=themeNow()==='light';
  b.setAttribute('aria-pressed',light?'true':'false');
  b.title=light?'다크 테마로 전환':'라이트 테마로 전환';
  b.setAttribute('aria-label',b.title);
}
function setTheme(t,save){
  const el=_docEl();if(!el.dataset)return;
  if(!reduceMotion()){el.classList.add('theme-x');clearTimeout(setTheme._t);setTheme._t=setTimeout(()=>el.classList.remove('theme-x'),380)}
  el.dataset.theme=t==='light'?'light':'dark';
  if(save){try{localStorage.setItem(THEME_KEY,el.dataset.theme)}catch(e){}}
  applyThemeChange();
}
{
  const tb=$('#themeTog');
  if(tb)tb.onclick=()=>setTheme(themeNow()==='light'?'dark':'light',true);
  /* 저장된 선택이 없으면 OS 설정을 따라간다 */
  try{
    const mq=matchMedia('(prefers-color-scheme: light)');
    const on=()=>{let sv=null;try{sv=localStorage.getItem(THEME_KEY)}catch(e){}if(sv!=='light'&&sv!=='dark')setTheme(mq.matches?'light':'dark',false)};
    if(mq.addEventListener)mq.addEventListener('change',on);
  }catch(e){}
  syncThemeBtn();
}
try{const g=localStorage.getItem('tn-leg');setLeg(g==null?true:g==='1',false)}catch(err){setLeg(true,false)}
/*@NV2*/
renderChips();renderDrawer();renderTrail();
layout();fitHome();draw();svg.call(zoom.transform,homeT);applyLensStyle(false);renderLensNote();moveThumb();refresh();afChrome();syncSide();
(function initHash(){
  const h=location.hash.slice(1);
  const hv=canonView(h);
  if(h.startsWith('n/')&&nid[h.slice(2)]){setView('network',true);selectNode(h.slice(2),{pan:true});}
  else if(VIEWS.includes(hv))setView(hv,true);
})();
addEventListener('hashchange',()=>{const h=location.hash.slice(1);const hv=canonView(h);if(h.startsWith('n/')&&nid[h.slice(2)]){setView('network',true);selectNode(h.slice(2),{pan:true})}else if(VIEWS.includes(hv))setView(hv,true)});
window.__ready=true;
/* 문구 점검용 : 화면에 나올 수 있는 본문 문자열을 한곳에 모은다(scripts/copy_lint.py) */
function __corpus(){
  const out=[],add=(w,t)=>{if(typeof t==='string'&&t.trim())out.push([w,t])};
  const walk=(w,o,depth)=>{if(o==null||depth>4)return;if(typeof o==='string'){if(/[가-힣A-Za-z]/.test(o)&&!/^(https?:|assets\/|#|[a-z0-9_.-]+$)/.test(o))add(w,o);return}
    if(Array.isArray(o)){o.forEach(x=>walk(w,x,depth+1));return}
    if(typeof o==='object'){for(const k in o){if(/^(src|url|f|file|page|lic_url|id|node|hub|px|qid|by|lic|date|as_of|last_checked)$/.test(k))continue;walk(w,o[k],depth+1)}}};
  nodes.forEach(n=>['name','desc','rel','risk','flag','gov','ppl','evidence','govLine','tk','figure','unv'].forEach(k=>walk('node:'+n.id+'.'+k,n[k],0)));
  walk('LEADERS',LEADERS,0);walk('PEOPLE_NET',PEOPLE_NET,0);walk('PROFILE',PROFILE,0);walk('LIN',[LIN.gen0,LIN.people,LIN.gen1,LIN.gen2,LIN.edges],0);
  Object.entries(MILESTONES.companies).forEach(([id,c])=>(c.items||[]).forEach(i=>['promise','actual','note','status','source_type'].forEach(k=>add('ms:'+id+'.'+k,i[k]))));
  AX.forEach(x=>['n','q','d','s'].forEach(k=>add('AX.'+x.k+'.'+k,x[k])));
  return out;
}
/* ---------- 그림 불러오기 실패 대비: 한 번 다시 시도 → 그래도 안 되면 깨진 아이콘 대신 영문 이니셜 ---------- */
document.addEventListener('error',e=>{
  const t=e.target,tag=t&&t.tagName?t.tagName.toLowerCase():'';
  if(tag!=='img'&&tag!=='image')return;
  const at=tag==='img'?'src':'href',h=t.getAttribute(at);
  if(!h||/^data:/.test(h))return;
  if(!t.dataset.retry){t.dataset.retry='1';setTimeout(()=>t.setAttribute(at,h+(h.indexOf('?')<0?'?':'&')+'r=1'),600);return}
  if(t.dataset.fb)return;t.dataset.fb='1';
  const m=/([^\/]+)\.[a-z0-9]+(\?.*)?$/i.exec(h),k=(m?m[1]:'').replace(/^(pl|sat_|sathub_)/,'').replace(/[^A-Za-z]/g,''),ini=k?k.slice(0,2).replace(/^./,c=>c.toUpperCase()):'·';
  if(tag==='img'){const sp=document.createElement('span');sp.className='img-fb '+(t.className||'');sp.style.cssText=t.style.cssText;sp.textContent=ini;t.replaceWith(sp);return}
  const x=+t.getAttribute('x')||0,y=+t.getAttribute('y')||0,w=+t.getAttribute('width')||20,hh=+t.getAttribute('height')||20;
  const tx=document.createElementNS('http://www.w3.org/2000/svg','text');
  tx.setAttribute('class','img-fb');tx.setAttribute('x',x+w/2);tx.setAttribute('y',y+hh/2);tx.setAttribute('text-anchor','middle');tx.setAttribute('dominant-baseline','central');
  tx.setAttribute('font-size',Math.max(8,Math.min(w,hh)*.45));tx.textContent=ini;
  t.style.display='none';t.parentNode.insertBefore(tx,t.nextSibling);
},true);
window.__dbg={focusKb,focusKbGo,FC,focusApply,upAxes,corpus:__corpus,zoomK:k=>{const HE=Math.max(200,H-legendH()-6),c0=(W/2-homeT.x)/homeT.k,c1=(HE/2-homeT.y)/homeT.k;svg.call(zoom.transform,d3.zoomIdentity.translate(W/2-c0*k,HE/2-c1*k).scale(k))},homeK:()=>homeT.k,nvEnterBub,nvExitBub,LIN,lnAll,setLineage,rstate,rankSortClick,NV,nvSetYear,nvLod,setTheme,themeNow,state,nodes,links,selectNode,setView,evOf,score8,evCount,evInfo,netCoreScore,finalScore,philosophyScore,proofScore,discoveryScore,scoreLane,secretMeta,UNIV,CO,AF,afToggle,afIds,leapPool,leapGate,leapScore,leapTrack,leapLayerGate,leapThen,leapLeadOk,leapGrowthOk,leapMarketOk,isListedCo,evalReady,netOpenOk,netOpenAt,ecoPlace,nextCat,catsOf,catId,investWatch,askedCo,inCoreNet,investPool,netAccessOf,bandOf,BAND_LAB,buildPortfolio,buildPortfolioEngine,applyPortfolioLocks,pfApplyWholeShares,pfWholeSharesTier,pfState,pfBookOf,pfBookIntentOf,PF_BOOK,PF_ORDER,WT,W0,wMode,WPRESETS};
})();
