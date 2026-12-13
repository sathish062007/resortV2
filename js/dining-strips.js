/* ==========================================================================
   js/dining-strips.js — Expanding Photo Strips (Desktop Hover + Mobile Tap/Scroll)
   ========================================================================== */

window.initDiningStrips = function () {
  const data = window.SITE_DATA;
  const container = document.getElementById('diningStrips');
  if (!container) return;

  container.innerHTML = data.diningStrips
    .map(
      (s, idx) => `
    <div class="dining-strip ${s.defaultOpen ? 'is-open' : ''}" data-idx="${idx}" tabindex="0" role="button" aria-label="${s.title}">
      <img src="${s.image}" alt="${s.title}" loading="lazy" />
      <div class="dining-strip__scrim"></div>
      <span class="dining-strip__vert">${s.label}</span>
      <div class="dining-strip__open-meta">
        <div class="dining-strip__brand">${data.brand.name}</div>
        <div class="dining-strip__title">${s.title}</div>
        <div class="dining-strip__note">${s.subtitle}</div>
      </div>
    </div>
  `
    )
    .join('');

  const strips = Array.from(container.querySelectorAll('.dining-strip'));
  let tapLockedScrollY = null;

  function openStrip(index) {
    strips.forEach((el, i) => el.classList.toggle('is-open', i === index));
  }

  strips.forEach((strip, idx) => {
    strip.addEventListener('mouseenter', () => {
      if (window.innerWidth > 760) openStrip(idx);
    });
    strip.addEventListener('focus', () => openStrip(idx));
    strip.addEventListener('click', () => {
      tapLockedScrollY = window.scrollY;
      openStrip(idx);
    });
  });

  // Mobile scroll-driven strip opening (respects manual tap lock for 1/3 viewport)
  window.addEventListener(
    'scroll',
    () => {
      if (window.innerWidth > 760) return;
      if (tapLockedScrollY !== null && Math.abs(window.scrollY - tapLockedScrollY) < window.innerHeight * 0.33) {
        return;
      }
      tapLockedScrollY = null;
      const triggerY = window.innerHeight * 0.55;
      for (let i = 0; i < strips.length; i++) {
        const rect = strips[i].getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          openStrip(i);
          break;
        }
      }
    },
    { passive: true }
  );
};
