const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/*',r=>r.request().url().includes('127.0.0.1')?r.continue():r.abort());
await p.goto('http://127.0.0.1:8765/guide.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);
const o=await p.evaluate(()=>{const caps={};for(const k in CUT27)caps[k]=CUT27[k].CAP;
const el=document.createElement('div');document.body.appendChild(el);
const txt=h=>{el.innerHTML=h;const svgt=[...el.querySelectorAll('svg')];svgt.forEach(s=>{const t=[...s.querySelectorAll('text')].map(x=>x.textContent.trim()).filter(Boolean);const n=document.createElement('p');n.textContent='[그림 속 글자: '+t.join(' / ')+']';s.replaceWith(n)});
el.querySelectorAll('tr').forEach(r=>{const n=document.createElement('p');n.textContent='| '+[...r.children].map(c=>{c.querySelectorAll('small').forEach(s=>s.textContent=' ('+s.textContent+')');return c.innerText.replace(/\s+/g,' ').trim()}).join(' | ')+' |';r.replaceWith(n)});
el.querySelectorAll('.tb-ih b').forEach(x=>x.textContent='### '+x.textContent+' ');el.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));el.querySelectorAll('p,div,li').forEach(x=>x.append('\n'));return el.textContent.replace(/[ \t]+/g,' ').replace(/ ?\n\s*/g,'\n').trim()};
const ax={1:{name:'성막',pages:TAB27.pages.map(x=>({t:x.t,x:txt(x.h||x.html||'')}))}};for(const k in AX27)ax[k]={name:AX27[k].name,pages:AX27[k].pages.map(x=>({t:x.t,x:txt(x.h)}))};
return {PLAN,caps,ax,keys:Object.keys(TAB27.pages[0]),n:Object.keys(DATA).length}});
require('fs').writeFileSync('dump.json',JSON.stringify(o));console.log(Object.keys(o.caps).length,o.keys,o.n,Object.entries(o.ax).map(([k,a])=>k+a.name+a.pages.length+':'+a.pages.reduce((s,x)=>s+x.x.length,0)).join(' '));console.log(o.ax[2].pages[0].x.slice(0,900));console.log(o.ax[1].pages[1].x.slice(0,600));await b.close()})()
