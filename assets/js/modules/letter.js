export function initEnvelopeLetter(prefersReducedMotion) {
  const stage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope-card');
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
    stage.classList.remove('is-open');
    letterSheet.setAttribute('aria-hidden', 'true');
    envelope.classList.remove('opening');
    envelope.setAttribute('aria-expanded', 'false');

    setTimeout(() => {
      isAnimating = false;
      envelope.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    }, 300);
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
