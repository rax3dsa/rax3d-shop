/* Piece gallery: one live 3D stage, the piece tabs, the colour swatches and the details change together, without the page moving. */
(function () {
  var P = [
    { k: 'crown', n: 'تاج الانتصار', p: 66, t: 'ساعتين تقريبًا', d: [56, 51, 34], x: 'قطعة ديكور للرف والمكتب.' },
    { k: 'fish', n: 'كأس السمكة الأسطورية', p: 121, t: 'نحو 4 ساعات', d: [117, 145, 175], x: 'كأس بتفاصيل دقيقة على قاعدة.' },
    { k: 'drip', n: 'أومني دريبر', p: 44, t: 'ساعة وعشرين دقيقة تقريبًا', d: [73, 74, 54], x: 'نيقوشيتر لتحضير القهوة.' },
    { k: 'snoopy', n: 'لوحة تشيل الجدارية', p: 72, t: 'نحو 4 ساعات', d: [162, 136, 10], x: 'لوحة جدارية خفيفة.' }
  ];
  var stage = document.getElementById('gal3d'); if (!stage) return;
  var tabs = [].slice.call(document.querySelectorAll('.gal__tab')), cur = 'crown', live = null;
  var $ = function (id) { return document.getElementById(id); };
  function item(k) { return P.filter(function (x) { return x.k === k; })[0]; }
  function show() {
    var it = item(cur), price = it.p, desc = it.x, dim = it.d;
    if (live) {
      if (live.PRICE && live.PRICE[cur] && live.PRICE[cur][0] > 0) price = live.PRICE[cur][0];
      if (live.DESC && live.DESC[cur]) desc = live.DESC[cur];
      if (live.DIM && live.DIM[cur]) dim = live.DIM[cur];
    }
    $('galName').textContent = it.n; $('galPrice').textContent = price; $('galDesc').textContent = desc;
    $('galDim').textContent = dim.join(' × ') + ' مم'; $('galTime').textContent = it.t;
    $('galGo').href = '../?p=' + cur;
    tabs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-k') === cur ? 'true' : 'false'); });
  }
  function colourName() { var on = stage.querySelector('.sw.on'); $('galColor').textContent = on ? on.title : 'لونك'; }
  function select(k) {
    cur = k; show(); $('galColor').textContent = '…';
    var fb = stage.querySelector('.frame__img'); if (fb) fb.src = 'img/' + k + '.webp';
    if (window.RAXV) window.RAXV.swap(stage, k);
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { select(b.getAttribute('data-k')); }); });
  stage.addEventListener('rax-ready', colourName);
  stage.addEventListener('rax-colour', function (e) { $('galColor').textContent = e.detail.name; });
  show();
  if (window.RAXDATA) window.RAXDATA.then(function (d) { live = d; show(); });
})();
