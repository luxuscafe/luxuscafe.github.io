/* Luxus menu – animated atmosphere for every category (canvas particles + background mood). */
(function () {
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  // ------------------------------------------------------------------ backgrounds per theme
  const BG = {
    home: "radial-gradient(ellipse at 50% -10%, rgba(212,175,55,.22), transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(95,180,255,.10), transparent 50%), linear-gradient(180deg,#0b0f19,#06080e)",
    food: "radial-gradient(ellipse at 50% 120%, rgba(255,110,40,.38), transparent 60%), radial-gradient(ellipse at 0% 0%, rgba(160,30,20,.25), transparent 50%), linear-gradient(180deg,#160b08,#0a0605)",
    cold: "radial-gradient(circle at 88% 6%, rgba(255,196,90,.45), transparent 30%), radial-gradient(ellipse at 10% 100%, rgba(0,210,200,.30), transparent 55%), linear-gradient(170deg,#06303f,#071a2b 55%,#050b16)",
    soda: "radial-gradient(ellipse at 50% 110%, rgba(255,60,70,.30), transparent 60%), linear-gradient(180deg,#1a0a0e,#0a0508)",
    juice: "radial-gradient(circle at 80% 10%, rgba(255,200,60,.40), transparent 35%), radial-gradient(ellipse at 10% 100%, rgba(255,120,30,.35), transparent 55%), linear-gradient(180deg,#2a1406,#120904)",
    mojito: "radial-gradient(ellipse at 20% 0%, rgba(120,255,160,.22), transparent 50%), radial-gradient(ellipse at 90% 100%, rgba(40,200,120,.25), transparent 55%), linear-gradient(180deg,#06231a,#03110c)",
    energy: "radial-gradient(ellipse at 15% 20%, rgba(140,90,255,.35), transparent 50%), radial-gradient(ellipse at 90% 90%, rgba(0,220,255,.25), transparent 50%), linear-gradient(180deg,#0e0824,#05040f)",
    hot: "radial-gradient(ellipse at 50% 110%, rgba(200,120,60,.35), transparent 60%), radial-gradient(ellipse at 0% 0%, rgba(120,70,40,.25), transparent 50%), linear-gradient(180deg,#1a110b,#0b0705)",
    iced: "radial-gradient(ellipse at 85% 0%, rgba(140,200,255,.22), transparent 45%), radial-gradient(ellipse at 10% 100%, rgba(170,110,60,.30), transparent 55%), linear-gradient(180deg,#14100d,#0a0a10)",
    shake: "radial-gradient(ellipse at 20% 0%, rgba(255,140,200,.30), transparent 50%), radial-gradient(ellipse at 90% 100%, rgba(255,220,170,.18), transparent 50%), linear-gradient(180deg,#22101e,#0f070e)",
    dessert: "radial-gradient(ellipse at 80% 0%, rgba(255,150,190,.25), transparent 50%), radial-gradient(ellipse at 0% 100%, rgba(170,110,255,.22), transparent 50%), linear-gradient(180deg,#1d1020,#0c070f)",
    icecream: "radial-gradient(ellipse at 0% 0%, rgba(150,255,220,.22), transparent 50%), radial-gradient(ellipse at 100% 100%, rgba(255,170,210,.25), transparent 55%), linear-gradient(180deg,#0e1b22,#090c14)",
    hookah: "radial-gradient(ellipse at 50% 110%, rgba(150,80,255,.30), transparent 60%), radial-gradient(ellipse at 0% 0%, rgba(80,60,180,.22), transparent 50%), linear-gradient(180deg,#120b22,#07050f)",
  };
  const ACCENT = { home: "#d4af37", food: "#ff8a3d", cold: "#3fe0d0", soda: "#ff5a68", juice: "#ffb43d", mojito: "#5ef0a0",
    energy: "#a78bfa", hot: "#d49a6a", iced: "#8cc8ff", shake: "#ff8cc8", dessert: "#f5a3d0", icecream: "#8ff0d6", hookah: "#b48cff" };

  // one soft round puff picture per colour, made once (drawing a picture is much cheaper than a gradient each frame)
  const PUFFS = {};
  const puff = (c) => {
    if (PUFFS[c]) return PUFFS[c];
    const cv = document.createElement("canvas"); cv.width = cv.height = 64;
    const x = cv.getContext("2d"), grd = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, `rgba(${c},1)`); grd.addColorStop(0.45, `rgba(${c},0.45)`); grd.addColorStop(1, `rgba(${c},0)`);
    x.fillStyle = grd; x.fillRect(0, 0, 64, 64);
    return (PUFFS[c] = cv);
  };

  // ---- real smoke: soft cloudy pictures made once from fractal noise (not plain circles)
  const SMOKE = [];
  const smokeTex = (i) => {
    if (!SMOKE.length) {
      const S = 128, hash = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
      const vnoise = (x, y, s) => {
        const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
        const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
        return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
      };
      const tints = [[236, 230, 255], [222, 212, 248], [246, 244, 252], [214, 204, 240]];
      for (let k = 0; k < 4; k++) {
        const cv = document.createElement("canvas"); cv.width = cv.height = S;
        const x = cv.getContext("2d"), img = x.createImageData(S, S), [r, gg, b] = tints[k];
        for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
          const nx = px / S, ny = py / S, dx = nx - 0.5, dy = ny - 0.5, rr = Math.sqrt(dx * dx + dy * dy) * 2;
          let n = 0, amp = 0.55, f = 3.2;
          for (let o = 0; o < 5; o++) { n += vnoise(nx * f + k * 9.1, ny * f + k * 3.7, k + o) * amp; f *= 2.05; amp *= 0.5; }
          const fall = Math.max(0, 1 - rr); const al = Math.max(0, Math.min(1, (n - 0.32) * 1.9)) * Math.pow(fall, 1.5);
          const j = (py * S + px) * 4; img.data[j] = r; img.data[j + 1] = gg; img.data[j + 2] = b; img.data[j + 3] = al * 255;
        }
        x.putImageData(img, 0, 0); SMOKE.push(cv);
      }
    }
    return SMOKE[i % SMOKE.length];
  };
  // a slowly turning wind field: neighbouring smoke moves together and curls like real air
  const flow = (x, y, t) => [
    Math.sin(y * 0.011 + t * 0.35) * 14 + Math.sin(y * 0.027 - t * 0.6 + x * 0.004) * 7 + Math.sin(t * 0.13) * 6,
    Math.cos(x * 0.009 + t * 0.28) * 4,
  ];

  // ------------------------------------------------------------------ particle kinds
  const K = {
    // hookah: smoke rising from a few places at the bottom (like hookahs), curling, opening up and fading
    plume: {
      make: (w, h, init) => {
        const src = [0.18, 0.5, 0.82][Math.floor(rnd(0, 3))] * w + rnd(-14, 14);
        return { x: src, y: init ? rnd(h * 0.2, h + 20) : h + rnd(10, 40), vy: -rnd(26, 44), vx: rnd(-5, 5),
          s: init ? rnd(90, 220) : rnd(26, 46), gs: rnd(16, 26), rot: rnd(0, TAU), vr: rnd(-0.18, 0.18), life: rnd(9, 14),
          al: rnd(0.22, 0.36), tex: Math.floor(rnd(0, 4)) };
      },
      upd: (p, dt, t) => {
        const [fx, fy] = flow(p.x, p.y, t);
        p.vx += (fx - p.vx) * dt * 0.6; p.x += p.vx * dt; p.y += (p.vy + fy) * dt;
        p.vy *= 1 - dt * 0.06;  // warm smoke slows down as it cools
        p.s += p.gs * dt; p.rot += p.vr * dt;
      },
      draw: (g, p, a) => {
        g.save(); g.globalAlpha = Math.min(1, a * p.al); g.translate(p.x, p.y); g.rotate(p.rot);
        g.drawImage(smokeTex(p.tex), -p.s / 2, -p.s / 2, p.s, p.s); g.restore();
      },
    },
    // hookah: big, very faint clouds drifting across the room
    haze: {
      make: (w, h, init) => ({ x: init ? rnd(-100, w + 100) : rnd(0, 1) < 0.5 ? -250 : w + 250, y: rnd(h * 0.1, h * 0.95),
        vx: rnd(6, 14) * (rnd(0, 1) < 0.5 ? -1 : 1), vy: -rnd(1, 5), s: rnd(320, 560), rot: rnd(0, TAU), vr: rnd(-0.04, 0.04),
        life: rnd(30, 50), al: rnd(0.12, 0.2), tex: Math.floor(rnd(0, 4)) }),
      upd: (p, dt) => { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.s += dt * 4; },
      draw: (g, p, a) => {
        g.save(); g.globalAlpha = Math.min(1, a * p.al); g.translate(p.x, p.y); g.rotate(p.rot);
        g.drawImage(smokeTex(p.tex), -p.s / 2, -p.s / 2, p.s, p.s); g.restore();
      },
    },
    ember: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : h + 10, vx: rnd(-8, 8), vy: rnd(-55, -20), r: rnd(1, 3.2),
        c: pick(["255,160,60", "255,110,40", "255,210,120"]), life: rnd(5, 10), ph: rnd(0, TAU) }),
      upd: (p, dt, t) => { p.x += (p.vx + Math.sin(t * 1.5 + p.ph) * 12) * dt; p.y += p.vy * dt; },
      draw: (g, p, a, t) => {
        const fl = 0.6 + 0.4 * Math.sin(t * 9 + p.ph);
        const grd = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        grd.addColorStop(0, `rgba(${p.c},${a * fl})`); grd.addColorStop(1, `rgba(${p.c},0)`);
        g.fillStyle = grd; g.beginPath(); g.arc(p.x, p.y, p.r * 5, 0, TAU); g.fill();
      },
    },
    bubble: {
      make: (w, h, init, o = {}) => ({ x: rnd(0, w), y: init ? rnd(0, h) : h + 20, vy: -rnd(o.fast ? 60 : 18, o.fast ? 140 : 55), r: rnd(1.5, o.big ? 11 : 7),
        life: rnd(8, 16), ph: rnd(0, TAU), wob: rnd(6, 18) }),
      upd: (p, dt, t) => { p.y += p.vy * dt; p.x += Math.sin(t * 2 + p.ph) * p.wob * dt; },
      draw: (g, p, a) => {
        g.strokeStyle = `rgba(255,255,255,${0.45 * a})`; g.lineWidth = 1; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.stroke();
        g.fillStyle = `rgba(255,255,255,${0.5 * a})`; g.beginPath(); g.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.28, 0, TAU); g.fill();
      },
    },
    ice: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : -40, vy: rnd(14, 34), vx: rnd(-6, 6), r: rnd(12, 26), rot: rnd(0, TAU), vr: rnd(-0.5, 0.5), life: rnd(16, 28) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; p.rot += p.vr * dt; },
      draw: (g, p, a) => {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
        const s = p.r, rr = s * 0.28;
        g.beginPath(); g.roundRect ? g.roundRect(-s / 2, -s / 2, s, s, rr) : g.rect(-s / 2, -s / 2, s, s);
        const grd = g.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
        grd.addColorStop(0, `rgba(220,250,255,${0.32 * a})`); grd.addColorStop(1, `rgba(140,220,255,${0.08 * a})`);
        g.fillStyle = grd; g.fill(); g.strokeStyle = `rgba(255,255,255,${0.5 * a})`; g.lineWidth = 1.2; g.stroke();
        g.fillStyle = `rgba(255,255,255,${0.55 * a})`; g.fillRect(-s * 0.3, -s * 0.32, s * 0.18, s * 0.08);
        g.restore();
      },
    },
    citrus: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : h + 50, vy: -rnd(8, 22), vx: rnd(-8, 8), r: rnd(14, 34), rot: rnd(0, TAU), vr: rnd(-0.4, 0.4),
        c: pick([["255,170,40", "255,220,120"], ["255,210,60", "255,245,170"], ["170,230,60", "220,255,150"], ["255,90,80", "255,180,170"]]), life: rnd(14, 26) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; p.rot += p.vr * dt; },
      draw: (g, p, a) => {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = `rgba(${p.c[0]},${0.42 * a})`; g.beginPath(); g.arc(0, 0, p.r, 0, TAU); g.fill();
        g.fillStyle = `rgba(${p.c[1]},${0.35 * a})`; g.beginPath(); g.arc(0, 0, p.r * 0.82, 0, TAU); g.fill();
        g.strokeStyle = `rgba(255,255,255,${0.45 * a})`; g.lineWidth = 1.4;
        for (let i = 0; i < 8; i++) { const an = (i / 8) * TAU; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * p.r * 0.8, Math.sin(an) * p.r * 0.8); g.stroke(); }
        g.restore();
      },
    },
    leaf: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : -30, vy: rnd(16, 34), r: rnd(9, 18), rot: rnd(0, TAU), vr: rnd(-1, 1), ph: rnd(0, TAU), life: rnd(14, 24),
        c: pick(["90,220,120", "60,190,100", "130,240,150"]) }),
      upd: (p, dt, t) => { p.y += p.vy * dt; p.x += Math.sin(t * 1.2 + p.ph) * 28 * dt; p.rot += p.vr * dt; },
      draw: (g, p, a) => {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = `rgba(${p.c},${0.55 * a})`;
        g.beginPath(); g.moveTo(0, -p.r); g.quadraticCurveTo(p.r * 0.9, 0, 0, p.r); g.quadraticCurveTo(-p.r * 0.9, 0, 0, -p.r); g.fill();
        g.strokeStyle = `rgba(220,255,220,${0.5 * a})`; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -p.r * 0.9); g.lineTo(0, p.r * 0.9); g.stroke();
        g.restore();
      },
    },
    spark: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : rnd(0, h), vx: rnd(-14, 14), vy: rnd(-14, 14), r: rnd(1, 2.6), ph: rnd(0, TAU), life: rnd(3, 7),
        c: pick(["170,140,255", "90,230,255", "255,120,240"]) }),
      upd: (p, dt) => { p.x += p.vx * dt; p.y += p.vy * dt; },
      draw: (g, p, a, t) => {
        const pu = 0.5 + 0.5 * Math.sin(t * 6 + p.ph);
        const grd = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grd.addColorStop(0, `rgba(${p.c},${a * (0.5 + pu * 0.5)})`); grd.addColorStop(1, `rgba(${p.c},0)`);
        g.fillStyle = grd; g.beginPath(); g.arc(p.x, p.y, p.r * 6, 0, TAU); g.fill();
      },
    },
    bolt: {
      make: (w, h) => {
        const pts = []; let x = rnd(w * 0.1, w * 0.9), y = -10;
        while (y < h * rnd(0.35, 0.7)) { pts.push([x, y]); x += rnd(-40, 40); y += rnd(20, 50); }
        return { pts, life: 0.55, c: pick(["190,170,255", "120,240,255"]) };
      },
      upd: () => {},
      draw: (g, p, a) => {
        const f = Math.random() > 0.3 ? 1 : 0.3;
        g.strokeStyle = `rgba(${p.c},${a * f})`; g.lineWidth = 2.2; g.shadowColor = `rgba(${p.c},1)`; g.shadowBlur = 18;
        g.beginPath(); p.pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.shadowBlur = 0;
      },
    },
    steam: {
      make: (w, h, init) => ({ x: rnd(w * 0.05, w * 0.95), y: init ? rnd(h * 0.3, h) : h + 30, vy: -rnd(18, 34), len: rnd(70, 150), ph: rnd(0, TAU), life: rnd(7, 12), wid: rnd(10, 24) }),
      upd: (p, dt) => { p.y += p.vy * dt; },
      draw: (g, p, a, t) => {
        g.lineCap = "round";
        for (let k = 0; k < 3; k++) {
          g.strokeStyle = `rgba(255,240,225,${0.07 * a * (3 - k)})`; g.lineWidth = p.wid - k * 6;
          g.beginPath();
          for (let i = 0; i <= 12; i++) {
            const yy = p.y - (i / 12) * p.len, xx = p.x + Math.sin(t * 1.4 + p.ph + i * 0.45) * (10 + i * 1.6);
            i ? g.lineTo(xx, yy) : g.moveTo(xx, yy);
          }
          g.stroke();
        }
      },
    },
    bean: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : -30, vy: rnd(18, 40), r: rnd(7, 12), rot: rnd(0, TAU), vr: rnd(-1.2, 1.2), life: rnd(14, 24) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.rot += p.vr * dt; },
      draw: (g, p, a) => {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
        g.fillStyle = `rgba(120,70,40,${0.75 * a})`; g.beginPath(); g.ellipse(0, 0, p.r, p.r * 0.68, 0, 0, TAU); g.fill();
        g.strokeStyle = `rgba(40,20,10,${0.8 * a})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-p.r * 0.8, 0); g.bezierCurveTo(-p.r * 0.2, -p.r * 0.3, p.r * 0.2, p.r * 0.3, p.r * 0.8, 0); g.stroke();
        g.restore();
      },
    },
    blob: {
      make: (w, h, init, o = {}) => ({ x: rnd(0, w), y: init ? rnd(0, h) : h + 80, vy: -rnd(6, 16), vx: rnd(-6, 6), r: rnd(30, 80), life: rnd(16, 28),
        c: pick(o.colors || ["255,170,210", "255,225,190", "220,170,255"]) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; },
      draw: (g, p, a) => {
        const grd = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, `rgba(${p.c},${0.2 * a})`); grd.addColorStop(1, `rgba(${p.c},0)`);
        g.fillStyle = grd; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill();
      },
    },
    sprinkle: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : -10, vy: rnd(30, 70), vx: rnd(-10, 10), l: rnd(6, 11), rot: rnd(0, TAU), vr: rnd(-3, 3), life: rnd(10, 16),
        c: pick(["255,120,170", "255,220,90", "130,220,255", "180,140,255", "120,240,170", "255,255,255"]) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; p.rot += p.vr * dt; },
      draw: (g, p, a) => {
        g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.strokeStyle = `rgba(${p.c},${0.85 * a})`; g.lineWidth = 3; g.lineCap = "round";
        g.beginPath(); g.moveTo(-p.l / 2, 0); g.lineTo(p.l / 2, 0); g.stroke(); g.restore();
      },
    },
    sparkle: {
      make: (w, h, init, o = {}) => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(3, 7), ph: rnd(0, TAU), life: rnd(3, 6), c: o.color || "255,225,150" }),
      upd: () => {},
      draw: (g, p, a, t) => {
        const s = p.r * (0.4 + 0.6 * Math.abs(Math.sin(t * 2.5 + p.ph)));
        g.fillStyle = `rgba(${p.c},${0.8 * a})`; g.beginPath();
        g.moveTo(p.x, p.y - s * 2); g.quadraticCurveTo(p.x, p.y, p.x + s * 2, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y + s * 2);
        g.quadraticCurveTo(p.x, p.y, p.x - s * 2, p.y); g.quadraticCurveTo(p.x, p.y, p.x, p.y - s * 2); g.fill();
      },
    },
    snow: {
      make: (w, h, init) => ({ x: rnd(0, w), y: init ? rnd(0, h) : -10, vy: rnd(12, 30), r: rnd(1.5, 4), ph: rnd(0, TAU), life: rnd(16, 30),
        c: pick(["255,255,255", "255,200,225", "190,255,235", "255,240,200"]) }),
      upd: (p, dt, t) => { p.y += p.vy * dt; p.x += Math.sin(t + p.ph) * 14 * dt; },
      draw: (g, p, a) => { g.fillStyle = `rgba(${p.c},${0.7 * a})`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill(); },
    },
    smoke: {
      make: (w, h, init) => ({ x: rnd(-50, w + 50), y: init ? rnd(0, h) : h + 120, vy: -rnd(10, 24), vx: rnd(-10, 14), r: rnd(60, 130), gr: rnd(4, 10), life: rnd(12, 22),
        c: pick(["190,170,255", "220,215,240", "160,130,230"]) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; p.r += p.gr * dt; },
      draw: (g, p, a) => {
        const grd = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, `rgba(${p.c},${0.13 * a})`); grd.addColorStop(0.6, `rgba(${p.c},${0.05 * a})`); grd.addColorStop(1, `rgba(${p.c},0)`);
        g.fillStyle = grd; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill();
      },
    },
    // hookah: soft curling ribbons of smoke rising from the bottom and slowly spreading out
    wisp: {
      make: (w, h, init) => ({ x: rnd(w * 0.05, w * 0.95), y: init ? rnd(h * 0.4, h * 1.1) : h + rnd(40, 140), vy: -rnd(16, 30), vx: rnd(-6, 6),
        len: rnd(160, 300), amp: rnd(14, 30), ph: rnd(0, TAU), sp: rnd(0.5, 1.1), wid: rnd(22, 46), life: rnd(13, 20),
        c: pick(["236,230,255", "214,200,255", "255,255,255", "200,185,240"]) }),
      upd: (p, dt) => { p.y += p.vy * dt; p.x += p.vx * dt; p.amp += dt * 2.2; p.wid += dt * 3.5; },
      // drawn as many soft puffs along a curling path: thin where it rises, wide and faint where it spreads
      draw: (g, p, a, t) => {
        const img = puff(p.c), N = 16;
        for (let i = 0; i <= N; i++) {
          const f = i / N, yy = p.y - f * p.len;
          const xx = p.x + Math.sin(t * p.sp + p.ph + f * 4.2) * p.amp * (0.3 + f) + Math.sin(t * 0.7 + f * 9 + p.ph) * 6 * f;
          const r = p.wid * (0.55 + f * 1.9);
          g.globalAlpha = Math.min(1, a * 0.16 * Math.pow(1 - f, 0.7) * Math.min(1, f * 5 + 0.35));
          g.drawImage(img, xx - r, yy - r, r * 2, r * 2);
        }
        g.globalAlpha = 1;
      },
    },
  };

  // theme -> list of [kind, count, options]
  const MIX = {
    home: [["sparkle", 26, { color: "255,215,120" }], ["ember", 10]],
    food: [["ember", 60], ["smoke", 4]],
    cold: [["ice", 11], ["bubble", 28], ["sparkle", 8, { color: "255,240,200" }]],
    soda: [["bubble", 80, { fast: true }]],
    juice: [["citrus", 12], ["bubble", 22, { big: true }]],
    mojito: [["leaf", 14], ["bubble", 30], ["ice", 4]],
    energy: [["spark", 45], ["bolt", 0]],
    hot: [["steam", 10], ["bean", 5]],
    iced: [["bean", 12], ["ice", 9], ["bubble", 10]],
    shake: [["blob", 14], ["sprinkle", 22]],
    dessert: [["sprinkle", 40], ["sparkle", 14, { color: "255,200,230" }]],
    icecream: [["snow", 55], ["blob", 8, { colors: ["190,255,230", "255,190,220", "255,240,200"] }]],
    hookah: [["plume", 46], ["haze", 7], ["ember", 6]],
  };

  class Atmosphere {
    constructor(host) {
      this.host = host;
      this.bgA = document.createElement("div"); this.bgB = document.createElement("div");
      [this.bgA, this.bgB].forEach((d) => { d.className = "atmo-bg"; host.appendChild(d); });
      this.canvas = document.createElement("canvas"); this.canvas.className = "atmo-canvas"; host.appendChild(this.canvas);
      this.g = this.canvas.getContext("2d");
      this.parts = []; this.theme = null; this.front = this.bgA; this.t = 0; this.last = performance.now();
      this.reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.resize(); addEventListener("resize", () => this.resize());
      document.addEventListener("visibilitychange", () => { this.last = performance.now(); });
      requestAnimationFrame((n) => this.loop(n));
    }
    resize() {
      const dpr = Math.min(2, devicePixelRatio || 1);
      this.w = innerWidth; this.h = innerHeight;
      this.canvas.width = this.w * dpr; this.canvas.height = this.h * dpr;
      this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.scale = Math.min(1.4, Math.max(0.55, (this.w * this.h) / (1100 * 800)));
    }
    set(theme) {
      theme = BG[theme] ? theme : "home";
      if (theme === this.theme) return;
      this.theme = theme;
      const back = this.front === this.bgA ? this.bgB : this.bgA;
      back.style.background = BG[theme];
      back.style.opacity = 1; this.front.style.opacity = 0; this.front = back;
      document.documentElement.style.setProperty("--accent", ACCENT[theme]);
      this.parts.forEach((p) => (p.dying = true));
      this.mix = (MIX[theme] || []).map(([k, n, o]) => [k, Math.round(n * this.scale * (this.reduced ? 0.3 : 1)), o]);
      this.mix.forEach(([k, n, o]) => { for (let i = 0; i < n; i++) this.spawn(k, true, o); });
      this.boltIn = rnd(1.5, 4);
    }
    spawn(kind, init, o) {
      const p = K[kind].make(this.w, this.h, init, o || {});
      p.kind = kind; p.o = o; p.age = init ? rnd(0, p.life * 0.6) : 0; p.fadeIn = init ? 1.2 : 0.8; p.born = this.t;
      this.parts.push(p);
    }
    loop(now) {
      const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.t += dt;
      const g = this.g; g.clearRect(0, 0, this.w, this.h);
      const counts = {};
      for (let i = this.parts.length - 1; i >= 0; i--) {
        const p = this.parts[i], k = K[p.kind];
        p.age += dt;
        if (p.dying) p.fade = (p.fade ?? 1) - dt * 1.6;
        const out = p.y < -220 || p.y > this.h + 220 || p.x < -260 || p.x > this.w + 260;
        if (p.age > p.life || out || (p.dying && p.fade <= 0)) { this.parts.splice(i, 1); continue; }
        k.upd(p, dt, this.t);
        const life = p.age / p.life;
        let a = Math.min(1, (this.t - p.born) / p.fadeIn) * Math.min(1, (1 - life) * 4);
        if (p.dying) a *= Math.max(0, p.fade);
        if (p.kind === "bolt") a = 1 - life;
        k.draw(g, p, Math.max(0, a), this.t);
        if (!p.dying) counts[p.kind] = (counts[p.kind] || 0) + 1;
      }
      (this.mix || []).forEach(([k, n, o]) => { if ((counts[k] || 0) < n && Math.random() < 0.25) this.spawn(k, false, o); });
      if (this.theme === "energy" && !this.reduced) {
        this.boltIn -= dt;
        if (this.boltIn <= 0) { this.spawn("bolt", false); this.boltIn = rnd(2, 5); this.host.classList.add("flash"); setTimeout(() => this.host.classList.remove("flash"), 120); }
      }
      requestAnimationFrame((n) => this.loop(n));
    }
  }
  window.LXAtmosphere = Atmosphere;
  window.LX_ACCENT = ACCENT;
})();
