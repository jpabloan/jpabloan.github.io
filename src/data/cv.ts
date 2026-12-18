// User-verified Spanish content. Keep future translations separate from presentation.
export const cv = {
  name: 'Juan Pablo Arceo Noriega',
  role: 'Backend Developer',
  location: 'Estado de México, México',
  github: 'https://github.com/jpabloan',
  // Set to true to show the Reflexiones / Afterthoughts link again.
  showReflections: false,
  ui: {
    skipToContent: 'Saltar al contenido',
    navigationLabel: 'Secciones del currículum',
    sections: {
      profile: 'Perfil',
      experience: 'Experiencia',
      otherExperience: 'Otra experiencia',
      skills: 'Habilidades',
      education: 'Formación',
      afterthoughts: "Reflexiones",
      languages: 'Idiomas',
    },
    headings: {
      profile: 'Perfil profesional',
      experience: 'Experiencia',
      otherExperience: 'Otra experiencia',
      skills: 'Habilidades técnicas',
      education: 'Formación',
      languages: 'Idiomas',
    },
    technologies: 'Tecnologías utilizadas en',
    backToTop: 'Volver arriba',
    languageSwitcherLabel: 'Idioma',
    themeToggleLabel: 'Cambiar tema',
  },
  profile: [
    'Desarrollador Backend con 5 años de experiencia profesional, especializado en PHP, CodeIgniter, MySQL e integración de APIs REST. Experiencia desarrollando integraciones con servicios externos, lógica de negocio y herramientas administrativas, además de soporte técnico a operaciones y diagnóstico de incidencias mediante logs de producción.',
    'Actualmente enfocado en ampliar conocimientos de arquitectura de software y desarrollo asistido por IA.',
  ],
  // Development experience, newest first.
  experience: [
    {
      company: 'Enviatodo',
      role: 'Backend Developer / Technical Support',
      location: 'Monterrey',
      start: '2021', end: '2026',
      contributions: [
        ['Integraciones REST', 'Desarrollé integraciones REST con proveedores logísticos como iMile, Sendex, AMPM, BigSmart y Quality Post, implementando flujos de cobertura, cotización, generación de guías, recolección y rastreo según las capacidades de cada proveedor.'],
        ['Mantenimiento de integraciones', 'Mantuve y actualicé integraciones existentes con proveedores como FedEx, DHL, Estafeta, Paquetexpress y Redpack, incorporando nuevas funcionalidades, entre ellas procesos de recolección.'],
        ['Reglas de negocio', 'Desarrollé reglas de negocio para servicios logísticos, incluyendo restricciones de cobertura por estado y cliente, disponibilidad de recolección y suspensión temporal de cotizaciones o generación de guías.'],
        ['Herramientas administrativas', 'Construí herramientas administrativas internas, tanto interfaz como backend, para realizar ajustes de saldo —cargos y abonos— derivados de incidencias con guías e indemnizaciones, además de funcionalidades para administración de roles y usuarios internos.'],
        ['Soporte a Operaciones', 'Brindé soporte técnico a Operaciones, realizando revisión y monitoreo de logs en producción para corroborar incidencias reportadas, reproducir errores en el entorno local y escalar los casos con información técnica para su resolución.'],
        ['Consultas y reportes', 'Realicé consultas SQL ad hoc en MySQL para atender necesidades operativas y administrativas, incluyendo reportes de guías por proveedor, periodo y estado.'],
      ],
      technologies: 'PHP · CodeIgniter 3 · MySQL · REST APIs · Git · Postman · Linux/SSH',
    },
  ],
  // Non-development experience, newest first. Same fields; technologies is optional.
  otherExperience: [
    {
      company: 'sync.lab',
      role: 'Juan Pablo Arceo / Sound Designer',
      start: '1999', end: 'Presente',
    },
    {
      contributions: [
        ['Escultura lumínica «Espectros»', 'Diseño sonoro para la escultura lumínica presentada en el Festival Cervantino 2019, en las escaleras de la Universidad Autónoma de Guanajuato. Por encargo de medusalab.mx.'],
        ['Museo del Rebozo', 'Diseño sonoro y composición inmersiva (4.1) para el Museo del Rebozo, Santa María la Ribera, CDMX. 2019. Por encargo de medusalab.mx.'],
        ['Reel «Museos»', 'Producción, diseño sonoro y composición del soundtrack original del reel de instalaciones multimedia para museografía. CDMX, 2019. Por encargo de medusalab.mx.'],
        ['Reel de Motion Graphics 2018', 'Soundtrack original del reel de motion graphics, por encargo de medusalab.mx.'],
        ['Reel «Semilla – Nevado de Toluca»', 'Diseño sonoro y composición del soundtrack. CDMX, 2018. Por encargo de medusalab.mx.'],
        ['Domo inmersivo · Bahidora 2018', 'Composición y diseño sonoro a 4 canales para el proyecto de domo inmersivo, por encargo de medusalab.mx y 400 Conejos. Festival Bahidora 2018.'],
      ],
    },
    {
      company: 'Siete|Media Diseño y Tecnología',
      role: 'Diseño sonoro y composición (freelance)',
      start: '2011', end: '2014',
      contributions: [
        ['Proyectos interactivos', 'Composición y diseño sonoro freelance para varios proyectos interactivos.'],
      ],
    },
    {
      company: 'Moises Regla',
      role: 'Diseño sonoro',
      location: 'Baja California',
      start: '2013',
      contributions: [
        ['«Lapso Vital»', 'Diseño sonoro para una pieza de videoarte envolvente a 3 canales, presentada en la feria Entijuanarte 2013.'],
      ],
    },
    {
      company: 'Ojo Gacho Films',
      role: 'Diseño sonoro',
      location: 'CDMX',
      start: '2011',
      contributions: [
        ['«Los Colgados»', 'Sonido del filme que documenta los tendederos y la ropa colgada al sol, como metáfora poética de la fotografía familiar.'],
      ],
    },
    {
      company: 'socsub.org',
      role: 'Música publicada',
      location: 'Cuernavaca, Morelos · CDMX',
      start: '2005', end: '2009',
      contributions: [
        ['Silent EP (2009)', 'EP compilación con tracks realizados por sync.lab entre 2003 y 2009.'],
        ['Antojitos Mexicanos Vol. 4 (2008)', 'Track «Un lugar seguro».'],
        ['Antojitos Mexicanos Vol. 3 (2007)', 'Track «Futurama».'],
        ['Antojitos Mexicanos Vol. 1 (2005)', 'Track «La vida furris de Johnny Machine».'],
      ],
    },
    {
      company: 'LeBruj – Funky',
      role: 'Compositor, programación de secuencias',
      location: 'Cuernavaca, Morelos',
      start: '2003',
      contributions: [
        ['Programación y teclados', 'Programación de secuencias y teclados en 4 temas.'],
      ],
    },
    {
      company: 'Teatro Studio T / FONCA',
      role: 'Musicalización y diseño sonoro',
      start: '1999',
      contributions: [
        ['«Hotel Corazones Rotos»', 'Composición y edición. Dirección: Abraham Oceransky. Con Josué Vishnu Madera.'],
      ],
    },
  ],

  skills: [
    ['Backend', 'PHP · CodeIgniter 3 · REST APIs · Integraciones con servicios externos'],
    ['Datos', 'MySQL · SQL'],
    ['Desarrollo y operaciones', 'Git · Linux · SSH · Postman · análisis de logs'],
  ],
  education: 'Autodidacta en desarrollo de software, con formación continua mediante documentación técnica, práctica profesional y proyectos propios.',
  languages: [['Español', 'Nativo'], ['Inglés', 'Profesional']],
  developedBy: 'Desarrollado por: jpabloan',
};
