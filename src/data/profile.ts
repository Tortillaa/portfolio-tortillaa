import type { Localized } from '../lib/i18n';

// Fuente única de los datos personales. Para actualizar la web, se edita este archivo.
export const profile = {
  name: 'Aitor Pérez',
  nick: 'Tortillaa',
  city: 'Barcelona',
  cityShort: 'BCN',
  avatar: '/images/avatar.jpg',
  role: 'Data Engineer · AI Engineer',
  now: {
    main: 'Data analyst intern · Foxize',
    sub: { es: 'Máster en IA y Big Data · Monlau', en: 'Master’s in AI & Big Data · Monlau' } as Localized,
  },
  openTo: {
    es: 'Proyectos de automatización con IA y de datos, construidos con tecnologías nuevas.',
    en: 'AI automation and data projects, built with new technology.',
  } as Localized,
  links: {
    linkedin: { label: 'LinkedIn', handle: 'in/aitor-perez-2b070b2b1', url: 'https://www.linkedin.com/in/aitor-perez-2b070b2b1' },
    github: { label: 'GitHub', handle: '@Tortillaa', url: 'https://github.com/Tortillaa' },
  },
};

export const skills: { label: string | Localized; items: string | Localized }[] = [
  { label: { es: 'Lenguajes', en: 'Programming' }, items: 'Python · Java · JavaScript · TypeScript · SQL · HTML · CSS · XML' },
  { label: { es: 'Datos', en: 'Data' }, items: 'ETL · Python · SQL · MySQL · Parquet' },
  { label: { es: 'Frontend y móvil', en: 'Frontend & mobile' }, items: 'React · React Native' },
  { label: 'Backend / tools', items: 'Node.js · Docker · Git · GitHub · GitLab' },
  {
    label: { es: 'Sistemas', en: 'Systems' },
    items: { es: 'Windows · Linux · Redes locales · Hardware', en: 'Windows · Linux · Local networks · Hardware' },
  },
  { label: { es: 'Herramientas IA', en: 'AI tools' }, items: 'Claude Code · Cursor · Windsurf · GrokBot · Orca' },
  { label: { es: 'Intereses', en: 'Interests' }, items: { es: 'IA · Automatizaciones · Ciberseguridad', en: 'AI · Automation · Cybersecurity' } },
];

export const spokenLanguages: { name: Localized; level: string | Localized }[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Catalán', en: 'Catalan' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Inglés', en: 'English' }, level: 'First Certificate · Oxford School' },
];
