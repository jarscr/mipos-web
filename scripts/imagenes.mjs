// Después del build: a cada <img> del CDN le pone width/height reales (sin saltos de diseño) y, si hay versión
// de 720 px, srcset + sizes para que el teléfono baje la liviana y la computadora la grande.
// Las medidas salen de src/data/imagenes.json (lo regenera scripts/imagenes-manifiesto.sh al agregar imágenes).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const CDN = 'https://cdn.mipos.co.cr/v5-web/img/';
const man = JSON.parse(readFileSync('src/data/imagenes.json', 'utf8'));
const html = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : []; });
// Ancho real de cada imagen en computadora (desde 1024 px); en teléfono y tablet ocupa casi todo el ancho.
// Con 100vw la computadora bajaba siempre la grande aunque la mostrara a 400 px.
const ancho = (tag, antes) => {
  const c = tag.match(/\sclass="([^"]+)"/)?.[1] ?? '';
  if (/testimonio__foto|shot-img/.test(c)) return '620px';
  if (/foto-equipo/.test(c)) return '540px';
  if (/articulo__img/.test(c)) return '700px';
  // la captura del hero de dos columnas; la del hero centrado llega a 880 px y usa la grande
  if (/shot__img/.test(c) && antes.lastIndexOf('hero--collage') > antes.lastIndexOf('</section>')) return '620px';
  return '100vw';
};
let n = 0;
for (const f of html('dist')) {
  const s = readFileSync(f, 'utf8');
  const t = s.replace(/<img\b[^>]*>/g, (tag, pos) => {
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src?.startsWith(CDN)) return tag;
    const m = man[src.slice(CDN.length)]; if (!m) return tag;
    let out = tag.replace(/\s(width|height)="[^"]*"/g, '');
    out = out.replace(/^<img/, `<img width="${m.w}" height="${m.h}"`);
    if (m.m && !/\ssrcset=/.test(out)) {
      const chico = src.replace(/(\.\w+)$/, '-720$1');
      out = out.replace(/^<img/, `<img srcset="${chico} 720w, ${src} ${m.w}w" sizes="(max-width: 1023px) 92vw, ${ancho(tag, s.slice(0, pos))}"`);
    }
    n++; return out;
  });
  if (t !== s) writeFileSync(f, t);
}
console.log(`imagenes: ${n} etiquetas con medidas`);
