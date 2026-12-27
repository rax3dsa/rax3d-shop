// Daily site check: opens every piece page (Arabic and English) in a headless browser and fails on any problem.
// Usage: BASE=https://rax3d.com node check.js   (BASE defaults to the live site)
const { chromium } = require('playwright');
const BASE = (process.env.BASE || 'https://rax3d.com').replace(/\/$/, '');
const bad = [];
const note = (m) => { bad.push(m); console.log('FAIL ' + m); };
const wait = (ms) => new Promise(r => setTimeout(r, ms));
// A single 5xx or no answer from the host is usually a passing hiccup: ask again twice before calling it a problem.
const get = async (ctx, u) => {
  let r = null;
  for (let t = 0; t < 3; t++) {
    r = await ctx.request.get(u).catch(() => null);
    if (r && r.status() < 500) return r;
    if (t < 2) await wait(10000);
  }
  return r;
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 800 } });

  // 1) sitemap URLs must answer 200
  try {
    const sm = await (await ctx.request.get(BASE + '/sitemap.xml')).text();
    const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/^https?:\/\/rax3d\.com/, BASE));
    let n = 0;
    for (const u of urls) {
      const r = await get(ctx, u);
      if (!r || r.status() >= 400) note('sitemap url ' + u + ' -> ' + (r ? r.status() : 'no answer'));
      n++;
    }
    console.log('sitemap urls checked:', n);

    // 1b) static pages must carry the same CSS as index.html (they embed a copy; stale copies show old styling to visitors who land on them)
    const css = (h) => [...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1].replace(/\s+/g, ' ').trim()).join('\n');
    const ref = css(await (await ctx.request.get(BASE + '/index.html')).text());
    const stat = urls.filter(u => /\/(p-[^/]+|c-[^/]+|en|en-[^/]+)\.html$/.test(u));
    let stale = 0;
    for (const u of stat) {
      const r = await get(ctx, u);
      if (r && r.status() < 400 && css(await r.text()) !== ref) { stale++; if (stale <= 10) note('static page CSS differs from index.html: ' + u.replace(BASE, '')); }
    }
    if (stale > 10) note('... and ' + (stale - 10) + ' more static pages with stale CSS (regenerate them with the SEO build)');
    console.log('static pages compared:', stat.length, 'stale:', stale);
  } catch (e) { note('sitemap: ' + e.message); }

  // 2) piece list from the live page
  const home = await ctx.newPage();
  await home.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await home.waitForFunction(() => typeof ITEMS !== 'undefined', null, { timeout: 20000 }).catch(() => {});
  const ids = await home.evaluate(() => (typeof ITEMS === 'undefined' ? [] : ITEMS.filter(i => !i.hid).map(i => i.id))).catch(() => []);
  await home.close();
  if (ids.length < 40) note('piece list too short: ' + ids.length);
  console.log('pieces:', ids.length);

  // 3) every piece page in both languages
  for (const lang of ['ar', 'en']) {
    for (const id of ids) {
      const p = await ctx.newPage();
      const errs = [];
      p.on('pageerror', e => errs.push('js: ' + e.message));
      const five = [];
      p.on('response', r => { if (r.url().startsWith(BASE) && r.status() >= 400) { if (r.status() >= 500) five.push(r.url()); else errs.push('http ' + r.status() + ' ' + r.url().replace(BASE, '')); } });
      await p.addInitScript(l => localStorage.setItem('rax3d_lang', l), lang);
      try {
        await p.goto(BASE + '/?p=' + id, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await p.waitForSelector('body.rdy h1', { timeout: 10000 });
        const r = await p.evaluate(l => {
          const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
          return {
            dup: ids.filter((x, i) => ids.indexOf(x) !== i),
            ovf: document.documentElement.scrollWidth > innerWidth + 1,
            ar: l === 'en' ? ((document.querySelector('.pinfo') || {}).innerText || '').match(/[؀-ۿ]+/g) || [] : [],
            price: !!document.querySelector('.price b'),
          };
        }, lang);
        if (r.dup.length) errs.push('duplicate ids: ' + r.dup.join(','));
        if (r.ovf) errs.push('horizontal overflow');
        if (r.ar.length) errs.push('Arabic in English page: ' + r.ar.slice(0, 3).join(' '));
        if (!r.price) errs.push('no price block');
      } catch (e) { errs.push('did not render: ' + e.message.split('\n')[0]); }
      for (const u of five) { const r = await get(ctx, u); if (!r || r.status() >= 400) errs.push('http ' + (r ? r.status() : 'no answer') + ' ' + u.replace(BASE, '')); }
      if (errs.length) note(lang + ' ' + id + ': ' + errs.join(' | '));
      await p.close();
    }
  }
  await b.close();

  const sum = bad.length ? '### Site check: ' + bad.length + ' problem(s)\n' + bad.map(x => '- ' + x).join('\n') : '### Site check: all good (' + ids.length + ' pieces x 2 languages)';
  if (process.env.GITHUB_STEP_SUMMARY) require('fs').appendFileSync(process.env.GITHUB_STEP_SUMMARY, sum + '\n');
  console.log(sum);
  process.exit(bad.length ? 1 : 0);
})();
