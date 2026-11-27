// Antes de pintar. La entrada animada de la portada solo en pantallas de 1024 px o más: en el teléfono el
// texto se pinta de una vez (primer pintado más rápido). Tope de 700 ms; los momentos se montan con su guarda.
const h = document.documentElement;
h.classList.add('mo-js');
if (matchMedia('(min-width: 1024px)').matches) {
  h.classList.add('m-enter');
  setTimeout(() => h.classList.add('m-enter-done'), 700);
}
setTimeout(() => h.classList.add('mo-safe'), 2500);
