import type { Localized } from '../lib/i18n';
import type { Tag } from './chapters';

export type Glyph = 'kanban' | 'grid' | 'lines';

export interface ProjectMeta {
  slug: string;
  /** Nombre del repo en github.com/Tortillaa. */
  repo: string;
  tags: Tag[];
  /** Número del capítulo de la trayectoria al que pertenece. */
  chapter?: string;
  glyph: Glyph;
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
    chapter: '04',
    glyph: 'kanban',
    stack: 'Node.js ≥22 · ESM · 0 deps',
    summary: {
      es: 'Fábrica de software para agentes de código: tablero kanban local, agentes de un solo rol y merge gate.',
      en: 'A software factory for coding agents: a local kanban board, single-role agents and a merge gate.',
    },
    description: {
      es: 'Fábrica de software para agentes de código, con tablero kanban local, agentes de un solo rol (spec, build, review, merge) y merge gate. Corre en Orca, con Claude Code y Grok.',
      en: 'A software factory for coding agents: a local kanban board, single-role agents (spec, build, review, merge) and a merge gate. Runs in Orca, with Claude Code and Grok.',
    },
    facts: [
      { label: { es: 'Stack', en: 'Stack' }, value: 'Node.js ≥22 · ESM' },
      { label: { es: 'Dependencias', en: 'Dependencies' }, value: '0' },
      { label: { es: 'Licencia', en: 'License' }, value: 'MIT' },
    ],
    featured: true,
  },
  {
    slug: 'portfolio-tortillaa',
    repo: 'portfolio-tortillaa',
    tags: ['desarrollo'],
    chapter: '02',
    glyph: 'grid',
    stack: 'Astro · GitHub Pages',
    summary: {
      es: 'Esta web: diseñada desde cero, construida con Astro y publicada en GitHub Pages.',
      en: 'This site: designed from scratch, built with Astro and published on GitHub Pages.',
    },
    description: {
      es: 'Esta misma web: Astro sin framework en el cliente, animaciones en CSS, en español e inglés, y publicada en GitHub Pages.',
      en: 'This very site: Astro with no client-side framework, CSS animations, in Spanish and English, published on GitHub Pages.',
    },
    facts: [
      { label: { es: 'Stack', en: 'Stack' }, value: 'Astro · CSS' },
      { label: { es: 'Idiomas', en: 'Languages' }, value: 'ES · EN' },
      { label: { es: 'Hosting', en: 'Hosting' }, value: 'GitHub Pages' },
    ],
    featured: true,
  },
];
