/* ==========================================================================
   js/mood-cards.js — Endless Bar Nights Strip with Lift & Details Drawer
   ========================================================================== */

window.initMoodCards = function () {
  const data = window.SITE_DATA;
  const marquee = document.getElementById('moodMarquee');
  const track = document.getElementById('moodTrack');
  if (!marquee || !track) return;

  const tilts = [-2.2, 1.5, 0, -1.6, 2.0, -1.2];
  const allItems = [...data.barNights, ...data.barNights]; // Duplicate once for seamless -50% CSS loop

  track.innerHTML = allItems
    .map((night, idx) => {
      const tilt = tilts[idx % tilts.length];
      return `
      <article class="mood-card ${night.defaultOpen && idx < data.barNights.length ? 'is-open' : ''}" style="--tilt:${tilt}deg;" data-night="${night.id}" tabindex="0">
        <div class="mood-card__photo">
          <img src="${night.image}" alt="${night.title}" loading="lazy" />
          <span class="mood-card__pill">${night.badge}</span>
        </div>
        <div class="mood-card__bar">
          <h3 class="mood-card__title">${night.title}</h3>
          <span class="mood-card__arrow" aria-hidden="true">↗</span>
        </div>
        <div class="mood-card__details">
          <div class="mood-card__when">
            <span>When</span>
            <strong>${night.when}</strong>
          </div>
          <p class="mood-card__desc">${night.description}</p>
        </div>
      </article>
    `;
    })
    .join('');

  const cards = Array.from(track.querySelectorAll('.mood-card'));
  let pinnedCard = null;

  function setOpenCard(targetCard) {
    cards.forEach((c) => c.classList.toggle('is-open', c === targetCard));
    marquee.classList.toggle('is-paused', Boolean(targetCard));
  }

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (window.innerWidth > 760 && !pinnedCard) setOpenCard(card);
    });
    card.addEventListener('click', () => {
      if (pinnedCard === card) {
        pinnedCard = null;
        setOpenCard(null);
      } else {
        pinnedCard = card;
        setOpenCard(card);
      }
    });
  });

  marquee.addEventListener('mouseleave', () => {
    if (window.innerWidth > 760 && !pinnedCard) {
      setOpenCard(null);
    }
  });
};
