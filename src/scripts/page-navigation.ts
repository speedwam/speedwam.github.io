const navigation = document.querySelector<HTMLElement>('[data-page-navigation]');
if (navigation) {
  const items = Array.from(navigation.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    .map(link => ({ link, target: document.getElementById(link.hash.slice(1)) }));
  let scheduled = false;
  const update = () => {
    scheduled = false;
    const threshold = navigation.getBoundingClientRect().height + 72;
    let current: (typeof items)[number] | undefined;
    for (const item of items) {
      if (item.target && item.target.getBoundingClientRect().top <= threshold) current = item;
    }
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = items[items.length - 1];
    }
    for (const item of items) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  };
  const scheduleUpdate = () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('load', scheduleUpdate, { once: true });
  update();
}
