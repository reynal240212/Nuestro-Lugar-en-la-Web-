import { SUPPORT_NOTES } from '../data/notes.js';

export function initSupportSection() {
  const noteEl = document.getElementById('support-note-text');
  const nextNoteBtn = document.getElementById('next-note-btn');
  const noteCounter = document.getElementById('note-counter');
  const breatheBtn = document.getElementById('breathe-toggle-btn');
  const breatheWidget = document.getElementById('breathe-widget');
  const breathePhase = document.getElementById('breathe-phase');

  let noteIndex = 0;

  if (nextNoteBtn && noteEl) {
    nextNoteBtn.addEventListener('click', () => {
      noteEl.classList.add('is-changing');
      setTimeout(() => {
        noteIndex = (noteIndex + 1) % SUPPORT_NOTES.length;
        noteEl.textContent = SUPPORT_NOTES[noteIndex];
        if (noteCounter) {
          noteCounter.textContent = `${noteIndex + 1} / ${SUPPORT_NOTES.length}`;
        }
        noteEl.classList.remove('is-changing');
      }, 220);
    });
  }

  let breatheTimer = null;
  const phases = ['Inhala', 'Sostén', 'Exhala'];
  let phaseIndex = 0;

  function stopBreathing() {
    if (breatheTimer) {
      clearInterval(breatheTimer);
      breatheTimer = null;
    }
  }

  if (breatheBtn && breatheWidget && breathePhase) {
    breatheBtn.addEventListener('click', () => {
      const willOpen = breatheWidget.hidden;
      breatheWidget.hidden = !willOpen;
      breatheBtn.setAttribute('aria-expanded', String(willOpen));

      if (willOpen) {
        phaseIndex = 0;
        breathePhase.textContent = phases[0];
        stopBreathing();
        breatheTimer = setInterval(() => {
          phaseIndex = (phaseIndex + 1) % phases.length;
          breathePhase.textContent = phases[phaseIndex];
        }, 2666);
      } else {
        stopBreathing();
      }
    });
  }
}
