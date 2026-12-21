/* Client stories slider (.client-slider): endless loop, windowed dots and a live story counter.
   1. Loop: the mask is one card wide and shows the next cards through overflow, so the native Webflow slider ran out of cards
      at the end of the row. Webflow still runs the slider (autoplay, swipe, arrows, dots) and still writes its transform on
      each slide; the style rule below switches that transform off, and the cards move with the separate translate property on a
      ring instead: a card that leaves on one side joins the other end.
   2. Dots: Webflow makes one dot per card. The dot strip (.slider-dots.cc_stories, 5 dots wide, overflow hidden) shows 5 dots
      at a time. The active dot moves right until it is one dot from the right edge, then the strip slides along with it; at
      the last card the active dot takes the right-most place. Going back works the same way to the left.
   3. Counter: the bold number in "16 stories to read" is set to the number of cards, so it follows when cards are added. */
(function () {
  var MAX_DOTS = 5;
  function ring(slider, slides) {
    var mask = slider.querySelector('.w-slider-mask');
    var n = slides.length;
    if (!mask || n < 2) return;
    slider.setAttribute('data-ring', 'on');
    function wf(s) { var m = /translateX\((-?[\d.]+)px\)/.exec(s.style.transform || ''); return m ? parseFloat(m[1]) : 0; }
    function put(s, d, animate) {
      if (!animate) s.style.setProperty('--ring-t', 'none');
      s.style.translate = (d - s.offsetLeft) + 'px 0';
      if (!animate) { void s.offsetWidth; s.style.removeProperty('--ring-t'); }
    }
    function place() {
      var w = slides[0].offsetWidth, L = n * w;
      if (!w) return;
      slides.forEach(function (s) {
        var x = s.offsetLeft + wf(s);
        /* ring position from -w to L-w; +1px so float rounding never sends the card at -w to the far end */
        var d = x - Math.floor((x + w + 1) / L) * L;
        var prev = s._ringD;
        if (prev !== undefined && Math.abs(d - prev) < 0.5) return;
        s._ringD = d;
        if (prev === undefined) { put(s, d, false); return; }
        if (Math.abs(d - prev) > 1.5 * w) {
          /* the card crosses the seam of the ring: start it beside its new place on the other end, then slide it in */
          var from = prev + Math.round((d - prev) / L) * L;
          if (Math.abs(d - from) > 1.5 * w) { put(s, d, false); return; }
          put(s, from, false);
        }
        put(s, d, true);
      });
    }
    new MutationObserver(place).observe(mask, { subtree: true, attributes: true, attributeFilter: ['style'] });
    window.addEventListener('resize', function () { slides.forEach(function (s) { s._ringD = undefined; }); place(); });
    place();
  }
  function dots(slider) {
    var nav = slider.querySelector('.w-slider-nav');
    if (!nav) return;
    var start = 0;
    function update() {
      var ds = [].slice.call(nav.querySelectorAll('.w-slider-dot'));
      var n = ds.length;
      if (!n) return;
      var a = 0;
      ds.forEach(function (d, i) { if (d.classList.contains('w-active')) a = i; });
      if (n <= MAX_DOTS) start = 0;
      else {
        /* keep one dot of room on each side of the active dot, except at the two ends */
        if (a < start + 1) start = a - 1;
        if (a > start + MAX_DOTS - 2) start = a - (MAX_DOTS - 2);
        start = Math.max(0, Math.min(start, n - MAX_DOTS));
      }
      var slot = n > 1 ? ds[1].offsetLeft - ds[0].offsetLeft : 0;
      if (Math.abs(nav.scrollLeft - start * slot) > 1) nav.scrollTo({ left: start * slot, behavior: 'smooth' });
    }
    new MutationObserver(update).observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    update();
  }
  function counter(slider, n) {
    var holder = slider.closest('.client-stories-holder') || slider.parentNode;
    var num = holder && holder.querySelector('.slider-counter strong');
    if (num) num.textContent = n + ' ';
  }
  window.Webflow = window.Webflow || [];
  window.Webflow.push(function () {
    var st = document.createElement('style');
    st.textContent = '.client-slider[data-ring="on"] .w-slide{transform:none!important;transition:var(--ring-t,translate .5s ease)!important}'
      + '.client-slider .w-slider-nav .w-slider-dot{flex:none}';
    document.head.appendChild(st);
    [].forEach.call(document.querySelectorAll('.client-slider'), function (slider) {
      var slides = [].slice.call(slider.querySelectorAll('.w-slide'));
      ring(slider, slides);
      dots(slider);
      counter(slider, slides.filter(function (s) { return !s.classList.contains('wf-seq-clone'); }).length);
    });
  });
})();
