(() => {
  // Mobile Navigation Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Program Category Filtering
  const filterTabs = document.querySelectorAll('.filter-tab');
  const programCards = document.querySelectorAll('.program-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.filter;
      filterTabs.forEach((btn) => {
        btn.classList.toggle('active', btn === tab);
        btn.setAttribute('aria-selected', String(btn === tab));
      });

      programCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Quick Plan Matcher
  const goalSelect = document.getElementById('goalSelect');
  const daysRange = document.getElementById('daysRange');
  const daysValue = document.getElementById('daysValue');
  const resultTitle = document.getElementById('resultTitle');
  const resultDesc = document.getElementById('resultDesc');

  const trackRecommendations = {
    strength: {
      low: ['Foundation + Power Lab', 'Focus on 2–3 full-body barbell sessions per week for steady strength gains.'],
      high: ['Performance Plan + Power Lab', 'Mix Barbell Hypertrophy, Olympic Lifting, and Sauna recovery across the week.'],
    },
    fatloss: {
      low: ['Performance Plan + Forge HIIT', 'High-output metabolic intervals paired with brisk recovery walks on off days.'],
      high: ['Performance Plan + HIIT & Turf', 'Combine Ranju Forge HIIT, MetCon Turf Engine, and 1 strength anchor day.'],
    },
    athletic: {
      low: ['Performance Plan + Turf Engine', 'Build explosive sled power, kettlebell conditioning, and agility twice to thrice weekly.'],
      high: ['Apex 1-on-1 + Turf & Olympic', 'Periodized speed, power cleans, and strike conditioning tailored to peak output.'],
    },
    longevity: {
      low: ['Foundation + Joint Armor', 'Prioritize end-range mobility, controlled strength, and restorative breathwork.'],
      high: ['Performance Plan + Mobility Mix', 'Blend Joint Armor classes with moderate hypertrophy and cold plunge contrast therapy.'],
    },
  };

  function updateMatcher() {
    if (!goalSelect || !daysRange || !daysValue || !resultTitle || !resultDesc) return;
    const days = Number(daysRange.value);
    daysValue.textContent = `${days} days`;
    const bucket = days <= 3 ? 'low' : 'high';
    const [title, desc] = trackRecommendations[goalSelect.value][bucket];
    resultTitle.textContent = title;
    resultDesc.textContent = `${days} sessions/week: ${desc}`;
  }

  goalSelect?.addEventListener('change', updateMatcher);
  daysRange?.addEventListener('input', updateMatcher);
  updateMatcher();

  // Weekly Class Schedule Data & Rendering
  const scheduleData = {
    mon: [
      { time: '06:00 AM', name: 'Power & Hypertrophy Lab', coach: 'Coach Ranju Sharma', spots: '5 spots left' },
      { time: '07:30 AM', name: 'Ranju Forge HIIT', coach: 'Coach Aarav Kapoor', spots: '3 spots left' },
      { time: '05:30 PM', name: 'Olympic Lifting Club', coach: 'Coach Maya Nair', spots: '6 spots left' },
      { time: '07:00 PM', name: 'Strike & Footwork Conditioning', coach: 'Coach Aarav Kapoor', spots: '8 spots left' },
    ],
    tue: [
      { time: '06:30 AM', name: 'MetCon Turf Engine', coach: 'Coach Aarav Kapoor', spots: '4 spots left' },
      { time: '12:15 PM', name: 'Joint Armor & Mobility', coach: 'Coach Maya Nair', spots: '9 spots left' },
      { time: '06:00 PM', name: 'Power & Hypertrophy Lab', coach: 'Coach Ranju Sharma', spots: '2 spots left' },
    ],
    wed: [
      { time: '06:00 AM', name: 'Ranju Forge HIIT', coach: 'Coach Aarav Kapoor', spots: '7 spots left' },
      { time: '05:30 PM', name: 'Strike & Footwork Conditioning', coach: 'Coach Aarav Kapoor', spots: '5 spots left' },
      { time: '07:00 PM', name: 'Olympic Lifting Club', coach: 'Coach Maya Nair', spots: '4 spots left' },
    ],
    thu: [
      { time: '06:30 AM', name: 'Power & Hypertrophy Lab', coach: 'Coach Ranju Sharma', spots: '6 spots left' },
      { time: '12:15 PM', name: 'MetCon Turf Engine', coach: 'Coach Aarav Kapoor', spots: '8 spots left' },
      { time: '06:15 PM', name: 'Joint Armor & Mobility', coach: 'Coach Maya Nair', spots: '7 spots left' },
    ],
    fri: [
      { time: '06:00 AM', name: 'Olympic Lifting Club', coach: 'Coach Maya Nair', spots: '5 spots left' },
      { time: '05:00 PM', name: 'Ranju Forge HIIT (Friday Burn)', coach: 'Coach Aarav Kapoor', spots: '3 spots left' },
      { time: '06:30 PM', name: 'Open Barbell Friday Night', coach: 'Coach Ranju Sharma', spots: '10 spots left' },
    ],
    sat: [
      { time: '08:00 AM', name: 'Team MetCon Turf Engine', coach: 'Coach Aarav Kapoor', spots: '4 spots left' },
      { time: '09:30 AM', name: 'Power & Hypertrophy Lab', coach: 'Coach Ranju Sharma', spots: '6 spots left' },
      { time: '11:00 AM', name: 'Joint Armor & Recovery', coach: 'Coach Maya Nair', spots: '9 spots left' },
    ],
    sun: [
      { time: '09:00 AM', name: 'Joint Armor & Mobility Flow', coach: 'Coach Maya Nair', spots: '8 spots left' },
      { time: '10:30 AM', name: 'Sunday Open Lifting & Sauna', coach: 'Coach Ranju Sharma', spots: '12 spots left' },
    ],
  };

  const scheduleList = document.getElementById('scheduleList');
  const dayPills = document.querySelectorAll('.day-pill');

  function renderSchedule(dayKey) {
    if (!scheduleList) return;
    const classes = scheduleData[dayKey] || [];
    scheduleList.innerHTML = classes
      .map(
        (item) => `
      <div class="schedule-row">
        <div class="sched-time">${item.time}</div>
        <div class="sched-class">
          <strong>${item.name}</strong>
          <span>${item.coach}</span>
        </div>
        <div class="sched-spots">${item.spots}</div>
        <button type="button" class="btn btn-outline btn-sm" data-open-modal="class" data-plan="${item.name} (${dayKey.toUpperCase()} ${item.time})">
          Reserve Spot
        </button>
      </div>`
      )
      .join('');
  }

  dayPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      dayPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderSchedule(pill.dataset.day);
    });
  });

  renderSchedule('mon');

  // Billing Cycle Toggle (Monthly vs Annual)
  const billingToggle = document.getElementById('billingToggle');
  const labelMonthly = document.getElementById('labelMonthly');
  const labelAnnual = document.getElementById('labelAnnual');
  const priceValues = document.querySelectorAll('.price-amount .value');

  if (billingToggle) {
    billingToggle.addEventListener('click', () => {
      const isAnnual = billingToggle.getAttribute('aria-pressed') !== 'true';
      billingToggle.setAttribute('aria-pressed', String(isAnnual));
      labelMonthly?.classList.toggle('active', !isAnnual);
      labelAnnual?.classList.toggle('active', isAnnual);

      priceValues.forEach((valEl) => {
        const nextPrice = isAnnual ? valEl.dataset.annual : valEl.dataset.monthly;
        valEl.textContent = nextPrice;
        const card = valEl.closest('.price-card');
        const btn = card?.querySelector('[data-open-modal]');
        if (btn) {
          const tier = card.querySelector('h3')?.textContent.trim();
          const cycle = isAnnual ? 'Annual' : 'Monthly';
          btn.dataset.plan = `${tier} ($${nextPrice}/mo • ${cycle})`;
        }
      });
    });
  }

  // Booking Modal Handling (Delegated for dynamic schedule buttons too)
  const modalBackdrop = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const modalPlan = document.getElementById('modalPlan');
  const modalTitle = document.getElementById('modalTitle');
  const modalKicker = document.getElementById('modalKicker');
  const modalForm = document.getElementById('modalForm');
  const modalFeedback = document.getElementById('modalFeedback');

  function openModal(type, planName) {
    if (!modalBackdrop) return;
    modalPlan.value = planName || '7-Day Free Trial';
    if (type === 'membership') {
      modalKicker.textContent = 'START YOUR MEMBERSHIP';
      modalTitle.textContent = 'Lock In Your Ranju Gym Plan';
    } else if (type === 'class') {
      modalKicker.textContent = 'CLASS RESERVATION';
      modalTitle.textContent = 'Reserve Your Floor Spot';
    } else {
      modalKicker.textContent = 'FREE 7-DAY PASS';
      modalTitle.textContent = 'Claim Your Pass at Ranju Gym';
    }
    modalFeedback.textContent = '';
    modalFeedback.className = 'form-feedback';
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.getElementById('modalName')?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      openModal(trigger.dataset.openModal, trigger.dataset.plan);
    }
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop?.classList.contains('open')) {
      closeModal();
    }
  });

  modalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('modalName')?.value.trim();
    const phone = document.getElementById('modalPhone')?.value.trim();
    if (!name || !phone) {
      modalFeedback.textContent = 'Please enter your name and phone or email.';
      modalFeedback.className = 'form-feedback err';
      return;
    }
    modalFeedback.textContent = `Spot reserved for ${name}! Check-in details for "${modalPlan.value}" are ready at the front desk.`;
    modalFeedback.className = 'form-feedback ok';
    modalForm.reset();
    modalPlan.value = 'Confirmed';
  });

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();
    const goal = document.getElementById('contactGoal')?.value;
    if (!name || !email || !email.includes('@')) {
      contactFeedback.textContent = 'Please provide your name and a valid email address.';
      contactFeedback.className = 'form-feedback err';
      return;
    }
    contactFeedback.textContent = `Thanks, ${name}! Your "${goal}" request has been logged. Our Ranju Gym coaching desk will reach out shortly.`;
    contactFeedback.className = 'form-feedback ok';
    contactForm.reset();
  });

  // Footer Year
  const yearNow = document.getElementById('yearNow');
  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }
})();
