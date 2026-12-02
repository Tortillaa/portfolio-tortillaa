export type Lang = 'es' | 'en';
export type PageId = 'home' | 'projects' | 'journey' | 'contact';
export type Localized<T = string> = Record<Lang, T>;

export const langs: Lang[] = ['es', 'en'];

const routes: Record<Lang, Record<PageId, string>> = {
  es: { home: '/', projects: '/proyectos/', journey: '/trayectoria/', contact: '/contacto/' },
  en: { home: '/en/', projects: '/en/projects/', journey: '/en/journey/', contact: '/en/contact/' },
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ruta absoluta dentro de la web, con el `base` de Astro delante. */
export const href = (path: string) => `${base}${path}`;
export const pageUrl = (lang: Lang, page: PageId) => href(routes[lang][page]);
export const projectUrl = (lang: Lang, slug: string) => href(`${routes[lang].projects}${slug}/`);
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

/** Texto en el idioma pedido: acepta un string (igual en los dos) o un objeto { es, en }. */
export const tr = (value: string | Localized, lang: Lang) => (typeof value === 'string' ? value : value[lang]);


export const ui = {
  es: {
    meta: {
      description: 'Aitor Pérez (Tortillaa) — Data Engineer y AI Engineer en Barcelona. Proyectos, trayectoria y contacto.',
    },
    nav: { home: 'Inicio', projects: 'Proyectos', journey: 'Trayectoria', contact: 'Contacto' },
    navLabel: 'Principal',
    menu: 'Menú',
    close: 'Cerrar',
    toggleLabel: 'Switch to English',
    skip: 'Saltar al contenido',
    brandDesc: 'Portfolio',
    now: 'Ahora',
    closeNow: 'Cerrar aviso',
    home: {
      title: 'Aitor Pérez · Data & AI Engineer',
      ctaProjects: 'Ver proyectos',
      ctaJourney: 'Mi trayectoria',
      featured: 'Proyectos destacados',
      seeAll: 'Ver todos',
      skillsTitle: 'Conocimientos e idiomas',
      stack: 'Tecnologías',
      languages: 'Idiomas',
      ctaTitle: '¿Colaboramos?',
      ctaText: 'La forma más rápida de hablar conmigo es LinkedIn.',
      ctaLinkedin: 'Escríbeme en LinkedIn',
      ctaMore: 'Más formas de contacto',
    },
    projects: {
      title: 'Proyectos · Aitor Pérez',
      eyebrow: 'Proyectos',
      heading: 'Todo lo que construyo',
      lead: 'Cada proyecto es un repositorio público en GitHub, con su código y su historia.',
      more: 'Hay más proyectos en camino.',
      github: 'Sigue mi actividad en GitHub',
    },
    project: {
      eyebrow: 'Proyecto',
      repo: 'Ver el repositorio en GitHub',
      why: 'Por qué lo hice',
      stage: 'Etapa',
      updated: 'Último cambio',
      back: 'Todos los proyectos',
      gallery: 'Imágenes del proyecto',
      prev: 'Imagen anterior',
      next: 'Imagen siguiente',
    },
    journey: {
      title: 'Trayectoria · Aitor Pérez',
      eyebrow: 'Trayectoria',
      heading: 'De Scratch a la IA',
      lead: 'Dos líneas que avanzan a la vez: lo que he estudiado y dónde he trabajado. Cada etapa enlaza a los repos que salieron de ella.',
      present: 'Presente',
      studies: 'Estudios',
      studiesSub: 'De Scratch al máster en IA.',
      work: 'Profesional',
      workSub: 'De auxiliar técnico a Data Engineer.',
      both: 'Estudios y trabajo',
      interests: 'Intereses',
      interestsSub: 'Lo que sigo de cerca, dentro y fuera del trabajo.',
    },
    contact: {
      title: 'Contacto · Aitor Pérez',
      eyebrow: 'Contacto',
      heading: 'Hablemos',
      lead: 'La forma más rápida de hablar conmigo es LinkedIn. Mi código está en GitHub.',
      openTo: 'Abierto a',
      location: 'Ubicación',
      languages: 'Idiomas',
      now: 'Ahora',
    },
    notFound: { title: 'Página no encontrada', text: 'Esta página no existe o se ha movido.', back: 'Volver al inicio' },
  },
  en: {
    meta: {
      description: 'Aitor Pérez (Tortillaa) — Data Engineer and AI Engineer in Barcelona. Projects, journey and contact.',
    },
    nav: { home: 'Home', projects: 'Projects', journey: 'Journey', contact: 'Contact' },
    navLabel: 'Main',
    menu: 'Menu',
    close: 'Close',
    toggleLabel: 'Cambiar a español',
    skip: 'Skip to content',
    brandDesc: 'Portfolio',
    now: 'Now',
    closeNow: 'Dismiss',
    home: {
      title: 'Aitor Pérez · Data & AI Engineer',
      ctaProjects: 'See projects',
      ctaJourney: 'My journey',
      featured: 'Featured projects',
      seeAll: 'See all',
      skillsTitle: 'Skills & languages',
      stack: 'Technologies',
      languages: 'Languages',
      ctaTitle: 'Let’s work together',
      ctaText: 'The quickest way to reach me is LinkedIn.',
      ctaLinkedin: 'Message me on LinkedIn',
      ctaMore: 'Other ways to reach me',
    },
    projects: {
      title: 'Projects · Aitor Pérez',
      eyebrow: 'Projects',
      heading: 'Everything I build',
      lead: 'Every project is a public GitHub repository, with its code and its history.',
      more: 'More projects are on the way.',
      github: 'Follow my activity on GitHub',
    },
    project: {
      eyebrow: 'Project',
      repo: 'View the repository on GitHub',
      why: 'Why I built it',
      stage: 'Stage',
      updated: 'Last change',
      back: 'All projects',
      gallery: 'Project images',
      prev: 'Previous image',
      next: 'Next image',
    },
    journey: {
      title: 'Journey · Aitor Pérez',
      eyebrow: 'Journey',
      heading: 'From Scratch to AI',
      lead: 'Two lines moving side by side: what I’ve studied and where I’ve worked. Each stage links to the repos that came out of it.',
      present: 'Present',
      studies: 'Education',
      studiesSub: 'From Scratch to a master’s in AI.',
      work: 'Work',
      workSub: 'From technical assistant to Data Engineer.',
      both: 'Education and work',
      interests: 'Interests',
      interestsSub: 'What I follow closely, at work and beyond.',
    },
    contact: {
      title: 'Contact · Aitor Pérez',
      eyebrow: 'Contact',
      heading: 'Let’s talk',
      lead: 'The quickest way to reach me is LinkedIn. My code lives on GitHub.',
      openTo: 'Open to',
      location: 'Location',
      languages: 'Languages',
      now: 'Now',
    },
    notFound: { title: 'Page not found', text: 'This page doesn’t exist or has moved.', back: 'Back to home' },
  },
} as const;
