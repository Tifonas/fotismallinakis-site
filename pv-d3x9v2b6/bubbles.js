(function () {
  // Bubble grid from Draft 2 (no typography): hover a bubble -> small <-> big, the rest of its row travels with it; grows to the right, flips left at the edge.
  var SMALL = 108.6, BIG = 258.5, svg = document.getElementById('bsv'), host = document.getElementById('cs'), BB = [], act = null, mx = -1, my = -1, hovering = false;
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
    b.x = b.x0; b.w = b.w0; b.tx = b.x0; b.tw = b.w0; BB.push(b);
  });
  function setActive(b) {
    BB.forEach(function (o) { o.tx = o.x0; o.tw = o.w0; });
    if (!b) return;
    var W = b.w0 < 150 ? BIG : SMALL, dl = W - b.w0, dir = 1, xr = b.x0 + b.w0;
    if (b.x0 + W > 1664) dir = -1;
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
    if (act && px >= act.x && px <= act.x + act.w && py >= act.y && py <= act.y + act.h) return act;
    for (var i = BB.length - 1; i >= 0; i--) { var b = BB[i]; if (b !== act && px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b; }
    return null;
  }
  host.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    hovering = true; mx = e.clientX; my = e.clientY;
    var n = pick();
    if (n !== act) { act = n; setActive(act); if (act) svg.appendChild(act.g); }
  });
  host.addEventListener('pointerleave', function () { hovering = false; act = null; setActive(null); });
  var last = performance.now();
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var k = 1 - Math.exp(-14 * dt);
    for (var i = 0; i < BB.length; i++) {
      var b = BB[i];
      if (b.x === b.tx && b.w === b.tw) continue;
      b.x += (b.tx - b.x) * k; b.w += (b.tw - b.w) * k;
      if (Math.abs(b.tx - b.x) < 0.05 && Math.abs(b.tw - b.w) < 0.05) { b.x = b.tx; b.w = b.tw; }
      var d = bd(b.x, b.y, b.w, b.h);
      b.bg.setAttribute('d', d); b.rg.setAttribute('d', d + ring(b.x, b.y, b.w, b.h));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
