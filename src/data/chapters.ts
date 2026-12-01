import type { Localized } from '../lib/i18n';

export type Tag = 'desarrollo' | 'datos' | 'ia';

export const tagLabels: Record<Tag, Localized> = {
  desarrollo: { es: 'Desarrollo', en: 'Development' },
  datos: { es: 'Datos', en: 'Data' },
  ia: { es: 'IA', en: 'AI' },
};

/** Capítulo de la trayectoria que corresponde a cada filtro de proyectos. */
export const tagChapter: Record<Tag, string> = { desarrollo: '02', datos: '03', ia: '04' };

export interface Chapter {
  num: string;
  title: Localized;
  period: Localized;
  place: Localized;
  text: Localized;
  bullets?: Localized[];
  /** Slugs de los proyectos que salieron de este capítulo. */
  projects?: string[];
  /** Muestra el hueco "En camino" cuando el capítulo aún no tiene repo. */
  soon?: boolean;
  present?: boolean;
}

export const chapters: Chapter[] = [
  {
    num: '00',
    title: { es: 'Origen', en: 'Origin' },
    period: { es: 'infancia', en: 'childhood' },
    place: { es: 'Scratch', en: 'Scratch' },
    text: {
      es: 'Desde pequeño tenía claro a qué me quería dedicar: empecé con juegos en Scratch y fui escalando, por eso me gusta estar al día con las tecnologías.',
      en: 'Ever since I was a kid I knew what I wanted to do: I started making games in Scratch and kept levelling up, which is why I like staying on top of new technology.',
    },
  },
  {
    num: '01',
    title: { es: 'Sistemas', en: 'Systems' },
    period: { es: 'grado medio', en: 'vocational degree' },
    place: { es: 'Sistemas Microinformáticos y Redes · Torre de Malla', en: 'IT Systems and Networks · Torre de Malla' },
    text: {
      es: 'La base: Windows, Linux, redes locales y hardware.',
      en: 'The foundation: Windows, Linux, local networks and hardware.',
    },
  },
  {
    num: '02',
    title: { es: 'Desarrollo', en: 'Development' },
    period: { es: 'grado superior', en: 'higher vocational degree' },
    place: {
      es: 'Desarrollo de Aplicaciones Multiplataforma · Escola del Treball',
      en: 'Cross-platform App Development · Escola del Treball',
    },
    text: {
      es: 'Estudié Desarrollo de Aplicaciones Multiplataforma con React y Java. Eso me dio una base lógica sólida sobre cómo se construye software.',
      en: 'I studied Cross-platform App Development with React and Java, which gave me a solid, logical grounding in how software is built.',
    },
    projects: ['portfolio-tortillaa'],
  },
  {
    num: '03',
    title: { es: 'Datos', en: 'Data' },
    period: { es: 'primer trabajo', en: 'first job' },
    place: { es: 'Data analyst intern · Foxize · Barcelona, híbrido', en: 'Data analyst intern · Foxize · Barcelona, hybrid' },
    text: {
      es: 'En las prácticas me pasé al análisis de datos. Ahora diseño procesos ETL que convierten datos en bruto en ideas claras para tomar decisiones.',
      en: 'During my internship I moved into data. I now design ETL processes that turn raw data into clear insights for decision-making.',
    },
    bullets: [
      { es: 'Diseño y ejecución de procesos ETL con Python y SQL', en: 'Designing and running ETL processes with Python and SQL' },
      {
        es: 'Optimización de flujos poco eficientes hacia pipelines ETL reutilizables',
        en: 'Turning inefficient workflows into reusable ETL pipelines',
      },
      { es: 'Bases técnicas para procesos de datos escalables y mantenibles', en: 'Technical foundations for scalable, maintainable data processes' },
    ],
    soon: true,
  },
  {
    num: '04',
    title: { es: 'IA', en: 'AI' },
    period: { es: 'máster', en: 'master’s' },
    place: {
      es: 'Máster FP en Inteligencia Artificial y Big Data · Monlau',
      en: 'Master’s in Artificial Intelligence and Big Data · Monlau',
    },
    text: {
      es: 'Matemáticas aplicadas al Big Data para entender cómo funcionan sus algoritmos, redes neuronales y una exploración de los modelos de IA actuales. El objetivo: conocer a fondo las herramientas que ofrecen los distintos proveedores de IA, porque en estas tecnologías siempre hay que estar a la última.',
      en: 'Mathematics applied to Big Data to understand how its algorithms work, neural networks and a hands-on look at today’s AI models. The goal: knowing the tools offered by the different AI providers inside out, because with these technologies you always have to stay on the cutting edge.',
    },
    projects: ['prz-factory'],
    present: true,
  },
];
