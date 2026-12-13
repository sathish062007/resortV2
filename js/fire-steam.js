/* ==========================================================================
   js/fire-steam.js — Dual Station Split Wipe + Canvas Embers & Rising Steam
   ========================================================================== */

window.initFireSteam = function () {
  const frame = document.getElementById('fsFrame');
  const fireLayer = document.getElementById('fsFireLayer');
  const divider = document.getElementById('fsDivider');
  if (!frame || !fireLayer || !divider) return;

  let splitPct = 50;
  let touched = false;
  let dragging = false;
  let phase = 0;

  function applySplit(pct) {
    splitPct = Math.max(8, Math.min(92, pct));
    fireLayer.style.clipPath = `inset(0 ${(100 - splitPct).toFixed(2)}% 0 0)`;
    divider.style.left = `${splitPct.toFixed(2)}%`;
    divider.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  }

  function pointerToPct(clientX) {
    const r = frame.getBoundingClientRect();
    return ((clientX - r.left) / Math.max(1, r.width)) * 100;
  }

  divider.addEventListener('pointerdown', (e) => {
    touched = true;
    dragging = true;
    divider.setPointerCapture(e.pointerId);
  });

  frame.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    touched = true;
    dragging = true;
    applySplit(pointerToPct(e.clientX));
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    applySplit(pointerToPct(e.clientX));
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  divider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      touched = true;
      applySplit(splitPct - 4);
    } else if (e.key === 'ArrowRight') {
      touched = true;
      applySplit(splitPct + 4);
    }
  });

  // Gentle autonomous sweep until user grabs the divider
  function sweepLoop() {
    if (!touched) {
      phase += 0.015;
      applySplit(50 + Math.sin(phase) * 26);
    }
    requestAnimationFrame(sweepLoop);
  }
  requestAnimationFrame(sweepLoop);

  // Pre-rendered glow sprite embers for Kitchen & Fire Station (zero per-particle canvas blur!)
  function createEmberLayer(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const sprite = document.createElement('canvas');
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext('2d');
    const grad = sctx.createRadialGradient(16, 16, 1, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 224, 130, 0.95)');
    grad.addColorStop(0.45, 'rgba(255, 110, 30, 0.55)');
    grad.addColorStop(1, 'rgba(255, 80, 10, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.0015 + Math.random() * 0.003,
      vx: (Math.random() - 0.5) * 0.0012,
      size: 10 + Math.random() * 18,
      alpha: 0.35 + Math.random() * 0.55
    }));

    function draw() {
      const r = canvas.getBoundingClientRect();
      if (r.bottom > -40 && r.top < window.innerHeight + 40) {
        if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
          canvas.width = canvas.clientWidth;
          canvas.height = canvas.clientHeight;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'lighter';
        particles.forEach((p) => {
          p.y -= p.vy;
          p.x += p.vx;
          if (p.y < -0.1) {
            p.y = 1.08;
            p.x = Math.random();
          }
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, p.x * canvas.width - p.size / 2, p.y * canvas.height - p.size / 2, p.size, p.size);
        });
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  createEmberLayer('kitchenEmberCanvas');
  createEmberLayer('fireCanvas');
};
