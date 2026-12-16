/* Reproduce las entradas originales al llegar al área visible. Sin dependencias. */
(() => {
  'use strict';
  const elements = [...document.querySelectorAll('[data-entrance], [data-entrance-mobile], [data-entrance-tablet]')];
  const mobile = matchMedia('(max-width: 767px)');
  const tablet = matchMedia('(max-width: 1024px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const allowed = new Set(['fadeIn', 'fadeInUp', 'slideInLeft', 'slideInUp']);
  const seen = new WeakSet();
  const pending = new Set();
  if (!('IntersectionObserver' in window)) return;
  const effect = el => {
    const d = el.dataset;
    return mobile.matches ? (d.entranceMobile ?? d.entranceTablet ?? d.entrance) : tablet.matches ? (d.entranceTablet ?? d.entrance) : d.entrance;
  };
  function reveal(el, animate = true) {
    observer.unobserve(el);
    pending.delete(el);
    el.classList.remove('entrada-pendiente');
    if (seen.has(el)) return;
    seen.add(el);
    const name = effect(el);
    if (!animate || reduced.matches || !allowed.has(name)) return;
    el.classList.add('entrada-activa', 'animated', name);
    el.addEventListener('animationend', event => {
      if (event.target !== el) return;
      el.classList.remove('entrada-activa', 'animated', name);
    });
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && pending.has(entry.target)) reveal(entry.target);
    }
  }, {rootMargin: '0px 0px -10% 0px', threshold: 0});
  function configure() {
    for (const el of elements) {
      if (seen.has(el)) continue;
      if (reduced.matches || !allowed.has(effect(el))) {
        observer.unobserve(el);
        pending.delete(el);
        el.classList.remove('entrada-pendiente');
      } else if (!pending.has(el)) {
        pending.add(el);
        el.classList.add('entrada-pendiente');
        observer.observe(el);
      }
    }
  }
  // Una navegación con teclado nunca debe dejar un control enfocado invisible.
  document.addEventListener('focusin', e => {
    for (const el of [...pending]) if (el.contains(e.target)) reveal(el, false);
  });
  for (const mq of [mobile, tablet, reduced]) {
    if (mq.addEventListener) mq.addEventListener('change', configure);
    else mq.addListener(configure);
  }
  configure();
})();
