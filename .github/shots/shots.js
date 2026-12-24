// Temporary: screenshots of the Border Beam branch (deleted after review).
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const out = [];
  for (const [name, vp, rm] of [['phone', { width: 390, height: 844 }, 'no-preference'], ['desktop', { width: 1366, height: 900 }, 'no-preference'], ['phone-reduced', { width: 390, height: 844 }, 'reduce']]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2, reducedMotion: rm, isMobile: name.startsWith('phone') , hasTouch: name.startsWith('phone') });
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    await p.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    for (const [pg, url] of [['home', '/'], ['cat', '/c-lamps.html']]) {
      await p.goto('http://localhost:8765' + url, { waitUntil: 'load' });
      await wait(3500);
      const first = p.locator('.item').first();
      await first.scrollIntoViewIfNeeded().catch(() => {});
      await p.evaluate(() => window.scrollBy(0, -120));
      await wait(1500);
      const st = await p.evaluate(() => { const a = [...document.querySelectorAll('.item')]; const v = a.filter(e => e.classList.contains('bbv')); const e = v[0]; const cs = e ? getComputedStyle(e, '::before') : null; return { items: a.length, beam: v.length, anim: cs && cs.animationName, layout: e && e.getBoundingClientRect().width }; });
      out.push(name + ' ' + pg + ' ' + JSON.stringify(st) + ' errors:' + JSON.stringify(errs));
      await p.screenshot({ path: `shots/${name}-${pg}.png` });
      if (pg === 'home' && name !== 'phone-reduced') for (let k = 0; k < 4; k++) { await first.screenshot({ path: `shots/${name}-card-${k}.png` }); await wait(1700); }
    }
    await ctx.close();
  }
  require('fs').writeFileSync('shots/report.txt', out.join('\n'));
  console.log(out.join('\n'));
  await b.close();
})();
