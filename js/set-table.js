/* ==========================================================================
   js/set-table.js — Interactive Table Builder, Drop Animation & Pre-Order
   ========================================================================== */

window.initSetTable = function () {
  const data = window.SITE_DATA;
  const tabsEl = document.getElementById('tableTabs');
  const listEl = document.getElementById('tableDishList');
  const boardEl = document.getElementById('tableBoard');
  const emptyHintEl = document.getElementById('tableEmptyHint');
  const ticketItemsEl = document.getElementById('ticketItems');
  const ticketTotalEl = document.getElementById('ticketTotal');
  const ticketCountEl = document.getElementById('ticketCount');
  if (!tabsEl || !listEl || !boardEl) return;

  // Coordinates around the round table for up to 7 placed plates
  const plateSlots = [
    { x: 50, y: 24 },
    { x: 76, y: 42 },
    { x: 68, y: 72 },
    { x: 32, y: 72 },
    { x: 24, y: 42 },
    { x: 50, y: 50 },
    { x: 50, y: 78 }
  ];

  // Seed initial state matching the reference screenshot feel
  const order = new Map([
    ['xlb', 3],
    ['kungpao', 2],
    ['mango', 2],
    ['dandan', 1],
    ['wontons', 1]
  ]);
  let activeCategory = 'start';

  function findDish(id) {
    return data.tableDishes.find((d) => d.id === id);
  }

  function renderTabs() {
    tabsEl.innerHTML = data.tableCategories
      .map(
        (cat) => `
      <button type="button" class="table-tab ${cat.id === activeCategory ? 'is-active' : ''}" data-cat="${cat.id}">
        ${cat.label}
      </button>
    `
      )
      .join('');

    tabsEl.querySelectorAll('.table-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderTabs();
        renderDishList();
      });
    });
  }

  function renderDishList() {
    const items = data.tableDishes.filter((d) => d.category === activeCategory);
    listEl.innerHTML = items
      .map((dish) => {
        const qty = order.get(dish.id) || 0;
        return `
        <div class="table-dish-row">
          <div class="table-dish-row__thumb">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            ${qty > 0 ? `<span class="table-dish-row__badge">${qty}</span>` : ''}
          </div>
          <div>
            <div class="table-dish-row__name ${dish.veg ? 'is-veg' : ''}">
              <span>${dish.name}</span>
              <span class="diet-mark ${dish.veg ? 'diet-mark--veg' : ''}"></span>
            </div>
            <p class="table-dish-row__desc">${dish.description}</p>
          </div>
          <div class="table-dish-row__price">${data.brand.currency}${dish.price.toLocaleString('en-IN')}</div>
          <button type="button" class="btn-round-op" data-add="${dish.id}" aria-label="Add ${dish.name}">+</button>
        </div>
      `;
      })
      .join('');

    listEl.querySelectorAll('[data-add]').forEach((btn) => {
      btn.addEventListener('click', () => addDish(btn.dataset.add));
    });
  }

  function renderBoard() {
    boardEl.querySelectorAll('.table-board__slot').forEach((n) => n.remove());
    const entries = Array.from(order.entries()).filter(([, q]) => q > 0);
    emptyHintEl.style.display = entries.length ? 'none' : 'block';

    entries.slice(0, plateSlots.length).forEach(([id, qty], idx) => {
      const dish = findDish(id);
      if (!dish) return;
      const pos = plateSlots[idx];
      const slot = document.createElement('div');
      slot.className = 'table-board__slot';
      slot.style.left = `${pos.x}%`;
      slot.style.top = `${pos.y}%`;
      slot.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}" />
        ${qty > 1 ? `<span class="table-board__qty">× ${qty}</span>` : ''}
      `;
      boardEl.appendChild(slot);
    });
  }

  function renderTicket() {
    let totalItems = 0;
    let totalPrice = 0;
    const rows = [];

    order.forEach((qty, id) => {
      if (qty <= 0) return;
      const dish = findDish(id);
      if (!dish) return;
      totalItems += qty;
      const lineTotal = dish.price * qty;
      totalPrice += lineTotal;
      rows.push(`
        <div class="ticket-row">
          <span class="ticket-row__label">${qty > 1 ? `${qty} × ` : ''}${dish.name}</span>
          <span class="ticket-row__price">${data.brand.currency}${lineTotal.toLocaleString('en-IN')}</span>
          <button type="button" class="ticket-row__minus" data-dec="${id}" aria-label="Remove one ${dish.name}">−</button>
        </div>
      `);
    });

    ticketCountEl.textContent = `— ${totalItems} ${totalItems === 1 ? 'ITEM' : 'ITEMS'}`;
    ticketTotalEl.textContent = `${data.brand.currency}${totalPrice.toLocaleString('en-IN')}`;
    ticketItemsEl.innerHTML = rows.length
      ? rows.join('')
      : '<p style="font-size:0.8rem;color:#6c5e5a;padding:12px 0;">Your table is empty. Tap + to add plates.</p>';

    ticketItemsEl.querySelectorAll('[data-dec]').forEach((btn) => {
      btn.addEventListener('click', () => removeDish(btn.dataset.dec));
    });
  }

  function addDish(id) {
    order.set(id, (order.get(id) || 0) + 1);
    renderDishList();
    renderBoard();
    renderTicket();
  }

  function removeDish(id) {
    const next = (order.get(id) || 0) - 1;
    if (next <= 0) order.delete(id);
    else order.set(id, next);
    renderDishList();
    renderBoard();
    renderTicket();
  }

  window.addDishToTable = addDish;

  document.getElementById('clearTableBtn').addEventListener('click', () => {
    order.clear();
    renderDishList();
    renderBoard();
    renderTicket();
  });

  document.getElementById('orderWithBookingBtn').addEventListener('click', () => {
    let total = 0;
    const summaryParts = [];
    order.forEach((qty, id) => {
      const dish = findDish(id);
      if (dish && qty > 0) {
        total += dish.price * qty;
        summaryParts.push(`${qty}× ${dish.name}`);
      }
    });

    if (window.attachBookingPreorder) {
      window.attachBookingPreorder(total, summaryParts);
    }
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  renderTabs();
  renderDishList();
  renderBoard();
  renderTicket();
};
