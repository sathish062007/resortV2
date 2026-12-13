/* ==========================================================================
   js/main.js — App Bootstrap, Combos, Marquee Ticker, Scroll Spy & Nav
   ========================================================================== */

(function () {
  const data = window.SITE_DATA;

  // Render Kitchen Combo Cards
  const combosGrid = document.getElementById('combosGrid');
  if (combosGrid) {
    combosGrid.innerHTML = data.combos
      .map(
        (c) => `
      <article class="combo-card">
        <div class="combo-card__media">
          <img src="${c.image}" alt="${c.title}" loading="lazy" />
          <span class="combo-card__tag">${c.tag}</span>
          <span class="combo-card__station">${c.station}</span>
          <span class="combo-card__rating">${c.rating} ★ | ${c.reviews}</span>
        </div>
        <div class="combo-card__body">
          <h3 class="combo-card__title">${c.title}</h3>
          <p class="combo-card__sub">${c.subtitle}</p>
          <div class="combo-card__price-row">
            <div>
              <span class="combo-card__old">${data.brand.currency}${c.oldPrice.toLocaleString('en-IN')}</span>
              <span class="combo-card__now">${data.brand.currency}${c.price.toLocaleString('en-IN')}</span>
            </div>
            <span class="combo-card__save">Save ${data.brand.currency}${c.save.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  // Render Bottom Ticker (duplicated for seamless loop)
  const tickerTrack = document.getElementById('bottomTickerTrack');
  if (tickerTrack) {
    const items = [...data.tickerItems, ...data.tickerItems];
    tickerTrack.innerHTML = items
      .map(
        (text) => `
      <span class="bottom-ticker__item">
        <span>${text}</span>
        <span class="bottom-ticker__star" aria-hidden="true">✦</span>
      </span>
    `
      )
      .join('');
  }

  // Hydrate Footer Brand & Company Attribution
  const footerBrandName = document.getElementById('footerBrandName');
  const footerTagline = document.getElementById('footerTagline');
  const footerAddress = document.getElementById('footerAddress');
  const footerCompany = document.getElementById('footerCompany');
  if (footerBrandName) footerBrandName.textContent = data.brand.name;
  if (footerTagline) footerTagline.textContent = data.brand.tagline;
  if (footerAddress) footerAddress.textContent = `${data.brand.address} · ${data.brand.phone}`;
  if (footerCompany) footerCompany.textContent = data.brand.company;

  // Initialize separated interactive modules
  window.initHeroTable();
  window.initSetTable();
  window.initDiningStrips();
  window.initCocktailReel();
  window.initOffersSlider();
  window.initMenuBook();
  window.initFireSteam();
  window.initMoodCards();
  window.initBooking();

  // Mobile Drawer
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileDrawerClose');

  if (openBtn && drawer) {
    openBtn.addEventListener('click', () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    });
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', closeDrawer));
  }

  // Scroll Progress Bar + Active Nav Highlight
  const progressBar = document.getElementById('navProgressBar');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = Array.from(document.querySelectorAll('[data-nav]'));

  function updateScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressBar) progressBar.style.width = `${pct.toFixed(1)}%`;

    let activeNav = 'home';
    const checkY = window.scrollY + window.innerHeight * 0.35;
    observedSections.forEach((sec) => {
      if (sec.offsetTop <= checkY) {
        activeNav = sec.dataset.nav;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === activeNav);
    });
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();
})();
