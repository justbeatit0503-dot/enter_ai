(function () {
  const intro = document.getElementById('intro');
  const track = document.getElementById('introTrack');
  const bar = document.getElementById('introBar');
  const prev = document.getElementById('introPrev');
  const next = document.getElementById('introNext');
  const cuts = [...track.querySelectorAll('.cut')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, raf = null, t0 = 0;

  bar.innerHTML = cuts.map(() => '<span><i></i></span>').join('');
  const segs = [...bar.children];

  function go(n) {
    i = Math.max(0, Math.min(cuts.length - 1, n));
    track.style.transform = `translateX(${-100 * i}%)`;
    cuts.forEach((c, k) => {
      c.classList.toggle('on', k === i);
      c.setAttribute('aria-hidden', k !== i);
      c.querySelectorAll('a,button').forEach(b => b.tabIndex = k === i ? 0 : -1);
    });
    segs.forEach((s, k) => { s.classList.toggle('done', k < i); s.firstChild.style.width = k < i ? '100%' : '0'; });
    prev.disabled = i === 0; next.disabled = i === cuts.length - 1;
    clearTimeout(timer); cancelAnimationFrame(raf);
    const d = +cuts[i].dataset.d;
    if (d) {
      t0 = performance.now();
      const fill = segs[i].firstChild;
      const tick = now => { fill.style.width = Math.min(100, (now - t0) / d * 100) + '%'; if (now - t0 < d) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      timer = setTimeout(() => go(i + 1), d);
    } else segs[i].firstChild.style.width = '100%';
  }

  function open() {
    intro.classList.remove('out'); intro.hidden = false;
    document.body.classList.add('lock');
    // restart CSS animations
    cuts.forEach(c => c.classList.remove('on')); void track.offsetWidth;
    go(0);
    document.getElementById('introSkip').focus({ preventScroll: true });
  }
  function close() {
    clearTimeout(timer); cancelAnimationFrame(raf);
    intro.classList.add('out'); document.body.classList.remove('lock');
    setTimeout(() => { if (intro.classList.contains('out')) intro.hidden = true; }, 500);
    document.getElementById('replay').focus({ preventScroll: true });
  }

  prev.onclick = () => go(i - 1);
  next.onclick = () => go(i + 1);
  document.getElementById('introSkip').onclick = close;
  document.getElementById('introClose').onclick = close;
  document.getElementById('replay').onclick = open;
  intro.querySelectorAll('[data-apply]').forEach(a => a.addEventListener('click', () => setTimeout(close, 300)));

  // tap left/right third to move, like story viewers
  track.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    const r = track.getBoundingClientRect(), x = e.clientX - r.left;
    if (x < r.width * .3) go(i - 1); else if (x > r.width * .7) go(i + 1);
  });
  let sx = null;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('keydown', e => {
    if (intro.hidden || intro.classList.contains('out')) return;
    if (e.key === 'ArrowRight') go(i + 1);
    else if (e.key === 'ArrowLeft') go(i - 1);
    else if (e.key === 'Escape') close();
  });
  if (reduce) track.style.transition = 'none';
  open();
})();
