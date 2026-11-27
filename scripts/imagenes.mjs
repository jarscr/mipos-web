// Después del build: a cada <img> del CDN le pone width/height reales (sin saltos de diseño) y, si hay versión
// de 720 px, srcset + sizes para que el teléfono baje la liviana y la computadora la grande.
// Las medidas salen de src/data/imagenes.json (lo regenera scripts/imagenes-manifiesto.sh al agregar imágenes).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const CDN = 'https://cdn.mipos.co.cr/v5-web/img/';
const man = JSON.parse(readFileSync('src/data/imagenes.json', 'utf8'));
const html = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : []; });
let n = 0;
for (const f of html('dist')) {
  const s = readFileSync(f, 'utf8');
  const t = s.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src?.startsWith(CDN)) return tag;
    const m = man[src.slice(CDN.length)]; if (!m) return tag;
    let out = tag.replace(/\s(width|height)="[^"]*"/g, '');
    out = out.replace(/^<img/, `<img width="${m.w}" height="${m.h}"`);
    if (m.m && !/\ssrcset=/.test(out)) {
      const chico = src.replace(/(\.\w+)$/, '-720$1');
      out = out.replace(/^<img/, `<img srcset="${chico} 720w, ${src} ${m.w}w" sizes="(max-width: 639px) 92vw, 100vw"`);
    }
    n++; return out;
  });
  if (t !== s) writeFileSync(f, t);
}
console.log(`imagenes: ${n} etiquetas con medidas`);
