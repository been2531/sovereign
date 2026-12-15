/** 테스트·시뮬레이션 공용: data/app.js 를 스텁 VM 에서 로드(렌즈 레이아웃 앞까지). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..', '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

function fakeEl() {
  const el = {
    style: {}, classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    innerHTML: '', textContent: '', children: [], parentNode: null,
    appendChild(c) { this.children.push(c); return c; },
    setAttribute() {}, getAttribute() { return null; },
    addEventListener() {}, removeEventListener() {},
    querySelector() { return fakeEl(); },
    querySelectorAll() { return []; },
    getBoundingClientRect() { return { width: 1200, height: 800, left: 0, top: 0 }; },
    clientWidth: 1200, clientHeight: 800, offsetWidth: 200, offsetHeight: 40,
    value: '', checked: false, focus() {}, blur() {}, click() {},
  };
  return el;
}
function d3chain() {
  const api = {};
  for (const m of ['select','selectAll','append','insert','attr','style','text','html','classed','property','on','call','raise','lower','remove','datum','filter','sort','order','transition','duration','delay','ease','interrupt','merge','enter','exit','each','size','empty','nodes','node','data','join']) {
    api[m] = () => {
      if (m === 'data') return { enter: () => api, exit: () => api, merge: () => api, join: () => api };
      if (m === 'node') return fakeEl();
      if (m === 'nodes') return [];
      if (m === 'empty') return true;
      if (m === 'size') return 0;
      return api;
    };
  }
  return api;
}

const pl = JSON.parse(read('src/palantir_links.json'));
const hub = JSON.parse(read('src/hub_links.json'));
const keep = ['name','ticker','relationship_type','relationship_label','description','date','evidence_url','confidence','US_gov_contract_line','opposes_palantir_or_musk','opposes_reason','in_graph_id','us_domiciled','defense_related','note','entity_kind','market'];
const PLINKS = { types: pl.types, connections: pl.connections.map(c => { const o = {}; for (const k of keep) o[k] = c[k]; return o; }), unverified: pl.unverified_미확인 };
const HUBLINKS = hub;
const REPORT = JSON.parse(read('src/report_rows.json'));

function createCtx(customStorage) {
const sandbox = {
  console, setTimeout, clearTimeout, setInterval, clearInterval,
  Date, Math, JSON, Array, Object, String, Number, Boolean, RegExp, Error, Map, Set, WeakMap, Promise,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
  Infinity, NaN, undefined,
  document: {
    getElementById: () => fakeEl(), querySelector: () => fakeEl(), querySelectorAll: () => [],
    createElement: () => fakeEl(), createElementNS: () => fakeEl(), body: fakeEl(),
    documentElement: fakeEl(), addEventListener() {}, readyState: 'complete',
  },
  window: null,
  localStorage: customStorage || { getItem() { return null; }, setItem() {}, removeItem() {} },
  sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
  navigator: { userAgent: 'node' },
  location: { search: '', hash: '', href: 'http://localhost/', pathname: '/' },
  history: { replaceState() {}, pushState() {} },
  innerWidth: 1400, innerHeight: 900, devicePixelRatio: 1,
  requestAnimationFrame: fn => setTimeout(fn, 0),
  cancelAnimationFrame: id => clearTimeout(id),
  performance: { now: () => Date.now() },
  ResizeObserver: function () { this.observe = () => {}; this.disconnect = () => {}; },
  MutationObserver: function () { this.observe = () => {}; this.disconnect = () => {}; },
  IntersectionObserver: function () { this.observe = () => {}; this.disconnect = () => {}; },
  URLSearchParams: function () { this.get = () => null; },
  matchMedia: () => ({ matches: false, addListener() {}, addEventListener() {}, removeEventListener() {} }),
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
  d3: {
    select: () => d3chain(), selectAll: () => d3chain(), create: () => d3chain(),
    forceSimulation: () => { const s = { force() { return s; }, nodes() { return s; }, on() { return s; }, alpha() { return s; }, alphaTarget() { return s; }, restart() { return s; }, stop() { return s; }, tick() { return s; }, find() { return null; } }; return s; },
    forceLink: () => ({ id() { return this; }, distance() { return this; }, strength() { return this; } }),
    forceManyBody: () => ({ strength() { return this; }, distanceMax() { return this; } }),
    forceCenter: () => ({ x() { return this; }, y() { return this; } }),
    forceCollide: () => ({ radius() { return this; }, strength() { return this; } }),
    forceX: () => ({ x() { return this; }, strength() { return this; } }),
    forceY: () => ({ y() { return this; }, strength() { return this; } }),
    drag: () => ({ on() { return this; }, container() { return this; } }),
    zoom: () => ({ scaleExtent() { return this; }, translateExtent() { return this; }, on() { return this; }, transform() { return this; }, scaleBy() { return this; }, scaleTo() { return this; }, translateBy() { return this; } }),
    zoomIdentity: { x: 0, y: 0, k: 1, translate() { return this; }, scale() { return this; }, invert() { return [0, 0]; } },
    zoomTransform: () => ({ x: 0, y: 0, k: 1 }),
    schemeCategory10: [], scaleOrdinal: () => { const f = () => '#888'; f.domain = () => f; f.range = () => f; return f; },
    scaleLinear: () => { const f = () => 0; f.domain = () => f; f.range = () => f; return f; },
    extent: () => [0, 1], max: () => 0, min: () => 0, mean: () => 0, sum: () => 0,
    range: n => Array.from({ length: n }, (_, i) => i), easeCubic: t => t, pointer: () => [0, 0],
    line: () => { const ln = () => ''; ln.curve = () => ln; ln.x = () => ln; ln.y = () => ln; return ln; },
    curveCatmullRomClosed: { alpha: () => (t => t) },
    curveBasisClosed: (t) => t,
    polygonHull: () => null,
  },
  PLINKS, HUBLINKS, REPORT,
  MILESTONES: { meta: {}, companies: {} },
  LOGOS: {}, FACES: {}, PFACES: {},
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
return vm.createContext(sandbox);

}
function load(ctx, exportList, appPath) {
  for (const f of ['src/data.js', 'src/prices.js', 'src/lens_data.js', 'src/people_data.js', 'src/sec_auto.js', 'src/sec_val.js', 'src/option_gate_data.js', 'src/kr_proof.js', 'src/proof_manual.js', 'src/clinical_auto.js']) {
    if (fs.existsSync(path.join(root, f))) vm.runInContext(read(f), ctx, { filename: f });
  }
  let app = appPath ? fs.readFileSync(appPath, 'utf8') : read('src/app.js');
  if (app.startsWith('(function(){')) app = app.replace(/^\(function\(\)\{/, '').replace(/\}\)\(\);\s*$/, '');
  const cut = app.indexOf('/* ---------- 관점 레이아웃 ---------- */');
  if (cut > 0) app = app.slice(0, cut);
  app += `\n;globalThis.__T={${exportList}};`;
  vm.runInContext(app, ctx, { filename: 'app.js', timeout: 20000 });
}

function loadApp(exportList, opts) {
  const ctx = createCtx(opts && opts.localStorage);
  load(ctx, exportList, opts && opts.appPath);
  return { T: ctx.__T, ctx, storage: ctx.localStorage };
}
module.exports = { loadApp, read, root, createCtx, load };
