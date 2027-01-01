// One-off diagnosis: how long each page and each request takes, and which never finish.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const url of ['https://rax3d.com/', 'https://rax3dsa.github.io/']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    const t0 = Date.now(), req = new Map(), errs = [];
    p.on('request', r => req.set(r, { u: r.url(), s: Date.now() - t0 }));
    p.on('requestfinished', async r => { const x = req.get(r); if (x) { x.e = Date.now() - t0; try { x.st = (await r.response()).status(); } catch (_) {} } });
    p.on('requestfailed', r => { const x = req.get(r); if (x) { x.e = Date.now() - t0; x.st = 'FAILED ' + (r.failure() || {}).errorText; } });
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    let ev = {};
    p.on('domcontentloaded', () => ev.dcl = Date.now() - t0);
    p.on('load', () => ev.load = Date.now() - t0);
    try { await p.goto(url, { waitUntil: 'commit', timeout: 60000 }); ev.commit = Date.now() - t0; } catch (e) { console.log('goto', url, e.message.split('\n')[0]); }
    await p.waitForTimeout(45000);
    console.log('\n===== ' + url + ' events(ms): ' + JSON.stringify(ev));
    [...req.values()].sort((a, b) => a.s - b.s).forEach(x => console.log((x.e === undefined ? 'PENDING' : (x.e - x.s) + 'ms').padEnd(10), String(x.st || '').padEnd(8), x.u.slice(0, 160)));
    console.log('errors:', JSON.stringify(errs.slice(0, 20)));
    await ctx.close();
  }
  await b.close();
})();
