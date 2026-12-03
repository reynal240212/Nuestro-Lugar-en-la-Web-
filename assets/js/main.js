import { initLiveCounter } from './modules/counter.js';
import { initGallery } from './modules/gallery.js';
import { initSupportSection } from './modules/support.js';
import { initEnvelopeLetter } from './modules/letter.js';
import {
  initScrollEnhancements,
  initAmbientPetals,
  initLovePulseButton,
} from './modules/ambient.js';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initLiveCounter();
  initGallery();
  initScrollEnhancements(prefersReducedMotion);
  initAmbientPetals(prefersReducedMotion);
  initLovePulseButton(prefersReducedMotion);
  initSupportSection();
  initEnvelopeLetter(prefersReducedMotion);
});
