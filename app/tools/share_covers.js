// 공유 미리보기 그림: 앱이 그날 첫 화면(스토리 첫 카드)에 쓰는 그림을 날짜별로 뽑아 share_covers.json에 적습니다.
// 쓰는 법: node tools/share_covers.js <site 폴더> <출력 json>   (playwright 필요)
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||'site'), out=process.argv[3]||'share_covers.json';
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{ let f=path.join(root,decodeURIComponent(q.url.split('?')[0])); if(f.endsWith('/')) f+='index.html';
  fs.readFile(f,(e,b)=>{ if(e){r.writeHead(404);r.end();return;} r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'}); r.end(b); }); });
srv.listen(0,async()=>{ const port=srv.address().port; const {chromium}=require('playwright'); const b=await chromium.launch(); const all={};
  try{ for(const now of ['2026-11-29','2027-01-05']){ const p=await b.newPage({viewport:{width:390,height:844}});
      await p.addInitScript(()=>{ for(const [k,v] of [['v2:cbsr-tour-done','1'],['cbsr-switch-seen','1'],['cbsr-sauto','0'],['cbsr-test','1']]) localStorage.setItem(k,v); });
      await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/,r=>r.abort());
      await p.goto(`http://127.0.0.1:${port}/index.html?now=${now}`); await p.waitForFunction(()=>window.__T&&window.__T.covers,null,{timeout:30000}); await p.waitForTimeout(1500);
      for(const c of await p.evaluate(()=>__T.covers())) if(c.u) all[c.d]={label:c.label,u:c.u};
      await p.close(); } }
  finally{ await b.close(); srv.close(); }
  const n=Object.keys(all).length; if(n<300) { console.error('share_covers: 너무 적음',n); process.exit(1); }
  const so={}; for(const k of Object.keys(all).sort()) so[k]=all[k]; fs.writeFileSync(out,JSON.stringify(so).replace(/},/g,'},\n')+'\n'); console.log('share_covers:',n,'일'); });
