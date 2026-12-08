export type Locale = 'es' | 'en';

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

export function getHomePath(locale: Locale): string {
  return locale === 'es' ? withBase('/') : withBase('/en');
}

export function getProjectPath(locale: Locale, slug: string): string {
  return locale === 'es' ? withBase(`/proyectos/${slug}`) : withBase(`/en/work/${slug}`);
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SiteCopy {
  seo: {
    homeTitle: string;
    homeDescription: string;
    projectTitleSuffix: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    toggleFx: string;
    switchLang: string;
    closeModal: string;
  };
  nav: {
    work: string;
    lab: string;
    about: string;
    contact: string;
    themeDark: string;
    themeLight: string;
    motionLabel: string;
    otherLangLabel: string;
  };
  hero: {
    name: string;
    firstName: string;
    lastName: string;
    roleLine: string;
    locationLine: string;
    scrollLabel: string;
  };
  sections: {
    workTitle: string;
    workSubtitle: string;
    labTitle: string;
    labSubtitle: string;
    aboutTitle: string;
    skillsLabel: string;
    contactTitle: string;
    contactSubtitle: string;
  };
  caseStudy: {
    backToWork: string;
    yearLabel: string;
    categoryLabel: string;
    roleLabel: string;
    repoLabel: string;
    liveLabel: string;
    pendingLabel: string;
    challengeTitle: string;
    decisionsTitle: string;
    galleryTitle: string;
    galleryNote: string;
    outcomeTitle: string;
    nextProjectLabel: string;
  };
  labModal: {
    categoryLabel: string;
    roleLabel: string;
    stackLabel: string;
    linksLabel: string;
    closeLabel: string;
  };
  contact: {
    email: string;
    copyEmailLabel: string;
    copiedLabel: string;
    githubUrl: string;
    githubLabel: string;
    cvEsLabel: string;
    cvEnLabel: string;
    cvEsUrl?: string;
    cvEnUrl?: string;
    cvPending: string;
  };
  about: {
    paragraphs: string[];
    skillGroups: SkillGroup[];
  };
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  es: {
    seo: {
      homeTitle: 'Portfolio - Franco Lanciotti',
      homeDescription:
        'Portfolio de Franco José Lanciotti: desarrollo web, experiencias WebAR, instalaciones interactivas y arte generativo desde La Plata, Argentina.',
      projectTitleSuffix: 'Franco Lanciotti — Case Study',
    },
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      toggleTheme: 'Alternar entre modo oscuro y claro',
      toggleFx: 'Activar o desactivar efectos visuales experimentales',
      switchLang: 'Switch language to English',
      closeModal: 'Cerrar detalle de experimento',
    },
    nav: {
      work: 'Proyectos',
      lab: 'Lab',
      about: 'Sobre mí',
      contact: 'Contacto',
      themeDark: 'OSCURO',
      themeLight: 'CLARO',
      motionLabel: 'MOTION',
      otherLangLabel: 'EN',
    },
    hero: {
      name: 'Franco Lanciotti',
      firstName: 'FRANCO',
      lastName: 'LANCIOTTI',
      roleLine: 'CREATIVE TECHNOLOGIST & WEB DEVELOPER',
      locationLine: 'LA PLATA, ARGENTINA',
      scrollLabel: '(SCROLL)',
    },
    sections: {
      workTitle: 'Proyectos',
      workSubtitle:
        'Experiencias transmedia en WebAR, arquitectura editorial autogestionable y colaboración en producto SaaS.',
      labTitle: 'Lab',
      labSubtitle:
        'Visión por computadora y VR, arte generativo reactivo al sonido, diseño de interacción e identidad visual.',
      aboutTitle: 'Sobre mí',
      skillsLabel: 'Disciplinas & Herramientas',
      contactTitle: 'Trabajemos juntos',
      contactSubtitle:
        'Si buscás sumar perfil técnico y criterio visual a tu equipo, o querés desarrollar una experiencia interactiva o web a medida, escribime.',
    },
    caseStudy: {
      backToWork: 'Volver a proyectos',
      yearLabel: 'Año',
      categoryLabel: 'Categoría',
      roleLabel: 'Rol',
      repoLabel: 'Repositorio GitHub',
      liveLabel: 'Sitio en vivo',
      pendingLabel: 'Registro visual en preparación',
      challengeTitle: 'El desafío',
      decisionsTitle: 'Decisiones clave',
      galleryTitle: 'Registro visual',
      galleryNote:
        'Espacio reservado en el layout para sumar capturas finales, video en loop y registro de proceso.',
      outcomeTitle: 'Síntesis & Aprendizajes',
      nextProjectLabel: 'Siguiente proyecto',
    },
    labModal: {
      categoryLabel: 'Categoría',
      roleLabel: 'Alcance / Rol',
      stackLabel: 'Herramientas',
      linksLabel: 'Enlaces',
      closeLabel: 'Cerrar',
    },
    contact: {
      email: 'francolanciotti10@gmail.com',
      copyEmailLabel: 'Copiar email',
      copiedLabel: 'Copiado al portapapeles',
      githubUrl: 'https://github.com/francolanciotti',
      githubLabel: 'GitHub (@francolanciotti)',
      cvEsLabel: 'CV en PDF (ES)',
      cvEnLabel: 'Resume PDF (EN)',
      cvPending: 'Actualización en curso',
    },
    about: {
      paragraphs: [
        '¡Hola! Soy Franco. Estudio Diseño Multimedial en La Plata y me gusta armar cosas en la compu que se sientan vivas al tocarlas. Me muevo cómodo entre el código web, lo visual y los experimentos con cámaras o 3D, siempre buscando ideas y nuevos desafíos.',
        'Cuando no estoy peleando con shaders o interfaces, suelo andar probando prototipos raros, jugando videojuegos o al fútbol.',
      ],
      skillGroups: [
        {
          label: 'Web & Producto',
          items: [
            'HTML / CSS',
            'JavaScript',
            'WebGL / Shaders',
            'Firebase',
            'GitHub Pages',
          ],
        },
        {
          label: '3D, XR & Arte Generativo',
          items: [
            'Three.js',
            'MindAR (WebAR)',
            'Unity (C#)',
            'p5.js',
            'Processing',
            'Blender',
            'Audio interactivo',
          ],
        },
        {
          label: 'IA, Visión & Flujos Agénticos',
          items: [
            'Desarrollo web asistido con IA (Astro, Next.js, React, TypeScript, Tailwind)',
            'MediaPipe',
            'OpenCV',
            'Face tracking en tiempo real',
            'OSC / WebSockets',
          ],
        },
        {
          label: 'Diseño & Interacción',
          items: [
            'UI/UX',
            'Diseño de Interacción',
            'Sistemas de Diseño',
            'Branding / Rebranding',
            'Motion / Lenis',
            'Figma',
            'Illustrator',
            'Photoshop',
          ],
        },
      ],
    },
  },
  en: {
    seo: {
      homeTitle: 'Portfolio - Franco Lanciotti',
      homeDescription:
        'Portfolio of Franco José Lanciotti: web engineering, browser WebAR experiences, interactive installations, and generative art from La Plata, Argentina.',
      projectTitleSuffix: 'Franco Lanciotti — Case Study',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      toggleTheme: 'Toggle between dark and light theme',
      toggleFx: 'Toggle experimental visual effects',
      switchLang: 'Cambiar idioma a Español',
      closeModal: 'Close experiment details',
    },
    nav: {
      work: 'Work',
      lab: 'Lab',
      about: 'About',
      contact: 'Contact',
      themeDark: 'DARK',
      themeLight: 'LIGHT',
      motionLabel: 'MOTION',
      otherLangLabel: 'ES',
    },
    hero: {
      name: 'Franco Lanciotti',
      firstName: 'FRANCO',
      lastName: 'LANCIOTTI',
      roleLine: 'CREATIVE TECHNOLOGIST & WEB DEVELOPER',
      locationLine: 'LA PLATA, ARGENTINA',
      scrollLabel: '(SCROLL)',
    },
    sections: {
      workTitle: 'Projects',
      workSubtitle:
        'Transmedia WebAR experiences, self-managed editorial web architecture, and collaborative SaaS engineering.',
      labTitle: 'Lab',
      labSubtitle:
        'Computer-vision & VR prototypes, sound-reactive generative art, interaction design, and brand identity work.',
      aboutTitle: 'About',
      skillsLabel: 'Disciplines & Tools',
      contactTitle: "Let's work together",
      contactSubtitle:
        'Looking to add engineering and interactive craft to your team, or planning a custom web or creative-tech project? Reach out.',
    },
    caseStudy: {
      backToWork: 'Back to work',
      yearLabel: 'Year',
      categoryLabel: 'Category',
      roleLabel: 'Role',
      repoLabel: 'GitHub Repository',
      liveLabel: 'Live Site',
      pendingLabel: 'Media capture in progress',
      challengeTitle: 'The Challenge',
      decisionsTitle: 'Key Decisions',
      galleryTitle: 'Visual Archive',
      galleryNote:
        'Structured slots reserved for final screenshots, looping demos, and process documentation.',
      outcomeTitle: 'Outcomes & Takeaways',
      nextProjectLabel: 'Next project',
    },
    labModal: {
      categoryLabel: 'Category',
      roleLabel: 'Scope / Role',
      stackLabel: 'Tools & Tech',
      linksLabel: 'Links',
      closeLabel: 'Close',
    },
    contact: {
      email: 'francolanciotti10@gmail.com',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Copied to clipboard',
      githubUrl: 'https://github.com/francolanciotti',
      githubLabel: 'GitHub (@francolanciotti)',
      cvEsLabel: 'CV PDF (ES)',
      cvEnLabel: 'Resume PDF (EN)',
      cvPending: 'Update in progress',
    },
    about: {
      paragraphs: [
        "Hey! I'm Franco. I study Multimedia Design in La Plata and love building digital things that feel alive when you touch them. I move comfortably between web code, visuals, and experiments with cameras or 3D, always looking for fresh ideas and new challenges.",
        "When I'm not wrestling with shaders or interfaces, I'm usually tinkering with weird prototypes, playing video games, or playing football.",
      ],
      skillGroups: [
        {
          label: 'Web & Product',
          items: [
            'HTML / CSS',
            'JavaScript',
            'WebGL / Shaders',
            'Firebase',
            'GitHub Pages',
          ],
        },
        {
          label: '3D, XR & Generative Art',
          items: [
            'Three.js',
            'MindAR (WebAR)',
            'Unity (C#)',
            'p5.js',
            'Processing',
            'Blender',
            'Interactive Audio',
          ],
        },
        {
          label: 'AI, Vision & Agentic Workflows',
          items: [
            'AI-assisted web dev (Astro, Next.js, React, TypeScript, Tailwind)',
            'MediaPipe',
            'OpenCV',
            'Real-time Face Tracking',
            'OSC / WebSockets',
          ],
        },
        {
          label: 'Design & Interaction',
          items: [
            'UI/UX',
            'Interaction Design',
            'Design Systems',
            'Branding / Rebranding',
            'Motion / Lenis',
            'Figma',
            'Illustrator',
            'Photoshop',
          ],
        },
      ],
    },
  },
};
