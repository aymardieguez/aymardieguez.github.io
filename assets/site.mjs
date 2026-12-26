import { createDraft } from './contact.mjs';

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

const form = document.querySelector('#project-form');
if (form) {
  form.hidden = false;
  const result = document.querySelector('#draft-result');
  const message = form.elements.message;
  const name = form.elements.name;
  [message, name].forEach((input) => input.addEventListener('input', () => input.setCustomValidity('')));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!name.value.trim()) {
      name.setCustomValidity('Escribe tu nombre.');
      name.reportValidity();
      return;
    }
    if (message.value.trim().length < 15) {
      message.setCustomValidity('Añade al menos 15 caracteres para explicar tu idea.');
      message.reportValidity();
      return;
    }
    const email = document.querySelector('.contact-email').getAttribute('href').replace('mailto:', '');
    const draft = createDraft(Object.fromEntries(new FormData(form)), email);
    document.querySelector('#draft-email').href = draft.mailto;
    document.querySelector('#draft-gmail').href = draft.gmail;
    document.querySelector('#draft-subject').textContent = draft.subject;
    document.querySelector('#draft-preview').value = draft.body;
    document.querySelector('#draft-status').textContent = '';
    form.hidden = true;
    result.hidden = false;
    document.querySelector('#draft-heading').focus();
  });
  document.querySelector('#edit-brief').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    message.focus();
  });
  document.querySelector('#copy-draft').addEventListener('click', async () => {
    const preview = document.querySelector('#draft-preview');
    const status = document.querySelector('#draft-status');
    try {
      await window.navigator.clipboard.writeText(preview.value);
      status.textContent = 'Mensaje copiado. Pégalo en tu correo y envíalo cuando quieras.';
    } catch {
      preview.focus();
      preview.select();
      status.textContent = 'Selecciona Copiar en tu dispositivo o pulsa Ctrl+C (⌘C en Mac).';
    }
  });
  const copyEmail = document.querySelector('#copy-email');
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    const emailLink = document.querySelector('.contact-email');
    const emailText = emailLink.querySelector('span');
    const status = document.querySelector('#email-copy-status');
    try {
      await window.navigator.clipboard.writeText(emailText.textContent);
      status.textContent = 'Dirección copiada.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(emailText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Selecciona Copiar en tu dispositivo o pulsa Ctrl+C (⌘C en Mac).';
    }
  });
}

// Content is always readable. Prepare only elements below the initial viewport,
// then animate once without scroll listeners or permanent compositor layers.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const targets = [
    ...document.querySelectorAll(
      '.section-heading h2, .project-caption, .about h2, .experience article, .stack dl > div, .contact h2, .contact-brief, .case-prose h2, .tools span',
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
    import('./knot.mjs')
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
