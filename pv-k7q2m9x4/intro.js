(function () {
  var root = document.documentElement;
  if (!root.classList.contains('intro')) return;
  var ov = document.getElementById('intro'), box = document.getElementById('lt'), logo = document.querySelector('.logo.def');
  var GREY = [236, 235, 231], CREAM = [253, 240, 233], SITE = [255, 241, 234];
  var HOLD = 300, FADE = 400, END = 90, GLIDE = 1000, done = false;
  function rgb(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
  function cl(v) { return Math.min(1, Math.max(0, v)); }
  function finish() { if (done) return; done = true; root.classList.remove('intro', 'glide'); root.classList.add('rev'); if (ov.parentNode) ov.parentNode.removeChild(ov); logo.style.transform = ''; logo.style.transition = ''; }
  var guard = setTimeout(finish, 9000);                      // never leave the visitor on a black screen
  function glide() {
    var svg = box.querySelector('svg'), L = null;
    [].slice.call(svg.querySelectorAll('path')).forEach(function (p) {
      if (p.closest('mask,clipPath,defs')) return;
      var r = p.getBoundingClientRect(); if (!r.width || !r.height) return;
      L = L ? { l: Math.min(L.l, r.left), t: Math.min(L.t, r.top), r: Math.max(L.r, r.right), b: Math.max(L.b, r.bottom) } : { l: r.left, t: r.top, r: r.right, b: r.bottom };
    });
    var R = logo.getBoundingClientRect();
    if (!L || !R.width) return finish();
    var s = (L.r - L.l) / R.width;
    logo.style.transform = 'translate(' + (L.l - R.left) + 'px,' + (L.t - R.top) + 'px) scale(' + s + ')';
    root.classList.add('glide'); box.style.visibility = 'hidden';
    ov.style.transition = 'background-color ' + GLIDE + 'ms cubic-bezier(.16,1,.3,1)'; ov.style.background = rgb(SITE, SITE, 0);
    logo.getBoundingClientRect();
    logo.style.transition = 'transform ' + GLIDE + 'ms cubic-bezier(.16,1,.3,1)'; logo.style.transform = 'translate(0,0) scale(1)';
    setTimeout(function () { clearTimeout(guard); finish(); }, GLIDE + 60);   // then the rest fades in (0.2s)
  }
  fetch('intro.json').then(function (r) { return r.json(); }).then(function (data) {
    var an = lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid slice' } });
    an.addEventListener('enterFrame', function (e) { if (e.currentTime >= 59) { ov.style.transition = 'none'; ov.style.background = rgb(GREY, CREAM, cl((e.currentTime - 59) / 25)); } });
    an.addEventListener('complete', glide);
    setTimeout(function () {
      ov.style.transition = 'background-color ' + FADE + 'ms linear'; ov.style.background = rgb(GREY, GREY, 0);
      an.playSegments([0, END], true);
    }, HOLD);
  }).catch(finish);
})();
