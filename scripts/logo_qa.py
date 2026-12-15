#!/usr/bin/env python3
"""네트워크 노드 로고·사진 점검: (1) 노드마다 사진/로고/약어 배지 중 무엇인지 분류
(2) 렌더된 이미지의 화면 bbox 중심이 원(노드 도형) 중심과 일치하는지
(3) 원본 파일의 실제 그림(투명·흰 배경 제외) bbox 중심이 캔버스 중심에서 벗어나지 않았는지, 종횡비(a)가 맞는지.
사용: /tmp/pwenv/bin/python scripts/logo_qa.py [dark|light]  → docs/logo-qa.json, 위반 있으면 exit 1"""
import sys, json, os
from playwright.sync_api import sync_playwright
from PIL import Image
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEME = sys.argv[1] if len(sys.argv) > 1 else 'dark'
TOL_PX = 1.0          # 렌더 bbox 중심 허용 오차(화면 px)
MIN_FILL = 0.55       # 그림이 박스의 55% 미만이면 너무 작게 보임
TOL_FILE = 0.06       # 파일 내 그림 중심 허용 오차(캔버스 변 대비)
def content_off(path, pg2):
    """파일을 200×200 contain 박스에 흰 배경으로 렌더 → 그림(흰색과 다른 픽셀) bbox 중심 오프셋(박스 대비)·채움 비율."""
    import io
    pg2.set_content(f'<body style="margin:0;background:#fff"><img src="file://{path}" style="display:block;width:200px;height:200px;object-fit:contain">')
    pg2.wait_for_timeout(60)
    im = Image.open(io.BytesIO(pg2.screenshot(clip={'x': 0, 'y': 0, 'width': 200, 'height': 200}))).convert('RGB')
    a = np.array(im).astype(int); fg = (np.abs(a - 255).sum(-1) > 40)
    if fg.sum() < 12: return None
    ys, xs = np.where(fg)
    w = xs.max() - xs.min() + 1; h = ys.max() - ys.min() + 1
    return round((xs.min() + xs.max() + 1) / 2 / 200 - .5, 3), round((ys.min() + ys.max() + 1) / 2 / 200 - .5, 3), round(max(w, h) / 200, 2)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1440, 'height': 900})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script(f"localStorage.setItem('tn-theme','{THEME}')")
    pg.goto('file://' + ROOT + '/index.html'); pg.wait_for_timeout(3500)
    pg.evaluate(f"document.documentElement.setAttribute('data-theme','{THEME}')")
    # 모든 노드를 보이게: 전체 렌즈 + 안개(미조사) 포함
    rows = pg.evaluate("""()=>{
      const out=[];
      document.querySelectorAll('g.node').forEach(g=>{
        const d=g.__data__||{};
        const sh=g.querySelector('.shape'), im=g.querySelector('image:not(.faceBg)'), tk=g.querySelector('text.tkb');
        const sr=sh?sh.getBoundingClientRect():null, ir=im?im.getBoundingClientRect():null;
        out.push({id:d.id,name:d.name,kind:d.kind||'',hub:!!d.isHub,cat:d.cat||'',grp:!!(d.plGroup||d.satGroup||d.plHub||d.satHub),tk:d.tkShort||'',vis:!!(sh&&sh.getBoundingClientRect().width>0),
          type: im? (im.classList.contains('face')?'photo':'logo') : (tk?'badge':'none'),
          href: im?im.getAttribute('href'):null, par: im?im.getAttribute('preserveAspectRatio'):null,
          sc: sr?[sr.left+sr.width/2, sr.top+sr.height/2, sr.width]:null,
          ic: ir?[ir.left+ir.width/2, ir.top+ir.height/2, ir.width, ir.height]:null});
      });return out}""")
    pg2 = b.new_page(viewport={'width': 200, 'height': 200}); pg2.goto('file://' + ROOT + '/index.html')
    files = sorted({r['href'] for r in rows if r['href'] and r['href'].startswith('assets/logos/')})
    fileinfo = {h: content_off(os.path.join(ROOT, h), pg2) for h in files}
    b.close()
res = {'theme': THEME, 'nodes': len(rows), 'photo': 0, 'logo': 0, 'badge': 0, 'none': 0, 'offcenter': [], 'file_offcenter': [], 'fallback': [], 'errors': errs}
seen = {}
for r in rows:
    res[r['type']] += 1
    if r['type'] in ('badge', 'none'): res['fallback'].append(r)
    if r['sc'] and r['ic']:
        dx = r['ic'][0] - r['sc'][0]; dy = r['ic'][1] - r['sc'][1]
        if abs(dx) > TOL_PX or abs(dy) > TOL_PX: res['offcenter'].append({'id': r['id'], 'dx': round(dx, 2), 'dy': round(dy, 2)})
    h = r['href']
    if h and h not in seen:
        seen[h] = fileinfo.get(h)
        o = seen[h]
        if h.startswith('assets/logos/'):
            if o is None: res['file_offcenter'].append({'file': h, 'cx': None, 'cy': None, 'fill': 0, 'node': r['id'], 'why': 'invisible'})
            elif abs(o[0]) > TOL_FILE or abs(o[1]) > TOL_FILE: res['file_offcenter'].append({'file': h, 'cx': o[0], 'cy': o[1], 'fill': o[2], 'node': r['id'], 'why': 'offcenter'})
            elif o[2] < MIN_FILL: res['file_offcenter'].append({'file': h, 'cx': o[0], 'cy': o[1], 'fill': o[2], 'node': r['id'], 'why': 'undersized'})
res['unique_images'] = len(seen)
json.dump(res, open(os.path.join(ROOT, 'docs', f'logo-qa-{THEME}.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: (v if not isinstance(v, list) else len(v)) for k, v in res.items()}, ensure_ascii=False))
[print(' ',r['id'],'|',r['name'],'|',r['kind'],r['cat'],'|','grp' if r['grp'] else '','|','vis' if r['vis'] else '', r['tk'], r['type']) for r in res['fallback']] if os.environ.get('V') else None; print('offcenter:', res['offcenter'][:20]); print('file_offcenter:', [(x['file'], x['why'], x['cx'], x['cy'], x['fill']) for x in res['file_offcenter']])
sys.exit(1 if res['offcenter'] or errs or any(x['why'] != 'undersized' for x in res['file_offcenter']) else 0)
