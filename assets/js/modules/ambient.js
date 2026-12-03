export function initScrollEnhancements(prefersReducedMotion) {
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    const marker = scrollTop + window.innerHeight * 0.35;
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= marker) activeId = sec.id;
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}

export function initAmbientPetals(prefersReducedMotion) {
  const container = document.getElementById('petals-container');
  const toggleBtn = document.getElementById('ambient-toggle');
  if (!container) return;

  let enabled = !prefersReducedMotion;
  let intervalId = null;

  function spawnPetal() {
    if (!enabled || document.hidden) return;
    if (container.childElementCount > 14) return;

    const petal = document.createElement('span');
    petal.className = 'petal';
    const size = 9 + Math.random() * 9;
    const left = Math.random() * 100;
    const duration = 11 + Math.random() * 8;
    const drift = (Math.random() - 0.5) * 120;

    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.35}px`;
    petal.style.left = `${left}%`;
    petal.style.setProperty('--petal-drift', `${drift}px`);
    petal.style.animationDuration = `${duration}s`;

    container.appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000 + 200);
  }

  function start() {
    if (intervalId) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(spawnPetal, i * 650);
    }
    intervalId = setInterval(spawnPetal, 1800);
  }

  function stop() {
    clearInterval(intervalId);
    intervalId = null;
    container.innerHTML = '';
  }

  if (enabled) start();
  if (toggleBtn) {
    toggleBtn.classList.toggle('is-paused', !enabled);
    toggleBtn.addEventListener('click', () => {
      enabled = !enabled;
      toggleBtn.classList.toggle('is-paused', !enabled);
      if (enabled) start();
      else stop();
    });
  }
}

export function initLovePulseButton(prefersReducedMotion) {
  const btn = document.getElementById('pulse-love-btn');
  const label = document.getElementById('pulse-love-label');
  if (!btn) return;

  const messages = [
    'Te amo muchísimo',
    'Eres mi lugar favorito',
    'Siempre contigo',
    'Latido enviado ♥',
  ];
  let idx = 0;

  btn.addEventListener('click', (e) => {
    if (label) {
      label.textContent = messages[idx % messages.length];
      idx += 1;
    }

    if (prefersReducedMotion) return;

    const rect = btn.getBoundingClientRect();
    const originX = e.clientX || rect.left + rect.width / 2;
    const originY = e.clientY || rect.top + rect.height / 2;

    for (let i = 0; i < 6; i++) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = '♥';
      heart.style.left = `${originX + (Math.random() - 0.5) * 44}px`;
      heart.style.top = `${originY + (Math.random() - 0.5) * 16}px`;
      heart.style.fontSize = `${14 + Math.random() * 10}px`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }
  });
}
