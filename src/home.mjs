import { profile, projects } from './content.mjs';
import { arrow, icon, socials, link, projectImage, projectPath } from './components.mjs';

function work() {
  const [aethde, jose, nereida, viaja] = projects;
  const cards = [
    [
      aethde,
      'Web institucional · WordPress',
      'Desarrollé un tema a medida para una asociación nacional, con formularios de tramitación, directorio, gestión de acreditaciones y verificación mediante QR.',
      'WordPress · PHP · JavaScript · IONOS',
    ],
    [
      viaja,
      'Aplicación full stack · IA',
      'Construí un planificador que convierte destino, presupuesto e intereses en un itinerario por días. El viaje se puede guardar, compartir por enlace o exportar a PDF.',
      'Vue 3 · Laravel · Gemini · MySQL',
    ],
    [
      jose,
      'Web de osteopatía',
      'Organicé la web de una consulta de Viveiro en torno a sus tratamientos, con una página para cada uno y acceso directo a la reserva.',
      'HTML · CSS · JavaScript',
    ],
    [
      nereida,
      'Web de quiromasaje',
      'Diseñé un recorrido para comparar masajes, consultar sus detalles y escribir a Nereida por WhatsApp desde el móvil.',
      'HTML · CSS · JavaScript',
    ],
  ];
  return `<section id="proyectos" class="work shell section-space"><div class="section-heading"><div><p class="eyebrow"><span>04 /</span> Código y diseño</p><h2>Proyectos destacados</h2></div>${link(profile.github, 'Más en GitHub')}</div>
 <div class="deck">${cards.map(([project, type, copy, tech], i) => `<article class="project ${project.color}"><div class="project-caption"><p class="eyebrow">0${i + 1} / ${type}</p><h3>${project.name}</h3><p>${copy}</p><p class="tech">${tech}</p>${link(projectPath(project.slug), 'Ver proyecto')}</div><a class="project-visual" aria-label="Explorar ${project.name}" href="${projectPath(project.slug)}"><div class="browser-frame"><div class="browser-bar"><span class="browser-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${project.name}</span>${arrow}</div>${projectImage(project, { sizes: '(max-width:760px) 90vw, 52vw' })}</div></a></article>`).join('')}</div></section>`;
}

function about() {
  return `<section class="path shell" id="sobre-mi">
 <div id="experiencia"><p class="eyebrow"><span>02 /</span> Trayectoria</p><h2>Experiencia</h2>
 <article><span class="stamp" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V4h8v3M2 12q10 4 20 0M12 12v4"/></svg></span><div><h3>Indra / Minsait</h3><p class="position">Software Analyst &amp; Developer</p><p class="meta">Prácticas · A Coruña</p><p>Participé en el análisis y desarrollo de una aplicación para el sector energético. Trabajé tanto en la interfaz como en el backend durante dos periodos de prácticas.</p></div></article></div>
 <div id="formacion"><p class="eyebrow"><span>03 /</span> Estudios</p><h2>Formación</h2>
 <article><span class="stamp" aria-hidden="true">UDC</span><div><h3>Grado en Inteligencia Artificial</h3><p class="position">Universidade da Coruña</p><p class="meta">2026 — Actualidad</p></div></article>
 <article><span class="stamp" aria-hidden="true">&lt;/&gt;</span><div><h3>Desarrollo de Aplicaciones Web</h3><p class="position">IES Fernando Wirtz · Ciclo superior</p><p class="meta">2024 — 2026</p></div></article></div>
 </section>`;
}
const groups = [
  [
    'Ciclo de DAW',
    [
      ['Java', 'openjdk'],
      ['JavaScript', 'javascript'],
      ['PHP', 'php'],
      ['SQL', 'sql'],
    ],
  ],
  [
    'Proyecto VIAJA',
    [
      ['Vue.js', 'vuedotjs'],
      ['Laravel', 'laravel'],
      ['MySQL', 'mysql'],
      ['Gemini API', 'googlegemini'],
    ],
  ],
];
function technologies() {
  return `<section class="skills shell section-space" id="habilidades"><div class="section-heading"><div><p class="eyebrow"><span>05 /</span> Desarrollo</p><h2>Tecnologías</h2></div></div>${groups.map(([group, items]) => `<div class="skill-row"><h3>${group}</h3><ul>${items.map(([name, id], i) => `<li style="--i:${i}">${icon(id)}${name}</li>`).join('')}</ul></div>`).join('')}</section>`;
}
export function home() {
  return `<section id="inicio" class="hero shell">
 <div class="hero-copy">
 <p class="job"><svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.6" d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17"/></svg>Desarrollador full stack</p>
 <h1><b>Aymar</b> <span>Salgado</span> <b>Diéguez</b></h1>
 <p class="place"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>A Coruña, Galicia <i></i> IA · UDC</p>
 <div class="hero-actions">${link('#proyectos', 'Ver proyectos', 'button primary')}${socials()}</div>
 </div>
 <div class="profile-art">
 <button type="button" class="portrait" aria-label="Sobre Aymar Salgado Diéguez" aria-expanded="false" aria-controls="bio">
 <span class="disc"><span class="front"><img src="/assets/aymar.webp" alt="Aymar Salgado Diéguez" width="840" height="1120" fetchpriority="high"></span>
 <span class="back" id="bio"><strong>¡Hola! Soy Aymar.</strong><span>Estudio IA en la UDC. En VIAJA uní desarrollo web e IA para crear itinerarios de viaje personalizados.</span></span></span><span class="bio-label">Sobre mí</span></button>
 <div class="sculpture" aria-hidden="true"><picture><img src="/assets/knot-small.webp" alt="Nudo violeta" width="600" height="581"></picture><canvas aria-hidden="true" hidden></canvas></div>
 </div></section>
 ${about()}${work()}${technologies()}`;
}
