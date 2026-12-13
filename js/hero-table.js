/* ==========================================================================
   js/hero-table.js — Rotating Ring Table, Drag/Snap, Ingredient Burst & Hours
   ========================================================================== */

window.initHeroTable = function () {
  const data = window.SITE_DATA;
  const dishes = data.signatureDishes;
  const tableEl = document.getElementById('heroTable');
  const wrapEl = document.getElementById('heroTableWrap');
  const dotsEl = document.getElementById('heroDots');
  if (!tableEl || !wrapEl || !dishes.length) return;

  const total = dishes.length;
  const stepDeg = 360 / total;
  let current = 2; // Start on Kung Pao Prawns (03 / 08) like reference hero
  let rotationDeg = -current * stepDeg;
  let isDragging = false;
  let startAngle = 0;
  let startRotation = 0;
  let activeModalDish = null;

  // Build 8 dish nodes around the table perimeter (focal slot = 180° left-center)
  const dishEls = dishes.map((dish, i) => {
    const el = document.createElement('div');
    el.className = 'hero-dish';
    el.dataset.index = String(i);
    el.innerHTML = `
      <div class="hero-dish__halo"></div>
      <img class="hero-dish__img" src="${dish.image}" alt="${dish.name}" loading="eager" />
    `;
    el.addEventListener('click', () => {
      if (i === current) {
        openDishModal(dish);
      } else {
        goTo(i);
      }
    });
    tableEl.appendChild(el);
    return el;
  });

  // Build indicator dots
  const dotEls = dishes.map((_, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero__dot';
    btn.setAttribute('aria-label', `Select dish ${i + 1}`);
    btn.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(btn);
    return btn;
  });

  function positionDishes() {
    const size = tableEl.clientWidth || 880;
    const ringRadius = size * 0.345;
    const focalDeg = window.innerWidth <= 760 ? 270 : 180;
    dishEls.forEach((el, i) => {
      // Desktop: 180deg (facing text on left); Mobile: 270deg (top-center below text)
      const angleRad = ((focalDeg + i * stepDeg) * Math.PI) / 180;
      const x = Math.cos(angleRad) * ringRadius;
      const y = Math.sin(angleRad) * ringRadius;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${-rotationDeg}deg)`;
    });
  }

  function updateInfo() {
    const dish = dishes[current];
    document.getElementById('heroIndex').textContent = `${dish.index} / ${String(total).padStart(2, '0')}`;
    document.getElementById('heroCategory').textContent = dish.category;
    document.getElementById('heroTitleTop').textContent = dish.titleTop;
    document.getElementById('heroTitleBottom').textContent = dish.titleBottom;
    document.getElementById('heroDesc').textContent = dish.description;
    document.getElementById('heroPrice').textContent = `${data.brand.currency}${dish.price.toLocaleString('en-IN')}`;

    const dietMark = document.getElementById('heroDietMark');
    dietMark.className = `diet-mark ${dish.veg ? 'diet-mark--veg' : ''}`;
    dietMark.setAttribute('aria-label', dish.veg ? 'Vegetarian' : 'Non-vegetarian');

    dishEls.forEach((el, i) => el.classList.toggle('is-active', i === current));
    dotEls.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
  }

  function renderTransform() {
    tableEl.style.transform = `rotate(${rotationDeg}deg)`;
    positionDishes();
  }

  function goTo(index) {
    const next = ((index % total) + total) % total;
    // Choose shortest angular path
    const targetBase = -next * stepDeg;
    const diff = ((((targetBase - rotationDeg) % 360) + 540) % 360) - 180;
    rotationDeg += diff;
    current = next;
    renderTransform();
    updateInfo();
  }

  // Pointer drag rotation
  function pointerAngle(e) {
    const rect = wrapEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  }

  wrapEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.hero-dish') && !e.shiftKey) {
      // Allow both quick clicks and drag
    }
    isDragging = true;
    startAngle = pointerAngle(e);
    startRotation = rotationDeg;
    tableEl.classList.add('is-dragging');
    wrapEl.setPointerCapture(e.pointerId);
  });

  wrapEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const delta = pointerAngle(e) - startAngle;
    rotationDeg = startRotation + delta;
    renderTransform();
  });

  function finishDrag() {
    if (!isDragging) return;
    isDragging = false;
    tableEl.classList.remove('is-dragging');
    const snappedStep = Math.round(-rotationDeg / stepDeg);
    goTo(snappedStep);
  }

  wrapEl.addEventListener('pointerup', finishDrag);
  wrapEl.addEventListener('pointercancel', finishDrag);

  document.getElementById('heroPrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('heroNext').addEventListener('click', () => goTo(current + 1));
  document.getElementById('heroViewBtn').addEventListener('click', () => openDishModal(dishes[current]));

  window.addEventListener('resize', positionDishes, { passive: true });

  // Dish Ingredient Burst Modal
  const backdrop = document.getElementById('dishModalBackdrop');
  const stage = document.getElementById('dishBurstStage');

  function openDishModal(dish) {
    activeModalDish = dish;
    stage.innerHTML = `<img class="dish-burst-plate" src="${dish.image}" alt="${dish.name}" />`;

    const propCount = 8;
    for (let i = 0; i < propCount; i++) {
      const propImg = document.createElement('img');
      propImg.className = 'dish-burst-prop';
      propImg.src = `assets/prop-${(i * 3 + dishes.indexOf(dish)) % 12}.png`;
      propImg.alt = '';
      const ang = (i / propCount) * Math.PI * 2;
      const dist = 124 + (i % 2) * 16;
      propImg.style.setProperty('--tx', `${Math.cos(ang) * dist}px`);
      propImg.style.setProperty('--ty', `${Math.sin(ang) * dist}px`);
      propImg.style.setProperty('--rot', `${(i * 45 - 20)}deg`);
      propImg.style.animationDelay = `${i * 0.035}s`;
      stage.appendChild(propImg);
    }

    document.getElementById('dishModalTitle').textContent = `${dish.titleTop} ${dish.titleBottom}`;
    document.getElementById('dishModalDesc').textContent = dish.description;
    document.getElementById('dishModalIngredients').innerHTML = dish.ingredients
      .map((ing) => `<span>${ing}</span>`)
      .join('');
    document.getElementById('dishModalAddBtn').textContent =
      `ADD TO MY TABLE · ${data.brand.currency}${dish.price.toLocaleString('en-IN')}`;

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeDishModal() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('dishModalClose').addEventListener('click', closeDishModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDishModal();
  });
  document.getElementById('dishModalAddBtn').addEventListener('click', () => {
    if (activeModalDish && window.addDishToTable) {
      window.addDishToTable(activeModalDish.id);
      closeDishModal();
      document.getElementById('set-table').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Live Opening Hours Pill
  function updateOpenPill() {
    const now = new Date();
    const todayHours = data.hours.schedule[now.getDay()];
    const pill = document.getElementById('heroOpenPill');
    const text = document.getElementById('heroOpenText');
    if (!todayHours) {
      pill.classList.add('is-closed');
      text.textContent = 'CLOSED MONDAYS · OPENS TUE 12:00';
      return;
    }
    const minsNow = now.getHours() * 60 + now.getMinutes();
    const [oh, om] = todayHours.open.split(':').map(Number);
    const [ch, cm] = todayHours.close.split(':').map(Number);
    const isOpen = minsNow >= oh * 60 + om && minsNow < ch * 60 + cm;
    pill.classList.toggle('is-closed', !isOpen);
    text.textContent = isOpen
      ? `OPEN NOW · UNTIL ${todayHours.close}`
      : `OPENS AT ${todayHours.open} · CLOSES ${todayHours.close}`;
  }

  updateOpenPill();
  renderTransform();
  updateInfo();
};
