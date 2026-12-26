import { profile, projects } from './content.mjs';
import { arrow, icon, socials, link, projectImage, projectPath } from './components.mjs';

function work() {
  const [jose, nereida, viaja] = projects;
  const cards = [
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
      'Astro · JavaScript · CSS',
    ],
    [
      nereida,
      'Web de quiromasaje',
      'Diseñé un recorrido para comparar masajes, consultar sus detalles y escribir a Nereida por WhatsApp desde el móvil.',
      'Astro · JavaScript · CSS',
    ],
  ];
  return `<section id="proyectos" class="work shell section-space"><div class="section-heading"><div><p class="eyebrow"><span>01 /</span> Código y diseño</p><h2>Proyectos destacados</h2></div>${link(profile.github, 'Más en GitHub')}</div>
 <div class="deck">${cards.map(([project, type, copy, tech], i) => `<article class="project ${project.color}"><div class="project-caption"><p class="eyebrow">0${i + 1} / ${type}</p><h3>${project.name}</h3><p>${copy}</p><p class="tech">${tech}</p>${link(projectPath(project.slug), 'Ver proyecto')}</div><a class="project-visual" aria-label="Explorar ${project.name}" href="${projectPath(project.slug)}"><div class="browser-frame"><div class="browser-bar"><span class="browser-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${project.name}</span>${arrow}</div>${projectImage(project, { sizes: '(max-width:760px) 90vw, 52vw' })}</div></a></article>`).join('')}</div></section>`;
}

function about() {
  return `<section id="sobre-mi" class="about shell section-space"><p class="eyebrow"><span>03 /</span> Trayectoria</p><div class="about-grid"><div><h2>Sobre mí</h2><p class="about-intro">Pasé de desarrollar aplicaciones web a estudiar cómo funcionan los modelos de inteligencia artificial.</p><p>Me gradué en Desarrollo de Aplicaciones Web en el IES Fernando Wirtz. Actualmente estudio el Grado en Inteligencia Artificial en la Universidade da Coruña y compagino mi formación con proyectos de desarrollo.</p><p>Lo que más me interesa es el backend. En VIAJA, por ejemplo, tuve que decidir cómo validar la respuesta de Gemini, guardar cada día del viaje en MySQL y gestionar los errores de la API.</p>${link(profile.github, 'Explorar mi código')}</div><div id="experiencia" class="experience"><p class="eyebrow">Experiencia y formación</p><article><span class="experience-marker"></span><p class="small-label">Prácticas profesionales · Finalizadas</p><h3>Indra / Minsait</h3><p class="role">Software Analyst & Developer</p><p>Participación en el análisis, diseño y desarrollo de soluciones de software durante mis prácticas profesionales.</p></article><article><p class="small-label">Actualmente</p><h3>Inteligencia Artificial</h3><p>Grado · Universidade da Coruña</p></article><article><p class="small-label">Formación completada</p><h3>Desarrollo de Aplicaciones Web</h3><p>IES Fernando Wirtz</p></article></div></div></section>`;
}
const groups = [
  [
    'Lenguajes',
    [
      ['Python', 'python'],
      ['Java', 'openjdk'],
      ['JavaScript', 'javascript'],
      ['PHP', 'php'],
      ['HTML', 'html5'],
      ['CSS', 'css3'],
    ],
  ],
  [
    'Frontend',
    [
      ['Vue.js', 'vuedotjs'],
      ['Astro', 'astro'],
      ['Tailwind CSS', 'tailwindcss'],
      ['Inertia.js', 'inertia'],
      ['Chart.js', 'chartdotjs'],
      ['Axios', 'axios'],
    ],
  ],
  [
    'Backend y datos',
    [
      ['Laravel', 'laravel'],
      ['Breeze', 'breeze'],
      ['SQL', 'sql'],
      ['Transact-SQL', 'tsql'],
      ['MySQL', 'mysql'],
      ['Redis', 'redis'],
    ],
  ],
  [
    'APIs y herramientas',
    [
      ['Gemini API', 'googlegemini'],
      ['Unsplash API', 'unsplash'],
      ['Vite', 'vite'],
      ['npm', 'npm'],
      ['Composer', 'composer'],
      ['XAMPP', 'xampp'],
    ],
  ],
  [
    'Entorno',
    [
      ['Git', 'git'],
      ['GitHub', 'github'],
      ['Docker', 'docker'],
      ['Laravel Sail', 'sail'],
      ['Linux', 'linux'],
      ['WSL 2', 'wsl'],
    ],
  ],
];
function technologies() {
  return `<section class="skills shell section-space" id="habilidades"><div class="section-heading"><div><p class="eyebrow"><span>02 /</span> Desarrollo</p><h2>Tecnologías</h2></div></div>${groups.map(([group, items]) => `<div class="skill-row"><h3>${group}</h3><ul>${items.map(([name, id], i) => `<li style="--i:${i}">${icon(id)}${name}</li>`).join('')}</ul></div>`).join('')}</section>`;
}
export function home() {
  return `<section id="inicio" class="hero shell"><div class="hero-copy"><p class="status"><span class="status-dot"></span>A Coruña · Galicia</p>
  <h1><b>Aymar</b> <span>Salgado.</span></h1>
  <p class="hero-description">Desarrollador full stack y estudiante de <strong>Inteligencia Artificial</strong> en la UDC. Me interesan el backend, los datos y la IA aplicada.</p>
  <div class="hero-actions">${link('#proyectos', 'Ver proyectos', 'button primary')}${socials()}</div></div>
  <div class="sculpture"><picture><source media="(max-width: 600px)" srcset="/assets/knot-small.webp"><img src="/assets/knot.webp" srcset="/assets/knot-small.webp 600w, /assets/knot.webp 1000w" sizes="(max-width:760px) 68vw, (max-width:1450px) 36vw, 525px" alt="Nudo tridimensional violeta" width="1000" height="968" fetchpriority="high"></picture><canvas aria-hidden="true" hidden></canvas></div></section>
  <a class="tools shell" href="#habilidades" aria-label="Ver todas las tecnologías">${[
    ['Python', 'python'],
    ['JavaScript', 'javascript'],
    ['Vue.js', 'vuedotjs'],
    ['Laravel', 'laravel'],
    ['MySQL', 'mysql'],
    ['Docker', 'docker'],
  ]
    .map(([label, id]) => `<span>${icon(id)}${label}</span>`)
    .join('')}</a>
  ${work()}${technologies()}${about()}`;
}
