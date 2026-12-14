/* 청년부 주보 체험판 (2026-12-14 목사님). 주소 끝에 ?demo=1 을 붙이면 켜짐.
   로그인 없이 제작기와 열람 화면을 써 볼 수 있게, 서버(Firebase) 대신 이 브라우저의 저장 칸(localStorage)만 씀.
   실제 주보·생일 명단·편집자 명단에는 닿지 않음. 생일 명단은 지어낸 것, 예전 주보 견본은 이름을 가린 것. */
(() => {
  const on = /[?&]demo=1\b/.test(location.search);
  window.JUBO_DEMO = on; window.JUBO_DEMO_Q = on ? '&demo=1' : '';
  if (!on) return;
  const KEY = 'jubo-demo-db-v1';
  let DB = {}; try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } };
  const stamp = ms => ({ toDate: () => new Date(ms), toMillis: () => ms, seconds: Math.floor(ms / 1000) });
  const TS = { __now: 1 };
  const pack = o => { const r = {}; Object.keys(o).forEach(k => { const v = o[k]; r[k] = v === TS ? { __ts: Date.now() } : v && typeof v.toMillis === 'function' ? { __ts: v.toMillis() } : v; }); return r; };
  const open = o => { const r = {}; Object.keys(o || {}).forEach(k => { const v = o[k]; r[k] = v && typeof v === 'object' && v.__ts ? stamp(v.__ts) : v; }); return r; };
  const snap = path => ({ id: path.split('/').pop(), exists: path in DB, data: () => (path in DB ? open(DB[path]) : undefined) });
  const put = (path, data, opt) => { DB[path] = Object.assign({}, opt && opt.merge ? DB[path] || {} : {}, pack(data)); };
  const doc = path => ({
    path, id: path.split('/').pop(),
    get: async () => { await seeded; return snap(path); },
    set: async (data, opt) => { put(path, data, opt); keep(); },
    delete: async () => { delete DB[path]; keep(); }
  });
  const coll = (name, from) => ({
    where: (f, op, v) => coll(name, v),
    orderBy: () => coll(name, from),
    get: async () => { await seeded; const docs = Object.keys(DB).filter(k => k.startsWith(name + '/') && (!from || k.slice(name.length + 1) >= from)).sort().map(snap); return { docs, size: docs.length, empty: !docs.length }; }
  });
  /* 열람 화면부터 열어도 볼 주보가 있게: 예전 주보 견본(이름 가린 것)을 열람용으로 먼저 넣어 둠. 제작기를 열면 제작기가 편집용까지 마저 넣음 */
  const seeded = Object.keys(DB).some(k => k.startsWith('jubo/')) ? Promise.resolve() : fetch('jubo_old.json').then(r => r.json()).then(J => {
    ((J && J.jubo) || []).forEach(j => { if (/^\d{4}-\d{2}-\d{2}$/.test(j.date || '') && !DB['jubo/' + j.date]) DB['jubo/' + j.date] = { d: JSON.stringify(j), at: { __ts: Date.now() } }; });
    keep();
  }).catch(() => { });
  const fs = () => ({
    doc, collection: n => coll(n), useEmulator() { },
    batch: () => { const ops = []; return { set: (d, data, opt) => ops.push(() => put(d.path, data, opt)), delete: d => ops.push(() => { delete DB[d.path]; }), commit: async () => { ops.forEach(f => f()); keep(); } }; }
  });
  fs.FieldPath = { documentId: () => '__name__' };
  fs.FieldValue = { serverTimestamp: () => TS };
  fs.Timestamp = { now: () => stamp(Date.now()) };
  const user = { uid: 'demo', email: '', displayName: '체험하는 사람', isAnonymous: false };
  const auth = () => ({
    currentUser: user, useEmulator() { },
    getRedirectResult: async () => null,
    onAuthStateChanged: cb => { setTimeout(() => cb(user), 0); return () => { }; },
    signOut: async () => { location.href = 'jubo.html?demo=1'; },
    signInWithPopup: async () => ({ user }), signInWithRedirect: async () => { }, signInWithEmailAndPassword: async () => ({ user })
  });
  auth.GoogleAuthProvider = function () { this.setCustomParameters = () => { }; };
  window.firebase = { apps: [1], initializeApp() { }, firestore: fs, auth };

  /* 처음 한 번: 체험용 권한과 지어낸 생일 명단. 예전 주보 견본(이름 가린 것)은 제작기가 열릴 때 스스로 넣음 */
  if (!DB['admins/demo']) {
    DB['admins/demo'] = { ok: true };
    DB['juboConf/common'] = { d: JSON.stringify({ roster: ['12/3 한가람 형제', '12/9 서다온 자매', '12/17 민들레 자매', '12/24 강바다 형제', '1/5 온누리 형제', '1/12 진달래 자매', '1/21 나루터 형제', '2/2 봄이랑 자매'].join('\n'), bdayAuto: true, bdayRange: 'past', pub: { news: 'mask', account: 'show' } }), at: { __ts: Date.now() } };
    DB['juboEditors/sample@example.com'] = { name: '견본 편집자', at: { __ts: Date.now() } };
    keep();
  }

  /* 화면을 옮겨도 체험판에 머물게: 주소에 demo=1 을 이어 붙임 */
  const withDemo = u => { try { const x = new URL(u, location.href); if (x.origin === location.origin && /jubo(_edit)?\.html$/.test(x.pathname) && !x.searchParams.has('demo')) { x.searchParams.set('demo', '1'); return x.href; } } catch (e) { } return u; };
  const rs = history.replaceState.bind(history);
  history.replaceState = (s, t, u) => rs(s, t, u == null ? u : withDemo(u));
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (a) a.href = withDemo(a.href); }, true);

  /* 맨 위 알림 띠 */
  const bar = () => {
    if (/[?&]preview=1\b/.test(location.search)) return;   // 제작기 안의 미리보기 창에는 띠를 넣지 않음
    const el = document.createElement('div'); el.id = 'demoBar';
    el.style.cssText = 'position:relative;z-index:8;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 12px;padding:8px 12px;background:#2f4a6b;color:#fff;font-size:13.5px;line-height:1.45;text-align:center';
    const edit = /jubo_edit\.html$/.test(location.pathname);
    el.innerHTML = '<span><b>체험판</b> · 여기서 고치고 올린 것은 이 기기에만 남고, 실제 주보는 바뀌지 않습니다. 생일 명단은 지어낸 것입니다.</span>'
      + `<a href="${edit ? 'jubo.html' : 'jubo_edit.html'}?demo=1" style="color:#fff;font-weight:700">${edit ? '열람 화면 체험' : '제작기 체험'} ›</a>`
      + '<button type="button" id="demoReset" style="border:1px solid rgba(255,255,255,.6);background:none;color:#fff;border-radius:999px;padding:3px 11px;font:inherit;font-size:12.5px;cursor:pointer">처음으로 되돌리기</button>';
    document.body.insertBefore(el, document.body.firstChild);
    let armed = 0;
    el.querySelector('#demoReset').addEventListener('click', ev => {
      const b = ev.currentTarget;
      if (!armed) { armed = setTimeout(() => { armed = 0; b.textContent = '처음으로 되돌리기'; }, 4000); b.textContent = '한 번 더 누르면 되돌립니다'; return; }
      localStorage.removeItem(KEY); location.href = location.pathname + '?demo=1';
    });
  };
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
})();
