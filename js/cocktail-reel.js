/* ==========================================================================
   js/cocktail-reel.js — Typing Headline, Horizontal Scroll Pin & Jelly Ribbon
   ========================================================================== */

window.initCocktailReel = function () {
  const data = window.SITE_DATA;
  const track = document.getElementById('cocktailTrack');
  const pinArea = document.getElementById('cocktailPinArea');
  const fillEl = document.getElementById('cocktailProgressFill');
  const counterEl = document.getElementById('cocktailCounter');
  const typingEl = document.getElementById('cocktailTyping');
  if (!track || !pinArea) return;

  // Render cocktail cards
  track.innerHTML = data.cocktails
    .map(
      (c) => `
    <article class="cocktail-card">
      <span class="cocktail-card__num">${c.num}</span>
      <div class="cocktail-card__media">
        <img src="${c.image}" alt="${c.name}" loading="lazy" />
        <div class="cocktail-card__scrim"></div>
        <div class="cocktail-card__info">
          <h3 class="cocktail-card__name">${c.name}</h3>
          <p class="cocktail-card__notes">${c.notes} · ${data.brand.currency}${c.price}</p>
        </div>
      </div>
    </article>
  `
    )
    .join('');

  const cards = Array.from(track.querySelectorAll('.cocktail-card'));

  // Typing & deleting prefix loop ("Wildly" / "Seriously" / "Deliciously")
  const words = ['Wildly', 'Seriously', 'Deliciously'];
  let wordIdx = 0;
  let charIdx = words[0].length;
  let deleting = true;

  setInterval(() => {
    const word = words[wordIdx];
    if (deleting) {
      charIdx--;
      if (charIdx <= 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
      }
    } else {
      charIdx++;
      if (charIdx >= word.length) {
        deleting = true;
      }
    }
    typingEl.textContent = words[wordIdx].slice(0, Math.max(1, charIdx));
  }, 160);

  // Cached layout geometry for smooth 60fps scroll without layout thrashing
  let pinTop = 0;
  let pinSpan = 1;
  let maxTranslate = 1;
  let currentX = 0;
  let targetX = 0;

  function measure() {
    const rect = pinArea.getBoundingClientRect();
    pinTop = window.scrollY + rect.top;
    pinSpan = Math.max(1, pinArea.offsetHeight - window.innerHeight);
    maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 80);
  }

  measure();
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure, { passive: true });

  // SVG Jelly Ribbon wave + pointer pull
  const ribbonWrap = document.getElementById('jellyRibbonWrap');
  const bandPath = document.getElementById('jellyRibbonBand');
  const textPath = document.getElementById('jellyRibbonTextPath');
  const textNode = document.getElementById('jellyTextNode');
  let pointerX = 0.5;
  let pointerPull = 0;
  let ribbonPhase = 0;

  if (ribbonWrap) {
    ribbonWrap.addEventListener('pointermove', (e) => {
      const r = ribbonWrap.getBoundingClientRect();
      pointerX = (e.clientX - r.left) / Math.max(1, r.width);
      pointerPull = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 26;
    });
    ribbonWrap.addEventListener('pointerleave', () => {
      pointerPull = 0;
    });
  }

  let lastDisplayedIdx = 1;

  function tick() {
    // Update horizontal cocktail track only when near viewport or easing
    const scrollProgress = Math.max(0, Math.min(1, (window.scrollY - pinTop) / pinSpan));
    targetX = -scrollProgress * maxTranslate;
    const delta = targetX - currentX;

    if (Math.abs(delta) > 0.25) {
      currentX += delta * 0.12;
      track.style.transform = `translate3d(${currentX.toFixed(1)}px, 0, 0)`;

      const tilt = Math.max(-6, Math.min(6, delta * 0.035));
      cards.forEach((card, idx) => {
        const offsetTilt = tilt + (idx % 2 === 0 ? -0.8 : 0.8);
        card.style.transform = `rotate(${offsetTilt.toFixed(2)}deg)`;
      });

      const cardIdx = Math.min(
        data.cocktails.length,
        Math.max(1, Math.round(scrollProgress * (data.cocktails.length - 1)) + 1)
      );
      if (cardIdx !== lastDisplayedIdx) {
        lastDisplayedIdx = cardIdx;
        counterEl.textContent = `${String(cardIdx).padStart(2, '0')} / ${String(data.cocktails.length).padStart(2, '0')}`;
      }
      fillEl.style.width = `${12.5 + scrollProgress * 87.5}%`;
    }

    // Update jelly ribbon when visible
    if (ribbonWrap && bandPath && textPath) {
      const rr = ribbonWrap.getBoundingClientRect();
      if (rr.bottom > -80 && rr.top < window.innerHeight + 80) {
        ribbonPhase += 0.03;
        const y1 = 55 + Math.sin(ribbonPhase) * 14 + pointerPull * (1 - pointerX);
        const y2 = 55 + Math.cos(ribbonPhase * 0.9) * 14 + pointerPull * pointerX;
        bandPath.setAttribute('d', `M-40,55 Q360,${y1.toFixed(1)} 720,55 T1480,${y2.toFixed(1)}`);
        textPath.setAttribute('d', `M-40,62 Q360,${(y1 + 7).toFixed(1)} 720,62 T1480,${(y2 + 7).toFixed(1)}`);
        const offsetPct = (ribbonPhase * 2.4) % 45;
        textNode.setAttribute('startOffset', `-${offsetPct.toFixed(2)}%`);
      }
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
};
