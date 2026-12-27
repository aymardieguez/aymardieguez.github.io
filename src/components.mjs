import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { profile } from './content.mjs';

// Stable content fingerprints ensure every deployment uses matching CSS and JS.
const assetVersion = (path) =>
  createHash('sha256')
    .update(readFileSync(new URL(path, import.meta.url)))
    .digest('hex')
    .slice(0, 12);
const cssVersion = assetVersion('../css/style.css');
const scriptVersion = assetVersion('../assets/site.mjs');

export const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
export const arrow =
  '<svg class="icon icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg>';
export const link = (href, label, className = 'text-link') =>
  `<a class="${className}" href="${escapeHtml(href)}">${label}${arrow}</a>`;
export const projectPath = (slug) => `/proyectos/${slug}/`;

export function projectImage(project, { eager = false, sizes = '(max-width: 760px) 92vw, 70vw' } = {}) {
  return `<img src="/assets/projects/${project.slug}-1440.webp" srcset="/assets/projects/${project.slug}-720.webp 720w, /assets/projects/${project.slug}-1440.webp 1440w" sizes="${sizes}" width="1440" height="${project.imageHeight ?? (project.slug === 'viaja' ? 701 : project.slug === 'jose-vale' ? 713 : 717)}" alt="${escapeHtml(project.imageAlt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const icon = (id) =>
  `<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24"><use href="/assets/icons.svg#${id}"/></svg>`;
export function socials() {
  return [
    ['email', 'Escribir un correo', 'mailto:' + profile.email],
    ['linkedin', 'LinkedIn', profile.linkedin],
    ['github', 'GitHub', profile.github],
  ]
    .map(
      ([id, label, href]) =>
        `<a class="social" aria-label="${label}" title="${label}" href="${href}">${icon(id)}</a>`,
    )
    .join('');
}
function header() {
  return `<a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="site-header"><div class="shell header-inner">
    <a class="brand" href="/" aria-label="Aymar Salgado, inicio"><span class="brand-mark" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 36" fill="none"><path fill="#ac90ff" d="M0 33 16 3h7L7 33zm14 0L30 3h7L21 33z"/><path fill="#fff" d="m30 23 5-9 7 19h-8z"/></svg></span><span>Aymar Salgado</span></a>
    <button class="menu-toggle" type="button" aria-controls="navigation" aria-expanded="false" hidden>Menú <span class="menu-icon" aria-hidden="true"></span></button>
    <nav id="navigation" aria-label="Principal">${[
      ['inicio', 'Perfil'],
      ['experiencia', 'Experiencia'],
      ['formacion', 'Formación'],
      ['proyectos', 'Proyectos'],
      ['habilidades', 'Tecnologías'],
    ]
      .map(
        ([id, label], i) =>
          `<a href="/#${id}" data-section="${id}"><sup aria-hidden="true">0${i + 1}</sup>${label}</a>`,
      )
      .join('')}${link('mailto:' + profile.email, 'Contacto', 'nav-cta')}</nav>
  </div></header>`;
}

function footer() {
  return `<footer id="contacto" class="site-footer shell"><a href="mailto:${profile.email}">${profile.email}</a><div>${socials()}</div><a href="/privacidad/">Privacidad</a><a href="#contenido">Volver arriba ↑</a></footer>`;
}

export function layout({
  title,
  description,
  path = '/',
  body,
  image = '/assets/social.jpg',
  schema,
  noindex = false,
}) {
  const url = profile.url + path;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${profile.url}/#aymar`,
    name: profile.name,
    url: profile.url,
    jobTitle: 'Desarrollador de software',
    sameAs: [profile.github, profile.linkedin],
  };
  const structuredData =
    schema ||
    (path === '/'
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            person,
            {
              '@type': 'WebSite',
              '@id': `${profile.url}/#website`,
              url: `${profile.url}/`,
              name: 'Aymar Salgado',
              inLanguage: 'es',
              publisher: { '@id': person['@id'] },
            },
            {
              '@type': 'WebPage',
              '@id': `${url}#webpage`,
              url,
              name: title,
              description,
              inLanguage: 'es',
              isPartOf: { '@id': `${profile.url}/#website` },
              about: { '@id': person['@id'] },
              mainEntity: { '@id': person['@id'] },
            },
          ],
        }
      : person);
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}"><meta name="theme-color" content="#09090e">
<link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="canonical" href="${url}"><link rel="icon" href="/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/css/style.css?v=${cssVersion}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Aymar Salgado"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${profile.url}${image}"><meta property="og:image:alt" content="${escapeHtml(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${profile.url}${image}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script><script type="module" src="/assets/site.mjs?v=${scriptVersion}"></script>
</head><body>${header()}<main id="contenido" tabindex="-1">${body}</main>${footer()}</body></html>\n`;
}
