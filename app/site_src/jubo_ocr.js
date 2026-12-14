/* 헌신·절기예배 순서지 사진 → 예배 이름·사회·순서 (12-14 목사님)
   글자 읽기는 tesseract.js(한국어)로 이 브라우저 안에서 함. 처음 쓸 때만 프로그램과 한국어 자료(약 8MB)를 받음.
   순서지 꼴: 맨 위 큰 제목, "사회 : 이름", 줄마다 [순서] ---- [가운데 글] ---- [맡은 이(둘째 줄에 직분)].
   1) 사진 전체를 한 번 읽어 점선 줄을 찾고 → 줄 위치와 세 칸(순서/가운데/맡은 이)의 경계를 정함
   2) 세 칸을 따로 잘라 다시 읽고, 읽은 줄마다 가장 가까운 점선 줄에 붙임 */
(function () {
  const TV = '5.1.1', CDN = 'https://cdn.jsdelivr.net/npm/';
  const LABELS = ['경배와찬양', '신앙고백', '찬송', '찬양', '대표기도', '기도인도', '교회소식', '광고', '성경봉독', '설교', '말씀', '기도', '봉헌', '봉헌기도',
    '축도', '특송', '시상', '소개', '환영', '헌금', '성찬', '세례', '간증', '결단기도', '파송', '주기도문', '합심기도', '영상', '축하', '인사', '폐회', '개회', '묵도', '송영', '교독', '찬양과경배'];
  let worker = null;
  async function getWorker(say) {
    if (worker) return worker;
    if (!window.Tesseract) {
      say('글자 읽기 프로그램을 받는 중…');
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = CDN + 'tesseract.js@' + TV + '/dist/tesseract.min.js'; s.onload = ok; s.onerror = () => no(new Error('글자 읽기 프로그램을 받지 못했습니다.')); document.head.appendChild(s); });
    }
    say('한국어 자료를 받는 중… (처음 한 번, 약 8MB)');
    worker = await Tesseract.createWorker('kor', 1, {
      workerPath: CDN + 'tesseract.js@' + TV + '/dist/worker.min.js',
      corePath: CDN + 'tesseract.js-core@' + TV,
      langPath: CDN + '@tesseract.js-data/kor/4.0.0_best_int'
    });
    await worker.setParameters({ tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' });
    return worker;
  }
  function loadImg(file) {
    return new Promise((ok, no) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('그림 파일을 열지 못했습니다.')); im.src = u; });
  }
  /* 흑백으로 바꿔 글자만 또렷하게(밝은 바탕 그림은 흰색으로 날아감) */
  function toBW(im) {
    const k = Math.min(2, 2000 / im.naturalWidth), W = Math.round(im.naturalWidth * k), H = Math.round(im.naturalHeight * k);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const v = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2] > 150 ? 255 : 0; p[i] = p[i + 1] = p[i + 2] = v; }
    g.putImageData(d, 0, 0); return c;
  }
  function crop(c, x0, y0, x1, y1, k) {
    k = k || 1;
    x0 = Math.max(0, Math.round(x0)); y0 = Math.max(0, Math.round(y0)); x1 = Math.min(c.width, Math.round(x1)); y1 = Math.min(c.height, Math.round(y1));
    const w = Math.max(1, x1 - x0), h = Math.max(1, y1 - y0), o = document.createElement('canvas'); o.width = Math.round(w * k); o.height = Math.round(h * k);
    const g = o.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, o.width, o.height); g.drawImage(c, x0, y0, w, h, 0, 0, o.width, o.height);
    return { c: o, x0, y0, k };
  }
  async function lines(w, c, dx, dy, k) {
    k = k || 1;
    const { data } = await w.recognize(c, {}, { blocks: true, text: true });
    const out = [];
    (data.blocks || []).forEach(b => b.paragraphs.forEach(p => p.lines.forEach(l => {
      out.push({ t: l.text.replace(/\s+$/, ''), y0: l.bbox.y0 / k + dy, y1: l.bbox.y1 / k + dy, x0: l.bbox.x0 / k + dx, x1: l.bbox.x1 / k + dx,
        words: l.words.map(x => ({ t: x.text, c: x.confidence, x0: x.bbox.x0 / k + dx, x1: x.bbox.x1 / k + dx, y0: x.bbox.y0 / k + dy, y1: x.bbox.y1 / k + dy })) });
    })));
    return out;
  }
  const isDash = t => t.length >= 3 && (t.match(/[-–—_=~ㅡ一]/g) || []).length >= t.length * 0.6;
  const clean = t => t.replace(/[-–—_=~ㅡ一]{2,}/g, ' ').replace(/[|｜、。，,"'`^*\[\]{}<>«»]/g, ' ').replace(/(\d)\s*[;：]\s*(\d)/g, '$1:$2')
    .replace(/([가-힣]{2,3})(담임목사|목사|전도사|집사|장로|권사|청년|형제|자매|교사|성도)(?![가-힣])/g, '$1 $2').replace(/([가-힣])(\d)/g, '$1 $2')
    .replace(/\s+/g, ' ').replace(/^[\s.·:;_\-~]+|[\s.·:;_\-~]+$/g, '').trim();
  function dist(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  /* 순서 이름은 흔한 이름에 가까우면 그것으로 고침(대표?→대표기도, 트소→특송). 자모 단위로 견줌 */
  const jamo = t => [...t].map(ch => { const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return ch; return String.fromCharCode(0x1100 + Math.floor(c / 588), 0x1161 + Math.floor(c % 588 / 28)) + (c % 28 ? String.fromCharCode(0x11A7 + c % 28) : ''); }).join('');
  function fixLabel(t) {
    const h = t.replace(/[^가-힣A-Za-z0-9 ]/g, '').replace(/\s+/g, '');
    if (!h) return '';
    let best = '', bd = 99, bj = 99;
    LABELS.forEach(L => { const x = dist(h, L), j = dist(jamo(h), jamo(L)); if (j < bj || (j === bj && x < bd)) { bd = x; bj = j; best = L; } });
    const ok = bd === 0 || bj <= Math.max(1, Math.floor(jamo(best).length / 3));
    return ok ? best : h;
  }
  /* 직분 줄 "(교육부위원장)"은 앞 이름 뒤에 괄호로: 편집기에서 괄호는 둘째 줄에 작게 나옴 */
  function joinRight(parts) {
    let s = parts.join(' ').replace(/\s*\(\s*/g, ' (').replace(/\s*\)\s*/g, ')').trim();
    if (/\([^)]*$/.test(s)) s += ')';
    return s.replace(/\s+/g, ' ');
  }
  async function read(file, say) {
    say = say || (() => { });
    const im = await loadImg(file), bw = toBW(im), W = bw.width, H = bw.height;
    const w = await getWorker(say);
    say('순서지 전체를 읽는 중… (1/4)');
    const all = await lines(w, bw, 0, 0);
    /* 점선 = 순서 줄. 같은 높이의 점선은 한 줄로 */
    const dashes = [];
    all.forEach(l => l.words.forEach(x => { if (isDash(x.t) && x.x1 - x.x0 > W * 0.03) dashes.push(x); }));
    if (dashes.length < 2) throw new Error('순서 줄의 점선을 찾지 못했습니다. 순서지를 똑바로, 밝게 찍은 사진으로 다시 올려 주세요.');
    dashes.sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1));
    const rows = [];
    dashes.forEach(x => {
      const cy = (x.y0 + x.y1) / 2, last = rows[rows.length - 1];
      if (last && Math.abs(cy - last.cy) < H * 0.012) { last.xs.push(x); last.cy = (last.cy * (last.xs.length - 1) + cy) / last.xs.length; }
      else rows.push({ cy, xs: [x] });
    });
    const gaps = rows.slice(1).map((r, i) => r.cy - rows[i].cy).sort((a, b) => a - b), gap = gaps[Math.floor(gaps.length / 2)] || H * 0.04;
    const XL = Math.min(...dashes.map(x => x.x0)), XR = Math.max(...dashes.map(x => x.x1));
    const Y0 = rows[0].cy - gap * 0.75, Y1 = rows[rows.length - 1].cy + gap * 0.75;
    /* 줄 글에서 믿을 만한 낱말만: 한글·숫자가 없거나 너무 흐리게 읽힌 조각은 버림 */
    const keep = (l, mc) => {   // 한글은 글자마다 낱말로 갈라 읽히기도 하므로, 낱말 사이가 좁으면 붙여 씀
      const ws = l.words.filter(x => /[가-힣0-9A-Za-z()]/.test(x.t) && !isDash(x.t) && x.c >= (mc || 30));
      const h = (l.y1 - l.y0) || 1;
      return clean(ws.map((x, i) => (i && x.x0 - ws[i - 1].x1 > h * 0.5 ? ' ' : '') + x.t).join(''));
    };
    const strip = async (x0, x1, n) => {
      say(`순서지 칸을 나눠 읽는 중… (${n}/4)`);
      const k = crop(bw, x0, Y0, x1, Y1); return lines(w, k.c, k.x0, k.y0);
    };
    const gotL = await strip(0, XL - W * 0.004, 2);
    /* 점선을 못 읽은 줄도 있으므로, 순서 이름으로 읽힌 줄이 점선 줄과 떨어져 있으면 그 자리를 새 줄로 */
    gotL.forEach(l => {
      const t = keep(l), cy = (l.y0 + l.y1) / 2;
      if (!t || !LABELS.includes(fixLabel(t))) return;
      if (rows.every(r => Math.abs(r.cy - cy) > gap * 0.45)) rows.push({ cy, xs: [] });
    });
    rows.sort((a, b) => a.cy - b.cy);
    const near = cy => { let bi = -1, bd = 1e9; rows.forEach((r, i) => { const d = Math.abs(r.cy - cy); if (d < bd) { bd = d; bi = i; } }); return bd < gap * 0.9 ? bi : -1; };
    const place = (got, mc) => { const by = rows.map(() => []); got.forEach(l => { const t = keep(l, mc); if (!t) return; const i = near((l.y0 + l.y1) / 2); if (i >= 0) by[i].push(t); }); return by; };
    const L = place(gotL), M = place(await strip(XL, XR, 3), 1), R = place(await strip(XR + W * 0.012, W, 4), 50);
    const order = rows.map((_, i) => ({ l: fixLabel(L[i].join('')), m: M[i].join(' '), r: joinRight(R[i]) })).filter(r => r.l || r.m || r.r);
    /* 예배 이름: 첫 순서 줄 위에서 가장 큰 글 */
    let title = '', th = 0, leaderLabel = '', leader = '';
    all.forEach(l => {
      const t = clean(l.t), h = l.y1 - l.y0;
      const m = /(사회|인도|사회자)\s*[:：]\s*(.+)$/.exec(t);
      if (m && !leader) { leaderLabel = m[1]; leader = m[2].trim(); return; }
      if (l.y1 < Y0 && t.replace(/[^가-힣]/g, '').length >= 2 && h > th) { th = h; title = t.replace(/[^가-힣A-Za-z0-9 ·]/g, '').trim(); }
    });
    /* 아주 큰 제목은 작게 줄여 한 줄로 다시 읽어야 잘 읽힘 */
    const tl = all.filter(l => l.y1 < Y0 && clean(l.t).replace(/[^가-힣]/g, '').length >= 1).sort((a, b) => (b.y1 - b.y0) - (a.y1 - a.y0))[0];
    if (tl && tl.y1 - tl.y0 > 90) {
      const k = 72 / (tl.y1 - tl.y0), pad = (tl.y1 - tl.y0) * 0.15, c = crop(bw, tl.x0 - pad, tl.y0 - pad, tl.x1 + pad, tl.y1 + pad, k);
      await w.setParameters({ tessedit_pageseg_mode: '7' });
      const { data } = await w.recognize(c.c);
      await w.setParameters({ tessedit_pageseg_mode: '6' });
      const t2 = clean(data.text).replace(/[^가-힣A-Za-z0-9 ·]/g, '').trim(); if (t2.replace(/[^가-힣]/g, '').length >= 2) title = t2;
    }
    return { title, leaderLabel, leader, order };
  }
  window.juboReadOrder = read;
})();
