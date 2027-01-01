// RAX3D shop: network first (always fresh), falls back to cache when offline.
// v38: points.json is network-only (never cached), old caches are deleted on activate,
// and 3D models (models/) are capped to the last 8 used so phones don't fill up.
const C = 'rax3d-shop-v512', M = 'rax3d-models-v119', MAX_MODELS = 8;
// v512: an approximate xBloom Studio machine in the 3D preview of the coffee pieces shows each part in its own spot on it (toggle in the view panel).
// v511: home colour count = colours available in stock now (fixed + listed stock colours, minus out of stock).
// v510: Blue is now shown as «أزرق غامق» (Dark Blue); same swatch and photos, stock and the worker keep the key «أزرق».
// v509: purple (بنفسجي) back in every colour picker.
// v506: PS5 WASTED covers (digital and disc): the customer can write his own text (up to 6 letters or digits) instead of WASTED and pick the frame colour behind the letters; the letters keep the colour picked above.
// v505: Al Qadsiah keychain: the name now follows the middle of the slanted band, so the last letters of a long name no longer run off its edge.
// v504: club keychain: the name takes up to 10 English letters (the letters shrink to stay inside the shape) and the birth date takes any mix of day, month and year.
// v502: wholesale orders can be paid online or on delivery (same buttons as any order); the 25% deposit applies only when sent by message.
// v503: wholesale on a piece of 50 g or more per piece is paid online only, with a deposit of 25% or more chosen in the payment window; the rest is paid on delivery.
// v501: new banner video in slot 1, older videos shift down (h1 to h2, h2 to h3), the oldest is removed.
// v500: piece cards get a slow gold light around their border (Border Beam), only while on screen; off for reduced motion.
// v498: the static pages (piece, category and English pages) carry the same Saudi Business Center seal styling as index.html again, so their CSS matches the home page.
// v495: keychain new prices (ks1 16/13, ks2 18/14, ks3 15/12, skel 18/14, kcm 21/17).
// v486: footer wrapper renamed so it no longer picks up the form-field style (it showed a cream box with hidden text), and the mada and Apple Pay badges draw left to right.
// v485: the header with the sections button stays stuck to the top while scrolling, the moving marquee sits under it, a back-to-top button, and the home footer laid out in blocks (verification, links, contact, social icons, payment methods).
// v484: the Saudi Business Center seal shows as the pill alone, without the grey box and drop shadow of its frame (sbc-seal.js clips the frame while the seal is closed).
// v483: new Saudi Business Center domain-verification meta value after the certificate data was edited.
// v482: the Saudi Business Center seal sits centered in the home footer under the freelance document number (inline, no longer floating over the chat button).
// v481: Saudi Business Center verified-store seal on the home page (CSP allows eauthenticate.saudibusiness.gov.sa).
// v475: distributions use the final minimum prices; first add-on free, each extra add-on +2 SAR.
// v474: the pistachio bowl price is 100 SAR (single and wholesale).
// v473: the coffee filter holder and the bean hopper are named and described as xBloom pieces (Arabic and English, static pages too).
// v472: pinned 3D preview on the phone customise page. v471: 3D angle buttons (front / side / 3-4, spin on/off), quantity −/+ in the customise total bar, "how ordering works" 01-04 on piece pages, photo strip under multi-photo pieces.
// v468: name auto-fill waits up to 2 minutes when Cloudflare shows its check box (was 15 s, so a slow tap lost the name), and a failed look-up retries when the number is typed again.
// v467: account window: the mobile comes first and a registered mobile fills the customer's name (first name from the worker, full name if saved on this device).
// v419: offline page (shown instead of the browser error when a page cannot be reached) + order-status push notifications.
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.add('/offline.html')).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== M).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
async function trimModels() {
  const c = await caches.open(M), ks = await c.keys();
  for (let i = 0; i < ks.length - MAX_MODELS; i++) await c.delete(ks[i]);   // keys come back oldest first
}
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/\.mp4$/.test(u.pathname)) return;                        // videos: the browser streams them with Range requests
  if (/\/points\.json$/.test(u.pathname)) return;               // network-only: loyalty balances must always be live
  const isModel = /\/models\//.test(u.pathname), name = isModel ? M : C;
  const key = isModel ? u.origin + u.pathname : r;               // ignore ?query on models so each is stored once
  e.respondWith(fetch(r, r.mode === 'navigate' || /\.(html|js)$/.test(u.pathname) ? { cache: 'no-cache' } : undefined).then(res => {
    if (res.ok && !u.search || res.ok && isModel) {
      const cp = res.clone();
      e.waitUntil(caches.open(name).then(c => c.delete(key).then(() => c.put(key, cp))).then(() => isModel ? trimModels() : 0));
    }
    return res;
  }).catch(() => caches.match(key).then(m => m || (r.mode === 'navigate' ? caches.match('/offline.html') : undefined))));
});
// Order-status notifications: the worker sends { t: title, b: body, u: '/?track=1&o=<n>' }. Only same-site paths are opened.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { b: e.data ? e.data.text() : '' }; }
  const u = typeof d.u === 'string' && /^\/(\?|$)/.test(d.u) ? d.u : '/';
  e.waitUntil(self.registration.showNotification(d.t || 'RAX3D', { body: d.b || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: 'rax3d-order', renotify: true, data: { u } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = (e.notification.data && e.notification.data.u) || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { for (const c of l) { if ('focus' in c && 'navigate' in c) return c.focus().then(() => c.navigate(u)); } return self.clients.openWindow(u); }));
});
