// Raily v3 — Detailed Minimal Indian Railways Prototype
(() => {
  const JUNCTIONS = {
    NDLS: { name: 'New Delhi', km: '0 km', pf: 'PF 16', info: 'Departed 16:55 · On time', speed: '0 km/h', left: '1,384 km left', eta: 'Origin' },
    MTJ: { name: 'Mathura Jn', km: '141 km', pf: 'PF 2', info: 'Passed 18:24 · Non-stop', speed: '128 km/h', left: '1,243 km left', eta: 'Passed' },
    KOTA: { name: 'Kota Junction', km: '465 km', pf: 'PF 1', info: '5m halt · 4m early (21:41)', speed: '122 km/h', left: '919 km left', eta: 'Departed' },
    RTM: { name: 'Ratlam Jn', km: '731 km', pf: 'PF 4', info: '2m halt · On time (00:46)', speed: '118 km/h', left: '653 km left', eta: 'Departed' },
    BRC: { name: 'Vadodara Jn', km: '992 km', pf: 'PF 2', info: 'Next stop · 42 km away (03:12)', speed: '118 km/h', left: '392 km left', eta: 'ETA 03:12' },
    ST: { name: 'Surat', km: '1,121 km', pf: 'PF 1', info: 'Upcoming · 5m halt (04:55)', speed: '124 km/h', left: '263 km left', eta: 'ETA 04:55' },
    MMCT: { name: 'Mumbai Central', km: '1,384 km', pf: 'PF 4', info: 'Destination · Est. 6m early', speed: '118 km/h', left: '642 km left', eta: 'ETA 08:29' },
  };

  const COACHES = [
    { code: 'ENG', pos: 'Locomotive · WAP-7 (6,350 HP)', cls: 'Electric · 130 km/h' },
    { code: 'H1', pos: '1st from engine · North end', cls: '1AC · First Class' },
    { code: 'A1', pos: '2nd from engine · North end', cls: '2AC · Two-Tier' },
    { code: 'A2', pos: '3rd from engine · North end', cls: '2AC · Two-Tier' },
    { code: 'B1', pos: '4th from engine · Mid-north', cls: '3AC · Three-Tier' },
    { code: 'B2', pos: '5th from engine · Mid-train', cls: '3AC · Three-Tier' },
    { code: 'B3', pos: '6th from engine · Mid-train', cls: '3AC · Three-Tier' },
    { code: 'B4', pos: '7th from engine · Your coach', cls: '3AC · Seat 32 UB' },
    { code: 'B5', pos: '8th from engine · Mid-south', cls: '3AC · Three-Tier' },
    { code: 'B6', pos: '9th from engine · South end', cls: '3AC · Three-Tier' },
  ];

  const JOURNEYS = [
    {
      title: 'Vande Bharat 22225',
      sub: 'Mumbai to Pune · 16-Car · 192 km',
      fromCity: 'Mumbai CSMT',
      fromCode: 'CSMT',
      toCity: 'Pune Jn',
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
      boardingSub: 'Coach C7 · 3rd from front · PF 14 north',
      scenicTitle: 'Window seat · Western Ghats side',
      scenicSub: 'Best view near Khandala, around 07:45',
      modalTitle: 'Coach C7, window seat<br/>on the Western Ghats side',
      modalSub: 'Best view near Khandala, around 07:45.',
      liveryTop: '#E87A3E',
      liveryBottom: '#2A4D8F',
    },
    {
      title: 'Tejas Rajdhani 12952',
      sub: 'New Delhi to Mumbai · LHB · 1,384 km',
      fromCity: 'New Delhi',
      fromCode: 'NDLS',
      toCity: 'Mumbai Ctrl',
      toCode: 'MMCT',
      depTime: '16:55',
      arrTime: '08:29',
      dur: '15h 40m',
      fromPf: 'PF 16',
      toPf: 'Platform 4',
      status: 'On time',
      seat: 'B4-32',
      seatFull: 'B4 · 32 (UB)',
      cls: '3AC Tier',
      pnr: '641-8832194',
      boardingMin: '1h 24m',
      boardingSub: 'Coach B4 · 7th from engine · PF 16',
      scenicTitle: 'Window berth · Narmada River side',
      scenicSub: 'Sunrise near Bharuch Bridge, around 05:18',
      modalTitle: 'Coach B4, window berth<br/>on the Narmada River side',
      modalSub: 'Golden sunrise crossing Bharuch Bridge, around 05:18.',
      liveryTop: '#B93838',
      liveryBottom: '#C98A2E',
    },
  ];

  const BOOK_TRAINS = [
    {
      num: '12952',
      name: 'Tejas Rajdhani',
      meta: 'LHB Smart · Pantry · 6 halts · PF 16',
      ontime: '94% on time',
      dep: '16:55',
      dur: '15h 40m',
      arr: '08:35',
      fromCode: 'NDLS',
      toCode: 'MMCT',
      depShort: '16:55 · PF 16',
      arrShort: '08:35 · PF 4',
      classes: [
        { cls: '3A', price: 2045, tatkalPrice: 2495, avail: '24 left · CNF', tatkalAvail: '9 left · CNF', coach: 'B4 (7th)' },
        { cls: '2A', price: 2910, tatkalPrice: 3440, avail: '11 left · CNF', tatkalAvail: '4 left · CNF', coach: 'A2 (3rd)' },
        { cls: '1A', price: 4820, tatkalPrice: 4820, avail: '3 left · CNF', tatkalAvail: 'WL 1 · 78%', coach: 'H1 (1st)' },
      ],
    },
    {
      num: '12954',
      name: 'August Kranti',
      meta: 'LHB Express · Pantry · 9 halts · PF 7',
      ontime: '88% on time',
      dep: '17:15',
      dur: '17h 05m',
      arr: '10:20',
      fromCode: 'NZM',
      toCode: 'MMCT',
      depShort: '17:15 · PF 7',
      arrShort: '10:20 · PF 2',
      classes: [
        { cls: '3A', price: 1980, tatkalPrice: 2410, avail: '42 left · CNF', tatkalAvail: '14 left · CNF', coach: 'B6 (9th)' },
        { cls: '2A', price: 2840, tatkalPrice: 3320, avail: 'RAC 4 · 92%', tatkalAvail: '6 left · CNF', coach: 'A1 (2nd)' },
        { cls: '1A', price: 4690, tatkalPrice: 4690, avail: '2 left · CNF', tatkalAvail: 'WL 2 · 64%', coach: 'H1 (1st)' },
      ],
    },
  ];

  const MAP_STYLES = ['topo', 'midnight', 'paper'];
  let mapStyleIdx = 0;
  let activeCoachIdx = 7; // B4
  let activeJourneyIdx = 0;
  let tatkalEnabled = false;
  let routeSwapped = false;
  let selectedTrainIdx = 0;
  let selectedClassIdx = 0;
  let selectedBerth = 'Side Lower';
  let alertsEnabled = true;

  const iosStatusBar = document.getElementById('iosStatusBar');
  const screens = document.querySelectorAll('.app-screen');
  const fnavBtns = document.querySelectorAll('.fnav-btn');
  const qnavBtns = document.querySelectorAll('.qnav-btn');
  const segBtns = document.querySelectorAll('#journeySegControl .seg-btn');
  const segThumb = document.getElementById('journeySegThumb');
  const toastEl = document.getElementById('iosToast');
  const mapCanvas = document.getElementById('indiaMapCanvas');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function updateStatusTheme(screenEl) {
    const isMapDark = screenEl.id === 'screen-map' && MAP_STYLES[mapStyleIdx] !== 'paper';
    iosStatusBar.classList.toggle('light', isMapDark);
  }

  function switchScreen(screenId) {
    screens.forEach((s) => {
      const isMatch = s.id === `screen-${screenId}`;
      s.classList.toggle('active', isMatch);
      if (isMatch) updateStatusTheme(s);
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

  // Interactive Coach Composition Bar
  function renderCoaches() {
    const row = document.getElementById('coachesRow');
    row.innerHTML = COACHES.map(
      (c, i) => `<button class="coach-seg ${i === activeCoachIdx ? 'active' : ''}" data-cidx="${i}">${c.code}</button>`
    ).join('');
    row.querySelectorAll('.coach-seg').forEach((btn) =>
      btn.addEventListener('click', () => {
        activeCoachIdx = Number(btn.dataset.cidx);
        renderCoaches();
      })
    );
    const sel = COACHES[activeCoachIdx];
    document.getElementById('coachPosLabel').textContent = `Coach position · ${sel.pos}`;
    document.getElementById('coachClassLabel').textContent = sel.cls;
    document.getElementById('stripCoachVal').textContent = `${sel.code} · ${activeCoachIdx === 0 ? 'Loco' : activeCoachIdx + 'th'}`;
  }

  // Clickable Map Junctions
  document.querySelectorAll('[data-junc]').forEach((el) => {
    el.addEventListener('click', () => {
      const j = JUNCTIONS[el.dataset.junc];
      if (!j) return;
      document.getElementById('liveHudHeadline').textContent = `${j.name} (${el.dataset.junc}) · ${j.pf}`;
      document.getElementById('hudSpeed').textContent = j.km;
      document.getElementById('hudDist').textContent = j.info;
      document.getElementById('hudEta').textContent = j.eta;
      showToast(`${j.name} · ${j.km} · ${j.pf}`);
    });
  });

  // Cycle Map Style (Topo Slate -> Midnight Ink -> Day Paper)
  document.getElementById('cycleMapStyleBtn').addEventListener('click', () => {
    mapStyleIdx = (mapStyleIdx + 1) % MAP_STYLES.length;
    const styleName = MAP_STYLES[mapStyleIdx];
    mapCanvas.setAttribute('data-mapstyle', styleName);
    updateStatusTheme(document.getElementById('screen-map'));
    const labels = { topo: 'Topo Slate', midnight: 'Midnight Ink', paper: 'Day Paper' };
    showToast(`Map style: ${labels[styleName]}`);
  });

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

  // Live Animated Train Marker along Corridor SVG Path
  const routePath = document.getElementById('activeRoutePath');
  const trainMarker = document.getElementById('liveTrainMarker');
  let routeT = 0.52;
  function animateTrain() {
    if (routePath && trainMarker && routePath.getTotalLength) {
      routeT += 0.00042;
      if (routeT > 0.88) routeT = 0.14;
      const pt = routePath.getPointAtLength(routePath.getTotalLength() * routeT);
      trainMarker.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }
    requestAnimationFrame(animateTrain);
  }
  requestAnimationFrame(animateTrain);

  // Scenic Journeys Screen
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

    document.getElementById('winSeatBadge').textContent = j.seat;
    document.getElementById('winModalTitle').innerHTML = j.modalTitle;
    document.getElementById('winModalSub').textContent = j.modalSub;

    const dotsWrap = document.getElementById('heroTrainDots');
    dotsWrap.innerHTML = JOURNEYS.map(
      (_, i) => `<button class="hero-dot ${i === activeJourneyIdx ? 'active' : ''}" data-jidx="${i}" aria-label="Journey ${i + 1}"></button>`
    ).join('');
    dotsWrap.querySelectorAll('.hero-dot').forEach((d) =>
      d.addEventListener('click', () => { activeJourneyIdx = Number(d.dataset.jidx); renderJourney(); })
    );
  }

  document.getElementById('cycleTrainBtn').addEventListener('click', () => {
    activeJourneyIdx = (activeJourneyIdx + 1) % JOURNEYS.length;
    renderJourney();
  });
  document.getElementById('openBookShortcut').addEventListener('click', () => switchScreen('book'));
  document.getElementById('jumpToMapBtn').addEventListener('click', () => switchScreen('map'));
  document.getElementById('detailBoardingBtn').addEventListener('click', () => switchScreen('map'));

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.seg);
      segBtns.forEach((b) => b.classList.toggle('active', b === btn));
      segThumb.style.transform = `translateX(${idx * 100}%)`;
      if (btn.dataset.action === 'live') setTimeout(() => switchScreen('map'), 160);
      if (btn.dataset.action === 'tickets') setTimeout(() => openTicketModal(), 150);
    });
  });

  // Modals
  const windowModal = document.getElementById('windowModal');
  const ticketModal = document.getElementById('ticketModal');
  const openWindowModal = () => { windowModal.classList.add('open'); windowModal.setAttribute('aria-hidden', 'false'); };
  const closeWindowModal = () => { windowModal.classList.remove('open'); windowModal.setAttribute('aria-hidden', 'true'); };
  const openTicketModal = () => { ticketModal.classList.add('open'); ticketModal.setAttribute('aria-hidden', 'false'); };
  const closeTicketModal = () => { ticketModal.classList.remove('open'); ticketModal.setAttribute('aria-hidden', 'true'); };

  ['jcSeatBtn', 'detailWindowBtn', 'openWindowDemoBtn', 'qbWindowBtn'].forEach(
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

  const winZone = document.getElementById('winParallaxZone');
  const winLayer = document.getElementById('winParallaxLayer');
  winZone.addEventListener('mousemove', (e) => {
    const r = winZone.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    winLayer.style.transform = `translate(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px)`;
  });
  winZone.addEventListener('mouseleave', () => { winLayer.style.transform = 'translate(0, 0)'; });

  // Detailed Minimal Booking Screen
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
            <div>
              <strong>${tr.name} · ${tr.num}</strong>
              <small>${tr.meta}</small>
            </div>
            <span>${tr.ontime}</span>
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
    qbSummary.textContent = `Berth & Coach · ${cls.coach}`;
    confirmBookBtn.textContent = `Book ticket · ${fmtINR(price)}`;
  }

  document.getElementById('swapRouteBtn').addEventListener('click', () => {
    routeSwapped = !routeSwapped;
    document.getElementById('routeStripLabel').innerHTML = routeSwapped
      ? 'MMCT &nbsp;→&nbsp; NDLS &nbsp;·&nbsp; 1,384 km'
      : 'NDLS &nbsp;→&nbsp; MMCT &nbsp;·&nbsp; 1,384 km';
    showToast(routeSwapped ? 'Route: MMCT → NDLS' : 'Route: NDLS → MMCT');
  });

  document.getElementById('toggleQuotaBtn').addEventListener('click', (e) => {
    tatkalEnabled = !tatkalEnabled;
    e.currentTarget.classList.toggle('on', tatkalEnabled);
    e.currentTarget.textContent = tatkalEnabled ? 'Tatkal · IRCTC' : 'General · IRCTC';
    renderBookResults();
    showToast(tatkalEnabled ? 'Tatkal quota fares' : 'General quota fares');
  });

  document.querySelectorAll('#berthPills .b-pill').forEach((b) =>
    b.addEventListener('click', () => {
      selectedBerth = b.dataset.berth;
      document.querySelectorAll('#berthPills .b-pill').forEach((el) => el.classList.toggle('active', el === b));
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
    document.getElementById('tmSeat').textContent = `${cls.coach.split(' ')[0]} · ${seatNo} (${selectedBerth})`;
    document.getElementById('tmClass').textContent = `${cls.cls} · ${tatkalEnabled ? 'Tatkal' : 'General'}`;

    openTicketModal();
    showToast(`Booked · PNR ${pnr}`);
  });

  renderCoaches();
  renderJourney();
  renderBookResults();
})();
