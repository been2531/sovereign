const fs=require('fs'),vm=require('vm');
const ctx={console};vm.createContext(ctx);
let code='';for(const f of ['data.js','lens_data.js','people_data.js'])code+=fs.readFileSync((process.env.ROOT||'.')+'/src/'+f,'utf8')+'\n';
code+='\nthis.__o={CO,GOVD,COMPOUND,PARA,SECRET,FOUNDER,AIACC,LEADERS,HUBS};';vm.runInContext(code,ctx);
const o=ctx.__o;
const shape=v=>v==null?null:Object.keys(v);
console.error('GOVD shape',shape(Object.values(o.GOVD)[0]),'COMPOUND',typeof Object.values(o.COMPOUND)[0],'PARA',shape(Object.values(o.PARA)[0]),'SECRET',shape(Object.values(o.SECRET)[0]),'FOUNDER',shape(Object.values(o.FOUNDER)[0]),'AIACC',shape(Object.values(o.AIACC)[0]),'LEADERS',JSON.stringify(Object.values(o.LEADERS)[0]).slice(0,200));
const urls=v=>{const a=[];const w=x=>{if(typeof x==='string'){if(/^https?:/.test(x))a.push(x)}else if(Array.isArray(x))x.forEach(w);else if(x&&typeof x==='object')Object.values(x).forEach(w)};w(v);return [...new Set(a)]};
const out=o.CO.map(c=>({id:c.id,name:c.name,tk:c.tk,px:c.px,cat:c.cat,st:c.st,sc:c.sc,src:c.src||[],
 axis:{gov:urls((o.GOVD[c.id]||{}).src),mono:urls(o.COMPOUND[c.id]),para:urls(o.PARA[c.id]),secret:urls((o.SECRET[c.id]||{}).src),lead:urls((o.FOUNDER[c.id]||{}).src),ai:urls((o.AIACC[c.id]||{}).src),leaders:urls(o.LEADERS[c.id])},
 has:{gov:!!o.GOVD[c.id],mono:!!o.COMPOUND[c.id],para:!!o.PARA[c.id],secret:!!o.SECRET[c.id],lead:!!o.FOUNDER[c.id],ai:!!o.AIACC[c.id]}}));
fs.writeFileSync((process.env.CACHE||'research/tools/cache')+'/co_dump.json',JSON.stringify(out));
console.log(out.length);
