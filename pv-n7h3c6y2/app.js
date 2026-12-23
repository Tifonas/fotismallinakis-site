(function () {
  var N = 5, PER = 0.65, HOLD = 0.4, OUT = 2.4, S3 = 3.4, TL = N + HOLD + OUT + S3 + 1.6;   // + the last 100vh while section 4 slides up over the pinned stage                       // same rhythm as the reference: 65vh of scroll per card
  var TILT = [-1.5, 1, -0.8, 1.8, -1.2];                    // tilt while rising, straight when landed (as in Figma); all 0 = no tilt
  var hero = document.getElementById('hero'), stack = document.getElementById('stack'), stage = document.getElementById('stage');
  var bub = document.getElementById('bub');
  var s3 = document.getElementById('s3'), s3bg = document.getElementById('s3bg'), s3in = document.getElementById('s3in'), s3fill = document.getElementById('s3fill');
  var pcs = [].slice.call(document.querySelectorAll('.pc')), PC = pcs.length;
  var lK, zk = document.getElementById('zk');
  var lastCard, lastR, ink = 0.5;
  var cards = [].slice.call(stage.querySelectorAll('.card'));
  var vw, vh, tops = [], stackTop = 0, stackH = 0, cw = 504, step = 80, pad = 24, lscale = 40;
  lastCard = cards[N - 1]; lastR = lastCard.querySelector('.r'); lK = lastCard.querySelector('.l:not(.lt)');

  function layout() {
    vw = document.documentElement.clientWidth; vh = window.innerHeight;
    var s, left, bottom;
    if (vw < 900) { s = (vw - 32) / 1065; left = 16; bottom = vh / 2 + 944 * s / 2 + 24; }
    else { s = Math.min(vw / 1440, vh / 1080); left = (vw - 1065 * s) / 2; bottom = vh / 2 + 492 * s; }
    stage.style.setProperty('--cs', s);
    cards.forEach(function (c, i) {
      var h = (944 - 182 * i) * s;
      tops[i] = bottom - h;
      c.style.left = left + 'px'; c.style.width = 1065 * s + 'px'; c.style.height = h + 'px'; c.style.top = tops[i] + 'px';
    });
    stack.style.height = vh * (1 + PER * TL) + 'px';
    step = vw < 900 ? 28 : 80; pad = vw < 900 ? 16 : Math.min(48, Math.max(16, vw * 0.03)); cw = vw < 900 ? vw - 2 * pad - (PC - 1) * step : Math.min(640, Math.max(256, vw * 0.35));
    pcs.forEach(function (p, i) { p.style.setProperty('--cw', cw + 'px'); p.style.left = (pad + i * step) + 'px'; });
    zk.style.left = (left + 1.5 * s + 84.24 * s) + 'px'; zk.style.top = (tops[N - 1] + 1.5 * s - 78.48 * s) + 'px';
    zk.style.fontSize = 222.48 * s + 'px'; zk.style.height = 202.32 * s + 'px';
    lscale = Math.hypot(vw, vh) / (202.32 * s * 0.35) * 1.3;
    var r = stack.getBoundingClientRect();
    stackTop = r.top + window.scrollY; stackH = stack.offsetHeight;
    update();
  }

  var s4 = document.getElementById('s4');
  document.getElementById('btt').addEventListener('click', function () { window.scrollTo(0, 0); });
  function cl(v) { return Math.min(1, Math.max(0, v)); }
  function update() {
    var y = smooth ? cur : window.scrollY;                  // float position: no 1px stepping at the end of a glide
    if (y < hero.offsetHeight + 50) bub.style.transform = 'translate3d(0,' + (y * 0.22).toFixed(1) + 'px,0)';   // bubbles only: the typography stays still
    var s4t = s4.getBoundingClientRect().top;                // section 4 tilts in as it arrives (rotationX -10 -> 0)
    s4.style.transform = 'rotateX(' + (-10 * (1 - cl((vh - s4t) / vh))).toFixed(2) + 'deg)';
    var T = cl((y - stackTop) / (stackH - vh)) * TL;
    var t = T - (N + HOLD);                                  // out phase clock
    for (var i = 0; i < N; i++) {
      var p = cl(T - i);                                     // card i rises while the timeline is between i and i+1
      var e = 1 - (1 - p) * (1 - p);                         // power2.out
      var dy = (1 - e) * (1.1 * vh - tops[i]);
      if (i < N - 1 && t > 0) {                              // out phase: cards fly down, last one first
        var q = cl((t - 0.1 * (N - 2 - i)) / 1.2);
        dy += q * q * (1.1 * vh - tops[i]);                  // power2.in
      }
      cards[i].style.transform = 'translate3d(0,' + dy.toFixed(2) + 'px,0) rotate(' + (TILT[i] * (1 - e)).toFixed(3) + 'deg)';
    }
    // last card: frame and text fade, its letter grows (K turns into T) and floods the screen purple
    var f = cl(t / 0.6), g = cl((t - 0.6) / 1.5), k = 1 + (lscale - 1) * g * g;
    lastCard.style.backgroundColor = 'rgba(255,255,255,' + (1 - f).toFixed(3) + ')';
    lastCard.style.borderColor = 'rgba(90,35,117,' + (0.17 * (1 - f)).toFixed(3) + ')';
    lastR.style.opacity = 1 - f;
    var zoom = t > 0.6;                                      // from here the K is the free-standing one, so it zooms without dragging the card layer
    lK.style.opacity = zoom ? 0 : 1; zk.style.opacity = zoom ? 1 : 0;
    zk.style.transform = 'translateX(-50%) scale(' + k.toFixed(3) + ')';
    var on = t > 0.55;
    s3.style.visibility = on ? 'visible' : 'hidden';
    if (on) {
      s3bg.style.opacity = cl((g - 0.55) / 0.4);
      var sIn = cl((t - 1.9) / 1.3), eo = 1 - (1 - sIn) * (1 - sIn);
      s3in.style.opacity = cl(sIn * 3);
      s3in.style.transform = 'rotateX(' + (-50 * (1 - eo)).toFixed(2) + 'deg)';
      var pr = cl((T - (N + HOLD + OUT)) / (S3 - 0.5)), d = cw + 24, total = vw + (PC - 1) * d;
      s3fill.style.transform = 'scaleX(' + pr.toFixed(4) + ')';
      for (var j = 0; j < PC; j++) pcs[j].style.transform = 'translate3d(' + Math.max(0, vw + j * d - total * pr).toFixed(1) + 'px,0,0)';
    }
  }


  // Hover bubbles: small <-> big. On a row with black typography the bubble grows to the left, on any other row to the right.
  var SMALL = 108.6, BIG = 258.5, svg = document.getElementById('bsv'), BB = [], act = null, mx = -1, my = -1, hovering = false;
  function bd(x, y, w, h) {
    var bb = h - 26.83, r = function (v) { return v.toFixed(2); };
    return 'M' + r(x + w) + ' ' + r(y) + 'H' + r(x) + 'V' + r(y + h) + 'L' + r(x + 19.76) + ' ' + r(y + bb) + 'H' + r(x + w) + 'V' + r(y) + 'Z';
  }
  function ring(x, y, w, h) {
    var bb = h - 26.83, r = function (v) { return v.toFixed(2); };
    return 'M' + r(x + w - 11.76) + ' ' + r(y + bb - 12.43) + 'H' + r(x + 11.76) + 'V' + r(y + 12.43) + 'H' + r(x + w - 11.76) + 'V' + r(y + bb - 12.43) + 'Z';
  }
  [].slice.call(svg.querySelectorAll('.b')).forEach(function (g) {
    var b = { g: g, bg: g.firstChild, rg: g.lastChild, x0: +g.dataset.x, y: +g.dataset.y, w0: +g.dataset.w, h: +g.dataset.h };
    b.x = b.x0; b.w = b.w0; b.tx = b.x0; b.tw = b.w0; b.typo = false; BB.push(b);
  });
  function typoRows() {                                       // does this bubble row sit on a line of the black typography?
    var u = svg.getBoundingClientRect().width / 1664 || 1, ts = [].slice.call(document.querySelectorAll('.t'));
    BB.forEach(function (b) {
      var top = b.y + 48, bot = top + b.h - 26.83, hit = false;
      ts.forEach(function (t) { var a = t.offsetTop / u, z = (t.offsetTop + t.offsetHeight) / u; if (Math.min(bot, z) - Math.max(top, a) > 0.4 * (bot - top)) hit = true; });
      b.typo = hit;
    });
  }
  function setActive(b) {                                   // targets for the whole row: the hovered bubble changes size, the rest of the row travels with it
    BB.forEach(function (o) { o.tx = o.x0; o.tw = o.w0; });
    if (!b) return;
    var W = b.w0 < 150 ? BIG : SMALL, dl = W - b.w0, dir = b.typo ? -1 : 1, xr = b.x0 + b.w0;
    if (dir === 1 && b.x0 + W > 1664) dir = -1; else if (dir === -1 && xr - W < 0) dir = 1;   // no room on that side: use the other
    b.tw = W; b.tx = dir === -1 ? xr - W : b.x0;
    BB.forEach(function (o) {
      if (o === b || Math.abs(o.y - b.y) > 3) return;
      if (dir === 1 && o.x0 > b.x0) o.tx = o.x0 + dl;
      if (dir === -1 && o.x0 < b.x0) o.tx = o.x0 - dl;
    });
  }
  function pick() {
    if (!hovering) return null;
    var r = svg.getBoundingClientRect(), s = r.width / 1664, px = (mx - r.left) / s, py = (my - r.top) / s;
    if (act && px >= act.x && px <= act.x + act.w && py >= act.y && py <= act.y + act.h) return act;     // stay on the one we are on
    for (var i = BB.length - 1; i >= 0; i--) { var b = BB[i]; if (b !== act && px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b; }
    return null;
  }
  function onMove(e) {
    if (e.pointerType === 'touch') return;
    hovering = true; mx = e.clientX; my = e.clientY;
    var n = pick();
    if (n !== act) {
      act = n;
      if (act) typoRows();
      setActive(act);
      if (act) svg.appendChild(act.g);
    }
  }
  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', function () { hovering = false; act = null; setActive(null); });
  function stepBubbles(dt) {
    var k = 1 - Math.exp(-14 * dt);
    for (var i = 0; i < BB.length; i++) {
      var b = BB[i];
      if (b.x === b.tx && b.w === b.tw) continue;
      b.x += (b.tx - b.x) * k; b.w += (b.tw - b.w) * k;
      if (Math.abs(b.tx - b.x) < 0.05 && Math.abs(b.tw - b.w) < 0.05) { b.x = b.tx; b.w = b.tw; }
      var d = bd(b.x, b.y, b.w, b.h);
      b.bg.setAttribute('d', d); b.rg.setAttribute('d', d + ring(b.x, b.y, b.w, b.h));
    }
  }

  // Smooth scroll: same feel as Lenis lerp .06 / wheelMultiplier .7
  var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cur = window.scrollY, target = cur, last = performance.now(), own = false;
  function max() { return document.documentElement.scrollHeight - vh; }
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (smooth && Math.abs(target - cur) > 0.05) {
      cur += (target - cur) * (1 - Math.exp(-0.06 * 60 * dt));
      if (Math.abs(target - cur) < 0.4) cur = target;
      own = true; window.scrollTo(0, cur);
    }
    stepBubbles(dt);
    update();
    requestAnimationFrame(tick);
  }
  if (smooth) {
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      e.preventDefault();
      var d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * vh : e.deltaY;
      target = Math.min(max(), Math.max(0, target + d * 0.7));
    }, { passive: false });
    window.addEventListener('scroll', function () {       // keyboard, scrollbar drag, anchors
      if (own) { own = false; return; }
      cur = target = window.scrollY;
    }, { passive: true });
  }
  function measureInk() {                                   // scale about the ink centre of the glyph, not the line box
    try {
      var c = document.createElement('canvas').getContext('2d'); c.font = '100px "Gentium Plus"';
      var m = c.measureText('Κ'), fa = m.fontBoundingBoxAscent / 100, fd = m.fontBoundingBoxDescent / 100;
      var base = (1.4677 - (fa + fd)) / 2 + fa, mid = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 200;
      ink = base - mid;                                      // em from the top of the line box
    } catch (e) { ink = 0.75; }
    [zk].forEach(function (l) { l.style.setProperty('--oy', (ink * 222.48 * (parseFloat(stage.style.getPropertyValue('--cs')) || 1)).toFixed(1) + 'px'); });
  }
  window.addEventListener('resize', function () { layout(); measureInk(); cur = target = window.scrollY; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); measureInk(); });
  layout(); measureInk();
  requestAnimationFrame(tick);
})();
