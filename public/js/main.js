(function () {
  const D = window.ENTER;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- apply links, contact, D-day ---------- */
  document.querySelectorAll('[data-apply]').forEach(a => { a.href = D.applyUrl; a.target = '_blank'; a.rel = 'noopener'; });
  if (D.contactUrl) { const c = $('#contactBtn'); c.href = D.contactUrl; c.target = '_blank'; c.rel = 'noopener'; c.hidden = false; }

  (function dday() {
    const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
    const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const st = day(D.recruit.start), en = day(D.recruit.end);
    const diff = t => Math.round((t - today) / 864e5);
    const el = $('#dday');
    if (today < st) el.textContent = `⏳ 모집 시작까지 D-${diff(st)} · ${D.recruit.start.replace(/-/g, '.')} 오픈`;
    else if (today <= en) el.textContent = diff(en) === 0 ? '🔥 오늘 마감! 23:59까지' : `🔥 모집 중 · 마감 D-${diff(en)}`;
    else el.textContent = '모집이 마감됐어요. 다음 기수에서 만나요!';
  })();

  /* ---------- classes ---------- */
  const tabs = $('#tabs'), panel = $('#classPanel');
  tabs.innerHTML = D.classes.map((c, i) => `
    <button class="tab" role="tab" id="tab-${c.id}" aria-controls="classPanel" aria-selected="${i === 0}" data-i="${i}">
      <img src="${D.chars[c.mascot].img}" alt="">
      <span><b>${c.emoji} ${esc(c.name)}</b><small>${esc(c.tagline)}</small></span>
    </button>`).join('');

  const toolChip = id => {
    const t = D.tools[id]; if (!t) return '';
    return `<a class="tool" href="${t.url}" target="_blank" rel="noopener"><i style="background:${t.c}">${esc(t.ab)}</i>${esc(t.name)} <small>${esc(t.by)} ↗</small></a>`;
  };

  function renderClass(i) {
    const c = D.classes[i];
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'tab-' + c.id);
    panel.innerHTML = `
      <div class="cls-head">
        <div>
          <h3>${c.emoji} ${esc(c.name)} · ${esc(c.tagline)}</h3>
          <p>${esc(c.sub)}</p>
          <div class="who">${c.who.map(w => `<span>🙋 ${esc(w)}</span>`).join('')}</div>
        </div>
        <div class="goal"><small>6회차 뒤 남는 것</small><b>${esc(c.outcome)}</b></div>
      </div>
      <div class="sess">${c.sessions.map((s, k) => `
        <article class="ses${k === 0 ? ' open' : ''}">
          <button type="button" aria-expanded="${k === 0}">
            <span class="no"><b>${k + 1}</b>회차</span>
            <span><span class="tt">${esc(s.t)}</span><span class="hk">${esc(s.hook)}</span></span>
            <span class="ar" aria-hidden="true">›</span>
          </button>
          <div class="det">
            <div>
              <dl class="w5">
                <div><dt>언제</dt><dd>${esc(s.when)}</dd></div>
                <div><dt>왜</dt><dd>${esc(s.why)}</dd></div>
                <div><dt>어떻게</dt><dd><ol>${s.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol></dd></div>
                <div><dt>비용</dt><dd>${esc(s.cost)}</dd></div>
              </dl>
              ${s.note ? `<p class="warn">⚠️ ${esc(s.note)}</p>` : ''}
              <div class="toolrow">${s.tools.map(toolChip).join('')}</div>
            </div>
            <div class="mock">
              <div class="mock-bar"><i></i><i></i><i></i><span>${esc(D.tools[s.tools[0]].name)}</span></div>
              <div class="mock-body">
                <div class="msg me"><small>나</small>${esc(s.prompt)}</div>
                <div class="msg ai"><small>AI</small><ul>${s.result.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
                <button class="copy" type="button" data-copy="${esc(s.prompt)}">프롬프트 복사</button>
              </div>
              <p class="mock-note">예시 화면이에요. 실제 서비스 화면과 다를 수 있어요.</p>
            </div>
          </div>
        </article>`).join('')}
      </div>`;
  }
  renderClass(0);

  tabs.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    tabs.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t === b));
    renderClass(+b.dataset.i);
  });
  tabs.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const all = [...tabs.querySelectorAll('.tab')];
    const cur = all.findIndex(t => t.getAttribute('aria-selected') === 'true');
    const nx = all[(cur + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length];
    nx.focus(); nx.click();
  });
  panel.addEventListener('click', e => {
    const cp = e.target.closest('.copy');
    if (cp) {
      const done = () => { cp.textContent = '복사됨 ✓'; setTimeout(() => cp.textContent = '프롬프트 복사', 1600); };
      (navigator.clipboard ? navigator.clipboard.writeText(cp.dataset.copy) : Promise.reject()).then(done, () => {
        const t = document.createElement('textarea'); t.value = cp.dataset.copy; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (_) {} t.remove();
      });
      return;
    }
    const b = e.target.closest('.ses>button'); if (!b) return;
    const art = b.parentElement, open = !art.classList.contains('open');
    art.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  });

  /* ---------- quiz ---------- */
  const Q = $('#quiz');
  const lvName = ['', '입문', '초보', '중급', '고급'];
  const S = { goal: null, items: [], i: 0, picks: [], practice: false };

  function start() {
    Q.innerHTML = `
      <div class="q-start">
        <div>
          <h3>먼저, AI로 제일 해보고 싶은 건?</h3>
          <p>답에 따라 결과에서 추천 반이 달라져요.</p>
          <div class="opts">${D.goals.map(g => `<button class="opt" type="button" data-g="${g.id}">${esc(g.label)}</button>`).join('')}</div>
        </div>
        <img src="assets/img/char-claude.webp" alt="">
      </div>
      <div class="mode">
        <label for="mTopic">이미 해봤다면? 주제·난이도별 연습 모드</label>
        <select id="mTopic"><option value="">전체 주제</option>${Object.entries(D.topics).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
        <select id="mLv"><option value="">전체 난이도</option>${[1, 2, 3, 4].map(l => `<option value="${l}">${lvName[l]}</option>`).join('')}</select>
        <button class="btn ghost sm" type="button" id="mGo">연습 시작</button>
      </div>`;
  }

  function buildTest() {
    const pick = (tp, lvs) => shuffle(D.quiz.filter(q => q.tp === tp && lvs.includes(q.lv)))[0];
    const items = [];
    Object.keys(D.topics).forEach(tp => { items.push(pick(tp, [1, 2]), pick(tp, [3, 4])); });
    return items.sort((a, b) => a.lv - b.lv).map(prep);
  }
  const prep = q => {
    const order = shuffle(q.o.map((_, k) => k));
    return { ...q, opts: order.map(k => q.o[k]), ans: order.indexOf(q.a) };
  };

  function ask() {
    const q = S.items[S.i], n = S.items.length;
    Q.innerHTML = `
      <div class="q-meta"><span class="tag">#${D.topics[q.tp]} · ${lvName[q.lv]}</span><span>${S.i + 1} / ${n}</span></div>
      <div class="q-prog"><i style="width:${S.i / n * 100}%"></i></div>
      <p class="q-q">${esc(q.q)}</p>
      <div class="opts">${q.opts.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join('')}</div>
      <div id="qAfter"></div>`;
    Q.querySelector('.opt').focus({ preventScroll: true });
  }

  function answer(k) {
    const q = S.items[S.i];
    S.picks[S.i] = k === q.ans;
    Q.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === q.ans) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
    const last = S.i === S.items.length - 1;
    $('#qAfter').innerHTML = `
      <p class="q-exp">${k === q.ans ? '⭕ 정답!' : '❌ 아쉬워요.'} ${esc(q.e)}</p>
      <div class="q-next"><button class="btn pri" type="button" id="qNext">${last ? '결과 보기 ⏎' : '엔터 ⏎'}</button></div>`;
    $('#qNext').focus({ preventScroll: true });
  }

  function result() {
    const w = S.items.reduce((s, q) => s + q.lv, 0);
    const got = S.items.reduce((s, q, i) => s + (S.picks[i] ? q.lv : 0), 0);
    const pct = Math.round(got / w * 100);
    const correct = S.picks.filter(Boolean).length;
    if (S.practice) {
      Q.innerHTML = `<div class="res"><div>
        <span class="lvl">연습 모드 결과</span><h3>${correct} / ${S.items.length} 정답</h3>
        <p>틀린 문제는 해설을 다시 읽어보세요. 실전 테스트로 내 레벨도 확인해볼까요?</p>
        <div class="cta"><button class="btn pri" type="button" id="qAgain">레벨테스트 하기</button></div></div>
        <img src="assets/img/char-gemini.webp" alt=""></div>`;
      return;
    }
    const L = [...D.levels].reverse().find(l => pct >= l.min);
    const per = Object.keys(D.topics).map(tp => {
      const qs = S.items.map((q, i) => [q, S.picks[i]]).filter(([q]) => q.tp === tp);
      const t = qs.reduce((s, [q]) => s + q.lv, 0), g = qs.reduce((s, [q, ok]) => s + (ok ? q.lv : 0), 0);
      return { tp, name: D.topics[tp], v: t ? Math.round(g / t * 100) : 0 };
    });
    const strong = per.slice().sort((a, b) => b.v - a.v)[0];
    // goal decides the class; level only shapes the advice
    const cls = D.classes.find(c => c.id === S.goal) || D.classes[0];
    const mascot = D.chars[cls.mascot];
    const tip = pct >= 80 && cls.id !== 'career' ? '실력이 충분해요. 취준반 에이전트 회차도 노려보세요.'
      : pct < 30 && cls.id === 'career' ? '기초가 걱정되면 과제반 1회차 질문법부터 같이 봐요.' : cls.sub;
    Q.innerHTML = `
      <div class="res">
        <div>
          <span class="lvl">LV. ${L.name} · ${pct}점</span>
          <h3>${esc(L.title)}</h3>
          <p>${esc(L.line)} 제일 강한 분야는 <b>${strong.name}</b>.</p>
          <div class="bars">${per.map(p => `<div class="bar"><span>${p.name}</span><div><i style="width:${p.v}%"></i></div><span>${p.v}</span></div>`).join('')}</div>
          <div class="rec"><small>추천 반</small><b>${cls.emoji} ${esc(cls.name)}</b><span>${esc(tip)}</span></div>
          <div class="cta">
            <a class="btn pri" href="${D.applyUrl}" target="_blank" rel="noopener">이 반으로 지원하기</a>
            <button class="btn ghost" type="button" id="qCard">결과 카드 만들기</button>
            <button class="btn ghost" type="button" id="qAgain">다시 하기</button>
          </div>
        </div>
        <img src="${mascot.img}" alt="${mascot.name} 캐릭터">
      </div>`;
    S.last = { L, pct, per, cls, mascot };
  }

  Q.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.g) { S.goal = t.dataset.g; S.practice = false; S.items = buildTest(); S.i = 0; S.picks = []; ask(); }
    else if (t.dataset.k !== undefined && !t.disabled) answer(+t.dataset.k);
    else if (t.id === 'qNext') { S.i++; S.i < S.items.length ? ask() : result(); Q.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (t.id === 'qAgain') start();
    else if (t.id === 'qCard') makeCard();
    else if (t.id === 'mGo') {
      const tp = $('#mTopic').value, lv = +$('#mLv').value;
      const pool = D.quiz.filter(q => (!tp || q.tp === tp) && (!lv || q.lv === lv));
      S.practice = true; S.items = shuffle(pool).slice(0, 10).map(prep); S.i = 0; S.picks = []; ask();
    }
  });
  start();

  /* ---------- share card ---------- */
  const modal = $('#cardModal');
  async function makeCard() {
    const { L, pct, per, cls, mascot } = S.last;
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    try { await document.fonts.ready; } catch (_) {}
    const F = 'Pretendard Variable, Pretendard, sans-serif';
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#16123A'); g.addColorStop(1, '#0B0F1E');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const rg = x.createRadialGradient(780, 430, 20, 780, 430, 460); rg.addColorStop(0, 'rgba(124,92,255,.55)'); rg.addColorStop(1, 'rgba(124,92,255,0)');
    x.fillStyle = rg; x.fillRect(0, 0, W, H);
    x.fillStyle = '#22D3EE'; x.font = `700 34px JetBrains Mono, monospace`; x.fillText('> ENTER-AI LEVEL TEST', 80, 120);
    x.fillStyle = '#FFD25A'; x.font = `800 44px ${F}`; x.fillText(`LV. ${L.name} · ${pct}점`, 80, 250);
    x.fillStyle = '#fff'; x.font = `900 104px ${F}`; x.fillText(L.title, 80, 370);
    const img = new Image(); img.src = mascot.img;
    await new Promise(r => { img.onload = r; img.onerror = r; });
    if (img.naturalWidth) { const h = 520, w = h * img.naturalWidth / img.naturalHeight; x.drawImage(img, W - w - 60, 380, w, h); }
    x.font = `700 36px ${F}`;
    per.forEach((p, i) => {
      const y = 520 + i * 74;
      x.fillStyle = '#A3ACCD'; x.fillText(p.name, 80, y + 12);
      x.fillStyle = '#1B2342'; rr(x, 300, y - 14, 300, 24, 12); x.fill();
      const bg = x.createLinearGradient(300, 0, 600, 0); bg.addColorStop(0, '#7C5CFF'); bg.addColorStop(1, '#22D3EE');
      x.fillStyle = bg; rr(x, 300, y - 14, Math.max(24, 3 * p.v), 24, 12); x.fill();
    });
    x.fillStyle = 'rgba(124,92,255,.22)'; rr(x, 80, 960, W - 160, 170, 32); x.fill();
    x.fillStyle = '#22D3EE'; x.font = `700 32px ${F}`; x.fillText('추천 반', 120, 1020);
    x.fillStyle = '#fff'; x.font = `800 60px ${F}`; x.fillText(`${cls.emoji} ${cls.name}`, 120, 1096);
    x.fillStyle = '#6F78A0'; x.font = `600 30px ${F}`; x.fillText('대학생 AI 연합동아리 ENTER · 너도 테스트해봐', 80, 1260);
    const url = cv.toDataURL('image/png');
    $('#cardImg').src = url; $('#cardDl').href = url;
    modal.hidden = false; $('#cardClose').focus();
  }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); }
  $('#cardClose').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; });

  /* ---------- works: one-page examples ---------- */
  const works = [
    { c: 'study', t: '회계원리 AI 조교 세트', d: '전용 조교 지시문 · 팟캐스트 · 예상문제 40 · 발표 슬라이드' },
    { c: 'hobby', t: 'AI 아이돌 "ENTER-4" 데뷔 키트', d: '멤버 프로필 · 앨범 커버 · 데뷔곡 · 티저 · 리듬게임' },
    { c: 'career', t: '포트폴리오 + 취업 에이전트', d: '배포된 사이트 · 기업 분석 · 공고 자동 알림 · eval' }
  ];
  $('#workGrid').innerHTML = works.map(w => {
    const c = D.classes.find(k => k.id === w.c);
    return `<a class="work" id="work-${w.c}" href="works/${w.c}.html">
      <div class="pg"><img src="assets/img/work-${w.c}.webp" alt="${esc(c.name)} 결과물 미리보기" loading="lazy"></div>
      <div><b>${c.emoji} ${esc(c.name)} · ${esc(w.t)}</b><p>${esc(w.d)}</p><em>한 장 전체 보기 →</em></div></a>`;
  }).join('');

  // hero chips → jump to that class's example card and spotlight it
  document.querySelectorAll('.chip[data-work]').forEach(a => a.addEventListener('click', e => {
    const card = document.getElementById('work-' + a.dataset.work);
    if (!card) return;
    e.preventDefault();
    card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    history.replaceState(null, '', '#work-' + a.dataset.work);
    card.classList.remove('spot'); void card.offsetWidth; card.classList.add('spot');
    setTimeout(() => card.focus({ preventScroll: true }), 700);
  }));

  /* ---------- boards, faq ---------- */
  $('#boards').innerHTML = D.boards.map(b => `
    <a class="board" href="${b.url}" target="_blank" rel="noopener" style="--bc:${b.c}">
      <span class="bars3" aria-hidden="true"><i style="height:100%"></i><i style="height:72%"></i><i style="height:55%"></i><i style="height:38%"></i></span>
      <b>${esc(b.name)}</b><p>${esc(b.what)}</p><em>순위 보러 가기 ↗</em>
    </a>`).join('');
  // news timeline by year
  const yrs = [...new Set(D.news.map(n => n.m.slice(0, 4)))];
  const yBox = $('#years'), grid = $('#newsGrid');
  yBox.innerHTML = yrs.map(y => `<button type="button" role="tab" data-y="${y}">${y}</button>`).join('');
  function showYear(y) {
    yBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.y === y));
    grid.innerHTML = D.news.filter(n => n.m.startsWith(y)).map(n => `
      <li class="nw"><a href="${n.url}" target="_blank" rel="noopener">
        <span class="mo"><b>${+n.m.slice(5)}</b><small>월</small></span>
        <span><span class="tg">#${esc(n.tag)}</span><span class="tt">${esc(n.t)}</span><span class="wy">${esc(n.why)}</span><span class="sr">${esc(n.src)} ↗</span></span>
      </a></li>`).join('');
  }
  yBox.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showYear(b.dataset.y); });
  showYear(yrs[yrs.length - 1]);

  $('#faq').innerHTML = D.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
})();
