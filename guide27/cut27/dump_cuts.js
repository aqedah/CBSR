const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.route(/fonts\.googleapis|gstatic|jsdelivr|firebase/,r=>r.abort());
await pg.goto('http://localhost:8765/guide.html?embed=1&no=3&side=L',{waitUntil:'load'});await pg.waitForTimeout(400);
const d=await pg.evaluate(()=>{const o=[];for(let n=1;n<=84;n++){const P=PLAN.find(x=>x.no===n),D=CUT27[n];o.push({no:n,m:P.m,d:P.d,t:P.t,cuts:D?D.P.map((s,i)=>({svg:s,cap:D.CAP[i][0],ref:D.CAP[i][1]})):[]})}return o});
fs.writeFileSync('/tmp/f3/rev/dump.json',JSON.stringify(d));console.log(d.length,d.filter(x=>x.cuts.length===8).length);await b.close()})();
