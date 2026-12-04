/* MUAZ TECH: shared motion for standalone pages (see motion.css) */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement; root.classList.add('mt-js');
  var SEL = '.card,.gf,.foot,section.card,.kpi > div,.weeks > div';
  var FIRST = 'h1,.lead,.top';
  var ready = function () {
    var n = 0;
    document.querySelectorAll(FIRST).forEach(function (el) { el.classList.add('mt-first'); el.style.setProperty('--rvi', n++); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.closest('[data-rv]') || el.closest('.sheet,.out,[aria-live]')) return;
      var sib = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.matches(SEL); }) : [];
      el.setAttribute('data-rv', '1'); el.style.setProperty('--rvi', Math.min(Math.max(sib.indexOf(el), 0), 6));
      io.observe(el);
    });
    document.querySelectorAll('.btn.gold,.btn.pri,.big').forEach(function (b) { b.classList.add('mt-sweep'); });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
