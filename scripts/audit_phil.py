#!/usr/bin/env python3
"""Audit philosophy scores + 미확인 axes for listed companies (no browser)."""
import json, re, os
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]

def load_js_object(path, name):
    # Not used — we eval via node instead
    pass

def main():
    js = ROOT / 'scripts' / '_phil_audit.js'
    js.write_text(AUDIT_JS, encoding='utf-8')
    os.system(f'cd {ROOT} && node scripts/_phil_audit.js')

AUDIT_JS = r'''
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');

function read(p){ return fs.readFileSync(path.join(root, p), 'utf8'); }

const pl = JSON.parse(read('src/palantir_links.json'));
const hub = JSON.parse(read('src/hub_links.json'));
const keep = ['name','ticker','relationship_type','relationship_label','description','date','evidence_url','confidence','US_gov_contract_line','opposes_palantir_or_musk','opposes_reason','in_graph_id','us_domiciled','defense_related','note','entity_kind','market'];
const PLINKS = {types: pl.types, connections: pl.connections.map(c => {const o={}; for(const k of keep) o[k]=c[k]; return o;}), unverified: pl.unverified_미확인};
const HUBLINKS = hub;
const REPORT = JSON.parse(read('src/report_rows.json'));

const fakeEl = () => {
  const el = {
    style: {}, classList: { add(){}, remove(){}, toggle(){}, contains(){return false} },
    innerHTML: '', textContent: '', children: [], parentNode: null,
    appendChild(c){ this.children.push(c); return c; },
    setAttribute(){}, getAttribute(){return null},
    addEventListener(){}, removeEventListener(){},
    querySelector(){ return fakeEl(); },
    querySelectorAll(){ return []; },
    getBoundingClientRect(){ return {width:1200,height:800,left:0,top:0}; },
    clientWidth: 1200, clientHeight: 800, offsetWidth: 200, offsetHeight: 40,
    value: '', checked: false, focus(){}, blur(){}, click(){},
  };
  return el;
};

const d3chain = () => {
  const api = {};
  const ret = () => api;
  for (const m of ['select','selectAll','append','insert','attr','style','text','html','classed','property','on','call','raise','lower','remove','datum','filter','sort','order','transition','duration','delay','ease','interrupt','merge','enter','exit','each','size','empty','nodes','node','data','join']) {
    api[m] = (...a) => {
      if (m === 'data') return { enter: () => api, exit: () => api, merge: () => api, join: () => api };
      if (m === 'enter' || m === 'exit' || m === 'merge' || m === 'join') return api;
      if (m === 'node') return fakeEl();
      if (m === 'nodes') return [];
      if (m === 'empty') return true;
      if (m === 'size') return 0;
      return api;
    };
  }
  return api;
};

const sandbox = {
  console,
  setTimeout, clearTimeout, setInterval, clearInterval,
  Date, Math, JSON, Array, Object, String, Number, Boolean, RegExp, Error, Map, Set, WeakMap, Promise,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
  Infinity, NaN, undefined,
  document: {
    getElementById: () => fakeEl(),
    querySelector: () => fakeEl(),
    querySelectorAll: () => [],
    createElement: () => fakeEl(),
    createElementNS: () => fakeEl(),
    body: fakeEl(),
    documentElement: fakeEl(),
    addEventListener(){},
    readyState: 'complete',
  },
  window: null,
  localStorage: { getItem(){return null}, setItem(){}, removeItem(){} },
  sessionStorage: { getItem(){return null}, setItem(){}, removeItem(){} },
  navigator: { userAgent: 'node' },
  location: { search: '', hash: '', href: 'http://localhost/', pathname: '/' },
  history: { replaceState(){}, pushState(){} },
  innerWidth: 1400, innerHeight: 900, devicePixelRatio: 1,
  requestAnimationFrame: (fn) => setTimeout(fn, 0),
  cancelAnimationFrame: (id) => clearTimeout(id),
  performance: { now: () => Date.now() },
  ResizeObserver: function(){ this.observe=()=>{}; this.disconnect=()=>{}; },
  MutationObserver: function(){ this.observe=()=>{}; this.disconnect=()=>{}; },
  IntersectionObserver: function(){ this.observe=()=>{}; this.disconnect=()=>{}; },
  URLSearchParams: function(){ this.get=()=>null; },
  matchMedia: () => ({ matches: false, addListener(){}, addEventListener(){}, removeEventListener(){} }),
  getComputedStyle: () => new Proxy({}, { get: () => '' }),
  d3: {
    select: () => d3chain(),
    selectAll: () => d3chain(),
    create: () => d3chain(),
    forceSimulation: () => {
      const s = { force(){return s}, nodes(){return s}, on(){return s}, alpha(){return s}, alphaTarget(){return s}, restart(){return s}, stop(){return s}, tick(){return s}, find(){return null} };
      return s;
    },
    forceLink: () => ({ id(){return this}, distance(){return this}, strength(){return this} }),
    forceManyBody: () => ({ strength(){return this}, distanceMax(){return this} }),
    forceCenter: () => ({ x(){return this}, y(){return this} }),
    forceCollide: () => ({ radius(){return this}, strength(){return this} }),
    forceX: () => ({ x(){return this}, strength(){return this} }),
    forceY: () => ({ y(){return this}, strength(){return this} }),
    drag: () => ({ on(){return this}, container(){return this} }),
    zoom: () => ({ scaleExtent(){return this}, translateExtent(){return this}, on(){return this}, transform(){return this}, scaleBy(){return this}, scaleTo(){return this}, translateBy(){return this} }),
    zoomIdentity: { x:0, y:0, k:1, translate(){return this}, scale(){return this}, invert(){return [0,0]} },
    zoomTransform: () => ({ x:0, y:0, k:1 }),
    schemeCategory10: [],
    scaleOrdinal: () => { const f=()=>'#888'; f.domain=()=>f; f.range=()=>f; return f; },
    scaleLinear: () => { const f=()=>0; f.domain=()=>f; f.range=()=>f; return f; },
    extent: () => [0,1],
    max: () => 0, min: () => 0,
    mean: () => 0,
    sum: () => 0,
    range: (n) => Array.from({length:n},(_,i)=>i),
    easeCubic: (t)=>t,
    pointer: () => [0,0],
  },
  PLINKS, HUBLINKS, REPORT,
  MILESTONES: { meta: {}, companies: {} },
  LOGOS: {}, FACES: {}, PFACES: {},
};

sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;

const ctx = vm.createContext(sandbox);
const wrap = (src, name) => {
  // app.js is an IIFE — strip outer wrapper so we can read locals via hooks
  return src;
};

try {
  vm.runInContext(read('src/data.js'), ctx, {filename:'data.js'});
  vm.runInContext(read('src/prices.js'), ctx, {filename:'prices.js'});
  vm.runInContext(read('src/lens_data.js'), ctx, {filename:'lens_data.js'});
  vm.runInContext(read('src/people_data.js'), ctx, {filename:'people_data.js'});

  let app = read('src/app.js');
  // Convert IIFE to expose scoring helpers at end
  if (app.startsWith('(function(){')) {
    app = app.replace(/^\(function\(\)\{/, '').replace(/\}\)\(\);\s*$/, '');
  }
  // Stop before DOM-heavy boot that throws: find `boot` or first `$('#` usage after scoring is fine if stubbed
  // Patch tip/stage early references by ensuring elements exist — already stubbed
  // Append export
  app += `\n;globalThis.__AUDIT={nodes,score8,evOf,evInfo,AX,W0,nid,CO};`;
  vm.runInContext(app, ctx, {filename:'app.js', timeout: 15000});
} catch (e) {
  console.error('LOAD FAIL:', e.message);
  console.error(e.stack.split('\n').slice(0, 12).join('\n'));
  process.exit(1);
}

const {nodes, score8, evOf, AX} = ctx.__AUDIT;
const listed = nodes.filter(n => !n.isHub && !n.pl && !n.sat && n.tk && n.tk !== '비상장' && n.id !== 'spacex');
const scored = listed.map(o => {
  const s = score8(o) || {v:-1, conf:0};
  const E = evOf(o);
  const unk = E ? AX.filter(a => E[a.k].st === '미확인').map(a => a.k) : [];
  const all = E ? Object.fromEntries(AX.map(a => [a.k, E[a.k].st])) : {};
  const why = E ? Object.fromEntries(AX.filter(a => E[a.k].st === '미확인').map(a => [a.k, E[a.k].why.slice(0, 80)])) : {};
  return {id:o.id, name:o.name, sc:o.sc, v: Math.round(s.v*10)/10, conf:s.conf, unk, all, why};
}).sort((a,b) => b.v - a.v || b.conf - a.conf || (b.sc||0) - (a.sc||0));

console.log('=== LISTED TOP 15 (philosophy) ===');
scored.slice(0,15).forEach((r,i) => {
  console.log(`${String(i+1).padStart(2)}. ${r.name.padEnd(22)} phil=${String(r.v).padStart(5)} conf=${r.conf}/8 rep=${r.sc} 미확인=${r.unk.join(',')||'—'}`);
});
console.log('\n=== TOP10 미확인 detail ===');
scored.slice(0,10).forEach(r => {
  if (!r.unk.length) { console.log(r.id+': (없음)'); return; }
  console.log(r.id+':');
  for (const [k,w] of Object.entries(r.why)) console.log('  '+k+': '+w);
});
'''

if __name__ == '__main__':
    main()
