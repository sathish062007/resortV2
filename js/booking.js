/* ==========================================================================
   js/booking.js — Live Date/Hours Chips, Zone Picker, Ticket & 3D Floorplan
   ========================================================================== */

window.initBooking = function () {
  const data = window.SITE_DATA;
  const datesEl = document.getElementById('bookingDates');
  const timesEl = document.getElementById('bookingTimes');
  const zonesEl = document.getElementById('bookingZones');
  const zoneImg = document.getElementById('bookingZoneImg');
  const ticketEl = document.getElementById('bookingLiveTicket');
  const form = document.getElementById('bookingForm');
  const msgEl = document.getElementById('bookingMsg');
  if (!datesEl || !timesEl || !zonesEl || !form) return;

  const state = {
    dateLabel: '',
    time: data.hours.timeSlots[3] || '19:15',
    zoneId: data.seatZones[0].id,
    guests: 2,
    preorderText: ''
  };

  // Build next 7 days from today, disabling closed weekdays (e.g. Monday)
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dateOptions = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const open = Boolean(data.hours.schedule[d.getDay()]);
    const label = i === 0 ? `Today · ${d.getDate()} ${monthNames[d.getMonth()]}` : `${dayNames[d.getDay()]} · ${d.getDate()} ${monthNames[d.getMonth()]}`;
    dateOptions.push({ label, open });
  }

  const firstOpen = dateOptions.find((d) => d.open) || dateOptions[0];
  state.dateLabel = firstOpen.label;

  function renderDates() {
    datesEl.innerHTML = dateOptions
      .map(
        (d) => `
      <button type="button" class="choice-chip ${d.label === state.dateLabel ? 'is-active' : ''}" data-date="${d.label}" ${d.open ? '' : 'disabled title="Closed Mondays"'}>
        ${d.label}${d.open ? '' : ' (Closed)'}
      </button>
    `
      )
      .join('');

    datesEl.querySelectorAll('[data-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dateLabel = btn.dataset.date;
        renderDates();
        syncTicket();
      });
    });
  }

  function renderTimes() {
    timesEl.innerHTML = data.hours.timeSlots
      .map(
        (slot) => `
      <button type="button" class="choice-chip ${slot === state.time ? 'is-active' : ''}" data-time="${slot}">${slot}</button>
    `
      )
      .join('');

    timesEl.querySelectorAll('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.time = btn.dataset.time;
        renderTimes();
        syncTicket();
      });
    });
  }

  function renderZones() {
    zonesEl.innerHTML = data.seatZones
      .map(
        (z) => `
      <button type="button" class="zone-chip ${z.id === state.zoneId ? 'is-active' : ''}" data-zone="${z.id}">
        <img src="${z.image}" alt="${z.name}" loading="lazy" />
        <span>${z.name}</span>
      </button>
    `
      )
      .join('');

    zonesEl.querySelectorAll('[data-zone]').forEach((btn) => {
      btn.addEventListener('click', () => selectZone(btn.dataset.zone));
    });
  }

  function selectZone(id) {
    const zone = data.seatZones.find((z) => z.id === id);
    if (!zone) return;
    state.zoneId = zone.id;
    zoneImg.src = zone.image;
    renderZones();
    syncTicket();
  }

  function syncTicket() {
    const zone = data.seatZones.find((z) => z.id === state.zoneId) || data.seatZones[0];
    document.getElementById('ticketDateVal').textContent = state.dateLabel;
    document.getElementById('ticketTimeVal').textContent = state.time;
    document.getElementById('ticketZoneVal').textContent = zone.name;
    document.getElementById('ticketGuestsVal').textContent = `${state.guests} ${state.guests === 1 ? 'guest' : 'guests'}`;
    document.getElementById('guestsCount').textContent = String(state.guests);
  }

  window.attachBookingPreorder = function (total, summaryParts) {
    const el = document.getElementById('ticketPreorderLine');
    if (!total || !summaryParts.length) {
      el.hidden = true;
      state.preorderText = '';
      return;
    }
    state.preorderText = `Pre-order · ${data.brand.currency}${total.toLocaleString('en-IN')} · ${summaryParts.slice(0, 3).join(', ')}${summaryParts.length > 3 ? ` +${summaryParts.length - 3} more` : ''}`;
    el.textContent = state.preorderText;
    el.hidden = false;
  };

  document.getElementById('guestsMinus').addEventListener('click', () => {
    state.guests = Math.max(1, state.guests - 1);
    syncTicket();
  });

  document.getElementById('guestsPlus').addEventListener('click', () => {
    state.guests = Math.min(20, state.guests + 1);
    syncTicket();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookingName').value.trim();
    const phone = document.getElementById('bookingPhone').value.trim();
    if (!name || phone.length < 7) {
      msgEl.textContent = 'Please enter your name and a valid contact number to stamp your table request.';
      return;
    }
    ticketEl.classList.add('is-stamped');
    msgEl.textContent = `Table requested for ${name} (${state.guests} guests) · ${state.dateLabel} at ${state.time}.`;
  });

  // 3D Venue Seat Picker Modal
  const venueBackdrop = document.getElementById('venueModalBackdrop');
  const floorPlane = document.getElementById('venueFloorPlane');
  const venueSummary = document.getElementById('venueSelectedSummary');
  let modalZoneId = state.zoneId;

  function render3dFloor() {
    floorPlane.innerHTML = data.seatZones
      .map(
        (z) => `
      <button type="button" class="venue-zone-3d ${z.id === modalZoneId ? 'is-active' : ''}" data-3d-zone="${z.id}">
        <strong style="font-family:var(--font-display);font-size:1.35rem;letter-spacing:0.04em;">${z.name.toUpperCase()}</strong>
        <span style="font-size:0.7rem;color:var(--color-sun-yellow);">${z.capacity}</span>
        <span style="font-size:0.65rem;opacity:0.75;">${z.note}</span>
      </button>
    `
      )
      .join('');

    floorPlane.querySelectorAll('[data-3d-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalZoneId = btn.dataset['3dZone'];
        const z = data.seatZones.find((item) => item.id === modalZoneId);
        venueSummary.textContent = `Selected: ${z.name} (${z.capacity}) — ${z.note}`;
        render3dFloor();
      });
    });
  }

  function open3dModal() {
    modalZoneId = state.zoneId;
    render3dFloor();
    venueBackdrop.classList.add('is-open');
    venueBackdrop.setAttribute('aria-hidden', 'false');
  }

  function close3dModal() {
    venueBackdrop.classList.remove('is-open');
    venueBackdrop.setAttribute('aria-hidden', 'true');
  }

  ['open3dNav', 'open3dDrawer', 'open3dFire', 'open3dBooking'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', open3dModal);
  });

  document.getElementById('venueModalClose').addEventListener('click', close3dModal);
  venueBackdrop.addEventListener('click', (e) => {
    if (e.target === venueBackdrop) close3dModal();
  });
  document.getElementById('venueConfirmBtn').addEventListener('click', () => {
    selectZone(modalZoneId);
    close3dModal();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });

  renderDates();
  renderTimes();
  renderZones();
  syncTicket();
};
