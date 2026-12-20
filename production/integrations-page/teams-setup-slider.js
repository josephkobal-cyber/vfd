<!-- Setup guide: turns the native Webflow slider in #teams-setup into a vertical card stack (Figma 4307:6860). Page footer code, /integrations/microsoft-teams. -->
<script>
(function () {
  var root = document.querySelector('#teams-setup [data-vr="setup-slider"]');
  if (!root) return;
  var slides = [].slice.call(root.querySelectorAll('.w-slide'));
  var n = slides.length, cur = 0, GAP = 24, timer = null, inView = false, hover = false, stopped = false;
  if (n < 2) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.setAttribute('data-stack', 'on');
  function dots() { return root.querySelectorAll('.w-slider-dot'); }
  function layout() {
    var h = slides.map(function (s) { return s.offsetHeight; });
    var stage = Math.max(584, Math.max.apply(null, h) + 2 * (GAP + 40));
    root.style.setProperty('--stage-h', stage + 'px');
    var y = {}; y[0] = (stage - h[cur]) / 2;
    var idx = function (d) { return (cur + d + n) % n; };
    y[1] = y[0] + h[cur] + GAP; y[2] = y[1] + h[idx(1)] + GAP;
    y[-1] = y[0] - GAP - h[idx(-1)]; y[-2] = y[-1] - GAP - h[idx(-2)];
    slides.forEach(function (s, i) {
      var d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
      if (d > 2) d = 2; if (d < -2) d = -2;
      s.style.setProperty('--y', y[d] + 'px');
      s.setAttribute('data-pos', d === 0 ? 'active' : d === -1 ? 'prev' : d === 1 ? 'next' : 'far');
      s.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
  }
  function go(i, fromUser) {
    cur = (i + n) % n;
    if (fromUser) stopped = true;
    var dl = dots(); if (dl[cur] && !dl[cur].classList.contains('w-active')) dl[cur].click();
    layout();
  }
  slides.forEach(function (s, i) {
    s.addEventListener('click', function () { if (i !== cur) go(i, true); });
  });
  var nav = root.querySelector('.w-slider-nav');
  if (nav && window.MutationObserver) new MutationObserver(function () {
    var dl = dots();
    for (var i = 0; i < dl.length; i++) if (dl[i].classList.contains('w-active') && i !== cur) { cur = i; layout(); }
  }).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  function tick() { if (inView && !hover && !stopped && !document.hidden) go(cur + 1); }
  if (!reduce) {
    root.addEventListener('mouseenter', function () { hover = true; });
    root.addEventListener('mouseleave', function () { hover = false; });
    root.addEventListener('focusin', function () { hover = true; });
    root.addEventListener('focusout', function () { hover = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) {
      inView = e[0].isIntersecting;
      if (inView && !timer) timer = setInterval(tick, 6000);
      if (!inView && timer) { clearInterval(timer); timer = null; }
    }, { threshold: 0.5 }).observe(root);
  }
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
})();
</script>
