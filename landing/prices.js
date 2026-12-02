/* Prices come from the shop itself, so this page can never disagree with it:
   single prices from the shop's PRICE table (../index.html), giveaway tiers from the shop's own rule (../app.js: DIST_T, DISTP, DISTOFF).
   If the shop cannot be read, the prices written in this page stay as they are. */
(function () {
  function num(n) { return n.toFixed(2); }
  Promise.all([fetch('../index.html', { cache: 'no-cache' }).then(function (r) { return r.text(); }), fetch('../app.js', { cache: 'no-cache' }).then(function (r) { return r.text(); })])
    .then(function (t) {
      var html = t[0], js = t[1];
      // single prices
      var pm = html.match(/const PRICE=(\{[^;]*?\});/);
      if (pm) {
        var PRICE = JSON.parse(pm[1]);
        document.querySelectorAll('[data-price]').forEach(function (el) {
          var v = PRICE[el.getAttribute('data-price')];
          if (v && v[0] > 0) el.textContent = String(v[0]);
        });
      }
      // giveaway tiers of the mini duck ("cool"): the shop's distRow rule
      var tm = js.match(/DIST_T=(\[\[[\d.,\[\] ]*?\]\])\s*,\s*DIST_BUF/), dp = js.match(/DISTP=\{[^\n]*?cool:\{g:([\d.]+),h:([\d.]+)\}/), og = js.match(/const DISTOFF=\{cool:\{([^}]*)\}/);
      var box = document.getElementById('distrows');
      if (tm && dp && box) {
        var T = JSON.parse(tm[1]), g = +dp[1], h = +dp[2], off = {};
        if (og) og[1].replace(/(\d+)\s*:\s*([\d.]+)/g, function (_, q, p) { off[q] = +p; });
        var cost = (g * 0.138 + h * 1.15) * 1.05 + 0.5, rows = '';
        T.forEach(function (x) {
          var q = x[0], raw = Math.ceil(((cost + 1.2 / q) / (0.968 - x[1] / 100)) / 0.05 - 1e-9) * 0.05, p0 = Math.round(Math.max(raw, x[2]) * 100) / 100, p = off[q] || p0;
          rows += '<li><span class="rows__name">' + q + ' حبة' + (off[q] && off[q] < p0 ? '، عرض خاص' : '') + '</span><span class="rows__value">' + num(p) + ' ريال للحبة</span></li>';
        });
        box.innerHTML = rows;
      }
    }).catch(function () { /* keep the written prices */ });
})();
