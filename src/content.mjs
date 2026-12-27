export const profile = {
  name: 'Aymar Salgado Diéguez',
  email: 'salgadodieguezaymar@gmail.com',
  url: 'https://aymardieguez.github.io',
  github: 'https://github.com/aymardieguez',
  linkedin: 'https://www.linkedin.com/in/aymar-salgado-dieguez',
};

// Spanish content is kept separate from templates for a future, authored English edition.
export const projects = [
  {
    slug: 'aethde',
    name: 'AETHDE',
    discipline: 'Asociación Española de Terapeutas Holísticos y Disciplinas Espirituales',
    type: 'Web para cliente · Diciembre 2026',
    category: 'Desarrollo web y gestión de trámites',
    headline: 'Plataforma institucional con directorio, solicitudes y verificación de acreditaciones.',
    summary:
      'Desarrollo de una web institucional en WordPress con un tema personalizado, formularios de tramitación, directorio público y herramientas de gestión para el equipo de la asociación.',
    url: 'https://asociacionholistica.com/',
    color: 'aethde',
    imageHeight: 760,
    imageAlt:
      'Página de inicio publicada de AETHDE, con su logotipo, navegación institucional y fotografía de una cueva iluminada',
    context:
      'Proyecto freelance para AETHDE, una asociación de ámbito nacional. El encargo abarca tanto la presencia pública como las herramientas que necesita el equipo para gestionar sus trámites desde WordPress.',
    need: 'Organizar los contenidos institucionales, facilitar las solicitudes de profesionales y escuelas y ofrecer una forma de consultar perfiles y verificar acreditaciones.',
    solution:
      'Desarrollé un tema a medida para WordPress con diseño responsive, formularios propios en PHP, catálogo de disciplinas, directorio público y herramientas de administración integradas en el gestor de contenidos.',
    details: [
      [
        'Arquitectura de contenidos',
        'El tema presenta las disciplinas, los servicios y la información institucional con una identidad editorial de tonos cálidos. El equipo puede editar textos, imágenes y documentos desde WordPress.',
      ],
      [
        'Solicitudes y gestión interna',
        'Implementé siete tipos de trámites con validación de formularios, registro privado de solicitudes, estados de tramitación y avisos por correo electrónico.',
      ],
      [
        'Directorio y verificación',
        'El directorio permite filtrar fichas por tipo de perfil, especialidad y ubicación. El sistema de acreditaciones contempla identificadores, fechas de vigencia y consulta pública mediante códigos QR.',
      ],
      [
        'Publicación y mantenimiento',
        'Configuré el despliegue en IONOS, el dominio HTTPS, el correo de los formularios, las copias de seguridad y Search Console. El proyecto incluye documentación de uso para el equipo de la asociación.',
      ],
    ],
    stack: ['WordPress', 'PHP', 'JavaScript', 'HTML', 'CSS', 'IONOS'],
    stackNote: '',
    result:
      'La web se publicó en diciembre de 2026. Reúne contenidos institucionales, solicitudes, catálogo de disciplinas y consulta de acreditaciones bajo una misma identidad visual.',
    galleryCaption: 'Captura real de la página de inicio de AETHDE, publicada en asociacionholistica.com.',
  },
  {
    slug: 'jose-vale',
    name: 'José Vale',
    discipline: 'Osteopatía',
    type: 'Web para cliente',
    category: 'Diseño y desarrollo web',
    headline: 'Web de la consulta de osteopatía de José Vale en Viveiro.',
    summary: 'Una web que presenta la consulta, explica sus servicios y acerca al visitante al contacto.',
    url: 'https://josevaleosteopata.es/',
    color: 'jose',
    imageAlt:
      'Página de inicio real de José Vale, con presentación de la consulta y botón para reservar cita',
    context:
      'Web profesional desarrollada como proyecto freelance para la consulta de osteopatía de José Vale en Viveiro.',
    need: 'Presentar al profesional y sus tratamientos con una estructura comprensible, y facilitar que quien busca información encuentre cómo contactar.',
    solution:
      'Una página principal con presentación, servicios y equipo, acompañada de páginas de tratamiento y un acceso destacado al contacto.',
    details: [
      [
        'Contenido con jerarquía',
        'La información se organiza desde una presentación breve hasta el detalle de cada servicio. El visitante puede explorar la consulta antes de decidirse a contactar.',
      ],
      [
        'Contacto visible',
        'Los enlaces para reservar cita conducen a la página de contacto. La web también ofrece teléfono y acceso directo a WhatsApp.',
      ],
      [
        'Identidad y navegación',
        'Fotografía de la consulta, tipografía clara y un acento turquesa construyen una identidad reconocible. La navegación conecta servicios, equipo y contacto.',
      ],
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    stackNote: '',
    result:
      'Una web publicada para un negocio real, con información de sus servicios y canales de contacto accesibles desde la navegación.',
    galleryCaption:
      'Página de inicio de José Vale. Puedes visitar la web publicada desde el enlace del proyecto.',
  },
  {
    slug: 'nereida',
    name: 'Nereida Soria',
    discipline: 'Quiromasaje y bienestar',
    type: 'Web para cliente',
    category: 'Diseño y desarrollo web',
    headline: 'Catálogo de masajes con contacto directo por WhatsApp.',
    summary:
      'Una presencia cercana para descubrir los masajes, consultar sus detalles y contactar por WhatsApp.',
    url: 'https://nereidaquiromasajista.es/',
    color: 'nereida',
    imageAlt:
      'Página de inicio real de Nereida Soria, con fotografía de masaje y acceso a la carta de servicios',
    context: 'Proyecto freelance para presentar los servicios de quiromasaje y bienestar de Nereida Soria.',
    need: 'Dar a conocer a la profesional y ayudar al visitante a entender las opciones disponibles antes de solicitar una sesión.',
    solution:
      'Una web de servicios con una dirección visual cálida, carta de masajes, información sobre las sesiones y contacto directo por WhatsApp.',
    details: [
      [
        'Servicios fáciles de explorar',
        'La carta permite consultar cada masaje y acceder a su página de detalle. La web publicada también recoge las duraciones y los bonos.',
      ],
      [
        'Un siguiente paso claro',
        'Los accesos a WhatsApp acompañan la presentación y los servicios para facilitar una conversación con la profesional.',
      ],
      [
        'Una identidad propia',
        'Los tonos cálidos, la fotografía y la combinación tipográfica diferencian esta web y acompañan su contenido de bienestar.',
      ],
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    stackNote: '',
    result:
      'Una web comercial publicada que reúne presentación, carta de servicios y vías de contacto en una misma experiencia.',
    galleryCaption:
      'Página de inicio de Nereida Soria. Puedes visitar la web publicada desde el enlace del proyecto.',
  },
  {
    slug: 'viaja',
    name: 'VIAJA',
    discipline: 'Planificación de viajes con IA',
    type: 'Proyecto final · DAW',
    category: 'Aplicación web e integración de IA',
    headline: 'Planificador de viajes con Vue, Laravel y Gemini.',
    summary:
      'Una aplicación completa que conecta preferencias de viaje, generación con Gemini y gestión de itinerarios.',
    url: 'https://github.com/aymardieguez/viaja-tfc',
    color: 'viaja',
    imageAlt: 'Pantalla de bienvenida real de VIAJA, con acceso al registro y al inicio de sesión',
    context:
      'VIAJA es mi proyecto final de Desarrollo de Aplicaciones Web: una aplicación para centralizar la planificación de viajes e integrar generación de itinerarios mediante IA.',
    need: 'Reunir destino, presupuesto, duración e intereses en un único flujo, y conservar la propuesta generada para consultarla o compartirla después.',
    solution:
      'Un frontend en Vue conectado a Laravel mediante Inertia. El backend valida las preferencias, solicita un itinerario a Gemini y almacena el viaje y sus días en una base de datos relacional.',
    details: [
      [
        'Frontend y backend conectados',
        'Inertia permite entregar los datos de los controladores de Laravel a las vistas de Vue. Breeze aporta la base de autenticación y las rutas de usuario requieren verificación del correo.',
      ],
      [
        'IA integrada en un flujo útil',
        'El formulario recoge preferencias y filtros. Laravel solicita una respuesta JSON a Gemini, comprueba su sintaxis y gestiona errores antes de guardar el itinerario. Las recomendaciones generadas requieren revisión del viajero.',
      ],
      [
        'Un itinerario que se puede conservar',
        'El código implementa histórico, favoritos, valoraciones, exportación a PDF y enlaces públicos firmados para compartir un viaje. Las consultas privadas se limitan a los viajes del usuario autenticado.',
      ],
      [
        'Servicios y persistencia',
        'MySQL relaciona usuarios, viajes y días. Se cachean respuestas de Gemini y búsquedas de imágenes de Unsplash; el entorno Docker incluye MySQL y Redis.',
      ],
    ],
    stack: ['Vue 3', 'Laravel', 'PHP', 'Inertia.js', 'MySQL', 'Gemini API', 'Redis'],
    stackNote: '',
    result:
      'Una aplicación de proyecto final con autenticación, creación y gestión de itinerarios, administración y exportación. El código está disponible en GitHub.',
    galleryCaption: 'Pantalla de bienvenida de VIAJA, con acceso al registro y al inicio de sesión.',
  },
];
