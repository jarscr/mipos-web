// Une el CSS del sitio en src/styles/todo.css para que Astro lo publique como UN archivo minificado con hash
// (caché de un año). Corre solo antes de dev y build. El orden es la cascada: fuentes, kit, marca, sitio.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const partes = [
  'public/fonts/fuentes.css',
  'public/kit/system.css', 'public/kit/ui/cards.css', 'public/kit/motion/motion.css', 'public/kit/layout/layout.css',
  'public/kit/icons/icon.css', 'public/kit/ui/base.css', 'public/kit/diagrams/diagram.css',
  'public/css/marca.css', 'public/css/sitio.css',
];
mkdirSync('src/styles', { recursive: true });
writeFileSync('src/styles/todo.css', '/* Generado por scripts/css.mjs; no editar. */\n' + partes.map((f) => `/* ${f} */\n` + readFileSync(f, 'utf8')).join('\n'));
console.log(`css: ${partes.length} archivos → src/styles/todo.css`);
