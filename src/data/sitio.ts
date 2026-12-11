// Datos comunes del sitio. Los precios salen de aquí: páginas, preguntas y datos estructurados usan los mismos.
export const CDN = 'https://cdn.mipos.co.cr/v5-web';
export const img = (ruta: string) => `${CDN}/img/${ruta}`;

const wa = (texto: string) => `https://wa.me/50672878285?text=${encodeURIComponent(texto)}`;
export const WA_DEMO = wa('Hola, quiero una demostración de miPOS.');
export const waPlan = (plan: string) => wa(`Hola, me interesa el plan ${plan} de miPOS.`);
export const waTexto = wa;

export const PLANES = [
  { nombre: 'Facto', para: 'Para profesionales independientes', precio: 3950, icono: 'ui-receipt',
    incluye: ['Documentos sin límite', 'Cuentas por cobrar', 'Seguimiento de pagos', 'Soporte por WhatsApp'] },
  { nombre: 'Invoix', para: 'Para empresas con varios usuarios', precio: 9950, icono: 'ui-users',
    incluye: ['Todo lo de Facto', 'Gestión de ventas avanzada', 'Reportes de estado de cuenta', 'Varios usuarios'] },
  { nombre: 'Brillio', para: 'Para tiendas y cafeterías', precio: 19950, localAdicional: 12000, icono: 'ui-store', destacado: 'Para vender en mostrador',
    incluye: ['Todo lo de Invoix', 'Punto de venta', 'Gestión de inventario', 'Impresión de tiquetes', 'Soporte prioritario'] },
];

export const COMPLEMENTOS = [
  { nombre: 'Shopify', precio: 2950, moneda: 'CRC', url: '/shopify' },
  { nombre: 'WooCommerce', precio: 2950, moneda: 'CRC', url: '/integraciones' },
  { nombre: 'CRLoyalty', precio: 24950, moneda: 'CRC', url: '/precios#complementos' },
];

export const colones = (n: number) => '₡' + n.toLocaleString('en-US');
