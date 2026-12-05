import type { Localized } from '../lib/i18n';
import type { Tag } from './chapters';

/** Portada de los proyectos que aún no tienen capturas. */
export const defaultCover = '/images/projects/default.svg';

/** Una captura del proyecto: ruta dentro de `public/` y texto alternativo en los dos idiomas. */
export interface ProjectImage {
  src: string;
  alt: Localized;
}

export interface ProjectMeta {
  slug: string;
  /** Nombre del repo en github.com/Tortillaa. */
  repo: string;
  tags: Tag[];
  /** Etapa de la trayectoria de la que salió (id en `src/data/chapters.ts`). */
  stage?: string;
  /**
   * Capturas del proyecto (4:3), en `public/images/projects/<slug>/`.
   * La primera es la portada de la rejilla; en la ficha se ven todas en diapositivas.
   * Sin capturas se usa la portada del repo (`.github/assets/preview.png`) y, si no tiene, `defaultCover`.
   */
  images?: ProjectImage[];
  stack: string;
  /** Una línea para la casilla de la rejilla. */
  summary: Localized;
  /** El párrafo de la ficha. */
  description: Localized;
  facts: { label: Localized; value: string }[];
  why?: Localized;
  featured?: boolean;
}

// Proyectos con ficha propia. Un repo público con el topic `portfolio` que no esté aquí
// también aparece en la web, con su descripción de GitHub y una portada genérica.
export const projectMeta: ProjectMeta[] = [
  {
    slug: 'prz-factory',
    repo: 'prz-factory',
    tags: ['ia', 'desarrollo'],
    stage: 'master',
    stack: 'Node.js ≥22 · ESM · 0 deps',
    summary: {
      es: 'Meta-harness de uso personal para agentes de código, con un tablero kanban local sobre el que trabajan los agentes.',
      en: 'A personal meta-harness for coding agents, built around a local kanban board the agents work on.',
    },
    description: {
      es: 'Meta-harness de uso personal para agentes de código. Gira en torno a un tablero kanban local sobre el que trabajan los agentes, cada uno con un solo rol (spec, build, review, merge), y un merge gate que decide qué llega a main. Corre en Orca, con Claude Code y Grok.',
      en: 'A meta-harness for coding agents, for personal use. It is built around a local kanban board the agents work on, each with a single role (spec, build, review, merge), and a merge gate that decides what reaches main. Runs in Orca, with Claude Code and Grok.',
    },
    facts: [
      { label: { es: 'Stack', en: 'Stack' }, value: 'Node.js ≥22 · ESM' },
      { label: { es: 'Dependencias', en: 'Dependencies' }, value: '0' },
      { label: { es: 'Licencia', en: 'License' }, value: 'MIT' },
    ],
    featured: true,
  },
  {
    slug: 'tortillaa-github-io',
    repo: 'tortillaa.github.io',
    tags: ['desarrollo'],
    stage: 'desarrollo',
    stack: 'Astro · GitHub Pages',
    summary: {
      es: 'Esta web: diseñada desde cero, construida con Astro y publicada en GitHub Pages.',
      en: 'This site: designed from scratch, built with Astro and published on GitHub Pages.',
    },
    description: {
      es: 'Esta misma web: Astro sin framework en el cliente, en español e inglés, y publicada en GitHub Pages.',
      en: 'This very site: Astro with no client-side framework, in Spanish and English, published on GitHub Pages.',
    },
    facts: [
      { label: { es: 'Stack', en: 'Stack' }, value: 'Astro · CSS' },
      { label: { es: 'Idiomas', en: 'Languages' }, value: 'ES · EN' },
      { label: { es: 'Hosting', en: 'Hosting' }, value: 'GitHub Pages' },
    ],
    featured: true,
  },
  {
    slug: 'prz-skills',
    repo: 'prz-skills',
    tags: ['ia', 'desarrollo'],
    stage: 'master',
    stack: 'Agent Skills · Markdown',
    summary: {
      es: 'Colección personal de skills para agentes de código, encadenadas en un flujo que va de la idea a la revisión.',
      en: 'A personal collection of skills for coding agents, chained into a workflow that goes from the idea to the review.',
    },
    description: {
      es: 'Colección personal de skills para agentes en el formato abierto Agent Skills, así que funcionan en Cursor, Claude Code, Codex y otros. Las skills prz forman un flujo: initrepo fija la base del repo, y por cada funcionalidad grillme interroga la idea, plan la convierte en un plan, doc mantiene la documentación al día y review da un GO o NO GO con pruebas. Se pasan el trabajo con archivos markdown en la carpeta .prz/.',
      en: 'A personal collection of agent skills in the open Agent Skills format, so they work in Cursor, Claude Code, Codex and others. The prz skills form a workflow: initrepo sets up the base of the repo, and for each feature grillme questions the idea, plan turns it into a plan, doc keeps the documentation up to date and review gives a GO or NO GO with evidence. They hand work to each other through markdown files in the .prz/ folder.',
    },
    facts: [
      { label: { es: 'Formato', en: 'Format' }, value: 'Agent Skills' },
      { label: { es: 'Skills', en: 'Skills' }, value: '5' },
      { label: { es: 'Agentes', en: 'Agents' }, value: 'Cursor · Claude Code · Codex' },
      { label: { es: 'Licencia', en: 'License' }, value: 'MIT' },
    ],
  },
];
