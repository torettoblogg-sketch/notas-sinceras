(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const hud = document.getElementById("hud");
  const overlay = document.getElementById("overlay");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const panelActions = document.getElementById("panel-actions");

  const hpFill = document.getElementById("hp-fill");
  const hpText = document.getElementById("hp-text");
  const xpFill = document.getElementById("xp-fill");
  const xpText = document.getElementById("xp-text");
  const lvlText = document.getElementById("lvl-text");
  const atkText = document.getElementById("atk-text");
  const defText = document.getElementById("def-text");
  const pathText = document.getElementById("path-text");
  const relicText = document.getElementById("relic-text");

  const GRAVITY = 1800;
  const MOVE_SPEED = 220;
  const JUMP_V = -520;
  const WHIP_COOLDOWN = 0.32;
  const WHIP_ACTIVE = 0.18;
  const WHIP_RANGE = 78;
  const INVULN = 1.05;

  const keys = new Set();
  let mouseDown = false;

  // ——— Audio: música gótica + SFX (Web Audio, sin assets externos) ———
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
      this.musicGain.gain.value = 0.22;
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

    _env(gainNode, t0, a, peak, hold, release) {
      const g = gainNode.gain;
      g.cancelScheduledValues(t0);
      g.setValueAtTime(0.0001, t0);
      g.exponentialRampToValueAtTime(Math.max(0.0001, peak), t0 + a);
      g.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.7), t0 + a + hold);
      g.exponentialRampToValueAtTime(0.0001, t0 + a + hold + release);
    },

    beep(freq, dur, type = "square", vol = 0.2, detune = 0) {
      if (this.muted || !this.unlocked) return;
      const c = this.ensure();
      if (!c) return;
      const t0 = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      o.connect(g);
      g.connect(this.sfxGain);
      this._env(g, t0, 0.01, vol, dur * 0.35, dur * 0.55);
      o.start(t0);
      o.stop(t0 + dur + 0.08);
    },

    noise(dur, vol = 0.15, band = 1200) {
      if (this.muted || !this.unlocked) return;
      const c = this.ensure();
      if (!c) return;
      const n = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, n, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const src = c.createBufferSource();
      src.buffer = buf;
      const filter = c.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = band;
      filter.Q.value = 0.8;
      const g = c.createGain();
      src.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain);
      const t0 = c.currentTime;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.start(t0);
      src.stop(t0 + dur);
    },

    whip() {
      this.noise(0.12, 0.22, 2800);
      this.beep(180, 0.08, "sawtooth", 0.08);
      this.beep(420, 0.06, "square", 0.06);
    },
    hit() {
      this.beep(220, 0.07, "square", 0.14);
      this.beep(110, 0.12, "triangle", 0.1);
      this.noise(0.06, 0.12, 900);
    },
    hurt() {
      this.beep(140, 0.16, "sawtooth", 0.16);
      this.beep(90, 0.22, "triangle", 0.12);
    },
    jump() {
      if (this.muted || !this.unlocked) return;
      const c = this.ensure();
      if (!c) return;
      const t0 = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "square";
      o.frequency.setValueAtTime(260, t0);
      o.frequency.exponentialRampToValueAtTime(480, t0 + 0.1);
      o.connect(g);
      g.connect(this.sfxGain);
      this._env(g, t0, 0.01, 0.1, 0.04, 0.1);
      o.start(t0);
      o.stop(t0 + 0.18);
    },
    kill() {
      this.beep(330, 0.08, "triangle", 0.12);
      this.beep(494, 0.12, "triangle", 0.1);
      this.noise(0.1, 0.1, 700);
    },
    level() {
      [523, 659, 784, 1046].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.12, "triangle", 0.12), i * 70);
      });
    },
    boss() {
      this.beep(55, 0.4, "sawtooth", 0.18);
      this.beep(73, 0.35, "square", 0.1);
      this.noise(0.25, 0.2, 200);
    },
    decision() {
      [392, 466, 523].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.2, "triangle", 0.14), i * 110);
      });
    },
    mercy() {
      [523, 659, 784].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.18, "sine", 0.12), i * 90);
      });
    },
    ambition() {
      [392, 311, 246].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.2, "sawtooth", 0.12), i * 100);
      });
    },
    victory() {
      [523, 659, 784, 1046, 784, 1046].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.16, "triangle", 0.13), i * 100);
      });
    },
    defeat() {
      [392, 349, 311, 220].forEach((f, i) => {
        setTimeout(() => this.beep(f, 0.28, "sawtooth", 0.14), i * 160);
      });
    },
    ui() {
      this.beep(660, 0.05, "square", 0.08);
    },
    toast() {
      this.beep(440, 0.05, "triangle", 0.06);
    },

    startMusic() {
      if (this.musicStarted || this.muted) return;
      const c = this.ensure();
      if (!c || !this.unlocked) return;
      this.musicStarted = true;
      const t0 = c.currentTime;

      // Drone gótico (Re menor)
      const drone = c.createOscillator();
      const drone2 = c.createOscillator();
      const dg = c.createGain();
      drone.type = "sawtooth";
      drone2.type = "triangle";
      drone.frequency.value = 73.42; // D2
      drone2.frequency.value = 110; // A2
      drone.connect(dg);
      drone2.connect(dg);
      dg.gain.value = 0.35;
      const droneFilter = c.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 420;
      dg.connect(droneFilter);
      droneFilter.connect(this.musicGain);
      drone.start(t0);
      drone2.start(t0);
      this._osc.push(drone, drone2);

      // Pulso lento
      const pulse = c.createOscillator();
      const pg = c.createGain();
      pulse.type = "square";
      pulse.frequency.value = 36.71; // D1
      pulse.connect(pg);
      pg.connect(this.musicGain);
      const pulseLfo = c.createOscillator();
      const pulseLfoG = c.createGain();
      pulseLfo.frequency.value = 1.05;
      pulseLfoG.gain.value = 0.08;
      pulseLfo.connect(pulseLfoG);
      pulseLfoG.connect(pg.gain);
      pg.gain.value = 0.09;
      pulse.start(t0);
      pulseLfo.start(t0);
      this._osc.push(pulse, pulseLfo);

      // Arpegio menor fantasmal
      const notes = [146.83, 174.61, 220, 261.63, 220, 174.61]; // D3 A3…
      let step = 0;
      const tick = () => {
        if (!this.musicStarted || this.muted) return;
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const f = ctx.createBiquadFilter();
        o.type = "triangle";
        o.frequency.value = notes[step % notes.length];
        // leve variación boss / play
        if (state.bossSpawned && state.mode === "play") {
          o.frequency.value *= 1.02;
          f.frequency.value = 1800;
        } else {
          f.frequency.value = 1200;
        }
        f.type = "lowpass";
        o.connect(f);
        f.connect(g);
        g.connect(this.musicGain);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
        o.start(t);
        o.stop(t + 0.4);
        step++;
        this._timers.push(setTimeout(tick, state.bossSpawned ? 320 : 420));
      };
      this._timers.push(setTimeout(tick, 400));

      // Campanas lejanas cada ~6s
      const bell = () => {
        if (!this.musicStarted || this.muted) return;
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        [392, 311].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = "sine";
          o.frequency.value = freq;
          o.connect(g);
          g.connect(this.musicGain);
          const t1 = t + i * 0.35;
          g.gain.setValueAtTime(0.0001, t1);
          g.gain.exponentialRampToValueAtTime(0.07, t1 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t1 + 1.4);
          o.start(t1);
          o.stop(t1 + 1.5);
        });
        this._timers.push(setTimeout(bell, 5600 + Math.random() * 1800));
      };
      this._timers.push(setTimeout(bell, 2200));
    },

    stopMusic() {
      this.musicStarted = false;
      for (const t of this._timers) clearTimeout(t);
      this._timers = [];
      for (const o of this._osc) {
        try {
          o.stop();
        } catch (_) {}
      }
      this._osc = [];
    },
  };

  const state = {
    mode: "title", // title | play | decision | victory | defeat
    path: null, // mercy | ambition | null
    time: 0,
    cameraX: 0,
    message: null,
    messageT: 0,
    shake: 0,
    particles: [],
    floats: [],
    entities: [],
    solids: [],
    triggers: [],
    decisionDone: false,
    bossSpawned: false,
    ending: null,
  };

  const player = {
    x: 80,
    y: 300,
    w: 22,
    h: 38,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: false,
    whipT: 0,
    whipCd: 0,
    invuln: 0,
    spawnGrace: 0,
    flash: 0,
    level: 1,
    xp: 0,
    xpToNext: 40,
    vit: 5,
    atk: 3,
    def: 1,
    hp: 0,
    maxHp: 0,
    hasVial: true,
    bloodSeal: false,
    ally: false,
  };

  function recalcHp() {
    player.maxHp = 40 + player.vit * 12;
    player.hp = Math.min(player.hp || player.maxHp, player.maxHp);
  }

  function xpNeeded(level) {
    return 30 + level * 18;
  }

  function gainXp(amount) {
    player.xp += amount;
    floatText(player.x + player.w / 2, player.y, `+${amount} XP`, "#c9a227");
    while (player.xp >= player.xpToNext) {
      player.xp -= player.xpToNext;
      player.level += 1;
      player.vit += 1;
      player.atk += 1;
      if (player.level % 2 === 0) player.def += 1;
      player.xpToNext = xpNeeded(player.level);
      recalcHp();
      player.hp = player.maxHp;
      floatText(player.x + player.w / 2, player.y - 18, `Nivel ${player.level}!`, "#e8dcc8");
      toast(`Subes a nivel ${player.level}. VIT/ATQ mejoran.`);
      AudioFX.level();
      burst(player.x + player.w / 2, player.y + 10, "#c9a227", 14);
    }
    updateHud();
  }

  function toast(text) {
    state.message = text;
    state.messageT = 2.8;
    AudioFX.toast();
  }

  function floatText(x, y, text, color) {
    state.floats.push({ x, y, text, color, t: 1.1, vy: -36 });
  }

  function burst(x, y, color, n = 10) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 40 + Math.random() * 120;
      state.particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 40,
        life: 0.35 + Math.random() * 0.45,
        color,
        size: 1.5 + Math.random() * 2.5,
      });
    }
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function solidAt(x, y, w, h) {
    const box = { x, y, w, h };
    for (const s of state.solids) {
      if (rectsOverlap(box, s)) return s;
    }
    return null;
  }

  function makeSolid(x, y, w, h, kind = "ground") {
    return { x, y, w, h, kind };
  }

  function makeEnemy(type, x, y) {
    if (type === "bat") {
      return {
        type, x, y, w: 20, h: 16,
        hp: 10, maxHp: 10, xp: 12,
        baseY: y, t: Math.random() * 10,
        vx: -32 - Math.random() * 22,
        damage: 5, dead: false, hurt: 0,
      };
    }
    if (type === "skel") {
      return {
        type, x, y, w: 22, h: 36,
        hp: 22, maxHp: 22, xp: 20,
        vx: -40, facing: -1, damage: 7,
        dead: false, hurt: 0, attackCd: 0,
      };
    }
    // boss
    return {
      type: "boss", x, y, w: 36, h: 52,
      hp: state.path === "ambition" ? 160 : 110,
      maxHp: state.path === "ambition" ? 160 : 110,
      xp: 80, vx: 0, facing: -1,
      damage: state.path === "ambition" ? 16 : 12,
      dead: false, hurt: 0, phaseCd: 0, phaseT: 0, pace: 0,
      enraged: state.path === "ambition",
    };
  }

  function buildLevel() {
    state.solids = [];
    state.entities = [];
    state.triggers = [];
    state.particles = [];
    state.floats = [];
    state.decisionDone = false;
    state.bossSpawned = false;
    state.cameraX = 0;

    const groundY = 420;
    // Long corridor with platforms
    state.solids.push(makeSolid(0, groundY, 3200, 140));
    state.solids.push(makeSolid(280, 360, 90, 16, "plat"));
    state.solids.push(makeSolid(480, 300, 110, 16, "plat"));
    state.solids.push(makeSolid(760, 340, 100, 16, "plat"));
    state.solids.push(makeSolid(1080, 310, 130, 16, "plat"));
    state.solids.push(makeSolid(1400, 360, 90, 16, "plat"));
    state.solids.push(makeSolid(1680, 300, 120, 16, "plat"));
    state.solids.push(makeSolid(2100, 350, 140, 16, "plat"));

    // Walls / pillars as vertical blockers (visual only via draw; thin ledges)
    state.solids.push(makeSolid(-40, 0, 40, H));
    state.solids.push(makeSolid(3180, 0, 40, H));

    // Soft intro: bats first; skeletons farther so the atrio is readable
    state.entities.push(makeEnemy("bat", 420, 250));
    state.entities.push(makeEnemy("bat", 620, 220));
    state.entities.push(makeEnemy("skel", 980, groundY - 36));
    state.entities.push(makeEnemy("bat", 1100, 240));
    state.entities.push(makeEnemy("skel", 1480, groundY - 36));
    state.entities.push(makeEnemy("bat", 1680, 230));
    state.entities.push(makeEnemy("skel", 1980, groundY - 36));
    state.entities.push(makeEnemy("bat", 2200, 260));

    // Decision trigger near chapel
    state.triggers.push({
      id: "decision",
      x: 1280,
      y: groundY - 120,
      w: 100,
      h: 120,
      used: false,
    });

    // Boss arena marker
    state.triggers.push({
      id: "boss",
      x: 2500,
      y: groundY - 160,
      w: 80,
      h: 160,
      used: false,
    });

    // Goal / exit after boss
    state.triggers.push({
      id: "exit",
      x: 3000,
      y: groundY - 140,
      w: 60,
      h: 140,
      used: false,
    });
  }

  function resetPlayerCombat() {
    player.x = 80;
    player.y = 300;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.whipT = 0;
    player.whipCd = 0;
    player.invuln = 0;
    player.spawnGrace = 0;
    player.flash = 0;
    player.level = 1;
    player.xp = 0;
    player.xpToNext = xpNeeded(1);
    player.vit = 5;
    player.atk = 3;
    player.def = 1;
    player.hasVial = true;
    player.bloodSeal = false;
    player.ally = false;
    player.hp = 0;
    recalcHp();
    player.hp = player.maxHp;
    state.path = null;
    state.ending = null;
  }

  function startRun() {
    AudioFX.unlock();
    AudioFX.ui();
    resetPlayerCombat();
    buildLevel();
    state.mode = "play";
    state.time = 0;
    player.spawnGrace = 1.6; // readable atrio — no flicker
    player.invuln = 0;
    hideOverlay();
    hud.hidden = false;
    updateHud();
    toast("El castillo te observa. Avanza hacia el este.");
  }

  function updateHud() {
    const ratio = player.maxHp ? player.hp / player.maxHp : 0;
    hpFill.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
    xpFill.style.transform = `scaleX(${Math.max(0, Math.min(1, player.xp / player.xpToNext))})`;
    if (xpText) xpText.textContent = `${player.xp}/${player.xpToNext}`;
    lvlText.textContent = String(player.level);
    atkText.textContent = String(player.atk + (player.bloodSeal ? 2 : 0));
    defText.textContent = String(player.def);
    if (!state.path) pathText.textContent = "Juramento: —";
    else if (state.path === "mercy") pathText.textContent = "Juramento: Compasión";
    else pathText.textContent = "Juramento: Ambición";
    relicText.textContent = player.bloodSeal
      ? "Reliquia: Sello de Sangre (+2 ATQ)"
      : player.ally
        ? "Aliado: Elias te cubrirá"
        : player.hasVial
          ? "Frasco de vitalidad: listo"
          : "";
  }

  function showOverlay(title, body, actions) {
    overlay.hidden = false;
    panelTitle.textContent = title;
    panelBody.textContent = body;
    panelActions.innerHTML = "";
    for (const a of actions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice" + (a.primary ? " primary" : a.ghost ? " ghost" : "");
      btn.textContent = a.label;
      btn.addEventListener("click", a.onClick);
      panelActions.appendChild(btn);
    }
  }

  function hideOverlay() {
    overlay.hidden = true;
    panelActions.innerHTML = "";
  }

  function showTitle() {
    state.mode = "title";
    hud.hidden = true;
    showOverlay(
      "Juramento Nocturno",
      "Castillo gótico pixel · música y combate lateral.\n\nExplora Valdrak, gana experiencia y decide el destino de Elias. Tu juramento cambia el duelo final.",
      [
        { label: "Entrar al castillo", primary: true, onClick: startRun },
        {
          label: "Controles",
          ghost: true,
          onClick: () =>
            showOverlay(
              "Controles",
              "A/D o flechas — mover\nEspacio / W / ↑ — saltar\nJ / K / clic — látigo\nEnter — confirmar",
              [{ label: "Volver", primary: true, onClick: showTitle }]
            ),
        },
      ]
    );
  }

  function openDecision() {
    state.mode = "decision";
    AudioFX.decision();
    showOverlay(
      "La Capilla Rota",
      "Elias, un caballero herido del pacto, yace bajo un vitral. Su pecho guarda un Sello de Sangre.\n\nPuedes usar tu frasco de vitalidad para salvarlo… o tomar el sello y ganar poder.",
      [
        {
          label: "Compasión — salvar a Elias",
          primary: true,
          onClick: () => choosePath("mercy"),
        },
        {
          label: "Ambición — tomar el Sello",
          onClick: () => choosePath("ambition"),
        },
      ]
    );
  }

  function choosePath(path) {
    state.path = path;
    state.decisionDone = true;
    state.mode = "play";
    hideOverlay();

    if (path === "mercy") {
      player.hasVial = false;
      player.ally = true;
      AudioFX.mercy();
      toast("Elias se retira a curarse. Te cubrirá contra el Capataz.");
      floatText(player.x + 20, player.y - 10, "Aliado ganado", "#7ec8a3");
    } else {
      player.bloodSeal = true;
      player.hasVial = true;
      player.atk += 0; // seal bonus applied in damage calc
      AudioFX.ambition();
      toast("El Sello late en tu mano. Algo en el castillo se enfurece.");
      floatText(player.x + 20, player.y - 10, "+2 ATQ (Sello)", "#c43c3c");
      burst(player.x + 11, player.y + 10, "#c43c3c", 16);
    }
    updateHud();
  }

  function damagePlayer(amount, fromX) {
    if (player.invuln > 0 || player.spawnGrace > 0 || state.mode !== "play") return;
    const reduced = Math.max(1, amount - player.def * 2);
    player.hp -= reduced;
    player.invuln = INVULN;
    player.flash = 0.35;
    player.vx = fromX < player.x ? 200 : -200;
    player.vy = -260;
    state.shake = 0.25;
    AudioFX.hurt();
    floatText(player.x + 11, player.y, `-${reduced}`, "#c43c3c");
    burst(player.x + 11, player.y + 16, "#c43c3c", 8);
    updateHud();
    if (player.hp <= 0) {
      player.hp = 0;
      defeat();
    }
  }

  function whipHitbox() {
    if (player.whipT <= 0) return null;
    const progress = 1 - player.whipT / WHIP_ACTIVE;
    const reach = WHIP_RANGE * (0.55 + 0.45 * Math.sin(progress * Math.PI));
    const x = player.facing > 0 ? player.x + player.w : player.x - reach;
    return { x, y: player.y + 10, w: reach, h: 14 };
  }

  function attackDamage() {
    return 6 + player.atk * 3 + (player.bloodSeal ? 6 : 0);
  }

  function tryWhip() {
    if (state.mode !== "play") return;
    if (player.whipCd > 0 || player.whipT > 0) return;
    player.whipT = WHIP_ACTIVE;
    player.whipCd = WHIP_COOLDOWN;
    AudioFX.whip();
  }

  function defeat() {
    state.mode = "defeat";
    AudioFX.defeat();
    showOverlay(
      "Caíste en Valdrak",
      `Nivel ${player.level} · Camino: ${pathLabel()}\n\nLa noche gana esta vez. Vuelve a jurar y prueba otra decisión.`,
      [
        { label: "Reintentar", primary: true, onClick: startRun },
        { label: "Menú", ghost: true, onClick: showTitle },
      ]
    );
  }

  function pathLabel() {
    if (state.path === "mercy") return "Compasión";
    if (state.path === "ambition") return "Ambición";
    return "sin juramento";
  }

  function victory() {
    state.mode = "victory";
    const ending =
      state.path === "mercy"
        ? "Elias abre la puerta del patio. Valdrak tiembla, pero no está vencido.\nTu compasión te dejó un aliado — y una deuda."
        : state.path === "ambition"
          ? "El Sello de Sangre se calma. El Capataz cae, pero el castillo susurra tu nombre con hambre.\nGanaste poder. Perdiste un hermano de pacto."
          : "Cruzaste el corredor sin juramento. Valdrak recuerda a los indecisos.";

    state.ending = ending;
    AudioFX.victory();
    showOverlay(
      "Fin de la noche",
      `${ending}\n\nNivel ${player.level} · ATQ ${player.atk + (player.bloodSeal ? 2 : 0)} · DEF ${player.def} · XP restante ${player.xp}/${player.xpToNext}`,
      [
        { label: "Otra run", primary: true, onClick: startRun },
        { label: "Menú", ghost: true, onClick: showTitle },
      ]
    );
  }

  function spawnBoss() {
    if (state.bossSpawned) return;
    state.bossSpawned = true;
    const groundY = 420;
    // Default to a fair fight if the player somehow skipped the chapel
    if (!state.path) {
      state.path = "mercy";
      player.ally = true;
      player.hasVial = false;
      updateHud();
    }
    state.entities.push(makeEnemy("boss", 2680, groundY - 52));
    toast(
      state.path === "ambition"
        ? "El Capataz llega enfurecido por el Sello."
        : "El Capataz aparece. Elias se prepara a tu espalda."
    );
    state.shake = 0.4;
    AudioFX.boss();
  }

  function updatePlayer(dt) {
    const left = keys.has("ArrowLeft") || keys.has("a") || keys.has("A");
    const right = keys.has("ArrowRight") || keys.has("d") || keys.has("D");
    const jump =
      keys.has("ArrowUp") ||
      keys.has("w") ||
      keys.has("W") ||
      keys.has(" ") ||
      keys.has("Space");

    if (keys.has("j") || keys.has("J") || keys.has("k") || keys.has("K") || mouseDown) {
      tryWhip();
    }

    let ax = 0;
    if (left) ax -= 1;
    if (right) ax += 1;
    player.vx = ax * MOVE_SPEED;
    if (ax !== 0) player.facing = ax > 0 ? 1 : -1;

    if (jump && player.onGround) {
      player.vy = JUMP_V;
      player.onGround = false;
      AudioFX.jump();
    }

    player.vy += GRAVITY * dt;
    moveActor(player, dt);

    if (player.whipT > 0) player.whipT -= dt;
    if (player.whipCd > 0) player.whipCd -= dt;
    if (player.invuln > 0) player.invuln -= dt;
    if (player.spawnGrace > 0) player.spawnGrace -= dt;
    if (player.flash > 0) player.flash -= dt;

    // Whip hits
    const hit = whipHitbox();
    if (hit) {
      for (const e of state.entities) {
        if (e.dead || e.hurt > 0) continue;
        if (rectsOverlap(hit, e)) {
          const dmg = attackDamage();
          e.hp -= dmg;
          e.hurt = 0.2;
          e.vx = player.facing * 160;
          if (e.type === "skel") e.x += player.facing * 8;
          AudioFX.hit();
          floatText(e.x + e.w / 2, e.y, `-${dmg}`, "#e8dcc8");
          burst(e.x + e.w / 2, e.y + e.h / 2, "#e8dcc8", 6);
          state.shake = Math.max(state.shake, 0.12);
          if (e.hp <= 0) killEnemy(e);
        }
      }
    }

    // Fall death
    if (player.y > H + 80) {
      player.hp = 0;
      defeat();
    }
  }

  function moveActor(actor, dt) {
    // Horizontal
    actor.x += actor.vx * dt;
    let hit = solidAt(actor.x, actor.y, actor.w, actor.h);
    if (hit) {
      if (actor.vx > 0) actor.x = hit.x - actor.w;
      else if (actor.vx < 0) actor.x = hit.x + hit.w;
      actor.vx = 0;
    }

    // Vertical
    actor.y += actor.vy * dt;
    actor.onGround = false;
    hit = solidAt(actor.x, actor.y, actor.w, actor.h);
    if (hit) {
      if (actor.vy > 0) {
        actor.y = hit.y - actor.h;
        actor.onGround = true;
      } else if (actor.vy < 0) {
        actor.y = hit.y + hit.h;
      }
      actor.vy = 0;
    }
  }

  function killEnemy(e) {
    e.dead = true;
    e.hp = 0;
    AudioFX.kill();
    gainXp(e.xp);
    burst(e.x + e.w / 2, e.y + e.h / 2, e.type === "boss" ? "#c9a227" : "#9aa0b0", 18);
    if (e.type === "boss") {
      toast("El Capataz cae. La salida se abre al este.");
      // Ally epilogue hint
      if (player.ally) floatText(e.x, e.y - 20, "Elias: ¡Ahora, corre!", "#7ec8a3");
    }
  }

  function updateEnemies(dt) {
    for (const e of state.entities) {
      if (e.dead) continue;
      if (e.hurt > 0) e.hurt -= dt;

      if (e.type === "bat") {
        e.t += dt;
        e.x += e.vx * dt;
        e.y = e.baseY + Math.sin(e.t * 3) * 28;
        if (e.x < state.cameraX - 40) e.x = state.cameraX + W + 40;
      } else if (e.type === "skel") {
        const dx = player.x - e.x;
        const aggro = Math.abs(dx) < 140;
        if (aggro) e.facing = dx >= 0 ? 1 : -1;
        else if (!e.patrolDir) e.patrolDir = e.facing || -1;
        const dir = aggro ? e.facing : e.patrolDir;
        const speed = aggro ? 38 : 22;
        const nextX = e.x + dir * speed * dt;
        // Stay near spawn leash so atrio stays safe
        const home = e.homeX ?? (e.homeX = e.x);
        if (!aggro && Math.abs(nextX - home) > 70) e.patrolDir = nextX > home ? -1 : 1;
        if (nextX < 40 || nextX + e.w > 3160) {
          if (aggro) e.facing *= -1;
          else e.patrolDir *= -1;
        } else e.x = nextX;
        e.y = 420 - e.h;
      } else if (e.type === "boss") {
        e.pace += dt;
        const speed = e.enraged ? 95 : 70;
        const dx = player.x - e.x;
        e.facing = dx >= 0 ? 1 : -1;
        if (Math.abs(dx) > 50) e.x += e.facing * speed * dt;
        if (e.attackCd > 0) e.attackCd -= dt;
        // Leap slam occasionally
        if (e.attackCd <= 0 && Math.abs(dx) < 160) {
          e.attackT = 0.35;
          e.attackCd = e.enraged ? 1.1 : 1.6;
          e.vy = -380;
        }
        if (e.attackT > 0) {
          e.attackT -= dt;
          e.vy = (e.vy || 0) + GRAVITY * dt;
          e.y += (e.vy || 0) * dt;
          if (e.y >= 420 - e.h) {
            e.y = 420 - e.h;
            e.vy = 0;
            e.attackT = 0;
            state.shake = 0.3;
            // shockwave damage nearby
            if (Math.abs(player.x - e.x) < 90 && player.onGround) {
              damagePlayer(e.damage, e.x);
            }
          }
        } else {
          e.y = 420 - e.h;
        }

        // Ally Elias helps periodically
        if (player.ally && Math.floor(state.time * 2) % 7 === 0 && e.hurt <= 0) {
          // rare tick — use timer instead
        }
      }

      // Contact damage (spawn grace + i-frames)
      if (
        !e.dead &&
        rectsOverlap(player, e) &&
        player.invuln <= 0 &&
        player.spawnGrace <= 0
      ) {
        damagePlayer(e.damage, e.x);
      }
    }

    // Ally helps on boss — meaningful but not a full clear for the player
    if (player.ally && state.bossSpawned) {
      const boss = state.entities.find((en) => en.type === "boss" && !en.dead);
      if (boss) {
        if (!state._allyAcc) state._allyAcc = 0;
        state._allyAcc += dt;
        if (state._allyAcc >= 2.4) {
          state._allyAcc = 0;
          const dmg = 4 + Math.floor(player.level / 2);
          boss.hp -= dmg;
          boss.hurt = 0.12;
          floatText(boss.x + 10, boss.y - 8, `Elias -${dmg}`, "#7ec8a3");
          if (boss.hp <= 0) killEnemy(boss);
        }
      }
    }
  }

  function updateTriggers() {
    for (const t of state.triggers) {
      if (t.used) continue;
      if (!rectsOverlap(player, t)) continue;
      if (t.id === "decision") {
        t.used = true;
        openDecision();
      } else if (t.id === "boss") {
        t.used = true;
        spawnBoss();
      } else if (t.id === "exit") {
        const boss = state.entities.find((e) => e.type === "boss");
        if (boss && !boss.dead) {
          toast("El Capataz aún bloquea la salida.");
        } else if (!state.bossSpawned) {
          toast("Aún no has llegado al Patio del Capataz.");
        } else {
          t.used = true;
          victory();
        }
      }
    }
  }

  function updateFx(dt) {
    if (state.messageT > 0) state.messageT -= dt;
    if (state.shake > 0) state.shake -= dt;

    for (const p of state.particles) {
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 400 * dt;
    }
    state.particles = state.particles.filter((p) => p.life > 0);

    for (const f of state.floats) {
      f.t -= dt;
      f.y += f.vy * dt;
    }
    state.floats = state.floats.filter((f) => f.t > 0);
  }

  function update(dt) {
    if (state.mode !== "play") {
      updateFx(dt);
      return;
    }
    state.time += dt;
    updatePlayer(dt);
    updateEnemies(dt);
    updateTriggers();
    updateFx(dt);

    const targetCam = player.x - W * 0.35;
    state.cameraX += (targetCam - state.cameraX) * Math.min(1, dt * 6);
    state.cameraX = Math.max(0, Math.min(state.cameraX, 3200 - W));
  }


  // ——— Modern indie look (full-res, soft lighting, asset backgrounds) ———
  // Superpowers RPG sheets (CC0) + hall backdrop
  const assets = {
    player: new Image(),
    boss: new Image(),
    bat: new Image(),
    skel: new Image(),
    ally: new Image(),
    hall: new Image(),
    tileset: new Image(),
    brick: new Image(),
    floor: new Image(),
    plat: new Image(),
    torch: new Image(),
    window: new Image(),
  };
  assets.player.src = "assets/pack/rpg2/player/sheet.png";
  assets.boss.src = "assets/pack/rpg2/boss/sheet.png";
  assets.bat.src = "assets/pack/rpg2/bat/sheet.png";
  assets.skel.src = "assets/pack/rpg2/skel/sheet.png";
  assets.ally.src = "assets/pack/rpg2/ally/sheet.png";
  assets.hall.src = "assets/pixel/hall-md.png";
  assets.tileset.src = "assets/pixel/tileset.png";
  assets.brick.src = "assets/pixel/tiles/brick_a.png";
  assets.floor.src = "assets/pixel/tiles/floor_a.png";
  assets.plat.src = "assets/pixel/tiles/plat.png";
  assets.torch.src = "assets/pixel/tiles/torch.png";
  assets.window.src = "assets/pixel/tiles/window.png";

  // Packs miran a la IZQUIERDA por defecto → voltear al ir a la derecha
  const SHEETS = {
    player: { fw: 249, fh: 100, cols: 6, rows: 7, scale: 0.85, facesLeft: true },
    bat: { fw: 112, fh: 93, cols: 6, rows: 5, scale: 0.7, facesLeft: true },
    skel: { fw: 192, fh: 153, cols: 5, rows: 7, scale: 0.55, facesLeft: true },
    boss: { fw: 385, fh: 318, cols: 8, rows: 4, scale: 0.48, facesLeft: true },
    ally: { fw: 182, fh: 123, cols: 6, rows: 5, scale: 0.55, facesLeft: false },
  };

  function shouldFlip(meta, facing) {
    return meta.facesLeft ? facing > 0 : facing < 0;
  }

  const keyedCache = new WeakMap();

  /** Remove only the void background (edge-connected dark pixels), keep dark armor. */
  function keyedSprite(img, threshold = 18) {
    if (!img || !img.width) return null;
    if (keyedCache.has(img)) return keyedCache.get(img);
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
    const bg = new Uint8Array(n); // 1 = background to punch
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
    // Seed from image border only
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
      if (lum < threshold * 0.55) px[o + 3] = 0;
      else px[o + 3] = Math.floor((lum / threshold) * 180);
    }
    cctx.putImageData(data, 0, 0);
    keyedCache.set(img, c);
    return c;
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

  function pxFill(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  }

  function drawTiled(img, camZ, cam, y, tileW, tileH, alpha = 1) {
    if (!img.width) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    const offset = ((cam * camZ) % tileW + tileW) % tileW;
    for (let x = -offset - tileW; x < W + tileW; x += tileW) {
      ctx.drawImage(img, Math.floor(x), Math.floor(y), tileW, tileH);
    }
    ctx.restore();
    return true;
  }

  /** Fondo con assets pixel (hall + tiles) a juego con los sprites. */
  function drawParallaxBg(cam) {
    ctx.imageSmoothingEnabled = false;
    pxFill(0, 0, W, H, "#0b1020");

    if (assets.hall.width) {
      // capa lejana
      const farW = W * 1.15;
      const farH = H * 0.95;
      const ox = -((cam * 0.18) % farW);
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.drawImage(assets.hall, Math.floor(ox - farW * 0.1), -20, farW, farH);
      ctx.drawImage(assets.hall, Math.floor(ox - farW * 0.1 + farW * 0.92), -20, farW, farH);
      ctx.restore();

      // capa principal del corredor
      const midW = W * 1.05;
      const midH = H * 0.92;
      const ox2 = -((cam * 0.55) % (midW * 0.85));
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.drawImage(assets.hall, Math.floor(ox2), 8, midW, midH);
      ctx.drawImage(assets.hall, Math.floor(ox2 + midW * 0.82), 8, midW, midH);
      ctx.restore();

      // tinte para unificar con sprites
      ctx.fillStyle = "rgba(8,12,24,0.18)";
      ctx.fillRect(0, 0, W, H);
    } else {
      // fallback procedural si no cargan assets
      pxFill(0, 0, W, 180, "#12182c");
      for (let row = 0; row < 8; row++) {
        const y = 200 + row * 28;
        for (let col = -2; col < 36; col++) {
          const x = Math.floor(col * 32 - ((cam * 0.55) % 32));
          pxFill(x, y, 30, 26, "#232c40");
        }
      }
    }

    // muro de ladrillo tileado encima (textura a juego)
    if (assets.brick.width) {
      const th = 64;
      for (let row = 0; row < 4; row++) {
        drawTiled(assets.brick, 0.7, cam, 210 + row * (th - 8), th, th, 0.35 + row * 0.05);
      }
    }

    // ventanas / antorchas del pack de tiles
    for (let i = 0; i < 14; i++) {
      const worldX = 160 + i * 220;
      const x = Math.floor(worldX - cam * 0.85);
      if (x < -80 || x > W + 80) continue;
      if (assets.window.width && i % 2 === 0) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(assets.window, x - 10, 230, 56, 56);
        softOrb(x + 18, 258, 28, "rgba(126,200,192,0.45)", 0.4 + 0.15 * Math.sin(state.time * 2 + i));
      }
      if (assets.torch.width) {
        const pulse = 0.5 + 0.3 * Math.sin(state.time * 6 + i);
        ctx.drawImage(assets.torch, x + 40, 300, 40, 40);
        softOrb(x + 58, 312, 18, "rgba(255,160,80,0.7)", pulse * 0.55);
      }
    }

    // motas
    for (let i = 0; i < 16; i++) {
      const x = ((i * 97 + state.time * 14 - cam * 0.25) % (W + 40)) - 20;
      const y = 70 + (i * 41) % 280;
      pxFill(x, y, 2, 2, "rgba(158,240,232,0.5)");
    }
  }

  function drawSolids(cam) {
    ctx.imageSmoothingEnabled = false;
    for (const s of state.solids) {
      const x = s.x - cam;
      if (x + s.w < -40 || x > W + 40) continue;
      if (s.kind === "plat") {
        if (assets.plat.width) {
          const tw = 48;
          for (let tx = 0; tx < s.w; tx += tw) {
            const dw = Math.min(tw, s.w - tx);
            ctx.drawImage(assets.plat, 0, 0, assets.plat.width * (dw / tw), assets.plat.height, x + tx, s.y - 6, dw, 28);
          }
        } else {
          pxFill(x, s.y, s.w, s.h, "#2a3448");
          pxFill(x, s.y, s.w, 3, "#7ec8c0");
        }
        softOrb(x + s.w / 2, s.y, 24, "rgba(126,200,192,0.28)", 0.22);
      } else if (s.y >= 400) {
        // Fill the void under the walk line with stacked floor tiles
        pxFill(x, s.y - 4, s.w, H - s.y + 8, "#0a0e16");
        if (assets.floor.width) {
          const tw = 64;
          const th = 48;
          for (let row = 0; row < 4; row++) {
            for (let tx = 0; tx < s.w; tx += tw) {
              const sx = x + tx;
              const sy = s.y - 10 + row * (th - 10);
              if (sx > W + 40 || sx + tw < -40 || sy > H) continue;
              ctx.globalAlpha = row === 0 ? 1 : 0.85;
              ctx.drawImage(assets.floor, sx, sy, tw, th);
            }
          }
          ctx.globalAlpha = 1;
        } else {
          for (let tx = 0; tx < s.w; tx += 32) {
            pxFill(x + tx, s.y, 30, H - s.y, "#1a2230");
            pxFill(x + tx, s.y, 30, 4, "#3a6a58");
          }
        }
        // moss lip
        for (let tx = 0; tx < s.w; tx += 40) {
          const sx = x + tx;
          if (sx > W || sx < -40) continue;
          pxFill(sx + 6, s.y - 5, 16, 4, "#3a6a58");
        }
      }
    }
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawSheetFrame(img, meta, col, row, dx, dy, flip, flash) {
    if (!img.width) return null;
    const fw = meta.fw;
    const fh = meta.fh;
    const dw = fw * meta.scale;
    const dh = fh * meta.scale;
    const sx = Math.min(meta.cols - 1, Math.max(0, col)) * fw;
    const sy = Math.min(meta.rows - 1, Math.max(0, row)) * fh;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (flip) {
      ctx.translate(dx + dw / 2, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, sx, sy, fw, fh, -dw / 2, dy, dw, dh);
      if (flash) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.35;
        ctx.drawImage(img, sx, sy, fw, fh, -dw / 2, dy, dw, dh);
      }
    } else {
      ctx.drawImage(img, sx, sy, fw, fh, dx, dy, dw, dh);
      if (flash) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.35;
        ctx.drawImage(img, sx, sy, fw, fh, dx, dy, dw, dh);
      }
    }
    ctx.restore();
    return { dw, dh };
  }

  function drawPlayer(cam) {
    // Flicker only after real hits (never during spawn grace)
    if (player.invuln > 0 && player.flash > 0 && Math.floor(state.time * 18) % 2 === 0) return;
    const x = player.x - cam;
    const y = player.y;
    const meta = SHEETS.player;
    const flip = shouldFlip(meta, player.facing);

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(x + player.w / 2, y + player.h + 2, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    softOrb(x + player.w / 2, y + 10, 50, "rgba(201,162,39,0.3)", 0.35);

    // Keep facing consistent: walk/idle rows only (attack rows look mirrored)
    let row = 0;
    let col = Math.floor(state.time * 8) % meta.cols;
    if (Math.abs(player.vx) > 20 || player.whipT > 0) {
      row = 3;
      col = Math.floor(state.time * (player.whipT > 0 ? 14 : 10)) % meta.cols;
    }

    const dw = meta.fw * meta.scale;
    const dh = meta.fh * meta.scale;
    const dx = x + player.w / 2 - dw / 2;
    const dy = y + player.h - dh + 4;
    if (assets.player.width) {
      drawSheetFrame(assets.player, meta, col, row, dx, dy, flip, player.flash > 0);
    }

    // soul whip — thick, readable arc in facing direction
    if (player.whipT > 0) {
      const hit = whipHitbox();
      if (hit) {
        const hx = hit.x - cam;
        const startX = player.facing > 0 ? x + player.w : x;
        const endX = player.facing > 0 ? hx + hit.w : hx;
        const midY = y + 4;
        ctx.save();
        ctx.strokeStyle = "rgba(255, 120, 160, 0.35)";
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(startX, y + 18);
        ctx.quadraticCurveTo((startX + endX) / 2, midY - 28, endX, y + 20);
        ctx.stroke();
        ctx.strokeStyle = "rgba(220, 80, 120, 0.95)";
        ctx.lineWidth = 3.5;
        ctx.shadowColor = "#ff6a9a";
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(startX, y + 18);
        ctx.quadraticCurveTo((startX + endX) / 2, midY - 28, endX, y + 20);
        ctx.stroke();
        softOrb(endX, y + 20, 16, "rgba(255,120,160,0.95)", 0.7);
        softOrb((startX + endX) / 2, midY - 18, 10, "rgba(200,80,120,0.7)", 0.45);
        ctx.restore();
      }
    }
  }

  function drawEnemy(e, cam) {
    const x = e.x - cam;
    if (x < -80 || x > W + 80) return;
    const flash = e.hurt > 0;

    if (e.type === "bat") {
      const meta = SHEETS.bat;
      softOrb(x + 10, e.y + 8, 22, "rgba(160,40,60,0.3)", 0.35);
      const col = Math.floor(state.time * 10 + e.t) % meta.cols;
      const row = 0;
      const dw = meta.fw * meta.scale;
      const dh = meta.fh * meta.scale;
      const bob = Math.sin(state.time * 10 + e.t) * 4;
      drawSheetFrame(
        assets.bat,
        meta,
        col,
        row,
        x + e.w / 2 - dw / 2,
        e.y + e.h / 2 - dh / 2 + bob,
        false,
        flash
      );
    } else if (e.type === "skel") {
      const meta = SHEETS.skel;
      softOrb(x + 11, e.y + 16, 28, "rgba(201,162,39,0.2)", 0.25);
      const moving = Math.abs(e.vx || 0) > 5;
      const col = Math.floor(state.time * (moving ? 8 : 5)) % meta.cols;
      const row = moving ? 1 : 0;
      const dw = meta.fw * meta.scale;
      const dh = meta.fh * meta.scale;
      drawSheetFrame(
        assets.skel,
        meta,
        col,
        row,
        x + e.w / 2 - dw / 2,
        e.y + e.h - dh + 6,
        shouldFlip(meta, e.facing),
        flash
      );
    } else if (e.type === "boss") {
      const meta = SHEETS.boss;
      softOrb(x + 18, e.y + 20, 80, e.enraged ? "rgba(200,80,90,0.35)" : "rgba(201,162,39,0.28)", 0.4);
      const col = Math.floor(state.time * 6) % meta.cols;
      const row = e.enraged ? 1 : 0;
      const dw = meta.fw * meta.scale;
      const dh = meta.fh * meta.scale;
      drawSheetFrame(
        assets.boss,
        meta,
        col,
        row,
        x + e.w / 2 - dw / 2,
        e.y + e.h - dh + 10,
        shouldFlip(meta, e.facing),
        flash
      );
      const bw = 72;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      roundRect(x - 14, e.y - 28, bw, 8, 3);
      ctx.fill();
      ctx.fillStyle = e.enraged ? "#c05060" : "#c9a227";
      roundRect(x - 14, e.y - 28, bw * (e.hp / e.maxHp), 8, 3);
      ctx.fill();
      ctx.fillStyle = "#c9a227";
      ctx.font = "600 11px Cinzel, serif";
      ctx.fillText(e.enraged ? "Capataz enfurecido" : "Capataz de Valdrak", x - 14, e.y - 34);
    }

    if (e.type !== "boss" && e.hp < e.maxHp) {
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(x, e.y - 10, e.w, 4);
      ctx.fillStyle = "#c05060";
      ctx.fillRect(x, e.y - 10, e.w * (e.hp / e.maxHp), 4);
    }
  }

  function drawEliasHint(cam) {
    if (!state.decisionDone || state.path !== "mercy" || !state.bossSpawned) return;
    const boss = state.entities.find((e) => e.type === "boss" && !e.dead);
    if (!boss) return;
    const meta = SHEETS.ally;
    const dw = meta.fw * meta.scale;
    const dh = meta.fh * meta.scale;
    const x = boss.x - 90 - cam;
    const y = 420 - dh + 4;
    softOrb(x + dw / 2, y + dh / 2, 36, "rgba(126,200,192,0.3)", 0.35);
    const col = Math.floor(state.time * 7) % meta.cols;
    drawSheetFrame(assets.ally, meta, col, 0, x, y, false, false);
    ctx.fillStyle = "#7ec8c0";
    ctx.font = "600 11px IBM Plex Sans, sans-serif";
    ctx.fillText("Elias", x + 8, y - 6);
  }

  function drawDecisionNpc(cam) {
    if (state.decisionDone) return;
    const t = state.triggers.find((tr) => tr.id === "decision");
    if (!t) return;
    const x = t.x - cam;
    // Capilla marker — stained glow + wounded Elias (ally sprite)
    softOrb(x + 50, 300, 70, "rgba(126,200,192,0.3)", 0.45);
    softOrb(x + 50, 250, 40, "rgba(201,162,39,0.2)", 0.35);
    if (assets.window.width) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(assets.window, x + 10, 220, 72, 72);
    }
    // broken chapel sill
    pxFill(x + 8, 400, 90, 12, "#1a222c");
    pxFill(x + 12, 396, 80, 4, "#2a3840");
    const meta = SHEETS.ally;
    const dw = meta.fw * meta.scale * 0.9;
    const dh = meta.fh * meta.scale * 0.9;
    const ex = x + 20;
    const ey = 420 - dh + 2;
    if (assets.ally.width) {
      // reclined / idle frame
      drawSheetFrame(assets.ally, { ...meta, scale: meta.scale * 0.9 }, 0, 0, ex, ey, false, false);
    }
    ctx.fillStyle = "#7ec8c0";
    ctx.font = "600 13px Cinzel, serif";
    ctx.fillText("Elias — herido", ex + 4, ey - 8);
    ctx.fillStyle = "rgba(192,80,96,0.9)";
    ctx.font = "12px IBM Plex Sans, sans-serif";
    ctx.fillText("Capilla Rota", x + 18, 210);
    if (Math.abs(player.x - t.x) < 160) {
      ctx.fillStyle = "#c9a227";
      ctx.font = "600 14px Cinzel, serif";
      ctx.fillText("Acércate — decisión", x - 4, 190 + Math.sin(state.time * 3) * 3);
    }
  }

  function drawFx(cam) {
    for (const p of state.particles) {
      softOrb(p.x - cam, p.y, Math.max(2, p.size * 2), p.color === "#c9a227" || p.color.includes("c9") ? "rgba(126,200,192,0.9)" : p.color === "#c43c3c" ? "rgba(192,80,96,0.9)" : "rgba(220,230,235,0.9)", Math.max(0, p.life * 1.5));
    }
    for (const f of state.floats) {
      ctx.globalAlpha = Math.max(0, f.t);
      ctx.fillStyle = f.color.includes("7ec8") ? "#7ec8a3" : f.color.includes("c9a") || f.color.includes("c9") ? "#7ec8c0" : "#e8f0f2";
      ctx.font = "600 13px IBM Plex Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(f.text, f.x - cam, f.y);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
    }
    if (state.messageT > 0 && state.message) {
      ctx.fillStyle = "rgba(5,8,12,0.72)";
      roundRect(W / 2 - 240, H - 64, 480, 42, 8);
      ctx.fill();
      ctx.strokeStyle = "rgba(126,200,192,0.35)";
      ctx.stroke();
      ctx.fillStyle = "#d8e0e4";
      ctx.font = "13px IBM Plex Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.message, W / 2, H - 38);
      ctx.textAlign = "left";
    }
  }

  function drawVignette() {
    const vig = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.15, W / 2, H * 0.5, H * 0.78);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
    // floor fog
    const fog = ctx.createLinearGradient(0, H * 0.65, 0, H);
    fog.addColorStop(0, "rgba(10,20,24,0)");
    fog.addColorStop(1, "rgba(5,8,10,0.55)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, W, H);
  }

  function drawTitleBackdrop() {
    const saved = state.cameraX;
    state.cameraX = 420;
    drawParallaxBg(state.cameraX);
    drawSolids(state.cameraX);
    state.cameraX = saved;
    softOrb(W / 2, H * 0.55, 120, "rgba(201,162,39,0.35)", 0.45);
    const meta = SHEETS.player;
    const dw = meta.fw * 1.6;
    const dh = meta.fh * 1.6;
    if (assets.player.width) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        assets.player,
        0,
        0,
        meta.fw,
        meta.fh,
        W / 2 - dw / 2,
        H * 0.42,
        dw,
        dh
      );
    }
    drawVignette();
    ctx.fillStyle = "rgba(201,162,39,0.9)";
    ctx.font = "600 13px Cinzel, serif";
    ctx.textAlign = "center";
    ctx.fillText("ASSETS PIXEL · HALL + TILESET VALDRAK", W / 2, 48);
    ctx.textAlign = "left";
  }

  function renderScene(fullPlay) {
    const cam = state.cameraX;
    drawParallaxBg(cam);
    drawSolids(cam);
    if (fullPlay) drawDecisionNpc(cam);
    for (const e of state.entities) if (!e.dead) drawEnemy(e, cam);
    drawEliasHint(cam);
    if (state.mode !== "title") drawPlayer(cam);
    drawFx(cam);
    drawVignette();
    if (fullPlay) {
      ctx.fillStyle = "rgba(126,200,192,0.55)";
      ctx.font = "600 12px Cinzel, serif";
      const labels = [
        { x: 100, t: "Atrio" },
        { x: 1280, t: "Capilla Rota" },
        { x: 2550, t: "Patio del Capataz" },
      ];
      for (const l of labels) {
        const x = l.x - cam;
        if (x > 0 && x < W - 40) ctx.fillText(l.t, x, 78);
      }
    }
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    }
    ctx.imageSmoothingEnabled = true;
    if (state.mode === "title") {
      drawTitleBackdrop();
      ctx.restore();
      return;
    }
    renderScene(state.mode === "play");
    ctx.restore();
  }

  // Loop
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  // Input
  function unlockAudioOnce() {
    AudioFX.unlock();
  }
  window.addEventListener("keydown", (e) => {
    unlockAudioOnce();
    keys.add(e.key);
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }
    if (e.key === "m" || e.key === "M") {
      AudioFX.toggleMute();
      return;
    }
    if (e.key === "Enter") {
      const btn = panelActions.querySelector("button.choice.primary") || panelActions.querySelector("button");
      if (btn && !overlay.hidden) btn.click();
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key));
  canvas.addEventListener("mousedown", () => {
    unlockAudioOnce();
    mouseDown = true;
    tryWhip();
  });
  window.addEventListener("mouseup", () => {
    mouseDown = false;
  });
  const muteBtn = document.getElementById("mute-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      unlockAudioOnce();
      AudioFX.toggleMute();
    });
  }

  // Touch: tap to whip, simple left/right thirds
  canvas.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      unlockAudioOnce();
      const t = e.changedTouches[0];
      const rect = canvas.getBoundingClientRect();
      const nx = (t.clientX - rect.left) / rect.width;
      const ny = (t.clientY - rect.top) / rect.height;
      if (ny < 0.35) {
        keys.add(" ");
        setTimeout(() => keys.delete(" "), 120);
      } else if (nx < 0.33) {
        keys.add("a");
      } else if (nx > 0.66) {
        keys.add("d");
      } else {
        tryWhip();
      }
    },
    { passive: false }
  );
  canvas.addEventListener(
    "touchend",
    (e) => {
      e.preventDefault();
      keys.delete("a");
      keys.delete("d");
      keys.delete(" ");
    },
    { passive: false }
  );

  showTitle();
  requestAnimationFrame(frame);
})();
