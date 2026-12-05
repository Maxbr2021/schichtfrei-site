// Scroll motion for the start page.
// - .reveal elements get .in once they enter the viewport (fade/rise, staggered children, highlighter draw).
// - Scroll-linked values as CSS custom properties, read by style.css:
//   --sp on <html>: page scroll progress 0..1 (progress bar under the nav)
//   --hp on .hero: how far the hero has scrolled away 0..1 (parallax of phones, chips, copy)
//   --p on [data-par]: element's pass through the viewport, 0 = entering at the bottom, 1 = leaving at the top
// Nothing moves with prefers-reduced-motion; content is visible without JS.
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');

  // stagger index for list items inside revealed blocks
  document.querySelectorAll('.tags li, .feat-copy > *, .privacy-copy > *, .ticks li').forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--i', i);
  });

  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (e) { e.classList.add('in'); });
    root.classList.add('still');
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  reveals.forEach(function (e) { io.observe(e); });

  var nav = document.querySelector('.nav');
  var hero = document.querySelector('.hero');
  var pars = Array.prototype.slice.call(document.querySelectorAll('[data-par]'));
  var ticking = false;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    root.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    nav.classList.toggle('scrolled', y > 8);

    if (hero) {
      var h = hero.offsetHeight;
      if (y < h + vh) hero.style.setProperty('--hp', clamp(y / h).toFixed(4));
    }

    for (var i = 0; i < pars.length; i++) {
      var r = pars[i].getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      pars[i].style.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
