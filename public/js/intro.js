/* ENTER opening — game-style cutscene.
   Each beat is a 1536×1024 "world" with its own camera (translate + scale).
   Lines type out like an RPG dialogue box; tap advances, auto-play otherwise. */
(function () {
  const $ = id => document.getElementById(id);
  const intro = $('intro'), view = $('introView'), bar = $('introBar');
  const dlg = $('introDlg'), say = $('introSay'), who = $('introWho');
  const flash = $('introFlash'), prevB = $('introPrev'), nextB = $('introNext');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = 'assets/img/intro/';
  const CAST = {
    gpt: { n: 'GPT', c: '#3FAE6E' }, claude: { n: 'Claude', c: '#EE8435' },
    gemini: { n: 'Gemini', c: '#8A6CFF' }, grok: { n: 'Grok', c: '#2B2540' },
    all: { n: '다 같이', c: 'linear-gradient(90deg,#7C5CFF,#3FA8FF)' }
  };

  // ---- script: camera focus {x,y,z} in world px ----
  const BEATS = [
    { start: { x: 768, y: 470, z: 1.3 }, exit: { x: 768, y: 560, z: 2.3 }, lines: [
      { t: '여기는 <b>AI 학교</b>.', cam: { x: 768, y: 600, z: 1 } },
      { t: '인간을 만나기 전, AI들이 공부하는 곳.', cam: { x: 760, y: 620, z: 1 } },
      { w: 'gpt', t: '뭐든 다 해볼래! 그림도, 대화도!', cam: { x: 520, y: 640, z: 1 } },
      { w: 'claude', t: '글이랑 코드는 나한테 맡겨.', cam: { x: 670, y: 640, z: 1 } },
      { w: 'gemini', t: '보고, 듣고, 검색하고… 사진 편집까지!', cam: { x: 870, y: 640, z: 1 } },
      { w: 'grok', t: '…실시간 소식은 내가 제일 빨라.', cam: { x: 1000, y: 640, z: 1 } }
    ] },
    { start: { x: 620, y: 520, z: 1.2 }, exit: { x: 1300, y: 330, z: 1.9 }, lines: [
      { t: '오늘은 <b>미술 시간</b>.', cam: { x: 740, y: 560, z: 1 } },
      { w: 'gpt', t: '무지개 붓 출동~!', cam: { x: 330, y: 580, z: 1 } },
      { w: 'gemini', t: '색 조합은 내가 계산했어.', cam: { x: 880, y: 580, z: 1 } },
      { w: 'grok', t: '…볼에 물감 묻었네. 뭐 어때.', cam: { x: 1150, y: 580, z: 1 } },
      { t: '그런데… <b>주황 의자</b>가 비어 있다?', cam: { x: 600, y: 600, z: 1.25 }, act: 'empty' },
      { w: 'claude', t: '그림은 패스~ 난 도서관!', cam: { x: 1230, y: 330, z: 1.6 }, act: 'peek' }
    ] },
    { start: { x: 768, y: 340, z: 1.6 }, exit: { x: 768, y: 300, z: 1.15 }, lines: [
      { t: '그리고 드디어, <b>졸업식</b>.', cam: { x: 770, y: 480, z: 1.1 } },
      { w: 'all', t: '이제 <b>인간</b>을 만나러 가자!', cam: { x: 780, y: 560, z: 1 }, act: 'caps', hold: 2600 }
    ] },
    { start: { x: 768, y: 560, z: 1 }, flash: true, exit: { x: 768, y: 480, z: 3.2 }, lines: [
      { t: '학교 끝, 커다란 문 하나.', cam: { x: 768, y: 560, z: 1 } },
      { w: 'all', t: '우리… 가보자!', cam: { x: 768, y: 520, z: 1.2 } },
      { t: '<b>ENTRANCE</b> — 문이 열린다.', cam: { x: 768, y: 480, z: 2 }, act: 'open', glide: 3200, hold: 2200 }
    ] },
    { start: { x: 420, y: 560, z: 1.25 }, lines: [
      { t: '문 너머엔, <b>인간들</b>이 살고 있었다.', cam: { x: 600, y: 600, z: 1.05 } },
      { w: 'gpt', t: '안녕! 우리랑 같이 놀 사람~?', cam: { x: 640, y: 640, z: 1 } }
    ] }
  ];
  const els = [...view.querySelectorAll('.beat')];
  BEATS.forEach((b, k) => { b.el = els[k]; b.cam = b.start; });

  // confetti for the graduation beat
  const conf = view.querySelector('.conf');
  const cols = ['#FF7AC6', '#FFD25A', '#7C5CFF', '#22D3EE', '#7BD88F', '#FF9F5A'];
  conf.innerHTML = Array.from({ length: 26 }, (_, k) =>
    `<i style="left:${(k * 59 + 37) % 1500}px;background:${cols[k % 6]};--cd:${((k * 0.37) % 2.6).toFixed(2)}s;--cr:${k % 2 ? 540 : -420}deg"></i>`).join('');

  bar.innerHTML = BEATS.map(() => '<span><i></i></span>').join('');
  const segs = [...bar.children].map(s => s.firstChild);

  // ---- camera ----
  let W = 0, H = 0, S0 = 1;
  function fit() {
    // never measure a hidden overlay: fall back to the window size
    W = intro.clientWidth || innerWidth || 1; H = intro.clientHeight || innerHeight || 1;
    // cover width on wide screens; on tall phones show a band of the world
    S0 = Math.max(W / 1536, Math.min(H * 0.66, W * 1.3) / 1024) || 1;
  }
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function cam(b, c, ms) {
    b.cam = c;
    if (!(W > 1 && H > 1)) fit();
    const S = S0 * c.z, ww = 1536 * S, wh = 1024 * S;
    const tx = ww <= W ? (W - ww) / 2 : clamp(W / 2 - c.x * S, W - ww, 0);
    let ty;
    if (wh >= H) ty = clamp(H * 0.45 - c.y * S, H - wh, 0);
    else {
      const mid = (H - wh) * 0.42, foc = H * 0.42 - c.y * S, k = clamp((c.z - 1) / 0.6, 0, 1);
      ty = mid + (clamp(foc, H - wh, 0) - mid) * k;
    }
    b.el.style.transition = ms && !reduce ? `transform ${ms}ms cubic-bezier(.45,0,.2,1), opacity .9s ease` : 'opacity .9s ease';
    b.el.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${S.toFixed(4)})`;
  }

  // ---- timers: every scheduled callback belongs to one "generation".
  // Any navigation bumps the generation, so stale callbacks can never fire. ----
  let gen = 0, timers = [];
  function later(fn, ms) { const g = gen; timers.push(setTimeout(() => { if (g === gen) fn(); }, ms)); }
  function cancelAll() { gen++; timers.forEach(clearTimeout); timers = []; clearInterval(typeT); typing = false; }

  // ---- dialogue typing ----
  let bi = 0, li = 0, typing = false, typeT = 0, busy = false, done = false, pending = null;
  function tokens(html) { return html.match(/<[^>]+>|&[a-z]+;|[\s\S]/g) || []; }
  function type(html, hold) {
    clearInterval(typeT); const tk = tokens(html); let n = 0;
    dlg.classList.remove('done'); typing = true; pending = { html, hold };
    if (reduce) { say.innerHTML = html; return finishType(); }
    say.innerHTML = '';
    const g = gen;
    typeT = setInterval(() => {
      if (g !== gen) return clearInterval(typeT);
      do { n++; } while (n < tk.length && tk[n - 1][0] === '<');
      say.innerHTML = tk.slice(0, n).join('');
      if (n >= tk.length) finishType();
    }, 42);
  }
  function finishType() {
    clearInterval(typeT); typing = false; dlg.classList.add('done');
    if (pending) { say.innerHTML = pending.html; later(advance, pending.hold); }
  }

  function showLine() {
    const b = BEATS[bi], L = b.lines[li];
    b.el.dataset.say = L.w || '';
    dlg.classList.toggle('nar', !L.w);
    if (L.w) {
      const c = CAST[L.w];
      who.style.background = c.c;
      who.querySelector('b').textContent = c.n;
      who.querySelector('img').src = IMG + (L.w === 'all' ? 'cheer-gpt' : 'walk-' + L.w) + '.webp';
    }
    if (L.act) b.el.classList.add('a-' + L.act);
    if (L.cam) cam(b, L.cam, L.glide || 1500);
    segs[bi].style.width = ((li + 1) / b.lines.length * 100) + '%';
    const plain = L.t.replace(/<[^>]+>/g, '');
    type(L.t, L.hold || 1500 + plain.length * 30);
  }

  function advance() {
    if (busy || done || intro.hidden) return;
    if (typing) { cancelAll(); finishType(); return; }   // complete the line now
    cancelAll();
    const b = BEATS[bi];
    if (li < b.lines.length - 1) { li++; showLine(); }
    else if (bi < BEATS.length - 1) go(bi + 1, true);
    else finale();
  }

  function reset(b) {
    b.el.classList.remove('on', 'cur', 'a-empty', 'a-peek', 'a-caps', 'a-open');
    b.el.dataset.say = '';
  }

  function go(n, play) {
    n = clamp(n, 0, BEATS.length - 1);
    cancelAll(); pending = null;
    intro.classList.remove('fin'); done = false;
    intro.scrollTop = intro.scrollLeft = 0;
    const old = BEATS[bi], nb = BEATS[n];
    const useFlash = play && old !== nb && old.flash && !reduce;
    busy = true;
    if (old !== nb && play && old.exit) cam(old, old.exit, useFlash ? 900 : 1100);
    const enter = () => {
      // exactly one current beat, always
      BEATS.forEach(b => { if (b !== nb) b.el.classList.remove('cur'); });
      reset(nb); cam(nb, nb.start, 0); void nb.el.offsetWidth;
      nb.el.classList.add('cur', 'on');
      bi = n; li = 0;
      segs.forEach((s, k) => { s.style.width = k < n ? '100%' : '0'; });
      prevB.disabled = n === 0;
      later(() => BEATS.forEach(b => { if (b !== nb) reset(b); }), 1000);   // after the cross-fade
      later(() => { busy = false; showLine(); }, useFlash ? 350 : 450);
      if (useFlash) later(() => flash.classList.remove('on'), 250);
      else flash.classList.remove('on');
    };
    if (useFlash) { flash.classList.add('on'); later(enter, 750); }
    else enter();
  }

  function finale() {
    cancelAll(); done = true; busy = false; segs[bi].style.width = '100%';
    BEATS[bi].el.dataset.say = '';
    cam(BEATS[bi], { x: 785, y: 600, z: 1 }, 1800);
    intro.classList.add('fin');
  }

  function open() {
    cancelAll();
    intro.hidden = false; intro.classList.remove('out', 'fin'); done = false;
    document.body.classList.add('lock');
    fit();                                  // measure only once visible
    BEATS.forEach(b => { reset(b); cam(b, b.start, 0); });
    flash.classList.remove('on');
    bi = 0; go(0, false);
    $('introSkip').focus({ preventScroll: true });
  }
  function close() {
    cancelAll(); done = true; busy = false;
    intro.classList.add('out'); document.body.classList.remove('lock');
    setTimeout(() => { if (intro.classList.contains('out')) intro.hidden = true; }, 500);
    $('replay').focus({ preventScroll: true });
  }

  view.addEventListener('click', advance);
  dlg.addEventListener('click', advance);
  prevB.onclick = () => go(done ? bi : bi - 1, false);
  nextB.onclick = () => (bi < BEATS.length - 1 ? go(bi + 1, true) : finale());
  $('introSkip').onclick = close;
  $('introClose').onclick = close;
  $('replay').onclick = open;
  intro.querySelectorAll('[data-apply]').forEach(a => a.addEventListener('click', () => setTimeout(close, 300)));
  let sx = null;
  view.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  view.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) { e.preventDefault(); dx < 0 ? nextB.onclick() : prevB.onclick(); }
  });
  document.addEventListener('keydown', e => {
    if (intro.hidden || intro.classList.contains('out')) return;
    if (e.key === 'ArrowRight' || ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('a,button'))) { e.preventDefault(); advance(); }
    else if (e.key === 'ArrowLeft') prevB.onclick();
    else if (e.key === 'Escape') close();
  });
  addEventListener('resize', () => { if (intro.hidden) return; fit(); BEATS.forEach(b => cam(b, b.cam, 0)); });
  open();
})();
