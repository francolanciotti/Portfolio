import type { Locale } from './i18n';
import type { VisualKind } from './projects';

export interface LabLocaleContent {
  title: string;
  shortSubtitle: string;
  category: string;
  role: string;
  description: string;
}

export interface LabItem {
  slug: string;
  code: string;
  year: string;
  visualKind: VisualKind;
  mediaSrc?: string;
  posterSrc?: string;
  stack: string[];
  links?: {
    repo?: string;
    demo?: string;
  };
  locales: Record<Locale, LabLocaleContent>;
}

export const LAB_ITEMS: LabItem[] = [
  {
    slug: 'prisma-vr',
    code: 'LAB_01',
    year: '2026',
    visualKind: 'prisma',
    mediaSrc: '/media/lab/prisma.mp4',
    posterSrc: '/media/lab/prisma-cover.webp',
    stack: [
      'MediaPipe HandLandmarker',
      'JavaScript',
      'One Euro Filter',
      'Node.js (WebSocket → UDP/OSC)',
      'Unity (C#)',
      'Blender',
      'Mobile VR',
    ],
    locales: {
      es: {
        title: 'Prisma VR',
        shortSubtitle: 'Hand tracking & VR móvil',
        category: 'Instalación Interactiva VR & Hand Tracking',
        role: 'Pipeline de visión por computadora, puente OSC e interacción VR',
        description:
          'Prototipo de instalación óptica/VR móvil con simulación de prismas en Unity y Blender, controlada sin joysticks mediante rastreo de mano en el navegador. Una app web captura 21 puntos de la mano con MediaPipe, suaviza las 63 coordenadas con un filtro One Euro y detecta 12 gestos estabilizados, enviando los datos en tiempo real (30/60 Hz) a través de un bridge Node.js (WebSocket → paquetes UDP/OSC) hacia una escena 360° en Unity, donde el usuario agarra y manipula objetos sonoros (Prisma, Bola Roja y Foquito) que disparan pistas de audio aleatorias sin repetición inmediata.',
      },
      en: {
        title: 'Prisma VR',
        shortSubtitle: 'Hand tracking & mobile VR',
        category: 'Interactive VR Installation & Hand Tracking',
        role: 'Computer Vision Pipeline, OSC Bridge & VR Interaction',
        description:
          'Controller-free optical/Mobile VR prototype featuring prism simulation in Unity and Blender, driven by browser-based hand tracking. A web HUD captures 21 hand landmarks via MediaPipe, smooths all 63 coordinates with a One Euro filter, and classifies 12 debounced gestures—streaming them at 30/60 Hz through a zero-dependency Node.js bridge (WebSocket → UDP/OSC) into a 360° Unity scene where users grab and manipulate sound-reactive 3D objects with non-repeating randomized audio playback.',
      },
    },
  },
  {
    slug: 'nubes-okeeffe',
    code: 'LAB_02',
    year: '2026',
    visualKind: 'nubes',
    mediaSrc: '/media/lab/nubes-cover.webp',
    stack: ['p5.js', 'JavaScript', 'Web Audio API'],
    links: {
      demo: 'https://francolanciotti.github.io/CGAySG-Final/',
    },
    locales: {
      es: {
        title: "Nubes / Georgia O'Keeffe",
        shortSubtitle: 'Arte generativo & sonido',
        category: 'Arte Generativo & Interacción Sonora',
        role: 'Concepto, programación creativa y diseño sonoro interactivo',
        description:
          "Pieza de arte generativo e interactivo inspirada en las pinturas de nubes de Georgia O'Keeffe. Combina algoritmos de circle packing y capas de nubes generadas en p5.js con márgenes extendidos, efecto paralaje controlado por arrastre (viento e irregularidad de formas en tiempo real) y análisis de entrada sonora y balance tonal para deformar y modular la escena en vivo.",
      },
      en: {
        title: "Clouds / Georgia O'Keeffe",
        shortSubtitle: 'Generative art & sound',
        category: 'Generative Art & Sound Interaction',
        role: 'Concept, Creative Coding & Sound Interaction',
        description:
          "Interactive generative artwork inspired by Georgia O'Keeffe's cloud paintings. Built with p5.js and Web Audio API, it combines algorithmic circle packing and layered clouds with drag-controlled wind parallax, real-time shape irregularity, and live sound input / tonal-balance reactivity.",
      },
    },
  },
  {
    slug: 'instalacion-agua',
    code: 'LAB_03',
    year: '2026',
    visualKind: 'agua',
    mediaSrc: '/media/lab/agua.mp4',
    posterSrc: '/media/lab/agua-poster.webp',
    stack: ['Unity (C#)', 'Audio interactivo'],
    links: {
      demo: 'https://francolanciotti.github.io/HebraWeb/#fragmentos',
    },
    locales: {
      es: {
        title: 'Muestra Fragmentos, La Cueva',
        shortSubtitle: 'Audio reactivo · Solo interacción',
        category: 'Diseño de Interacción',
        role: 'Programación e interacción sonora en Unity (exclusivamente interacción, sin electrónica ni Arduino)',
        description:
          'Programación en Unity de un sistema de audio reactivo por estados vinculado a sensores de agua dentro de una instalación física colaborativa. Mi participación se centró exclusivamente en la lógica de interacción y el comportamiento sonoro; la electrónica y el montaje con Arduino estuvieron a cargo de otros integrantes del equipo.',
      },
      en: {
        title: 'Fragmentos Exhibition, La Cueva',
        shortSubtitle: 'Reactive audio · Interaction only',
        category: 'Interaction Design',
        role: 'Interaction & Reactive Audio Logic in Unity (strictly interaction layer, no Arduino/hardware)',
        description:
          'Built a state-driven reactive audio system in Unity triggered by water sensor signals inside a collaborative physical installation. My scope was strictly the interaction and audio behavior layer; Arduino electronics and physical hardware were handled by teammates.',
      },
    },
  },
  {
    slug: 'martez-joyas',
    code: 'LAB_04',
    year: '2025',
    visualKind: 'martez',
    mediaSrc: '/media/lab/martez-cover.webp',
    stack: ['Adobe Illustrator', 'Adobe Photoshop', 'Identidad Visual'],
    links: {
      demo: 'https://www.martezjoyas.com.ar/',
    },
    locales: {
      es: {
        title: 'MarTez Joyas',
        shortSubtitle: 'Rebranding · Logo y paleta',
        category: 'Rebranding & Identidad Visual',
        role: 'Diseño de logotipo y paleta cromática (Diciembre 2025)',
        description:
          'Rediseño integral de identidad visual para MarTez Joyas (marca de joyería en plata, La Plata), enfocado en la modernización estética a partir de un nuevo logotipo, variantes tipográficas y una paleta cromática renovada.',
      },
      en: {
        title: 'MarTez Joyas',
        shortSubtitle: 'Brand refresh · Logo & palette',
        category: 'Brand Refresh & Visual Identity',
        role: 'Logo Redesign & Color Palette (December 2025)',
        description:
          'Brand identity refresh for MarTez Joyas (a silver jewelry brand based in La Plata), centered on aesthetic modernization through a redesigned logo system and a cohesive color palette.',
      },
    },
  },
];
