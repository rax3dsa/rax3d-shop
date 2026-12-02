/* Prices come from the shop itself, so this page can never disagree with it:
   single prices from the shop's PRICE table (../index.html); giveaway tiers, designs and offers from the shop's own rule
   (../app.js: DIST_T, DISTP, DISTX, DISTOFF, DIST_ADD, the same formula as distRow).
   If the shop cannot be read, the prices written in this page stay as they are. */
(function () {
  function lit(js, name) {   // the object / array literal assigned to `name` in the shop's app.js
    var m = new RegExp('(?:const |let |var |,)\\s*' + name + '\\s*=\\s*([\\[{])').exec(js); if (!m) return null;
    var i = m.index + m[0].length - 1, open = js[i], close = open === '{' ? '}' : ']', d = 0, q = null;
    for (var j = i; j < js.length; j++) {
      var c = js[j];
      if (q) { if (c === '\\') j++; else if (c === q) q = null; continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (c === open) d++; else if (c === close && --d === 0) { try { return (new Function('return (' + js.slice(i, j + 1) + ')'))(); } catch (e) { return null; } }
    }
    return null;
  }
  function f2(n) { return n.toFixed(2); }
  Promise.all([fetch('../index.html', { cache: 'no-cache' }).then(function (r) { return r.text(); }), fetch('../app.js', { cache: 'no-cache' }).then(function (r) { return r.text(); })])
    .then(function (t) {
      var html = t[0], js = t[1];
      var pm = html.match(/const PRICE=(\{[^;]*?\});/);
      if (pm) {
        var PRICE = JSON.parse(pm[1]);
        document.querySelectorAll('[data-price]').forEach(function (el) { var v = PRICE[el.getAttribute('data-price')]; if (v && v[0] > 0) el.textContent = String(v[0]); });
      }
      var T = lit(js, 'DIST_T'), P = lit(js, 'DISTP'), X = lit(js, 'DISTX') || {}, O = lit(js, 'DISTOFF') || {};
      if (T && P) {
        document.querySelectorAll('[data-dist]').forEach(function (card) {
          var id = card.getAttribute('data-dist'), D = P[id]; if (!D) return;
          var designs = D.v ? Object.keys(D.v) : [null], best = 1e9, rows = '';
          T.forEach(function (x) {
            var q = x[0], fin = [], reg = [], anyOff = false;
            designs.forEach(function (n) {
              var d = n ? D.v[n] : D, k = n ? id + '#' + n : id;
              var cost = (d.g * 0.138 + d.h * 1.15) * 1.05 + 0.5, raw = Math.ceil(((cost + 1.2 / q) / (0.968 - x[1] / 100)) / 0.05 - 1e-9) * 0.05;
              var p0 = (X[k] || {})[q] || Math.round((D.nf ? raw : Math.max(raw, x[2])) * 100) / 100, off = (O[k] || O[id] || {})[q], p = off || p0;
              fin.push(p); reg.push(p0); if (off && off < p0) anyOff = true; best = Math.min(best, p);
            });
            var lo = Math.min.apply(null, fin), hi = Math.max.apply(null, fin), rl = Math.min.apply(null, reg), rh = Math.max.apply(null, reg);
            var single = lo === hi, price = single ? f2(lo) : f2(lo) + '–' + f2(hi), regular = f2(rl);
            rows += '<li><span class="rows__name">' + q + ' حبة' + (anyOff ? '، عرض خاص' : '') + '</span><span class="rows__value">' + (anyOff && single ? '<s><bdi dir="ltr">' + regular + '</bdi></s>' : '') + '<b><bdi dir="ltr">' + price + '</bdi></b> ريال للحبة</span></li>';
          });
          card.querySelector('.dist__rows').innerHTML = rows;
          card.querySelector('.dist__from').textContent = 'ابتداءً من ' + f2(best) + ' ريال للحبة' + (D.v ? ' (حسب التصميم)' : '');
        });
      }
      var A = lit(js, 'DIST_ADD'), box = document.getElementById('distadd');
      if (A && box) box.textContent = 'لكل حبة إضافة اختيارية: ' + A.map(function (a) { return a[2] + (a[3] ? ' (+' + a[3] + ' ريال)' : ' (مجانًا)'); }).join('، ') + '.';
    }).catch(function () { /* keep the written prices */ });
})();
