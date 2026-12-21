/* Client stories slider (.client-slider): endless loop.
   The mask is one card wide and shows the next cards through overflow, so the native Webflow slider ran out of cards at the end
   of the row (3, 2, then 1 card and blank space) before it jumped back. Webflow still runs the slider (autoplay, swipe, arrows,
   dots) and still writes its transform on each slide. The style rule added here switches that transform off, and the script
   moves the cards with the separate translate property instead, on a ring: a card that leaves on one side joins the other end. */
(function () {
  function setup(slider) {
    var mask = slider.querySelector('.w-slider-mask');
    var slides = [].slice.call(slider.querySelectorAll('.w-slide'));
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
  window.Webflow = window.Webflow || [];
  window.Webflow.push(function () {
    var st = document.createElement('style');
    st.textContent = '.client-slider[data-ring="on"] .w-slide{transform:none!important;transition:var(--ring-t,translate .5s ease)!important}';
    document.head.appendChild(st);
    [].forEach.call(document.querySelectorAll('.client-slider'), setup);
  });
})();
