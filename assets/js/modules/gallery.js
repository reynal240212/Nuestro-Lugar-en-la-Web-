import { GALLERY_PHOTOS } from '../data/photos.js';

function renderPolaroids() {
  const grid = document.getElementById('polaroid-grid');
  if (!grid) return;

  grid.innerHTML = GALLERY_PHOTOS.map((photo, index) => {
    const delayClass = index % 3 === 1 ? ' reveal-delay-1' : (index % 3 === 2 ? ' reveal-delay-2' : '');
    return `
      <figure class="polaroid reveal${delayClass}" data-album="${photo.album}" data-tilt="${photo.tilt}">
        <button type="button" class="polaroid-trigger" data-lightbox-index="${index}" aria-label="Abrir foto ${index + 1}: ${photo.caption}">
          <div class="polaroid-img-wrap ${photo.ratio}">
            <img src="${photo.src}" alt="${photo.alt}" loading="lazy" style="object-position: ${photo.pos};">
          </div>
          <figcaption class="polaroid-caption">${photo.caption}</figcaption>
        </button>
      </figure>
    `;
  }).join('');
}

function initAlbumFilters() {
  const filterButtons = document.querySelectorAll('.filter-pill');
  const polaroids = document.querySelectorAll('.polaroid[data-album]');
  if (!filterButtons.length || !polaroids.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      let visibleIndex = 0;
      polaroids.forEach((card) => {
        const match = filter === 'all' || card.dataset.album === filter;
        if (match) {
          card.classList.remove('is-filtered-out');
          card.style.animationDelay = `${Math.min(visibleIndex * 45, 360)}ms`;
          card.classList.remove('is-filtering-in');
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
          visibleIndex += 1;
        } else {
          card.classList.add('is-filtered-out');
          card.classList.remove('is-filtering-in');
        }
      });
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!lightbox || !imgEl) return;

  let currentIndex = 0;
  let lastFocused = null;

  function render() {
    const item = GALLERY_PHOTOS[currentIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${currentIndex + 1} / ${GALLERY_PHOTOS.length}`;
  }

  function open(index) {
    lastFocused = document.activeElement;
    currentIndex = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    render();
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = parseInt(trigger.getAttribute('data-lightbox-index'), 10);
      if (!Number.isNaN(idx)) open(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

export function initGallery() {
  renderPolaroids();
  initAlbumFilters();
  initLightbox();
}
