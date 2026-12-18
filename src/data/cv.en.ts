// English translation of the user-verified Spanish CV content.
export const cv = {
  name: 'Juan Pablo Arceo Noriega',
  role: 'Backend Developer',
  location: 'Mexico, Mexico',
  github: 'https://github.com/jpabloan',
  // Set to true to show the Reflexiones / Afterthoughts link again.
  showReflections: false,
  ui: {
    skipToContent: 'Skip to content',
    navigationLabel: 'Résumé sections',
    sections: {
      profile: 'Profile',
      experience: 'Experience',
      otherExperience: 'Other Experience',
      skills: 'Skills',
      education: 'Education',
      afterthoughts: 'Afterthoughts',
      languages: 'Languages',
    },
    headings: {
      profile: 'Professional Profile',
      experience: 'Experience',
      otherExperience: 'Other Experience',
      skills: 'Technical Skills',
      education: 'Education',
      languages: 'Languages',
    },
    technologies: 'Technologies used at',
    languageSwitcherLabel: 'Language',
    backToTop: 'Back to top',
    themeToggleLabel: 'Change theme',
  },
  profile: [
    'Backend Developer with 5 years of professional experience, specializing in PHP, CodeIgniter, MySQL, and REST API integration. Experienced in developing integrations with external services, business logic, and administrative tools, as well as providing technical support for operations and diagnosing incidents through production logs.',
    'Currently focused on expanding my knowledge of software architecture and AI-assisted development.',
  ],
  // Development experience, newest first.
  experience: [
    {
      company: 'Enviatodo',
      role: 'Backend Developer / Technical Support',
      location: 'Monterrey',
      start: '2021',
      end: '2026',
      contributions: [
        [
          'REST Integrations',
          'Developed REST integrations with logistics providers such as iMile, Sendex, AMPM, BigSmart, and Quality Post, implementing coverage, quoting, shipping label generation, pickup, and tracking workflows according to each provider’s capabilities.',
        ],
        [
          'Integration Maintenance',
          'Maintained and updated existing integrations with providers such as FedEx, DHL, Estafeta, Paquetexpress, and Redpack, adding new functionality, including pickup processes.',
        ],
        [
          'Business Rules',
          'Developed business rules for logistics services, including coverage restrictions by state and customer, pickup availability, and temporary suspension of quoting or shipping label generation.',
        ],
        [
          'Administrative Tools',
          'Built internal administrative tools across both interface and backend to perform balance adjustments —charges and credits— resulting from shipping label incidents and compensation claims, as well as functionality for managing roles and internal users.',
        ],
        [
          'Operations Support',
          'Provided technical support to Operations by reviewing and monitoring production logs to verify reported incidents, reproducing errors in the local environment, and escalating cases with technical information for resolution.',
        ],
        [
          'Queries and Reports',
          'Performed ad hoc SQL queries in MySQL to address operational and administrative needs, including shipping label reports by provider, period, and status.',
        ],
      ],
      technologies: 'PHP · CodeIgniter 3 · MySQL · REST APIs · Git · Postman · Linux/SSH',
    },
  ],
  // Non-development experience, newest first. Same fields; technologies is optional.
  otherExperience: [
    {
      company: 'sync.lab',
      role: 'Juan Pablo Arceo / Sound Designer',
      start: '1999', end: 'Present',
    },
    {
      contributions: [
        ['“Espectros” light sculpture', 'Sound design for the light sculpture presented at Festival Cervantino 2019, on the steps of the University of Guanajuato. Commissioned by medusalab.mx.'],
        ['Museo del Rebozo', 'Immersive (4.1) sound design and composition for the Museo del Rebozo, Santa María la Ribera, Mexico City. 2019. Commissioned by medusalab.mx.'],
        ['“Museos” reel', 'Production, sound design, and original soundtrack composition for the reel of multimedia installations for museography. Mexico City, 2019. Commissioned by medusalab.mx.'],
        ['Motion Graphics Reel 2018', 'Original soundtrack for the motion graphics reel, commissioned by medusalab.mx.'],
        ['“Semilla – Nevado de Toluca” reel', 'Sound design and soundtrack composition. Mexico City, 2018. Commissioned by medusalab.mx.'],
        ['Immersive dome · Bahidora 2018', '4-channel composition and sound design for the immersive dome project commissioned by medusalab.mx and 400 Conejos. Bahidora 2018 festival.'],
      ],
    },
    {
      company: 'Siete|Media Diseño y Tecnología',
      role: 'Sound Design and Composition (freelance)',
      start: '2011', end: '2014',
      contributions: [
        ['Interactive projects', 'Freelance composition and sound design for several interactive projects.'],
      ],
    },
    {
      company: 'Moises Regla',
      role: 'Sound Design',
      location: 'Baja California',
      start: '2013',
      contributions: [
        ['“Lapso Vital”', 'Sound design for an immersive three-channel video art piece, presented at the Entijuanarte 2013 fair.'],
      ],
    },
    {
      company: 'Ojo Gacho Films',
      role: 'Sound Design',
      location: 'Mexico City',
      start: '2011',
      contributions: [
        ['“Los Colgados”', 'Sound for a film documenting clotheslines and laundry hung in the sun, as a poetic metaphor for family photography.'],
      ],
    },
    {
      company: 'socsub.org',
      role: 'Released Music',
      location: 'Cuernavaca, Morelos · Mexico City',
      start: '2005', end: '2009',
      contributions: [
        ['Silent EP (2009)', 'Compilation EP of tracks made by sync.lab between 2003 and 2009.'],
        ['Antojitos Mexicanos Vol. 4 (2008)', 'Track “Un lugar seguro”.'],
        ['Antojitos Mexicanos Vol. 3 (2007)', 'Track “Futurama”.'],
        ['Antojitos Mexicanos Vol. 1 (2005)', 'Track “La vida furris de Johnny Machine”.'],
      ],
    },
    {
      company: 'LeBruj – Funky',
      role: 'Composer, Sequence Programming',
      location: 'Cuernavaca, Morelos',
      start: '2003',
      contributions: [
        ['Programming and keyboards', 'Sequence programming and keyboards on 4 tracks.'],
      ],
    },
    {
      company: 'Teatro Studio T / FONCA',
      role: 'Music and Sound Design',
      start: '1999',
      contributions: [
        ['“Hotel Corazones Rotos”', 'Composition and editing. Directed by Abraham Oceransky. With Josué Vishnu Madera.'],
      ],
    },
  ],

  skills: [
    ['Backend', 'PHP · CodeIgniter 3 · REST APIs · External service integrations'],
    ['Data', 'MySQL · SQL'],
    ['Development and Operations', 'Git · Linux · SSH · Postman · log analysis'],
  ],
  education:
    'Self-taught in software development, with ongoing learning through technical documentation, professional practice, and personal projects.',
  languages: [
    ['Spanish', 'Native'],
    ['English', 'Professional'],
  ],
  developedBy: 'Developed by: jpabloan',
};
