// Sitio comercial de miPOS: HTML estático para Cloudflare Pages. Imágenes y archivos pesados en cdn.mipos.co.cr/v5-web (Spaces).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.mipos.co.cr',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [sitemap()],
});
