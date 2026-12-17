// Sitio comercial de miPOS: HTML estático para Cloudflare Pages. Imágenes y archivos pesados en cdn.mipos.co.cr/v5-web (Spaces).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod solo donde la fecha es real: los artículos (actualizado o fecha) y el índice del blog.
const campo = (md, n) => md.match(new RegExp(`^${n}: *"?([0-9-]{10})`, 'm'))?.[1];
const fechas = Object.fromEntries(readdirSync('src/blog').filter((f) => f.endsWith('.md')).map((f) => {
  const md = readFileSync(`src/blog/${f}`, 'utf8');
  return [`/blog/${f.replace(/\.md$/, '')}`, campo(md, 'actualizado') ?? campo(md, 'fecha')];
}));
fechas['/blog'] = Object.values(fechas).sort().at(-1);

export default defineConfig({
  site: 'https://www.mipos.co.cr',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [sitemap({ serialize: (i) => { const f = fechas[new URL(i.url).pathname]; return f ? { ...i, lastmod: f } : i; } })],
});
