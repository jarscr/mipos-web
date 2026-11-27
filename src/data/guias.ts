// Guías del centro de ayuda (/ayuda/<slug>). Pasos cortos y en usted; cada uno es lo que hace v5 hoy.
export type Guia = { slug: string; titulo: string; resumen: string; icono: string; img: string; alt: string; img2: string; alt2: string; pasos: { titulo: string; texto: string }[] };

export const GUIAS: Guia[] = [
  {
    slug: 'facturacion-electronica', titulo: 'Emitir su primera factura electrónica', icono: 'ui-receipt',
    resumen: 'Lo que debe tener listo antes de facturar y cómo saber si Hacienda aceptó el comprobante.',
    img: 'producto/factura-nueva-escritorio.webp', alt: 'La pantalla de nueva factura de miPOS',
    img2: 'producto/facturacion-escritorio.webp', alt2: 'La lista de facturas aceptadas por Hacienda',
    pasos: [
      { titulo: 'Configure la empresa emisora', texto: 'En Configuración › Empresas emisoras escriba la cédula, la actividad económica, el usuario y la clave de Hacienda, y suba la llave criptográfica (.p12) con su PIN.' },
      { titulo: 'Revise sus productos', texto: 'Cada producto necesita su CAByS y su tarifa de IVA; sin CAByS Hacienda rechaza el comprobante.' },
      { titulo: 'Emita la factura', texto: 'En Facturas › Nueva factura elija el cliente, agregue los productos y escoja contado o crédito. Para cliente sin cédula use tiquete.' },
      { titulo: 'Revise el estado', texto: 'En la lista de facturas verá si quedó aceptada, pendiente o rechazada, con el motivo. Al quedar aceptada se envía al correo del cliente.' },
    ],
  },
  {
    slug: 'punto-de-venta', titulo: 'Vender en la caja', icono: 'ui-store',
    resumen: 'Abrir la caja, cobrar una venta y cerrar el turno con el efectivo cuadrado.',
    img: 'producto/caja-escritorio.webp', alt: 'La caja de miPOS con una venta lista para cobrar',
    img2: 'producto/caja-tablet.webp', alt2: 'La caja de miPOS en una tablet',
    pasos: [
      { titulo: 'Abra la caja', texto: 'Al entrar a Caja escriba el dinero con el que inicia el turno y presione Abrir caja.' },
      { titulo: 'Agregue los productos', texto: 'Escanee el código de barras o presione F10 para buscar por nombre. Cambie la cantidad, el precio o el descuento en la línea.' },
      { titulo: 'Cobre', texto: 'Elija tiquete o factura, presione F9 y registre efectivo, tarjeta o SINPE. El comprobante sale para Hacienda.' },
      { titulo: 'Cierre el turno', texto: 'Con F7 cierre la caja: miPOS muestra lo esperado por medio de pago para que cuadre el efectivo.' },
    ],
  },
  {
    slug: 'inventario', titulo: 'Cargar y mantener el inventario', icono: 'ui-package',
    resumen: 'Importar los productos, contar la mercadería y ajustar las diferencias.',
    img: 'producto/inventario-escritorio.webp', alt: 'El inventario de miPOS con existencias por bodega',
    img2: 'producto/productos-escritorio.webp', alt2: 'La lista de productos con su existencia y su precio',
    pasos: [
      { titulo: 'Importe sus productos', texto: 'En Productos › Importar suba una hoja de Excel con código, nombre, CAByS, impuesto, precio y existencias.' },
      { titulo: 'Defina sus bodegas', texto: 'En Inventario › Bodegas cree una por sucursal o por lugar donde guarda mercadería.' },
      { titulo: 'Cuente la mercadería', texto: 'En Inventario › Conteos registre lo que hay en el estante; miPOS le muestra las diferencias.' },
      { titulo: 'Ajuste con su motivo', texto: 'Cada ajuste queda en Movimientos con quién lo hizo y por qué.' },
    ],
  },
  {
    slug: 'clientes-y-cobros', titulo: 'Clientes y cobros a crédito', icono: 'ui-users',
    resumen: 'Registrar al cliente con su cédula, venderle a crédito y cobrarle los abonos.',
    img: 'producto/cuentas-por-cobrar-escritorio.webp', alt: 'Las cuentas por cobrar de miPOS',
    img2: 'producto/clientes-escritorio.webp', alt2: 'La lista de clientes de miPOS',
    pasos: [
      { titulo: 'Registre al cliente', texto: 'En Clientes › Agregar escriba la cédula: miPOS trae de Hacienda el nombre y la actividad económica.' },
      { titulo: 'Venda a crédito', texto: 'En la factura elija la condición crédito y el plazo en días.' },
      { titulo: 'Siga los vencimientos', texto: 'En Cuentas por cobrar vea lo vencido por tramo y lo que vence esta semana.' },
      { titulo: 'Cobre el abono', texto: 'Presione Cobrar en la factura y registre el pago; el saldo se actualiza al momento.' },
    ],
  },
  {
    slug: 'integraciones', titulo: 'Conectar su tienda en línea', icono: 'ui-plug',
    resumen: 'Lo que necesita para facturar los pedidos de Shopify o WooCommerce con miPOS.',
    img: 'producto/configuracion-shopify.webp', alt: 'La configuración de Shopify en miPOS',
    img2: 'producto/facturacion-escritorio.webp', alt2: 'Los tiquetes de los pedidos, aceptados por Hacienda',
    pasos: [
      { titulo: 'Pida el complemento', texto: 'Escríbanos por WhatsApp: lo activamos en su instalación de miPOS.' },
      { titulo: 'Cree la app en su tienda', texto: 'En Shopify: Configuración › Apps y canales de venta › Desarrollar apps, con permiso para leer pedidos, clientes, ubicaciones y productos.' },
      { titulo: 'Configure miPOS', texto: 'En Configuración › Shopify pegue el token, elija la empresa emisora y qué hacer con los productos que no existen en miPOS.' },
      { titulo: 'Revise los pedidos', texto: 'La lista de pedidos muestra cuáles se facturaron y cuáles esperan que les asigne un producto.' },
    ],
  },
];

export const guia = (slug: string) => GUIAS.find((g) => g.slug === slug)!;
