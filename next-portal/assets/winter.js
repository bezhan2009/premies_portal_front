/* Activ Daily winter theme: one app-level effect for every page, login included.
 * - snowy aerial city background (drawn once on a canvas), red Activ accent
 * - falling six-pointed crystals (SVG paths) in three depth layers
 * - snow caps on the top edges of the main blocks that grow as flakes land
 * Decorative only: pointer-events none, no DOM inside the blocks, no layout
 * changes. Pauses in hidden tabs, respects prefers-reduced-motion.
 * Global defaults below; each user can change them in the snowflake menu. */
(function () {
  'use strict';
  if (window.__activWinter) return;
  var DEFAULTS = { enabled: true, intensity: 1, caps: true, scene: false }; // global defaults: snow only, wallpaper and colours untouched
  var KEY = 'activ-winter-settings';
  var LEVELS = [{ v: 0, l: '\u0412\u044B\u043A\u043B' }, { v: 0.5, l: '\u0421\u043B\u0430\u0431\u044B\u0439' }, { v: 1, l: '\u041E\u0431\u044B\u0447\u043D\u044B\u0439' }, { v: 1.6, l: '\u0421\u0438\u043B\u044C\u043D\u044B\u0439' }];
  var root = document.documentElement, reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function load() { try { return Object.assign({}, DEFAULTS, window.ACTIV_WINTER_DEFAULTS || {}, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEFAULTS); } }
  var settings = load();

  function rng(seed) { return function () { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ---------- snowy aerial city ---------- */
  function drawCity(w, h) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'), R = rng(20261217);
    function U(a, b) { return a + R() * (b - a); }
    function pick(a) { return a[Math.floor(R() * a.length)]; }
    function rect(x, y, rw, rh, fill) { g.fillStyle = fill; g.fillRect(x, y, rw, rh); }
    function dot(x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); }
    function seg(x1, y1, x2, y2, stroke, width) { g.strokeStyle = stroke; g.lineWidth = width; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
    var ROOFS = ['#f7f9fc', '#eef2f7', '#e9eef5', '#f3f6fa'], CARS = ['#3a4454', '#56606e', '#8e2f33', '#c7ccd4', '#2d3848', '#6b5a4a', '#a9b0ba'];
    function tree(x, y, r) { dot(x + 4, y + 5, r, 'rgba(40,55,75,.3)'); dot(x, y, r, '#55665e'); for (var i = 0; i < 3; i++) { var a = U(0, 6.28), d = U(0, r * 0.45); dot(x + Math.cos(a) * d, y + Math.sin(a) * d, r * U(0.3, 0.5), 'rgba(238,242,247,.8)'); } }
    function building(x, y, bw, bh) {
      if (bw < 18 || bh < 18) return;
      rect(x + 11, y + 14, bw, bh, 'rgba(38,54,78,.38)'); rect(x + 3, y + 4, bw, bh, '#8a96a6');
      rect(x, y, bw, bh, pick(ROOFS)); g.strokeStyle = '#cdd5df'; g.lineWidth = 1.2; g.strokeRect(x, y, bw, bh);
      if (bw > bh) seg(x + 4, y + bh / 2, x + bw - 4, y + bh / 2, '#dde3ea', 1.4); else seg(x + bw / 2, y + 4, x + bw / 2, y + bh - 4, '#dde3ea', 1.4);
      if (R() < 0.45) { if (bw > bh) rect(x + 2, y + bh * 0.62, bw - 4, bh * 0.3, 'rgba(138,148,162,.55)'); else rect(x + bw * 0.62, y + 2, bw * 0.3, bh - 4, 'rgba(138,148,162,.55)'); }
      for (var n = Math.floor(U(0, 4)); n > 0; n--) { var cx = x + U(5, Math.max(6, bw - 10)), cy = y + U(5, Math.max(6, bh - 10)); rect(cx + 2, cy + 3, 6, 6, 'rgba(62,78,100,.3)'); rect(cx, cy, 6, 6, '#6c7683'); rect(cx + 0.5, cy + 0.5, 5, 2.5, '#f3f6f9'); }
    }
    function block(x, y, bw, bh) {
      rect(x, y, bw, bh, '#dbe3ec'); x += 7; y += 7; bw -= 14; bh -= 14;
      var kind = R(), i;
      if (kind < 0.12) { rect(x, y, bw, bh, '#f7f9fb'); seg(x, y, x + bw, y + bh, '#cbd3dd', 3); seg(x + bw, y, x, y + bh, '#cbd3dd', 3); for (i = Math.floor(bw * bh / 2400); i > 0; i--) tree(x + U(8, bw - 8), y + U(8, bh - 8), U(5, 10)); return; }
      if (kind < 0.45) {
        var d = U(26, 38); building(x, y, bw, d); building(x, y + bh - d, bw * U(0.55, 1), d); building(x, y + d + 4, d, bh - 2 * d - 8);
        if (R() < 0.7) building(x + bw - d, y + d + 4, d, bh - 2 * d - 8);
        for (i = Math.floor(U(1, 4)); i > 0; i--) tree(x + d + U(10, Math.max(11, bw - 2 * d - 10)), y + d + U(10, Math.max(11, bh - 2 * d - 10)), U(5, 9));
        return;
      }
      var horizontal = bw > bh, pos = 0, span = horizontal ? bw : bh, across = horizontal ? bh : bw;
      while (pos < span - 20) {
        var size = Math.min(U(34, 90), span - pos), depth = across * U(0.55, 0.95), off = U(0, across - depth);
        if (horizontal) building(x + pos, y + off, size - 6, depth); else building(x + off, y + pos, depth, size - 6);
        if (R() < 0.18) { var t = pos + size / 2, side = off < across / 3 ? across - 8 : 8; if (horizontal) tree(x + t, y + side, U(4, 7)); else tree(x + side, y + t, U(4, 7)); }
        pos += size;
      }
    }
    function street(x, y, sw, sh, vertical) {
      rect(x, y, sw, sh, '#6e7b8c'); var across = vertical ? sw : sh, lanes = across > 26 ? 3 : 2;
      for (var i = 1; i <= lanes; i++) for (var k = 0; k < 2; k++) { var o = (k - 0.5) * 3, t = i / (lanes + 1); if (vertical) seg(x + sw * t + o, y, x + sw * t + o, y + sh, 'rgba(160,172,186,.5)', 1.3); else seg(x, y + sh * t + o, x + sw, y + sh * t + o, 'rgba(160,172,186,.5)', 1.3); }
      if (vertical) { rect(x, y, 3, sh, '#c4ccd6'); rect(x + sw - 3, y, 3, sh, '#c4ccd6'); } else { rect(x, y, sw, 3, '#c4ccd6'); rect(x, y + sh - 3, sw, 3, '#c4ccd6'); }
      for (var n = Math.floor((vertical ? sh : sw) / 55); n > 0; n--) {
        var col = pick(CARS), cx, cy;
        if (vertical) { cx = x + (R() < 0.5 ? 4 : sw - 13); cy = y + U(0, sh - 18); rect(cx + 2, cy + 3, 9, 18, 'rgba(50,62,80,.3)'); rect(cx, cy, 9, 18, col); rect(cx + 1.5, cy + 5, 6, 8, '#f4f7fa'); }
        else { cx = x + U(0, sw - 18); cy = y + (R() < 0.5 ? 4 : sh - 13); rect(cx + 3, cy + 2, 18, 9, 'rgba(50,62,80,.3)'); rect(cx, cy, 18, 9, col); rect(cx + 5, cy + 1.5, 8, 6, '#f4f7fa'); }
      }
    }
    rect(0, 0, w, h, '#d3dce7');
    var k = Math.max(w / 1920, h / 1200), PW = 2300, PH = 1750, xs = [-PW / 2], ys = [-PH / 2], i, j;
    g.save(); g.translate(w / 2, h / 2); g.scale(k, k); g.rotate(-13 * Math.PI / 180); g.lineCap = 'round';
    while (xs[xs.length - 1] < PW / 2) xs.push(xs[xs.length - 1] + U(170, 270));
    while (ys[ys.length - 1] < PH / 2) ys.push(ys[ys.length - 1] + U(130, 210));
    function sx(i) { return i % 4 === 2 ? 34 : 22; } function sy(j) { return j % 3 === 1 ? 34 : 22; }
    for (j = 0; j < ys.length - 1; j++) for (i = 0; i < xs.length - 1; i++) block(xs[i] + sx(i) / 2, ys[j] + sy(j) / 2, xs[i + 1] - xs[i] - sx(i), ys[j + 1] - ys[j] - sy(j));
    for (i = 0; i < xs.length; i++) street(xs[i] - sx(i) / 2, -PH / 2, sx(i), PH, true);
    for (j = 0; j < ys.length; j++) { street(-PW / 2, ys[j] - sy(j) / 2, PW, sy(j), false); for (i = 0; i < xs.length; i++) rect(xs[i] - 14, ys[j] - sy(j) / 2, 28, sy(j), 'rgba(122,134,150,.55)'); }
    g.restore();
    var haze = g.createLinearGradient(0, 0, 0, h); haze.addColorStop(0, 'rgba(240,245,251,.32)'); haze.addColorStop(0.45, 'rgba(230,238,247,.06)'); haze.addColorStop(1, 'rgba(205,218,233,.3)'); rect(0, 0, w, h, haze);
    var vig = g.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.35, w / 2, h * 0.45, Math.max(w, h) * 0.75); vig.addColorStop(0, 'rgba(31,45,64,0)'); vig.addColorStop(1, 'rgba(24,38,58,.34)'); rect(0, 0, w, h, vig);
    return c;
  }
  var cityStyle = null, cityURL = '';
  function ensureCity() {
    if (cityURL || !document.head) return;
    cityURL = 'pending';
    var draw = function () {
      var w = Math.min(2400, Math.round(screen.width * Math.min(window.devicePixelRatio || 1, 1.5))), h = Math.round(w * Math.max(screen.height, 600) / Math.max(screen.width, 800));
      drawCity(w, h).toBlob(function (blob) {
        if (!blob) return; cityURL = URL.createObjectURL(blob);
        cityStyle = cityStyle || document.head.appendChild(document.createElement('style')); cityStyle.id = 'activ-winter-city';
        cityStyle.textContent = 'html.activ-winter{--activ-winter-city:url("' + cityURL + '")}';
      }, 'image/jpeg', 0.9);
    };
    (window.requestIdleCallback || function (f) { return setTimeout(f, 60); })(draw, { timeout: 800 });
  }

  /* ---------- crystals: six-fold SVG paths ---------- */
  var ARMS = [
    function (a) { a.line(0, 0, 0, -1); [[0.32, 0.26], [0.52, 0.3], [0.72, 0.2]].forEach(function (b) { a.branch(b[0], b[1], 60); }); },
    function (a) { a.line(0, 0, 0, -1); a.hex(0.26); [[0.62, 0.22], [0.82, 0.13]].forEach(function (b) { a.branch(b[0], b[1], 60); }); },
    function (a) { a.line(0, 0, 0, -1); for (var t = 0.2; t < 0.95; t += 0.13) a.branch(t, 0.12 + 0.05 * Math.sin(t * 9), 55); },
    function (a) { a.line(0, 0, 0, -0.84); a.tipHex(0.84, 0.14); a.branch(0.45, 0.22, 60); },
    function (a) { a.line(0, 0, 0, -1); a.branch(0.62, 0.32, 38); a.branch(0.38, 0.16, 60); a.ring(0.18); },
    function (a) { a.line(0, 0, 0, -1); a.branch(0.5, 0.18, 60); a.branch(0.75, 0.28, 60); a.branch(0.9, 0.1, 60); },
    function (a) { a.line(-0.09, -0.15, 0, -0.95); a.line(0.09, -0.15, 0, -0.95); a.line(0, 0, 0, -1); a.branch(0.66, 0.18, 60); }
  ];
  function crystalPath(variant) {
    var d = [];
    for (var k = 0; k < 6; k++) {
      var ang = k * Math.PI / 3, cs = Math.cos(ang), sn = Math.sin(ang);
      var P = function (x, y) { return (x * cs - y * sn).toFixed(3) + ' ' + (x * sn + y * cs).toFixed(3); };
      var api = {
        line: function (x1, y1, x2, y2) { d.push('M' + P(x1, y1) + 'L' + P(x2, y2)); },
        branch: function (t, len, deg) { var r = deg * Math.PI / 180, dx = Math.sin(r) * len, dy = Math.cos(r) * len; d.push('M' + P(0, -t) + 'L' + P(dx, -t - dy) + 'M' + P(0, -t) + 'L' + P(-dx, -t - dy)); },
        hex: function (r) { if (k === 0) { for (var i = 0; i < 6; i++) { var a1 = i * Math.PI / 3 + Math.PI / 6, a2 = a1 + Math.PI / 3; d.push('M' + (r * Math.cos(a1)).toFixed(3) + ' ' + (r * Math.sin(a1)).toFixed(3) + 'L' + (r * Math.cos(a2)).toFixed(3) + ' ' + (r * Math.sin(a2)).toFixed(3)); } } },
        ring: function (r) { this.hex(r); },
        tipHex: function (t, r) { for (var i = 0; i < 6; i++) { var a1 = i * Math.PI / 3, a2 = a1 + Math.PI / 3; d.push('M' + P(r * Math.cos(a1), -t + r * Math.sin(a1)) + 'L' + P(r * Math.cos(a2), -t + r * Math.sin(a2))); } }
      };
      ARMS[variant](api);
    }
    return d.join('');
  }
  var PATHS = ARMS.map(function (_, i) { return crystalPath(i); }), sprites = {};
  function sprite(variant, size, blur) {
    var key = variant + ':' + size + ':' + blur, s = sprites[key];
    if (s) return s;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), pad = blur ? 4 : 2, px = Math.ceil((size + pad * 2) * dpr);
    s = document.createElement('canvas'); s.width = s.height = px;
    var g = s.getContext('2d'); g.scale(dpr, dpr); g.translate(size / 2 + pad, size / 2 + pad);
    if (blur) g.filter = 'blur(' + blur + 'px)';
    var scale = size / 2.1; g.scale(scale, scale);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgb(244,249,255)';
    g.lineWidth = Math.max(0.7, size / 16) / scale;
    if (size < 5) { g.lineWidth = 1.1 / scale; }
    var shape = new Path2D(PATHS[variant]), lw = g.lineWidth;
    g.strokeStyle = 'rgba(80,112,158,.4)'; g.lineWidth = lw + 1.1 / scale; g.stroke(shape);
    g.strokeStyle = 'rgb(244,249,255)'; g.lineWidth = lw; g.stroke(shape);
    s.half = (size / 2 + pad); sprites[key] = s; return s;
  }

  /* ---------- engine ---------- */
  var canvas = null, ctx = null, W = 0, H = 0, DPR = 1, flakes = [], caps = [], frame = 0, last = 0, dirtyScan = true, scanAt = 0, occludeAt = 0, scrolled = false, observer = null, running = false;
  var LAYERS = {
    far: { size: [3.5, 6], alpha: [0.5, 0.75], vy: [14, 24], amp: [6, 14], rot: [6, 20], blur: 0 },
    mid: { size: [9, 16], alpha: [0.85, 1], vy: [26, 42], amp: [10, 22], rot: [10, 30], blur: 0 },
    near: { size: [24, 36], alpha: [0.38, 0.55], vy: [48, 70], amp: [18, 30], rot: [8, 18], blur: 1.6 }
  };
  function rand(a) { return a[0] + Math.random() * (a[1] - a[0]); }
  function makeFlake(layer, anywhere) {
    var L = LAYERS[layer], size = Math.round(rand(L.size) * 2) / 2;
    return { layer: layer, x: Math.random() * (W + 80) - 40, y: anywhere ? Math.random() * H : -size - Math.random() * 60, size: size, alpha: rand(L.alpha), vy: rand(L.vy), amp: rand(L.amp), freq: 0.25 + Math.random() * 0.5, phase: Math.random() * 6.28, rot: Math.random() * 6.28, vr: rand(L.rot) * (Math.random() < 0.5 ? -1 : 1) * Math.PI / 180, img: sprite(Math.floor(Math.random() * ARMS.length), size, L.blur), melt: 0 };
  }
  function target() {
    var base = Math.max(28, Math.min(100, W * H / 21000)) * settings.intensity;
    return { far: Math.round(base * 0.58), mid: Math.round(base * 0.38), near: settings.intensity >= 1 ? Math.min(3, Math.round(base * 0.04)) : 0 };
  }
  function fill() {
    var t = target(), have = { far: 0, mid: 0, near: 0 };
    flakes.forEach(function (f) { have[f.layer]++; });
    Object.keys(t).forEach(function (l) { while (have[l] < t[l]) { flakes.push(makeFlake(l, !flakes.length || frame < 2)); have[l]++; } });
    if (flakes.length > t.far + t.mid + t.near) flakes = flakes.filter(function (f) { return !(have[f.layer] > t[f.layer] && have[f.layer]-- && f.y < 0); });
  }
  function resize() {
    if (!canvas) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR); dirtyScan = true;
  }

  /* blocks that get a snow cap */
  var capData = new WeakMap();
  var SKIP = 'table, .ant-table, .ant-modal, .ant-drawer, .ant-dropdown, .ant-select-dropdown, .ant-popover, .ant-tooltip, header, aside, nav, .sidebar, .app-header, button, input, textarea, select, .activ-winter-menu';
  function opaque(cs) { var m = cs.backgroundColor.match(/[\d.]+/g); return (m && (m.length < 4 ? 1 : +m[3]) >= 0.3) || cs.backdropFilter !== 'none' || cs.backgroundImage !== 'none'; }
  function scan() {
    dirtyScan = false; scanAt = performance.now();
    var found = [], login = document.querySelector('.login-card');
    if (login) found.push({ el: login, login: true });
    var scope = document.querySelector('main, .daily-shell, #root') || document.body;
    var list = scope.querySelectorAll('div, section, article, form'), n = 0;
    for (var i = 0; i < list.length && n < 2500; i++) {
      var el = list[i]; n++;
      if (el === login || el.offsetWidth < 220 || el.offsetHeight < 72) continue;
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 400) continue;
      if (el.closest(SKIP)) continue;
      var cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopLeftRadius) < 6 || !opaque(cs) || cs.visibility === 'hidden' || +cs.opacity < 0.5) continue;
      found.push({ el: el, area: r.width * r.height });
    }
    // Prefer outer blocks, then the cards inside them; at most 16 caps.
    found = found.filter(function (f, i) {
      if (f.login) return true;
      var depth = 0;
      for (var j = 0; j < found.length; j++) if (j !== i && found[j].el.contains(f.el) && found[j].el !== f.el) depth++;
      return depth <= 1;
    }).sort(function (a, b) { return (b.login ? 1e12 : b.area) - (a.login ? 1e12 : a.area); }).slice(0, 16);
    caps = found.map(function (f) {
      var d = capData.get(f.el);
      if (!d) { d = { grow: f.login ? 0.8 : 0.5 + Math.random() * 0.12, seed: Math.random() * 1000, spriteGrow: -1, spriteW: 0, img: null, login: !!f.login, room: 99 }; capData.set(f.el, d); }
      d.el = f.el; return d;
    });
    track(); occlude(true);
    var els = caps.map(function (c) { return c.el; });
    if (resizeObserver && (els.length !== observed.length || els.some(function (e, i) { return e !== observed[i]; }))) { resizeObserver.disconnect(); els.forEach(function (e) { resizeObserver.observe(e); }); observed = els; }
  }
  // A cap shows only where the block's top edge is really visible.
  // Re-read every cap's box each frame; returns true when any block moved or resized
  // (side menu opening, panel resize, layout change) so visibility is re-probed at once.
  function track() {
    var moved = false;
    caps.forEach(function (c) {
      var r = c.el.getBoundingClientRect(), p = c.rect;
      if (!p || Math.abs(r.left - p.left) > 0.5 || Math.abs(r.top - p.top) > 0.5 || Math.abs(r.width - p.width) > 0.5) moved = true;
      c.rect = r;
    });
    return moved;
  }
  function occlude(probeRoom) {
    occludeAt = performance.now();
    caps.forEach(function (c) {
      var r = c.rect || c.el.getBoundingClientRect(); c.rect = r; c.visible = false;
      if (r.width < 1 || r.top < 0 || r.top > H || r.right < 0 || r.left > W) return;
      var probes = [r.left + r.width * 0.25, r.left + r.width * 0.5, r.left + r.width * 0.75], ok = 0;
      for (var i = 0; i < 3; i++) { var hit = document.elementFromPoint(Math.min(W - 1, Math.max(0, probes[i])), r.top + 3); if (hit && (hit === c.el || c.el.contains(hit))) ok++; }
      c.visible = ok >= 2;
      if (probeRoom && c.visible) {
        var above = document.elementFromPoint(r.left + r.width / 2, Math.max(0, r.top - 7));
        c.room = above && above !== c.el && !above.contains(c.el) && above.childElementCount === 0 && /\S/.test(above.textContent || '') ? 5 : 99;
      }
    });
  }
  function capHeight(c) { return Math.min(c.room, c.login ? 18 : Math.max(6, Math.min(12, 6 + c.rect.width / 160))); }
  function capProfile(c, w, x) {
    var s = c.seed, t = x / w;
    var noise = 0.55 + 0.16 * Math.sin(t * 17 + s) + 0.1 * Math.sin(t * 41 + s * 1.7) + 0.06 * Math.sin(t * 89 + s * 2.3);
    var drift = 0.38 * Math.exp(-Math.pow((x - 14) / (w * 0.06 + 8), 2)) + 0.32 * Math.exp(-Math.pow((w - 14 - x) / (w * 0.06 + 8), 2));
    return Math.max(0.15, noise + drift);
  }
  function capSprite(c) {
    var w = Math.round(c.rect.width), maxH = capHeight(c), grow = Math.round(c.grow * 25) / 25;
    if (c.img && c.spriteW === w && c.spriteGrow === grow && c.spriteH === maxH) return c.img;
    var r = Math.min(parseFloat(getComputedStyle(c.el).borderTopLeftRadius) || 8, 24), over = 2, top = maxH * 1.5 + 4, dpr = DPR;
    var img = c.img || document.createElement('canvas'); img.width = Math.ceil((w + over * 2) * dpr); img.height = Math.ceil((top + r + 6) * dpr);
    var g = img.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w + over * 2, top + r + 6);
    var base = function (x) { if (x < r) return top + r - Math.sqrt(Math.max(0, r * r - (r - x) * (r - x))); if (x > w - r) return top + r - Math.sqrt(Math.max(0, r * r - (x - (w - r)) * (x - (w - r)))); return top; };
    var taper = function (x) { var e = Math.min(x, w - x) / (r * 0.9 + 2); return e >= 1 ? 1 : e * e * (3 - 2 * e); };
    var path = new Path2D(), step = Math.max(2, w / 160), x;
    path.moveTo(over, base(0) + over * 0.3);
    for (x = 0; x <= w; x += step) path.lineTo(x + over, base(x) - maxH * grow * capProfile(c, w, x) * taper(x));
    path.lineTo(w + over, base(w));
    for (x = w; x >= 0; x -= step) path.lineTo(x + over, base(x) + 1.2);
    path.closePath();
    g.save(); g.translate(0, 2.2); g.fillStyle = 'rgba(58,86,128,.34)'; g.filter = 'blur(2px)'; g.fill(path); g.restore();
    var grad = g.createLinearGradient(0, top - maxH * 1.4, 0, top + 2); grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.7, '#f4f8fd'); grad.addColorStop(1, '#d3e1f1');
    g.fillStyle = grad; g.fill(path);
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 0.8; g.stroke(path);
    c.img = img; c.spriteW = w; c.spriteGrow = grow; c.spriteH = maxH; c.top = top; c.over = over;
    return img;
  }
  function surface(c, x) { var w = c.rect.width, lx = x - c.rect.left; if (lx < 6 || lx > w - 6) return null; return c.rect.top - capHeight(c) * c.grow * capProfile(c, w, lx) + 1; }

  function draw(now) {
    if (!running) return;
    frame++;
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    var moved = false;
    if (dirtyScan || now - scanAt > 4000) { caps.forEach(function (c) { c.rect = null; }); scan(); moved = true; }
    else { moved = track(); if (moved || scrolled || now - occludeAt > 400) occlude(false); }
    scrolled = false;
    if (moved) settleUntil = now + 300;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var visibleCaps = settings.caps ? caps.filter(function (c) { return c.visible; }) : [];
    visibleCaps.forEach(function (c) { var img = capSprite(c); ctx.drawImage(img, c.rect.left - c.over, c.rect.top - c.top, img.width / DPR, img.height / DPR); });
    var animate = !reduced.matches && settings.intensity > 0;
    if (animate) {
      fill();
      for (var i = flakes.length - 1; i >= 0; i--) {
        var f = flakes[i];
        if (f.melt) {
          f.melt += dt / 0.7;
          if (f.melt >= 1) { flakes[i] = makeFlake(f.layer, false); continue; }
        } else {
          var py = f.y;
          f.y += f.vy * dt; f.x += Math.sin(now / 1000 * f.freq + f.phase) * f.amp * dt; f.rot += f.vr * dt;
          if (f.layer === 'mid' && settings.caps) {
            for (var k = 0; k < visibleCaps.length; k++) {
              var s = surface(visibleCaps[k], f.x);
              if (s !== null && py + f.size * 0.3 < s && f.y + f.size * 0.3 >= s) { f.y = s - f.size * 0.3; f.melt = 0.001; visibleCaps[k].grow = Math.min(1, visibleCaps[k].grow + 0.012); break; }
            }
          }
          if (f.y - f.size > H || f.x < -60 || f.x > W + 60) { flakes[i] = makeFlake(f.layer, false); continue; }
        }
        var a = f.alpha * (f.melt ? 1 - f.melt : Math.min(1, (f.y + f.size) / 40 + 0.2));
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        var cs = Math.cos(f.rot), sn = Math.sin(f.rot), sc = f.melt ? 1 - f.melt * 0.35 : 1;
        ctx.setTransform(DPR * cs * sc, DPR * sn * sc, -DPR * sn * sc, DPR * cs * sc, f.x * DPR, f.y * DPR);
        ctx.drawImage(f.img, -f.img.half, -f.img.half, f.img.width / Math.min(window.devicePixelRatio || 1, 2), f.img.height / Math.min(window.devicePixelRatio || 1, 2));
      }
      ctx.globalAlpha = 1;
      frame = frame || 1;
      requestAnimationFrame(draw);
    } else {
      flakes = [];
      // Static: redraw caps after scroll, resize, DOM changes and while blocks still move.
      staticPending = false;
      if (now < settleUntil) { staticPending = true; requestAnimationFrame(draw); }
    }
  }
  var staticPending = false, settleUntil = 0, resizeObserver = null, observed = [];
  function kick() { if (!running) return; if (!reduced.matches && settings.intensity > 0) return; if (staticPending) return; staticPending = true; requestAnimationFrame(draw); }
  function onScroll() { scrolled = true; kick(); }
  function onLayout() { settleUntil = performance.now() + 700; kick(); }
  function onResize() { resize(); kick(); }
  function onVisibility() { if (document.hidden) stop(true); else if (settings.enabled) start(); }
  function placeSnow() {
    // The wallpaper pseudo-elements need the shell's isolation at all times.
    // On login there is no shell. Reuse the same canvas across route changes.
    var host = document.querySelector('#root .daily-shell') || document.body;
    if (canvas.parentNode !== host) host.appendChild(canvas);
  }
  function start() {
    if (running || document.hidden) return;
    if (!canvas) {
      canvas = document.createElement('canvas'); canvas.className = 'activ-winter-snow'; canvas.setAttribute('aria-hidden', 'true');
      ctx = canvas.getContext('2d');
    }
    placeSnow();
    resize(); running = true; last = 0; frame = 0; dirtyScan = true;
    if (!observer) observer = new MutationObserver(function () {
      if (!canvas.isConnected || canvas.parentNode === document.body) placeSnow();
      dirtyScan = true; kick();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    if (!resizeObserver && window.ResizeObserver) resizeObserver = new ResizeObserver(onLayout);
    ['transitionrun', 'transitionend', 'animationstart', 'animationend'].forEach(function (t) { document.addEventListener(t, onLayout, true); });
    window.addEventListener('resize', onResize, { passive: true });
    requestAnimationFrame(draw);
  }
  function stop(keepCanvas) {
    running = false; flakes = [];
    if (observer) observer.disconnect();
    window.removeEventListener('scroll', onScroll, { capture: true });
    if (resizeObserver) resizeObserver.disconnect(); observed = [];
    ['transitionrun', 'transitionend', 'animationstart', 'animationend'].forEach(function (t) { document.removeEventListener(t, onLayout, true); });
    window.removeEventListener('resize', onResize);
    if (canvas && !keepCanvas) canvas.remove();
    if (canvas && keepCanvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ---------- settings menu ---------- */
  var ICON = '<svg viewBox="-1.2 -1.2 2.4 2.4" width="18" height="18" aria-hidden="true"><path d="' + PATHS[0] + '" fill="none" stroke="currentColor" stroke-width=".12" stroke-linecap="round"/></svg>';
  var menuButton = null, menu = null;
  function save(next) {
    settings = Object.assign({}, settings, next);
    try { localStorage.setItem(KEY, JSON.stringify({ enabled: settings.enabled, intensity: settings.intensity, caps: settings.caps, scene: settings.scene })); } catch (e) {}
    apply(); renderMenu();
  }
  function controlsHTML() {
    return '<label class="activ-winter-row"><span>\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E</span><input type="checkbox" data-k="enabled"' + (settings.enabled ? ' checked' : '') + '></label>' +
      '<div class="activ-winter-row activ-winter-col"><span>\u0421\u043D\u0435\u0433\u043E\u043F\u0430\u0434</span><div class="activ-winter-seg" role="radiogroup" aria-label="\u0421\u043D\u0435\u0433\u043E\u043F\u0430\u0434">' + LEVELS.map(function (l) { return '<button type="button" role="radio" aria-checked="' + (settings.intensity === l.v) + '" data-v="' + l.v + '"' + (settings.enabled ? '' : ' disabled') + '>' + l.l + '</button>'; }).join('') + '</div></div>' +
      '<label class="activ-winter-row"><span>\u0421\u0443\u0433\u0440\u043E\u0431\u044B \u043D\u0430 \u0431\u043B\u043E\u043A\u0430\u0445</span><input type="checkbox" data-k="caps"' + (settings.caps ? ' checked' : '') + (settings.enabled ? '' : ' disabled') + '></label>' +
      '<label class="activ-winter-row"><span>\u0417\u0438\u043C\u043D\u0438\u0439 \u0444\u043E\u043D \u0438 \u043A\u0440\u0430\u0441\u043D\u044B\u0435 \u0430\u043A\u0446\u0435\u043D\u0442\u044B<small class="activ-winter-hint">\u0432\u043C\u0435\u0441\u0442\u043E \u0441\u0432\u043E\u0435\u0439 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438 \u0438 \u0446\u0432\u0435\u0442\u043E\u0432</small></span><input type="checkbox" data-k="scene"' + (settings.scene ? ' checked' : '') + (settings.enabled ? '' : ' disabled') + '></label>' +
      (reduced.matches ? '<p class="activ-winter-note">\u0412 \u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u0443\u043C\u0435\u043D\u044C\u0448\u0435\u043D\u0438\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F: \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434 \u043D\u0435 \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u0435\u0442\u0441\u044F.</p>' : '');
  }
  var subscriber;
  function renderMenu() {
    if (subscriber) {
      subscriber({ menu: menu, card: card && card.querySelector('.activ-winter-controls'), settings: Object.assign({},settings) });
      return;
    }
    if (menu) menu.innerHTML = '<div class="activ-winter-menu-title">' + ICON + '<strong>\u0417\u0438\u043C\u043D\u0435\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435</strong></div>' + controlsHTML();
    if (card && card.isConnected) card.querySelector('.activ-winter-controls').innerHTML = controlsHTML();
  }
  function bindControls(el) {
    el.addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('button[data-v]'); if (b) save({ intensity: +b.dataset.v }); });
    el.addEventListener('change', function (e) { var k = e.target.dataset.k; if (k) save((function (o) { o[k] = e.target.checked; return o; })({})); });
  }
  /* card on the /settings page, next to the other appearance settings */
  var card = null;
  function placeCard() {
    var grid = document.querySelector('.settings-page .appearance-controls') || document.querySelector('.settings-page__grid');
    if (!grid) return;
    var cards = grid.querySelectorAll(':scope > .settings-card:not(.activ-winter-settings)'), last = cards[cards.length - 1];
    if (card && card.parentElement === grid && (!last || card.previousElementSibling === last)) return;
    if (!card) {
      card = document.createElement('section'); card.className = 'settings-card settings-card--wide activ-winter-settings';
      card.innerHTML = '<div class="settings-card__title">' + ICON + '<div><h2>\u0417\u0438\u043C\u043D\u0435\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435</h2><p>\u0421\u043D\u0435\u0433\u043E\u043F\u0430\u0434 \u0438 \u0441\u0443\u0433\u0440\u043E\u0431\u044B \u043D\u0430 \u0431\u043B\u043E\u043A\u0430\u0445. \u0412\u0430\u0448 \u0444\u043E\u043D \u0438 \u0446\u0432\u0435\u0442\u0430 \u043D\u0435 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F; \u0437\u0438\u043C\u043D\u0438\u0439 \u0444\u043E\u043D \u043C\u043E\u0436\u043D\u043E \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.</p></div></div><div class="activ-winter-controls"></div>';
      bindControls(card);
    }
    if (last) last.after(card); else grid.appendChild(card);
    renderMenu();
  }
  function closeMenu() { if (menu) { menu.hidden = true; menuButton && menuButton.setAttribute('aria-expanded', 'false'); } }
  function placeButton() {
    if (!menuButton) {
      menuButton = document.createElement('button'); menuButton.type = 'button'; menuButton.className = 'activ-winter-button';
      menuButton.title = '\u0417\u0438\u043C\u043D\u0435\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435'; menuButton.setAttribute('aria-label', '\u0417\u0438\u043C\u043D\u0435\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435'); menuButton.setAttribute('aria-haspopup', 'dialog'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.innerHTML = ICON;
      menu = document.createElement('div'); menu.className = 'activ-winter-menu'; menu.hidden = true; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-label', '\u0417\u0438\u043C\u043D\u0435\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435');
      function positionMenu() {
        if (menu.hidden) return;
        var r = menuButton.getBoundingClientRect(), w=menu.offsetWidth, h=menu.offsetHeight;
        var below = window.innerHeight - r.bottom;
        var top = below >= h+16 || below > r.top ? r.bottom+8 : r.top-8-h;
        menu.style.top = Math.max(8,Math.min(window.innerHeight-h-8,top))+'px';
        menu.style.left = Math.max(8,Math.min(window.innerWidth-w-8,r.right-w))+'px';
      }
      window.addEventListener('resize', positionMenu);
      if (window.ResizeObserver) new ResizeObserver(positionMenu).observe(menu);
      menuButton.addEventListener('click', function (e) { e.stopPropagation(); var open = menu.hidden; renderMenu(); menu.hidden = !open; menuButton.setAttribute('aria-expanded', String(open)); if (open) { positionMenu(); if (e.detail===0) menu.querySelector('input')?.focus(); } });
      bindControls(menu);
      document.addEventListener('click', closeMenu); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) {closeMenu();menuButton.focus();} });
      document.body.appendChild(menu);
    }
    var slot = document.querySelector('.app-header > .header-right');
    if (slot) { if (menuButton.parentElement !== slot) slot.insertBefore(menuButton, slot.firstChild); menuButton.classList.remove('floating'); menuButton.classList.add('icon-btn'); }
    else { if (menuButton.parentElement !== document.body) document.body.appendChild(menuButton); menuButton.classList.add('floating'); menuButton.classList.remove('icon-btn'); }
  }
  function apply() {
    root.classList.toggle('activ-winter', !!settings.enabled);
    root.classList.toggle('activ-winter-scene', !!(settings.enabled && settings.scene));
    if (settings.enabled && settings.scene) ensureCity();
    if (settings.enabled) { start(); kick(); } else stop(false);
  }
  function init() {
    placeButton(); placeCard(); apply();
    new MutationObserver(function () { if (!menuButton.isConnected || (menuButton.classList.contains('floating') && document.querySelector('.app-header'))) placeButton(); }).observe(document.body, { childList: true, subtree: false });
    setInterval(function () { placeCard(); if (menuButton && (!menuButton.isConnected || (menuButton.classList.contains('floating') && document.querySelector('.app-header')) || (!menuButton.classList.contains('floating') && !document.querySelector('.app-header')))) placeButton(); }, 1500);
    document.addEventListener('visibilitychange', onVisibility);
    (reduced.addEventListener ? reduced.addEventListener.bind(reduced, 'change') : reduced.addListener.bind(reduced))(function () { stop(true); if (settings.enabled) start(); });
  }
  window.__activWinter = {
    subscribe: function (listener) {
      if (menu) menu.replaceChildren();
      if (card) card.querySelector('.activ-winter-controls').replaceChildren();
      subscriber = listener;
      renderMenu();
      return function () { subscriber = null; };
    },
    get settings() { return Object.assign({}, settings); }, set: save, scan: function () { dirtyScan = true; kick(); } };
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
