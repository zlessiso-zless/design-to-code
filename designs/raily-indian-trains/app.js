// Raily v4 — Living Day/Night & 5-Weather Moving Train Engine + Interactive Seat Map
(() => {
  // ======================================================
  // 1. INDIAN RAILWAY ROUTES WITH SITUATIONAL TIME & WEATHER
  // ======================================================
  const ROUTES = [
    {
      from: 'New Delhi', to: 'Mumbai Ctrl', fromCode: 'NDLS', toCode: 'MMCT',
      km: '1,384 km', dep: '16:55', arr: '08:29', dur: '15h 40m', pf: 'Platform 16',
      train: 'TEJAS RAJDHANI', num: 'Train 12952 · Western Express',
      date: 'Sun, 14 Jun', fare: 2045, defaultTime: 'day', defaultWeather: 'clear',
    },
    {
      from: 'Mumbai CSMT', to: 'Madgaon Goa', fromCode: 'CSMT', toCode: 'MAO',
      km: '586 km', dep: '05:25', arr: '13:10', dur: '7h 45m', pf: 'Platform 14',
      train: 'KONKAN VANDE BHARAT', num: 'Train 22229 · Coastal Express',
      date: 'Mon, 15 Jun', fare: 1890, defaultTime: 'night', defaultWeather: 'rainy',
    },
    {
      from: 'Katra', to: 'Srinagar', fromCode: 'SVDK', toCode: 'SINA',
      km: '188 km', dep: '08:10', arr: '11:20', dur: '3h 10m', pf: 'Platform 2',
      train: 'KASHMIR VANDE BHARAT', num: 'Train 26401 · Himalayan Rail',
      date: 'Tue, 16 Jun', fare: 1620, defaultTime: 'day', defaultWeather: 'snowy',
    },
    {
      from: 'Jaipur', to: 'Jaisalmer', fromCode: 'JP', toCode: 'JSM',
      km: '612 km', dep: '14:20', arr: '23:05', dur: '8h 45m', pf: 'Platform 3',
      train: 'THAR EXPRESS', num: 'Train 12468 · Desert Mail',
      date: 'Wed, 17 Jun', fare: 1480, defaultTime: 'dusk', defaultWeather: 'sandy',
    },
    {
      from: 'Chennai', to: 'Bengaluru', fromCode: 'MAS', toCode: 'SBC',
      km: '362 km', dep: '17:40', arr: '22:05', dur: '4h 25m', pf: 'Platform 5',
      train: 'VANDE BHARAT', num: 'Train 20607 · Southern Express',
      date: 'Thu, 18 Jun', fare: 1340, defaultTime: 'dusk', defaultWeather: 'windy',
    },
  ];

  const CLASSES = ['Exec. Chair', '3AC Tier', '2AC Tier', '1AC First'];
  const COACH_PRESETS = [
    { name: 'Coach C7 · Exec. Chair', code: 'C7', cap: '48 seats', taken: [1, 3, 4, 5, 8, 10, 15, 16] },
    { name: 'Coach B4 · 3AC Tier', code: 'B4', cap: '64 berths', taken: [2, 3, 6, 7, 11, 13, 17] },
  ];

  const JUNCTIONS = {
    NDLS: { name: 'New Delhi', km: '0 km', pf: 'PF 16', info: 'Departed 16:55 · On time', eta: 'Origin' },
    MTJ: { name: 'Mathura Jn', km: '141 km', pf: 'PF 2', info: 'Passed 18:24 · Non-stop', eta: 'Passed' },
    KOTA: { name: 'Kota Junction', km: '465 km', pf: 'PF 1', info: '5m halt · 4m early', eta: 'Departed' },
    RTM: { name: 'Ratlam Jn', km: '731 km', pf: 'PF 4', info: '2m halt · On time', eta: 'Departed' },
    BRC: { name: 'Vadodara Jn', km: '992 km', pf: 'PF 2', info: 'Next stop · 42 km away', eta: 'ETA 03:12' },
    ST: { name: 'Surat', km: '1,121 km', pf: 'PF 1', info: 'Upcoming · 5m halt', eta: 'ETA 04:55' },
    MMCT: { name: 'Mumbai Central', km: '1,384 km', pf: 'PF 4', info: 'Destination · 6m early', eta: 'ETA 08:29' },
  };

  const COACHES_BAR = [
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

  // App State
  let routeIdx = 0;
  let routeSwapped = false;
  let classIdx = 0;
  let paxCount = 2;
  let hasReturn = false;
  let coachPresetIdx = 0;
  let selectedSeats = [9, 12];
  let timeSetting = 'auto'; // auto | day | dusk | night
  let weather = 'clear';    // clear | rainy | snowy | windy | sandy
  let activeCoachBarIdx = 7;
  let mapStyleIdx = 0;
  let alertsEnabled = true;
  const MAP_STYLES = ['topo', 'midnight', 'paper'];

  const iosStatusBar = document.getElementById('iosStatusBar');
  const toastEl = document.getElementById('iosToast');
  const screens = document.querySelectorAll('.app-screen');
  const fnavBtns = document.querySelectorAll('.fnav-btn');
  const qnavBtns = document.querySelectorAll('.qnav-btn');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }

  function effectiveTimeMode() {
    if (timeSetting !== 'auto') return timeSetting;
    return ROUTES[routeIdx].defaultTime;
  }

  function updateStatusTheme(screenEl) {
    const isLight = screenEl.id === 'screen-home' || (screenEl.id === 'screen-map' && MAP_STYLES[mapStyleIdx] !== 'paper');
    iosStatusBar.classList.toggle('light', isLight);
  }

  function switchScreen(screenId) {
    screens.forEach((s) => {
      const m = s.id === `screen-${screenId}`;
      s.classList.toggle('active', m);
      if (m) updateStatusTheme(s);
    });
    fnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));
    qnavBtns.forEach((b) => b.classList.toggle('active', b.dataset.screen === screenId));
    if (screenId === 'telemetry') {
      document.querySelectorAll('.fc-fill').forEach((bar) => {
        bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      });
    }
  }

  fnavBtns.forEach((b) => b.addEventListener('click', () => switchScreen(b.dataset.screen)));
  qnavBtns.forEach((b) => b.addEventListener('click', () => switchScreen(b.dataset.screen)));
  document.querySelectorAll('[data-goto]').forEach((el) =>
    el.addEventListener('click', () => switchScreen(el.dataset.goto))
  );

  // ======================================================
  // 2. 60 FPS LIVING DAY/NIGHT & 5-WEATHER TRAIN CANVAS ENGINE
  // ======================================================
  const canvas = document.getElementById('trainStageCanvas');
  const ctx = canvas.getContext('2d');
  const W = 393;
  const H = 434;
  canvas.width = W * 2;
  canvas.height = H * 2;
  ctx.scale(2, 2);

  // Persistent particle pools for Rain, Snow, Wind, Sand, Stars, Birds
  const stars = Array.from({ length: 42 }, () => ({
    x: Math.random() * W, y: 18 + Math.random() * 195, r: 0.7 + Math.random() * 1.1, ph: Math.random() * Math.PI * 2,
  }));
  const birds = Array.from({ length: 5 }, (_, i) => ({
    x: 180 + i * 38, y: 170 + (i % 3) * 14, sp: 16 + Math.random() * 10, ph: i * 1.3,
  }));
  const rainDrops = Array.from({ length: 95 }, () => ({
    x: Math.random() * (W + 120), y: Math.random() * H, len: 14 + Math.random() * 16, sp: 420 + Math.random() * 200,
  }));
  const snowFlakes = Array.from({ length: 85 }, () => ({
    x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 2.4, sp: 32 + Math.random() * 44, drift: Math.random() * Math.PI * 2,
  }));
  const windStreaks = Array.from({ length: 16 }, () => ({
    x: Math.random() * W, y: 70 + Math.random() * 290, len: 55 + Math.random() * 85, sp: 340 + Math.random() * 220, op: 0.14 + Math.random() * 0.24,
  }));
  const sandGrains = Array.from({ length: 110 }, () => ({
    x: Math.random() * W, y: 60 + Math.random() * 340, r: 0.9 + Math.random() * 1.7, sp: 240 + Math.random() * 190,
  }));

  function lerp(a, b, t) { return a + (b - a) * t; }
  function parseHex(h) {
    const x = h.replace('#', '');
    return [parseInt(x.slice(0,2),16), parseInt(x.slice(2,4),16), parseInt(x.slice(4,6),16)];
  }
  function mixColor(h1, h2, t) {
    const a = parseHex(h1), b = parseHex(h2);
    return `rgb(${Math.round(lerp(a[0],b[0],t))},${Math.round(lerp(a[1],b[1],t))},${Math.round(lerp(a[2],b[2],t))})`;
  }

  function getPalette(mode, wx) {
    // Base time-of-day palettes
    const base = {
      day:   { sky0: '#2A4F7A', sky1: '#7CA5CB', sky2: '#ECE6D6', hillB: '#95AEC6', hillF: '#719657', ground: '#53783E', wire: 'rgba(34,48,66,0.34)', nightAmt: 0 },
      dusk:  { sky0: '#1A2444', sky1: '#8D5263', sky2: '#F2A96B', hillB: '#4F496B', hillF: '#3A4A3E', ground: '#26342A', wire: 'rgba(255,220,190,0.28)', nightAmt: 0.58 },
      night: { sky0: '#091120', sky1: '#14233F', sky2: '#1E3152', hillB: '#1B2B4B', hillF: '#13241F', ground: '#0C1914', wire: 'rgba(255,255,255,0.18)', nightAmt: 1 },
    }[mode];

    const p = { ...base };
    if (wx === 'rainy') {
      p.sky0 = mixColor(p.sky0, '#1B2532', 0.55);
      p.sky1 = mixColor(p.sky1, '#415163', 0.55);
      p.sky2 = mixColor(p.sky2, '#6A7A8B', 0.5);
      p.hillF = mixColor(p.hillF, '#2F463D', 0.45);
    } else if (wx === 'snowy') {
      p.sky0 = mixColor(p.sky0, '#3C5470', mode === 'night' ? 0.15 : 0.45);
      p.sky1 = mixColor(p.sky1, '#9CB5CC', mode === 'night' ? 0.15 : 0.55);
      p.sky2 = mixColor(p.sky2, '#E6EEF5', mode === 'night' ? 0.2 : 0.72);
      p.hillB = mode === 'night' ? '#324764' : '#B7C8D9';
      p.hillF = mode === 'night' ? '#2A3A4A' : '#CFDCE7';
      p.ground = mode === 'night' ? '#233140' : '#DCE6F0';
    } else if (wx === 'sandy') {
      p.sky0 = mixColor(p.sky0, '#8A5D36', mode === 'night' ? 0.28 : 0.55);
      p.sky1 = mixColor(p.sky1, '#C9955A', mode === 'night' ? 0.25 : 0.68);
      p.sky2 = mixColor(p.sky2, '#E9C896', mode === 'night' ? 0.25 : 0.75);
      p.hillB = mode === 'night' ? '#423325' : '#C49A64';
      p.hillF = mode === 'night' ? '#33261A' : '#B3834A';
      p.ground = mode === 'night' ? '#241B12' : '#966A38';
    }
    return p;
  }

  let scroll = 0;
  let wheelAngle = 0;
  let lightningAlpha = 0;
  let lastTs = performance.now();

  function drawScene(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const mode = effectiveTimeMode();
    const p = getPalette(mode, weather);
    const speedMult = weather === 'windy' ? 1.25 : weather === 'snowy' ? 0.8 : 1.0;
    scroll += 170 * speedMult * dt;
    wheelAngle += 14 * speedMult * dt;

    // 1. Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, 355);
    sky.addColorStop(0, p.sky0);
    sky.addColorStop(0.55, p.sky1);
    sky.addColorStop(1, p.sky2);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Occasional distant monsoon lightning flash
    if (weather === 'rainy') {
      if (lightningAlpha > 0) lightningAlpha = Math.max(0, lightningAlpha - dt * 2.4);
      else if (Math.random() < dt * 0.28) lightningAlpha = 0.32;
      if (lightningAlpha > 0) {
        ctx.fillStyle = `rgba(220, 236, 255, ${lightningAlpha})`;
        ctx.fillRect(0, 0, W, 320);
      }
    }

    // 2. Stars (Night / Dusk) & Celestial Sun/Moon
    if (p.nightAmt > 0.2 && weather !== 'rainy' && weather !== 'sandy') {
      stars.forEach((s) => {
        const tw = 0.45 + 0.55 * Math.sin(ts * 0.002 + s.ph);
        ctx.fillStyle = `rgba(255,255,255,${(tw * p.nightAmt * 0.85).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Sun or Moon
    if (mode === 'night') {
      ctx.fillStyle = weather === 'rainy' ? 'rgba(220,232,248,0.28)' : 'rgba(234,242,255,0.86)';
      ctx.beginPath(); ctx.arc(306, 134, 15, 0, Math.PI * 2); ctx.fill();
    } else if (weather !== 'rainy') {
      const sunY = mode === 'dusk' ? 210 : 136;
      const sunCol = weather === 'sandy' ? 'rgba(255,222,168,0.55)' : mode === 'dusk' ? 'rgba(255,198,130,0.78)' : 'rgba(255,248,224,0.72)';
      ctx.fillStyle = sunCol;
      ctx.beginPath(); ctx.arc(304, sunY, 24, 0, Math.PI * 2); ctx.fill();
    }

    // Clouds (drift faster in windy/rainy)
    const cloudSpeed = weather === 'windy' ? 0.24 : 0.07;
    ctx.fillStyle = mode === 'night' ? 'rgba(180,200,230,0.08)' : weather === 'rainy' ? 'rgba(42,54,68,0.45)' : 'rgba(255,255,255,0.38)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 135 - scroll * cloudSpeed) % (W + 140) + W + 140) % (W + 140) - 70;
      const cy = 118 + (i % 2) * 34;
      ctx.beginPath(); ctx.ellipse(cx, cy, 44, 11, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Birds in Clear Day
    if (mode === 'day' && weather === 'clear') {
      ctx.strokeStyle = 'rgba(45,65,86,0.55)';
      ctx.lineWidth = 1.4;
      birds.forEach((b) => {
        b.x = (b.x - b.sp * dt + W + 40) % (W + 40);
        const flap = Math.sin(ts * 0.008 + b.ph) * 3;
        ctx.beginPath();
        ctx.moveTo(b.x - 6, b.y + flap);
        ctx.quadraticCurveTo(b.x - 3, b.y - 3, b.x, b.y);
        ctx.quadraticCurveTo(b.x + 3, b.y - 3, b.x + 6, b.y + flap);
        ctx.stroke();
      });
    }

    // 3. Distant Parallax Hills / Himalayan Peaks / Desert Dunes
    const farOff = (scroll * 0.14) % W;
    ctx.fillStyle = p.hillB;
    ctx.beginPath();
    ctx.moveTo(0, 360);
    for (let x = -W; x <= W * 2; x += 48) {
      const sx = x - farOff;
      const peak = weather === 'snowy'
        ? 248 - Math.abs(Math.sin(x * 0.016)) * 42
        : weather === 'sandy'
        ? 272 - Math.sin(x * 0.012) * 18
        : 268 - Math.sin(x * 0.015) * 24 - Math.cos(x * 0.027) * 10;
      ctx.lineTo(sx, peak);
    }
    ctx.lineTo(W, 360);
    ctx.closePath();
    ctx.fill();

    // 4. Midground Rolling Terrain + Trees (lean in windy weather!)
    const midOff = (scroll * 0.35) % 240;
    ctx.fillStyle = p.hillF;
    ctx.beginPath();
    ctx.moveTo(0, 370);
    for (let x = 0; x <= W + 40; x += 40) {
      const y = 304 + Math.sin((x + scroll * 0.35) * 0.014) * 10;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, 370);
    ctx.closePath();
    ctx.fill();

    // Scrolling Trees / Pines / Desert Acacia
    const lean = weather === 'windy' ? 9 + Math.sin(ts * 0.012) * 3.5 : Math.sin(ts * 0.003) * 1;
    for (let i = -1; i < 4; i++) {
      const tx = W - ((i * 150 + midOff) % (W + 160)) + 40;
      const ty = 340;
      if (weather === 'sandy') {
        // Desert dune bush / acacia silhouette
        ctx.fillStyle = mode === 'night' ? '#1E160E' : '#735430';
        ctx.fillRect(tx - 1.5, ty - 14, 3, 18);
        ctx.beginPath(); ctx.ellipse(tx + lean * 0.3, ty - 16, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = mode === 'night' ? '#0C1812' : '#405434';
        ctx.fillRect(tx - 2, ty - 12, 4, 20);
        ctx.fillStyle = weather === 'snowy' ? (mode === 'night' ? '#4C647E' : '#EBF2F8') : (mode === 'night' ? '#13261E' : '#4D7339');
        ctx.beginPath(); ctx.arc(tx + lean * 0.5, ty - 22, 18, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 5. Overhead Catenary Electric Poles & Wires Whipping Past!
    ctx.strokeStyle = p.wire;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 196); ctx.lineTo(W, 196);
    ctx.moveTo(0, 214); ctx.lineTo(W, 214);
    ctx.stroke();

    const poleGap = 210;
    const poleOff = (scroll * 0.92) % poleGap;
    for (let px = W + poleGap - poleOff; px > -40; px -= poleGap) {
      ctx.strokeStyle = p.wire;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, 162); ctx.lineTo(px, 356); ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(px, 186); ctx.lineTo(px + 22, 186); ctx.stroke();
    }

    // 6. Track Bed, Sleepers & Foreground Speed Blur
    ctx.fillStyle = mode === 'night' ? '#252C38' : '#858B94';
    ctx.fillRect(0, 352, W, 10);
    // Moving sleepers
    const sleeperOff = (scroll * 1.45) % 24;
    ctx.fillStyle = mode === 'night' ? '#151A22' : '#5E636B';
    for (let sx = W + 24 - sleeperOff; sx > -24; sx -= 24) {
      ctx.fillRect(sx, 356, 10, 4);
    }
    ctx.fillStyle = mode === 'night' ? '#9BA6B8' : '#E3E7EE';
    ctx.fillRect(0, 354, W, 2.2);

    ctx.fillStyle = p.ground;
    ctx.fillRect(0, 362, W, H - 362);

    // ======================================================
    // 7. MOVING INDIAN EXPRESS TRAIN (WITH SUSPENSION BOUNCE!)
    // ======================================================
    const bounceY = Math.sin(ts * 0.018) * (weather === 'windy' ? 1.5 : 0.85);
    const tx0 = 0;
    const ty0 = 258 + bounceY;
    const headlightsOn = mode === 'night' || mode === 'dusk' || weather === 'rainy' || weather === 'snowy' || weather === 'sandy';

    ctx.save();
    ctx.translate(tx0, ty0);

    // Volumetric Headlight Beam Cone ahead of nose!
    if (headlightsOn) {
      const beamOp = mode === 'night' ? 0.72 : 0.42;
      const beam = ctx.createLinearGradient(274, 64, W + 10, 64);
      beam.addColorStop(0, `rgba(255, 245, 200, ${beamOp})`);
      beam.addColorStop(1, 'rgba(255, 245, 200, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(274, 59);
      ctx.lineTo(W + 10, 26);
      ctx.lineTo(W + 10, 104);
      ctx.lineTo(274, 67);
      ctx.closePath();
      ctx.fill();
    }

    // Pantograph on roof touching catenary wire
    ctx.strokeStyle = '#383F4B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(156, 0); ctx.lineTo(140, -24); ctx.lineTo(164, -44 - bounceY);
    ctx.moveTo(154, -44 - bounceY); ctx.lineTo(176, -44 - bounceY);
    ctx.stroke();

    // Roof fairing
    ctx.fillStyle = '#3A414E';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(216, 0); ctx.quadraticCurveTo(240, 0, 250, 10); ctx.lineTo(0, 10); ctx.closePath();
    ctx.fill();

    // Main White-Silver Aerodynamic Body
    ctx.fillStyle = mode === 'night' ? '#BCC3CE' : '#EAEDF2';
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(224, 6);
    ctx.bezierCurveTo(252, 6, 272, 24, 278, 56);
    ctx.lineTo(281, 86);
    ctx.quadraticCurveTo(281, 94, 272, 94);
    ctx.lineTo(0, 94);
    ctx.closePath();
    ctx.fill();

    // Bold Vande Bharat / Indian Express Saffron-Vermilion Diagonal Livery
    ctx.fillStyle = mode === 'night' ? '#C43B1F' : '#E84B28';
    ctx.beginPath();
    ctx.moveTo(212, 6); ctx.lineTo(224, 6); ctx.bezierCurveTo(252, 6, 272, 24, 278, 56);
    ctx.lineTo(281, 86); ctx.quadraticCurveTo(281, 94, 272, 94); ctx.lineTo(232, 94); ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(72, 6); ctx.lineTo(158, 6); ctx.lineTo(178, 94); ctx.lineTo(92, 94); ctx.closePath();
    ctx.fill();

    // Warm Amber Nose Bumper
    ctx.fillStyle = mode === 'night' ? '#C77D0A' : '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(252, 62); ctx.lineTo(279, 62); ctx.lineTo(281, 88); ctx.quadraticCurveTo(281, 94, 273, 94); ctx.lineTo(248, 94); ctx.closePath();
    ctx.fill();

    // Doors & Windows (Glow warm amber at Dusk/Night/Rain!)
    const winGlow = p.nightAmt > 0.35 || weather === 'rainy';
    ctx.fillStyle = mode === 'night' ? '#A63018' : '#C93A1C';
    ctx.fillRect(108, 16, 32, 72);
    ctx.fillStyle = winGlow ? '#F9CC6A' : '#25303E';

    const drawRoundRect = (x, y, w, h, r) => {
      ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
    };
    drawRoundRect(112, 24, 10, 26, 2);
    drawRoundRect(126, 24, 10, 26, 2);
    drawRoundRect(12, 26, 38, 25, 6);
    drawRoundRect(58, 26, 38, 25, 6);
    drawRoundRect(150, 26, 34, 25, 6);

    // Driver Cab Window
    ctx.fillStyle = '#18202C';
    drawRoundRect(234, 34, 16, 18, 4);

    // Headlight Bulb Glow
    ctx.fillStyle = '#FFFCE6';
    ctx.beginPath(); ctx.arc(276, 63, headlightsOn ? 6 : 4, 0, Math.PI * 2); ctx.fill();

    // Underframe & Spinning Wheels!
    ctx.fillStyle = '#252B36';
    ctx.fillRect(0, 88, 246, 9);
    for (const wx of [48, 174, 214]) {
      ctx.fillStyle = '#1B202A';
      ctx.beginPath(); ctx.arc(wx, 95, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#9BA4B4';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Rotating spoke line so you SEE the wheels spinning!
      ctx.strokeStyle = '#D1D7E2';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(wheelAngle) * 6, 95 + Math.sin(wheelAngle) * 6);
      ctx.lineTo(wx - Math.cos(wheelAngle) * 6, 95 - Math.sin(wheelAngle) * 6);
      ctx.stroke();
    }
    ctx.restore();

    // ======================================================
    // 8. LIVE WEATHER PARTICLE OVERLAYS
    // ======================================================
    if (weather === 'rainy') {
      ctx.strokeStyle = mode === 'night' ? 'rgba(180,214,255,0.42)' : 'rgba(220,234,250,0.55)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      rainDrops.forEach((d) => {
        d.x -= d.sp * 0.48 * dt;
        d.y += d.sp * dt;
        if (d.y > H || d.x < -30) { d.x = Math.random() * (W + 140); d.y = -20; }
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.42, d.y + d.len);
      });
      ctx.stroke();
    } else if (weather === 'snowy') {
      snowFlakes.forEach((f) => {
        f.y += f.sp * dt;
        f.x -= (28 + Math.sin(ts * 0.002 + f.drift) * 24) * dt;
        if (f.y > H) { f.y = -8; f.x = Math.random() * W; }
        if (f.x < -8) f.x = W + 8;
        ctx.fillStyle = 'rgba(255,255,255,0.86)';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (weather === 'windy') {
      windStreaks.forEach((w) => {
        w.x -= w.sp * dt;
        if (w.x + w.len < -20) { w.x = W + 40; w.y = 70 + Math.random() * 290; }
        ctx.strokeStyle = `rgba(255,255,255,${w.op})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(w.x, w.y);
        ctx.quadraticCurveTo(w.x + w.len * 0.5, w.y - 5, w.x + w.len, w.y + 1);
        ctx.stroke();
      });
    } else if (weather === 'sandy') {
      ctx.fillStyle = 'rgba(222, 168, 98, 0.14)';
      ctx.fillRect(0, 0, W, H);
      sandGrains.forEach((g) => {
        g.x -= g.sp * dt;
        g.y += g.sp * 0.14 * dt;
        if (g.x < -10 || g.y > H) { g.x = W + Math.random() * 60; g.y = 60 + Math.random() * 320; }
        ctx.fillStyle = mode === 'night' ? 'rgba(210,165,105,0.45)' : 'rgba(246,214,160,0.65)';
        ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2); ctx.fill();
      });
    }

    requestAnimationFrame(drawScene);
  }
  requestAnimationFrame(drawScene);

  // ======================================================
  // 3. OPTIONAL AMBIENT SYNTHESIZED RAIL SOUND (MUTED BY DEFAULT)
  // ======================================================
  let audioCtx = null;
  let railSoundOn = false;
  let clackTimer = null;
  const audioBtn = document.getElementById('audioToggleBtn');
  const audioIcon = document.getElementById('audioIcon');

  function playClack() {
    if (!railSoundOn || !audioCtx) return;
    const now = audioCtx.currentTime;
    [0, 0.14].forEach((offset) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(95, now + offset);
      osc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.05);
      gain.gain.setValueAtTime(0.05, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.06);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now + offset); osc.stop(now + offset + 0.07);
    });
  }

  audioBtn.addEventListener('click', () => {
    railSoundOn = !railSoundOn;
    audioBtn.classList.toggle('active', railSoundOn);
    if (railSoundOn) {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      playClack();
      clackTimer = setInterval(playClack, 760);
      audioIcon.innerHTML = '<path d="M11 5L6 9H2V15H6L11 19V5Z" fill="currentColor"/><path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5M18.5 6C21.2 8.8 21.2 15.2 18.5 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
      showToast('Ambient rail rhythm on');
    } else {
      clearInterval(clackTimer);
      audioIcon.innerHTML = '<path d="M11 5L6 9H2V15H6L11 19V5Z" fill="currentColor"/><path d="M16 9L21 15M21 9L16 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      showToast('Ambient sound muted');
    }
  });

  // ======================================================
  // 4. TIME & WEATHER CONTROLS SYNC
  // ======================================================
  function syncAtmosphereUI() {
    const r = ROUTES[routeIdx];
    const mode = effectiveTimeMode();
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const from = routeSwapped ? r.to : r.from;
    const to = routeSwapped ? r.from : r.to;

    document.getElementById('heroRouteTitle').textContent = `${from} — ${to}`;
    document.getElementById('heroRouteSub').textContent = `${r.km} · ${cap(mode)} · ${cap(weather)}`;
    document.getElementById('homeFromCity').textContent = from;
    document.getElementById('homeToCity').textContent = to;
    document.getElementById('homeDateLabel').textContent = `${r.date} · ${r.dep}`;
    document.getElementById('seatsRouteSub').textContent = `${from} — ${to} · ${r.date}`;
    document.getElementById('islandLive').textContent = `${r.num.split(' ')[1]} · ${cap(weather).toUpperCase()}`;

    // Sync Day/Night icon
    const dnIcon = document.getElementById('dayNightIcon');
    dnIcon.innerHTML = mode === 'night'
      ? '<path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8Z" fill="currentColor"/>'
      : '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2V5M12 19V22M4.9 4.9L7 7M17 17L19.1 19.1M2 12H5M19 12H22M4.9 19.1L7 17M17 7L19.1 4.9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';

    document.querySelectorAll('#timeChips .sim-chip').forEach((c) => c.classList.toggle('active', c.dataset.time === timeSetting));
    document.querySelectorAll('#weatherChips .sim-chip, #heroWeatherBar .hw-pill').forEach((c) =>
      c.classList.toggle('active', c.dataset.weather === weather)
    );
  }

  document.querySelectorAll('#timeChips .sim-chip').forEach((c) =>
    c.addEventListener('click', () => {
      timeSetting = c.dataset.time;
      syncAtmosphereUI();
      showToast(`Time: ${c.textContent}`);
    })
  );

  document.querySelectorAll('#weatherChips .sim-chip, #heroWeatherBar .hw-pill').forEach((c) =>
    c.addEventListener('click', () => {
      weather = c.dataset.weather;
      syncAtmosphereUI();
      showToast(`Weather: ${weather.charAt(0).toUpperCase() + weather.slice(1)}`);
    })
  );

  document.getElementById('heroDayNightBtn').addEventListener('click', () => {
    const order = ['day', 'dusk', 'night'];
    const cur = effectiveTimeMode();
    timeSetting = order[(order.indexOf(cur) + 1) % order.length];
    syncAtmosphereUI();
    showToast(`Sky: ${timeSetting.charAt(0).toUpperCase() + timeSetting.slice(1)}`);
  });

  document.getElementById('cycleRoutePresetBtn').addEventListener('click', () => {
    routeIdx = (routeIdx + 1) % ROUTES.length;
    routeSwapped = false;
    timeSetting = 'auto';
    weather = ROUTES[routeIdx].defaultWeather;
    syncAtmosphereUI();
    renderSeatMap();
    showToast(`${ROUTES[routeIdx].from} → ${ROUTES[routeIdx].to} (${weather})`);
  });

  document.getElementById('homeSwapBtn').addEventListener('click', () => {
    routeSwapped = !routeSwapped;
    syncAtmosphereUI();
  });

  document.getElementById('returnToggleBtn').addEventListener('click', () => {
    hasReturn = !hasReturn;
    const lbl = document.getElementById('homeReturnLabel');
    lbl.textContent = hasReturn ? 'Wed, 17 Jun' : '+ Add return';
    lbl.classList.toggle('muted', !hasReturn);
  });

  document.getElementById('homeClassToggleBtn').addEventListener('click', () => {
    classIdx = (classIdx + 1) % CLASSES.length;
    document.getElementById('homeClassLabel').textContent = CLASSES[classIdx];
  });

  document.getElementById('paxMinusBtn').addEventListener('click', () => {
    if (paxCount > 1) {
      paxCount--;
      selectedSeats = selectedSeats.slice(0, paxCount);
      document.getElementById('homePaxCount').textContent = String(paxCount);
      renderSeatMap();
    }
  });
  document.getElementById('paxPlusBtn').addEventListener('click', () => {
    if (paxCount < 4) {
      paxCount++;
      document.getElementById('homePaxCount').textContent = String(paxCount);
      renderSeatMap();
    }
  });
  document.getElementById('goToSeatPickerBtn').addEventListener('click', () => switchScreen('seats'));

  // ======================================================
  // 5. INTERACTIVE 2+1 COACH SEAT MAP (IMAGE 3 TWIN)
  // ======================================================
  function renderSeatMap() {
    const coach = COACH_PRESETS[coachPresetIdx];
    const r = ROUTES[routeIdx];
    document.getElementById('seatCoachTitle').textContent = coach.name;
    document.getElementById('seatCoachCap').textContent = coach.cap;

    const rows = [
      [1, 2, 1, 3],
      [4, 5, 2, 6],
      [7, 8, 3, 9],
      [10, 11, 4, 12],
      'LUGGAGE',
      [13, 14, 5, 15],
      [16, 17, 6, 18],
    ];

    const seatBtnHtml = (num) => {
      const isTaken = coach.taken.includes(num);
      const isSel = selectedSeats.includes(num);
      const cls = isTaken ? 'taken' : isSel ? 'selected' : 'avail';
      return `<button class="seat-btn ${cls}" data-seat="${num}" ${isTaken ? 'disabled' : ''}>${num}</button>`;
    };

    const grid = document.getElementById('seatMapGrid');
    grid.innerHTML = rows.map((row) => {
      if (row === 'LUGGAGE') {
        return `<div class="luggage-divider"><div class="lug-box">Luggage bay</div><div class="lug-box">Baggage</div></div>`;
      }
      return `
        <div class="seat-row">
          <div class="seat-pair">${seatBtnHtml(row[0])}${seatBtnHtml(row[1])}</div>
          <span class="row-num">${row[2]}</span>
          ${seatBtnHtml(row[3])}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.seat-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.seat);
        if (selectedSeats.includes(n)) {
          selectedSeats = selectedSeats.filter((s) => s !== n);
        } else {
          if (selectedSeats.length >= paxCount) selectedSeats.shift();
          selectedSeats.push(n);
          selectedSeats.sort((a, b) => a - b);
        }
        renderSeatMap();
      });
    });

    const total = r.fare * Math.max(1, selectedSeats.length);
    const fmt = '₹' + total.toLocaleString('en-IN');
    document.getElementById('selectedSeatsLabel').textContent = selectedSeats.length
      ? `Seats ${coach.code}-${selectedSeats.join(`, ${coach.code}-`)}`
      : 'Choose your seats';
    document.getElementById('selectedSeatsMeta').textContent = `Selected ${selectedSeats.length} of ${paxCount} · ${fmt}`;
    document.getElementById('confirmSeatsBtn').disabled = selectedSeats.length === 0;
  }

  document.getElementById('switchCoachBtn').addEventListener('click', () => {
    coachPresetIdx = (coachPresetIdx + 1) % COACH_PRESETS.length;
    selectedSeats = coachPresetIdx === 0 ? [9, 12].slice(0, paxCount) : [4, 9].slice(0, paxCount);
    renderSeatMap();
    showToast(`Switched to ${COACH_PRESETS[coachPresetIdx].name}`);
  });

  // ======================================================
  // 6. PERFORATED TICKET CONFIRMED MODAL (IMAGE 4 TWIN)
  // ======================================================
  const ticketModal = document.getElementById('ticketModal');
  const windowModal = document.getElementById('windowModal');

  function openTicketModal() {
    const r = ROUTES[routeIdx];
    const coach = COACH_PRESETS[coachPresetIdx];
    const seats = selectedSeats.length ? selectedSeats : [9, 12];
    const total = r.fare * seats.length;
    const pnr = `PNR-${Math.floor(2000000 + Math.random() * 7999999)}`;

    document.getElementById('ptTrainName').textContent = r.train;
    document.getElementById('ptTrainSub').textContent = r.num;
    document.getElementById('ptClassPill').textContent = CLASSES[classIdx];
    document.getElementById('ptDepTime').textContent = r.dep;
    document.getElementById('ptArrTime').textContent = r.arr;
    document.getElementById('ptDur').textContent = r.dur;
    document.getElementById('ptFromCity').textContent = routeSwapped ? r.to : r.from;
    document.getElementById('ptToCity').textContent = routeSwapped ? r.from : r.to;
    document.getElementById('ptDate').textContent = r.date;
    document.getElementById('ptPf').textContent = r.pf;
    document.getElementById('ptSeatsVal').textContent = `${coach.code} · ${seats.join(', ')}`;
    document.getElementById('ptPaxVal').textContent = `${seats.length} ${seats.length === 1 ? 'adult' : 'adults'}`;
    document.getElementById('ptPnrVal').textContent = pnr;
    document.getElementById('ptFareVal').textContent = '₹' + total.toLocaleString('en-IN');

    ticketModal.classList.add('open');
    ticketModal.setAttribute('aria-hidden', 'false');
  }
  const closeTicketModal = () => { ticketModal.classList.remove('open'); ticketModal.setAttribute('aria-hidden', 'true'); };

  document.getElementById('confirmSeatsBtn').addEventListener('click', openTicketModal);
  document.getElementById('openTicketDemoBtn').addEventListener('click', openTicketModal);
  document.getElementById('doneTicketBtn').addEventListener('click', closeTicketModal);
  document.getElementById('shareTicketBtn').addEventListener('click', () => showToast('Boarding pass link copied'));
  ticketModal.addEventListener('click', (e) => { if (e.target === ticketModal) closeTicketModal(); });

  const openWindowModal = () => {
    const coach = COACH_PRESETS[coachPresetIdx];
    document.getElementById('winSeatBadge').textContent = `${coach.code}-${selectedSeats[0] || 9}`;
    windowModal.classList.add('open');
    windowModal.setAttribute('aria-hidden', 'false');
  };
  const closeWindowModal = () => { windowModal.classList.remove('open'); windowModal.setAttribute('aria-hidden', 'true'); };

  ['openWindowDemoBtn', 'seatsWindowPeekBtn', 'telemetryWindowBtn'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', openWindowModal)
  );
  document.getElementById('closeWindowModalBtn').addEventListener('click', closeWindowModal);
  windowModal.addEventListener('click', (e) => { if (e.target === windowModal) closeWindowModal(); });

  const winZone = document.getElementById('winParallaxZone');
  const winLayer = document.getElementById('winParallaxLayer');
  winZone.addEventListener('mousemove', (e) => {
    const rect = winZone.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    winLayer.style.transform = `translate(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px)`;
  });
  winZone.addEventListener('mouseleave', () => { winLayer.style.transform = 'translate(0, 0)'; });

  // ======================================================
  // 7. DETAILED MAP & COACH COMPOSITION BAR (V3)
  // ======================================================
  function renderCoachesBar() {
    const row = document.getElementById('coachesRow');
    row.innerHTML = COACHES_BAR.map(
      (c, i) => `<button class="coach-seg ${i === activeCoachBarIdx ? 'active' : ''}" data-cidx="${i}">${c.code}</button>`
    ).join('');
    row.querySelectorAll('.coach-seg').forEach((btn) =>
      btn.addEventListener('click', () => { activeCoachBarIdx = Number(btn.dataset.cidx); renderCoachesBar(); })
    );
    const sel = COACHES_BAR[activeCoachBarIdx];
    document.getElementById('coachPosLabel').textContent = `Coach position · ${sel.pos}`;
    document.getElementById('coachClassLabel').textContent = sel.cls;
    document.getElementById('stripCoachVal').textContent = `${sel.code} · ${activeCoachBarIdx === 0 ? 'Loco' : activeCoachBarIdx + 'th'}`;
  }

  const mapCanvas = document.getElementById('indiaMapCanvas');
  document.querySelectorAll('[data-junc]').forEach((el) => {
    el.addEventListener('click', () => {
      const j = JUNCTIONS[el.dataset.junc];
      if (!j) return;
      document.getElementById('liveHudHeadline').textContent = `${j.name} (${el.dataset.junc}) · ${j.pf}`;
      document.getElementById('hudSpeed').textContent = j.km;
      document.getElementById('hudDist').textContent = j.info;
      document.getElementById('hudEta').textContent = j.eta;
      showToast(`${j.name} · ${j.km}`);
    });
  });

  document.getElementById('cycleMapStyleBtn').addEventListener('click', () => {
    mapStyleIdx = (mapStyleIdx + 1) % MAP_STYLES.length;
    mapCanvas.setAttribute('data-mapstyle', MAP_STYLES[mapStyleIdx]);
    updateStatusTheme(document.getElementById('screen-map'));
    showToast(`Map style: ${MAP_STYLES[mapStyleIdx]}`);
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
  });

  const routePath = document.getElementById('activeRoutePath');
  const trainMarker = document.getElementById('liveTrainMarker');
  let routeT = 0.52;
  function animateMapDot() {
    if (routePath && trainMarker && routePath.getTotalLength) {
      routeT += 0.00042;
      if (routeT > 0.88) routeT = 0.14;
      const pt = routePath.getPointAtLength(routePath.getTotalLength() * routeT);
      trainMarker.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }
    requestAnimationFrame(animateMapDot);
  }
  requestAnimationFrame(animateMapDot);

  // Initial render
  syncAtmosphereUI();
  renderSeatMap();
  renderCoachesBar();
})();
