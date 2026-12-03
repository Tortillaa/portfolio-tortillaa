// @ts-check
import { defineConfig } from 'astro/config';

// PENDIENTE: cuando el repo se renombre a `tortillaa.github.io`,
// cambiar `base` a '/' (la web pasará a servirse desde la raíz).
export default defineConfig({
  site: 'https://tortillaa.github.io',
  base: '/portfolio-tortillaa',
  trailingSlash: 'always',
});
