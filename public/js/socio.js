/*
 * Programa de revendedores: www.mipos.co.cr/?socio=CODIGO
 * Guarda el código del socio 60 días en este navegador y lo agrega al mensaje
 * de todos los enlaces de WhatsApp («Código de socio: CODIGO»), para que el
 * cliente quede asignado al socio cuando se registra en el manager.
 */
(function () {
  var CLAVE = 'mipos-socio', DIAS = 60;
  var valido = function (c) { return /^[A-Z0-9]{4,20}$/.test(c); };
  try {
    var url = new URL(location.href);
    var crudo = url.searchParams.get('socio') || '';
    var nuevo = /^[A-Za-z0-9 -]{4,24}$/.test(crudo) ? crudo.toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
    if (valido(nuevo)) {
      localStorage.setItem(CLAVE, JSON.stringify({ codigo: nuevo, vence: Date.now() + DIAS * 864e5 }));
      url.searchParams.delete('socio');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  } catch (e) { /* sin localStorage: el enlace funciona igual, sin código */ }

  function codigo() {
    try {
      var d = JSON.parse(localStorage.getItem(CLAVE) || 'null');
      if (d && valido(d.codigo) && d.vence > Date.now()) { return d.codigo; }
      localStorage.removeItem(CLAVE);
    } catch (e) {}
    return '';
  }

  // Al hacer clic (también en enlaces que aparezcan después) se agrega el código al texto del mensaje
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="https://wa.me/"]');
    var c = a && codigo();
    if (!c) { return; }
    try {
      var u = new URL(a.href);
      var texto = u.searchParams.get('text') || '';
      if (texto.indexOf('Código de socio:') === -1) {
        u.searchParams.set('text', (texto ? texto + '\n\n' : '') + 'Código de socio: ' + c);
        a.href = u.toString();
      }
    } catch (e) {}
  }, true);
})();
