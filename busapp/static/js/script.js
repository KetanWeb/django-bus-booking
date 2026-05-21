/* BusGo - Shared interactions */
(function () {
  'use strict';

  // ===== Mobile Nav Toggle =====
  const toggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('is-open'));
  }

  // ===== Filter Chips =====
  document.querySelectorAll('[data-chip-group]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      if (group.dataset.chipGroup === 'multi') {
        chip.classList.toggle('is-active');
      } else {
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
      }
    });
  });

  // ===== Sort Tabs =====
  document.querySelectorAll('[data-sort-tabs]').forEach((bar) => {
    bar.addEventListener('click', (e) => {
      const tab = e.target.closest('.sort-tab');
      if (!tab) return;
      bar.querySelectorAll('.sort-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
    });
  });

  // ===== Seat Selection =====
  const seatGrid = document.querySelector('[data-seats]');
  const selectedCountEl = document.querySelector('[data-selected-count]');
  const selectedSeatsEl = document.querySelector('[data-selected-seats]');
  const totalEl = document.querySelector('[data-total]');
  const pricePerSeat = 649;

  function updateSummary() {
    if (!seatGrid) return;
    const selected = seatGrid.querySelectorAll('.seat.selected');
    const seats = Array.from(selected).map((s) => s.dataset.seat);
    if (selectedCountEl) selectedCountEl.textContent = seats.length;
    if (selectedSeatsEl) selectedSeatsEl.textContent = seats.length ? seats.join(', ') : '—';
    if (totalEl) totalEl.textContent = '₹ ' + (seats.length * pricePerSeat).toLocaleString('en-IN');
  }

  if (seatGrid) {
    seatGrid.addEventListener('click', (e) => {
      const seat = e.target.closest('.seat');
      if (!seat || seat.classList.contains('booked')) return;
      const selectedCount = seatGrid.querySelectorAll('.seat.selected').length;
      if (!seat.classList.contains('selected') && selectedCount >= 6) {
        alert('You can select a maximum of 6 seats per booking.');
        return;
      }
      seat.classList.toggle('selected');
      updateSummary();
    });
    updateSummary();
  }

  // ===== Boarding/Dropping point selection =====
  document.querySelectorAll('[data-points]').forEach((list) => {
    list.addEventListener('click', (e) => {
      const item = e.target.closest('.point-item');
      if (!item) return;
      list.querySelectorAll('.point-item').forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });

  // ===== Boarding/Dropping inner tabs =====
  document.querySelectorAll('[data-points-tabs]').forEach((tabs) => {
    tabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.seat-tab');
      if (!tab) return;
      tabs.querySelectorAll('.seat-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const target = tab.dataset.target;
      document.querySelectorAll('[data-points-pane]').forEach((p) => {
        p.style.display = p.dataset.pointsPane === target ? 'block' : 'none';
      });
    });
  });

  // ===== Payment Tabs =====
  const payTabs = document.querySelector('[data-pay-tabs]');
  if (payTabs) {
    payTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.pay-tab');
      if (!tab) return;
      payTabs.querySelectorAll('.pay-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const target = tab.dataset.target;
      document.querySelectorAll('.pay-pane').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.pane === target);
      });
    });
  }

  // ===== Set min date for date inputs =====
  document.querySelectorAll('input[type="date"]').forEach((d) => {
    if (!d.value) {
      const t = new Date();
      d.min = t.toISOString().split('T')[0];
      d.value = t.toISOString().split('T')[0];
    }
  });
})();
