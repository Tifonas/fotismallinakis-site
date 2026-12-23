(function () {
  var N = 5, PER = 0.65, HOLD = 0.4;                       // same rhythm as the reference: 65vh of scroll per card
  var TILT = [-1.5, 1, -0.8, 1.8, -1.2];                    // tilt while rising, straight when landed (as in Figma); all 0 = no tilt
  var hero = document.getElementById('hero'), stack = document.getElementById('stack'), stage = document.getElementById('stage');
  var bub = document.getElementById('bub'), tt = document.getElementById('tt');
  var cards = [].slice.call(stage.querySelectorAll('.card'));
  var vw, vh, tops = [], stackTop = 0, stackH = 0;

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
    var r = stack.getBoundingClientRect();
    stackTop = r.top + window.scrollY; stackH = stack.offsetHeight;
    update();
  }

  function update() {
    var y = window.scrollY;
    if (y < hero.offsetHeight + 50) {                       // gentle parallax on the top section
      bub.style.transform = 'translate3d(0,' + (y * 0.22).toFixed(1) + 'px,0)';
      tt.style.transform = 'translate3d(0,' + (y * 0.1).toFixed(1) + 'px,0)';
    }
    var prog = Math.min(1, Math.max(0, (y - stackTop) / (stackH - vh)));
    var T = prog * (N + HOLD);
    for (var i = 0; i < N; i++) {
      var p = Math.min(1, Math.max(0, T - i));              // card i rises while the timeline is between i and i+1
      var e = 1 - (1 - p) * (1 - p);                        // power2.out
      var dy = (1 - e) * (1.1 * vh - tops[i]);
      cards[i].style.transform = 'translate3d(0,' + dy.toFixed(2) + 'px,0) rotate(' + (TILT[i] * (1 - e)).toFixed(3) + 'deg)';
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
      if (Math.abs(target - cur) < 0.1) cur = target;
      own = true; window.scrollTo(0, cur);
    }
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
  window.addEventListener('resize', function () { layout(); cur = target = window.scrollY; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
  requestAnimationFrame(tick);
})();
