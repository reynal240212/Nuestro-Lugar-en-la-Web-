export function initEnvelopeLetter(prefersReducedMotion) {
  const stage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope');
  const letterSheet = document.getElementById('letter-sheet');
  const closeBtn = document.getElementById('close-letter-btn');

  if (!stage || !envelope || !letterSheet) return;

  let isAnimating = false;

  function openEnvelope() {
    if (isAnimating || stage.classList.contains('is-open')) return;
    isAnimating = true;
    envelope.classList.add('opening');
    envelope.setAttribute('aria-expanded', 'true');

    setTimeout(() => {
      stage.classList.add('is-open');
      letterSheet.setAttribute('aria-hidden', 'false');
      isAnimating = false;
      letterSheet.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }, prefersReducedMotion ? 10 : 480);
  }

  function closeEnvelope() {
    if (isAnimating || !stage.classList.contains('is-open')) return;
    isAnimating = true;

    // 1. La carta vuelve suavemente hacia el sobre
    stage.classList.remove('is-open');
    letterSheet.setAttribute('aria-hidden', 'true');
    envelope.setAttribute('aria-expanded', 'false');

    // 2. Luego se cierra la solapa y vuelve el sello de lacre
    setTimeout(() => {
      envelope.classList.remove('opening');
      envelope.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });

      setTimeout(() => {
        isAnimating = false;
      }, prefersReducedMotion ? 10 : 380);
    }, prefersReducedMotion ? 10 : 420);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeEnvelope);
  }
}
