// Títulos, descripciones y preguntas por página (antes App/Data/marketing.json del sitio PHP) y el JSON-LD.
import paginas from './paginas.json';
import { PLANES, COMPLEMENTOS } from './sitio';

const ORIGEN = 'https://www.mipos.co.cr';
export type Pagina = { path: string; title: string; description: string; faqs: any[] };
export const pagina = (clave: string): Pagina => (paginas as Record<string, Pagina>)[clave];

export function esquema(clave: string, propia?: Pagina, extra: any[] = []) {
  const p = propia ?? pagina(clave);
  const grafo: any[] = [
    { '@type': 'Organization', '@id': ORIGEN + '/#organization', name: 'miPOS', url: ORIGEN + '/',
      logo: 'https://cdn.mipos.co.cr/v5-web/img/brand/mipos-logo-2026.png', telephone: '+50672878285',
      sameAs: ['https://www.facebook.com/mipos.co.cr', 'https://www.instagram.com/mipos.co.cr/', 'https://www.tiktok.com/@jars.costa.rica'],
      areaServed: { '@type': 'Country', name: 'Costa Rica' } },
    { '@type': 'WebSite', '@id': ORIGEN + '/#website', name: 'miPOS', url: ORIGEN + '/', inLanguage: 'es-CR', publisher: { '@id': ORIGEN + '/#organization' } },
    { '@type': 'WebPage', '@id': ORIGEN + p.path + '#page', name: p.title, description: p.description, url: ORIGEN + p.path, inLanguage: 'es-CR',
      isPartOf: { '@id': ORIGEN + '/#website' } },
  ];
  if (p.path !== '/') {
    grafo.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: ORIGEN + '/' },
      { '@type': 'ListItem', position: 2, name: p.title.split('|')[0].trim(), item: ORIGEN + p.path } ] });
  }
  if (p.faqs?.length) grafo.push({ '@type': 'FAQPage', mainEntity: p.faqs });
  if (['home', 'precios', 'shopify'].includes(clave)) {
    grafo.push({ '@type': 'SoftwareApplication', '@id': ORIGEN + '/#software', name: 'miPOS', applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web', url: ORIGEN + '/producto', publisher: { '@id': ORIGEN + '/#organization' },
      description: 'Facturación electrónica, punto de venta e inventario para negocios de Costa Rica.',
      offers: [
        ...PLANES.map((pl) => ({ '@type': 'Offer', name: pl.nombre, price: String(pl.precio), priceCurrency: 'CRC', url: ORIGEN + '/precios',
          description: 'Precio mensual, IVA incluido.' })),
        ...PLANES.map((pl) => ({ '@type': 'Offer', name: pl.nombre + ' (anual)', price: String(pl.anual), priceCurrency: 'CRC', url: ORIGEN + '/precios',
          description: 'Precio anual, IVA incluido: 12 meses por el precio de 10.' })),
        ...PLANES.filter((pl) => pl.sucursalAdicional).map((pl) => ({ '@type': 'Offer', name: pl.nombre + ': sucursal adicional', price: String(pl.sucursalAdicional), priceCurrency: 'CRC',
          url: ORIGEN + '/precios', description: 'Precio mensual por cada sucursal desde la cuarta, IVA incluido.' })),
        ...COMPLEMENTOS.map((c) => ({ '@type': 'Offer', name: 'Complemento ' + c.nombre, price: String(c.precio), priceCurrency: c.moneda,
          url: ORIGEN + c.url, description: 'Precio mensual publicado, adicional al plan.' })),
      ] });
  }
  grafo.push(...extra);
  return { '@context': 'https://schema.org', '@graph': grafo };
}
