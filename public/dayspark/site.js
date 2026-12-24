// The sky, the clock and the small demos. Every page is complete and readable without this file.
(() => {
  const IMG = new URL('img/', document.currentScript.src).href; // the page's own address may not be a folder
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const two = (n) => String(n).padStart(2, '0');
  const hoursNow = () => {
    const d = new Date();
    return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  };
  const clockText = (h) => {
    const m = Math.floor(h * 60 + 0.01) % 1440;
    return `${Math.floor(m / 60) % 12 || 12}:${two(m % 60)} ${m < 720 ? 'AM' : 'PM'}`;
  };

  // ------------------------------------------------------------ the sky

  // hour: top, middle, horizon, near hills, far hills
  const SKY = [
    [0, '#050d1f', '#0b1d3a', '#17395a', '#04170f', '#082a20'],
    [4.6, '#0c1638', '#2a2b5c', '#7a4a72', '#052016', '#0a3527'],
    [5.6, '#16244f', '#4b3a78', '#e08a5b', '#07301f', '#11523a'],
    [6.6, '#1f3a72', '#66487f', '#f3a765', '#083a26', '#176247'],
    [7.2, '#264b86', '#7a5688', '#f7b877', '#0a4a31', '#1f7a56'],
    [7.8, '#86c6ef', '#cfe9f3', '#ffeccb', '#0f8a57', '#55bd8c'],
    [10, '#86cdf7', '#c4e8fa', '#eef9ee', '#0f9a60', '#5cc794'],
    [13, '#7ccbfa', '#bde5fb', '#f0faf0', '#10a266', '#66cf9c'],
    [16.5, '#92cdf0', '#d3e9ef', '#ffeccb', '#0f8f59', '#5bbf8f'],
    [17.6, '#9fc8e4', '#ead9d3', '#ffd59a', '#0d7f4f', '#56ae83'],
    [18.1, '#33377c', '#83436f', '#f0894a', '#08402a', '#1c6248'],
    [19.2, '#232a66', '#6b3a6c', '#d96a4b', '#07331f', '#154f3a'],
    [20.4, '#141d4a', '#332f66', '#9a5068', '#052619', '#0d3c2c'],
    [22, '#07112b', '#10244a', '#24476a', '#041a11', '#093024'],
    [24, '#050d1f', '#0b1d3a', '#17395a', '#04170f', '#082a20'],
  ].map(([h, ...c]) => [h, c.map((x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)))]);

  const colours = (h) => {
    let i = 1;
    while (SKY[i][0] < h) i++;
    const [a, ca] = SKY[i - 1];
    const [b, cb] = SKY[i];
    const t = (h - a) / (b - a);
    return ca.map((c, k) => mix(c, cb[k], t));
  };
  const mix = (a, b, t) => a.map((v, n) => v + (b[n] - v) * t);
  const dim = (c, t) => c.map((v) => v * t);
  const rgb = (c, alpha = 1) => `rgba(${c.map(Math.round).join()},${alpha})`;

  // ------------------------------------------------------------ the season

  // Daylight colours of the hills and trees, how strongly they show, and what is in the air.
  const PLAIN = { haze: [214, 226, 238], grey: 0, crown: 1, snow: 0, petals: 0, heat: 0, rain: 0, leaves: 0 };
  const SEASONS = {
    winter: { ...PLAIN, far: [214, 228, 240], near: [240, 246, 250], tree: [226, 237, 245], hills: 0.92, grey: 0.25, crown: 0.62, snow: 1 },
    spring: { ...PLAIN, far: [150, 212, 156], near: [92, 184, 108], tree: [248, 170, 198], hills: 0.7, petals: 1 },
    summer: { ...PLAIN, far: [206, 200, 110], near: [126, 172, 66], tree: [54, 132, 68], hills: 0.7, heat: 1 },
    monsoon: { ...PLAIN, far: [78, 164, 122], near: [18, 124, 86], tree: [16, 106, 74], hills: 0.6, haze: [150, 168, 182], grey: 0.55, rain: 1 },
    autumn: { ...PLAIN, far: [228, 174, 98], near: [194, 118, 56], tree: [224, 110, 42], hills: 0.8, leaves: 1 },
  };
  // January to December, as they come in India, where DaySpark is made.
  const MONTHS = 'winter spring spring summer summer monsoon monsoon monsoon monsoon autumn autumn winter'.split(' ');
  const remembered = () => {
    try {
      return sessionStorage.getItem('season');
    } catch {
      return null;
    }
  };
  let season = SEASONS[remembered()] ? remembered() : MONTHS[new Date().getMonth()];
  const air = { ...SEASONS[season] };
  /** Moves the page a little closer to the chosen season. */
  function drift(t) {
    for (const [k, v] of Object.entries(SEASONS[season])) air[k] = Array.isArray(v) ? mix(air[k], v, t) : air[k] + (v - air[k]) * t;
  }

  const canvas = $('#sky');
  const g = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  // The same stars, clouds and hills every time.
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 130 }, () => ({ x: rnd(), y: rnd() * 0.75, r: 0.5 + rnd() * 1.3, p: rnd() * 6 }));
  const clouds = Array.from({ length: 6 }, (_, i) => ({ x: rnd(), y: 0.1 + rnd() * 0.42, s: 0.6 + rnd() * 0.9, v: 0.004 + rnd() * 0.006, i }));
  // Snow, petals, leaves, rain and fireflies share these.
  const bits = Array.from({ length: 120 }, () => ({ x: rnd(), y: rnd(), r: rnd(), v: rnd(), p: rnd() * 6 }));
  const shooting = { t: -1, x: 0, y: 0 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  function resize() {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * d;
    canvas.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  }

  /** The DaySpark spark: a star with four curved sides. */
  function spark(x, y, r, turn, bend = 0.26) {
    g.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = turn + (i * Math.PI) / 2;
      const m = a + Math.PI / 4;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i) g.lineTo(px, py);
      else g.moveTo(px, py);
      const n = a + Math.PI / 2;
      g.quadraticCurveTo(x + Math.cos(m) * r * bend * 1.41, y + Math.sin(m) * r * bend * 1.41, x + Math.cos(n) * r, y + Math.sin(n) * r);
    }
    g.closePath();
  }

  function glow(x, y, r, colour, alpha) {
    const f = g.createRadialGradient(x, y, 0, x, y, r);
    f.addColorStop(0, `rgba(${colour},${alpha})`);
    f.addColorStop(1, `rgba(${colour},0)`);
    g.fillStyle = f;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  function rise(x, base, size, phase) {
    const u = x / Math.max(W, 900) + phase;
    return H * base - (Math.sin(u * 4.2) * 0.6 + Math.sin(u * 9.1 + 1) * 0.25) * size;
  }
  function hill(base, size, phase, colour) {
    g.beginPath();
    g.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, rise(x, base, size, phase));
    g.lineTo(W, H);
    g.fillStyle = colour;
    g.fill();
  }

  /** Trees stand near the edges, clear of the words. */
  function tree(x, y, size, light, s, k) {
    const sway = Math.sin(s * 0.8 + k * 2) * size * 0.02 * (1 + air.rain * 2);
    g.strokeStyle = rgb(dim([92, 66, 50], light));
    g.lineCap = 'round';
    const limb = (x1, y1, x2, y2, w) => {
      g.lineWidth = size * w;
      g.beginPath();
      g.moveTo(x + x1 * size, y - y1 * size);
      g.lineTo(x + x2 * size + sway, y - y2 * size);
      g.stroke();
    };
    limb(0, -0.2, 0, 0.75, 0.09);
    limb(0, 0.45, -0.32, 0.9, 0.05);
    limb(0, 0.5, 0.34, 0.95, 0.05);
    limb(0, 0.7, 0.04, 1.2, 0.05);
    const leaf = dim(air.tree, light);
    for (const [cx, cy, r, shade] of [[-0.34, 0.86, 0.3, 0.86], [0.36, 0.9, 0.3, 0.86], [0, 0.84, 0.32, 0.92], [-0.18, 1.18, 0.3, 1], [0.2, 1.2, 0.28, 1], [0.02, 1.42, 0.22, 1.06]]) {
      g.fillStyle = rgb(leaf.map((v) => Math.min(255, v * shade)));
      g.beginPath();
      g.arc(x + cx * size + sway * 1.6, y - cy * size, r * size * air.crown, 0, 7);
      g.fill();
    }
  }

  /** Where a falling thing is: it comes in at the top again once it has left at the bottom. */
  function fall(k, s, speed, sway, wind) {
    const x = (((k.x + s * wind * (0.5 + k.v) + Math.sin(s * 0.7 + k.p) * sway) % 1) + 1) % 1;
    return [(x * 1.1 - 0.05) * W, (((k.y + s * speed * (0.5 + k.v)) % 1) * 1.1 - 0.05) * H];
  }

  function weather(s, light, night, day) {
    const many = W < 700 ? 0.55 : 1;
    const some = (n, show, each) => {
      if (show < 0.02) return;
      bits.slice(0, Math.round(n * many)).forEach((k, i) => {
        g.globalAlpha = show;
        each(k, i);
      });
    };
    some(120, air.snow * 0.88, (k) => {
      const [x, y] = fall(k, s, 0.05, 0.02, 0.006);
      g.fillStyle = '#fff';
      g.beginPath();
      g.arc(x, y, 1.1 + k.r * 2.7, 0, 7);
      g.fill();
    });
    const flutter = (k, s2, size, colour) => {
      const [x, y] = fall(k, s, s2, 0.03, 0.022);
      const turn = s * (0.5 + k.v) + k.p;
      const w = size * (0.35 + 0.65 * Math.abs(Math.cos(turn * 1.3)));
      g.save();
      g.translate(x, y);
      g.rotate(turn);
      g.fillStyle = colour;
      g.beginPath();
      g.moveTo(0, -size);
      g.quadraticCurveTo(w, 0, 0, size);
      g.quadraticCurveTo(-w, 0, 0, -size);
      g.fill();
      g.restore();
    };
    const lit = 0.55 + 0.45 * light;
    some(54, air.petals * 0.95, (k, i) => flutter(k, 0.04, 6 + k.r * 5, rgb(dim(i % 3 ? [250, 168, 198] : [255, 214, 226], lit))));
    some(34, air.leaves * 0.95, (k, i) => flutter(k, 0.05, 8 + k.r * 7, rgb(dim([[226, 112, 40], [240, 170, 60], [176, 70, 40]][i % 3], lit))));
    if (air.rain > 0.02) {
      g.globalAlpha = air.rain * 0.7;
      g.strokeStyle = '#fff';
      g.lineWidth = 1.5;
      g.beginPath();
      for (const k of bits.slice(0, Math.round(120 * many))) {
        const [x, y] = fall(k, s, 0.95, 0, -0.03);
        const long = 14 + k.r * 18;
        g.moveTo(x, y);
        g.lineTo(x - long * 0.16, y + long);
      }
      g.stroke();
    }
    // Summer: birds by day, fireflies by night.
    if (air.heat * day > 0.02) {
      g.globalAlpha = air.heat * day * 0.7;
      g.strokeStyle = '#10261d';
      g.lineWidth = 2;
      for (const [i, k] of bits.slice(0, 5).entries()) {
        const x = (((k.x * 0.2 + i * 0.035 + s * 0.012) % 1.2) - 0.1) * W;
        const y = H * (0.2 + (i % 3) * 0.035) + Math.sin(s + k.p) * 6;
        const flap = 5 + Math.sin(s * 5 + k.p) * 4;
        g.beginPath();
        g.moveTo(x - 11, y - flap);
        g.quadraticCurveTo(x - 4, y - 3, x, y);
        g.quadraticCurveTo(x + 4, y - 3, x + 11, y - flap);
        g.stroke();
      }
    }
    some(30, air.heat * night, (k) => {
      const x = (k.x + Math.sin(s * 0.25 + k.p) * 0.03) * W;
      const y = H * (0.68 + k.y * 0.28) + Math.sin(s * 0.6 + k.p) * 14;
      const on = Math.max(0, Math.sin(s * (0.7 + k.v) + k.p));
      glow(x, y, 16, '255,214,110', on * 0.7);
      g.fillStyle = `rgba(255,232,160,${on})`;
      g.beginPath();
      g.arc(x, y, 1.8, 0, 7);
      g.fill();
    });
    g.globalAlpha = 1;
  }

  function draw(h, s) {
    const seen = colours(h);
    // How much light there is, so the season's colours go dark with everything else.
    const bright = clamp(seen[1][1] / 235, 0, 1);
    const light = 0.13 + 0.87 * clamp((seen[3][1] - 26) / 134, 0, 1);
    const [top, mid, low] = seen.slice(0, 3).map((c) => rgb(mix(c, dim(air.haze, bright), air.grey)));
    const near = rgb(mix(seen[3], dim(air.near, light), air.hills));
    const far = rgb(mix(seen[4], dim(air.far, light), air.hills));
    const f = g.createLinearGradient(0, 0, 0, H);
    f.addColorStop(0, top);
    f.addColorStop(0.62, mid);
    f.addColorStop(0.94, low);
    g.fillStyle = f;
    g.fillRect(0, 0, W, H);

    const night = clamp(h < 12 ? (6.4 - h) / 1.6 : (h - 19) / 2, 0, 1);
    const day = clamp(h < 12 ? (h - 7.2) / 0.8 : (18.2 - h) / 0.8, 0, 1);
    const px = pointer.sx * 14;
    const py = pointer.sy * 8;

    if (night > 0) {
      for (const k of stars) {
        g.globalAlpha = night * (1 - air.rain * 0.75) * (0.45 + 0.5 * Math.sin(s * 1.3 + k.p) ** 2);
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(k.x * W + px * k.r * 0.6, k.y * H + py * k.r * 0.6, k.r, 0, 7);
        g.fill();
      }
      if (shooting.t < 0 && Math.random() < 0.0016) Object.assign(shooting, { t: 0, x: W * (0.1 + Math.random() * 0.6), y: H * Math.random() * 0.3 });
      if (shooting.t >= 0) {
        const x = shooting.x + shooting.t * W * 0.35;
        const y = shooting.y + shooting.t * H * 0.22;
        const tail = g.createLinearGradient(x, y, x - 130, y - 60);
        tail.addColorStop(0, 'rgba(255,226,150,1)');
        tail.addColorStop(1, 'rgba(255,226,150,0)');
        g.globalAlpha = night * (1 - shooting.t);
        g.strokeStyle = tail;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x - 130, y - 60);
        g.stroke();
        shooting.t += 0.018;
        if (shooting.t > 1) shooting.t = -1;
      }
      g.globalAlpha = 1;
    }

    // On a narrow screen the words fill the width, so the sun and moon are fainter behind them.
    const faint = (W < 960 ? 0.42 : 1) * (1 - air.rain * 0.7);
    // The sun is the spark from the logo. It rises at six and sets at seven.
    const a = ((h - 5.7) / 13.4) * Math.PI;
    if (a > -0.2 && a < Math.PI + 0.2) {
      const x = W / 2 - Math.cos(a) * W * 0.44 + px;
      const y = H * 0.86 - Math.sin(a) * H * 0.5 + py;
      const r = clamp(Math.min(W, H) * 0.075, 34, 76) * (1 + air.heat * 0.18);
      g.globalAlpha = faint;
      glow(x, y, r * 7, '255,190,70', 0.5);
      for (let i = 0; i < 3; i++) {
        g.strokeStyle = `rgba(255,196,84,${0.22 * (1 - ((s * 0.16 + i / 3) % 1))})`;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(x, y, r * (1.3 + ((s * 0.16 + i / 3) % 1) * 2.6), 0, 7);
        g.stroke();
      }
      g.fillStyle = 'rgba(255,214,118,.55)';
      spark(x, y, r * 1.05, s * 0.12 + Math.PI / 4, 0.16);
      g.fill();
      g.fillStyle = '#ffb21e';
      spark(x, y, r * (1.45 + Math.sin(s * 1.6) * 0.05), Math.sin(s * 0.5) * 0.06);
      g.fill();
      g.globalAlpha = 1;
    }
    // The moon keeps the other half.
    const b = (((h + 24 - 18.6) % 24) / 11.4) * Math.PI;
    if (b < Math.PI + 0.1 && night > 0) {
      const x = W / 2 - Math.cos(b) * W * 0.4 + px;
      const y = H * 0.86 - Math.sin(b) * H * 0.5 + py;
      g.globalAlpha = night * faint;
      glow(x, y, 190, '190,215,255', 0.28);
      g.fillStyle = '#eef4ff';
      g.beginPath();
      // A crescent: the outer edge one way round, a shallower inner edge back.
      g.arc(x, y, 30, 0.35, 4.36);
      g.arc(x + 13.5, y - 9.5, 24, 3.94, 0.77, true);
      g.fill();
      g.globalAlpha = 1;
    }

    const cloudy = Math.max(day * 0.6, air.rain * 0.72);
    if (cloudy > 0.01) {
      g.fillStyle = rgb(mix([255, 255, 255], dim([128, 144, 160], 0.2 + 0.8 * bright), air.rain));
      for (const c of clouds) {
        const x = (((c.x + s * c.v) % 1.3) - 0.15) * W + px * c.s;
        const y = c.y * H + py * c.s;
        const u = 34 * c.s * (W < 700 ? 0.7 : 1) * (1 + air.rain * 0.8);
        g.globalAlpha = cloudy;
        g.beginPath();
        g.arc(x, y, u, 0, 7);
        g.arc(x + u * 1.2, y - u * 0.5, u * 1.25, 0, 7);
        g.arc(x + u * 2.6, y, u, 0, 7);
        g.rect(x, y, u * 2.6, u);
        g.fill();
      }
      g.globalAlpha = 1;
    }
    hill(0.9, 46, 0.2 + px * 0.0006, far);
    const stand = 1.4 + px * 0.0014;
    const size = clamp(W * 0.05, 40, 84);
    (W < 960 ? [0.05, 0.94] : [0.035, 0.1, 0.185, 0.84, 0.905, 0.97]).forEach((x, k) => tree(x * W, rise(x * W, 0.96, 38, stand) + 4, size * [1, 0.72, 0.86, 0.8, 1.05, 0.74][k], light, s, k));
    hill(0.96, 38, stand, near);
    weather(s, light, night, day);
  }

  // ------------------------------------------------------------ what time the page is at

  const scenes = $$('.scene').filter((s) => s.dataset.sky);
  const skyOf = (s) => (s.dataset.sky === 'now' ? hoursNow() : Number(s.dataset.sky));
  // Between these the light is changing too fast for text to stay readable, so the opening steps past them.
  const settle = (h) => (h > 7 && h < 7.8 ? 7.8 : h > 17.4 && h < 18.1 ? 18.1 : h);
  let hour = settle(skyOf(scenes[0]));

  /** Holds still while a scene is being read, and moves on in the gap before the next. */
  function target() {
    const mid = innerHeight * 0.5;
    const tops = scenes.map((s) => s.getBoundingClientRect().top);
    let i = tops.findLastIndex((t) => t <= mid);
    if (i < 0) i = 0;
    const from = skyOf(scenes[i]);
    const next = scenes[i + 1];
    if (!next) return settle(from);
    const t = clamp(1 - (tops[i + 1] - mid) / (innerHeight * 0.34), 0, 1);
    if (t === 0) return settle(from);
    let to = skyOf(next);
    if (to < settle(from)) to += 24;
    return (settle(from) + (to - settle(from)) * t * 0.999) % 24;
  }

  const hero = $('.hero');
  /** The words on the opening screen follow the light behind them, also while the page is scrolled on. */
  function toneHero() {
    if (!hero) return;
    const light = hour >= 7.5 && hour < 17.7;
    hero.classList.toggle('day', light);
    hero.classList.toggle('night', !light);
  }

  const dial = document.body.dataset.time === 'now' ? document.createElement('div') : null;
  if (dial) {
    dial.className = 'dial off';
    dial.setAttribute('aria-hidden', 'true');
    document.body.append(dial);
  }

  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    // 40 pictures a second is smooth enough here and easier on the battery.
    if (document.hidden || ms - last < 24) return;
    last = ms;
    let diff = target() - hour;
    // Take the shorter way round midnight.
    if (diff > 12) diff -= 24;
    if (diff < -12) diff += 24;
    hour = (hour + diff * 0.12 + 24) % 24;
    pointer.sx += (pointer.x - pointer.sx) * 0.06;
    pointer.sy += (pointer.y - pointer.sy) * 0.06;
    drift(0.05);
    toneHero();
    draw(hour, ms / 1000);
    if (dial) {
      dial.textContent = clockText(hour);
      const arrows = $('.controls')?.getBoundingClientRect();
      const covers = arrows && arrows.bottom > innerHeight - 90 && arrows.top < innerHeight;
      dial.classList.toggle('off', covers || scrollY < innerHeight * 0.55 || $('.sheet').getBoundingClientRect().top < innerHeight * 0.6);
    }
  }
  const still = () => {
    hour = target();
    drift(1);
    toneHero();
    draw(hour, 3);
  };

  addEventListener('resize', () => {
    resize();
    if (calm) still();
  });
  resize();
  toneHero();
  if (calm) {
    still();
    addEventListener('scroll', still, { passive: true });
  } else {
    if (matchMedia('(hover: hover)').matches) {
      addEventListener('pointermove', (e) => {
        pointer.x = e.clientX / W - 0.5;
        pointer.y = e.clientY / H - 0.5;
      });
    }
    draw(hour, 0); // so the words have their sky before the first frame
    requestAnimationFrame(frame);
  }

  const picker = $('.seasons');
  if (picker) {
    const buttons = $$('button', picker);
    const show = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.season === season)));
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        season = b.dataset.season;
        try {
          sessionStorage.setItem('season', season);
        } catch {
          // Private windows may refuse. The choice then lasts until the page is left.
        }
        show();
        if (calm) still();
      }),
    );
    show();
    picker.hidden = false;
  }

  // ------------------------------------------------------------ the clock

  const clock = $('[data-clock]');
  if (clock) {
    const cells = [];
    const build = (text) => {
      clock.textContent = '';
      cells.length = 0;
      for (const ch of text) {
        const c = document.createElement('span');
        c.className = ch === ':' ? 'colon' : 'd';
        c.innerHTML = ch === ':' ? ':' : `<i>${ch}</i>`;
        clock.append(c);
        cells.push(c);
      }
      const s = document.createElement('span');
      s.className = 's';
      clock.append(s);
    };
    let shown = '';
    const tick = () => {
      const d = new Date();
      const text = `${d.getHours() % 12 || 12}:${two(d.getMinutes())}`;
      if (text.length !== shown.length) build(text);
      else {
        [...text].forEach((ch, i) => {
          if (ch === shown[i]) return;
          const next = document.createElement('i');
          next.textContent = ch;
          const old = cells[i].firstChild;
          cells[i].append(next);
          if (calm || !window.gsap) old.remove();
          else gsap.to(cells[i].children, { yPercent: -100, duration: 0.6, ease: 'back.inOut(1.4)', onComplete: () => (old.remove(), gsap.set(next, { yPercent: 0 })) });
        });
      }
      shown = text;
      $('.s', clock).textContent = two(d.getSeconds());
      $$('[data-clock-small]').forEach((x) => (x.textContent = text));
      $$('.alarm .big').forEach((x) => (x.textContent = text));
      const h = d.getHours();
      $('[data-part]').textContent = `${d.toLocaleDateString('en', { weekday: 'long' })} ${h < 5 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 21 ? 'evening' : 'night'}`;
      setTimeout(tick, 1000 - d.getMilliseconds() + 5);
    };
    tick();
  }

  // ------------------------------------------------------------ the page's own alarm

  const toast = document.createElement('p');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.append(toast);
  let toastTimer;
  const say = (text, ms = 4000) => {
    toast.textContent = text;
    toast.classList.add('up');
    clearTimeout(toastTimer);
    if (ms) toastTimer = setTimeout(() => toast.classList.remove('up'), ms);
  };

  let tone;
  let waiting;
  let alarm;
  const soundOn = () => $('[data-sound]')?.checked;

  function hush() {
    tone?.pause();
    if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(0);
    alarm?.close();
  }
  function count(seconds, text) {
    clearInterval(waiting);
    let left = seconds;
    const step = () => {
      if (left <= 0) {
        clearInterval(waiting);
        toast.classList.remove('up');
        ring();
        return;
      }
      say(`${text} ${left}`, 0);
      left--;
    };
    step();
    waiting = setInterval(step, 1000);
  }
  function ring(title = 'This is DaySpark ringing') {
    if (!alarm) {
      alarm = document.createElement('dialog');
      alarm.className = 'alarm';
      alarm.setAttribute('aria-labelledby', 'alarm-title');
      alarm.innerHTML =
        '<span class="pulse"></span><span class="pulse"></span><span class="spark"></span><p class="big"></p><h2 id="alarm-title"></h2><div class="do"><button type="button">Snooze 5 seconds</button><button type="button" autofocus>Dismiss</button></div>';
      document.body.append(alarm);
      const [snooze, dismiss] = $$('button', alarm);
      snooze.addEventListener('click', () => {
        hush();
        count(5, 'Snoozed. Rings again in');
      });
      dismiss.addEventListener('click', () => {
        hush();
        say('Dismissed. On your phone it would have kept ringing.');
      });
      alarm.addEventListener('cancel', hush);
    }
    $('h2', alarm).textContent = title;
    const d = new Date();
    $('.big', alarm).textContent = `${d.getHours() % 12 || 12}:${two(d.getMinutes())}`;
    if (!alarm.open) alarm.showModal();
    if (soundOn()) {
      tone ??= Object.assign(new Audio(IMG + 'harp.wav'), { loop: true, volume: 0.6 });
      tone.currentTime = 0;
      tone.play().catch(() => {});
      if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([400, 200, 400, 200, 400]);
    }
  }
  $('[data-demo]')?.addEventListener('click', () => {
    // Started by the tap, so the browser lets it sound a moment later.
    if (soundOn()) {
      tone ??= Object.assign(new Audio(IMG + 'harp.wav'), { loop: true, volume: 0.6 });
      tone.muted = true;
      tone.play().then(() => (tone.pause(), (tone.muted = false))).catch(() => (tone.muted = false));
    }
    count(3, 'Alarm set. Rings in');
  });
  $$('[data-ring]').forEach((b) => b.addEventListener('click', () => ring(b.dataset.ring)));

  // ------------------------------------------------------------ small demos

  const flip = (b) => {
    const on = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', String(on));
    return on;
  };
  $$('.switch').forEach((b) =>
    b.addEventListener('click', () => {
      const on = flip(b);
      if ('skip' in b.dataset) $('[data-skip-text]').textContent = on ? 'Tomorrow is skipped. Back the day after' : 'Rings tomorrow at 6:30 AM';
      else events();
    }),
  );
  const starts = [600, 690, 780];
  let lead = 10;
  function events() {
    $$('.row .switch').forEach((b) => {
      if ('skip' in b.dataset) return;
      const i = $$('.row', b.closest('.ui')).indexOf(b.closest('.row'));
      const at = starts[i] - lead;
      $('small', b.closest('.row')).textContent = b.getAttribute('aria-checked') === 'true' ? `Rings at ${Math.floor(at / 60) % 12 || 12}:${two(at % 60)}, ${lead} min before` : 'Does not ring';
    });
  }
  const choose = (all, b) => all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-min]').forEach((b, _, all) =>
    b.addEventListener('click', () => {
      choose(all, b);
      lead = Number(b.dataset.min);
      events();
    }),
  );

  const timeLeft = (s) => `${Math.floor(s / 60)}:${two(s % 60)}`;
  $$('[data-timers] .timer').forEach((t) => {
    const whole = Number(t.dataset.seconds);
    const button = $('button', t);
    let left = whole;
    let end = Date.now() + whole * 1000;
    let running = true;
    button.addEventListener('click', () => {
      running = !running;
      if (running) end = Date.now() + left * 1000;
      button.textContent = running ? 'Pause' : 'Resume';
      button.setAttribute('aria-label', `${button.textContent} ${$('b', t).textContent}`);
    });
    setInterval(() => {
      if (!running) return;
      left = Math.max(0, Math.round((end - Date.now()) / 1000));
      if (!left) {
        left = whole;
        end = Date.now() + whole * 1000;
      }
      $('output', t).textContent = timeLeft(left);
      $('i', t).style.transform = `scaleX(${left / whole})`;
    }, 250);
  });

  const counter = $('[data-counter]');
  if (counter) {
    const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
    let n = 5;
    const [less, moreButton] = $$('button', counter);
    const add = (by) => {
      const before = n;
      n = clamp(n + by, 0, 99);
      $('output b', counter).textContent = n;
      $('.fill', counter).setAttribute('stroke-dasharray', `${Math.min(100, (n / 8) * 100)} 100`);
      $('[data-streak]', counter).textContent = n >= 8 ? 'Goal reached. That is a 12 day streak' : `${words[8 - n]} more for today\u2019s goal`;
      if (calm || !window.gsap) return;
      gsap.fromTo($('output b', counter), { scale: 1.35 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
      if (before < 8 && n === 8) burst(counter);
    };
    less.addEventListener('click', () => add(-1));
    moreButton.addEventListener('click', () => add(1));
  }

  /** Gold sparks, for a goal reached. */
  function burst(el) {
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('i');
      s.style.cssText = `position:absolute;left:50%;top:38%;width:22px;height:22px;pointer-events:none;background:${i % 3 ? '#ffb21e' : '#0b8a57'};clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)`;
      el.append(s);
      const a = (i / 26) * Math.PI * 2;
      const r = 130 + Math.random() * 150;
      gsap.to(s, { x: Math.cos(a) * r, y: Math.sin(a) * r, rotation: 200, scale: 0, duration: 1.1 + Math.random() * 0.5, ease: 'power3.out', onComplete: () => s.remove() });
    }
  }

  // A small taste of the app's date reading: a weekday, today or tomorrow, and a time.
  const natural = $('#natural');
  if (natural) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const read = () => {
      const text = natural.value.toLowerCase();
      const now = new Date();
      const d = new Date(now);
      const day = days.findIndex((x) => new RegExp(`\\b${x.slice(0, 3)}(${x.slice(3)})?\\b`).test(text));
      const time = text.match(/\b(?:at )?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
      let known = true;
      if (day >= 0) d.setDate(d.getDate() + ((day - d.getDay() + 7) % 7 || 7));
      else if (/tomorrow/.test(text)) d.setDate(d.getDate() + 1);
      else if (!/today|tonight/.test(text)) known = false;
      let h = time ? Number(time[1]) : 9;
      if (time && h < 24) {
        if (time[3] === 'pm' && h < 12) h += 12;
        else if (time[3] === 'am' && h === 12) h = 0;
        else if (!time[3] && h > 0 && h < 8) h += 12;
      }
      const ok = (known || time) && h < 24;
      $('[data-parsed]').textContent = ok
        ? `${d.toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' })}, ${clockText(h + (time?.[2] ? Number(time[2]) / 60 : 0))}`
        : 'Add a day or a time, like \u201ctomorrow at 8\u201d';
    };
    natural.addEventListener('input', read);
    read();
  }

  const look = $('[data-look]');
  $$('[data-bg]').forEach((b, _, all) => {
    b.style.backgroundImage = `url(${IMG}${b.dataset.bg}.webp)`;
    b.addEventListener('click', () => {
      choose(all, b);
      look.style.backgroundImage = b.style.backgroundImage;
      look.classList.toggle('pale', ['aqua-mist', 'pastel-bloom'].includes(b.dataset.bg));
      if (!calm && window.gsap) gsap.fromTo(look, { rotationY: -18, scale: 0.96 }, { rotationY: 0, scale: 1, duration: 0.7, ease: 'back.out(2)', transformPerspective: 900 });
    });
  });

  // ------------------------------------------------------------ screenshots

  $$('.show').forEach((show) => {
    const track = $('ul', show);
    const slides = $$('li', track);
    const middle = !show.closest('.group');
    const centre = (li) => li.offsetLeft - track.offsetLeft - (middle ? (track.clientWidth - li.clientWidth) / 2 : 0);
    const at = () => slides.reduce((best, li, i) => (Math.abs(centre(li) - track.scrollLeft) < Math.abs(centre(slides[best]) - track.scrollLeft) ? i : best), 0);
    let mine = false;
    const go = (by) => track.scrollTo({ left: centre(slides[(at() + by + slides.length) % slides.length]), behavior: calm ? 'auto' : 'smooth' });
    $('[data-prev]', show)?.addEventListener('click', () => ((mine = true), go(-1)));
    $('[data-next]', show)?.addEventListener('click', () => ((mine = true), go(1)));
    if (calm || !middle) return;
    // The ones beside the middle turn away a little.
    const turn = () => {
      for (const li of slides) {
        const off = clamp((centre(li) - track.scrollLeft) / li.clientWidth, -2.5, 2.5);
        li.style.transform = `rotateY(${off * -16}deg) scale(${1 - Math.abs(off) * 0.09})`;
      }
    };
    track.addEventListener('scroll', turn, { passive: true });
    addEventListener('resize', turn);
    turn();
    let seen = false;
    let over = false;
    new IntersectionObserver(([x]) => (seen = x.isIntersecting), { threshold: 0.4 }).observe(show);
    show.addEventListener('pointerenter', () => (over = true));
    show.addEventListener('pointerleave', () => (over = false));
    show.addEventListener('focusin', () => (mine = true));
    track.addEventListener('pointerdown', () => (mine = true));
    setInterval(() => seen && !over && !mine && !document.hidden && go(1), 3800);
  });

  // ------------------------------------------------------------ side list and search

  const links = $$('.index a');
  if (links.length) {
    const groups = links.map((a) => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let i = groups.findLastIndex((x) => !x.hidden && x.getBoundingClientRect().top < innerHeight * 0.35);
      if (i < 0) i = 0;
      links.forEach((a, k) => a.classList.toggle('on', k === i));
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }
  const find = $('#find');
  find?.addEventListener('input', () => {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
    let any = false;
    $$('.group').forEach((group) => {
      let shown = false;
      $$('details', group).forEach((d) => {
        const hit = words.every((w) => d.textContent.toLowerCase().includes(w));
        d.hidden = !hit;
        d.open = hit && words.length > 0 && find.value.trim().length > 2;
        shown ||= hit;
      });
      group.hidden = !shown;
      any ||= shown;
    });
    $('.none').hidden = any;
  });

  // ------------------------------------------------------------ entrances

  if (calm || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  // ScrollTrigger measures the page while it loads, which stops the browser's own scroll to a #section link.
  const section = document.getElementById(location.hash.slice(1));
  if (section) {
    const land = () => {
      ScrollTrigger.removeEventListener('refresh', land);
      section.scrollIntoView({ behavior: 'instant' });
    };
    ScrollTrigger.addEventListener('refresh', land);
  }
  if (hero) {
    gsap.from('.hero h1, .hero .lead, .hero .actions, .hero .micro, .hero .seasons', { y: 26, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.5, clearProps: 'all' });
    gsap.from('.now b', { yPercent: 60, opacity: 0, duration: 1.3, ease: 'expo.out', clearProps: 'all' });
    gsap.to('.hero .wrap', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '35% top', end: 'bottom 15%', scrub: true } });
  }
  $$('.scene .duo').forEach((duo) => {
    const once = { trigger: duo, start: 'top 72%', once: true };
    gsap.from($$('.stamp, h2, .lead, .points li, .more', duo), { y: 34, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger: once, clearProps: 'all' });
    gsap.from($('.try', duo), { y: 120, rotation: duo.parentElement.classList.contains('flip') ? -7 : 7, opacity: 0, duration: 1.2, ease: 'back.out(1.3)', scrollTrigger: once, clearProps: 'all' });
  });
  // Words leave before the light changes under them.
  const narrow = innerWidth < 960;
  $$(narrow ? '.duo .say' : '.scene .duo, .scene > .center').forEach((x) => {
    if (x.closest('.hero, .end, .gallery')) return;
    gsap.fromTo(x, { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: x, start: narrow ? 'bottom 40%' : 'bottom 62%', end: narrow ? 'bottom 14%' : 'bottom 34%', scrub: true } });
  });
  $$('.trio > div').forEach((x, i) => gsap.from(x, { y: 40, opacity: 0, duration: 0.8, delay: i * 0.12, scrollTrigger: { trigger: '.trio', start: 'top 82%', once: true }, clearProps: 'all' }));
  if ($('.intro')) gsap.from('.intro h1, .intro .lead, .intro .find', { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', clearProps: 'all' });
})();
