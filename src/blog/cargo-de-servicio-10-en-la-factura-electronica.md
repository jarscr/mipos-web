---
titulo: "Cómo cobrar el 10 % de servicio en la factura electrónica"
descripcion: "Dónde va el 10 % de servicio de un restaurante en la factura electrónica 4.4, sobre qué monto se calcula y los errores que más se repiten."
tituloSeo: "El 10 % de servicio en la factura electrónica"
fecha: "2026-12-19"
foto: "producto/mesas-escritorio.webp"
fotoAlt: "Las mesas de un restaurante en miPOS, por salón, terraza y barra"
resumen: "El 10 % de servicio no es un producto más de la cuenta. Va en su propio campo del comprobante y se calcula sobre el consumo sin IVA."
faqs:
  - p: "¿El 10 % de servicio lleva IVA?"
    r: "No. Se calcula sobre el consumo sin el IVA y va en el comprobante como otro cargo, aparte de las líneas de productos. Es un monto que va completo para el personal."
  - p: "¿Dónde va el 10 % en la factura electrónica?"
    r: "En la sección de otros cargos del comprobante, con el tipo de cargo de servicio del 10 %. No va como una línea de producto con su código CAByS."
  - p: "¿miPOS calcula el 10 % solo?"
    r: "Sí. Se activa en la configuración y la caja y el modo mesero lo suman a la cuenta de la mesa. El comprobante lo lleva en otros cargos."
---

En un restaurante o una soda, la cuenta casi siempre trae el 10 % de servicio. Al pasar a la factura electrónica, la duda es dónde ponerlo: ¿es un producto más?, ¿lleva IVA?, ¿se calcula antes o después del impuesto?

La respuesta corta: el servicio **no es un producto**. Tiene su propio lugar en el comprobante, se calcula sobre el consumo sin IVA y **no lleva ningún impuesto**: es un monto que va completo para el personal que atiende.

## Dónde va en el comprobante

El comprobante electrónico 4.4 tiene una sección de **otros cargos**, separada de las líneas de productos. Ahí va el servicio, con el tipo de cargo que corresponde al servicio del 10 %, su porcentaje y su monto.

Las líneas de la cuenta (el casado, el fresco, el postre) siguen como siempre, cada una con su código CAByS y su IVA. El servicio se suma al final, en su propio campo, y entra en el total del comprobante.

## Sobre qué monto se calcula

El 10 % se calcula sobre lo que se consumió **antes del IVA**, después de cualquier descuento. Al servicio no se le suma IVA ni ningún otro impuesto.

Un ejemplo con una cuenta de ₡10 000 en comida y bebidas:

| Concepto | Monto |
|---|---|
| Consumo | ₡10 000 |
| IVA 13 % | ₡1 300 |
| Servicio 10 % | ₡1 000 |
| **Total** | **₡12 300** |

Si la mesa tuvo un descuento de ₡1 000, el servicio se calcula sobre ₡9 000 y queda en ₡900.

## Los errores que más vemos

### Ponerlo como un producto

Crear un "producto" llamado *Servicio 10 %* y sumarlo a la cuenta parece práctico, pero tiene dos problemas: la línea necesita un código CAByS y una tarifa de IVA, y el servicio termina reportado como si fuera una venta más del restaurante, cuando es dinero del personal.

### Calcularlo sobre el total con IVA

Si el 10 % se saca del total que ya incluye el impuesto, el cliente paga de más. En la cuenta del ejemplo serían ₡1 130 en vez de ₡1 000.

### Cobrarlo en una cuenta y no en el comprobante

Si la cuenta impresa trae el servicio pero el comprobante enviado a Hacienda no, los montos no coinciden. El cliente que pide factura ve un total distinto al que pagó.

## Cómo lo hace miPOS

En miPOS el servicio se activa una vez, en la configuración del negocio. Desde ahí:

- **La caja y el modo mesero lo suman solos** a la cuenta de la mesa, calculado sobre el consumo sin IVA.
- **El comprobante lo lleva en otros cargos**, con su porcentaje y su monto, aparte de los productos.
- **Se puede quitar** en la configuración si su negocio no lo cobra.

Las mesas, el modo mesero, las comandas y las reservas vienen en el plan Brillio. [Vea miPOS para restaurantes y sodas](/soluciones/restaurantes).

## En resumen

- El 10 % va en **otros cargos**, no como producto.
- Se calcula sobre el **consumo sin IVA**, después de descuentos.
- **No lleva IVA** ni otro impuesto: va completo para el personal.
- La cuenta impresa y el comprobante deben tener el **mismo total**.
