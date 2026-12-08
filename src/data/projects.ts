import type { Locale } from './i18n';

export type VisualKind =
  | 'hebra'
  | 'mile'
  | 'diagonalfit'
  | 'prisma'
  | 'nubes'
  | 'agua'
  | 'martez';

export interface ProjectDecision {
  title: string;
  body: string;
}

export interface ProjectGalleryMedia {
  src: string;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
  poster?: string;
  aspect?: 'landscape' | 'portrait';
}

export interface ProjectLocaleContent {
  title: string;
  shortSubtitle: string;
  category: string;
  role: string;
  status?: string;
  summary: string;
  challenge: string;
  decisions: ProjectDecision[];
  gallerySlots: string[];
  outcome: string;
}

export interface Project {
  slug: string;
  index: string;
  year: string;
  visualKind: VisualKind;
  mediaSrc?: string;
  posterSrc?: string;
  galleryMedia?: ProjectGalleryMedia[];
  stack: string[];
  links: {
    repo?: string;
    live?: string;
    extra?: Array<{ url: string; label: Record<Locale, string> }>;
    privateNote?: Record<Locale, string>;
  };
  locales: Record<Locale, ProjectLocaleContent>;
}

export const PROJECTS: Project[] = [
  {
    slug: 'hebra-webar',
    index: '01',
    year: '2026',
    visualKind: 'hebra',
    mediaSrc: '/media/hebra/cover.webp',
    galleryMedia: [
      {
        src: '/media/hebra/kencalo.mp4',
        poster: '/media/hebra/kencalo-poster.webp',
        aspect: 'portrait',
        alt: {
          es: 'Loop de la experiencia WebAR 3D Kencalo en navegador móvil',
          en: 'Loop of the Kencalo 3D WebAR mobile browser experience',
        },
        caption: {
          es: 'Captura WebAR 3D e indumentaria interactiva sin instalación.',
          en: 'Browser 3D WebAR creature capture and outfit customization.',
        },
      },
      {
        src: '/media/hebra/mapa.mp4',
        poster: '/media/hebra/mapa-poster.webp',
        aspect: 'portrait',
        alt: {
          es: 'Loop del mapa interactivo de La Plata con marcadores urbanos',
          en: 'Loop of the interactive La Plata map with urban markers',
        },
        caption: {
          es: 'Cartografía vectorial interactiva de La Plata con niebla de exploración.',
          en: 'Interactive La Plata vector map with exploration fog.',
        },
      },
      {
        src: '/media/hebra/instalacion.webp',
        aspect: 'portrait',
        alt: {
          es: 'Registro de la instalación física urbana con proyección lumínica',
          en: 'On-site view of the urban physical installation with luminous projection',
        },
        caption: {
          es: 'Instalación física en La Plata e interacción directa con las piezas.',
          en: 'Physical installation in La Plata with direct luminous interaction.',
        },
      },
    ],
    stack: [
      'HTML5 / CSS3',
      'JavaScript (ES Modules)',
      'Three.js',
      'MindAR.js',
      'Blender (.glb)',
      'Web Audio API',
      'Canvas 2D',
      'Firebase',
    ],
    links: {
      live: 'https://francolanciotti.github.io/HebraWeb/',
      extra: [
        {
          url: 'https://francolanciotti.github.io/HebraWeb/app/',
          label: {
            es: 'Minijuego / App WebAR',
            en: 'WebAR Minigame / App',
          },
        },
      ],
      repo: 'https://github.com/francolanciotti/HebraWeb',
    },
    locales: {
      es: {
        title: 'Hebra',
        shortSubtitle: 'WebAR transmedia & instalación',
        category: 'Experiencia Transmedia & WebAR',
        role: 'Desarrollo principal & Creative Tech',
        summary:
          'Experiencia transmedia en Realidad Aumentada móvil sin apps nativas: captura de criaturas 3D en el espacio urbano, mapa interactivo de La Plata, traductor de glifos y bitácora post-evento.',
        challenge:
        'Vincular una instalación física urbana en la ciudad de La Plata —que incluyó el diseño y montaje de una estructura habitable modular desmontable y piezas en el espacio público— con una experiencia digital accesible desde cualquier celular, sin fricción de descargas. Al finalizar la exhibición, el sitio debía reconvertirse para preservar la obra como registro documental sin perder el acceso interactivo.',
        decisions: [
          {
            title: 'Articulación físico-digital y WebAR en navegador',
            body: 'Integración de MindAR.js (Image Tracking) con Three.js para reconocer marcadores físicos en árboles de la ciudad vinculados a la estructura habitable modular, renderizando modelos .glb de Blender con iluminación HDRI e indumentaria 3D intercambiable.',
          },
          {
            title: 'Ecosistema transmedia modular',
            body: 'Desarrollo de una cartografía vectorial interactiva de La Plata con niebla de exploración, traductor de glifos con audio sintetizado (Web Audio API), generador de postales tipo polaroid en Canvas 2D (1080×1920) y persistencia sincronizada con Firebase.',
          },
          {
            title: 'Transición y archivo post-evento',
            body: 'Reestructuración de la raíz del repositorio como bitácora del proceso y traslado de la app a /app, incorporando un modo de cierre que desactiva la cámara por defecto y permite desbloquear las 3 criaturas sin superposición de audio.',
          },
        ],
        gallerySlots: [
          'Clip en loop (10–15 s) del escaneo AR y vista companion 3D con cambio de indumentaria.',
          'Capturas del mapa vectorial de La Plata, el traductor de glifos y una postal polaroid exportada.',
          'Registro fotográfico de la estructura habitable y los marcadores urbanos.',
        ],
        outcome:
          'Consolidó una arquitectura modular en JavaScript puro optimizada para navegadores móviles y cubrió el ciclo completo de una obra situacional: desde la exhibición pública en vivo hasta su preservación documental en la web.',
      },
      en: {
        title: 'Hebra',
        shortSubtitle: 'Transmedia WebAR & installation',
        category: 'Transmedia Experience & WebAR',
        role: 'Lead Developer & Creative Tech',
        summary:
          'Browser-based mobile WebAR transmedia experience: 3D creature capture across physical markers, an interactive city map of La Plata, glyph translator, and post-event archive.',
        challenge:
        'Connect a physical urban installation in La Plata—including the design and assembly of a modular, demountable habitable structure and street-level pieces—with an accessible mobile experience requiring zero app downloads. After the live exhibition, the site also had to transition into a documentary archive without losing playable access.',
        decisions: [
          {
            title: 'Physical-digital bridge & zero-install WebAR',
            body: 'Paired MindAR.js image tracking with Three.js to detect physical markers on city trees linked to the modular habitable structure, rendering Blender .glb creatures with HDRI lighting and unlockable 3D outfits.',
          },
          {
            title: 'Modular transmedia ecosystem',
            body: 'Built an interactive vector map of La Plata with fog-of-war discovery, a glyph translator with synthesized Web Audio API feedback, a 1080×1920 Canvas 2D polaroid story exporter, and Firebase state sync.',
          },
          {
            title: 'Post-event archive architecture',
            body: 'Restructured the root as a project log/landing page and moved the interactive app to /app with an end-of-event mode that disables the camera by default and lets visitors unlock all three creatures cleanly.',
          },
        ],
        gallerySlots: [
          'Looping video clip (10–15 s) of mobile AR tracking and 3D companion outfit switching.',
          'Screenshots of the interactive La Plata vector map, glyph translator, and exported polaroid story.',
          'On-site photography of the demountable habitable structure and urban markers.',
        ],
        outcome:
          'Delivered a modular vanilla-JS architecture tuned for mobile browsers and handled the complete lifecycle of a site-specific work—from live public exhibition to long-term web archiving.',
      },
    },
  },
  {
    slug: 'portfolio-mile',
    index: '02',
    year: '2026',
    visualKind: 'mile',
    mediaSrc: '/media/mile/cover.webp',
    galleryMedia: [
      {
        src: '/media/mile/recorrido.mp4',
        poster: '/media/mile/recorrido-poster.webp',
        aspect: 'landscape',
        alt: {
          es: 'Recorrido fluido por Hero, Ficha Técnica, Editoriales y Campañas del portfolio de Milena Ruiz',
          en: 'Smooth walkthrough across Hero, Comp Sheet, Editorials, and Campaigns of Milena Ruiz’s portfolio',
        },
        caption: {
          es: 'Recorrido completo: Hero editorial, Ficha Técnica, Editoriales y Campañas.',
          en: 'Full walkthrough: editorial Hero, Comp Sheet, Editorials, and Campaigns.',
        },
      },
      {
        src: '/media/mile/editoriales.webp',
        aspect: 'landscape',
        alt: {
          es: 'Grilla de tres columnas de la sección Editoriales con series fotográficas curadas',
          en: 'Three-column Editorials grid featuring curated photography series',
        },
        caption: {
          es: 'Grilla editorial curada desde Sanity Studio con créditos y orden drag & drop.',
          en: 'Editorial grid curated via Sanity Studio with credits and drag-and-drop ordering.',
        },
      },
      {
        src: '/media/mile/lightbox.webp',
        aspect: 'landscape',
        alt: {
          es: 'Visor lightbox a pantalla completa de la serie Black & White con barra de miniaturas',
          en: 'Full-screen lightbox viewer of the Black & White series with bottom thumbnail strip',
        },
        caption: {
          es: 'Visor lightbox con navegación por teclado, contador y tira de miniaturas.',
          en: 'Lightbox viewer with keyboard navigation, counter, and bottom thumbnail scrubber.',
        },
      },
      {
        src: '/media/mile/mobile.webp',
        aspect: 'landscape',
        alt: {
          es: 'Vistas móviles del Hero, Ficha Técnica y sección Editoriales del portfolio',
          en: 'Mobile views of the Hero, Comp Sheet, and Editorials section',
        },
        caption: {
          es: 'Diseño mobile-first para enlaces directos de agencias: Hero, Ficha y Editoriales.',
          en: 'Mobile-first layout for casting links: Hero, Comp Sheet, and Editorials.',
        },
      },
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Motion',
      'Lenis',
      'Sanity Studio',
      'Zod',
    ],
    links: {
      live: 'https://milenaruiz.vercel.app/',
    },
    locales: {
      es: {
        title: 'Portfolio Editorial — Milena Ruiz',
        shortSubtitle: 'Web editorial & CMS',
        category: 'Web Editorial & CMS (Cliente)',
        role: 'Diseño y desarrollo end-to-end',
        summary:
          'Portfolio editorial de costo operativo cero para una modelo profesional, con microinteracciones suaves, panel autogestionable embebido y arquitectura endurecida desde el inicio.',
        challenge:
          'Construir una vidriera editorial rápida, elegante y optimizada para móvil —donde agencias y directores de casting suelen abrir enlaces desde Instagram o WhatsApp— que incluya Hero, Polaroids/Digitals, Ficha Técnica, Editoriales, Campañas y Bookings, permitiendo que la modelo reordene y actualice sus fotos con costo de infraestructura $0.',
        decisions: [
          {
            title: 'CMS embebido y curaduría visual (Sanity Studio)',
            body: 'Integración en /studio con listas ordenables por drag & drop, recorte inteligente mediante hotspot (para preservar encuadres de rostro en distintos formatos) y entrega automática de imágenes optimizadas por CDN.',
          },
          {
            title: 'Fluidez editorial (Motion + Lenis)',
            body: 'Scroll suave en escritorio (desactivado en dispositivos táctiles para conservar la respuesta nativa), transiciones limpias entre galerías y soporte para preferencias de movimiento reducido.',
          },
          {
            title: 'Seguridad y resiliencia por defecto',
            body: 'Separación estricta de variables públicas y secretos de servidor, cabeceras CSP diferenciadas para el sitio y /studio, revalidación bajo demanda firmada con HMAC y validación con Zod + protección anti-bot en bookings.',
          },
        ],
        gallerySlots: [
          'Video corto navegando la Home editorial, el hover en galerías y el visor lightbox.',
          'Capturas de la Ficha Técnica, sección Polaroids y vista responsive mobile.',
          'Captura del panel /studio mostrando el ordenamiento drag & drop y el editor hotspot.',
        ],
        outcome:
          'Demostró cómo combinar estética editorial de alta gama con una arquitectura mantenible y gratuita para clientes reales, respaldada por guías de seguridad y operación documentadas.',
      },
      en: {
        title: 'Editorial Portfolio — Milena Ruiz',
        shortSubtitle: 'Editorial web & CMS',
        category: 'Editorial Web & CMS (Client)',
        role: 'End-to-End Design & Development',
        summary:
          'Zero-operating-cost editorial portfolio for a fashion model featuring smooth microinteractions, an embedded self-managed CMS studio, and security-by-default architecture.',
        challenge:
          'Build a fast, mobile-first editorial showcase—frequently opened directly from Instagram or WhatsApp by casting directors—covering Hero, Polaroids/Digitals, Comp Sheet, Editorials, Campaigns, and Bookings, while allowing autonomous photo reordering at $0 recurring hosting cost.',
        decisions: [
          {
            title: 'Embedded self-service CMS (Sanity Studio)',
            body: 'Configured /studio with drag-and-drop document ordering, focal-point hotspot cropping across aspect ratios, and automatic CDN image optimization.',
          },
          {
            title: 'Editorial motion craft (Motion + Lenis)',
            body: 'Smooth scrolling on desktop (automatically bypassed on touch devices), fluid gallery transitions, and full prefers-reduced-motion compliance.',
          },
          {
            title: 'Security-by-default foundation',
            body: 'Strict client/server environment isolation, route-aware CSP headers, HMAC-signed on-demand revalidation webhooks, and Zod validation with anti-bot checks on the booking endpoint.',
          },
        ],
        gallerySlots: [
          'Short walkthrough clip of the editorial Home, gallery hovers, and lightbox view.',
          'Screenshots of the Comp Sheet, Polaroids section, and mobile viewport.',
          'Preview of /studio showing drag-and-drop ordering and hotspot crop configuration.',
        ],
        outcome:
          'Combined high-craft editorial presentation with a sustainable, zero-cost client handoff backed by explicit security and maintenance documentation.',
      },
    },
  },
  {
    slug: 'diagonalfit',
    index: '03',
    year: '2026',
    visualKind: 'diagonalfit',
    mediaSrc: '/media/diagonalfit/cover.webp',
    galleryMedia: [
      {
        src: '/media/diagonalfit/sesion.mp4',
        poster: '/media/diagonalfit/sesion-poster.webp',
        aspect: 'portrait',
        alt: {
          es: 'Video de la PWA del alumno durante una sesión activa de entrenamiento con carga de peso y repeticiones',
          en: 'Student PWA video during an active workout session logging weight and reps',
        },
        caption: {
          es: 'Sesión activa en /alumno: registro de peso, reps, notas del profe y timer en tiempo real.',
          en: 'Active workout in /alumno: weight/rep logging, coach notes, and live rest timer.',
        },
      },
      {
        src: '/media/diagonalfit/balance.mp4',
        poster: '/media/diagonalfit/balance-poster.webp',
        aspect: 'portrait',
        alt: {
          es: 'Video de la vista de progreso, mapa de estímulo y gráfico radar de balance muscular en /alumno',
          en: 'Video of progress tracking, stimulus map, and muscular balance radar chart in /alumno',
        },
        caption: {
          es: 'Progreso y balance muscular: volumen por grupo, racha y gráfico radar interactivo.',
          en: 'Progress & muscular balance: group volume, streak, and interactive radar chart.',
        },
      },
      {
        src: '/media/diagonalfit/salud.mp4',
        poster: '/media/diagonalfit/salud-poster.webp',
        aspect: 'portrait',
        alt: {
          es: 'Video del módulo Salud y Hábitos con registro de peso corporal y métricas de evolución',
          en: 'Video of the Health & Habits module with bodyweight logging and evolution metrics',
        },
        caption: {
          es: 'Salud y composición corporal: registro rápido desde el celular y evolución semanal.',
          en: 'Health & body composition: mobile-first logging and weekly evolution trends.',
        },
      },
    ],
    stack: [
      'Astro 5 (SSR)',
      'React Islands',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'Nanostores',
      'Zod',
    ],
    links: {
      live: 'https://diagonalfit.com/',
    },
    locales: {
      es: {
        title: 'DiagonalFit',
        shortSubtitle: 'Experiencia y portal de alumnos',
        category: 'Producto SaaS Web (Trabajo en equipo)',
        role: 'Diseño de interacción y desarrollo — Portal de Alumnos',
        summary:
          'Trabajo en equipo sobre una plataforma de gestión deportiva, enfocado en diseñar y pulir el portal de alumnos para que entrenar, registrar series y seguir el progreso desde el celular resulte simple y rápido.',
        challenge:
          'Dentro de una plataforma pensada para gimnasios y entrenadores, el portal del alumno (/alumno) debía sentirse ágil y claro en el uso real dentro del gimnasio —incluso con señal inestable—, evitando parpadeos, trabas o pérdida de datos al cargar peso y repeticiones.',
        decisions: [
          {
            title: 'Flujo ágil durante el entrenamiento',
            body: 'Revisión integral de la sección de alumnos para simplificar la carga de peso y repeticiones en plena sesión, ordenando la jerarquía visual, los modos de vista y la navegación entre ejercicios.',
          },
          {
            title: 'Carga inicial estable y sin parpadeos',
            body: 'Ajuste de la forma en que la aplicación recuerda el estado del alumno al abrir o recargar la pantalla, eliminando saltos visuales para que la interfaz responda de forma predecible desde el primer segundo.',
          },
          {
            title: 'Sincronización confiable con señal inestable',
            body: 'Mejora del guardado progresivo de series completadas cuando la conexión en el gimnasio va y viene, y simplificación de las cargas iniciales para que abrir una rutina sea más rápido en el celular.',
          },
        ],
        gallerySlots: [
          'Capturas mobile del Portal de Alumnos (/alumno) y la vista de sesión activa (modo guiado / planilla).',
          'Esquema del flujo de cola de sincronización offline → online y optimización de hidratación/batching.',
        ],
        outcome:
          'Sumó experiencia real trabajando en equipo sobre un producto vivo, haciéndome cargo de mejorar un área central para el usuario final: el seguimiento diario del entrenamiento en móvil.',
      },
      en: {
        title: 'DiagonalFit',
        shortSubtitle: 'Student portal & workout UX',
        category: 'Web SaaS Product (Team Project)',
        role: 'Interaction Design & Development — Student Portal',
        summary:
          'Collaborative work on a fitness management platform, focused on crafting and refining the Student Portal so logging sets, tracking workouts, and following progress on mobile feels fast and effortless.',
        challenge:
          'Inside a platform built for gyms and coaches, the Student Portal (/alumno) had to feel clear and responsive on real gym floors—even with spotty mobile reception—avoiding flickers, friction, or lost workout data while logging sets.',
        decisions: [
          {
            title: 'Frictionless in-workout flow',
            body: 'Audited and streamlined the student area to make logging weights and reps fast mid-session—clarifying visual hierarchy, guided vs. sheet views, and navigation across exercises.',
          },
          {
            title: 'Stable, flicker-free loading',
            body: 'Smoothed out how the app restores each student’s saved state on load, eliminating visual jumps so the interface feels calm and predictable from the very first tap.',
          },
          {
            title: 'Reliable sync on spotty connections',
            body: 'Strengthened how completed sets are saved and synced when gym Wi-Fi or mobile data drops, and streamlined initial data loading so opening a workout feels instant on mobile.',
          },
        ],
        gallerySlots: [
          'Mobile screenshots of the Student Portal (/alumno) and active session views (guided / sheet).',
          'Clean architecture diagram of the offline-to-online sync queue and SSR hydration/batching fixes.',
        ],
        outcome:
          'Strengthened collaborative work on a live product, focusing on a core user-facing experience: making daily mobile workout tracking clear, reliable, and effortless.',
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
