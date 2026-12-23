// Guías del centro de ayuda (/ayuda/<slug>). Cuatro pasos cortos y, debajo, el detalle. Cada paso es lo que hace v5 hoy.
export type Guia = { slug: string; titulo: string; resumen: string; icono: string; img: string; alt: string; img2: string; alt2: string; pasos: { titulo: string; texto: string }[];
  video?: string; // tutorial en YouTube
  secciones?: Seccion[]; // detalle: sale del manual de soporte (knowledge/soporte-mipos.md), revisado contra v5
  errores?: [string, string][]; // mensaje que muestra miPOS → qué hacer
};
export type Seccion = { titulo: string; texto?: string; pasos?: string[]; lista?: string[] };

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
    video: "https://www.youtube.com/watch?v=VD5d6B1LfT0",
    secciones: [
      {"titulo": "Hacer una factura paso a paso", "pasos": ["Entre a Facturas y presione «Nueva factura».", "En «Documento» elija factura electrónica, tiquete o exportación.", "En «Cliente» busque por nombre o cédula, o presione «Nuevo cliente».", "Agregue los productos con «Buscar producto» y ajuste la cantidad, el precio y el descuento.", "En «Condiciones» elija contado o crédito. Si es crédito, escriba el plazo en días.", "En «Pago» elija «Pagar ahora» o «Queda pendiente».", "Presione «Emitir factura». Si todavía no está lista, use «Guardar borrador»."]},
      {"titulo": "Descargar el PDF y el XML", "pasos": ["Abra el comprobante en Facturas.", "Presione «Descargar».", "Elija «PDF», «XML firmado» o «Respuesta de Hacienda»."]},
      {"titulo": "Qué significa cada estado", "lista": ["Aceptado: Hacienda lo recibió y es válido. En ese momento sale el correo al cliente.", "Pendiente: ya se envió y Hacienda no ha respondido. Normalmente tarda segundos o pocos minutos. No haga otro comprobante por la misma venta.", "Rechazado: no tiene validez. Hay que corregir el dato y emitir uno nuevo.", "Borrador: todavía no se ha enviado."]},
    ],
    errores: [
      ["La factura electrónica necesita un cliente con cédula.", "Elija un cliente con cédula o cambie el documento a tiquete."],
      ["Estos productos no tienen código CAByS y Hacienda los rechazaría.", "Complete el CAByS en la ficha del producto o guarde la factura como borrador."],
      ["El pago no cubre el total.", "Complete el pago o marque «Queda pendiente»."],
      ["Para vender a crédito elija el cliente.", "Las ventas a crédito siempre llevan un cliente registrado."],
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
      { titulo: 'Cobre', texto: 'Elija tiquete o factura, presione F9 y elija Efectivo, Tarjeta, SINPE o Combinado. El comprobante sale para Hacienda.' },
      { titulo: 'Cierre el turno', texto: 'Con F7 cierre la caja: miPOS muestra lo esperado por medio de pago para que cuadre el efectivo.' },
    ],
    video: "https://www.youtube.com/watch?v=ncxXF82fxBA",
    secciones: [
      {"titulo": "Cobrar con varias formas de pago", "texto": "Al presionar «Cobrar», elija «Combinado» y escriba el monto de cada medio: efectivo, dólares, tarjeta y SINPE o transferencia. «Resto» pone lo que falta. El vuelto solo sale del efectivo, así que la tarjeta y el SINPE no pueden pasar del total."},
      {"titulo": "Teclas rápidas de la caja", "lista": ["F3: deja la venta en espera para atender a otro cliente.", "F4: registra un retiro o un ingreso de efectivo.", "F5: limpia la venta.", "F7: abre el cierre de caja.", "F8: reimprime.", "F9: abre el cobro y lo confirma.", "F10: busca un producto por nombre."]},
      {"titulo": "Si el cierre no cuadra", "pasos": ["Vuelva a contar el efectivo de la gaveta.", "Revise si hubo retiros o ingresos sin registrar (F4).", "Revise si algún cobro se marcó en efectivo y era tarjeta o SINPE.", "Si sigue sin cuadrar, escriba la explicación en «Observaciones» y cierre la caja."]},
    ],
    errores: [
      ["Para factura electrónica elija un cliente con cédula.", "Elija el cliente o cambie a tiquete."],
      ["Abra la caja antes de cobrar.", "El turno está cerrado. Escriba el monto de apertura y ábralo."],
      ["Tarjeta y SINPE no pueden sumar más que lo que falta por cobrar.", "Baje el monto de la tarjeta o del SINPE."],
      ["El navegador bloqueó la ventana del tiquete.", "Permita las ventanas emergentes de miPOS en el navegador."],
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
    secciones: [
      {"titulo": "Ver qué se está acabando", "pasos": ["En la ficha del producto, active «Avisar al bajar de» y escriba la existencia mínima.", "Entre a Productos › Inventario.", "En «Existencia» filtre por «Bajo el mínimo», «Agotados» o «Negativos»."]},
      {"titulo": "Hacer un ajuste", "pasos": ["En Inventario presione «Ajustes» y luego «Nuevo ajuste».", "Elija la bodega y el motivo.", "Busque el producto o páselo por el lector.", "Escriba el cambio de cada producto. miPOS muestra cuánto queda.", "Presione «Guardar ajuste»."]},
      {"titulo": "Motivos que suben o bajan la existencia", "lista": ["Bajan: dañado o quebrado, vencido, merma, robo o pérdida, consumo interno, muestra o regalo.", "Suben: sobrante encontrado, devolución sin factura.", "Suben o bajan: corrección de error, otro."]},
    ],
    errores: [
      ["Elija primero el motivo", "El motivo define si las cantidades suben o bajan la existencia."],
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
    video: "https://www.youtube.com/watch?v=bIiEXNew5NQ",
    secciones: [
      {"titulo": "Registrar un cliente", "pasos": ["Entre a Clientes y presione «Agregar».", "Escriba la identificación sin guiones y presione «Consultar en Hacienda».", "Revise el tipo de identificación y la actividad económica.", "Escriba el correo para facturas. Si quiere enviar copias, sepárelas con coma en «Correos con copia».", "Presione «Crear cliente»."]},
      {"titulo": "Registrar un abono", "pasos": ["Entre a Finanzas › Cuentas por cobrar.", "En la fila del cliente presione «Cobrar».", "Marque las facturas que paga y escriba el monto.", "En «Cómo pagó» elija el medio de pago.", "Presione «Registrar cobro». Cada factura recibe su propio recibo."]},
      {"titulo": "Enviar el estado de cuenta", "texto": "En Cuentas por cobrar, en la fila del cliente, elija «Estado de cuenta» y presione «Imprimir». El de todos los clientes está en Reportes › Estado de cuenta de clientes."},
    ],
    errores: [
      ["El correo para facturas no es válido.", "Revise que esté bien escrito y sin espacios."],
      ["Hacienda no respondió.", "Intente de nuevo en unos minutos o complete los datos a mano."],
      ["El teléfono debe tener 8 dígitos.", "Escriba solo los números, sin el código del país."],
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
    secciones: [
      {"titulo": "Conectar WooCommerce", "pasos": ["En WordPress, entre a Plugins › Añadir nuevo, busque «miPOS Factura Electrónica», instálelo y actívelo.", "En miPOS, entre a Configuración › WooCommerce y elija la empresa emisora y el usuario que emite.", "Presione «Generar token» y luego «Copiar».", "En WordPress, entre a miPOS › Ajustes, escriba su subdominio y pegue el token.", "Presione «Probar conexión».", "En miPOS active «Facturar los pedidos de WooCommerce» y guarde."]},
      {"titulo": "El código del producto debe ser igual", "texto": "miPOS busca cada producto por el SKU de la tienda. Debe ser igual al código o al código de barras del producto en miPOS. De ahí salen el CAByS y el IVA."},
    ],
    errores: [
      ["Falta asignar productos en miPOS", "El SKU de la tienda no existe en miPOS. Ponga en la tienda el mismo código que en miPOS."],
      ["Falta el subdominio de miPOS o el token", "Complete los dos datos en miPOS › Ajustes, dentro de WordPress."],
    ],
  },
  {
    slug: "anular-factura-electronica", titulo: "Anular una factura electrónica", icono: "ui-file-text",
    resumen: "Una factura enviada a Hacienda no se borra: se anula con una nota de crédito. Así se hace, completa o por una parte.",
    img: "producto/facturacion-escritorio.webp", alt: "La lista de facturas de miPOS con su estado en Hacienda",
    img2: "producto/factura-nueva-escritorio.webp", alt2: "El detalle de un comprobante en miPOS",
    pasos: [
      { titulo: "Abra la factura", texto: "Entre a Facturas, búsquela y presione «Nota de crédito»." },
      { titulo: "Elija el motivo", texto: "«01 · Anula documento de referencia», o «13 · Anula documento por error material» si el comprobante tenía un error." },
      { titulo: "Cree la nota", texto: "Presione «Crear nota de crédito». Los productos vuelven al inventario y los pagos de esa factura se eliminan." },
      { titulo: "Envíela", texto: "Revise la nota y presione «Guardar y enviar a Hacienda»." },
    ],
    video: "https://www.youtube.com/watch?v=VD5d6B1LfT0",
    secciones: [
      {"titulo": "Devolver solo una parte", "pasos": ["Abra la factura y presione «Nota de crédito».", "En el motivo elija «06 · Devolución de mercancía».", "Presione «Crear nota de crédito».", "Baje la cantidad o quite las líneas que el cliente no devuelve.", "Revise los totales y presione «Guardar y enviar a Hacienda»."]},
      {"titulo": "Por qué no aparece el botón", "texto": "La nota de crédito sale en facturas aceptadas o rechazadas, y para usuarios administradores, vendedores y cajeros. Si la factura sigue pendiente, espere la respuesta de Hacienda."},
      {"titulo": "Qué código usar", "texto": "El código cambia el período en que se refleja el ajuste. Con el 01, es el período en que emite la nota; con el 13, el de la factura original. Si la factura es de un mes anterior, confírmelo con su contador."},
    ],
    errores: [
      ["Elija el motivo de la nota de crédito.", "El motivo es obligatorio. Con «99 · Otros» también debe escribir por qué se anula."],
      ["La nota de crédito no puede devolver más de lo facturado", "Baje la cantidad: no puede pasar de lo que se vendió en esa factura."],
      ["En una nota de crédito no se agregan productos", "Solo se quitan líneas o se baja la cantidad. Para cobrar algo más, escríbanos."],
    ],
  },
  {
    slug: "factura-rechazada-por-hacienda", titulo: "Corregir una factura rechazada por Hacienda", icono: "ui-landmark",
    resumen: "Un comprobante rechazado no tiene validez y su número no se vuelve a usar. Lea el motivo, corrija el dato y emita uno nuevo.",
    img: "producto/facturacion-escritorio.webp", alt: "La lista de comprobantes de miPOS con la respuesta de Hacienda",
    img2: "producto/productos-escritorio.webp", alt2: "La lista de productos, donde se corrigen el CAByS y el impuesto",
    pasos: [
      { titulo: "Lea el motivo", texto: "Abra el comprobante en Facturas. El «Mensaje de Hacienda» está al final de la página." },
      { titulo: "Corrija el dato", texto: "Puede estar en el producto, en el cliente o en la configuración de su empresa." },
      { titulo: "Cree uno nuevo", texto: "Presione «Corregir y emitir de nuevo» y luego «Crear comprobante nuevo»." },
      { titulo: "Envíelo", texto: "Revise el comprobante y presione «Guardar y enviar a Hacienda»." },
    ],
    secciones: [
      {"titulo": "Las causas más comunes", "lista": ["La tarifa de IVA no corresponde al producto. Revise el impuesto y la tarifa en su ficha.", "El CAByS falta o es incorrecto. Búsquelo de nuevo en la ficha del producto.", "Hacienda no reconoce la cédula o la actividad del cliente. En su ficha presione «Consultar en Hacienda».", "El emisor o su actividad económica no están inscritos. Revíselo en Hacienda y escríbanos."]},
      {"titulo": "Si dice pendiente, no está rechazada", "texto": "Pendiente quiere decir que Hacienda no ha respondido. El estado se actualiza solo, normalmente en segundos o pocos minutos. No haga otra factura por la misma venta. Si pasan varias horas, escríbanos."},
    ],
  },
  {
    slug: "cliente-no-recibio-la-factura", titulo: "El cliente no recibió la factura", icono: "ui-mail",
    resumen: "El correo sale cuando Hacienda acepta el comprobante. Revise a dónde se envió y reenvíelo.",
    img: "producto/clientes-escritorio.webp", alt: "La lista de clientes de miPOS con su correo",
    img2: "producto/facturacion-escritorio.webp", alt2: "La lista de facturas aceptadas por Hacienda",
    pasos: [
      { titulo: "Revise el estado", texto: "Abra el comprobante en Facturas. Tiene que decir «Aceptado»." },
      { titulo: "Revise el correo", texto: "Si el cliente aparece «Sin correo», agréguelo en su ficha." },
      { titulo: "Vea qué pasó", texto: "En «Entrega del correo» está a qué dirección salió y con qué resultado." },
      { titulo: "Reenvíelo", texto: "Presione «Enviar por correo». Puede agregar otras direcciones separadas con coma." },
    ],
    secciones: [
      {"titulo": "Antes de reenviar", "lista": ["Pida al cliente que busque en su carpeta de correo no deseado.", "Confirme que la dirección esté bien escrita.", "Si el comprobante está pendiente, espere: todavía no se ha enviado."]},
      {"titulo": "Si es urgente", "texto": "Presione «Descargar», elija «PDF» y mándelo usted por WhatsApp o por correo. El cliente que deduce el gasto también necesita el XML firmado y la respuesta de Hacienda, que están en el mismo botón."},
    ],
  },
  {
    slug: "productos-y-cabys", titulo: "Crear productos con su código CAByS", icono: "ui-tag",
    resumen: "Sin CAByS no se puede facturar. Búsquelo por nombre dentro de miPOS al crear el producto.",
    img: "producto/productos-escritorio.webp", alt: "La lista de productos de miPOS con su precio y existencia",
    img2: "producto/inventario-escritorio.webp", alt2: "El inventario de miPOS por bodega",
    pasos: [
      { titulo: "Cree el producto", texto: "Entre a Productos y presione «Agregar Producto/Servicio». Escriba el nombre y el código." },
      { titulo: "Busque el CAByS", texto: "En «Código CAByS» presione «Buscar», escriba qué vende y elija el código de 13 dígitos." },
      { titulo: "Elija el impuesto", texto: "Seleccione la unidad de medida, el impuesto y la tarifa." },
      { titulo: "Ponga el precio", texto: "Escriba el precio con IVA o sin IVA: miPOS calcula el otro." },
    ],
    secciones: [
      {"titulo": "Qué es el CAByS", "texto": "Es el código del catálogo de Hacienda que identifica cada bien o servicio. Tiene 13 dígitos y va en cada línea de la factura. Puede buscarlo por nombre, por ejemplo «camisa algodón», o por código."},
      {"titulo": "Cargar muchos productos", "texto": "En Productos presione «Importar» y suba una hoja de Excel con código, nombre, CAByS, impuesto, precio y existencias."},
      {"titulo": "Qué tarifa de IVA elegir", "texto": "Depende del producto o servicio. Si tiene dudas, consúltelo con su contador antes de facturar."},
    ],
    errores: [
      ["El código CAByS tiene 13 dígitos.", "El código está incompleto. Use «Buscar» y elíjalo de la lista."],
      ["Elija la tarifa (subIVA) del impuesto.", "Falta escoger el porcentaje de IVA del producto."],
      ["El código de barras ya lo usa", "Ese código de barras está en otro producto. Búsquelo antes de crear uno repetido."],
    ],
  },
  {
    slug: "factura-electronica-de-compra", titulo: "Hacer una factura electrónica de compra", icono: "ui-truck",
    resumen: "Se usa cuando le compra a alguien del régimen simplificado o que no puede darle factura electrónica.",
    img: "producto/facturacompra-escritorio.webp", alt: "La lista de facturas de compra emitidas en miPOS",
    img2: "producto/cuentas-por-pagar-escritorio.webp", alt2: "Las cuentas por pagar de miPOS por proveedor",
    pasos: [
      { titulo: "Abra una nueva", texto: "Entre a Compras › Factura Compra y presione «Nueva factura de compra»." },
      { titulo: "Elija el proveedor", texto: "Búsquelo o presione «Nuevo proveedor»." },
      { titulo: "Agregue lo que compró", texto: "Busque el producto o el CAByS y escriba la cantidad y el precio." },
      { titulo: "Emítala", texto: "Elija contado o crédito y presione «Emitir factura de compra»." },
    ],
    secciones: [
      {"titulo": "Si compra lo mismo seguido", "texto": "Use «Repetir la última compra» para traer las líneas anteriores, o «Guardar como plantilla» para tenerlas listas."},
      {"titulo": "Si no está lista", "texto": "Presione «Guardar borrador» y termínela después. Mientras sea borrador no se envía a Hacienda."},
    ],
  },
  {
    slug: "aceptar-facturas-de-proveedores", titulo: "Aceptar o rechazar facturas de proveedores", icono: "ui-inbox",
    resumen: "Las facturas que le mandan al correo de recepción entran solas. Responda cada una ante Hacienda y pásela al inventario.",
    img: "producto/recepcion-escritorio.webp", alt: "Las facturas recibidas de proveedores en miPOS con su estado",
    img2: "producto/inventario-escritorio.webp", alt2: "El inventario de miPOS con existencias por bodega",
    pasos: [
      { titulo: "Abra la factura", texto: "Entre a Compras › Recepción y revise las líneas y el resumen." },
      { titulo: "Elija la respuesta", texto: "«Aceptar», «Aceptar parcialmente» o «Rechazar»." },
      { titulo: "Envíela", texto: "Si es parcial o la rechaza, escriba el mensaje para el proveedor. Presione «Enviar a Hacienda»." },
      { titulo: "Pase al inventario", texto: "Elija la bodega que recibe y el producto de cada línea, y presione «Pasar al inventario»." },
    ],
    secciones: [
      {"titulo": "Cuándo usar cada respuesta", "lista": ["Aceptar: la mercadería o el servicio están bien.", "Aceptar parcialmente: algo no coincide. Explique qué.", "Rechazar: la factura no es de una compra suya o está mal hecha."]},
      {"titulo": "Subir un XML a mano", "texto": "Si el proveedor se lo mandó por otro medio, presione «Subir XML» en Recepción. Suba el XML del comprobante, no el de la respuesta de Hacienda."},
    ],
    errores: [
      ["Los tiquetes electrónicos no se aceptan ni rechazan ante Hacienda.", "Es normal: solo se responden las facturas y las notas."],
      ["Este comprobante ya se envió a Hacienda.", "Ya tiene una respuesta enviada y no se puede cambiar."],
    ],
  },
  {
    slug: "impresora-de-tiquetes", titulo: "Imprimir tiquetes en la caja", icono: "ui-receipt",
    resumen: "Puede imprimir desde el navegador o directo con miPOS Printer en Windows. Aquí están los ajustes y los problemas más comunes.",
    img: "producto/caja-escritorio.webp", alt: "La caja de miPOS con una venta lista para cobrar",
    img2: "producto/caja-tablet.webp", alt2: "La caja de miPOS en una tablet",
    pasos: [
      { titulo: "Elija la impresora", texto: "En la ventana de impresión, en «Destino», escoja la impresora térmica." },
      { titulo: "Ajuste el papel", texto: "En «Más ajustes» elija el tamaño del rollo: 80 mm o 58 mm." },
      { titulo: "Quite los márgenes", texto: "Ponga «Márgenes» en «Ninguno» y «Escala» en «Predeterminada»." },
      { titulo: "Quite los encabezados", texto: "Desmarque «Encabezados y pies de página» para que no salga la dirección web." },
    ],
    secciones: [
      {"titulo": "No imprime", "pasos": ["Revise que la impresora esté encendida, con papel y conectada.", "Permita las ventanas emergentes de miPOS en el navegador.", "Si usa miPOS Printer, confirme que el programa esté abierto y que la impresora esté activa en Configuración › Impresoras.", "Reimprima desde la caja con F8."]},
      {"titulo": "Sale cortado o en blanco", "lista": ["Cortado: revise que el papel elegido sea el mismo del rollo y que los márgenes estén en «Ninguno».", "En blanco: dé vuelta al rollo. Las impresoras térmicas imprimen por un solo lado."]},
      {"titulo": "Imprimir sin la ventana del navegador", "texto": "miPOS Printer es un programa de Windows que imprime solo, también en la cocina o la barra. Escríbanos para instalarlo y activarlo en su caja."},
    ],
  },
  {
    slug: "usuarios-y-permisos", titulo: "Crear usuarios y limitar lo que ven", icono: "ui-user-check",
    resumen: "Cada persona entra con su propio usuario, con un rol y un descuento máximo.",
    img: "producto/inicio-hero.webp", alt: "El resumen de ventas que ve el administrador de miPOS",
    img2: "producto/caja-escritorio.webp", alt2: "La caja de miPOS, que usan los cajeros",
    pasos: [
      { titulo: "Cree el usuario", texto: "Entre a Administración › Usuarios y presione «Nuevo usuario»." },
      { titulo: "Complete sus datos", texto: "Escriba nombre, correo, usuario para ingresar y contraseña." },
      { titulo: "Elija el rol", texto: "Vendedor, cajero, mesero, contador o administrador, y la sucursal donde trabaja." },
      { titulo: "Ponga su descuento", texto: "En «Descuento máx. %» escriba hasta cuánto puede rebajar." },
    ],
    secciones: [
      {"titulo": "Mostrar solo algunas opciones", "texto": "En «Acceso a opciones» elija «Personalizar» y marque las que puede usar. Con «Los del rol» se aplican los permisos normales de ese rol."},
      {"titulo": "Quitar el acceso a alguien", "texto": "Abra su usuario, apague «Activo» y guarde. Ya no podrá ingresar y sus ventas se conservan."},
      {"titulo": "Si olvidó la contraseña", "pasos": ["En la página de ingreso presione «¿Olvidó su contraseña?».", "Escriba su correo o su usuario.", "Abra el correo que le llega y ponga la contraseña nueva. El enlace vence en 30 minutos y sirve una sola vez."]},
    ],
    errores: [
      ["Su usuario está desactivado.", "El administrador lo activa en Usuarios."],
      ["Demasiados intentos fallidos.", "Espere los minutos que indica el mensaje, máximo 15, y vuelva a intentar."],
    ],
  },
  {
    slug: "reportes-e-iva", titulo: "Sacar el reporte de ventas y el D-150", icono: "ui-chart-column",
    resumen: "Pida el reporte del mes, siga trabajando y recíbalo en Excel en pantalla o por correo.",
    img: "producto/reportes-escritorio.webp", alt: "El catálogo de reportes de miPOS",
    img2: "producto/inicio-hero.webp", alt2: "El resumen de ventas de miPOS",
    pasos: [
      { titulo: "Elija el reporte", texto: "Entre a Reportes, busque «Ventas detalladas» o «Declaración D-150» y presione «Pedir»." },
      { titulo: "Escoja el período", texto: "Por ejemplo, «Mes anterior»." },
      { titulo: "Escoja la empresa", texto: "Puede pedirlo por empresa y por sucursal, o de todas." },
      { titulo: "Recíbalo", texto: "Presione «Pedir reporte». Queda en «Mis reportes» y, si lo marca, le llega por correo." },
    ],
    secciones: [
      {"titulo": "Qué reporte pedir", "lista": ["Ventas detalladas: cada comprobante del período.", "Ventas, IVA e ingresos: lo vendido, el IVA por reservar, lo cobrado y lo pendiente.", "Declaración D-150: ventas y compras por tarifa, para llenar la declaración del IVA.", "Cierres de caja: los turnos de cada cajero.", "Inventario valorizado: cuánto vale su mercadería."]},
      {"titulo": "Antes de declarar", "texto": "El reporte le da las cifras, pero no presenta la declaración. Revíselas con su contador."},
    ],
  },
];

export const guia = (slug: string) => GUIAS.find((g) => g.slug === slug)!;
