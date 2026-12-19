// Títulos, descripciones y preguntas por página (antes App/Data/marketing.json del sitio PHP) y el JSON-LD.
import paginas from './paginas.json';
import { PLANES, COMPLEMENTOS, EMPRESA, PLUGIN_WOO } from './sitio';

const ORIGEN = 'https://www.mipos.co.cr';
export type Pagina = { path: string; title: string; description: string; faqs: any[] };
export const pagina = (clave: string): Pagina => (paginas as Record<string, Pagina>)[clave];

// Precio con su periodo (UN/CEFACT: MON = mes, ANN = año); sin esto, el mensual y el anual se leen como pago único.
const porPeriodo = (precio: number, moneda: string, unitCode: 'MON' | 'ANN') => ({ '@type': 'UnitPriceSpecification', price: String(precio), priceCurrency: moneda,
  unitCode, billingDuration: 1, valueAddedTaxIncluded: true });

// Sección intermedia de la ruta de navegación.
const SECCIONES: Record<string, string> = { '/producto': 'Producto', '/soluciones': 'Soluciones', '/ayuda': 'Ayuda', '/blog': 'Blog', '/integraciones': 'Integraciones' };
const DE_INTEGRACIONES = ['/shopify', '/woocommerce', '/api-factura-electronica'];
const seccion = (path: string) => (DE_INTEGRACIONES.includes(path) ? '/integraciones' : Object.keys(SECCIONES).find((s) => path.startsWith(s + '/')));

export function esquema(clave: string, propia?: Pagina, extra: any[] = []) {
  const p = propia ?? pagina(clave);
  const en = p.path === '/en' || p.path.startsWith('/en/');
  const grafo: any[] = [
    { '@type': 'Organization', '@id': ORIGEN + '/#organization', name: 'miPOS', legalName: EMPRESA.razonSocial, taxID: EMPRESA.cedula, url: ORIGEN + '/',
      description: 'Sistema de factura electrónica, punto de venta e inventario para negocios de Costa Rica.',
      email: EMPRESA.correo, address: { '@type': 'PostalAddress', addressRegion: EMPRESA.provincia, addressCountry: 'CR' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+50672878285', email: EMPRESA.correo, areaServed: 'CR', availableLanguage: 'es' },
      logo: 'https://cdn.mipos.co.cr/v5-web/img/brand/mipos-logo-2026.png', telephone: '+50672878285',
      sameAs: ['https://www.facebook.com/mipos.co.cr', 'https://www.instagram.com/mipos.co.cr/', 'https://www.tiktok.com/@jars.costa.rica'],
      areaServed: { '@type': 'Country', name: 'Costa Rica' } },
    { '@type': 'WebSite', '@id': ORIGEN + '/#website', name: 'miPOS', url: ORIGEN + '/', inLanguage: 'es-CR', publisher: { '@id': ORIGEN + '/#organization' } },
    { '@type': 'WebPage', '@id': ORIGEN + p.path + '#page', name: p.title, description: p.description, url: ORIGEN + p.path, inLanguage: en ? 'en' : 'es-CR',
      isPartOf: { '@id': ORIGEN + '/#website' } },
  ];
  if (p.path !== '/' && p.path !== '/en') {
    const s = en ? undefined : seccion(p.path);
    const ruta = [en ? ['Home', '/en'] : ['Inicio', '/'], ...(s ? [[SECCIONES[s], s]] : []), [p.title.split('|')[0].trim(), p.path]];
    grafo.push({ '@type': 'BreadcrumbList', itemListElement: ruta.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGEN + url })) });
  }
  if (p.faqs?.length) grafo.push({ '@type': 'FAQPage', mainEntity: p.faqs });
  if (['home', 'precios', 'shopify', 'woocommerce'].includes(clave)) {
    grafo.push({ '@type': 'SoftwareApplication', '@id': ORIGEN + '/#software', name: 'miPOS', applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web', url: ORIGEN + '/producto', sameAs: [PLUGIN_WOO], publisher: { '@id': ORIGEN + '/#organization' },
      description: 'Facturación electrónica, punto de venta e inventario para negocios de Costa Rica.',
      offers: [
        ...PLANES.map((pl) => ({ '@type': 'Offer', name: pl.nombre, price: String(pl.precio), priceCurrency: 'CRC', url: ORIGEN + '/precios',
          description: 'Precio mensual, IVA incluido.', priceSpecification: porPeriodo(pl.precio, 'CRC', 'MON') })),
        ...PLANES.map((pl) => ({ '@type': 'Offer', name: pl.nombre + ' (anual)', price: String(pl.anual), priceCurrency: 'CRC', url: ORIGEN + '/precios',
          description: 'Precio anual, IVA incluido: 12 meses por el precio de 10.', priceSpecification: porPeriodo(pl.anual, 'CRC', 'ANN') })),
        ...PLANES.filter((pl) => pl.sucursalAdicional).map((pl) => ({ '@type': 'Offer', name: pl.nombre + ': sucursal adicional', price: String(pl.sucursalAdicional), priceCurrency: 'CRC',
          url: ORIGEN + '/precios', description: 'Precio mensual por cada sucursal desde la cuarta, IVA incluido.', priceSpecification: porPeriodo(pl.sucursalAdicional!, 'CRC', 'MON') })),
        ...COMPLEMENTOS.map((c) => ({ '@type': 'Offer', name: 'Complemento ' + c.nombre, price: String(c.precio), priceCurrency: c.moneda,
          url: ORIGEN + c.url, description: 'Precio mensual publicado, adicional al plan.', priceSpecification: porPeriodo(c.precio, c.moneda, 'MON') })),
      ] });
  }
  grafo.push(...extra);
  return { '@context': 'https://schema.org', '@graph': grafo };
}
