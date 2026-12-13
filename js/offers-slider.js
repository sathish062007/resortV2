/* ==========================================================================
   js/offers-slider.js — Offers Carousel with Arrows, Dots & Booking Action
   ========================================================================== */

window.initOffersSlider = function () {
  const data = window.SITE_DATA;
  const slidesEl = document.getElementById('offersSlides');
  const dotsEl = document.getElementById('offersDots');
  if (!slidesEl || !dotsEl) return;

  let active = 0;

  slidesEl.innerHTML = data.offers
    .map(
      (offer) => `
    <div class="offer-slide">
      <div>
        <div class="offer-slide__brand">
          ${data.brand.name}
          <small>CHINESE KITCHEN</small>
        </div>
        <div class="offer-slide__script">${offer.scriptTop}</div>
        <div class="offer-slide__main">${offer.titleMain}</div>
        <div class="offer-slide__sub">${offer.titleSub}</div>
        <div class="offer-slide__schedule">${offer.schedule}</div>
        <div class="offer-slide__actions">
          <a href="#booking" class="btn-offer">${offer.cta}</a>
          <span class="offer-slide__foot">${offer.footnote}</span>
        </div>
      </div>

      <div class="offer-slide__visual">
        <div class="offer-slide__ring"></div>
        <img class="offer-slide__dish" src="${offer.dishImage}" alt="${offer.titleMain}" loading="lazy" />
        <img class="offer-slide__prop offer-slide__prop--1" src="assets/prop-5.png" alt="" />
        <img class="offer-slide__prop offer-slide__prop--2" src="assets/prop-8.png" alt="" />
        <img class="offer-slide__prop offer-slide__prop--3" src="assets/prop-6.png" alt="" />
        <div class="offer-badge">
          <small>${offer.badgeTop}</small>
          <strong>${offer.badgeMid}</strong>
          <small>${offer.badgeBot}</small>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  dotsEl.innerHTML = data.offers
    .map((_, i) => `<button type="button" class="offers-dot ${i === 0 ? 'is-active' : ''}" data-slide="${i}" aria-label="Offer ${i + 1}"></button>`)
    .join('');

  const dotButtons = Array.from(dotsEl.querySelectorAll('.offers-dot'));

  function goTo(index) {
    active = ((index % data.offers.length) + data.offers.length) % data.offers.length;
    slidesEl.style.transform = `translateX(-${active * 100}%)`;
    dotButtons.forEach((d, i) => d.classList.toggle('is-active', i === active));
  }

  document.getElementById('offersPrev').addEventListener('click', () => goTo(active - 1));
  document.getElementById('offersNext').addEventListener('click', () => goTo(active + 1));
  dotButtons.forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.slide))));

  setInterval(() => goTo(active + 1), 6500);
};
