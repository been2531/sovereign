#!/usr/bin/env python3
"""팔레트 QA — 라이트·다크 모두 차분한 팔레트(accent 1 · 상태 3색 · 노드 유형 · 영역 8색)만 쓰는지 검사한다.
보이는 모든 요소의 color/background/border/fill/stroke에서 채도 있는 색을 모아, 허용 팔레트
(accent · 상태 3색 · 노드 유형 4색 · 간선 · 영역 테두리 8색 `--rg-*`) 의 hue에서 벗어난 것을 위반으로 보고한다.
사용: python3 scripts/palette_qa.py  (playwright 필요). 위반이 있으면 종료코드 1"""
import sys,collections,os
sys.path.insert(0,os.path.dirname(__file__))
import textfit_qa as T
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
EXTRA=[('v-darkhorse',"__dbg.setView('darkhorse')"),('v-f13',"__dbg.setView('f13')"),('v-portfolio',"__dbg.setView('portfolio')")]
JS=r"""()=>{
const out=[];const q=document.createElement('canvas').getContext('2d');
function parse(c){if(!c||c==='none'||c==='transparent')return null;q.fillStyle='#000';q.fillStyle=c;const v=q.fillStyle;let r,g,b,a=1;
 if(v[0]==='#'){r=parseInt(v.slice(1,3),16);g=parseInt(v.slice(3,5),16);b=parseInt(v.slice(5,7),16)}else{const m=v.match(/[\d.]+/g).map(Number);[r,g,b]=m;if(m.length>3)a=m[3]}return [r,g,b,a]}
function hsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}return [h,s,l]}
const seen=new Set();
for(const el of document.querySelectorAll('body *')){
 const r=el.getBoundingClientRect();if(r.width<1||r.height<1)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
 const props=[['color',cs.color]];
 if(el instanceof SVGElement){props.push(['fill',cs.fill],['stroke',cs.stroke])}
 else{props.push(['bg',cs.backgroundColor]);if(parseFloat(cs.borderTopWidth)>0)props.push(['bd',cs.borderTopColor]);
  const bi=cs.backgroundImage;if(bi&&bi!=='none'){(bi.match(/rgba?\([^)]*\)/g)||[]).forEach(c=>props.push(['grad',c]))}}
 if(el.firstChild&&el.firstChild.nodeType===3&&el.textContent.trim()===''&&props[0][0]==='color')props.shift();
 for(const [k,c] of props){const p=parse(c);if(!p||p[3]<.3)continue;const [h,s,l]=hsl(p);if(s<.14||l<.06||l>.97)continue;
  const sel=el.tagName.toLowerCase()+(typeof el.className==='string'&&el.className?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):'');
  const key=k+'|'+Math.round(h/15)*15+'|'+sel;if(seen.has(key))continue;seen.add(key);
  out.push({k,h:Math.round(h),s:+s.toFixed(2),l:+l.toFixed(2),c,sel,t:(el.textContent||'').trim().slice(0,18)})}
}return out}"""
ALLOW=['acc','accs','ok','warn','bad','person','capital','company','gov','edge','n1','n2','n3']
REG=['thiel','musk','huang','karp','ff','a16z','e8vc','baillie']
HUEJS=r"""()=>{const q=document.createElement('canvas').getContext('2d');const cs=getComputedStyle(document.documentElement);
function hue(c){q.fillStyle=c;const v=q.fillStyle;const r=parseInt(v.slice(1,3),16)/255,g=parseInt(v.slice(3,5),16)/255,b=parseInt(v.slice(5,7),16)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(!d)return null;let h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;return h<0?h+360:h}
const o={};for(const n of @A)o['p-'+n]=hue(cs.getPropertyValue('--p-'+n).trim());for(const n of @R)o['rg-'+n]=hue(cs.getPropertyValue('--rg-'+n).trim());return o}"""
def run(theme='light'):
    agg=collections.defaultdict(lambda:collections.defaultdict(set))
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],executable_path=os.environ.get('CHROME') or None)
        ctx=b.new_context(viewport={'width':1440,'height':900},color_scheme=theme)
        ctx.add_init_script("try{localStorage.setItem('tn-theme','%s')}catch(e){}"%theme)
        pg=ctx.new_page();pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(900)
        hues=pg.evaluate(HUEJS.replace('@A',str(ALLOW)).replace('@R',str(REG)))
        for n,act in T.STEPS+EXTRA:
            try:pg.evaluate(act)
            except Exception as e:continue
            pg.wait_for_timeout(350)
            for f in pg.evaluate(JS):
                agg[(f['h']//15*15)%360][f['sel']+' ['+f['k']+']'].add((f['c'],f['s'],f['t'],f['h']))
        b.close()
    allowed=[(k,v) for k,v in hues.items() if v is not None]
    def near(h):
        best=None
        for k,v in allowed:
            d=min(abs(h-v),360-abs(h-v))
            if best is None or d<best[1]:best=(k,d)
        return best
    bad=0
    print('== %s: 허용 hue %s'%(theme,', '.join('%s=%d'%(k,v) for k,v in allowed)))
    for h in sorted(agg):
        for s,v in agg[h].items():
            for ex in sorted(v)[:1]:
                k,d=near(ex[3])
                if d>14:
                    bad+=1;print('  위반 hue~%d %s %s S=%s %r (가장 가까운 허용 %s, Δ%d°)'%(h,s,ex[0],ex[1],ex[2],k,d))
    print('위반 %d건 (허용 hue에서 14° 초과)'%bad)
    return bad
if __name__=='__main__':
    bad=sum(run(t) for t in (sys.argv[1:] or ['light','dark']))
    sys.exit(1 if bad else 0)
