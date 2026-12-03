// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tortillaa.github.io',
  base: '/',
  trailingSlash: 'always',
  build: {
    // El CSS va dentro de cada HTML. GitHub Pages cachea el HTML 10 minutos y cada despliegue
    // borra los assets anteriores: con el CSS en un archivo aparte, un HTML cacheado pedía un
    // CSS con hash viejo (404) y la página se veía sin estilos.
    inlineStylesheets: 'always',
  },
});
