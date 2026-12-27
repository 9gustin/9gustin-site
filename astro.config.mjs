import { defineConfig } from 'astro/config';

export default defineConfig({
  // El fondo de los bloques de código es claro (global.css): la letra va oscura.
  markdown: { shikiConfig: { theme: 'github-light' } },
  site: 'https://9gustin.vercel.app',
});
