// /llms.txt y /llms-full.txt (llmstxt.org): resumen en Markdown para asistentes de IA (ChatGPT, Claude, Perplexity, Gemini).
// Todo sale de los mismos datos que las páginas: si cambia un precio o una pregunta, estos archivos cambian en el próximo build.
import paginas from './paginas.json';
import { PLANES, COMPLEMENTOS, BENEFICIO, colones } from './sitio';
import { PRODUCTOS } from './productos';
import { GUIAS } from './guias';
import { SOLUCIONES } from './soluciones';
import { ARTICULOS } from './blog';

const ORIGEN = 'https://www.mipos.co.cr';
type Faq = { name: string; acceptedAnswer: { text: string } };
const P = paginas as Record<string, { path: string; title: string; description: string; faqs?: Faq[] }>;
const url = (clave: string) => ORIGEN + P[clave].path;
const enlace = (clave: string, nombre?: string) => `- [${nombre ?? P[clave].title.split('|')[0].trim()}](${url(clave)}): ${P[clave].description}`;
const precio = (c: { precio: number; moneda: string }) => (c.moneda === 'USD' ? `$${c.precio}` : colones(c.precio));

const RESUMEN = `# miPOS

> miPOS es un sistema de facturación electrónica, punto de venta (caja) e inventario para comercios de Costa Rica. Emite tiquetes, facturas, notas de crédito y de débito, facturas de compra y de exportación en la versión 4.4 de Hacienda. Funciona en el navegador (computadora, tablet o teléfono). Planes desde ${colones(PLANES[0].precio)} al mes. Es un producto de JARS Costa Rica; lo opera 3-102-955154 Sociedad de Responsabilidad Limitada.

Datos clave:

- País: Costa Rica. Idioma: español. Moneda de los precios: colones (CRC), mensuales.
- Pensado para: tiendas y retail (ropa, calzado, boutiques), cafeterías, profesionales independientes y tiendas en línea (Shopify, WooCommerce).
- Comprobantes electrónicos versión 4.4 de Hacienda, con CAByS y tarifas de IVA.
- Varias sucursales y bodegas, cada una con su caja, su inventario y su consecutivo.
- Contacto y demostraciones: WhatsApp +506 7287-8285 (https://wa.me/50672878285). Sitio: ${ORIGEN}

## Planes

${PLANES.map((p) => `- **${p.nombre}** · ${p.corto} (${p.para.toLowerCase()}): ${colones(p.precio)} al mes o ${colones(p.anual)} al año, IVA incluido. ${p.limites}. Incluye: ${p.incluye.join(', ')}.${p.sucursalAdicional ? ` Sucursal adicional desde la cuarta: ${colones(p.sucursalAdicional)} al mes cada una.` : ''}`).join('\n')}
- ${BENEFICIO} en todos los planes. Pago anual: 12 meses por el precio de 10.
- Complementos mensuales, adicionales al plan: ${COMPLEMENTOS.map((c) => `${c.nombre} ${precio(c)}`).join(', ')}.
- Flexo API (para conectar un sistema propio): ₡2,95 por documento.
- Detalle y condiciones: ${url('precios')}
`;

const SECCIONES = `## Producto

${enlace('producto', 'El producto miPOS')}
${PRODUCTOS.map((p) => enlace('producto-' + p.slug, p.nombre)).join('\n')}

## Soluciones e integraciones

${enlace('soluciones', 'Soluciones por tipo de negocio')}
${enlace('integraciones', 'Integraciones')}
${SOLUCIONES.map((s) => enlace('solucion-' + s.slug, s.nombre)).join('\n')}
${enlace('shopify', 'miPOS para Shopify')}
${enlace('woocommerce', 'miPOS para WooCommerce')}
${enlace('api', 'API de factura electrónica')}

## Ayuda

${enlace('preguntas-frecuentes', 'Preguntas frecuentes')}
${GUIAS.map((g) => enlace('guia-' + g.slug, g.titulo)).join('\n')}
${enlace('contacto', 'Contacto y demostraciones')}
${enlace('nosotros', 'Quiénes somos')}

## Blog

${enlace('blog', 'Blog de miPOS')}
${ARTICULOS.map((a) => `- [${a.titulo}](${ORIGEN}/blog/${a.slug}): ${a.descripcion}`).join('\n')}

## Optional

- [Texto completo para IA](${ORIGEN}/llms-full.txt): funciones, preguntas frecuentes y guías en un solo archivo.
${enlace('terminos', 'Términos y condiciones')}
${enlace('privacidad', 'Política de privacidad')}
`;

export const llmsTxt = () => RESUMEN + '\n' + SECCIONES;


export function llmsFullTxt() {
  const vistas = new Set<string>();
  const todasLasFaqs = Object.keys(P)
    .flatMap((k) => P[k].faqs ?? [])
    .filter((f) => (vistas.has(f.name) ? false : (vistas.add(f.name), true)))
    .map((f) => `**${f.name}**\n${f.acceptedAnswer.text}`)
    .join('\n\n');
  const productos = PRODUCTOS.map((p) => `### ${p.nombre}

Fuente: ${url('producto-' + p.slug)}

${p.lead}

${p.funciones.map((f) => `- **${f.titulo}:** ${f.texto}`).join('\n')}

${p.plan}
`).join('\n');
  const guias = GUIAS.map((g) => `### ${g.titulo}

Fuente: ${url('guia-' + g.slug)}

${g.resumen}

${g.pasos.map((s, i) => `${i + 1}. **${s.titulo}.** ${s.texto}`).join('\n')}
${(g.secciones ?? []).map((s) => `\n**${s.titulo}**\n${[s.texto, ...(s.pasos ?? []).map((t, i) => `${i + 1}. ${t}`), ...(s.lista ?? []).map((t) => `- ${t}`)].filter(Boolean).join('\n')}\n`).join('')}${(g.errores ?? []).map(([m, q]) => `- «${m}» ${q}`).join('\n')}
`).join('\n');
  return `${RESUMEN}
## Funciones

${productos}
## Preguntas frecuentes

${todasLasFaqs}

## Guías

${guias}
## Artículos

${ARTICULOS.map((a) => `### ${a.titulo}\n\nFuente: ${ORIGEN}/blog/${a.slug} (${a.fecha})\n\n${a.texto.trim()}\n\n${a.faqs.map((f) => `**${f.p}**\n${f.r}`).join('\n\n')}\n`).join('\n')}
## Páginas

${SECCIONES.replace(/^## Optional[\s\S]*$/m, '').trim()}
`;
}


