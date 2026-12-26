// 기록 잇기 시험(Firebase 에뮬레이터: auth 9099, firestore 8080, 규칙은 app/site_src/firestore.rules). 먼저 app/build_site.py. 경로 S, N은 자기 환경에 맞게
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const S='/home/user/src/app/site',N='/tmp/w/fb/node_modules/firebase/';
const hook='window.__T={get mem(){return mem},syncNow:l=>syncNow(l),save:()=>save(),qPut,qtOf,memCut,mergeMem,rollY,ownerGuard};window.addEventListener("online"';
let bad=0;const ok=(n,c,x)=>{console.log((c?'통과 ':'실패 ')+n,c?'':JSON.stringify(x));if(!c)bad++;};
(async()=>{const b=await chromium.launch({args:['--disable-web-security']});
const dev=async()=>{const c=await b.newContext({serviceWorkers:'block'});await c.route('**/*',r=>{const u=new URL(r.request().url());
 if(u.host==='127.0.0.1:9099'||u.host==='127.0.0.1:8080')return r.continue();
 if(u.host==='www.gstatic.com'&&/firebasejs/.test(u.pathname))return r.fulfill({path:N+path.basename(u.pathname)});
 if(u.host!=='localhost')return r.abort();
 const f=path.join(S,decodeURIComponent(u.pathname));if(!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:''});
 if(u.pathname==='/config.js')return r.fulfill({contentType:'text/javascript',body:'window.CBSR_FIREBASE_CONFIG={apiKey:"x",projectId:"demo-cbsr",authDomain:"x",appId:"1:1:web:1",emulator:true};window.CBSR_LOGIN=true;'});
 if(u.pathname==='/index.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(f,'utf8').replace('window.addEventListener("online"',()=>hook)});
 r.fulfill({path:f});});return c;};
const open=async c=>{const p=await c.newPage();p.on('pageerror',e=>console.log('  오류',e.message.slice(0,160)));await p.goto('http://localhost/index.html');await p.waitForFunction(()=>window.__T&&window.SYNC);return p;};
const login=(p,id)=>p.evaluate(async id=>{await firebase.auth().signInWithCredential(firebase.auth.GoogleAuthProvider.credential(JSON.stringify({sub:id,email:id+'@example.com',email_verified:true})));},id);
const wait=(p,ms)=>p.waitForTimeout(ms);
const srv=async(p)=>p.evaluate(async()=>{const u=firebase.auth().currentUser;const d=(await firebase.firestore().doc('users/'+u.uid).get({source:'server'})).data();return {n:d.n,len:d.data.length,at:d.updatedAt,data:d.data?JSON.parse(d.data):await SYNC.pull()};});
const put=(p,k,f,v)=>p.evaluate(([k,f,v])=>{const q=__T.qtOf(k);__T.qPut(q,f,v);__T.save();},[k,f,v]);
const R=Date.now().toString(36);
const [c1,c2,c3]=[await dev(),await dev(),await dev()];
const [p1,p2,p3]=await Promise.all([open(c1),open(c2),open(c3)]);
await login(p1,'A'+R);await wait(p1,2500);await login(p2,'A'+R);await wait(p2,2500);
await put(p1,'1-4','obs1','첫째 답');await wait(p1,50);await put(p2,'1-4','obs2','둘째 답');
await p1.evaluate(()=>__T.syncNow(true));await p2.evaluate(()=>__T.syncNow(true));await p1.evaluate(()=>__T.syncNow(true));
const q=p=>p.evaluate(()=>{const q=__T.mem.qt['1-4'];return [q.obs1,q.obs2,q.obs];});
let a=await q(p1),z=await q(p2);ok('두 기기에서 다른 물음에 답함',a.join()==='첫째 답,둘째 답,첫째 답\n둘째 답'&&z.join()===a.join(),[a,z]);
// 동시 저장
await Promise.all([put(p1,'2-1','med','하나'),put(p2,'2-2','med','둘')]);await Promise.all([p1.evaluate(()=>__T.syncNow()),p2.evaluate(()=>__T.syncNow())]);await wait(p1,7000);
let s=await srv(p1);ok('두 기기 동시 저장',s.data.y365.qt['2-1']?.med==='하나'&&s.data.y365.qt['2-2']?.med==='둘',Object.keys(s.data.y365.qt));
// 쓰고 곧바로 나가기
await put(p1,'2-3','med','나가기 직전');p1.evaluate(()=>{__T.syncNow();});await put(p1,'2-4','med','더 직전');
const lo=await p1.evaluate(async()=>{const x=await __T.syncNow(true);return x&&await SYNC.logout();});
s=await srv(p2);ok('쓰고 곧바로 나가기',lo&&s.data.y365.qt['2-4']?.med==='더 직전'&&s.data.y365.qt['2-3']?.med==='나가기 직전',lo);
// 다른 사람이 들어옴
await login(p1,'B'+R);await wait(p1,5000);await p1.waitForFunction(()=>window.__T&&SYNC.loggedIn());await wait(p1,3500);
s=await srv(p1);ok('다른 계정으로 들어오면 섞이지 않음',!s.data.y365?.qt?.['2-4']&&!(await p1.evaluate(()=>__T.mem.qt['2-4'])),s);
await put(p1,'3-1','med','B의 글');await p1.evaluate(()=>__T.syncNow(true));
// 저장 도중 계정 바뀜 B->A
await put(p1,'3-2','med','B의 글2');await p1.evaluate(id=>{__T.syncNow();return firebase.auth().signInWithCredential(firebase.auth.GoogleAuthProvider.credential(JSON.stringify({sub:id,email:id+'@example.com',email_verified:true})));},'A'+R);
await wait(p1,8000);await p1.waitForFunction(()=>window.__T&&SYNC.loggedIn());await wait(p1,3500);
s=await srv(p2);ok('저장하는 사이 계정이 바뀜',!s.data.y365.qt['3-1']&&!s.data.y365.qt['3-2']&&s.data.y365.qt['2-4'],Object.keys(s.data.y365.qt));
ok('바뀐 계정 기록이 보임',!!(await p1.evaluate(()=>__T.mem.qt['2-4']&&!__T.mem.qt['3-1'])));
// 저장 공간 부족에서 계정 바꿈
await login(p3,'C'+R);await wait(p3,2500);await put(p3,'4-1','med','C의 글');await p3.evaluate(()=>__T.syncNow(true));
await p3.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(/y365$/.test(k)&&window.__full&&!/C의 글/.test(v))throw new Error('Quota');return o.call(this,k,v);};window.__full=1;});
await login(p3,'A'+R);await wait(p3,4500);
let L=await p3.evaluate(()=>[localStorage.getItem('cbsr-owner'),/C의 글/.test(localStorage.getItem('rjnote:y365')||''),SYNC.uid()]);
s=await srv(p2);ok('저장 공간이 없을 때 계정 바꿈',L[1]&&L[0]!==L[2]&&!s.data.y365.qt['4-1'],L);
// 큰 기록
await p2.evaluate(()=>{for(let i=0;i<60;i++)__T.qPut(__T.qtOf('9-'+i),'med','가'.repeat(5000));__T.save();});let big=await p2.evaluate(()=>__T.syncNow(true));s=await srv(p2);
ok('큰 기록을 나눠 저장',big&&s.n>1&&s.data.y365.qt['9-59'].med.length===5000,[big,s.n,s.len]);
await p2.evaluate(()=>{for(let i=0;i<60;i++)__T.qPut(__T.qtOf('9-'+i),'med','');__T.save();});big=await p2.evaluate(()=>__T.syncNow(true));s=await srv(p2);
ok('다시 작아짐',big&&s.n===0&&s.data.y365.qt['2-4'].med==='더 직전',[big,s.n]);
// 인터넷이 끊겼다 이어짐
await c2.setOffline(true);await put(p2,'5-1','med','끊긴 때 쓴 글');await wait(p2,4000);await c2.setOffline(false);await wait(p2,9000);
s=await srv(p2);ok('끊겼다 이어지면 올라감',s.data.y365.qt['5-1']?.med==='끊긴 때 쓴 글');
// 두 탭
const p4=await open(c2);await wait(p4,1500);await put(p4,'6-1','med','탭2');await wait(p4,300);await put(p2,'6-2','med','탭1');await wait(p4,500);
const T=await p4.evaluate(()=>{const m=JSON.parse(localStorage.getItem('rjnote:y365'));return [m.qt['6-1']?.med,m.qt['6-2']?.med,__T.mem.qt['6-2']?.med];});ok('탭 둘에서 씀',T.join()==='탭2,탭1,탭1',T);
// 셈만 하는 것
const U=await p2.evaluate(()=>{const {memCut,mergeMem,rollY}=__T,R=100,o=[];
 const c=memCut({qt:{k:{obs1:'옛',obs2:'새',obs:'옛\n새',med:'옛 글',done:true,doneAt:'x',ft:{obs1:50,obs2:150,obs:150,med:50,done:50}}}},R).qt.k;o.push(c.obs==='새'&&!c.med&&!c.done&&!c.obs1);
 const r=rollY({ed:2026,resetAt:9,done:{},qt:{}},2027);o.push(r.hist[2026].resetAt===9);
 const m=mergeMem({qt:{k:{obs1:'가',obs:'가',ft:{obs1:5,obs:5}}}},{qt:{k:{obs:'가이드북에서 고침',ft:{obs:9}}}}).qt.k;o.push(m.obs==='가이드북에서 고침');return o;});ok('지운 뒤 한 칸만·해 넘김·따로 고친 글',U.every(Boolean),U);
await b.close();console.log(bad?'실패 '+bad:'모두 통과');process.exit(bad?1:0);})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
