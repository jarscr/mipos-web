// Antes de pintar: el hero espera a motion.js (con un tope de 700 ms) y los momentos se montan con su guarda.
document.documentElement.classList.add('m-enter', 'mo-js');
setTimeout(() => document.documentElement.classList.add('m-enter-done'), 700);
setTimeout(() => document.documentElement.classList.add('mo-safe'), 2500);
