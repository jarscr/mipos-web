// Datos comunes del sitio. Los precios salen de aquí: páginas, preguntas y datos estructurados usan los mismos.
export const CDN = 'https://cdn.mipos.co.cr/v5-web';
export const img = (ruta: string) => `${CDN}/img/${ruta}`;

const wa = (texto: string) => `https://wa.me/50672878285?text=${encodeURIComponent(texto)}`;
export const WA_DEMO = wa('Hola, quiero una demostración de miPOS.');
export const waPlan = (plan: string) => wa(`Hola, me interesa el plan ${plan} de miPOS.`);
export const waTexto = wa;

// Precios con IVA incluido, en colones. El anual es 12 meses por el precio de 10.
export const PLANES = [
  { nombre: 'Facto', corto: 'Facturar', para: 'Para profesionales independientes', precio: 3950, anual: 39500, icono: 'ui-receipt',
    limites: '1 sucursal · 1 usuario · sin caja',
    incluye: ['Factura electrónica 4.4 sin límite', 'Notas de crédito', 'Cuentas por cobrar', 'Cotizaciones'] },
  { nombre: 'Invoix', corto: 'Vender', para: 'Para un negocio con una caja', precio: 9950, anual: 99500, icono: 'ui-users',
    limites: '1 sucursal · hasta 2 cajas · 3 usuarios',
    nota: '¿Más sucursales? Pase a Brillio. Complemento WooCommerce o Shopify disponible.',
    incluye: ['Todo lo de Facto', 'Caja (POS) básica', 'Cobro en efectivo, tarjeta y SINPE', 'Cierre de caja por cajero', 'Apartados', 'Reporte D-150'] },
  { nombre: 'Brillio', corto: 'Administrar', para: 'Para tiendas con inventario, varias sucursales, bares y restaurantes', precio: 19950, anual: 199500,
    icono: 'ui-store', destacado: 'Recomendado',
    limites: '3 sucursales (principal + 2) · cajas y usuarios sin límite',
    sucursalAdicional: 9950, sucursalAdicionalAnual: 99500,
    incluye: ['Todo lo de Invoix', 'Inventario y variantes (talla y color)', 'Compras por XML', 'Mesas, comandas y reservas', 'Roles de usuario', 'Gastos'] },
];
export const BENEFICIO = 'Instalación y carga de productos incluida';

export const COMPLEMENTOS = [
  { nombre: 'Shopify', precio: 2950, moneda: 'CRC', url: '/shopify' },
  { nombre: 'WooCommerce', precio: 2950, moneda: 'CRC', url: '/integraciones' },
  { nombre: 'CRLoyalty', precio: 24950, moneda: 'CRC', url: '/precios#complementos' },
];

export const colones = (n: number) => '₡' + n.toLocaleString('en-US');
