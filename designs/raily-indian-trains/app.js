// Raily v2 — Soft Minimal Indian Railways Prototype
(() => {
  const JOURNEYS = [
    {
      title: 'Vande Bharat 22225',
      sub: 'Mumbai to Pune · 16-Car',
      fromCity: 'Mumbai',
      fromCode: 'CSMT',
      toCity: 'Pune',
      toCode: 'PUNE',
      depTime: '06:10',
      arrTime: '09:20',
      dur: '3h 10m',
      fromPf: 'PF 14',
      toPf: 'Platform 1',
      status: 'On time',
      seat: 'C7-14',
      seatFull: 'C7 · 14 (W)',
      cls: 'Exec. Chair',
      pnr: '482-9104827',
      boardingMin: '12 min',
      boardingSub: 'Coach C7 · front of the train',
      scenicTitle: 'Window seat · Western Ghats side',
      scenicSub: 'Best view near Khandala, around 07:45',
      modalTitle: 'Coach C7, window seat<br/>on the Western Ghats side',
      modalSub: 'Best view near Khandala, around 07:45.',
      liveryTop: '#E87A3E',
      liveryBottom: '#2A4D8F',
      islandText: '22225 · ON TIME',
    },
    {
      title: 'Tejas Rajdhani 12952',
      sub: 'New Delhi to Mumbai · Smart Rake',
      fromCity: 'New Delhi',
      fromCode: 'NDLS',
      toCity: 'Mumbai',
      toCode: 'MMCT',
      depTime: '16:55',
      arrTime: '08:35',
      dur: '15h 40m',
      fromPf: 'PF 16',
      toPf: 'Platform 4',
      status: 'On time',
      seat: 'B4-32',
      seatFull: 'B4 · 32 (SL)',
      cls: '3AC Tier',
      pnr: '641-8832194',
      boardingMin: '1h 24m',
      boardingSub: 'Coach B4 · 7th from engine',
      scenicTitle: 'Window berth · Narmada River side',
      scenicSub: 'Sunrise near Bharuch Bridge, around 05:18',
      modalTitle: 'Coach B4, window berth<br/>on the Narmada River side',
      modalSub: 'Golden sunrise crossing Bharuch Bridge, around 05:18.',
      liveryTop: '#B93838',
      liveryBottom: '#C98A2E',
      islandText: '12952 · ON TIME',
    },
    {
      title: 'Vande Bharat 22436',
      sub: 'New Delhi to Varanasi · 16-Car',
      fromCity: 'New Delhi',
      fromCode: 'NDLS',
      toCity: 'Varanasi',
      toCode: 'BSB',
      depTime: '06:00',
      arrTime: '14:00',
      dur: '8h 00m',
      fromPf: 'PF 16',
      toPf: 'Platform 9',
      status: 'On time',
      seat: 'E2-08',
      seatFull: 'E2 · 08 (W)',
      cls: 'Exec. Chair',
      pnr: '219-4051738',
      boardingMin: '6h 10m',
      boardingSub: 'Coach E2 · mid-train',
      scenicTitle: 'Window seat · Ganga Sangam side',
      scenicSub: 'Best river view near Prayagraj, around 12:08',
      modalTitle: 'Coach E2, window seat<br/>on the Ganga Sangam side',
      modalSub: 'Best view crossing Prayagraj Bridge, around 12:08.',
      liveryTop: '#3563B0',
      liveryBottom: '#5B8FD9',
      islandText: '22436 · ON TIME',
    },
  ];

  const BOOK_TRAINS = [
    {
      num: '12952',
      name: 'Tejas Rajdhani',
      ontime: '94% on time',
      mutedStatus: false,
      dep: '16:55',
      dur: '15h 40m',
      arr: '08:35',
      fromCode: 'NDLS',
      toCode: 'MMCT',
      depShort: '16:55 · PF 16',
      arrShort: '08:35 · PF 4',
      classes: [
        { cls: '3A', price: 2045, tatkalPrice: 2495, avail: '24 left', tatkalAvail: '9 left', coach: 'B4' },
        { cls: '2A', price: 2910, tatkalPrice: 3440, avail: '11 left', tatkalAvail: '4 left', coach: 'A2' },
        { cls: '1A', price: 4820, tatkalPrice: 4820, avail: '3 left', tatkalAvail: 'WL 1', coach: 'H1' },
      ],
    },
    {
      num: '12954',
      name: 'August Kranti',
      ontime: '88% on time',
      mutedStatus: false,
      dep: '17:15',
      dur: '17h 05m',
      arr: '10:20',
      fromCode: 'NZM',
      toCode: 'MMCT',
      depShort: '17:15 · PF 7',
      arrShort: '10:20 · PF 2',
      classes: [
        { cls: '3A', price: 1980, tatkalPrice: 2410, avail: '42 left', tatkalAvail: '14 left', coach: 'B6' },
        { cls: '2A', price: 2840, tatkalPrice: 3320, avail: 'RAC 4', tatkalAvail: '6 left', coach: 'A1' },
        { cls: '1A', price: 4690, tatkalPrice: 4690, avail: '2 left', tatkalAvail: 'WL 2', coach: 'H1' },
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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }

  function switchScreen(screenId) {
    screens.forEach((s) => {
      const isMatch = s.id === `screen-${screenId}`;
      s.classList.toggle('active', isMatch);
      if (isMatch) {
        iosStatusBar.classList.toggle('light', s.dataset.theme === 'dark-top');
      }
    });
    fnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));
    qnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));

    if (screenId === 'telemetry') {
      document.querySelectorAll('.fc-fill').forEach((bar) => {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      });
    }
  }

  fnavBtns.forEach((b) => b.addEventListener('click', () => switchScreen(b.dataset.screen)));
  qnavBtns.forEach((b) => b.addEventListener('click', () => switchScreen(b.dataset.screen)));
  document.querySelectorAll('[data-goto]').forEach((el) =>
    el.addEventListener('click', () => switchScreen(el.dataset.goto))
  );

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
    document.getElementById('jcBoardingTitle').innerHTML = `Boarding opens in <em class="txt-sage">${j.boardingMin}</em>`;
    document.getElementById('jcBoardingSub').textContent = j.boardingSub;
    document.getElementById('jcScenicTitle').textContent = j.scenicTitle;
    document.getElementById('jcScenicSub').textContent = j.scenicSub;
    document.getElementById('trainLiveryTop').setAttribute('fill', j.liveryTop);
    document.getElementById('trainLiveryBottom').setAttribute('fill', j.liveryBottom);
    islandLive.textContent = j.islandText;

    document.getElementById('winSeatBadge').textContent = j.seat;
    document.getElementById('winModalTitle').innerHTML = j.modalTitle;
    document.getElementById('winModalSub').textContent = j.modalSub;

    document.getElementById('tmTrainTitle').textContent = j.title;
    document.getElementById('tmFromCode').textContent = j.fromCode;
    document.getElementById('tmToCode').textContent = j.toCode;
    document.getElementById('tmFromTime').textContent = `${j.depTime} · ${j.fromPf}`;
    document.getElementById('tmToTime').textContent = `${j.arrTime} · ${j.toPf.replace('Platform ', 'PF ')}`;
    document.getElementById('tmPnr').textContent = j.pnr;
    document.getElementById('tmSeat').textContent = j.seatFull;
    document.getElementById('tmClass').textContent = j.cls;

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
    showToast(JOURNEYS[activeJourneyIdx].title);
  });
  document.getElementById('openBookShortcut').addEventListener('click', () => switchScreen('book'));

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.seg);
      segBtns.forEach((b) => b.classList.toggle('active', b === btn));
      segThumb.style.transform = `translateX(${idx * 100}%)`;
      if (btn.dataset.action === 'live') setTimeout(() => switchScreen('map'), 160);
      if (btn.dataset.action === 'tickets') setTimeout(() => openTicketModal(), 150);
    });
  });

  const windowModal = document.getElementById('windowModal');
  const ticketModal = document.getElementById('ticketModal');
  const openWindowModal = () => { windowModal.classList.add('open'); windowModal.setAttribute('aria-hidden', 'false'); };
  const closeWindowModal = () => { windowModal.classList.remove('open'); windowModal.setAttribute('aria-hidden', 'true'); };
  const openTicketModal = () => { ticketModal.classList.add('open'); ticketModal.setAttribute('aria-hidden', 'false'); };
  const closeTicketModal = () => { ticketModal.classList.remove('open'); ticketModal.setAttribute('aria-hidden', 'true'); };

  ['jcSeatBtn', 'detailWindowBtn', 'openWindowDemoBtn', 'mapWindowSeatBtn'].forEach(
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

  // Subtle tilt parallax inside window modal
  const winZone = document.getElementById('winParallaxZone');
  const winLayer = document.getElementById('winParallaxLayer');
  winZone.addEventListener('mousemove', (e) => {
    const r = winZone.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    winLayer.style.transform = `translate(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px)`;
  });
  winZone.addEventListener('mouseleave', () => { winLayer.style.transform = 'translate(0, 0)'; });

  document.getElementById('jumpToMapBtn').addEventListener('click', () => switchScreen('map'));
  document.getElementById('detailBoardingBtn').addEventListener('click', () => switchScreen('map'));

  // Animate live train dot along SVG corridor
  const routePath = document.getElementById('activeRoutePath');
  const trainMarker = document.getElementById('liveTrainMarker');
  let routeT = 0.52;
  function animateTrain() {
    if (routePath && trainMarker && routePath.getTotalLength) {
      routeT += 0.00045;
      if (routeT > 0.88) routeT = 0.14;
      const pt = routePath.getPointAtLength(routePath.getTotalLength() * routeT);
      trainMarker.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }
    requestAnimationFrame(animateTrain);
  }
  requestAnimationFrame(animateTrain);

  const mapCanvas = document.getElementById('indiaMapCanvas');
  document.getElementById('expandSheetBtn').addEventListener('click', () => mapCanvas.classList.toggle('expanded'));
  document.getElementById('sheetHandleBar').addEventListener('click', () => mapCanvas.classList.toggle('expanded'));
  document.getElementById('inboundRakeBtn').addEventListener('click', () => switchScreen('telemetry'));
  document.getElementById('liveShareBtn').addEventListener('click', () => showToast('Live trip link copied'));
  document.getElementById('copyPnrBtn').addEventListener('click', () => showToast('PNR 482-9104827 copied'));
  document.getElementById('alertsToggleBtn').addEventListener('click', (e) => {
    alertsEnabled = !alertsEnabled;
    e.currentTarget.classList.toggle('off', !alertsEnabled);
    e.currentTarget.textContent = alertsEnabled ? 'Alerts on' : 'Alerts off';
    showToast(alertsEnabled ? 'Live delay alerts on' : 'Alerts paused');
  });

  // Minimal Booking Results
  const bookList = document.getElementById('bookResultsList');
  const qbSummary = document.getElementById('qbSummary');
  const confirmBookBtn = document.getElementById('confirmBookBtn');
  const fmtINR = (n) => '₹' + n.toLocaleString('en-IN');

  function renderBookResults() {
    bookList.innerHTML = BOOK_TRAINS.map((tr, tIdx) => {
      const clsHtml = tr.classes
        .map((c, cIdx) => {
          const sel = tIdx === selectedTrainIdx && cIdx === selectedClassIdx;
          const price = tatkalEnabled ? c.tatkalPrice : c.price;
          const avail = tatkalEnabled ? c.tatkalAvail : c.avail;
          return `
            <button class="cls-pill ${sel ? 'selected' : ''}" data-tidx="${tIdx}" data-cidx="${cIdx}">
              <strong>${c.cls} &nbsp;${fmtINR(price)}</strong>
              <span>${avail}</span>
            </button>
          `;
        })
        .join('');
      return `
        <div class="b-card">
          <div class="b-l1">
            <strong>${tr.name} · ${tr.num}</strong>
            <span class="${tr.mutedStatus ? 'muted' : ''}">${tr.ontime}</span>
          </div>
          <div class="b-times-strip">
            <b>${tr.dep}</b>
            <span>— &nbsp;${tr.dur}&nbsp; —</span>
            <b>${tr.arr}</b>
          </div>
          <div class="class-grid">${clsHtml}</div>
        </div>
      `;
    }).join('');

    bookList.querySelectorAll('.cls-pill').forEach((p) =>
      p.addEventListener('click', () => {
        selectedTrainIdx = Number(p.dataset.tidx);
        selectedClassIdx = Number(p.dataset.cidx);
        renderBookResults();
      })
    );

    const tr = BOOK_TRAINS[selectedTrainIdx];
    const cls = tr.classes[selectedClassIdx];
    const price = tatkalEnabled ? cls.tatkalPrice : cls.price;
    qbSummary.textContent = `Coach ${cls.coach} · ${cls.cls} · ${selectedBerth}`;
    confirmBookBtn.textContent = `Book ticket · ${fmtINR(price)}`;
  }

  document.getElementById('swapRouteBtn').addEventListener('click', () => {
    routeSwapped = !routeSwapped;
    document.getElementById('routeStripLabel').innerHTML = routeSwapped
      ? 'MMCT &nbsp;→&nbsp; NDLS'
      : 'NDLS &nbsp;→&nbsp; MMCT';
    showToast(routeSwapped ? 'Route reversed: MMCT → NDLS' : 'Route: NDLS → MMCT');
  });

  document.getElementById('toggleQuotaBtn').addEventListener('click', (e) => {
    tatkalEnabled = !tatkalEnabled;
    e.currentTarget.classList.toggle('on', tatkalEnabled);
    e.currentTarget.textContent = tatkalEnabled ? 'Tatkal' : 'General';
    renderBookResults();
    showToast(tatkalEnabled ? 'Tatkal quota fares' : 'General quota fares');
  });

  document.querySelectorAll('#berthPills .b-pill').forEach((b) =>
    b.addEventListener('click', () => {
      selectedBerth = b.dataset.berth;
      document.querySelectorAll('#berthPills .b-pill').forEach((el) => el.classList.toggle('active', el === b));
      renderBookResults();
    })
  );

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
    showToast(`Booked · PNR ${pnr}`);
  });

  renderJourney();
  renderBookResults();
})();
