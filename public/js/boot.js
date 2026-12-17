// Antes de pintar. Sin entrada palabra por palabra: el título, el texto y los botones del hero se pintan completos
// desde el primer cuadro (como mucho, el fundido suave de sitio.css). Los momentos se montan con su guarda.
const h = document.documentElement;
h.classList.add('mo-js');
setTimeout(() => h.classList.add('mo-safe'), 2500);
