# Contenido del portfolio — snapshot pre-rediseño

Copia de todo lo que mostraba la web antes del rediseño total (rama `main`, commit `77795cb`, 2026-12-01). Esta rama solo contiene este contenido: el código de la web sigue en `main`.

| Archivo | Qué es |
| --- | --- |
| [`portfolio.json`](portfolio.json) | Todo el contenido estructurado, listo para alimentar la nueva web |
| `README.md` (este) | El mismo contenido en texto legible + notas del diseño anterior |
| [`assets/`](assets) | Avatar, logo y favicons usados en la versión actual |

---

## Perfil

- **Nombre:** Aitor Pérez (alias *Tortillaa*)
- **Ubicación:** Barcelona
- **Foto:** `assets/avatar.jpg`
- **Titular:** Desarrollador de aplicaciones multiplataforma y data analyst en Barcelona. Uniendo software y análisis de datos para crear tecnología útil.

## Sobre mí

Me llamo Aitor, soy programador y analista de datos, y vivo en Barcelona. Desde pequeño tenía claro a qué me quería dedicar: empecé con juegos en Scratch y fui escalando, por eso me gusta estar al día con las tecnologías.

### Mi trayectoria

- **Desarrollo:** Estudié Desarrollo de Aplicaciones Multiplataforma con React y Java. Eso me dio una base lógica sólida sobre cómo se construye software.
- **Datos:** En las prácticas me pasé al análisis de datos. Ahora diseño procesos ETL que convierten datos en bruto en ideas claras para tomar decisiones.

## Experiencia

### Data analyst intern — Foxize
Contrato de prácticas · Ene. 2026 – actualidad · Barcelona · híbrido

- Diseño y ejecución de procesos ETL con Python y SQL
- Optimización de flujos poco eficientes hacia pipelines ETL reutilizables
- Bases técnicas para procesos de datos escalables y mantenibles

## Formación

| Título | Centro | Periodo |
| --- | --- | --- |
| Máster FP en Inteligencia Artificial y Big Data | Monlau Formación Profesional | sept 2026 – actualidad (en curso) |
| Grado superior: Desarrollo de Aplicaciones Multiplataforma | Escola del Treball | sept 2024 – jun 2026 |
| Grado medio: Sistemas Microinformáticos y Redes | Torre de Malla | — |
| Certificación Oracle + Alura (62 h) | JavaScript, HTML & CSS, UI Design | — |

## Skills

| Grupo | Items |
| --- | --- |
| Lenguajes | Java, JavaScript, Python, HTML5, CSS3, XML, SQL |
| Backend / tools | Node.js, Docker, Git, GitHub, GitLab |
| Frontend | React |
| Sistemas | Windows, Linux, Redes locales, Hardware |
| Datos | ETL, Python, SQL |
| Herramientas IA | Cursor, GrokBot, Windsurf |

**Idiomas:** Español (nativo), Catalán (nativo), Inglés (First Certificate)
**Intereses:** IA, Ciberseguridad

> En la web anterior, Idiomas e Interés eran dos grupos más dentro de Skills; en el JSON van separados (`languages`, `interests`).

## Proyectos

1. **Portfolio web** — React + Vite + Three.js. Deploy en GitHub Pages.
   <https://tortillaa.github.io/portfolio-tortillaa/>
2. **prz-factory** — Fábrica de software para agentes de código, con tablero kanban local, agentes de un solo rol (spec, build, review, merge) y merge gate. Node.js (≥22), ESM, 0 dependencias, MIT. Corre en Orca, con Claude Code y Grok.
   <https://github.com/Tortillaa/prz-factory>
3. **Coming soon** — Nuevo proyecto en camino. *(placeholder)*

## Contacto

**CTA:** ¿Colaboramos?

- LinkedIn (enlace principal): <https://www.linkedin.com/in/aitor-perez-2b070b2b1>
- GitHub: <https://github.com/Tortillaa>

**Footer:** `© {año actual} Aitor Pérez` + enlaces de contacto.

---

## Referencia: diseño anterior

Por si se quiere conservar algo del look actual.

- **Stack:** React 19 + Vite 7, Three.js (fondo animado), CSS Grid. Deploy con `gh-pages` en `/portfolio-tortillaa/`.
- **Fondo:** shader `ColorBends` (Three.js) con colores `#1466c3`, `#4898e8`, `#c0d9f7`; `speed 0.4`, `scale 1.5`, `frequency 1.7`, `warpStrength 1.1`, `noise 0.05`. Encima, capa negra al 45 % con `blur(18px)`.
- **Layout:** bento grid de 12 columnas, `max-width 1200px`, celdas de cristal (glassmorphism) con borde sutil y radio 16 px.
  - Fila 1: Intro (foto + nombre + titular, 8 col) · Contacto (4 col)
  - Sobre mí (12) · Skills (12)
  - Proyectos (6 + 6 + 6)
  - Experiencia (6) · Formación (6)
- **Tipografía:** Inter 400/500/600/700 (Google Fonts). Labels en mayúsculas 11 px con tracking.
- **Tokens de color:**

  ```css
  --text-primary: rgba(255,255,255,.92);
  --text-secondary: rgba(255,255,255,.62);
  --text-muted: rgba(255,255,255,.42);
  --glass-elevated: rgba(255,255,255,.08);
  --glass-quiet: rgba(255,255,255,.05);
  --glass-border: rgba(255,255,255,.12);
  --cta-fill: rgba(72,152,232,.28);
  --cta-border: rgba(192,217,247,.45);
  body background: #0d0d0d;
  ```
