const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.hidden = false;
navigation.dataset.enhanced = '';
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.dataset.open = 'false';
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.dataset.open = String(open);
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});

// Content is always readable. Prepare only elements below the initial viewport,
// then animate once without scroll listeners or permanent compositor layers.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const targets = [
    ...document.querySelectorAll(
      '.section-heading h2, .project-caption, .path h2, .path article, .skill-row, .case-prose h2, .tools span',
    ),
  ];
  const pending = targets.filter((element) => element.getBoundingClientRect().top >= window.innerHeight);
  const cleanup = (element) => element.classList.remove('motion-pending', 'motion-enter');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        entry.target.classList.replace('motion-pending', 'motion-enter');
        entry.target.addEventListener('animationend', () => cleanup(entry.target), { once: true });
        entry.target.addEventListener('animationcancel', () => cleanup(entry.target), { once: true });
      });
    },
    { threshold: 0, rootMargin: '0px 0px -32px 0px' },
  );
  pending.forEach((element) => {
    element.classList.add('motion-pending');
    observer.observe(element);
  });
  reducedMotion.addEventListener('change', (event) => {
    if (!event.matches) return;
    observer.disconnect();
    pending.forEach(cleanup);
  });
}

const canvas = document.querySelector('.sculpture canvas');
if (canvas) {
  const start = () =>
    import('./knot.mjs?v=2')
      .then(({ mount }) => mount(canvas, reducedMotion))
      .catch(() => {
        canvas.hidden = true;
        canvas.parentElement.classList.remove('live');
      });
  if (reducedMotion.matches) reducedMotion.addEventListener('change', start, { once: true });
  else if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 1300 });
  else setTimeout(start, 350);
}

for (const tile of document.querySelectorAll('.project-visual')) {
  tile.onpointermove = (e) => {
    if (reducedMotion.matches || e.pointerType !== 'mouse') return;
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty('--tilt', ((e.clientX - rect.left) / rect.width - 0.5) * 18 + 'deg');
    tile.style.setProperty('--lift', (0.5 - (e.clientY - rect.top) / rect.height) * 15 + 'deg');
  };
  tile.onpointerleave = () => tile.removeAttribute('style');
}

const portrait = document.querySelector('.portrait');
if (portrait) {
  const show = (open) => portrait.setAttribute('aria-expanded', String(open));
  const toggle = () => show(portrait.getAttribute('aria-expanded') !== 'true');
  portrait.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') show(true);
  });
  portrait.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') show(false);
  });
  portrait.addEventListener('click', (e) => (e.pointerType === 'mouse' ? show(true) : toggle()));
  portrait.addEventListener('blur', () => show(false));
  portrait.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') show(false);
  });
  const links = [...navigation.querySelectorAll('[data-section]')];
  const sections = links.map((a) => document.getElementById(a.dataset.section));
  let current;
  function update() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const next = atEnd
      ? links.at(-1)
      : links[
          sections.findLastIndex(
            (section) =>
              (section.id !== 'formacion' ||
                window.innerWidth <= 760 ||
                window.location.hash === '#formacion') &&
              section.getBoundingClientRect().top <= window.innerHeight * 0.36,
          )
        ] || links[0];
    if (current !== next) {
      current?.removeAttribute('aria-current');
      next.setAttribute('aria-current', 'location');
      current = next;
    }
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('hashchange', update);
}
