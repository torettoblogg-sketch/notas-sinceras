(() => {
  "use strict";

  const canvas = document.getElementById("fx");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const capTitle = document.getElementById("cap-title");
  const capSub = document.getElementById("cap-sub");
  const replayBtn = document.getElementById("replay");

  const imgs = {
    bg: new Image(),
    knight: new Image(),
    boss: new Image(),
  };
  imgs.bg.src = "assets/valdrak_cavern_bg.jpg";
  imgs.knight.src = "assets/valdrak_hunter_castlevania.jpg";
  imgs.boss.src = "assets/valdrak_boss.jpg";

  const keyed = new WeakMap();

  /** Punch only edge-connected void; keep dark armor/cape. */
  function keyedSprite(img, threshold = 18) {
    if (!img.width) return null;
    if (keyed.has(img)) return keyed.get(img);
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const cctx = c.getContext("2d");
    cctx.drawImage(img, 0, 0);
    const data = cctx.getImageData(0, 0, c.width, c.height);
    const px = data.data;
    const w = c.width;
    const h = c.height;
    const n = w * h;
    const bg = new Uint8Array(n);
    const isVoid = (i) => {
      const o = i * 4;
      return (px[o] + px[o + 1] + px[o + 2]) / 3 < threshold;
    };
    const stack = [];
    const push = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      const i = y * w + x;
      if (bg[i] || !isVoid(i)) return;
      bg[i] = 1;
      stack.push(i);
    };
    for (let x = 0; x < w; x++) {
      push(x, 0);
      push(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      push(0, y);
      push(w - 1, y);
    }
    while (stack.length) {
      const i = stack.pop();
      const x = i % w;
      const y = (i / w) | 0;
      push(x + 1, y);
      push(x - 1, y);
      push(x, y + 1);
      push(x, y - 1);
    }
    for (let i = 0; i < n; i++) {
      if (!bg[i]) continue;
      const o = i * 4;
      const lum = (px[o] + px[o + 1] + px[o + 2]) / 3;
      px[o + 3] = lum < threshold * 0.55 ? 0 : Math.floor((lum / threshold) * 180);
    }
    cctx.putImageData(data, 0, 0);
    keyed.set(img, c);
    return c;
  }

  let ready = 0;
  const need = 3;
  function onReady() {
    ready += 1;
    if (ready >= need) start();
  }
  Object.values(imgs).forEach((img) => {
    img.onload = onReady;
    img.onerror = onReady;
  });

  const scenes = [
    {
      t0: 0,
      t1: 5.5,
      title: "El salón de Valdrak",
      sub: "Pasillo gótico, vidrieras y niebla — profundidad por capas.",
      cam: (t) => ({ x: t * 18, zoom: 1.05 + t * 0.01 }),
      knight: { x: 0.28, y: 0.62, scale: 0.42, bob: true },
      boss: null,
      mist: 0.55,
      glow: 0.35,
    },
    {
      t0: 5.5,
      t1: 11,
      title: "El portador del juramento",
      sub: "Silueta de caballero, látigo de alma y luz teal.",
      cam: (t) => ({ x: 40 + t * 8, zoom: 1.2 }),
      knight: { x: 0.42, y: 0.55, scale: 0.7, bob: true, whip: true },
      boss: null,
      mist: 0.4,
      glow: 0.7,
    },
    {
      t0: 11,
      t1: 17.5,
      title: "El Capataz despierta",
      sub: "Presencia de jefe, contraste y atmósfera dramática.",
      cam: (t) => ({ x: 90 + t * 6, zoom: 1.08 }),
      knight: { x: 0.22, y: 0.68, scale: 0.38, bob: true },
      boss: { x: 0.62, y: 0.42, scale: 0.72 },
      mist: 0.65,
      glow: 0.5,
    },
    {
      t0: 17.5,
      t1: 24,
      title: "Potencial visual (esta demo)",
      sub: "Arte propio + iluminación, partículas y parallax en tiempo real.",
      cam: (t) => ({ x: 120 + Math.sin(t) * 10, zoom: 1.12 }),
      knight: { x: 0.34, y: 0.6, scale: 0.5, bob: true, whip: true },
      boss: { x: 0.7, y: 0.48, scale: 0.55 },
      mist: 0.5,
      glow: 0.85,
    },
  ];

  const state = {
    time: 0,
    running: false,
    particles: [],
    dust: [],
  };

  function seedFx() {
    state.particles = [];
    state.dust = [];
    for (let i = 0; i < 70; i++) {
      state.particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 2.2,
        v: 8 + Math.random() * 22,
        a: 0.15 + Math.random() * 0.55,
        w: 0.4 + Math.random() * 1.2,
      });
    }
    for (let i = 0; i < 40; i++) {
      state.dust.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 8 + Math.random() * 40,
        a: 0.02 + Math.random() * 0.06,
        v: 4 + Math.random() * 10,
      });
    }
  }

  function currentScene(t) {
    for (const s of scenes) {
      if (t >= s.t0 && t < s.t1) return s;
    }
    return scenes[scenes.length - 1];
  }

  function drawCover(img, dx, dy, dw, dh, alpha = 1) {
    if (!img.width) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    // cover-fit
    const ir = img.width / img.height;
    const tr = dw / dh;
    let sw = img.width;
    let sh = img.height;
    let sx = 0;
    let sy = 0;
    if (ir > tr) {
      sw = img.height * tr;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / tr;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    ctx.restore();
  }

  function drawSoftOrb(x, y, r, color, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawWhip(x, y, facing, t) {
    ctx.save();
    ctx.strokeStyle = "rgba(158, 240, 232, 0.9)";
    ctx.lineWidth = 2.5;
    ctx.shadowColor = "#7ec8c0";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    const len = 90 + Math.sin(t * 10) * 12;
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + facing * len * 0.45,
      y - 40 - Math.sin(t * 8) * 10,
      x + facing * len,
      y + Math.sin(t * 12) * 8
    );
    ctx.stroke();
    drawSoftOrb(x + facing * len, y + Math.sin(t * 12) * 8, 18, "rgba(158,240,232,0.9)", 0.55);
    ctx.restore();
  }

  function drawSprite(img, nx, ny, scale, bobT) {
    if (!img.width) return;
    const src = keyedSprite(img) || img;
    const bob = Math.sin(bobT * 2.2) * 6;
    const h = H * scale;
    const w = h * (img.width / img.height);
    const x = W * nx - w / 2;
    const y = H * ny - h / 2 + bob;
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + h * 0.92, w * 0.28, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawSoftOrb(x + w * 0.5, y + h * 0.4, w * 0.55, "rgba(126,200,192,0.35)", 0.35);
    ctx.drawImage(src, x, y, w, h);
    return { x: x + w * 0.72, y: y + h * 0.48, w, h, left: x, top: y };
  }

  function render(dt) {
    if (!state.running) return;
    state.time += dt;
    const total = scenes[scenes.length - 1].t1;
    if (state.time > total) state.time = total;

    const scene = currentScene(state.time);
    const local = state.time - scene.t0;
    capTitle.textContent = scene.title;
    capSub.textContent = scene.sub;

    const cam = scene.cam(local);
    ctx.fillStyle = "#05060a";
    ctx.fillRect(0, 0, W, H);

    // Parallax background layers
    const parallax = [
      { z: 0.15, a: 0.35, s: 1.15, y: -20 },
      { z: 0.35, a: 0.55, s: 1.2, y: 0 },
      { z: 0.65, a: 0.85, s: 1.28, y: 10 },
      { z: 1.0, a: 1, s: cam.zoom, y: 20 },
    ];
    for (const p of parallax) {
      const ox = -cam.x * p.z;
      const dw = W * p.s;
      const dh = H * p.s;
      drawCover(imgs.bg, ox - (dw - W) / 2, p.y - (dh - H) / 2, dw, dh, p.a);
    }

    // Atmospheric dust clouds
    for (const d of state.dust) {
      d.x += d.v * dt * 0.2;
      if (d.x > W + 40) d.x = -40;
      drawSoftOrb(d.x, d.y + Math.sin(state.time + d.x) * 8, d.r, "rgba(80,120,130,0.5)", d.a * scene.mist);
    }

    const ended = state.time >= total - 0.05;

    // Boss then knight — hide on end card to avoid text overlap
    if (scene.boss && !ended) {
      drawSprite(imgs.boss, scene.boss.x, scene.boss.y, scene.boss.scale, state.time * 0.7);
      drawSoftOrb(W * scene.boss.x, H * (scene.boss.y - 0.05), 160, "rgba(126,200,192,0.5)", 0.2);
    }

    let knightBox = null;
    if (scene.knight && !ended) {
      knightBox = drawSprite(
        imgs.knight,
        scene.knight.x,
        scene.knight.y,
        scene.knight.scale,
        scene.knight.bob ? state.time : 0
      );
      if (scene.knight.whip && knightBox) {
        drawWhip(knightBox.x, knightBox.y, 1, state.time);
      }
    }

    // Soul particles
    for (const p of state.particles) {
      p.y -= p.v * dt;
      p.x += Math.sin(state.time * p.w + p.y * 0.02) * 12 * dt;
      if (p.y < -10) {
        p.y = H + 10;
        p.x = Math.random() * W;
      }
      drawSoftOrb(p.x, p.y, p.r * 4, "rgba(158,240,232,0.9)", p.a * scene.glow);
      ctx.fillStyle = `rgba(238,248,248,${0.5 * p.a})`;
      ctx.fillRect(p.x - 0.5, p.y - 0.5, 1.5, 1.5);
    }

    // God-ray / shaft of soul light
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const shaftX = W * 0.55 + Math.sin(state.time * 0.4) * 40;
    const shaft = ctx.createLinearGradient(shaftX, 0, shaftX - 80, H);
    shaft.addColorStop(0, `rgba(126,200,192,${0.12 * scene.glow})`);
    shaft.addColorStop(0.5, `rgba(126,200,192,${0.04 * scene.glow})`);
    shaft.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = shaft;
    ctx.beginPath();
    ctx.moveTo(shaftX - 30, 0);
    ctx.lineTo(shaftX + 90, 0);
    ctx.lineTo(shaftX + 10, H);
    ctx.lineTo(shaftX - 140, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Fog floor
    const fog = ctx.createLinearGradient(0, H * 0.55, 0, H);
    fog.addColorStop(0, "rgba(10,20,24,0)");
    fog.addColorStop(0.4, `rgba(20,36,40,${0.35 * scene.mist})`);
    fog.addColorStop(1, `rgba(5,8,10,${0.75 * scene.mist})`);
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, W, H);

    // Vignette
    const vig = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.2, W / 2, H * 0.5, H * 0.75);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.72)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Film grain (subtle)
    ctx.save();
    ctx.globalAlpha = 0.035;
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#fff" : "#000";
      ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
    }
    ctx.restore();

    // Progress bar
    const p = Math.min(1, state.time / total);
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(24, 18, W - 48, 4);
    ctx.fillStyle = "#7ec8c0";
    ctx.shadowColor = "#7ec8c0";
    ctx.shadowBlur = 8;
    ctx.fillRect(24, 18, (W - 48) * p, 4);
    ctx.shadowBlur = 0;

    if (state.time >= total) {
      ctx.fillStyle = "rgba(0,0,0,0.72)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#7ec8c0";
      ctx.font = "600 28px Cinzel, serif";
      ctx.textAlign = "center";
      ctx.fillText("Fin de la muestra", W / 2, H / 2 - 8);
      ctx.fillStyle = "#a8b4b8";
      ctx.font = "15px IBM Plex Sans, sans-serif";
      ctx.fillText("Pulsa «Repetir escena» o vuelve al prototipo jugable", W / 2, H / 2 + 28);
      ctx.textAlign = "left";
    }
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    render(dt);
    requestAnimationFrame(frame);
  }

  function start() {
    state.time = 0;
    state.running = true;
    seedFx();
    capTitle.textContent = scenes[0].title;
    capSub.textContent = scenes[0].sub;
  }

  replayBtn.addEventListener("click", () => {
    state.time = 0;
    seedFx();
  });

  // Kick loop even while loading (black frame)
  requestAnimationFrame(frame);
  // Safety if cache hits instantly
  setTimeout(() => {
    if (!state.running && ready >= need) start();
  }, 100);
})();
