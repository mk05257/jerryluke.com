(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const steps = Array.from(document.querySelectorAll('.scene-step'));
  if (!steps.length) return;

  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-range: 0% 100%');

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Native CSS Scroll-Driven Animations handle the pinned chapter when supported.
  // Reduced-motion users always see the complete static stacked scene.
  if (supportsScrollTimeline || prefersReducedMotion) {
    return;
  }

  // Fallback when JS runs on browsers without full animation-timeline support:
  // reveal-once IntersectionObserver that marks each step seen permanently.
  if (!('IntersectionObserver' in window)) {
    steps.forEach((step) => step.classList.add('is-seen'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-seen');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  steps.forEach((step) => observer.observe(step));
})();
