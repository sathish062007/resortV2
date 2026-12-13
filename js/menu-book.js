/* ==========================================================================
   js/menu-book.js — 3D Scroll-Driven Menu Book + Sharp Zero-Depth Snap
   ========================================================================== */

window.initMenuBook = function () {
  const data = window.SITE_DATA;
  const book3d = document.getElementById('book3d');
  const scrollTrack = document.getElementById('bookScrollTrack');
  const chipsEl = document.getElementById('bookChips');
  if (!book3d || !scrollTrack || !chipsEl) return;

  const spreads = data.menuBook.spreads;
  const leavesCount = spreads.length; // Leaf 0 = Cover -> Spread 1, Leaf 1 = Spread 1 -> Spread 2, ...

  // Build stacked 3D leaves (each leaf has front = cover or right page, back = next spread's left page)
  const leafEls = [];
  for (let i = 0; i < leavesCount; i++) {
    const leaf = document.createElement('div');
    leaf.className = 'book-leaf';

    let frontHtml = '';
    if (i === 0) {
      frontHtml = `
        <div class="book-face book-cover-face">
          <div class="book-cover__seal">${data.brand.chineseSeal}</div>
          <div class="book-cover__title">${data.brand.name}</div>
          <div class="book-cover__sub">${data.brand.tagline}</div>
          <p style="font-size:0.7rem;color:rgba(255,255,255,0.7);margin-top:26px;letter-spacing:0.16em;">SCROLL TO OPEN THE MENU</p>
        </div>
      `;
    } else {
      const s = spreads[i - 1];
      frontHtml = renderRightPage(s, data.brand.currency);
    }

    const backSpread = spreads[i];
    const backHtml = renderLeftPage(backSpread);

    leaf.innerHTML = frontHtml + backHtml;
    book3d.appendChild(leaf);
    leafEls.push(leaf);
  }

  // Final static back-board right page (last spread's right page)
  const finalRight = document.createElement('div');
  finalRight.className = 'book-leaf';
  finalRight.style.zIndex = '0';
  finalRight.innerHTML = renderRightPage(spreads[spreads.length - 1], data.brand.currency);
  book3d.appendChild(finalRight);

  function renderLeftPage(s) {
    return `
      <div class="book-face book-face--back">
        <div class="page-photo"><img src="${s.leftImage}" alt="${s.leftHighlight}" /></div>
        <div class="page-ch-label">${s.leftChinese}</div>
        <div class="page-welcome">${s.leftTitle} <span>${s.leftHighlight}</span></div>
        <p class="page-intro">${s.leftIntro}</p>
        <div class="page-toc">
          ${s.toc
            .map(
              (row) => `
            <div class="page-toc__row">
              <span>${row.ch}</span>
              <strong>${row.label}</strong>
              <span class="page-toc__dots"></span>
              <span>${row.page}</span>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="page-num">${s.leftPageNum}</div>
      </div>
    `;
  }

  function renderRightPage(s, currency) {
    return `
      <div class="book-face">
        <div class="page-right-head">
          <div class="page-right-head__left">
            <span class="page-right-head__ch">${s.chapterChinese}</span>
            <div>
              <div class="page-right-head__chap">${s.chapterNum}</div>
              <div class="page-right-head__title">${s.chapterTitle}</div>
            </div>
          </div>
          <div class="page-chop">${s.chapterSeal}</div>
        </div>
        <div class="page-tagline">${s.chapterTagline}</div>
        <div class="page-items">
          ${s.items
            .map(
              (item) => `
            <div>
              <div class="page-item__top">
                <span class="diet-mark ${item.veg ? 'diet-mark--veg' : ''}"></span>
                <span class="page-item__name">${item.name}</span>
                <span class="page-item__dots"></span>
                <span class="page-item__price">${currency}${item.price}</span>
              </div>
              <div class="page-item__desc">${item.desc}</div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="page-num page-num--right">${s.rightPageNum}</div>
      </div>
    `;
  }

  // Render chapter chips
  chipsEl.innerHTML = data.menuBook.chapters
    .map((ch, idx) => `<button type="button" class="book-chip ${idx === 0 ? 'is-active' : ''}" data-chap="${idx}">${ch.label}</button>`)
    .join('');

  const chipBtns = Array.from(chipsEl.querySelectorAll('.book-chip'));

  // Cache track bounds
  let trackTop = 0;
  let trackSpan = 1;
  function measure() {
    const r = scrollTrack.getBoundingClientRect();
    trackTop = window.scrollY + r.top;
    trackSpan = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  }
  measure();
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure, { passive: true });

  function scrollToChapter(idx) {
    const clamped = Math.max(0, Math.min(data.menuBook.chapters.length - 1, idx));
    currentChapter = clamped;
    chipBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === clamped));
    const ratio = clamped / (data.menuBook.chapters.length - 1);
    window.scrollTo({ top: trackTop + ratio * trackSpan, behavior: 'smooth' });
  }

  chipBtns.forEach((btn) => btn.addEventListener('click', () => scrollToChapter(Number(btn.dataset.chap))));
  let currentChapter = 0;
  document.getElementById('bookPrev').addEventListener('click', () => scrollToChapter(currentChapter - 1));
  document.getElementById('bookNext').addEventListener('click', () => scrollToChapter(currentChapter + 1));

  let smoothP = 0;
  let lastRenderedP = -1;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animateBook() {
    const targetP = Math.max(0, Math.min(leavesCount, ((window.scrollY - trackTop) / trackSpan) * leavesCount));
    smoothP += (targetP - smoothP) * 0.12;

    if (Math.abs(smoothP - lastRenderedP) > 0.001) {
      lastRenderedP = smoothP;

      // Center closed cover vs open two-page spread (snapped to whole px for sharp text)
      const openRatio = Math.min(1, smoothP);
      const isMobile = window.innerWidth <= 760;
      const shiftX = isMobile ? 0 : Math.round(openRatio * (book3d.clientWidth * 0.5));
      book3d.style.transform = `translate3d(${shiftX}px, 0, 0)`;

      // Determine top visible pages on left & right piles
      let topLeftIdx = -1;
      let topRightIdx = leavesCount;

      leafEls.forEach((leaf, i) => {
        const rawT = Math.max(0, Math.min(1, (smoothP - i - 0.05) / 0.85));
        const t = easeInOutCubic(rawT);

        if (t <= 0.002) {
          // Flat right stack: zero 3D depth for crisp text
          leaf.style.transform = 'rotateY(0deg)';
          if (i < topRightIdx) topRightIdx = i;
          leaf.style.zIndex = String(leavesCount - i);
        } else if (t >= 0.998) {
          // Flat left stack
          leaf.style.transform = 'rotateY(-180deg)';
          if (i > topLeftIdx) topLeftIdx = i;
          leaf.style.zIndex = String(i + 1);
        } else {
          // Actively turning leaf with subtle paper lift
          const lift = Math.sin(Math.PI * t) * 18;
          leaf.style.transform = `translateZ(${lift.toFixed(1)}px) rotateY(${(-180 * t).toFixed(2)}deg)`;
          leaf.style.zIndex = String(leavesCount + 10);
          leaf.style.visibility = 'visible';
        }
      });

      // Only show top flat page of each pile + actively turning pages
      leafEls.forEach((leaf, i) => {
        const rawT = Math.max(0, Math.min(1, (smoothP - i - 0.05) / 0.85));
        const isTurning = rawT > 0.002 && rawT < 0.998;
        if (!isTurning) {
          leaf.style.visibility = i === topLeftIdx || i === topRightIdx ? 'visible' : 'hidden';
        }
      });

      const chIdx = Math.min(data.menuBook.chapters.length - 1, Math.round(smoothP));
      if (chIdx !== currentChapter) {
        currentChapter = chIdx;
        chipBtns.forEach((btn, idx) => btn.classList.toggle('is-active', idx === chIdx));
      }
    }

    requestAnimationFrame(animateBook);
  }

  requestAnimationFrame(animateBook);
};
