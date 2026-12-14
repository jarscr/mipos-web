// Las seis páginas de producto (/producto/<slug>). Texto en usted; cada dato sale de lo que v5 hace hoy.
// Título, descripción y preguntas (también para Google) están en paginas.json con la clave producto-<slug>.
export type Funcion = { titulo: string; texto: string; icono: string };
export type Producto = {
  slug: string; nombre: string; linea: string; icono: string;
  h1: string; lead: string; heroImg: string; heroAlt: string;
  vista: { h2: string; gris: string; texto: string; img: string; alt: string };
  funciones: Funcion[]; plan: string; faqImg: string; faqAlt: string;
};

export const PRODUCTOS: Producto[] = [
  {
    slug: 'punto-de-venta', nombre: 'Punto de venta', linea: 'Cobra con escáner, tiquete o factura', icono: 'ui-store',
    h1: 'Punto de venta para mostrador y mesas',
    lead: 'Escanee o busque el producto, aplique el descuento y cobre en efectivo, tarjeta o SINPE. El tiquete sale para Hacienda y la venta rebaja el inventario.',
    heroImg: 'producto/caja-escritorio.webp', heroAlt: 'La caja de miPOS con una venta de cuatro productos y el total a cobrar',
    vista: { h2: 'La caja en la tablet.', gris: 'Cada producto, una tarjeta.', texto: 'En la tablet o el teléfono la venta se acomoda a la pantalla: cantidad con más y menos, precio y descuento a mano, y el total siempre a la vista.', img: 'producto/caja-tablet.webp', alt: 'La caja de miPOS en una tablet vertical con los productos como tarjetas' },
    funciones: [
      { titulo: 'Atajos de teclado', texto: 'F5 limpia, F9 cobra y F10 busca: la venta sigue sin soltar el escáner.', icono: 'ui-keyboard' },
      { titulo: 'Tiquete o factura', texto: 'Con cliente de contado sale tiquete; con cédula, factura electrónica a su nombre.', icono: 'ui-receipt' },
      { titulo: 'Apartados y abonos', texto: 'Aparte mercadería con un adelanto y reciba los abonos desde la misma caja.', icono: 'ui-wallet' },
      { titulo: 'Cierre de caja', texto: 'Al final del turno, el efectivo, la tarjeta y el SINPE cuadrados por cajero.', icono: 'ui-lock' },
    ],
    plan: 'Caja básica desde Invoix; con inventario, mesas y comandas en Brillio.',
    faqImg: 'producto/caja-movil.webp', faqAlt: 'La caja de miPOS en un teléfono',
  },
  {
    slug: 'facturacion-electronica', nombre: 'Facturación electrónica', linea: 'Comprobantes 4.4 enviados a Hacienda', icono: 'ui-receipt',
    h1: 'Facturación electrónica 4.4 para Costa Rica',
    lead: 'Facturas, tiquetes, notas de crédito y de débito, facturas de exportación y de compra en la versión 4.4. miPOS las envía a Hacienda y le dice si quedaron aceptadas.',
    heroImg: 'producto/facturacion-escritorio.webp', heroAlt: 'La lista de facturas y tiquetes, todos aceptados por Hacienda',
    vista: { h2: 'Una factura en un minuto.', gris: 'Cliente, productos y pago.', texto: 'Elija el cliente por nombre o cédula, agregue los productos con su CAByS e IVA, y escoja contado o crédito. El consecutivo y la clave los pone miPOS.', img: 'producto/factura-nueva-escritorio.webp', alt: 'La pantalla de nueva factura de miPOS con cliente, detalle, condiciones y totales' },
    funciones: [
      { titulo: 'Estado de Hacienda a la vista', texto: 'Aceptado, pendiente o rechazado en la lista, con el motivo cuando Hacienda lo devuelve.', icono: 'ui-landmark' },
      { titulo: 'Correo al cliente', texto: 'Al quedar aceptada, la factura llega al cliente con su PDF y su XML.', icono: 'ui-mail' },
      { titulo: 'Exoneraciones', texto: 'Registre la exoneración del cliente y miPOS la aplica a los productos que cubre.', icono: 'ui-badge-check' },
      { titulo: 'Recibos de pago', texto: 'Las ventas a crédito con IVA diferido llevan su recibo electrónico en cada abono.', icono: 'ui-wallet' },
    ],
    plan: 'Incluida en todos los planes, desde Facto.',
    faqImg: 'producto/caja-movil.webp', faqAlt: 'La caja de miPOS en un teléfono',
  },
  {
    slug: 'inventario', nombre: 'Inventario', linea: 'Existencias por sucursal al día', icono: 'ui-package',
    h1: 'Inventario por sucursal y bodega',
    lead: 'Cada venta y cada compra mueven las existencias. Vea cuánto hay en cada bodega, cuánto vale y qué necesita volver a pedir.',
    heroImg: 'producto/inventario-escritorio.webp', heroAlt: 'El inventario de miPOS con existencias por bodega y su valor',
    vista: { h2: 'Sus productos en una lista.', gris: 'Con su CAByS, IVA y precio.', texto: 'Busque por nombre o código, filtre por categoría y cambie el precio sin abrir la ficha. Los productos se importan desde Excel en un paso.', img: 'producto/productos-escritorio.webp', alt: 'La lista de productos con su categoría, existencias y precio' },
    funciones: [
      { titulo: 'Bodegas', texto: 'Existencias separadas por bodega y cada movimiento con su registro.', icono: 'ui-warehouse' },
      { titulo: 'Conteos y ajustes', texto: 'Cuente la mercadería y ajuste las diferencias dejando el motivo anotado.', icono: 'ui-clipboard-check' },
      { titulo: 'Tallas y colores', texto: 'Variantes y atributos para ropa y calzado, cada una con su existencia.', icono: 'ui-tag' },
      { titulo: 'Punto de reorden', texto: 'Marque el mínimo de cada producto y vea qué hay que volver a pedir.', icono: 'ui-bell' },
    ],
    plan: 'Incluido en Brillio.',
    faqImg: 'producto/caja-tablet.webp', faqAlt: 'La caja de miPOS en una tablet',
  },
  {
    slug: 'clientes-y-cuentas-por-cobrar', nombre: 'Clientes y cuentas por cobrar', linea: 'Saldos, abonos y estados de cuenta', icono: 'ui-users',
    h1: 'Clientes y cuentas por cobrar en orden',
    lead: 'Cada cliente con su cédula, su correo y su saldo. Vea qué está vencido, cobre abonos y envíe el estado de cuenta en un clic.',
    heroImg: 'producto/cuentas-por-cobrar-escritorio.webp', heroAlt: 'Las cuentas por cobrar de miPOS con lo vencido y lo que vence esta semana',
    vista: { h2: 'Su lista de clientes.', gris: 'Con cédula, correo y teléfono.', texto: 'Al escribir la cédula, miPOS consulta a Hacienda el nombre y la actividad del cliente para que la factura salga bien a la primera.', img: 'producto/clientes-escritorio.webp', alt: 'La lista de clientes de miPOS con identificación, correo y teléfono' },
    funciones: [
      { titulo: 'Vencimientos por tramo', texto: 'Lo vencido a 30, 60 y 90 días, y lo que vence en los próximos siete.', icono: 'ui-calendar' },
      { titulo: 'Abonos desde la caja', texto: 'Reciba el pago de una factura a crédito en efectivo, tarjeta o SINPE.', icono: 'ui-wallet' },
      { titulo: 'Estado de cuenta', texto: 'El detalle de facturas y abonos del cliente, listo para enviar.', icono: 'ui-file-text' },
      { titulo: 'Crédito por cliente', texto: 'Defina quién compra a crédito y con cuántos días de plazo.', icono: 'ui-credit-card' },
    ],
    plan: 'Incluido en todos los planes, desde Facto.',
    faqImg: 'producto/facturacion-escritorio.webp', faqAlt: 'La lista de facturas de miPOS con su condición de pago',
  },
  {
    slug: 'compras-y-proveedores', nombre: 'Compras y proveedores', linea: 'Facturas recibidas y cuentas por pagar', icono: 'ui-truck',
    h1: 'Compras, proveedores y cuentas por pagar',
    lead: 'Las facturas de sus proveedores llegan solas al buzón de miPOS. Acéptelas ante Hacienda, páselas al inventario y lleve lo que debe pagar.',
    heroImg: 'producto/recepcion-escritorio.webp', heroAlt: 'Las facturas recibidas de proveedores con su estado ante Hacienda y en inventario',
    vista: { h2: 'Factura de compra.', gris: 'Para el régimen simplificado.', texto: 'Cuando el proveedor no factura, emita usted la factura de compra. miPOS recuerda los productos de cada proveedor y repite la última compra con un clic.', img: 'producto/facturacompra-escritorio.webp', alt: 'La lista de facturas de compra emitidas, aceptadas por Hacienda' },
    funciones: [
      { titulo: 'Buzón de recepción', texto: 'Un correo propio de miPOS recibe el XML de cada proveedor y lo carga solo.', icono: 'ui-inbox' },
      { titulo: 'Aceptación ante Hacienda', texto: 'Acepte o rechace cada factura recibida, como pide Hacienda.', icono: 'ui-landmark' },
      { titulo: 'Directo al inventario', texto: 'Pase los productos de la factura a sus existencias sin digitarlos.', icono: 'ui-package' },
      { titulo: 'Cuentas por pagar', texto: 'Lo que debe a cada proveedor, con su vencimiento y sus pagos.', icono: 'ui-wallet' },
    ],
    plan: 'La recepción va en todos los planes; el inventario, en Brillio.',
    faqImg: 'producto/cuentas-por-pagar-escritorio.webp', faqAlt: 'Las cuentas por pagar de miPOS por proveedor',
  },
  {
    slug: 'reportes', nombre: 'Reportes', linea: 'Ventas, IVA, D-150 y cierres', icono: 'ui-chart-column',
    h1: 'Reportes de ventas, IVA y D-150',
    lead: 'Pida el reporte y siga trabajando: miPOS lo prepara en Excel y se lo deja en pantalla o se lo envía por correo, por empresa o por sucursal.',
    heroImg: 'producto/reportes-escritorio.webp', heroAlt: 'El catálogo de reportes de miPOS: cierres, ventas detalladas, IVA y D-150',
    vista: { h2: 'El resumen del día.', gris: 'En la compu o el teléfono.', texto: 'Ventas netas, comprobantes, ticket promedio, IVA, lo que está por cobrar y por pagar, y el tipo de cambio de Hacienda del día.', img: 'producto/inicio-hero.webp', alt: 'El resumen de ventas de miPOS con ventas netas, IVA y cuentas por cobrar' },
    funciones: [
      { titulo: 'Ventas detalladas', texto: 'Cada factura, tiquete y nota con su base y su IVA por tarifa.', icono: 'ui-file-spreadsheet' },
      { titulo: 'Declaración D-150', texto: 'Ventas y compras por tarifa, listas para llenar la declaración del IVA.', icono: 'ui-landmark' },
      { titulo: 'Inventario valorizado', texto: 'Lo que vale su mercadería, con la utilidad y la rotación de cada producto.', icono: 'ui-package' },
      { titulo: 'Control de ventas', texto: 'Notas de crédito, anulaciones y descuentos por vendedor, medio de pago y hora.', icono: 'ui-shield-check' },
    ],
    plan: 'Incluidos en todos los planes; los de inventario, en Brillio.',
    faqImg: 'producto/inicio-movil.webp', faqAlt: 'El resumen de ventas de miPOS en un teléfono',
  },
];

export const producto = (slug: string) => PRODUCTOS.find((p) => p.slug === slug)!;
