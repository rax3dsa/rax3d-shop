/* RAX3D live 3D: one WebGL renderer that follows the piece on screen. Real models from the shop (models/*). */
(function () {
  if (!window.THREE) return;
  var HEXL = ['', '#f3f1ec', '#242424', '#8f969a', '#cc2f2f', '#ee7a1f', '#f2c22c', '#2f9a57', '#2a5cc8', '#7a4cc2', '#ee6f9e', '#c79a32', '#6e4a2e'];
  var SW = [["أبيض","#f3f1ec"],["أسود","#242424"],["أحمر","#cc2f2f"],["برتقالي","#ee7a1f"],["أصفر","#f2c22c"],["أخضر فاتح","#2f9a57"],["أزرق غامق","#2a5cc8"],["بنفسجي","#7a4cc2"],["وردي","#ee6f9e"],["ذهبي","#c79a32"],["رمادي","#8f969a"],["بني","#6e4a2e"]];
  var DEF = { lamp: 1, crown: 11, fish: 11, drip: 2, snoopy: 2, pcorn: 1, cubea: 2, wilson: 1, gmug: 1 };
  var UP = { snoopy: 1 };
  var AZ = { crown: 1.2 };         // y rotation (rad) so each piece first shows its best side
  var OWN = { crown: '#c98a2b' };          // already face-forward (Y-up); the rest are Z-up
  var reduce = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || /[?&]poster=1/.test(location.search);
  var cache = {};

  function b64(s) { var r = atob(s), b = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) b[i] = r.charCodeAt(i); return b.buffer; }
  function dv1(d, u) {
    var p = 0, n = d.nv * 3, pos = new Int16Array(n);
    function rd() { var v = 0, s = 0, b; do { b = u[p++]; v |= (b & 127) << s; s += 7; } while (b & 128); return v & 1 ? -((v + 1) >> 1) : v >> 1; }
    for (var ax = 0; ax < 3; ax++) { var a = 0; for (var i = ax; i < n; i += 3) { a += rd(); pos[i] = a; } }
    var I = d.i32 ? Uint32Array : Uint16Array, arr = d.ni.map(function (c) { var o = new I(c), a2 = 0; for (var i = 0; i < c; i++) { a2 += rd(); o[i] = a2; } return o; });
    return { pos: pos, idx: arr };
  }
  function load(key) {
    if (cache[key]) return cache[key];
    return cache[key] = fetch('models/' + key + '.json').then(function (r) { return r.json(); }).then(function (d) {
      if (d.fmt === 'dv1') return fetch(d.bin).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
        var m = dv1(d, new Uint8Array(b)), parts = [{ idx: m.idx[0], color: null }];
        (d.keeps || []).forEach(function (k, i) { parts.push({ idx: m.idx[1 + i], color: k.color }); });
        if (d.hasKeep) parts.push({ idx: m.idx[m.idx.length - 1], color: d.keepColor || '#ffffff' });
        return { pos: m.pos, scale: d.scale, parts: parts };
      });
      var pos = new Int16Array(b64(d.pos)), idx = d.i32 ? new Uint32Array(b64(d.idx)) : new Uint16Array(b64(d.idx));
      return { pos: pos, scale: d.scale, parts: [{ idx: idx, color: null }] };
    });
  }
  function build(m, key) {
    var f = new Float32Array(m.pos.length); for (var i = 0; i < f.length; i++) f[i] = m.pos[i] * m.scale;
    var attr = new THREE.BufferAttribute(f, 3), grp = new THREE.Group(), geoms = [], mains = [];
    var rot = new THREE.Matrix4(); if (!UP[key]) rot.makeRotationX(-Math.PI / 2);
    m.parts.forEach(function (pt) {
      var g = new THREE.BufferGeometry(); g.setAttribute('position', attr); g.setIndex(new THREE.BufferAttribute(new Uint32Array(pt.idx), 1));
      g = g.toNonIndexed(); g.applyMatrix4(rot); geoms.push(g);
      var mat = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.02, envMapIntensity: 0.45, side: THREE.DoubleSide });
      if (pt.color) mat.color = new THREE.Color(pt.color).convertSRGBToLinear(); else mains.push(mat);
      grp.add(new THREE.Mesh(g, mat));
    });
    var box = new THREE.Box3(); geoms.forEach(function (g) { g.computeBoundingBox(); box.union(g.boundingBox); });
    var size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3()), k = 2.7 / Math.max(size.x, size.y, size.z);
    grp.children.forEach(function (me) { me.geometry.translate(-c.x, -c.y, -c.z); me.geometry.scale(k, k, k); me.geometry.computeVertexNormals(); });
    return { group: grp, mains: mains, height: size.y * k, foot: Math.max(size.x, size.z) * k };
  }

  var V = null;
  function init() {
    if (V) return V;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return (V = false); }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.domElement.className = 'vcv';
    var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100); cam.position.set(0, 0.6, 7.6);
    try { var pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture; } catch (e) {}
    scene.add(new THREE.HemisphereLight(0xfff3dc, 0xcfb892, 0.3));
    var key = new THREE.DirectionalLight(0xfff0d8, 0.6); key.position.set(3, 5, 4); scene.add(key);
    var rim = new THREE.DirectionalLight(0xffd9a8, 0.35); rim.position.set(-4, 2, -3); scene.add(rim);
    var glow = new THREE.PointLight(0xffd9a0, 0.45, 5); scene.add(glow); glow.visible = false;
    var cv = document.createElement('canvas'); cv.width = cv.height = 128; var x = cv.getContext('2d');
    var gr = x.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(60,40,15,.38)'); gr.addColorStop(1, 'rgba(60,40,15,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    var sh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; scene.add(sh);
    var ctl = new THREE.OrbitControls(cam, renderer.domElement);
    ctl.enablePan = false; ctl.enableZoom = false; ctl.enableDamping = true; ctl.dampingFactor = 0.07;
    ctl.minPolarAngle = 0.9; ctl.maxPolarAngle = 1.75; ctl.autoRotate = !reduce; ctl.autoRotateSpeed = 1.6;
    V = { r: renderer, scene: scene, cam: cam, ctl: ctl, glow: glow, sh: sh, box: null, obj: null, target: new THREE.Color('#ffffff'), tick: false };
    function loop() { requestAnimationFrame(loop); if (!V.box) return; V.mains.forEach(function (mt) { mt.color.lerp(V.target, 0.15); }); ctl.update(); renderer.render(scene, cam); }
    V.mains = []; loop();
    new ResizeObserver(function () { size(); }).observe(document.documentElement);
    return V;
  }
  function size() { if (!V || !V.box) return; var w = V.box.clientWidth, h = V.box.clientHeight; if (!w || !h) return; V.r.setSize(w, h, false); V.cam.aspect = w / h; V.cam.updateProjectionMatrix(); }

  function mount(box, force) {
    var key = box.getAttribute('data-model'), v = init(); if (!v || (v.box === box && !force)) return;
    load(key).then(function (m) {
      if (v.cur && v.cur !== box) { /* a newer box asked meanwhile */ }
      var prev = v.box; if (prev) prev.classList.remove('ready');
      if (v.obj) v.scene.remove(v.obj);
      var o = build(m, key), hero = box.hasAttribute('data-hero');
      v.obj = o.group; o.group.rotation.y = AZ[key] || 0; v.mains = o.mains; v.scene.add(o.group);
      var y = hero ? -1.35 + o.height / 2 : 0; o.group.position.y = y;
      v.sh.visible = true; v.sh.position.y = y - o.height / 2 + 0.01; var sc = hero ? 1 : Math.max(0.7, Math.min(1.5, o.foot * 0.62)); v.sh.scale.set(sc, sc, sc); v.glow.visible = key === 'lamp'; v.glow.position.set(0, y - o.height / 2 + 0.8, 0);
      var def = DEF[key] || 1, hex = (OWN[key]) || HEXL[def];
      var cur = box._hex || hex; box._hex = cur; v.target.set(cur).convertSRGBToLinear(); o.mains.forEach(function (mt) { mt.color.copy(v.target); });
      v.box = box; box.insertBefore(v.r.domElement, box.firstChild); size(); v.ctl.reset(); v.cam.position.set(0, 0.6, 7.6); v.ctl.update();
      box.classList.add('ready'); box.dispatchEvent(new CustomEvent('rax-ready'));
      var bar = box.querySelector('.v3d__sw');
      if (bar && !bar.children.length) SW.forEach(function (cl) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.style.background = cl[1]; b.setAttribute('data-hex', cl[1]);
        b.setAttribute('aria-label', 'اللون ' + cl[0]); b.title = cl[0];
        b.addEventListener('click', function () { box._hex = cl[1]; if (V.box === box) V.target.set(cl[1]).convertSRGBToLinear(); mark(box); box.dispatchEvent(new CustomEvent('rax-colour', { detail: { name: cl[0], hex: cl[1] } })); });
        bar.appendChild(b);
      });
      mark(box);
    }).catch(function () { box.classList.add('no3d'); });
  }

  function mark(box) {   // ring on the swatch that matches the piece's current colour
    var bar = box.querySelector('.v3d__sw'); if (!bar) return; var cur = (box._hex || '').toLowerCase();
    [].forEach.call(bar.querySelectorAll('.sw'), function (e) { e.classList.toggle('on', e.getAttribute('data-hex').toLowerCase() === cur); });
  }
  window.RAXV = { swap: function (box, key) { box.setAttribute('data-model', key); box._hex = null; mount(box, true); } };
  var boxes = [].slice.call(document.querySelectorAll('[data-model]')), vis = new Set();
  function pick() {
    var best = null, bd = 1e9, cx = innerWidth / 2, cy = innerHeight / 2;
    vis.forEach(function (el) { var r = el.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy); if (d < bd) { bd = d; best = el; } });
    if (best) mount(best);
  }
  // the card under the finger or pointer always gets the live 3D
  boxes.forEach(function (b) { ['pointerenter', 'pointerdown', 'focusin'].forEach(function (ev) { b.addEventListener(ev, function () { mount(b); }, { passive: true }); }); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.intersectionRatio >= 0.5) vis.add(e.target); else vis.delete(e.target); }); pick(); }, { threshold: [0, 0.5, 1] });
    boxes.forEach(function (b) { io.observe(b); });
  } else boxes.forEach(mount);
})();
