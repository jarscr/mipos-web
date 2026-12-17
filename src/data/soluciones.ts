// Páginas por tipo de negocio (/soluciones/<slug>). Cada dato sale de lo que v5 hace hoy y de los planes de sitio.ts.
// Título, descripción y preguntas están en paginas.json con la clave solucion-<slug>.
import type { Funcion } from './productos';
export type Solucion = {
  slug: string; nombre: string; h1: string; lead: string; proof: string; img: string; alt: string;
  funcionesH2: string; funciones: Funcion[];
  diaH2: string; dia: { titulo: string; texto: string }[];
  plan: string; planTexto: string; testimonio?: string; faqImg: string; faqAlt: string;
  enlaces: [string, string][];
};

export const SOLUCIONES: Solucion[] = [
  {
    slug: 'tiendas', nombre: 'Tiendas y retail', h1: 'Punto de venta e inventario para tiendas',
    lead: 'Escanee, cobre y entregue el tiquete. Cada venta rebaja la existencia de la talla, el color y la bodega que corresponde.',
    proof: 'Para ropa, calzado, boutiques y comercios con inventario.',
    img: 'producto/productos-escritorio.webp', alt: 'La lista de productos de una tienda con su existencia y su precio',
    funcionesH2: 'Lo que una tienda usa cada día',
    funciones: [
      { titulo: 'Tallas y colores', texto: 'Cada variante tiene su propia existencia: sabe cuántas camisas M azules le quedan.', icono: 'ui-tag' },
      { titulo: 'Apartados con abonos', texto: 'Aparte la mercadería con un adelanto y reciba los abonos en la misma caja.', icono: 'ui-wallet' },
      { titulo: 'Inventario por bodega', texto: 'Existencias separadas por sucursal y bodega, con conteos, ajustes y punto de reorden.', icono: 'ui-warehouse' },
      { titulo: 'Compras por XML', texto: 'La factura del proveedor llega al buzón de miPOS y sus productos pasan al inventario sin digitarlos.', icono: 'ui-truck' },
    ],
    diaH2: 'Un día en la tienda con miPOS',
    dia: [
      { titulo: 'Abre la caja', texto: 'Cada cajero empieza con su fondo de efectivo.' },
      { titulo: 'Vende con el escáner', texto: 'Tiquete para el cliente de contado; factura si da su cédula.' },
      { titulo: 'Recibe mercadería', texto: 'Acepta la factura del proveedor y la pasa a existencias.' },
      { titulo: 'Cierra el turno', texto: 'Efectivo, tarjeta y SINPE cuadrados por cajero.' },
    ],
    plan: 'Brillio', planTexto: 'Trae inventario, variantes, compras por XML y 3 sucursales.', testimonio: 'Cindy Barquero Vargas',
    faqImg: 'producto/inventario-escritorio.webp', faqAlt: 'El inventario de miPOS con existencias por bodega',
    enlaces: [['Inventario por sucursal y bodega', '/producto/inventario'], ['Compras y proveedores', '/producto/compras-y-proveedores'], ['Facturar una tienda Shopify', '/shopify'], ['Facturar una tienda WooCommerce', '/woocommerce']],
  },
  {
    slug: 'cafeterias', nombre: 'Cafeterías', h1: 'Sistema de facturación para cafeterías',
    lead: 'El café para llevar se cobra en segundos y la mesa queda abierta hasta que pida la cuenta. El tiquete o la factura salen para Hacienda.',
    proof: 'Para mostrador, mesas o las dos cosas.',
    img: 'producto/mesas-escritorio.webp', alt: 'Las mesas de una cafetería en miPOS, por salón, terraza y barra',
    funcionesH2: 'Lo que una cafetería usa cada día',
    funciones: [
      { titulo: 'Mesas por salón', texto: 'Vea cuáles están ocupadas en el salón, la terraza y la barra.', icono: 'ui-store' },
      { titulo: 'Comandas impresas', texto: 'El pedido sale en la impresora de la barra o la cocina.', icono: 'ui-receipt' },
      { titulo: 'Cargo de servicio y reservas', texto: 'El cargo de servicio se suma cuando corresponde y las reservas quedan anotadas.', icono: 'ui-calendar' },
      { titulo: 'SINPE Móvil separado', texto: 'Cada pago queda con su medio, y el cierre separa SINPE, tarjeta y efectivo.', icono: 'ui-smartphone' },
    ],
    diaH2: 'Un día en la cafetería con miPOS',
    dia: [
      { titulo: 'Abre la caja', texto: 'Escribe el efectivo con el que empieza el turno.' },
      { titulo: 'Atiende la fila', texto: 'Tiquete con cliente de contado, sin pedir datos.' },
      { titulo: 'Sirve las mesas', texto: 'La comanda se imprime y la cuenta queda abierta.' },
      { titulo: 'Cierra el turno', texto: 'Compara lo esperado con lo que hay en la gaveta.' },
    ],
    plan: 'Brillio', planTexto: 'Trae mesas, comandas, reservas e inventario.', testimonio: 'Luis Zamora',
    faqImg: 'producto/caja-tablet.webp', faqAlt: 'La caja de miPOS en una tablet',
    enlaces: [['Qué debe tener un sistema para cafeterías', '/blog/sistema-de-facturacion-para-cafeterias'], ['Punto de venta', '/producto/punto-de-venta'], ['Tiquete o factura: cuándo usar cada uno', '/blog/tiquete-o-factura-electronica']],
  },
  {
    slug: 'profesionales', nombre: 'Profesionales independientes', h1: 'Factura electrónica para profesionales independientes',
    lead: 'Haga la factura desde el teléfono o la computadora, envíela al cliente y vea quién le debe. Sin caja ni inventario que no necesita.',
    proof: 'Para quien cobra servicios y factura por su cuenta.',
    img: 'producto/factura-nueva-escritorio.webp', alt: 'La pantalla de nueva factura de miPOS, con el cliente, los servicios y el pago',
    funcionesH2: 'Lo que un profesional usa cada mes',
    funciones: [
      { titulo: 'Facturas sin límite', texto: 'Factura electrónica 4.4 y notas de crédito, todas las que haga en el mes.', icono: 'ui-receipt' },
      { titulo: 'Cotizaciones', texto: 'Prepare la cotización en el mismo sistema con el que factura.', icono: 'ui-file-text' },
      { titulo: 'Cuentas por cobrar', texto: 'Lo vencido a 30, 60 y 90 días, los abonos y el estado de cuenta de cada cliente.', icono: 'ui-calendar' },
      { titulo: 'Datos desde Hacienda', texto: 'Escriba la cédula y miPOS consulta el nombre y la actividad del cliente.', icono: 'ui-landmark' },
    ],
    diaH2: 'De la cotización al pago',
    dia: [
      { titulo: 'Cotice', texto: 'Anote el servicio y el precio para su cliente.' },
      { titulo: 'Facture', texto: 'Elija el cliente, el servicio con su CAByS, y contado o crédito.' },
      { titulo: 'Envíe', texto: 'Al quedar aceptada, la factura llega al correo del cliente con PDF y XML.' },
      { titulo: 'Cobre', texto: 'Registre el pago y el saldo se actualiza.' },
    ],
    plan: 'Facto', planTexto: 'Un usuario, una sucursal y facturas sin límite.',
    faqImg: 'producto/cuentas-por-cobrar-escritorio.webp', faqAlt: 'Las cuentas por cobrar de miPOS con lo vencido y lo que vence esta semana',
    enlaces: [['Facturador gratuito de Hacienda o un sistema', '/blog/facturador-gratuito-de-hacienda-o-sistema-de-facturacion'], ['Clientes y cuentas por cobrar', '/producto/clientes-y-cuentas-por-cobrar'], ['Qué cambió en la factura 4.4', '/blog/factura-electronica-4-4-que-cambio']],
  },
];
