// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tortillaa.github.io',
  base: '/',
  trailingSlash: 'always',
  // La ficha de esta web se llamaba igual que el repo antiguo: los enlaces viejos siguen funcionando.
  redirects: {
    '/proyectos/portfolio-tortillaa/': '/proyectos/tortillaa-github-io/',
    '/en/projects/portfolio-tortillaa/': '/en/projects/tortillaa-github-io/',
  },
  // Las portadas de los proyectos viven en sus repos (`.github/assets/preview.png`) y se descargan al compilar.
  image: {
    domains: ['raw.githubusercontent.com'],
  },
  build: {
    // El CSS va dentro de cada HTML. GitHub Pages cachea el HTML 10 minutos y cada despliegue
    // borra los assets anteriores: con el CSS en un archivo aparte, un HTML cacheado pedía un
    // CSS con hash viejo (404) y la página se veía sin estilos.
    inlineStylesheets: 'always',
  },
});
