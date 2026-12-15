import re
import os; d=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
css=open(d+'src/style.css').read().replace("url('assets/","url('assets/")
import json
_p=json.load(open(d+'src/palantir_links.json'))
_h=json.load(open(d+'src/hub_links.json'))
_keep=['name','ticker','relationship_type','relationship_label','description','date','evidence_url','confidence','US_gov_contract_line','opposes_palantir_or_musk','opposes_reason','in_graph_id','us_domiciled','defense_related','note','entity_kind','market']
_pl={'types':_p['types'],'connections':[{k:c.get(k) for k in _keep} for c in _p['connections']],'unverified':_p['unverified_미확인']}
_m=json.load(open(d+'src/milestones.json'))
_ms={'meta':{k:_m['meta'][k] for k in ('as_of','status_class','auto_last_refreshed_date')},'companies':{c['id']:{k:c[k] for k in ('name','ticker','coverage','coverage_note','last_checked','items','needs_reresearch') if k in c} for c in _m['companies']}}
_lg=open(d+'src/logos.json').read()
_fc=open(d+'src/faces.json').read()
_pf=open(d+'src/pfaces.json').read()
_rr=open(d+'src/report_rows.json').read()
# report_rows.json 의 src 는 주소만. 주소가 아닌 글(다른 열이 밀려 들어온 값)이면 빌드를 멈춘다
for _k,_v in json.loads(_rr).items():
    _bad=[x for x in (_v.get('src') or []) if not str(x).startswith(('http://','https://'))]
    if _bad: raise SystemExit(f'report_rows.json {_k}: 주소가 아닌 출처 {_bad[0][:60]!r}')
extra='const PLINKS='+json.dumps(_pl,ensure_ascii=False,separators=(',',':'))+';const HUBLINKS='+json.dumps(_h,ensure_ascii=False,separators=(',',':'))+';const MILESTONES='+json.dumps(_ms,ensure_ascii=False,separators=(',',':'))+';const LOGOS='+_lg+';const FACES='+_fc+';const PFACES='+_pf+';const REPORT='+_rr+';'
html=f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light">
<script>(function(){{var t=null;try{{t=localStorage.getItem("tn-theme")}}catch(e){{}}if(t!=="light"&&t!=="dark"){{t=(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches)?"light":"dark"}}document.documentElement.dataset.theme=t}})();</script>
<title>Peter Thiel Network Dashboard · 2026-10-02</title>
<meta name="description" content="틸 네트워크 × System of Systems 리서치 대시보드 (리서치 우선순위, 투자 권유 아님)">
<style>{css}</style></head><body>
{open(d+'src/body.html').read()}
<script src="assets/d3.min.js"></script>
<script>{open(d+'src/data.js').read()}</script>
<script>{extra}</script>
<script>{open(d+'src/prices.js').read()}</script>
<script>{open(d+'src/lens_data.js').read()}</script>
<script>{open(d+'src/people_data.js').read()}</script>
<script>{open(d+'src/sec_auto.js').read() if os.path.exists(d+'src/sec_auto.js') else 'const SEC_AUTO={as_of:null,byId:{}};'}</script>
<script>{open(d+'src/sec_val.js').read() if os.path.exists(d+'src/sec_val.js') else 'const SEC_VAL={as_of:null,by:{},px2:{}};'}</script>
<script>{open(d+'src/option_gate_data.js').read() if os.path.exists(d+'src/option_gate_data.js') else 'const OPTION_GATE_AS_OF=null;const OPTION_RUNWAY={};const OPTION_CATALYST={};'}</script>
<script>{open(d+'src/kr_proof.js').read() if os.path.exists(d+'src/kr_proof.js') else 'const KR_PROOF={as_of:null,byId:{}};'}</script>
<script>{open(d+'src/proof_manual.js').read() if os.path.exists(d+'src/proof_manual.js') else 'const PROOF_MANUAL={};'}</script>
<script>{open(d+'src/clinical_auto.js').read() if os.path.exists(d+'src/clinical_auto.js') else 'const CLINICAL_AUTO={as_of:null,byId:{}};'}</script>
<script>{open(d+'src/x_posts_auto.js').read() if os.path.exists(d+'src/x_posts_auto.js') else 'const X_POSTS={as_of:null,byId:{},signals:{},influencers:{}};'}</script>
<script>{open(d+'src/app.js').read().replace('/*@NV2*/',open(d+'src/network_v2.js').read())}</script>
</body></html>'''
open(d+'index.html','w').write(html)
print(len(html))
