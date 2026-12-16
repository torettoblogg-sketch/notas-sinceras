(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const GROUND_Y = H * 0.82;
  const CHAR_H = 230;
  const CHAR_W = CHAR_H * (512 / 640);

  const ASSETS = {
    bg: "assets/tenkaichi-budokai-bg.jpg",
    // 30-frame Final Flash sequence (interpolated from original 8 keyframes)
    frames: Array.from({ length: 30 }, (_, i) =>
      `assets/final-flash/frame-${String(i + 1).padStart(2, "0")}.png`
    ),
  };

  const FLASH_FRAME_COUNT = 30;
  const FLASH_DURATION = 1.15; // seconds to play all 30 frames
  // Beam fires near old keyframe 5 (~index 14 in the 30-frame stretch)
  const FLASH_BEAM_FRAME = 14;
  const FLASH_GLOW_FRAME = 11;

  const keys = Object.create(null);
  const justPressed = Object.create(null);

  const hud = {
    p1Hp: document.getElementById("p1-hp"),
    p2Hp: document.getElementById("p2-hp"),
    p1Ki: document.getElementById("p1-ki"),
    p2Ki: document.getElementById("p2-ki"),
    timer: document.getElementById("timer"),
    banner: document.getElementById("banner"),
    overlay: document.getElementById("overlay"),
    koOverlay: document.getElementById("ko-overlay"),
    koTitle: document.getElementById("ko-title"),
    koSub: document.getElementById("ko-sub"),
  };

  let images = { bg: null, frames: [] };
  let state = "boot"; // boot | title | fight | ko
  let roundTime = 99;
  let timeAcc = 0;
  let shake = 0;
  let particles = [];
  let beams = [];
  let fighters = [];
  let winner = null;
  let bannerTimer = 0;
  let lastTs = 0;

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load ${src}`));
      img.src = src;
    });
  }

  async function loadAssets() {
    const [bg, ...frames] = await Promise.all([
      loadImage(ASSETS.bg),
      ...ASSETS.frames.map(loadImage),
    ]);
    images.bg = bg;
    images.frames = frames;
  }

  function showBanner(text, ms = 900) {
    hud.banner.textContent = text;
    hud.banner.classList.remove("hidden");
    bannerTimer = ms;
  }

  function hideBanner() {
    hud.banner.classList.add("hidden");
    bannerTimer = 0;
  }

  function spawnHitSparks(x, y, color) {
    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 80 + Math.random() * 180;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        life: 0.35 + Math.random() * 0.25,
        age: 0,
        color,
        size: 2 + Math.random() * 3,
      });
    }
  }

  function spawnDust(x, y) {
    for (let i = 0; i < 6; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 30,
        y,
        vx: (Math.random() - 0.5) * 60,
        vy: -20 - Math.random() * 40,
        life: 0.4,
        age: 0,
        color: "rgba(210,200,180,0.7)",
        size: 3 + Math.random() * 4,
      });
    }
  }

  function createFighter(side) {
    const isPlayer = side === "p1";
    return {
      id: side,
      isPlayer,
      x: isPlayer ? W * 0.28 : W * 0.72,
      y: GROUND_Y,
      vx: 0,
      vy: 0,
      facing: isPlayer ? 1 : -1,
      hp: 100,
      ki: 35,
      onGround: true,
      ducking: false,
      invuln: 0,
      hitstun: 0,
      action: "idle", // idle | punch | kick | flash | hurt | win | lose
      actionT: 0,
      frameIndex: 0,
      flashHitDone: false,
      flashDamageDone: false,
      aiCooldown: 0.4 + Math.random() * 0.4,
      aiState: "approach",
      width: CHAR_W * 0.55,
      height: CHAR_H,
      tint: isPlayer ? null : "enemy",
    };
  }

  function resetRound() {
    fighters = [createFighter("p1"), createFighter("p2")];
    particles = [];
    beams = [];
    roundTime = 99;
    timeAcc = 0;
    shake = 0;
    winner = null;
    hideBanner();
    hud.koOverlay.classList.add("hidden");
    updateHud();
  }

  function startFight() {
    resetRound();
    state = "fight";
    hud.overlay.classList.add("hidden");
    showBanner("FIGHT!", 1000);
  }

  function endRound(who) {
    state = "ko";
    winner = who;
    const p1 = fighters[0];
    const p2 = fighters[1];
    if (who === "p1") {
      p1.action = "win";
      p2.action = "lose";
      hud.koTitle.textContent = "K.O.";
      hud.koSub.textContent = "Vegeta wins!";
    } else if (who === "p2") {
      p2.action = "win";
      p1.action = "lose";
      hud.koTitle.textContent = "K.O.";
      hud.koSub.textContent = "Shadow Vegeta wins!";
    } else {
      p1.action = "idle";
      p2.action = "idle";
      hud.koTitle.textContent = "TIME UP";
      hud.koSub.textContent =
        p1.hp === p2.hp ? "Draw!" : p1.hp > p2.hp ? "Vegeta wins!" : "Shadow Vegeta wins!";
    }
    showBanner(who === "draw" ? "TIME!" : "K.O.!", 1400);
    setTimeout(() => hud.koOverlay.classList.remove("hidden"), 700);
  }

  function updateHud() {
    const [p1, p2] = fighters;
    if (!p1) return;
    hud.p1Hp.style.width = `${clamp(p1.hp, 0, 100)}%`;
    hud.p2Hp.style.width = `${clamp(p2.hp, 0, 100)}%`;
    hud.p1Ki.style.width = `${clamp(p1.ki, 0, 100)}%`;
    hud.p2Ki.style.width = `${clamp(p2.ki, 0, 100)}%`;
    hud.timer.textContent = String(Math.max(0, Math.ceil(roundTime)));
  }

  function bodyBox(f) {
    const h = f.ducking ? f.height * 0.62 : f.height * 0.9;
    const w = f.width;
    const feet = f.y;
    return {
      x: f.x - w / 2,
      y: feet - h,
      w,
      h,
      cx: f.x,
      cy: feet - h * 0.55,
    };
  }

  function attackBox(f) {
    if (f.action === "punch" && f.actionT > 0.08 && f.actionT < 0.22) {
      const reach = 70;
      return {
        x: f.facing > 0 ? f.x + 10 : f.x - 10 - reach,
        y: f.y - f.height * 0.62,
        w: reach,
        h: 36,
        damage: 7,
        knock: 180,
        kind: "punch",
      };
    }
    if (f.action === "kick" && f.actionT > 0.1 && f.actionT < 0.28) {
      const reach = 95;
      return {
        x: f.facing > 0 ? f.x + 8 : f.x - 8 - reach,
        y: f.y - f.height * 0.45,
        w: reach,
        h: 40,
        damage: 11,
        knock: 260,
        kind: "kick",
      };
    }
    return null;
  }

  function startAction(f, action) {
    if (f.hitstun > 0) return false;
    if (f.action !== "idle") return false;
    if (action === "flash" && f.ki < 55) return false;
    f.action = action;
    f.actionT = 0;
    f.frameIndex = 0;
    f.flashHitDone = false;
    f.flashDamageDone = false;
    if (action === "flash") f.ki = Math.max(0, f.ki - 55);
    return true;
  }

  function applyHit(attacker, defender, box) {
    if (defender.invuln > 0 || defender.action === "lose") return;
    if (defender.ducking && box.kind !== "kick" && box.kind !== "flash") return;

    defender.hp = Math.max(0, defender.hp - box.damage);
    defender.hitstun = box.kind === "flash" ? 0.55 : 0.28;
    defender.invuln = box.kind === "flash" ? 0.35 : 0.22;
    defender.action = "hurt";
    defender.actionT = 0;
    defender.vx = attacker.facing * box.knock;
    defender.vy = box.kind === "flash" ? -220 : -140;
    defender.onGround = false;
    defender.ducking = false;
    attacker.ki = clamp(attacker.ki + (box.kind === "flash" ? 0 : 8), 0, 100);
    shake = Math.max(shake, box.kind === "flash" ? 10 : 5);
    spawnHitSparks(defender.x, defender.y - defender.height * 0.55, box.kind === "flash" ? "#ffe566" : "#fff");
  }

  function launchFinalFlashBeam(f) {
    beams.push({
      owner: f.id,
      facing: f.facing,
      x: f.x + f.facing * 40,
      y: f.y - f.height * 0.58,
      life: 0.28,
      age: 0,
      hit: false,
      damage: 28,
      knock: 420,
    });
  }

  function controlPlayer(f, dt) {
    if (f.hitstun > 0 || f.action === "lose" || f.action === "win") return;

    const left = keys.ArrowLeft || keys.KeyA;
    const right = keys.ArrowRight || keys.KeyD;
    const up = keys.ArrowUp || keys.KeyW;
    const down = keys.ArrowDown || keys.KeyS;

    f.ducking = false;

    if (f.action === "idle") {
      if (down && f.onGround) {
        f.ducking = true;
        f.vx *= 0.7;
      } else {
        if (left && !right) f.vx = -220;
        else if (right && !left) f.vx = 220;
        else f.vx *= f.onGround ? 0.75 : 0.98;

        if ((justPressed.ArrowUp || justPressed.KeyW) && f.onGround) {
          f.vy = -520;
          f.onGround = false;
          spawnDust(f.x, f.y);
        }
      }

      if (justPressed.KeyZ) startAction(f, "punch");
      else if (justPressed.KeyX) startAction(f, "kick");
      else if (justPressed.KeyC || justPressed.Space) startAction(f, "flash");
    }
  }

  function controlAI(f, opp, dt) {
    if (f.hitstun > 0 || f.action !== "idle" || state !== "fight") return;

    f.aiCooldown -= dt;
    const dist = opp.x - f.x;
    const abs = Math.abs(dist);
    f.facing = dist >= 0 ? 1 : -1;

    if (opp.action === "flash" && abs < 280 && f.onGround && Math.random() < 0.55) {
      f.ducking = true;
      f.vx = 0;
      return;
    }

    f.ducking = false;

    if (f.aiCooldown > 0) {
      if (f.aiState === "approach") f.vx = Math.sign(dist) * 160;
      else if (f.aiState === "retreat") f.vx = -Math.sign(dist) * 180;
      else f.vx *= 0.85;
      return;
    }

    const roll = Math.random();
    if (abs > 240) {
      f.aiState = "approach";
      f.vx = Math.sign(dist) * 180;
      if (f.ki >= 70 && abs < 400 && roll < 0.1) startAction(f, "flash");
      f.aiCooldown = 0.32 + Math.random() * 0.3;
    } else if (abs > 120) {
      if (roll < 0.18 && f.ki >= 70) {
        startAction(f, "flash");
        f.aiCooldown = 0.9;
      } else if (roll < 0.42) {
        startAction(f, "kick");
        f.aiCooldown = 0.5;
      } else if (roll < 0.7) {
        startAction(f, "punch");
        f.aiCooldown = 0.4;
      } else {
        f.aiState = "retreat";
        f.vx = -Math.sign(dist) * 190;
        f.aiCooldown = 0.35;
      }
    } else {
      if (roll < 0.35) {
        startAction(f, "punch");
        f.aiCooldown = 0.38;
      } else if (roll < 0.6) {
        startAction(f, "kick");
        f.aiCooldown = 0.45;
      } else if (roll < 0.78 && f.onGround) {
        f.vy = -480;
        f.onGround = false;
        f.aiCooldown = 0.45;
      } else {
        f.aiState = "retreat";
        f.vx = -Math.sign(dist) * 210;
        f.aiCooldown = 0.32;
      }
    }
  }

  function updateAction(f, dt) {
    if (f.action === "idle" || f.action === "win" || f.action === "lose") {
      f.frameIndex = 0;
      return;
    }

    f.actionT += dt;

    if (f.action === "hurt") {
      f.frameIndex = 0;
      if (f.actionT >= 0.28) {
        f.action = "idle";
        f.actionT = 0;
      }
      return;
    }

    if (f.action === "punch") {
      // Keep idle sprite — interpolated flash frames ghost if reused for melee
      f.frameIndex = 0;
      if (f.actionT >= 0.32) {
        f.action = "idle";
        f.actionT = 0;
        f.frameIndex = 0;
      }
      return;
    }

    if (f.action === "kick") {
      f.frameIndex = 0;
      if (f.actionT >= 0.4) {
        f.action = "idle";
        f.actionT = 0;
        f.frameIndex = 0;
      }
      return;
    }

    if (f.action === "flash") {
      // Play frames 01–30 across FLASH_DURATION
      const t = clamp(f.actionT / FLASH_DURATION, 0, 1);
      f.frameIndex = Math.min(
        FLASH_FRAME_COUNT - 1,
        Math.floor(t * FLASH_FRAME_COUNT)
      );
      f.vx *= 0.85;

      if (!f.flashHitDone && f.frameIndex >= FLASH_BEAM_FRAME) {
        f.flashHitDone = true;
        launchFinalFlashBeam(f);
        shake = Math.max(shake, 8);
      }

      if (f.actionT >= FLASH_DURATION + 0.05) {
        f.action = "idle";
        f.actionT = 0;
        f.frameIndex = 0;
      }
    }
  }

  function updateFighter(f, dt) {
    f.invuln = Math.max(0, f.invuln - dt);
    f.hitstun = Math.max(0, f.hitstun - dt);
    f.ki = clamp(f.ki + dt * 6.5, 0, 100);

    updateAction(f, dt);

    f.vy += 1400 * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;

    const margin = 50;
    f.x = clamp(f.x, margin, W - margin);

    if (f.y >= GROUND_Y) {
      if (!f.onGround && f.vy > 80) spawnDust(f.x, GROUND_Y);
      f.y = GROUND_Y;
      f.vy = 0;
      f.onGround = true;
    } else {
      f.onGround = false;
    }

    // Face opponent while idle
    if (f.action === "idle" && f.hitstun <= 0) {
      const opp = fighters.find((o) => o.id !== f.id);
      if (opp) f.facing = opp.x >= f.x ? 1 : -1;
    }
  }

  function resolveCombat() {
    const [a, b] = fighters;

    for (const atk of fighters) {
      const box = attackBox(atk);
      if (!box) continue;
      const def = fighters.find((f) => f.id !== atk.id);
      const hb = bodyBox(def);
      if (
        box.x < hb.x + hb.w &&
        box.x + box.w > hb.x &&
        box.y < hb.y + hb.h &&
        box.y + box.h > hb.y
      ) {
        // one-shot per attack via flashDamageDone-style flag on action window
        if (!atk._meleeHit) {
          atk._meleeHit = true;
          applyHit(atk, def, box);
        }
      }
    }

    for (const f of fighters) {
      if (f.action === "idle" || f.action === "hurt") f._meleeHit = false;
    }

    for (const beam of beams) {
      if (beam.hit) continue;
      const owner = fighters.find((f) => f.id === beam.owner);
      const def = fighters.find((f) => f.id !== beam.owner);
      if (!owner || !def) continue;
      const len = 340;
      const bx = beam.facing > 0 ? beam.x : beam.x - len;
      const by = beam.y - 28;
      const bw = len;
      const bh = 56;
      const hb = bodyBox(def);
      if (bx < hb.x + hb.w && bx + bw > hb.x && by < hb.y + hb.h && by + bh > hb.y) {
        beam.hit = true;
        applyHit(owner, def, {
          damage: beam.damage,
          knock: beam.knock,
          kind: "flash",
        });
      }
    }
  }

  function updateParticles(dt) {
    particles = particles.filter((p) => {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 280 * dt;
      return p.age < p.life;
    });

    beams = beams.filter((b) => {
      b.age += dt;
      b.x += b.facing * 900 * dt;
      return b.age < b.life;
    });
  }

  function update(dt) {
    if (bannerTimer > 0) {
      bannerTimer -= dt * 1000;
      if (bannerTimer <= 0) hideBanner();
    }

    if (shake > 0) shake = Math.max(0, shake - dt * 28);

    if (state !== "fight") {
      for (const f of fighters) updateAction(f, dt);
      updateParticles(dt);
      return;
    }

    timeAcc += dt;
    if (timeAcc >= 1) {
      timeAcc -= 1;
      roundTime -= 1;
      if (roundTime <= 0) {
        roundTime = 0;
        const [p1, p2] = fighters;
        endRound(p1.hp === p2.hp ? "draw" : p1.hp > p2.hp ? "p1" : "p2");
      }
    }

    const [p1, p2] = fighters;
    controlPlayer(p1, dt);
    controlAI(p2, p1, dt);

    for (const f of fighters) updateFighter(f, dt);
    resolveCombat();
    updateParticles(dt);

    // Soft separation
    const gap = Math.abs(p1.x - p2.x);
    if (gap < 70 && p1.onGround && p2.onGround) {
      const mid = (p1.x + p2.x) / 2;
      if (p1.x < p2.x) {
        p1.x = mid - 35;
        p2.x = mid + 35;
      } else {
        p2.x = mid - 35;
        p1.x = mid + 35;
      }
    }

    if (p1.hp <= 0) endRound("p2");
    else if (p2.hp <= 0) endRound("p1");

    updateHud();
  }

  function drawBackground() {
    ctx.drawImage(images.bg, 0, 0, W, H);
    // subtle floor vignette for readable fighters
    const g = ctx.createLinearGradient(0, GROUND_Y - 40, 0, H);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = g;
    ctx.fillRect(0, GROUND_Y - 40, W, H - (GROUND_Y - 40));
  }

  function drawFighter(f) {
    const img = images.frames[f.frameIndex] || images.frames[0];
    const duckScale = f.ducking ? 0.78 : 1;
    const hurtNudge = f.action === "hurt" ? Math.sin(f.actionT * 40) * 3 : 0;
    const lunge =
      f.action === "punch" && f.actionT > 0.06 && f.actionT < 0.22
        ? 14
        : f.action === "kick" && f.actionT > 0.08 && f.actionT < 0.28
          ? 20
          : 0;
    const drawH = CHAR_H * duckScale;
    const drawW = CHAR_W * duckScale;
    const feetY = f.y;
    const cx = f.x + hurtNudge + f.facing * lunge;

    ctx.save();
    ctx.translate(cx, feetY);
    ctx.scale(f.facing, 1);

    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 0, drawW * 0.28, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    if (f.invuln > 0 && Math.floor(f.invuln * 20) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    if (f.tint === "enemy") {
      // Magenta/purple shadow twin (keeps silhouette, distinct from player blue)
      ctx.filter = "hue-rotate(295deg) saturate(1.55) brightness(0.9) contrast(1.05)";
    }

    if (f.action === "lose") {
      ctx.filter =
        (f.tint === "enemy" ? "hue-rotate(295deg) saturate(1.2) " : "") +
        "grayscale(0.4) brightness(0.7)";
      ctx.rotate(-0.12 * f.facing);
    }

    if (f.action === "flash" && f.frameIndex >= FLASH_GLOW_FRAME) {
      ctx.shadowColor = "#ffe566";
      ctx.shadowBlur = 24;
    }

    ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
    ctx.restore();

    // charge aura
    if (f.action === "flash" && f.frameIndex < FLASH_BEAM_FRAME) {
      const pulse = 0.5 + Math.sin(f.actionT * 30) * 0.5;
      ctx.save();
      ctx.globalAlpha = 0.25 + pulse * 0.25;
      ctx.strokeStyle = f.tint ? "#d6a0ff" : "#ffe566";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(f.x, f.y - drawH * 0.45, 40 + pulse * 18, 70 + pulse * 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawBeams() {
    for (const b of beams) {
      const len = 320 * (1 - b.age / b.life * 0.2);
      const x0 = b.x;
      const y0 = b.y;
      const x1 = b.x + b.facing * len;
      const grad = ctx.createLinearGradient(x0, y0, x1, y0);
      grad.addColorStop(0, "rgba(255,255,255,0.95)");
      grad.addColorStop(0.25, "rgba(255,230,90,0.95)");
      grad.addColorStop(1, "rgba(255,200,40,0)");

      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 26;
      ctx.lineCap = "round";
      ctx.shadowColor = "#ffe566";
      ctx.shadowBlur = 30;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.stroke();

      ctx.lineWidth = 10;
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawParticles() {
    for (const p of particles) {
      const t = 1 - p.age / p.life;
      ctx.globalAlpha = t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function draw() {
    ctx.save();
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    if (images.bg) drawBackground();
    else {
      ctx.fillStyle = "#1a2433";
      ctx.fillRect(0, 0, W, H);
    }

    // arena floor line cue
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.moveTo(40, GROUND_Y + 1);
    ctx.lineTo(W - 40, GROUND_Y + 1);
    ctx.stroke();

    // draw back fighter first by x for mild depth
    const ordered = [...fighters].sort((a, b) => a.y - b.y || a.x - b.x);
    for (const f of ordered) drawFighter(f);
    drawBeams();
    drawParticles();

    ctx.restore();
  }

  function clearJustPressed() {
    for (const k of Object.keys(justPressed)) delete justPressed[k];
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    let dt = (ts - lastTs) / 1000;
    lastTs = ts;
    dt = Math.min(0.033, dt);

    if (state === "fight" || state === "ko") update(dt);
    else if (fighters.length) {
      // idle bob on title after load
      updateParticles(dt);
    }

    if (images.bg) draw();
    clearJustPressed();
    requestAnimationFrame(loop);
  }

  function bindInput() {
    const down = (code) => {
      if (!keys[code]) justPressed[code] = true;
      keys[code] = true;
    };
    const up = (code) => {
      keys[code] = false;
    };

    window.addEventListener("keydown", (e) => {
      const code = e.code;
      if (
        [
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "KeyZ",
          "KeyX",
          "KeyC",
          "KeyA",
          "KeyD",
          "KeyW",
          "KeyS",
          "Space",
          "Enter",
        ].includes(code)
      ) {
        e.preventDefault();
      }
      down(code);
      if (code === "Enter" && state === "ko") startFight();
    });

    window.addEventListener("keyup", (e) => up(e.code));

    document.getElementById("start-btn").addEventListener("click", startFight);
    document.getElementById("restart-btn").addEventListener("click", startFight);

    const touch = document.getElementById("touch");
    touch.querySelectorAll("button[data-key]").forEach((btn) => {
      const code = btn.getAttribute("data-key");
      const press = (e) => {
        e.preventDefault();
        down(code);
      };
      const release = (e) => {
        e.preventDefault();
        up(code);
      };
      btn.addEventListener("pointerdown", press);
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("pointerleave", release);
    });
  }

  async function boot() {
    bindInput();
    try {
      await loadAssets();
      resetRound();
      state = "title";
      // preview pose on title
      fighters[0].frameIndex = 0;
      fighters[1].frameIndex = 0;
      draw();
    } catch (err) {
      console.error(err);
      hud.overlay.querySelector(".blurb").textContent =
        "Could not load sprites. Serve this folder over HTTP (see README).";
    }
    requestAnimationFrame(loop);
  }

  boot();
})();
