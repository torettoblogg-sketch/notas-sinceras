(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const GROUND = 420;

  const overlay = document.getElementById("overlay");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const panelActions = document.getElementById("panel-actions");
  const fightHud = document.getElementById("fight-hud");
  const bannerEl = document.getElementById("banner");
  const timerEl = document.getElementById("timer");
  const p1Hp = document.getElementById("p1-hp");
  const p2Hp = document.getElementById("p2-hp");
  const p1Name = document.getElementById("p1-name");
  const p2Name = document.getElementById("p2-name");
  const p1Rounds = document.getElementById("p1-rounds");
  const p2Rounds = document.getElementById("p2-rounds");

  // ——— Audio ———
  const AudioFX = {
    ctx: null,
    master: null,
    musicGain: null,
    sfxGain: null,
    muted: false,
    unlocked: false,
    musicStarted: false,
    _timers: [],
    _osc: [],
    ensure() {
      if (this.ctx) return this.ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.18;
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.55;
      this.sfxGain.connect(this.master);
      return this.ctx;
    },
    unlock() {
      const c = this.ensure();
      if (!c) return;
      if (c.state === "suspended") c.resume();
      this.unlocked = true;
      if (!this.musicStarted && !this.muted) this.startMusic();
    },
    setMuted(m) {
      this.muted = m;
      if (!this.ensure()) return;
      this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.05);
      if (!m && this.unlocked && !this.musicStarted) this.startMusic();
      const btn = document.getElementById("mute-btn");
      if (btn) {
        btn.textContent = m ? "Sonido: off" : "Sonido: on";
        btn.setAttribute("aria-pressed", m ? "true" : "false");
      }
    },
    toggleMute() {
      this.setMuted(!this.muted);
    },
    beep(freq, dur, type = "square", vol = 0.15) {
      if (this.muted || !this.unlocked) return;
      const c = this.ensure();
      if (!c) return;
      const t0 = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      o.connect(g);
      g.connect(this.sfxGain);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.start(t0);
      o.stop(t0 + dur + 0.05);
    },
    noise(dur, vol = 0.12, band = 900) {
      if (this.muted || !this.unlocked) return;
      const c = this.ensure();
      if (!c) return;
      const n = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, n, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = c.createBufferSource();
      src.buffer = buf;
      const f = c.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = band;
      const g = c.createGain();
      src.connect(f);
      f.connect(g);
      g.connect(this.sfxGain);
      const t0 = c.currentTime;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.start(t0);
      src.stop(t0 + dur);
    },
    ui() {
      this.beep(620, 0.05, "square", 0.08);
    },
    hit() {
      // chunkier impact: low thump + mid crack + noise
      this.beep(90, 0.11, "sine", 0.22);
      this.beep(220, 0.06, "square", 0.12);
      this.noise(0.09, 0.2, 700);
    },
    block() {
      this.beep(300, 0.05, "triangle", 0.1);
    },
    special() {
      [220, 330, 440].forEach((f, i) => setTimeout(() => this.beep(f, 0.1, "sawtooth", 0.1), i * 40));
    },
    win() {
      [523, 659, 784].forEach((f, i) => setTimeout(() => this.beep(f, 0.14, "triangle", 0.12), i * 90));
    },
    startMusic() {
      if (this.musicStarted || this.muted) return;
      const c = this.ensure();
      if (!c || !this.unlocked) return;
      this.musicStarted = true;
      const t0 = c.currentTime;

      // Energetic tournament bass pulse
      const bass = c.createOscillator();
      const bassG = c.createGain();
      bass.type = "square";
      bass.frequency.value = 55;
      bass.connect(bassG);
      bassG.gain.value = 0.12;
      const bassF = c.createBiquadFilter();
      bassF.type = "lowpass";
      bassF.frequency.value = 180;
      bassG.connect(bassF);
      bassF.connect(this.musicGain);
      bass.start(t0);
      this._osc.push(bass);

      // Driving lead riff (major / heroic)
      const riff = [220, 277.18, 329.63, 392, 329.63, 277.18, 246.94, 220];
      const harmony = [164.81, 196, 246.94, 293.66, 246.94, 196, 185, 164.81];
      let step = 0;
      const tick = () => {
        if (!this.musicStarted || this.muted) return;
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        const fighting = state.mode === "fight";
        const seq = fighting ? riff : harmony;
        const o = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "square";
        o2.type = "triangle";
        o.frequency.value = seq[step % seq.length];
        o2.frequency.value = seq[step % seq.length] * 1.5;
        o.connect(g);
        o2.connect(g);
        g.connect(this.musicGain);
        const peak = fighting ? 0.1 : 0.06;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (fighting ? 0.22 : 0.32));
        o.start(t);
        o2.start(t);
        o.stop(t + 0.35);
        o2.stop(t + 0.35);
        // snare-ish click
        if (fighting && step % 2 === 0) this.noise(0.04, 0.06, 1800);
        step++;
        this._timers.push(setTimeout(tick, fighting ? 180 : 320));
      };
      this._timers.push(setTimeout(tick, 200));
    },
  };

  const assets = {
    arena: new Image(),
    hall: new Image(),
    floor: new Image(),
  };
  assets.arena.src = "assets/fighters/arena.jpg";
  assets.hall.src = "assets/pixel/hall-md.png";
  assets.floor.src = "assets/pixel/tiles/floor_a.png";

  // Standalone fighter portraits/sprites (original anime-style)
  const FIGHTER_IMGS = {};
  function loadFighterImg(id) {
    if (FIGHTER_IMGS[id]) return FIGHTER_IMGS[id];
    const img = new Image();
    img.src = `assets/fighters/${id}.png`;
    FIGHTER_IMGS[id] = img;
    return img;
  }

  const ROSTER = {
    akira: {
      id: "akira",
      name: "Akira",
      maxHp: 100,
      speed: 240,
      jump: -540,
      punch: 9,
      kick: 13,
      special: 24,
      color: "#f08030",
      facesRight: true,
      scale: 0.95,
    },
    verde: {
      id: "verde",
      name: "Verde",
      maxHp: 110,
      speed: 200,
      jump: -500,
      punch: 10,
      kick: 12,
      special: 22,
      color: "#683890",
      facesRight: true,
      scale: 1.05,
    },
    regio: {
      id: "regio",
      name: "Regio",
      maxHp: 95,
      speed: 250,
      jump: -530,
      punch: 10,
      kick: 14,
      special: 23,
      color: "#1050b8",
      facesRight: true,
      scale: 0.92,
    },
    corto: {
      id: "corto",
      name: "Corto",
      maxHp: 90,
      speed: 260,
      jump: -560,
      punch: 8,
      kick: 15,
      special: 20,
      color: "#f08030",
      facesRight: true,
      scale: 0.82,
    },
    neko: {
      id: "neko",
      name: "Neko",
      maxHp: 105,
      speed: 255,
      jump: -550,
      punch: 11,
      kick: 13,
      special: 26,
      color: "#9050c0",
      facesRight: true,
      scale: 0.9,
    },
    rosa: {
      id: "rosa",
      name: "Rosa",
      maxHp: 130,
      speed: 170,
      jump: -480,
      punch: 12,
      kick: 15,
      special: 28,
      color: "#f090b0",
      facesRight: true,
      scale: 1.1,
    },
    emper: {
      id: "emper",
      name: "Emper",
      maxHp: 100,
      speed: 245,
      jump: -520,
      punch: 9,
      kick: 11,
      special: 22,
      color: "#e8e0f0",
      facesRight: true,
      scale: 0.88,
    },
    capullo: {
      id: "capullo",
      name: "Capullo",
      maxHp: 115,
      speed: 220,
      jump: -510,
      punch: 9,
      kick: 12,
      special: 21,
      color: "#408030",
      facesRight: true,
      scale: 1.0,
    },
  };

  const HEROES = ["akira", "verde", "regio", "corto"];
  const RIVALS = ["neko", "rosa", "emper", "capullo", "verde", "regio"];

  Object.keys(ROSTER).forEach(loadFighterImg);

  const keys = new Set();
  const attackQueue = [];
  const state = {
    mode: "title", // title | fight | roundend | matchend
    time: 0,
    roundTime: 99,
    round: 1,
    wins: { p1: 0, p2: 0 },
    p1Id: "akira",
    p2Id: "emper",
    fighters: [],
    freeze: 0,
    bannerT: 0,
    banner: "",
    shake: 0,
    particles: [],
    locked: false,
  };

  function showOverlay(title, body, actions) {
    overlay.hidden = false;
    panelTitle.textContent = title;
    panelBody.textContent = body;
    panelActions.innerHTML = "";
    for (const a of actions) {
      const b = document.createElement("button");
      b.className = "choice" + (a.primary ? " primary" : "") + (a.ghost ? " ghost" : "");
      b.textContent = a.label;
      b.onclick = () => {
        AudioFX.unlock();
        AudioFX.ui();
        a.onClick();
      };
      panelActions.appendChild(b);
    }
  }

  function hideOverlay() {
    overlay.hidden = true;
    panelActions.innerHTML = "";
  }

  function showBanner(text, dur = 1.2) {
    state.banner = text;
    state.bannerT = dur;
    bannerEl.hidden = false;
    bannerEl.textContent = text;
  }

  function makeFighter(rosterId, x, facing, isPlayer) {
    const r = ROSTER[rosterId];
    loadFighterImg(r.id);
    const h = 160 * (r.scale || 1);
    const w = 56;
    return {
      ...r,
      x,
      y: GROUND - h,
      w,
      h,
      vx: 0,
      vy: 0,
      facing,
      onGround: true,
      hp: r.maxHp,
      meter: 0,
      crouch: false,
      blocking: false,
      attackT: 0,
      attackTotal: 0,
      attackKind: null,
      attackHit: false,
      hitstun: 0,
      blockstun: 0,
      invuln: 0,
      flash: 0,
      isPlayer,
      aiTimer: 0,
      aiAction: "idle",
    };
  }

  function showTitle() {
    state.mode = "title";
    fightHud.hidden = true;
    bannerEl.hidden = true;
    showOverlay(
      "Torneo del Cielo",
      "Lucha 2D · personajes originales estilo anime.\n\nElige tu luchador y un rival. Mejor de 3.\nA/D mover · W saltar · S bloquear\nJ puño · K patada · L especial",
      [
        { label: "Akira vs Emper", primary: true, onClick: () => startMatch("akira", "emper") },
        { label: "Regio vs Neko", onClick: () => startMatch("regio", "neko") },
        { label: "Verde vs Rosa", onClick: () => startMatch("verde", "rosa") },
        { label: "Corto vs Capullo", onClick: () => startMatch("corto", "capullo") },
        {
          label: "Controles",
          ghost: true,
          onClick: () =>
            showOverlay(
              "Controles",
              "A/D — mover\nW — saltar\nS — agachar / bloquear\nJ — puño\nK — patada\nL — especial (barra al pegar)\nM — sonido",
              [{ label: "Volver", primary: true, onClick: showTitle }]
            ),
        },
      ]
    );
  }

  function startMatch(p1Id, p2Id) {
    AudioFX.unlock();
    state.p1Id = p1Id;
    state.p2Id = p2Id;
    state.wins = { p1: 0, p2: 0 };
    state.round = 1;
    hideOverlay();
    startRound();
  }

  function startRound() {
    state.mode = "fight";
    state.locked = true;
    state.roundTime = 99;
    state.freeze = 0;
    state.particles = [];
    const p1 = makeFighter(state.p1Id, 220, 1, true);
    const p2 = makeFighter(state.p2Id, 680, -1, false);
    // align feet
    p1.y = GROUND - p1.h;
    p2.y = GROUND - p2.h;
    state.fighters = [p1, p2];
    fightHud.hidden = false;
    p1Name.textContent = p1.name;
    p2Name.textContent = p2.name;
    updateHud();
    showBanner("¡ASALTO " + state.round + "!", 1.1);
    setTimeout(() => {
      showBanner("¡LUCHA!", 0.7);
      state.locked = false;
    }, 1100);
  }

  function updateHud() {
    const [a, b] = state.fighters;
    if (!a || !b) return;
    p1Hp.style.transform = `scaleX(${Math.max(0, a.hp / a.maxHp)})`;
    p2Hp.style.transform = `scaleX(${Math.max(0, b.hp / b.maxHp)})`;
    timerEl.textContent = String(Math.max(0, Math.ceil(state.roundTime)));
    p1Rounds.textContent = "●".repeat(state.wins.p1) + "○".repeat(2 - state.wins.p1);
    p2Rounds.textContent = "●".repeat(state.wins.p2) + "○".repeat(2 - state.wins.p2);
  }

  function burst(x, y, color, n = 8) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 60 + Math.random() * 140;
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 40,
        life: 0.35 + Math.random() * 0.25,
        color,
        size: 2 + Math.random() * 3,
      });
    }
  }

  function attackProgress(f) {
    if (f.attackT <= 0 || !f.attackTotal) return 0;
    return 1 - f.attackT / f.attackTotal;
  }

  function attackBox(f) {
    if (f.attackT <= 0 || !f.attackKind) return null;
    const progress = attackProgress(f);
    // active window — punch snaps early, kick mid, special sustained
    const activeStart = f.attackKind === "punch" ? 0.22 : f.attackKind === "kick" ? 0.28 : 0.2;
    const activeEnd = f.attackKind === "special" ? 0.78 : 0.68;
    if (progress < activeStart || progress > activeEnd) return null;
    const extend = Math.sin(((progress - activeStart) / (activeEnd - activeStart)) * Math.PI);
    const reachBase = f.attackKind === "punch" ? 62 : f.attackKind === "kick" ? 86 : 110;
    const reach = reachBase * (0.55 + 0.45 * extend);
    const h = f.attackKind === "special" ? f.h * 0.8 : f.attackKind === "kick" ? f.h * 0.45 : f.h * 0.4;
    const y =
      f.attackKind === "kick"
        ? f.y + f.h * 0.45
        : f.attackKind === "special"
          ? f.y + f.h * 0.12
          : f.y + f.h * 0.22;
    const x = f.facing > 0 ? f.x + f.w * 0.5 : f.x + f.w * 0.5 - reach;
    return { x, y, w: reach, h };
  }

  function rects(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function bodyBox(f) {
    const h = f.crouch ? f.h * 0.7 : f.h * 0.92;
    const y = f.crouch ? f.y + f.h - h : f.y + f.h * 0.08;
    return { x: f.x + 4, y, w: f.w - 8, h };
  }

  function attackDuration(kind) {
    return kind === "punch" ? 0.42 : kind === "kick" ? 0.52 : 0.72;
  }

  function tryAttack(f, kind) {
    if (state.locked || f.hitstun > 0 || f.blockstun > 0 || f.attackT > 0) return;
    if (kind === "special" && f.meter < 40) return;
    f.attackKind = kind;
    f.attackHit = false;
    f.attackTotal = attackDuration(kind);
    f.attackT = f.attackTotal;
    f.blocking = false;
    f.crouch = false;
    // commit a visible lunge so the body moves with the strike
    const lunge = kind === "punch" ? 320 : kind === "kick" ? 240 : 420;
    f.vx = f.facing * lunge;
    if (kind === "special" && f.onGround) f.vy = -180;
    else if (kind === "kick" && f.onGround) f.vy = -90;
    // motion streaks
    for (let i = 0; i < (kind === "special" ? 10 : 5); i++) {
      state.particles.push({
        x: f.x + f.w / 2,
        y: f.y + f.h * 0.4 + (Math.random() - 0.5) * 40,
        vx: -f.facing * (40 + Math.random() * 80),
        vy: (Math.random() - 0.5) * 60,
        life: 0.2 + Math.random() * 0.2,
        color: kind === "special" ? "#ffe082" : kind === "kick" ? "#4fc3f7" : "#ff8a65",
        size: 3 + Math.random() * 4,
        trail: true,
      });
    }
    if (kind === "special") {
      f.meter = Math.max(0, f.meter - 40);
      AudioFX.special();
    } else {
      AudioFX.beep(kind === "punch" ? 400 : 280, 0.05, "square", 0.08);
    }
  }

  function applyHit(attacker, defender, kind) {
    if (defender.invuln > 0) return;
    const blocking =
      defender.blocking &&
      ((attacker.facing > 0 && defender.facing < 0) || (attacker.facing < 0 && defender.facing > 0));
    const dmgBase = kind === "punch" ? attacker.punch : kind === "kick" ? attacker.kick : attacker.special;
    if (blocking) {
      const dmg = Math.max(1, Math.floor(dmgBase * 0.25));
      defender.hp = Math.max(0, defender.hp - dmg);
      defender.blockstun = 0.22;
      defender.vx = attacker.facing * 80;
      AudioFX.block();
      burst(defender.x + defender.w / 2, defender.y + 20, "#7ec8c0", 5);
    } else {
      const dmg = dmgBase + Math.floor(Math.random() * 3);
      defender.hp = Math.max(0, defender.hp - dmg);
      defender.hitstun = kind === "special" ? 0.5 : kind === "kick" ? 0.36 : 0.32;
      defender.vy = kind === "special" ? -280 : -120;
      defender.vx = attacker.facing * (kind === "special" ? 280 : 160);
      defender.flash = kind === "special" ? 0.35 : 0.28;
      defender.invuln = 0.1;
      attacker.meter = Math.min(100, attacker.meter + (kind === "special" ? 5 : 12));
      AudioFX.hit();
      // readable hit weight (was ~2–5 frames — felt like mush)
      state.shake = kind === "special" ? 0.35 : kind === "kick" ? 0.22 : 0.18;
      state.freeze = kind === "special" ? 0.16 : kind === "kick" ? 0.12 : 0.1;
      burst(defender.x + defender.w / 2, defender.y + defender.h * 0.4, "#fff3c4", kind === "special" ? 20 : 12);
      burst(defender.x + defender.w / 2, defender.y + defender.h * 0.35, "#ff7043", kind === "special" ? 10 : 6);
    }
    updateHud();
  }

  function controlPlayer(f, dt) {
    if (f.hitstun > 0 || f.blockstun > 0) return;
    const left = keys.has("a") || keys.has("A") || keys.has("ArrowLeft");
    const right = keys.has("d") || keys.has("D") || keys.has("ArrowRight");
    const up = keys.has("w") || keys.has("W") || keys.has("ArrowUp");
    const down = keys.has("s") || keys.has("S") || keys.has("ArrowDown");

    f.crouch = down && f.onGround;
    f.blocking = down && f.onGround;

    if (f.attackT <= 0) {
      if (!f.crouch) {
        if (left) {
          f.vx = -f.speed;
          f.facing = -1;
        } else if (right) {
          f.vx = f.speed;
          f.facing = 1;
        } else f.vx = 0;
      } else f.vx = 0;

      if (up && f.onGround) {
        f.vy = f.jump;
        f.onGround = false;
        f.crouch = false;
        f.blocking = false;
      }
    } else {
      f.vx *= 0.85;
    }

    // consume queued taps (keydown can finish before the next frame reads keys)
    while (attackQueue.length) {
      if (f.attackT > 0 || f.hitstun > 0 || f.blockstun > 0 || state.locked) break;
      const kind = attackQueue.shift();
      const before = f.attackT;
      tryAttack(f, kind);
      if (f.attackT === before) break; // failed (e.g. low meter) — drop further spam
    }
    if (keys.has("j") || keys.has("J")) tryAttack(f, "punch");
    if (keys.has("k") || keys.has("K")) tryAttack(f, "kick");
    if (keys.has("l") || keys.has("L")) tryAttack(f, "special");
  }

  function controlAI(f, foe, dt) {
    if (f.hitstun > 0 || f.blockstun > 0 || state.locked) return;
    f.aiTimer -= dt;
    const dx = foe.x - f.x;
    const dist = Math.abs(dx);
    f.facing = dx >= 0 ? 1 : -1;

    if (f.aiTimer <= 0) {
      f.aiTimer = 0.25 + Math.random() * 0.45;
      if (foe.attackT > 0 && dist < 100) f.aiAction = Math.random() < 0.7 ? "block" : "approach";
      else if (dist > 180) f.aiAction = "approach";
      else if (dist < 70) f.aiAction = Math.random() < 0.4 ? "block" : "attack";
      else f.aiAction = Math.random() < 0.4 ? "attack" : "approach";
      if (f.meter >= 40 && dist < 110 && Math.random() < 0.25) f.aiAction = "special";
      if (Math.random() < 0.08) f.aiAction = "jump";
      // brief idle so player can punish
      if (Math.random() < 0.15) f.aiAction = "idle";
    }

    f.crouch = false;
    f.blocking = false;
    if (f.attackT > 0) {
      f.vx *= 0.8;
      return;
    }

    if (f.aiAction === "block") {
      f.crouch = true;
      f.blocking = true;
      f.vx = 0;
    } else if (f.aiAction === "approach") {
      f.vx = Math.sign(dx) * f.speed * 0.85;
    } else if (f.aiAction === "jump") {
      if (f.onGround) {
        f.vy = f.jump;
        f.onGround = false;
      }
      f.vx = Math.sign(dx) * f.speed * 0.5;
      f.aiAction = "approach";
    } else if (f.aiAction === "attack") {
      f.vx = 0;
      tryAttack(f, Math.random() < 0.55 ? "punch" : "kick");
      f.aiAction = "idle";
    } else if (f.aiAction === "special") {
      f.vx = 0;
      tryAttack(f, "special");
      f.aiAction = "idle";
    } else {
      f.vx *= 0.7;
    }
  }

  function physics(f, dt) {
    f.vy += 1800 * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.onGround = false;
    if (f.y + f.h >= GROUND) {
      f.y = GROUND - f.h;
      f.vy = 0;
      f.onGround = true;
    }
    f.x = Math.max(40, Math.min(W - 40 - f.w, f.x));

    if (f.attackT > 0) f.attackT -= dt;
    if (f.attackT <= 0) {
      f.attackT = 0;
      f.attackKind = null;
      f.attackHit = false;
    }
    if (f.hitstun > 0) f.hitstun -= dt;
    if (f.blockstun > 0) f.blockstun -= dt;
    if (f.invuln > 0) f.invuln -= dt;
    if (f.flash > 0) f.flash -= dt;
  }

  function separate() {
    const [a, b] = state.fighters;
    const ba = bodyBox(a);
    const bb = bodyBox(b);
    if (!rects(ba, bb)) return;
    const overlap = Math.min(ba.x + ba.w - bb.x, bb.x + bb.w - ba.x);
    if (a.x < b.x) {
      a.x -= overlap / 2;
      b.x += overlap / 2;
    } else {
      a.x += overlap / 2;
      b.x -= overlap / 2;
    }
  }

  function checkHits() {
    const [a, b] = state.fighters;
    for (const [att, def] of [
      [a, b],
      [b, a],
    ]) {
      if (att.attackHit || att.attackT <= 0) continue;
      const box = attackBox(att);
      if (!box) continue;
      if (rects(box, bodyBox(def))) {
        att.attackHit = true;
        applyHit(att, def, att.attackKind);
      }
    }
  }

  function endRound(winner) {
    if (state.mode !== "fight") return;
    state.mode = "roundend";
    state.locked = true;
    if (winner === "p1") {
      state.wins.p1 += 1;
      showBanner("¡KO!", 1.2);
      AudioFX.win();
    } else if (winner === "p2") {
      state.wins.p2 += 1;
      showBanner("¡KO!", 1.2);
      AudioFX.noise(0.2, 0.15, 200);
    } else {
      // time — higher hp wins
      const [a, b] = state.fighters;
      if (a.hp === b.hp) {
        showBanner("EMPATE", 1.2);
      } else if (a.hp > b.hp) {
        state.wins.p1 += 1;
        showBanner("TIEMPO", 1.2);
      } else {
        state.wins.p2 += 1;
        showBanner("TIEMPO", 1.2);
      }
    }
    updateHud();
    setTimeout(() => {
      if (state.wins.p1 >= 2 || state.wins.p2 >= 2) {
        finishMatch();
      } else {
        state.round += 1;
        startRound();
      }
    }, 1600);
  }

  function finishMatch() {
    state.mode = "matchend";
    fightHud.hidden = false;
    const p1win = state.wins.p1 >= 2;
    const winner = p1win ? ROSTER[state.p1Id].name : ROSTER[state.p2Id].name;
    showBanner(p1win ? "¡VICTORIA!" : "DERROTA", 1.5);
    AudioFX.win();
    setTimeout(() => {
      showOverlay(
        p1win ? "Victoria en Valdrak" : "Has caído",
        `${winner} gana el duelo.\n\nMarcador ${state.wins.p1} — ${state.wins.p2}`,
        [
          { label: "Revancha", primary: true, onClick: () => startMatch(state.p1Id, state.p2Id) },
          { label: "Otro rival", onClick: showTitle },
          { label: "Menú", ghost: true, onClick: showTitle },
        ]
      );
    }, 1200);
  }

  function update(dt) {
    state.time += dt;
    if (state.bannerT > 0) {
      state.bannerT -= dt;
      if (state.bannerT <= 0) bannerEl.hidden = true;
    }
    if (state.shake > 0) state.shake -= dt;
    if (state.freeze > 0) {
      state.freeze -= dt;
      return;
    }

    for (const p of state.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 400 * dt;
    }
    state.particles = state.particles.filter((p) => p.life > 0);

    if (state.mode !== "fight" || state.fighters.length < 2) return;

    if (!state.locked) {
      state.roundTime -= dt;
      if (state.roundTime <= 0) {
        state.roundTime = 0;
        endRound("time");
        return;
      }
    }

    const [p1, p2] = state.fighters;
    if (!state.locked) {
      controlPlayer(p1, dt);
      controlAI(p2, p1, dt);
    } else {
      p1.vx = 0;
      p2.vx = 0;
    }

    // face each other lightly when idle
    if (!state.locked && p1.attackT <= 0 && Math.abs(p1.vx) < 10) {
      // keep player facing from input
    }
    if (!state.locked && p2.attackT <= 0) {
      p2.facing = p1.x >= p2.x ? 1 : -1;
    }

    physics(p1, dt);
    physics(p2, dt);
    separate();
    if (!state.locked) checkHits();

    if (p1.hp <= 0) endRound("p2");
    else if (p2.hp <= 0) endRound("p1");

    updateHud();
  }

  // ——— Draw ———
  function drawBg() {
    ctx.imageSmoothingEnabled = true;
    ctx.fillStyle = "#87ceeb";
    ctx.fillRect(0, 0, W, H);
    if (assets.arena.width) {
      // Cover stage; keep platform near GROUND
      const img = assets.arena;
      const scale = Math.max(W / img.width, H / img.height) * 1.02;
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (W - dw) / 2, H - dh + 8, dw, dh);
    } else if (assets.hall.width) {
      ctx.drawImage(assets.hall, 0, 0, W, H);
    }
    // soft platform lip for gameplay readability
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(40, GROUND - 2, W - 80, 4);
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, GROUND + 2, W, H - GROUND);
  }

  function fighterDrawPose(f) {
    const img = FIGHTER_IMGS[f.id] || loadFighterImg(f.id);
    if (!img.width) return null;
    const progress = f.attackT > 0 ? attackProgress(f) : 0;
    const walking = f.onGround && Math.abs(f.vx) > 40 && f.attackT <= 0;
    const bob = walking ? Math.sin(state.time * 14) * 3 : f.attackT > 0 ? 0 : Math.sin(state.time * 3) * 1.2;

    let squashX = 1;
    let squashY = 1;
    let rot = 0;
    let lunge = 0;
    let lift = 0;
    if (f.attackT > 0 && f.attackKind) {
      if (progress < 0.22) {
        const w = progress / 0.22;
        squashX = 1.18;
        squashY = 0.82;
        lunge = -f.facing * 28 * w;
        rot = -f.facing * 0.18 * w;
      } else if (progress < 0.65) {
        const s = (progress - 0.22) / 0.43;
        const punch = Math.sin(s * Math.PI);
        squashX = f.attackKind === "special" ? 1.38 : f.attackKind === "kick" ? 1.28 : 1.32;
        squashY = f.attackKind === "kick" ? 0.78 : 0.82;
        lunge = f.facing * (f.attackKind === "special" ? 58 : f.attackKind === "kick" ? 44 : 38) * punch;
        rot = f.facing * (f.attackKind === "kick" ? 0.55 : f.attackKind === "special" ? 0.22 : 0.2) * punch;
        lift =
          f.attackKind === "kick" ? -22 * punch : f.attackKind === "special" ? -16 * punch : -4 * punch;
      } else {
        const r = (progress - 0.65) / 0.35;
        squashX = 1 + 0.12 * (1 - r);
        squashY = 1 - 0.08 * (1 - r);
        lunge = f.facing * 14 * (1 - r);
        rot = f.facing * 0.1 * (1 - r);
      }
    } else if (f.hitstun > 0) {
      squashX = 0.88;
      squashY = 1.14;
      rot = -f.facing * 0.22;
      lunge = -f.facing * 12;
    } else if (f.crouch) {
      squashX = 1.16;
      squashY = 0.74;
    } else if (walking) {
      squashX = 1 + Math.sin(state.time * 14) * 0.05;
      squashY = 1 - Math.sin(state.time * 14) * 0.05;
    }

    const crouchSquash = f.crouch && f.attackT <= 0 ? 0.85 : 1;
    const dh = f.h * crouchSquash * squashY;
    const dw = (img.width / img.height) * f.h * crouchSquash * squashX;
    const cx = f.x + f.w / 2 + lunge;
    const footY = f.y + f.h + bob + lift;
    return { img, progress, squashX, squashY, rot, lunge, lift, dw, dh, cx, footY, dx: cx - dw / 2, dy: footY - dh };
  }

  function drawAttackLimb(f, pose) {
    const { progress, dw, dh, cx, footY } = pose;
    const kind = f.attackKind;
    const dir = f.facing;
    const wind = Math.min(1, progress / 0.25);
    const strike = progress < 0.22 ? 0 : progress > 0.7 ? Math.max(0, 1 - (progress - 0.7) / 0.3) : 1;
    const ease = Math.sin(Math.min(1, Math.max(0, (progress - 0.18) / 0.48)) * Math.PI);
    if (strike <= 0.05 && wind < 0.4) return;

    if (kind === "punch") {
      const armY = footY - dh * 0.58;
      const startX = cx - dir * dw * 0.08;
      const endX = cx + dir * (dw * 0.22 + 78 * ease);
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(40,20,10,${0.35 * strike})`;
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(startX, armY);
      ctx.quadraticCurveTo((startX + endX) / 2, armY - 28 * wind, endX, armY + 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,150,70,${0.55 + 0.4 * strike})`;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(startX, armY);
      ctx.quadraticCurveTo((startX + endX) / 2, armY - 28 * wind, endX, armY + 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(255,230,190,${0.85})`;
      ctx.beginPath();
      ctx.arc(endX, armY + 2, 12 + 6 * ease, 0, Math.PI * 2);
      ctx.fill();
      softOrb(endX, armY + 2, 28 + 16 * ease, "rgba(255,100,40,0.95)", 0.75 * Math.max(strike, wind * 0.5));
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = `rgba(255,210,140,${0.45 * strike})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(endX - dir * (28 + i * 12) * ease, armY - 10 + i * 5);
        ctx.lineTo(endX - dir * (6 + i * 3), armY + i * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (kind === "kick") {
      const hipY = footY - dh * 0.4;
      const tipX = cx + dir * (dw * 0.12 + 92 * ease);
      const tipY = hipY - 18 + 36 * (1 - ease);
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(20,40,60,${0.4 * strike})`;
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(cx - dir * 6, hipY);
      ctx.quadraticCurveTo(cx + dir * 42 * ease, hipY - 55 * ease, tipX, tipY);
      ctx.stroke();
      ctx.strokeStyle = `rgba(90,200,255,${0.55 + 0.4 * strike})`;
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.moveTo(cx - dir * 6, hipY);
      ctx.quadraticCurveTo(cx + dir * 42 * ease, hipY - 55 * ease, tipX, tipY);
      ctx.stroke();
      ctx.fillStyle = `rgba(240,248,255,${0.9})`;
      ctx.beginPath();
      ctx.ellipse(tipX, tipY, 18, 10, dir > 0 ? -0.5 : 0.5, 0, Math.PI * 2);
      ctx.fill();
      softOrb(tipX, tipY, 32, "rgba(60,170,255,0.9)", 0.7 * strike);
      ctx.strokeStyle = `rgba(140,220,255,${0.55 * strike})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx + dir * 8, hipY, 48 + 28 * ease, dir > 0 ? -1.4 : Math.PI - 0.3, dir > 0 ? 0.4 : Math.PI + 1.4);
      ctx.stroke();
      ctx.restore();
    } else if (kind === "special") {
      const coreX = cx + dir * (28 + 95 * ease);
      const coreY = footY - dh * 0.52;
      softOrb(cx, coreY, 42 + 24 * ease, "rgba(255,230,80,0.85)", 0.7);
      softOrb(coreX, coreY, 55 + 30 * ease, "rgba(255,160,30,0.95)", 0.85 * Math.max(strike, 0.3));
      ctx.save();
      const tip = coreX + dir * 70 * ease;
      const grad = ctx.createLinearGradient(cx, coreY, tip, coreY);
      grad.addColorStop(0, "rgba(255,255,220,0.15)");
      grad.addColorStop(0.45, `rgba(255,210,60,${0.75 * Math.max(strike, 0.35)})`);
      grad.addColorStop(1, "rgba(255,80,20,0.1)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx - dir * 8, coreY - 22);
      ctx.lineTo(tip, coreY - 36 * ease);
      ctx.lineTo(tip, coreY + 36 * ease);
      ctx.lineTo(cx - dir * 8, coreY + 22);
      ctx.closePath();
      ctx.fill();
      // outstretched arm silhouette into the blast
      ctx.strokeStyle = `rgba(255,200,90,${0.7})`;
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, coreY + 4);
      ctx.lineTo(cx + dir * (40 + 50 * ease), coreY);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = state.time * 12 + i * 0.9;
        softOrb(coreX + Math.cos(a) * 28, coreY + Math.sin(a * 1.4) * 20, 8, "rgba(255,255,200,0.95)", 0.65 * strike);
      }
      ctx.restore();
    }
  }

  function drawFighter(f) {
    const pose = fighterDrawPose(f);
    if (!pose) return;
    const { img, progress, rot, lunge, dw, dh, cx, footY, dx, dy } = pose;
    const flip = f.facing < 0;

    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(f.x + f.w / 2 + lunge * 0.35, GROUND + 2, dw * 0.3, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // afterimages during strike / special
    if (f.attackT > 0 && progress > 0.18 && progress < 0.75) {
      const ghosts = f.attackKind === "special" ? 4 : 3;
      for (let g = ghosts; g >= 1; g--) {
        const ox = -f.facing * g * 22;
        ctx.save();
        ctx.globalAlpha = 0.28 / g;
        ctx.imageSmoothingEnabled = true;
        const gdx = dx + ox;
        ctx.translate(cx + ox, footY);
        ctx.rotate(rot * 0.7);
        ctx.translate(-(cx + ox), -footY);
        if (flip) {
          ctx.translate(gdx + dw / 2, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(img, -dw / 2, dy, dw, dh);
        } else {
          ctx.drawImage(img, gdx, dy, dw, dh);
        }
        ctx.restore();
      }
    }

    if (!(f.flash > 0 && Math.floor(state.time * 28) % 2 === 0)) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.translate(cx, footY);
      ctx.rotate(rot);
      ctx.translate(-cx, -footY);
      if (flip) {
        ctx.translate(dx + dw / 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(img, -dw / 2, dy, dw, dh);
        if (f.flash > 0) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.4;
          ctx.drawImage(img, -dw / 2, dy, dw, dh);
        }
      } else {
        ctx.drawImage(img, dx, dy, dw, dh);
        if (f.flash > 0) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.4;
          ctx.drawImage(img, dx, dy, dw, dh);
        }
      }
      ctx.restore();
    }

    // special meter (player)
    if (f.isPlayer) {
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(f.x - 6, f.y - 16, f.w + 12, 6);
      ctx.fillStyle = "#4fc3f7";
      ctx.fillRect(f.x - 6, f.y - 16, (f.w + 12) * (f.meter / 100), 6);
      if (f.meter >= 40) {
        ctx.fillStyle = "#ffe082";
        ctx.font = "600 10px Cinzel, serif";
        ctx.fillText("¡ESPECIAL!", f.x - 4, f.y - 20);
      }
    }
  }

  function softOrb(x, y, r, rgba, a = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      const amp = 4 + Math.min(14, state.shake * 40);
      ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp);
    }
    drawBg();
    if (state.mode === "title") {
      const left = FIGHTER_IMGS.akira;
      const right = FIGHTER_IMGS.emper;
      ctx.imageSmoothingEnabled = true;
      if (left && left.width) {
        const h = 280;
        const w = (left.width / left.height) * h;
        ctx.drawImage(left, 80, GROUND - h, w, h);
      }
      if (right && right.width) {
        const h = 280;
        const w = (right.width / right.height) * h;
        ctx.save();
        ctx.translate(W - 80 - w / 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(right, -w / 2, GROUND - h, w, h);
        ctx.restore();
      }
      ctx.fillStyle = "rgba(255, 200, 60, 0.95)";
      ctx.font = "600 14px Cinzel, serif";
      ctx.textAlign = "center";
      ctx.fillText("TORNEO DEL CIELO · LUCHA 2D", W / 2, 48);
      ctx.textAlign = "left";
    } else {
      for (const f of state.fighters) drawFighter(f);
      // strike FX above both bodies so punches/kicks/specials read clearly
      for (const f of state.fighters) {
        if (f.attackT <= 0 || !f.attackKind) continue;
        const pose = fighterDrawPose(f);
        if (!pose) continue;
        drawAttackLimb(f, pose);
        const box = attackBox(f);
        if (box) {
          const col =
            f.attackKind === "special"
              ? "rgba(255,220,80,0.45)"
              : f.attackKind === "kick"
                ? "rgba(80,180,255,0.4)"
                : "rgba(255,120,80,0.4)";
          softOrb(box.x + box.w / 2, box.y + box.h / 2, f.attackKind === "special" ? 48 : 30, col, 0.65);
        }
      }
      for (const p of state.particles) {
        softOrb(p.x, p.y, p.size * 2, p.color, Math.max(0, p.life * 2));
      }
    }
    ctx.restore();
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  window.addEventListener("keydown", (e) => {
    AudioFX.unlock();
    if (e.repeat) return;
    keys.add(e.key);
    if (e.key === "j" || e.key === "J") attackQueue.push("punch");
    if (e.key === "k" || e.key === "K") attackQueue.push("kick");
    if (e.key === "l" || e.key === "L") attackQueue.push("special");
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
    if (e.key === "m" || e.key === "M") AudioFX.toggleMute();
    if (e.key === "Enter" && !overlay.hidden) {
      const btn = panelActions.querySelector("button.choice.primary") || panelActions.querySelector("button");
      if (btn) btn.click();
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key));
  document.getElementById("mute-btn")?.addEventListener("click", () => {
    AudioFX.unlock();
    AudioFX.toggleMute();
  });
  canvas.addEventListener("pointerdown", () => AudioFX.unlock());

  window.__LUCHA = state;
  showTitle();
  requestAnimationFrame(frame);
})();
