// Embedded viewers can open mid-page, so always start at the top.
if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
window.scrollTo(0, 0);

(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('header.top');
  var bar = document.querySelector('.progress');

  function onScroll() {
    var y = window.scrollY || 0;
    var h = root.scrollHeight - window.innerHeight;
    if (header) { header.classList.toggle('solid', y > 24); }
    if (bar) { bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')'; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (reduce || !('IntersectionObserver' in window)) { return; }
  root.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      e.target.classList.add('in');
      io.unobserve(e.target);
      var counters = e.target.querySelectorAll('[data-count]');
      counters.forEach(countUp);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var start = null;
    function tick(t) {
      if (start === null) { start = t; }
      var p = Math.min((t - start) / 1400, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) { requestAnimationFrame(tick); }
    }
    el.textContent = '0';
    requestAnimationFrame(tick);
  }
})();
