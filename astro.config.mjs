// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia `site` por tu dominio real antes de publicar.
export default defineConfig({
  site: 'https://verso-diario.netlify.app',
  integrations: [sitemap()],
});
