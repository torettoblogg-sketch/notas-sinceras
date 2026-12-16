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
      this.beep(180, 0.07, "square", 0.14);
      this.noise(0.06, 0.14, 1000);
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
      const d = c.createOscillator();
      const d2 = c.createOscillator();
      const dg = c.createGain();
      d.type = "sawtooth";
      d2.type = "triangle";
      d.frequency.value = 82.41;
      d2.frequency.value = 123.47;
      d.connect(dg);
      d2.connect(dg);
      dg.gain.value = 0.28;
      const lf = c.createBiquadFilter();
      lf.type = "lowpass";
      lf.frequency.value = 380;
      dg.connect(lf);
      lf.connect(this.musicGain);
      d.start(t0);
      d2.start(t0);
      this._osc.push(d, d2);
      const notes = [164.81, 196, 246.94, 196];
      let step = 0;
      const tick = () => {
        if (!this.musicStarted || this.muted) return;
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "square";
        o.frequency.value = notes[step % notes.length];
        o.connect(g);
        g.connect(this.musicGain);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.start(t);
        o.stop(t + 0.3);
        step++;
        this._timers.push(setTimeout(tick, state.mode === "fight" ? 280 : 400));
      };
      this._timers.push(setTimeout(tick, 300));
    },
  };

  const assets = {
    hall: new Image(),
    player: new Image(),
    ally: new Image(),
    skel: new Image(),
    boss: new Image(),
    floor: new Image(),
  };
  assets.hall.src = "assets/pixel/hall-md.png";
  assets.player.src = "assets/pack/rpg2/player/sheet.png";
  assets.ally.src = "assets/pack/rpg2/ally/sheet.png";
  assets.skel.src = "assets/pack/rpg2/skel/sheet.png";
  assets.boss.src = "assets/pack/rpg2/boss/sheet.png";
  assets.floor.src = "assets/pixel/tiles/floor_a.png";

  const SHEETS = {
    player: { fw: 249, fh: 100, cols: 6, rows: 7, scale: 1.15, facesLeft: true },
    ally: { fw: 182, fh: 123, cols: 6, rows: 5, scale: 0.85, facesLeft: false },
    skel: { fw: 192, fh: 153, cols: 5, rows: 7, scale: 0.72, facesLeft: true },
    boss: { fw: 385, fh: 318, cols: 8, rows: 4, scale: 0.52, facesLeft: true },
  };

  function shouldFlip(meta, facing) {
    // facing: 1 right, -1 left
    return meta.facesLeft ? facing > 0 : facing < 0;
  }

  const ROSTER = {
    cazador: {
      id: "cazador",
      name: "Cazador",
      sheet: "player",
      maxHp: 100,
      speed: 230,
      jump: -520,
      punch: 8,
      kick: 12,
      special: 22,
      color: "#c9a227",
    },
    elias: {
      id: "elias",
      name: "Elias",
      sheet: "ally",
      maxHp: 100,
      speed: 210,
      jump: -500,
      punch: 9,
      kick: 11,
      special: 20,
      color: "#7ec8c0",
    },
    esqueleto: {
      id: "esqueleto",
      name: "Esqueleto",
      sheet: "skel",
      maxHp: 95,
      speed: 190,
      jump: -480,
      punch: 10,
      kick: 13,
      special: 18,
      color: "#c05060",
    },
    capataz: {
      id: "capataz",
      name: "Capataz",
      sheet: "boss",
      maxHp: 120,
      speed: 160,
      jump: -460,
      punch: 11,
      kick: 14,
      special: 26,
      color: "#c9a227",
    },
  };

  const keys = new Set();
  const state = {
    mode: "title", // title | fight | roundend | matchend
    time: 0,
    roundTime: 99,
    round: 1,
    wins: { p1: 0, p2: 0 },
    p1Id: "cazador",
    p2Id: "capataz",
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
    const meta = SHEETS[r.sheet];
    const h = meta.fh * meta.scale * 0.55;
    const w = 36;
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
      "Duelo de Valdrak",
      "Lucha 2D con los personajes del castillo.\n\nElige rival y pelea al mejor de 3.\nA/D mover · W saltar · S bloquear\nJ puño · K patada · L especial",
      [
        { label: "vs Capataz", primary: true, onClick: () => startMatch("cazador", "capataz") },
        { label: "vs Elias", onClick: () => startMatch("cazador", "elias") },
        { label: "vs Esqueleto", onClick: () => startMatch("cazador", "esqueleto") },
        {
          label: "Controles",
          ghost: true,
          onClick: () =>
            showOverlay(
              "Controles",
              "A/D — mover\nW — saltar\nS — agachar / bloquear\nJ — puño\nK — patada\nL — especial (llena la barra pegando)\nM — sonido",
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

  function attackBox(f) {
    if (f.attackT <= 0 || !f.attackKind) return null;
    // active frames: middle of attack
    const total = f.attackKind === "punch" ? 0.28 : f.attackKind === "kick" ? 0.36 : 0.48;
    const progress = 1 - f.attackT / total;
    if (progress < 0.25 || progress > 0.72) return null;
    const reach = f.attackKind === "punch" ? 42 : f.attackKind === "kick" ? 58 : 78;
    const h = f.attackKind === "special" ? f.h * 0.7 : f.crouch ? f.h * 0.45 : f.h * 0.55;
    const y = f.crouch ? f.y + f.h * 0.4 : f.y + f.h * 0.2;
    const x = f.facing > 0 ? f.x + f.w : f.x - reach;
    return { x, y, w: reach, h };
  }

  function rects(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function bodyBox(f) {
    const h = f.crouch ? f.h * 0.65 : f.h;
    const y = f.crouch ? f.y + f.h - h : f.y;
    return { x: f.x + 6, y, w: f.w - 12, h };
  }

  function tryAttack(f, kind) {
    if (state.locked || f.hitstun > 0 || f.blockstun > 0 || f.attackT > 0) return;
    if (kind === "special" && f.meter < 40) return;
    f.attackKind = kind;
    f.attackHit = false;
    f.attackT = kind === "punch" ? 0.28 : kind === "kick" ? 0.36 : 0.48;
    f.blocking = false;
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
      defender.hitstun = kind === "special" ? 0.45 : 0.28;
      defender.vy = kind === "special" ? -280 : -120;
      defender.vx = attacker.facing * (kind === "special" ? 280 : 160);
      defender.flash = 0.2;
      defender.invuln = 0.12;
      attacker.meter = Math.min(100, attacker.meter + (kind === "special" ? 5 : 12));
      AudioFX.hit();
      state.shake = kind === "special" ? 0.25 : 0.12;
      state.freeze = kind === "special" ? 0.08 : 0.04;
      burst(defender.x + defender.w / 2, defender.y + defender.h * 0.4, "#e8dcc8", kind === "special" ? 16 : 8);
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
      if (foe.attackT > 0 && dist < 90) f.aiAction = "block";
      else if (dist > 160) f.aiAction = "approach";
      else if (dist < 55) f.aiAction = Math.random() < 0.35 ? "block" : "attack";
      else f.aiAction = Math.random() < 0.5 ? "attack" : "approach";
      if (f.meter >= 40 && dist < 100 && Math.random() < 0.35) f.aiAction = "special";
      if (Math.random() < 0.12) f.aiAction = "jump";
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
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#0b1020";
    ctx.fillRect(0, 0, W, H);
    if (assets.hall.width) {
      ctx.globalAlpha = 0.92;
      ctx.drawImage(assets.hall, -30, -20, W * 1.08, H * 0.95);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(5,8,18,0.25)";
      ctx.fillRect(0, 0, W, H);
    }
    // floor
    ctx.fillStyle = "#0a0e16";
    ctx.fillRect(0, GROUND - 4, W, H - GROUND + 4);
    if (assets.floor.width) {
      for (let x = 0; x < W; x += 64) {
        ctx.drawImage(assets.floor, x, GROUND - 12, 64, 48);
        ctx.drawImage(assets.floor, x, GROUND + 28, 64, 48);
      }
    }
    // arena edges
    ctx.fillStyle = "rgba(201,162,39,0.25)";
    ctx.fillRect(30, GROUND - 6, W - 60, 3);
  }

  function drawFighter(f) {
    const meta = SHEETS[f.sheet];
    const img = assets[f.sheet === "player" ? "player" : f.sheet];
    if (!img.width) return;
    const flip = shouldFlip(meta, f.facing);
    let row = 0;
    let col = Math.floor(state.time * 6) % meta.cols;
    if (f.attackT > 0) {
      row = Math.min(meta.rows - 1, 1);
      col = Math.min(meta.cols - 1, Math.floor((1 - f.attackT) * meta.cols));
    } else if (!f.onGround) {
      row = Math.min(meta.rows - 1, 2);
      col = 0;
    } else if (Math.abs(f.vx) > 30) {
      row = Math.min(meta.rows - 1, 3);
      col = Math.floor(state.time * 10) % meta.cols;
    } else if (f.crouch) {
      row = 0;
      col = 0;
    }

    const dw = meta.fw * meta.scale;
    const dh = meta.fh * meta.scale;
    const dx = f.x + f.w / 2 - dw / 2;
    const dy = f.y + f.h - dh + 6;

    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath();
    ctx.ellipse(f.x + f.w / 2, GROUND + 2, dw * 0.22, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    if (f.flash > 0 && Math.floor(state.time * 30) % 2 === 0) {
      // skip draw flicker when hurt
    } else {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const sx = col * meta.fw;
      const sy = row * meta.fh;
      if (flip) {
        ctx.translate(dx + dw / 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(img, sx, sy, meta.fw, meta.fh, -dw / 2, dy, dw, dh);
        if (f.flash > 0) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.35;
          ctx.drawImage(img, sx, sy, meta.fw, meta.fh, -dw / 2, dy, dw, dh);
        }
      } else {
        ctx.drawImage(img, sx, sy, meta.fw, meta.fh, dx, dy, dw, dh);
        if (f.flash > 0) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.35;
          ctx.drawImage(img, sx, sy, meta.fw, meta.fh, dx, dy, dw, dh);
        }
      }
      ctx.restore();
    }

    // attack fx
    const box = attackBox(f);
    if (box) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = f.attackKind === "special" ? "#c9a227" : "#c05060";
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.restore();
      if (f.attackKind === "special") {
        softOrb(box.x + box.w / 2, box.y + box.h / 2, 28, "rgba(201,162,39,0.8)", 0.5);
      }
    }

    // meter pip
    if (f.isPlayer) {
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(f.x - 4, f.y - 14, f.w + 8, 5);
      ctx.fillStyle = "#7ec8c0";
      ctx.fillRect(f.x - 4, f.y - 14, (f.w + 8) * (f.meter / 100), 5);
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
      ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    }
    drawBg();
    if (state.mode === "title") {
      // showcase both characters
      if (assets.player.width) {
        const m = SHEETS.player;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(assets.player, 0, 0, m.fw, m.fh, 120, 200, m.fw * 1.4, m.fh * 1.4);
      }
      if (assets.boss.width) {
        const m = SHEETS.boss;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(assets.boss, 0, 0, m.fw, m.fh, 520, 140, m.fw * 0.7, m.fh * 0.7);
      }
      ctx.fillStyle = "rgba(201,162,39,0.9)";
      ctx.font = "600 13px Cinzel, serif";
      ctx.textAlign = "center";
      ctx.fillText("LUCHA 2D · PERSONAJES DE VALDRAK", W / 2, 48);
      ctx.textAlign = "left";
    } else {
      for (const f of state.fighters) drawFighter(f);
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
    keys.add(e.key);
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
