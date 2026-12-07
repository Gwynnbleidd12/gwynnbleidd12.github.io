// Card rendering from data/projects.json comes in a later step.

// Mascot blink on touch screens. Mouse hover and keyboard focus are handled
// in CSS; a tap has no CSS state that ends by itself, so it needs a few lines here.
const mascot = document.querySelector('.mascot');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (mascot) {
  mascot.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || reduceMotion.matches) return;
    mascot.classList.add('is-blinking');
    setTimeout(() => mascot.classList.remove('is-blinking'), 180);
  });
}
