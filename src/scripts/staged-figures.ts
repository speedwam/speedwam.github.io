const figures = document.querySelectorAll<HTMLElement>('[data-staged-figure]');
const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

figures.forEach(figure => {
  const original = figure.querySelector<HTMLImageElement>('.staged-original');
  const reveal = figure.querySelector<SVGSVGElement>('.staged-reveal');
  if (!original || !reveal || !('IntersectionObserver' in window)) return;

  let loaded = false;
  let inView = false;
  let focused = figure.contains(document.activeElement);
  let pageInactive = false;

  const showComplete = () => {
    figure.classList.remove('is-running', 'is-paused');
    figure.classList.add('is-complete');
  };

  const update = () => {
    if (preference.matches || focused) {
      showComplete();
      return;
    }
    if (!loaded || !inView || figure.classList.contains('is-complete')) return;
    const inactive = pageInactive || document.hidden;
    figure.classList.toggle('is-paused', inactive);
    if (!inactive) figure.classList.add('is-running');
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        inView = false;
        // Re-arm only after the whole figure leaves the viewport.
        figure.classList.remove('is-running', 'is-complete', 'is-paused');
      } else if (entry.intersectionRatio >= .25) {
        inView = true;
      }
    }
    update();
  }, { threshold: [0, .25] });

  const ready = () => {
    if (!original.naturalWidth || loaded) return;
    loaded = true;
    figure.classList.add('is-ready');
    observer.observe(figure);
    update();
  };

  figure.addEventListener('animationend', event => {
    // Only the root SVG's sequence clock completes the whole figure.
    if (event.target === reveal && figure.classList.contains('is-running')) showComplete();
  });
  figure.addEventListener('focusin', () => { focused = true; showComplete(); });
  figure.addEventListener('focusout', event => {
    focused = event.relatedTarget instanceof Node && figure.contains(event.relatedTarget);
  });
  document.addEventListener('visibilitychange', update);
  preference.addEventListener('change', update);
  window.addEventListener('pagehide', () => {
    pageInactive = true;
    update();
  });
  window.addEventListener('pageshow', () => {
    pageInactive = false;
    update();
  });
  if (original.complete) ready();
  else original.addEventListener('load', ready, { once: true });
  update();
});
