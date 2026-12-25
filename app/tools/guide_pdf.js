// 가이드북 한 권을 PDF로: 작업실(guide.html)의 '이 분기(권)' 인쇄를 그대로 눌러 A5 PDF로 저장합니다(2026-12-22 목사님: 앱에서 내려받기).
// 쓰는 법: node tools/guide_pdf.js <site 폴더> <출력 pdf> [권(달) 번호=1] [예전 지문 파일]   (playwright 필요)
// 지도 음영 조각(terr…)은 바다처럼 원래 없는 자리가 있어(아래 배율이 대신 보임) 없는 파일로 치지 않습니다.
// 원고·그림이 그대로면 다시 만들지 않습니다(지문이 같음). 넘치는 날, 못 받은 글꼴·그림이 있으면 만들지 않고 실패로 끝납니다.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(process.argv[2]||'site'), out=process.argv[3]||'guide.pdf', vol=+(process.argv[4]||1), prev=process.argv[5];
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const used=new Map([['tool',crypto.createHash('sha1').update(fs.readFileSync(__filename)).digest('hex')]]), bad=[];
const srv=http.createServer((q,r)=>{ const rel=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,''), f=path.join(root,rel);
  fs.readFile(f,(e,b)=>{ if(e){ if(rel!=='favicon.ico'&&!/^terr[hmw]i?\//.test(rel)) bad.push('없는 파일 '+rel); r.writeHead(404);r.end();return;} used.set(rel,crypto.createHash('sha1').update(b).digest('hex')); r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'}); r.end(b); }); });
srv.listen(0,'127.0.0.1',async()=>{ const {chromium}=require('playwright'); const b=await chromium.launch({args:['--font-render-hinting=none']}); let code=0; // 서버의 화면 없는 크롬은 글자 폭을 정수 픽셀로 맞춰(가 11.6→12px) 줄이 늘어나므로 끔(12-25)
  try{ const p=await b.newPage({viewport:{width:1400,height:900}});
    // 음영 조각은 원래 없는 것(바다)도 브라우저에 따라 실패로 알려 오므로 여기서 세지 않고, 인쇄 화면이 적은 __tileBad로 봄(12-25)
    p.on('requestfailed',q=>{ if(!/\/terr[hmw]i?\//.test(q.url())) bad.push('못 받음 '+q.url().slice(0,120)+' '+(q.failure()||{}).errorText); });
    p.on('dialog',d=>d.dismiss());
    await p.addInitScript(()=>{ window.print=()=>{ window.__printed=1; }; });
    // jsdelivr가 막힌 곳(작업용 컨테이너)에서는 같은 파일을 GitHub에서 받음
    if(process.env.FONT_RAW) await p.route(/cdn\.jsdelivr\.net\/gh\//,async r=>{ const u=r.request().url().replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/([^@]+)@([^/]+)\//,'https://raw.githubusercontent.com/$1/$2/'); const x=await fetch(u); await r.fulfill({status:x.status,body:Buffer.from(await x.arrayBuffer()),headers:{'access-control-allow-origin':'*','content-type':'font/woff2'}}); });
    await p.goto(`http://127.0.0.1:${srv.address().port}/guide.html`,{waitUntil:'load'}); await p.waitForTimeout(2500); await p.evaluate(()=>penReady); if(!await p.evaluate(()=>PENOK)) bad.push('만화 글꼴');
    const first=await p.evaluate(v=>{ const i=PLAN.findIndex(x=>x.m===v); const m=document.getElementById('selM'), d=document.getElementById('selD'); return {i,m:[...m.options].map(o=>o.value).slice(0,14),d:[...d.options].map(o=>o.value).slice(0,4),cur:typeof cur!=='undefined'?cur:null}; },vol);
    if(process.env.DEBUG) console.log(first);
    await p.evaluate(v=>{ cur=PLAN.findIndex(x=>x.m===v); const s=document.getElementById('selPrint'); s.value='book'; document.getElementById('btnPrint').click(); },vol);
    await p.waitForFunction(()=>window.__printed||/넘치는/.test(document.getElementById('status').textContent),null,{timeout:180000});
    const st=await p.evaluate(()=>document.getElementById('status').textContent); console.log(st);
    if(/넘치는/.test(st)) throw new Error('넘치는 날이 있음');
    await p.evaluate(async()=>{ const r=document.getElementById('printroot'); r.style.cssText='display:block;position:absolute;left:-99999px;top:0'; r.getBoundingClientRect(); await document.fonts.ready; await Promise.all([...r.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))); r.style.cssText=''; });
    const ff=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='error').map(f=>f.family)); if(ff.length) bad.push('글꼴 '+[...new Set(ff)]);
    bad.push(...(await p.evaluate(()=>window.__tileBad||['지도 음영을 불러오지 않음'])).map(u=>'못 받은 지도 조각 '+u));
    if(bad.length) throw new Error([...new Set(bad)].slice(0,8).join(' / '));
    const pages=await p.evaluate(()=>document.querySelectorAll('#printroot > .pg').length);
    const sig=crypto.createHash('sha1').update(vol+[...used].sort().map(x=>x.join(':')).join('\n')).digest('hex');
    let old=''; try{ old=fs.readFileSync(prev,'utf8').trim(); }catch(e){}
    if(sig===old){ console.log('원고가 그대로라 PDF를 다시 만들지 않음'); }
    else { await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,timeout:120000}); fs.writeFileSync(out.replace(/\.pdf$/,'.sig'),sig+'\n'); console.log('guide_pdf:',vol+'권',pages+'쪽',(fs.statSync(out).size/1048576).toFixed(1)+'MB'); }
  }catch(e){ console.error('guide_pdf 실패:',e.message); code=1; }
  finally{ await b.close(); srv.close(); process.exit(code); } });
