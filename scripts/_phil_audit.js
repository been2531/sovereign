const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

const pl = JSON.parse(read('src/palantir_links.json'));
const hub = JSON.parse(read('src/hub_links.json'));
const keep = ['name','ticker','relationship_type','relationship_label','description','date','evidence_url','confidence','US_gov_contract_line','opposes_palantir_or_musk','opposes_reason','in_graph_id','us_domiciled','defense_related','note','entity_kind','market'];
const PLINKS = {types: pl.types, connections: pl.connections.map(c => {const o={}; for(const k of keep) o[k]=c[k]; return o;}), unverified: pl.unverified_미확인};
const HUBLINKS = hub;
const REPORT = JSON.parse(read('src/report_rows.json'));

const el = () => ({ style:{}, classList:{add(){},remove(){},toggle(){},contains(){return false}}, innerHTML:'', textContent:'', appendChild(){}, setAttribute(){}, addEventListener(){}, querySelector(){return el()}, querySelectorAll(){return[]}, getBoundingClientRect(){return{width:0,height:0}}, clientWidth:1200, clientHeight:800, offsetWidth:0, offsetHeight:0 });
const d3chain = () => {
  const api = new Proxy(function(){}, { get(_,m){
    if(m==='node') return ()=>el();
    if(m==='nodes') return ()=>[];
    if(m==='data') return ()=>({enter:()=>api, exit:()=>api, merge:()=>api, join:()=>api});
    return ()=>api;
  }, apply:()=>api });
  return api;
};

const sandbox = {
  console, setTimeout, clearTimeout, Date, Math, JSON, Array, Object, String, Number, Boolean, RegExp, Error, Map, Set, Promise,
  parseInt, parseFloat, isNaN, isFinite, Infinity, NaN, undefined,
  document: { getElementById:()=>el(), querySelector:()=>el(), querySelectorAll:()=>[], createElement:()=>el(), body:el(), addEventListener(){}, readyState:'complete' },
  localStorage: { getItem(){return null}, setItem(){}, removeItem(){} },
  location: { search:'', hash:'', href:'http://localhost/' },
  history: { replaceState(){} },
  innerWidth:1400, innerHeight:900, devicePixelRatio:1,
  requestAnimationFrame: fn=>setTimeout(fn,0),
  performance: { now:()=>Date.now() },
  d3: { select:()=>d3chain(), selectAll:()=>d3chain() },
  PLINKS, HUBLINKS, REPORT,
  MILESTONES:{meta:{},companies:{}}, LOGOS:{}, FACES:{}, PFACES:{},
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

vm.runInContext(read('src/data.js'), ctx, {filename:'data.js'});
vm.runInContext(read('src/prices.js'), ctx, {filename:'prices.js'});
vm.runInContext(read('src/lens_data.js'), ctx, {filename:'lens_data.js'});
vm.runInContext(read('src/people_data.js'), ctx, {filename:'people_data.js'});

let app = read('src/app.js');
if (app.startsWith('(function(){')) app = app.replace(/^\(function\(\)\{/, '').replace(/\}\)\(\);\s*$/, '');
// Keep through evInfo / score helpers; stop before radarSVG / DOM render
const marker = 'function radarSVG';
const idx = app.indexOf(marker);
if (idx < 0) throw new Error('radarSVG not found');
app = app.slice(0, idx);
// Stub state used by bookCls before export
app += `\nconst state={lens:'base'};\nglobalThis.__AUDIT={nodes,score8,evOf,evInfo,AX,W0,nid,CO};\n`;

try {
  vm.runInContext(app, ctx, {filename:'app.js', timeout:10000});
} catch (e) {
  console.error('LOAD FAIL:', e.message);
  console.error(e.stack.split('\n').slice(0,15).join('\n'));
  process.exit(1);
}

const {nodes, score8, evOf, AX} = ctx.__AUDIT;
const listed = nodes.filter(n => !n.isHub && !n.pl && !n.sat && n.tk && n.tk !== '비상장' && n.id !== 'spacex');
const scored = listed.map(o => {
  const s = score8(o) || {v:-1, conf:0};
  const E = evOf(o);
  const unk = E ? AX.filter(a => E[a.k].st === '미확인').map(a => a.k) : [];
  const all = E ? Object.fromEntries(AX.map(a => [a.k, E[a.k].st])) : {};
  const why = E ? Object.fromEntries(AX.filter(a => E[a.k].st === '미확인').map(a => [a.k, E[a.k].why])) : {};
  return {id:o.id, name:o.name, sc:o.sc, v: Math.round(s.v*10)/10, conf:s.conf, unk, all, why};
}).sort((a,b) => b.v - a.v || b.conf - a.conf || (b.sc||0) - (a.sc||0));

console.log('=== LISTED TOP 15 (philosophy) ===');
scored.slice(0,15).forEach((r,i) => {
  console.log(`${String(i+1).padStart(2)}. ${r.name.padEnd(24)} phil=${String(r.v).padStart(5)} conf=${r.conf}/8 rep=${r.sc} 미확인=${r.unk.join(',')||'—'}`);
});
console.log('\n=== TOP10 axis matrix ===');
console.log('id'.padEnd(12)+AX.map(a=>a.k.padEnd(8)).join(''));
scored.slice(0,10).forEach(r => {
  console.log(r.id.padEnd(12)+AX.map(a=>(r.all[a.k]||'?').replace('확인','확').replace('부분확인','부').replace('미확인','미').replace('불리','불').padEnd(8)).join(''));
});
console.log('\n=== TOP10 미확인 detail ===');
scored.slice(0,10).forEach(r => {
  if (!r.unk.length) { console.log(r.id+': (없음)'); return; }
  console.log('\n'+r.id+' ('+r.name+') phil='+r.v);
  for (const [k,w] of Object.entries(r.why)) console.log('  ['+k+'] '+w.slice(0,160));
});

// Also dump candidates among top 20 with any 미확인 that LEADERS/PARA/GOVD could fill
console.log('\n=== remaining 미확인 among top15 (intentional if no source) ===');
scored.slice(0,15).forEach(r => {
  if (r.unk.length) console.log(r.id+': '+r.unk.join(', '));
});
