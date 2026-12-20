<script>
/* Teams page walkthrough wizard (#overview). Next/Back switch the step screen and its tooltip; Done goes back to step 1.
   Sets data-wz="on" so the CSS hands visibility over from the no-script default (step 1). */
(function () {
  var root = document.querySelector('#overview [data-vr="wz"]');
  if (!root) return;
  var tips = root.querySelectorAll('[data-vr="wz-tip"]');
  var imgs = root.querySelectorAll('[data-vr="wz-img"]');
  var n = tips.length, cur = 0;
  if (!n) return;
  function go(i, focus) {
    cur = (i + n) % n;
    for (var k = 0; k < n; k++) {
      var on = k === cur;
      tips[k].classList.toggle('is-active', on);
      if (imgs[k]) imgs[k].classList.toggle('is-active', on);
    }
    if (focus) {
      var b = tips[cur].querySelector('[data-vr="wz-next"]');
      if (b) b.focus({ preventScroll: true });
    }
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vr="wz-next"], [data-vr="wz-back"]');
    if (!b || !root.contains(b)) return;
    e.preventDefault();
    go(cur + (b.getAttribute('data-vr') === 'wz-next' ? 1 : -1), true);
  });
  root.setAttribute('data-wz', 'on');
  go(0, false);
})();
</script>
