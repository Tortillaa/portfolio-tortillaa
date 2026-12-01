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
    nav: { home: 'Home', projects: 'Proyectos', journey: 'Trayectoria', contact: 'Contacto' },
    navLabel: 'Principal',
    menu: 'Menú',
    close: 'Cerrar',
    toggleLabel: 'Switch to English',
    skip: 'Saltar al contenido',
    home: {
      title: 'Aitor Pérez · Data & AI Engineer',
      now: 'AHORA',
      featured: 'Proyectos destacados',
      seeAll: 'Ver todos',
      view: 'Ver',
      skillsTitle: 'Skills e idiomas',
      stack: 'Stack',
      languages: 'Idiomas',
      stats: { projects: 'Proyectos', languages: 'Idiomas', base: 'Base' },
      ctaTitle: '¿Colaboramos?',
      ctaLinkedin: 'Escríbeme en LinkedIn',
      ctaMore: 'Más formas de contacto',
    },
    projects: {
      title: 'Proyectos · Aitor Pérez',
      eyebrow: 'Proyectos',
      lines: ['Todo lo que construyo,', 'cada uno es un repo público.'],
      filterLabel: 'Filtrar por capítulo',
      all: 'Todo',
      soonCover: 'Próximo repo',
      soonName: 'En camino',
      soonNote: 'Aparece al publicarlo',
      comingSoon: 'PRÓXIMAMENTE',
      onTheWay: 'En camino',
      appears: 'Aparece aquí al publicarlo',
      firstRepo: { desarrollo: 'Primer repo de desarrollo', datos: 'Primer repo de datos', ia: 'Primer repo de IA' },
    },
    project: {
      eyebrow: 'Proyecto',
      repo: 'Ver repo en GitHub',
      why: 'Por qué lo hice',
      chapter: 'Capítulo',
      updated: 'Último cambio',
      back: 'Todos los proyectos',
      next: 'Siguiente',
    },
    journey: {
      title: 'Trayectoria · Aitor Pérez',
      eyebrow: 'Trayectoria',
      lines: ['Empecé con juegos en Scratch y fui escalando:', 'sistemas, desarrollo, datos y ahora IA.', 'Cada capítulo enlaza a los repos que salieron de él.'],
      present: 'PRESENTE',
    },
    contact: {
      title: 'Contacto · Aitor Pérez',
      eyebrow: 'Contacto',
      heading: '¿Colaboramos?',
      intro: 'La forma más rápida de hablar conmigo es LinkedIn. Mi código está en GitHub.',
      openTo: 'ABIERTO A',
      location: 'Ubicación',
      languages: 'Idiomas',
      now: 'Ahora',
    },
    notFound: { title: 'Página no encontrada', text: 'Esta página no existe o se ha movido.', back: 'Volver a Home' },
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
    home: {
      title: 'Aitor Pérez · Data & AI Engineer',
      now: 'NOW',
      featured: 'Featured projects',
      seeAll: 'See all',
      view: 'View',
      skillsTitle: 'Skills & languages',
      stack: 'Stack',
      languages: 'Languages',
      stats: { projects: 'Projects', languages: 'Languages', base: 'Based in' },
      ctaTitle: 'Let’s work together',
      ctaLinkedin: 'Message me on LinkedIn',
      ctaMore: 'Other ways to reach me',
    },
    projects: {
      title: 'Projects · Aitor Pérez',
      eyebrow: 'Projects',
      lines: ['Everything I build,', 'each one a public repo.'],
      filterLabel: 'Filter by chapter',
      all: 'All',
      soonCover: 'Next repo',
      soonName: 'Coming up',
      soonNote: 'Shows up once published',
      comingSoon: 'COMING SOON',
      onTheWay: 'On its way',
      appears: 'Shows up here once published',
      firstRepo: { desarrollo: 'First development repo', datos: 'First data repo', ia: 'First AI repo' },
    },
    project: {
      eyebrow: 'Project',
      repo: 'View repo on GitHub',
      why: 'Why I built it',
      chapter: 'Chapter',
      updated: 'Last change',
      back: 'All projects',
      next: 'Next',
    },
    journey: {
      title: 'Journey · Aitor Pérez',
      eyebrow: 'Journey',
      lines: ['I started making games in Scratch and kept levelling up:', 'systems, development, data and now AI.', 'Each chapter links to the repos that came out of it.'],
      present: 'PRESENT',
    },
    contact: {
      title: 'Contact · Aitor Pérez',
      eyebrow: 'Contact',
      heading: 'Let’s work together',
      intro: 'The quickest way to reach me is LinkedIn. My code lives on GitHub.',
      openTo: 'OPEN TO',
      location: 'Location',
      languages: 'Languages',
      now: 'Now',
    },
    notFound: { title: 'Page not found', text: 'This page doesn’t exist or has moved.', back: 'Back to Home' },
  },
} as const;
