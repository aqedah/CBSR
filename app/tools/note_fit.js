// 부록 '날마다 읽는 해설'의 쪽 나눔 재기: guide.html NOTE27에 넣을 값을 찍음. 해설(note)을 많이 고쳤으면 다시 돌림.
//   (cd app/site_src && python3 -m http.server 8765 &)  NODE_PATH=$(npm root -g) FONTS=<@fontsource 폴더> node note_fit.js
const {chromium}=require('playwright'),fs=require('fs'); const FS=(process.env.FONTS||'')+'/';
const css=FS==='/'?null:[['noto-sans-kr',[300,400,700]],['noto-serif-kr',[400,700]]].map(([n,ws])=>ws.map(w=>fs.readFileSync(FS+n+'/'+w+'.css','utf8').replace(/url\(\.\/files\//g,`url(http://fontsrv/${n}/files/`)).join('\n')).join('\n');
(async()=>{ const b=await chromium.launch(), pg=await b.newPage({viewport:{width:1300,height:900}});
  if(css){ await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:css})); await pg.route('http://fontsrv/**',r=>r.fulfill({path:FS+new URL(r.request().url()).pathname.slice(1)})) }
  pg.on('pageerror',e=>console.log('PE',e.message.slice(0,200)));
  await pg.goto('http://localhost:8765/guide.html?embed=1&no=13&side=L',{waitUntil:'networkidle'});
  const [Q0,Q1]=(process.argv[2]||'1-12').split('-').map(Number); for(let q=Q0;q<=Q1;q++) console.log(await pg.evaluate(async q=>{ const j=await (await fetch('guide_qt.json')).json(); Object.assign(DATA,j.qt); const D=qDays(q); NOTE27[q]=[1.6,9,D.length]; let res='';
    document.body.innerHTML=pNote(q,80,0); const l=document.querySelector('.ntl'); l.style.cssText='display:block;height:auto'; document.querySelector('.pg').style.height='auto'; await document.fonts.ready; await new Promise(r=>setTimeout(r,300));
    let best=null; for(const [N,lh,fs] of [8,10,12].flatMap(N=>[8.8,9,9.2].flatMap(z=>[1.65,1.6,1.55,1.5].map(l=>[N,l,z])))){ if(best&&best.N<N) break; document.querySelector('.ntl').style.setProperty('--nlh',lh); document.querySelector('.ntl').style.setProperty('--nfs',fs+'pt'); const mm=document.querySelector('.pg').getBoundingClientRect().width/148, H=[...document.querySelectorAll('.nt')].map(e=>e.getBoundingClientRect().height/mm), n=H.length, G=4, CAP=k=>k?184:163.2;
      // N쪽에 고르게: 가장 빈 쪽의 빈자리가 작게
      const f=Array.from({length:N+1},()=>Array(n+1).fill(1e9)), from=f.map(r=>r.slice()); f[0][0]=0;
      for(let k=0;k<N;k++) for(let i=0;i<n;i++) if(f[k][i]<1e9){ let h=-G; for(let e=i;e<n;e++){ h+=H[e]+G; if(h>CAP(k)) break; const c=f[k][i]+(k===N-1?.3:1)*(CAP(k)-h)**2+(k===N-1&&e-i<2?1e5:0); if(c<f[k+1][e+1]){ f[k+1][e+1]=c; from[k+1][e+1]=i } } }
      if(f[N][n]<1e9){ const o=[]; let e=n; for(let k=N;k>0;k--){ const i=from[k][e]; o.unshift(e-i); e=i } let i=0; const left=o.map((c,k)=>{ const h=H.slice(i,i+c).reduce((a,b)=>a+b+G,-G); i+=c; return (CAP(k)-h).toFixed(0) }); const w=Math.max(...left.slice(0,-1).map(Number),left[N-1]*.55)+(fs<9?4:0); if(!best||w<best.w) best={N,w,t:`${q}:[${lh},${fs},${o.join()}]  남는 mm ${left.join()}`} } }
    return best?best.t:q+' 12쪽에도 안 들어감 '+H.reduce((a,b)=>a+b+G,0).toFixed(0) },q));
  await b.close() })();
