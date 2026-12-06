// Raily — Flighty-Inspired Indian Railways App + Scenic Vande Bharat Motion Prototype
(() => {
  const JOURNEYS = [
    {
      id: '22225',
      title: 'Vande Bharat 22225',
      sub: 'Mumbai–Pune Express · 16-Car',
      fromCity: 'Mumbai CSMT',
      fromCode: 'CSMT',
      toCity: 'Pune Jn',
      toCode: 'PUNE',
      depTime: '06:10',
      arrTime: '09:20',
      dur: '3h 10m',
      fromPf: 'Platform 14',
      fromPfShort: 'PF 14',
      toPf: 'Platform 1',
      status: 'On time',
      seat: 'C7-14',
      seatFull: 'C7 · 14 (W)',
      cls: 'Exec. Chair',
      pnr: '482-9104827',
      boardingMin: '12 min',
      boardingSub: 'Coach C7 · front of the train · PF 14',
      scenicTitle: 'Window seat · Western Ghats side',
      scenicSub: 'Best view near Khandala Viaduct · Tap to preview',
      modalTitle: 'Coach C7, window seat<br/>on the Western Ghats side',
      modalSub: 'Best view near Khandala Viaduct, around 07:45.',
      liveryTop: '#F97316',
      liveryBottom: '#1D4ED8',
      islandText: '22225 · ON TIME',
    },
    {
      id: '12952',
      title: 'Tejas Rajdhani 12952',
      sub: 'New Delhi–Mumbai · LHB Smart Rake',
      fromCity: 'New Delhi',
      fromCode: 'NDLS',
      toCity: 'Mumbai Ctrl',
      toCode: 'MMCT',
      depTime: '16:55',
      arrTime: '08:35',
      dur: '15h 40m',
      fromPf: 'Platform 16',
      fromPfShort: 'PF 16',
      toPf: 'Platform 4',
      status: 'On time',
      seat: 'B4-32',
      seatFull: 'B4 · 32 (SL)',
      cls: '3AC Tier',
      pnr: '641-8832194',
      boardingMin: '1h 24m',
      boardingSub: 'Coach B4 · 7th from engine · PF 16',
      scenicTitle: 'Side Lower · Narmada Bridge side',
      scenicSub: 'Golden sunrise near Bharuch Viaduct · Tap to preview',
      modalTitle: 'Coach B4, window berth<br/>on the Narmada River side',
      modalSub: 'Golden sunrise crossing Bharuch Bridge, around 05:18.',
      liveryTop: '#DC2626',
      liveryBottom: '#F59E0B',
      islandText: '12952 · ON TIME',
    },
    {
      id: '22436',
      title: 'Vande Bharat 22436',
      sub: 'New Delhi–Varanasi · 16-Car',
      fromCity: 'New Delhi',
      fromCode: 'NDLS',
      toCity: 'Varanasi Jn',
      toCode: 'BSB',
      depTime: '06:00',
      arrTime: '14:00',
      dur: '8h 00m',
      fromPf: 'Platform 16',
      fromPfShort: 'PF 16',
      toPf: 'Platform 9',
      status: 'On time',
      seat: 'E2-08',
      seatFull: 'E2 · 08 (W)',
      cls: 'Exec. Chair',
      pnr: '219-4051738',
      boardingMin: '6h 10m',
      boardingSub: 'Coach E2 · mid-train · PF 16',
      scenicTitle: 'Window seat · Ganga Ghat sunrise side',
      scenicSub: 'Best river view near Prayagraj Sangam · Tap to preview',
      modalTitle: 'Coach E2, window seat<br/>on the Ganga Sangam side',
      modalSub: 'Best view crossing Prayagraj Bridge, around 12:08.',
      liveryTop: '#2563EB',
      liveryBottom: '#0EA5E9',
      islandText: '22436 · ON TIME',
    },
  ];

  const BOOK_TRAINS = [
    {
      num: '12952',
      name: 'Tejas Rajdhani',
      dur: '15h',
      durSub: '40 MIN',
      ontime: '94% On Time',
      ontimeColor: '#18A957',
      route: 'New Delhi to Mumbai',
      dep: 'NDLS 4:55 PM',
      arr: 'MMCT 8:35 AM',
      fromCode: 'NDLS',
      toCode: 'MMCT',
      depShort: '16:55 · PF 16',
      arrShort: '08:35 · PF 4',
      classes: [
        { cls: '3A', price: 2045, tatkalPrice: 2495, avail: 'AVL 24', tatkalAvail: 'AVL 9', status: 'avl', coach: 'B4' },
        { cls: '2A', price: 2910, tatkalPrice: 3440, avail: 'AVL 11', tatkalAvail: 'AVL 4', status: 'avl', coach: 'A2' },
        { cls: '1A', price: 4820, tatkalPrice: 4820, avail: 'AVL 3', tatkalAvail: 'WL 1', status: 'avl', coach: 'H1' },
      ],
    },
    {
      num: '12954',
      name: 'August Kranti',
      dur: '17h',
      durSub: '05 MIN',
      ontime: '88% On Time',
      ontimeColor: '#18A957',
      route: 'Nizamuddin to Mumbai',
      dep: 'NZM 5:15 PM',
      arr: 'MMCT 10:20 AM',
      fromCode: 'NZM',
      toCode: 'MMCT',
      depShort: '17:15 · PF 7',
      arrShort: '10:20 · PF 2',
      classes: [
        { cls: '3A', price: 1980, tatkalPrice: 2410, avail: 'AVL 42', tatkalAvail: 'AVL 14', status: 'avl', coach: 'B6' },
        { cls: '2A', price: 2840, tatkalPrice: 3320, avail: 'RAC 4', tatkalAvail: 'AVL 6', status: 'rac', coach: 'A1' },
        { cls: '1A', price: 4690, tatkalPrice: 4690, avail: 'AVL 2', tatkalAvail: 'WL 2', status: 'avl', coach: 'H1' },
      ],
    },
    {
      num: '12904',
      name: 'Golden Temple Mail',
      dur: '18h',
      durSub: '15 MIN',
      ontime: 'Avg 18m late',
      ontimeColor: '#D97706',
      route: 'Nizamuddin to Mumbai',
      dep: 'NZM 4:00 AM',
      arr: 'MMCT 10:15 PM',
      fromCode: 'NZM',
      toCode: 'MMCT',
      depShort: '04:00 · PF 3',
      arrShort: '22:15 · PF 5',
      classes: [
        { cls: 'SL', price: 645, tatkalPrice: 845, avail: 'AVL 68', tatkalAvail: 'AVL 22', status: 'avl', coach: 'S5' },
        { cls: '3A', price: 1720, tatkalPrice: 2150, avail: 'WL 5', tatkalAvail: 'AVL 8', status: 'wl', coach: 'B2' },
        { cls: '2A', price: 2480, tatkalPrice: 2980, avail: 'AVL 9', tatkalAvail: 'AVL 3', status: 'avl', coach: 'A3' },
      ],
    },
  ];

  let activeJourneyIdx = 0;
  let tatkalEnabled = false;
  let routeSwapped = false;
  let selectedTrainIdx = 0;
  let selectedClassIdx = 0;
  let selectedBerth = 'Side Lower';
  let alertsEnabled = true;

  // DOM Elements
  const iosStatusBar = document.getElementById('iosStatusBar');
  const islandLive = document.getElementById('islandLive');
  const screens = document.querySelectorAll('.app-screen');
  const fnavBtns = document.querySelectorAll('.fnav-btn');
  const qnavBtns = document.querySelectorAll('.qnav-btn');
  const segBtns = document.querySelectorAll('#journeySegControl .seg-btn');
  const segThumb = document.getElementById('journeySegThumb');
  const toastEl = document.getElementById('iosToast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // Navigate between app screens with synchronized status bar & nav state
  function switchScreen(screenId) {
    screens.forEach((s) => {
      const isMatch = s.id === `screen-${screenId}`;
      s.classList.toggle('active', isMatch);
      if (isMatch) {
        const darkTop = s.dataset.theme === 'dark-top';
        iosStatusBar.classList.toggle('light', darkTop);
      }
    });
    fnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));
    qnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));

    // Re-trigger bar grow animation on telemetry screen
    if (screenId === 'telemetry') {
      document.querySelectorAll('.fc-fill').forEach((bar) => {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      });
    }
  }

  fnavBtns.forEach((btn) => btn.addEventListener('click', () => switchScreen(btn.dataset.screen)));
  qnavBtns.forEach((btn) => btn.addEventListener('click', () => switchScreen(btn.dataset.screen)));
  document.querySelectorAll('[data-goto]').forEach((el) =>
    el.addEventListener('click', () => switchScreen(el.dataset.goto))
  );

  // Render active scenic journey
  function renderJourney() {
    const j = JOURNEYS[activeJourneyIdx];
    document.getElementById('jcTitle').textContent = j.title;
    document.getElementById('jcSub').textContent = j.sub;
    document.getElementById('jcSeatLabel').textContent = j.seat;
    document.getElementById('jcFromCity').textContent = j.fromCity;
    document.getElementById('jcToCity').textContent = j.toCity;
    document.getElementById('jcDepTime').textContent = j.depTime;
    document.getElementById('jcArrTime').textContent = j.arrTime;
    document.getElementById('jcDur').textContent = j.dur;
    document.getElementById('jcFromPf').textContent = j.fromPf;
    document.getElementById('jcToPf').textContent = j.toPf;
    document.getElementById('jcStatus').textContent = j.status;
    document.getElementById('jcBoardingTitle').innerHTML = `Boarding opens in <em class="txt-green">${j.boardingMin}</em>`;
    document.getElementById('jcBoardingSub').textContent = j.boardingSub;
    document.getElementById('jcPfBadge').textContent = `↗ ${j.fromPfShort}`;
    document.getElementById('jcScenicTitle').textContent = j.scenicTitle;
    document.getElementById('jcScenicSub').textContent = j.scenicSub;
    document.getElementById('trainLiveryTop').setAttribute('fill', j.liveryTop);
    document.getElementById('trainLiveryBottom').setAttribute('fill', j.liveryBottom);
    islandLive.textContent = j.islandText;

    // Update Window Modal & Ticket Modal copy
    document.getElementById('winSeatBadge').textContent = j.seat;
    document.getElementById('winModalTitle').innerHTML = j.modalTitle;
    document.getElementById('winModalSub').textContent = j.modalSub;

    document.getElementById('tmTrainTitle').textContent = j.title;
    document.getElementById('tmFromCode').textContent = j.fromCode;
    document.getElementById('tmToCode').textContent = j.toCode;
    document.getElementById('tmFromTime').textContent = `${j.depTime} · ${j.fromPfShort}`;
    document.getElementById('tmToTime').textContent = `${j.arrTime} · ${j.toPf.replace('Platform ', 'PF ')}`;
    document.getElementById('tmPnr').textContent = j.pnr;
    document.getElementById('tmSeat').textContent = j.seatFull;
    document.getElementById('tmClass').textContent = j.cls;

    // Hero dots
    const dotsWrap = document.getElementById('heroTrainDots');
    dotsWrap.innerHTML = JOURNEYS.map(
      (_, i) => `<button class="hero-dot ${i === activeJourneyIdx ? 'active' : ''}" data-jidx="${i}" aria-label="Journey ${i + 1}"></button>`
    ).join('');
    dotsWrap.querySelectorAll('.hero-dot').forEach((d) =>
      d.addEventListener('click', () => {
        activeJourneyIdx = Number(d.dataset.jidx);
        renderJourney();
      })
    );
  }

  document.getElementById('cycleTrainBtn').addEventListener('click', () => {
    activeJourneyIdx = (activeJourneyIdx + 1) % JOURNEYS.length;
    renderJourney();
    showToast(`Switched to ${JOURNEYS[activeJourneyIdx].title}`);
  });
  document.getElementById('openBookShortcut').addEventListener('click', () => switchScreen('book'));

  // Segmented Control (Overview | Live | Tickets)
  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.seg);
      segBtns.forEach((b) => b.classList.toggle('active', b === btn));
      segThumb.style.transform = `translateX(${idx * 100}%)`;
      if (btn.dataset.action === 'live') {
        setTimeout(() => switchScreen('map'), 180);
      } else if (btn.dataset.action === 'tickets') {
        setTimeout(() => openTicketModal(), 160);
      }
    });
  });

  // Modals (Window Seat Preview & Digital QR Ticket)
  const windowModal = document.getElementById('windowModal');
  const ticketModal = document.getElementById('ticketModal');

  function openWindowModal() {
    windowModal.classList.add('open');
    windowModal.setAttribute('aria-hidden', 'false');
  }
  function closeWindowModal() {
    windowModal.classList.remove('open');
    windowModal.setAttribute('aria-hidden', 'true');
  }
  function openTicketModal() {
    ticketModal.classList.add('open');
    ticketModal.setAttribute('aria-hidden', 'false');
  }
  function closeTicketModal() {
    ticketModal.classList.remove('open');
    ticketModal.setAttribute('aria-hidden', 'true');
  }

  ['jcSeatBtn', 'detailWindowBtn', 'openWindowDemoBtn', 'mapWindowSeatBtn', 'telemetrySeatBtn', 'qbScenicBtn'].forEach(
    (id) => document.getElementById(id)?.addEventListener('click', openWindowModal)
  );
  document.getElementById('closeWindowModalBtn').addEventListener('click', closeWindowModal);
  windowModal.addEventListener('click', (e) => { if (e.target === windowModal) closeWindowModal(); });

  ['showTicketBtn', 'openTicketDemoBtn'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', openTicketModal)
  );
  ['closeTicketModalBtn', 'doneTicketBtn'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', closeTicketModal)
  );
  ticketModal.addEventListener('click', (e) => { if (e.target === ticketModal) closeTicketModal(); });

  // Interactive Tilt Parallax inside the Scenic Train Window!
  const winZone = document.getElementById('winParallaxZone');
  const winLayer = document.getElementById('winParallaxLayer');
  winZone.addEventListener('mousemove', (e) => {
    const rect = winZone.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    winLayer.style.transform = `translate(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px)`;
  });
  winZone.addEventListener('mouseleave', () => {
    winLayer.style.transform = 'translate(0px, 0px)';
  });

  // Journey details shortcuts
  document.getElementById('jumpToMapBtn').addEventListener('click', () => switchScreen('map'));
  document.getElementById('detailForecastBtn').addEventListener('click', () => switchScreen('telemetry'));
  document.getElementById('detailBoardingBtn').addEventListener('click', () => {
    switchScreen('map');
    showToast(`Live Platform Guidance · ${JOURNEYS[activeJourneyIdx].fromPf}`);
  });

  // Screen 2: Live Map Interactions & Animated Train Marker Along SVG Rail Path
  const routePath = document.getElementById('activeRoutePath');
  const trainMarker = document.getElementById('liveTrainMarker');
  let routeT = 0.54;
  function animateTrainAlongPath() {
    if (routePath && trainMarker && routePath.getTotalLength) {
      routeT += 0.00055;
      if (routeT > 0.88) routeT = 0.14;
      const len = routePath.getTotalLength();
      const pt = routePath.getPointAtLength(len * routeT);
      trainMarker.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }
    requestAnimationFrame(animateTrainAlongPath);
  }
  requestAnimationFrame(animateTrainAlongPath);

  const mapCanvas = document.getElementById('indiaMapCanvas');
  document.getElementById('expandSheetBtn').addEventListener('click', () => {
    mapCanvas.classList.toggle('expanded');
  });
  document.getElementById('sheetHandleBar').addEventListener('click', () => {
    mapCanvas.classList.toggle('expanded');
  });
  document.getElementById('mapCloseBtn').addEventListener('click', () => switchScreen('journeys'));
  document.getElementById('inboundRakeBtn').addEventListener('click', () => switchScreen('telemetry'));
  document.getElementById('toggleMapViewBtn').addEventListener('click', () => {
    showToast('Switched map layer: Satellite Terrain');
  });
  document.getElementById('liveShareBtn').addEventListener('click', () => {
    showToast('Live rail link copied · raily.in/12952');
  });
  document.getElementById('myTrainMenuBtn').addEventListener('click', () => {
    switchScreen('telemetry');
  });
  document.getElementById('alertsToggleBtn').addEventListener('click', (e) => {
    alertsEnabled = !alertsEnabled;
    e.currentTarget.classList.toggle('on', alertsEnabled);
    document.getElementById('alertsLabel').textContent = alertsEnabled ? 'Alerts On' : 'Alerts Off';
    showToast(alertsEnabled ? 'Live delay & platform alerts active' : 'Train alerts paused');
  });
  ['copyPnrBtn', 'pastePnrBtn'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', () => showToast('PNR 482-9104827 copied'))
  );

  // Screen 4: Search & Book (IRCTC Class Fares + Tatkal Toggle + Live Booking)
  const bookList = document.getElementById('bookResultsList');
  const qbSummary = document.getElementById('qbSummary');
  const confirmBookBtn = document.getElementById('confirmBookBtn');

  function formatINR(num) {
    return '₹' + num.toLocaleString('en-IN');
  }

  function renderBookResults() {
    bookList.innerHTML = BOOK_TRAINS.map((tr, tIdx) => {
      const routeTitle = routeSwapped ? tr.route.split(' to ').reverse().join(' to ') : tr.route;
      const clsHtml = tr.classes
        .map((c, cIdx) => {
          const isSel = tIdx === selectedTrainIdx && cIdx === selectedClassIdx;
          const price = tatkalEnabled ? c.tatkalPrice : c.price;
          const avail = tatkalEnabled ? c.tatkalAvail : c.avail;
          const stClass = avail.startsWith('AVL') ? 'avl' : avail.startsWith('RAC') ? 'rac' : 'wl';
          return `
            <button class="cls-pill ${isSel ? 'selected' : ''}" data-tidx="${tIdx}" data-cidx="${cIdx}">
              <div class="cls-top"><span>${c.cls}</span><span>${formatINR(price)}</span></div>
              <span class="cls-avail ${stClass}">${avail}</span>
            </button>
          `;
        })
        .join('');

      return `
        <div class="b-train-item">
          <div class="b-top">
            <div class="b-dur"><strong>${tr.dur}</strong><span>${tr.durSub}</span></div>
            <div class="b-info">
              <div class="b-info-l1">
                <span>${tr.num} · ${tr.name}</span>
                <span style="color:${tr.ontimeColor}">${tr.ontime}</span>
              </div>
              <h4>${routeTitle}</h4>
              <div class="b-times">
                <span>↗ ${tr.dep}</span>
                <span>↘ ${tr.arr}</span>
              </div>
            </div>
          </div>
          <div class="class-grid">${clsHtml}</div>
        </div>
      `;
    }).join('');

    bookList.querySelectorAll('.cls-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        selectedTrainIdx = Number(pill.dataset.tidx);
        selectedClassIdx = Number(pill.dataset.cidx);
        renderBookResults();
      });
    });

    const tr = BOOK_TRAINS[selectedTrainIdx];
    const cls = tr.classes[selectedClassIdx];
    const price = tatkalEnabled ? cls.tatkalPrice : cls.price;
    qbSummary.textContent = `${tr.num} · ${cls.cls} (${cls.coach}) · ${selectedBerth}`;
    confirmBookBtn.textContent = `BOOK TICKET · ${formatINR(price)}`;
  }

  document.getElementById('swapRouteBtn').addEventListener('click', (e) => {
    routeSwapped = !routeSwapped;
    e.currentTarget.textContent = routeSwapped ? 'MMCT ⇄ NDLS' : 'NDLS ⇄ MMCT';
    renderBookResults();
    showToast(routeSwapped ? 'Route reversed: MMCT → NDLS' : 'Route: NDLS → MMCT');
  });

  document.getElementById('toggleQuotaBtn').addEventListener('click', (e) => {
    tatkalEnabled = !tatkalEnabled;
    e.currentTarget.textContent = tatkalEnabled ? 'Tatkal On' : 'Tatkal Off';
    document.getElementById('quotaStatusLabel').textContent = tatkalEnabled
      ? 'TATKAL QUOTA · INSTANT CONFIRM'
      : 'GENERAL QUOTA · LIVE IRCTC';
    renderBookResults();
    showToast(tatkalEnabled ? 'Switched to Tatkal Quota fares' : 'Switched to General Quota fares');
  });

  document.querySelectorAll('#berthPills .b-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedBerth = btn.dataset.berth;
      document.querySelectorAll('#berthPills .b-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderBookResults();
    });
  });

  confirmBookBtn.addEventListener('click', () => {
    const tr = BOOK_TRAINS[selectedTrainIdx];
    const cls = tr.classes[selectedClassIdx];
    const pnr = `${Math.floor(200 + Math.random() * 700)}-${Math.floor(1000000 + Math.random() * 8999999)}`;
    const seatNo = Math.floor(10 + Math.random() * 52);

    document.getElementById('tmTrainTitle').textContent = `${tr.name} ${tr.num}`;
    document.getElementById('tmFromCode').textContent = routeSwapped ? tr.toCode : tr.fromCode;
    document.getElementById('tmToCode').textContent = routeSwapped ? tr.fromCode : tr.toCode;
    document.getElementById('tmFromTime').textContent = tr.depShort;
    document.getElementById('tmToTime').textContent = tr.arrShort;
    document.getElementById('tmPnr').textContent = pnr;
    document.getElementById('tmSeat').textContent = `${cls.coach} · ${seatNo} (${selectedBerth})`;
    document.getElementById('tmClass').textContent = `${cls.cls} · ${tatkalEnabled ? 'Tatkal' : 'General'}`;

    openTicketModal();
    showToast(`Ticket booked! PNR ${pnr}`);
  });

  // Initial render
  renderJourney();
  renderBookResults();
})();
