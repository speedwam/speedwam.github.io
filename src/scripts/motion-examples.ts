const motionRows = Array.from(document.querySelectorAll<HTMLElement>('[data-motion-example]'));
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const visibleMotionRows = new Set<HTMLElement>();
let motionPageHidden = false;

function updateMotionAnimations() {
  const reduced = motionPreference.matches;
  const pageInactive = motionPageHidden || document.hidden;

  motionRows.forEach(row => {
    if (reduced) {
      // Removing the animation class exposes the complete, static paths.
      row.classList.remove('is-animated', 'is-paused');
      return;
    }

    const visible = visibleMotionRows.has(row);
    if (visible && !pageInactive) row.classList.add('is-animated');
    row.classList.toggle('is-paused', !visible || pageInactive);
  });

}

motionPreference.addEventListener('change', updateMotionAnimations);
document.addEventListener('visibilitychange', updateMotionAnimations);
window.addEventListener('pagehide', () => {
  motionPageHidden = true;
  updateMotionAnimations();
});
window.addEventListener('pageshow', () => {
  motionPageHidden = false;
  updateMotionAnimations();
});

if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const row = entry.target as HTMLElement;
      if (entry.isIntersecting && entry.intersectionRatio >= .15) {
        visibleMotionRows.add(row);
      } else {
        visibleMotionRows.delete(row);
      }
    });
    updateMotionAnimations();
  }, { threshold: .15 });
  motionRows.forEach(row => motionObserver.observe(row));
} else {
  motionRows.forEach(row => visibleMotionRows.add(row));
}

updateMotionAnimations();
