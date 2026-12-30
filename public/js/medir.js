/*
 * Mide los contactos: clic en un enlace de WhatsApp o de correo.
 * Envía a Zaraz (Google Analytics y píxel de Meta) los eventos contacto_whatsapp y contacto_correo con:
 *   motivo     demostracion, plan_facto, soporte... (sale del mensaje ya escrito en el enlace)
 *   ubicacion  menu, barra_movil, cierre, pie o contenido
 * No envía el texto del mensaje ni el código de socio. Sin Zaraz (local, bloqueadores) no hace nada.
 */
(function () {
  var MOTIVOS = [
    [/demostración|demo of/i, 'demostracion'],
    [/ayuda/i, 'soporte'],
    [/shopify/i, 'shopify'],
    [/woocommerce/i, 'woocommerce'],
    [/tienda en línea/i, 'tienda_en_linea'],
    [/\bAPI\b/, 'api'],
    [/los planes/i, 'planes'],
    [/me interesa/i, 'complemento']
  ];

  function motivo(a) {
    var texto = '';
    try { texto = new URL(a.href).searchParams.get('text') || ''; } catch (e) {}
    var plan = /\b(Facto|Invoix|Brillio)\b/.exec(texto);
    if (plan) { return 'plan_' + plan[1].toLowerCase(); }
    for (var i = 0; i < MOTIVOS.length; i++) {
      if (MOTIVOS[i][0].test(texto)) { return MOTIVOS[i][1]; }
    }
    return 'general';
  }

  function ubicacion(a) {
    if (a.closest('header.nav')) { return 'menu'; }
    if (a.closest('.actionbar')) { return 'barra_movil'; }
    if (a.closest('.closing__cta')) { return 'cierre'; }
    if (a.closest('footer')) { return 'pie'; }
    return 'contenido';
  }

  function medir(ev) {
    if (ev.type === 'auxclick' && ev.button !== 1) { return; }
    var a = ev.target.closest && ev.target.closest('a[href^="https://wa.me/"], a[href^="mailto:"]');
    if (!a || !window.zaraz || !window.zaraz.track) { return; }
    // La medición nunca debe impedir que se abra el enlace
    try {
      var correo = a.protocol === 'mailto:';
      var datos = { ubicacion: ubicacion(a) };
      if (!correo) { datos.motivo = motivo(a); }
      var envio = window.zaraz.track(correo ? 'contacto_correo' : 'contacto_whatsapp', datos);
      if (envio && envio.catch) { envio.catch(function () {}); }
    } catch (e) {}
  }

  document.addEventListener('click', medir, true);
  document.addEventListener('auxclick', medir, true);
})();
