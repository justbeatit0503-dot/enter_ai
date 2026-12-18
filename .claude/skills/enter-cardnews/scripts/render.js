// node render.js <cards.html>
// → 같은 폴더에 <id>.png (1080×1350) 들과 contact.png(전체 미리보기) 저장
// → 카드마다 겹침/넘침 검사 결과를 출력 (문제 있으면 exit code 2)
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.error('playwright 가 없어요: npm i playwright 후 npx playwright install chromium'); process.exit(1); }
const path = require('path');

(async () => {
  const file = path.resolve(process.argv[2] || 'cards.html');
  const dir = path.dirname(file);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 1 });
  await p.goto('file://' + file, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  let bad = 0; const shots = [];
  for (const c of await p.$$('.card')) {
    const id = await c.getAttribute('id');
    const issues = await c.evaluate(el => {
      const R = x => x.getBoundingClientRect(), card = R(el), out = [];
      const name = x => (x.className || x.tagName).toString().split(' ')[0];
      const blocks = [...el.querySelectorAll('.save,.head,.cover,.duo,.tbl,.mock')];
      const lows = [...el.querySelectorAll('.pres .bub,.pres .ch,.cta,.bot,.line4')];
      const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      for (const a of blocks) for (const b of lows) if (!a.contains(b) && hit(R(a), R(b))) out.push(`${name(a)}↔${name(b)} 겹침`);
      for (const x of el.querySelectorAll('.bub,.mock,.save,h1,h2,.cta p,.tbl')) {
        const r = R(x); if (r.right > card.right - 20 || r.left < card.left + 20) out.push(`${name(x)} 좌우 넘침`);
      }
      const imgs = [...el.querySelectorAll('img')].filter(i => !i.naturalWidth);
      if (imgs.length) out.push(`이미지 ${imgs.length}개 로드 실패`);
      return [...new Set(out)];
    });
    const png = path.join(dir, id + '.png');
    await c.screenshot({ path: png }); shots.push(png);
    if (issues.length) bad++;
    console.log(id, issues.length ? 'CHECK: ' + issues.join(', ') : 'ok');
  }
  // contact sheet: 카드들을 가로로 이어붙인 축소본 (검수용)
  const imgs = shots.map(s => 'file://' + s);
  await p.setViewportSize({ width: 540 * imgs.length, height: 675 });
  await p.setContent(`<body style="margin:0;display:flex">${imgs.map(s => `<img src="${s}" style="width:540px;height:675px">`).join('')}</body>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(dir, 'contact.png') });
  console.log('PNG', shots.length, '장 →', dir, bad ? `(검사 걸린 카드 ${bad}장)` : '(검사 통과)');
  await b.close();
  process.exit(bad ? 2 : 0);
})();
