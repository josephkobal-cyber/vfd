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
  // Up / down buttons = the native arrows. Clicks are caught on the way down so Webflow's own handler (which loops) never runs; the buttons stop at the first and last step, as in Figma.
  var up = root.querySelector('.w-slider-arrow-left'), down = root.querySelector('.w-slider-arrow-right');
  if (up) up.setAttribute('aria-label', 'Previous step');
  if (down) down.setAttribute('aria-label', 'Next step');
  function arrow(e) {
    var t = e.target.closest && e.target.closest('.w-slider-arrow-left, .w-slider-arrow-right');
    if (!t || !root.contains(t)) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); e.stopPropagation();
    var step = t === up ? -1 : 1, next = cur + step;
    if (next < 0 || next > n - 1) return;
    go(next, true);
  }
  root.addEventListener('click', arrow, true);
  root.addEventListener('keydown', arrow, true);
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
    root.setAttribute('data-at', cur === 0 ? 'first' : cur === n - 1 ? 'last' : 'mid');
    if (up) up.setAttribute('aria-disabled', cur === 0 ? 'true' : 'false');
    if (down) down.setAttribute('aria-disabled', cur === n - 1 ? 'true' : 'false');
  }
  // The script owns the current step. Webflow's own dots are not used: with the slides stacked at the same x, Webflow builds 3 or 5 dots depending on the width.
  function go(i, fromUser) {
    cur = (i + n) % n;
    if (fromUser) stopped = true;
    layout();
  }
  slides.forEach(function (s, i) {
    s.addEventListener('click', function () { if (i !== cur) go(i, true); });
  });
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
