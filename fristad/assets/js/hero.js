/* Fristad hero: "tide lines".
   Taken from the Fristad logo (a sun over water drawn in horizontal bars):
   - the wordmark uses a squared 5x7 face, drawn as one horizontal bar per
     pixel row with a gap between rows, and sheared forward into an italic;
   - the field around it is thin horizontal streaks that drift sideways at
     different speeds per row, like light on water, and brighten near the
     pointer and a slow wandering glow.
   Works without JS (the text wordmark stays) and draws one still frame for
   reduced motion. */
(function () {
  var hero = document.querySelector('.hero');
  var slot = document.querySelector('[data-wordmark]');
  if (!hero || !slot) return;

  /* Squared 5x7 face: hard corners, open counters */
  var GLYPH = {
    A:['11111','10001','10001','11111','10001','10001','10001'], B:['11110','10010','10010','11111','10001','10001','11111'],
    C:['11111','10000','10000','10000','10000','10000','11111'], D:['11110','10001','10001','10001','10001','10001','11110'],
    E:['11111','10000','10000','11110','10000','10000','11111'], F:['11111','10000','10000','11110','10000','10000','10000'],
    G:['11111','10000','10000','10111','10001','10001','11111'], H:['10001','10001','10001','11111','10001','10001','10001'],
    I:['11111','00100','00100','00100','00100','00100','11111'], J:['00001','00001','00001','00001','00001','10001','11111'],
    K:['10001','10010','10100','11111','10001','10001','10001'], L:['10000','10000','10000','10000','10000','10000','11111'],
    M:['11111','10101','10101','10101','10001','10001','10001'], N:['11110','10001','10001','10001','10001','10001','10001'],
    O:['11111','10001','10001','10001','10001','10001','11111'], P:['11111','10001','10001','11111','10000','10000','10000'],
    Q:['11111','10001','10001','10001','10101','10011','11111'], R:['11111','10001','10001','11111','10010','10001','10001'],
    S:['11111','10000','10000','11111','00001','00001','11111'], T:['11111','00100','00100','00100','00100','00100','00100'],
    U:['10001','10001','10001','10001','10001','10001','11111'], V:['10001','10001','10001','10001','10001','01010','00100'],
    W:['10001','10001','10001','10101','10101','10101','11111'], X:['10001','10001','01010','00100','01010','10001','10001'],
    Y:['10001','10001','10001','11111','00100','00100','00100'], Z:['11111','00001','00010','00100','01000','10000','11111'],
    ' ':['00000','00000','00000','00000','00000','00000','00000'], '-':['00000','00000','00000','11111','00000','00000','00000']
  };
  var TEXT = (slot.getAttribute('data-wordmark') || 'FRISTAD').toUpperCase().replace(/[^A-Z \-]/g, '');
  var GW = TEXT.length * 6 - 1, H = 7, SHEAR = .35;      // shear: cells of slant per row
  var SPAN = GW + SHEAR * (H - 1);                         // full width incl. slant
  var word = [];
  for (var r = 0; r < H; r++) {
    var row = '';
    for (var i = 0; i < TEXT.length; i++) row += GLYPH[TEXT[i]][r] + (i < TEXT.length - 1 ? '0' : '');
    word.push(row);
  }
  // pre-split each wordmark row into solid runs [start, length]
  var runs = word.map(function (row) {
    var out = [], s = -1;
    for (var x = 0; x <= row.length; x++) {
      if (row[x] === '1') { if (s < 0) s = x; }
      else if (s >= 0) { out.push([s, x - s]); s = -1; }
    }
    return out;
  });
  slot.style.aspectRatio = SPAN + ' / ' + H;
  var ROWCOL = ['crest', 'hover', 'hover', 'lit', 'lit', 'mid', 'mid'];  // sunset fade, top to bottom

  function hash(x, y) { var h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    var u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return (hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u) * (1 - v) + (hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u) * v;
  }
  function col(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
  var C;
  function palette() {
    C = { bg: col('--field-bg', '#0c1120'), dim: col('--field-dim', '#2b3a22'), mid: col('--field-mid', '#5c7d3c'),
          lit: col('--field-lit', '#9ece6a'), hover: col('--field-hover', '#bfe09a'), crest: col('--field-crest', '#e8f5d8') };
  }
  palette();
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'hero__canvas';
  hero.insertBefore(canvas, hero.firstChild);
  hero.classList.add('has-field');
  var ctx = canvas.getContext('2d', { alpha: false });
  var dpr = 1, cw = 0, ch = 0, L = 10, ox = 0, oy = 0, quiet = [], field = null, cols = 0, rows = 0, c0 = 0, r0 = 0;
  var ptr = { x: -1e4, y: -1e4, s: 0, on: false }, auto = { x: 0, y: 0 };
  var raf = 0, running = false;

  function layout() {
    var hb = hero.getBoundingClientRect(), sb = slot.getBoundingClientRect();
    if (hb.width < 1) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.round(hb.width * dpr); ch = Math.round(hb.height * dpr);
    canvas.width = cw; canvas.height = ch;
    canvas.style.width = hb.width + 'px'; canvas.style.height = hb.height + 'px';
    L = sb.width * dpr / SPAN;
    ox = (sb.left - hb.left) * dpr; oy = (sb.top - hb.top) * dpr;
    c0 = -Math.ceil(ox / L) - 1; r0 = -Math.ceil(oy / L) - 1;
    cols = Math.ceil((cw - ox) / L) - c0 + 1; rows = Math.ceil((ch - oy) / L) - r0 + 1;
    quiet = [].slice.call(hero.querySelectorAll('[data-quiet], [data-wordmark]')).map(function (e) {
      var b = e.getBoundingClientRect();
      return { l: (b.left - hb.left) * dpr, t: (b.top - hb.top) * dpr, r: (b.right - hb.left) * dpr, b: (b.bottom - hb.top) * dpr };
    });
    field = new Float32Array(cols * rows);
    var reach = 110 * dpr;
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var x = ox + (c0 + i + .5) * L, y = oy + (r0 + j + .5) * L;
      var nx = x / cw * 2 - 1, ny = (y / ch * 2 - 1) * .9;
      var c = Math.min(1, Math.max(0, (Math.sqrt(nx * nx + ny * ny) - .3) / .8));
      var q = 1;
      for (var k = 0; k < quiet.length; k++) {
        var b = quiet[k], dx = Math.max(b.l - x, 0, x - b.r), dy = Math.max(b.t - y, 0, y - b.b), d = Math.sqrt(dx * dx + dy * dy);
        if (d < reach) q = Math.min(q, Math.pow(d / reach, 2));
      }
      field[j * cols + i] = c * q;
    }
  }

  function frame(t) {
    var T = reduced ? 0 : t / 1000;
    auto.x = cw * (.5 + .42 * Math.sin(T * .31)); auto.y = ch * (.5 + .36 * Math.sin(T * .23 + 1.7));
    ptr.s += ((ptr.on ? 1 : 0) - ptr.s) * .15;
    var glows = [{ x: auto.x, y: auto.y, s: reduced ? 0 : .55, r: 12 * L }];
    if (ptr.s > .01) glows.push({ x: ptr.x, y: ptr.y, s: ptr.s, r: 10 * L });
    function glow(x, y) {
      var m = 0;
      for (var g = 0; g < glows.length; g++) {
        var dx = (x - glows[g].x) * .6, dy = y - glows[g].y, d = Math.sqrt(dx * dx + dy * dy);  // wider than tall
        if (d < glows[g].r) { var f = 1 - d / glows[g].r; m = Math.max(m, f * f * glows[g].s); }
      }
      return m;
    }
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, cw, ch);

    // field: thin horizontal streaks, each row drifting at its own speed
    var bh = Math.max(1, Math.round(L * .3));
    for (var j = 0; j < rows; j++) {
      var cy = r0 + j, yc = oy + (cy + .5) * L, y0 = Math.round(yc - bh / 2);
      var speed = (hash(cy, 91) - .5) * 2.4, drift = T * speed;
      var runStart = -1, runCol = null;
      for (var i = 0; i <= cols; i++) {
        var on = false, fill = null;
        if (i < cols) {
          var cx = c0 + i, f = field[j * cols + i];
          if (f > .01) {
            var x0 = ox + (cx + .5) * L, g = glow(x0, yc);
            var n = vnoise(cx / 7 + drift, cy * 1.7) * .75 + vnoise(cx / 2.5 - drift * .5, cy * 3.1 + 5) * .25;
            var v = f * (n * n * 1.15 + .08 * Math.sin(T * .9 + cy)) + g * .5;
            on = v > .42;
            if (on) fill = g > .3 ? C.lit : (g > .08 || v > .62) ? C.mid : C.dim;
          }
        }
        if (on && runStart >= 0 && fill === runCol) continue;
        if (runStart >= 0) {
          var a = Math.round(ox + (c0 + runStart) * L), e = Math.round(ox + (c0 + i) * L - L * .15);
          ctx.fillStyle = runCol; ctx.fillRect(a, y0, Math.max(1, e - a), bh);
          runStart = -1;
        }
        if (on) { runStart = i; runCol = fill; }
      }
    }

    // wordmark: one bar per pixel row, rows separated by a gap, sheared into an italic
    var wh = Math.max(1, Math.round(L * .72));
    for (var wy = 0; wy < H; wy++) {
      var shift = SHEAR * (H - 1 - wy), yy = Math.round(oy + (wy + .5) * L - wh / 2);
      for (var k = 0; k < runs[wy].length; k++) {
        var s = runs[wy][k][0], len = runs[wy][k][1];
        var px = ox + (s + shift) * L, pw = len * L;
        var g2 = glow(px + pw / 2, yy + wh / 2);
        ctx.fillStyle = g2 > .4 ? C.crest : g2 > .12 ? C.hover : C[ROWCOL[wy]];
        var xr = Math.round(px); ctx.fillRect(xr, yy, Math.round(px + pw) - xr, wh);
      }
    }
  }

  function loop(t) { frame(t); raf = requestAnimationFrame(loop); }
  function start() { if (reduced || running) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function relayout() { layout(); if (reduced || !running) frame(0); }

  window.addEventListener('fristad-theme', function () { palette(); if (reduced || !running) frame(0); });
  if (fine) {
    hero.addEventListener('pointermove', function (e) {
      var b = canvas.getBoundingClientRect(); ptr.x = (e.clientX - b.left) * dpr; ptr.y = (e.clientY - b.top) * dpr; ptr.on = true;
    });
    hero.addEventListener('pointerleave', function () { ptr.on = false; });
  }
  new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  new ResizeObserver(relayout).observe(hero);
  layout(); frame(0); start();
})();
