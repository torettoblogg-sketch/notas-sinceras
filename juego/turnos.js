(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const overlay = document.getElementById("overlay");
  const panelTitle = document.getElementById("panel-title");
  const panelBody = document.getElementById("panel-body");
  const panelActions = document.getElementById("panel-actions");
  const partyHud = document.getElementById("party-hud");
  const battleUi = document.getElementById("battle-ui");
  const battleLog = document.getElementById("battle-log");
  const cmdTitle = document.getElementById("cmd-title");
  const cmdList = document.getElementById("cmd-list");

  // ——— Audio (gótico sintetizado) ———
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
      this.musicGain.gain.value = 0.2;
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
    _env(g, t0, a, peak, hold, release) {
      g.gain.cancelScheduledValues(t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak), t0 + a);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.7), t0 + a + hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + hold + release);
    },
    beep(freq, dur, type = "square", vol = 0.18) {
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
      this._env(g, t0, 0.01, vol, dur * 0.35, dur * 0.55);
      o.start(t0);
      o.stop(t0 + dur + 0.08);
    },
    noise(dur, vol = 0.12, band = 1200) {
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
    ui() {
      this.beep(660, 0.05, "square", 0.08);
    },
    confirm() {
      this.beep(520, 0.06, "triangle", 0.1);
      this.beep(780, 0.08, "triangle", 0.08);
    },
    hit() {
      this.beep(200, 0.08, "square", 0.14);
      this.noise(0.07, 0.12, 900);
    },
    hurt() {
      this.beep(120, 0.16, "sawtooth", 0.14);
    },
    magic() {
      [440, 554, 659].forEach((f, i) => setTimeout(() => this.beep(f, 0.1, "sine", 0.1), i * 50));
    },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.beep(f, 0.14, "triangle", 0.12), i * 90));
    },
    lose() {
      [392, 311, 246].forEach((f, i) => setTimeout(() => this.beep(f, 0.25, "sawtooth", 0.12), i * 140));
    },
    decision() {
      [392, 466, 523].forEach((f, i) => setTimeout(() => this.beep(f, 0.18, "triangle", 0.12), i * 100));
    },
    startMusic() {
      if (this.musicStarted || this.muted) return;
      const c = this.ensure();
      if (!c || !this.unlocked) return;
      this.musicStarted = true;
      const t0 = c.currentTime;
      const drone = c.createOscillator();
      const drone2 = c.createOscillator();
      const dg = c.createGain();
      drone.type = "sawtooth";
      drone2.type = "triangle";
      drone.frequency.value = 73.42;
      drone2.frequency.value = 110;
      drone.connect(dg);
      drone2.connect(dg);
      dg.gain.value = 0.32;
      const f = c.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 400;
      dg.connect(f);
      f.connect(this.musicGain);
      drone.start(t0);
      drone2.start(t0);
      this._osc.push(drone, drone2);

      const notes = [146.83, 174.61, 220, 261.63, 220, 174.61];
      let step = 0;
      const tick = () => {
        if (!this.musicStarted || this.muted) return;
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.value = notes[step % notes.length];
        o.connect(g);
        g.connect(this.musicGain);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.11, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.start(t);
        o.stop(t + 0.42);
        step++;
        this._timers.push(setTimeout(tick, state.mode === "battle" ? 340 : 430));
      };
      this._timers.push(setTimeout(tick, 350));
    },
  };

  // ——— Assets ———
  const assets = {
    hall: new Image(),
    player: new Image(),
    ally: new Image(),
    bat: new Image(),
    skel: new Image(),
    boss: new Image(),
  };
  assets.hall.src = "assets/pixel/hall-md.png";
  assets.player.src = "assets/pack/rpg2/player/sheet.png";
  assets.ally.src = "assets/pack/rpg2/ally/sheet.png";
  assets.bat.src = "assets/pack/rpg2/bat/sheet.png";
  assets.skel.src = "assets/pack/rpg2/skel/sheet.png";
  assets.boss.src = "assets/pack/rpg2/boss/sheet.png";

  const SHEETS = {
    player: { fw: 249, fh: 100, cols: 6, rows: 7, scale: 1.05, facesLeft: true },
    ally: { fw: 182, fh: 123, cols: 6, rows: 5, scale: 0.72, facesLeft: false },
    bat: { fw: 112, fh: 93, cols: 6, rows: 5, scale: 0.95, facesLeft: true },
    skel: { fw: 192, fh: 153, cols: 5, rows: 7, scale: 0.7, facesLeft: true },
    boss: { fw: 385, fh: 318, cols: 8, rows: 4, scale: 0.55, facesLeft: true },
  };

  function shouldFlip(meta, facingRight) {
    return meta.facesLeft ? facingRight : !facingRight;
  }

  // ——— State ———
  const state = {
    mode: "title", // title | map | battle | decision | victory | defeat
    time: 0,
    path: null, // mercy | ambition
    node: 0,
    visited: {},
    party: [],
    enemies: [],
    turnQueue: [],
    turnIndex: 0,
    phase: "idle", // idle | menu | target | anim | result
    menu: [],
    menuIndex: 0,
    menuStack: [],
    currentActor: null,
    pendingAction: null,
    floats: [],
    shake: 0,
    flash: 0,
    log: [],
    waiting: false,
  };

  const NODES = [
    {
      id: "atrio",
      name: "Atrio de Valdrak",
      blurb: "Murciélagos custodian el umbral. Un buen lugar para templar el látigo del alma.",
      battle: "atrio",
    },
    {
      id: "capilla",
      name: "Capilla Rota",
      blurb: "Vitrales rotos. Elias yace herido. Aquí se decide el juramento.",
      battle: "capilla",
      decision: true,
    },
    {
      id: "patio",
      name: "Patio del Capataz",
      blurb: "El Capataz espera. Tu juramento marca este duelo.",
      battle: "boss",
    },
  ];

  function makeHero(id, name, sheet) {
    return {
      id,
      name,
      side: "party",
      sheet,
      hp: 0,
      maxHp: 0,
      mp: 0,
      maxMp: 0,
      atk: 0,
      def: 0,
      spd: 0,
      level: 1,
      xp: 0,
      xpToNext: 40,
      defending: false,
      dead: false,
      flash: 0,
      x: 0,
      y: 0,
      facingRight: false,
    };
  }

  function applyHeroStats(h) {
    if (h.id === "cazador") {
      h.maxHp = 100 + h.level * 16;
      h.maxMp = 32 + h.level * 6;
      h.atk = 13 + h.level * 2;
      h.def = 5 + Math.floor(h.level / 2);
      h.spd = 15 + h.level;
    } else {
      h.maxHp = 80 + h.level * 14;
      h.maxMp = 24 + h.level * 5;
      h.atk = 11 + h.level * 2;
      h.def = 6 + Math.floor(h.level / 2);
      h.spd = 12 + h.level;
    }
    if (!h.hp) h.hp = h.maxHp;
    else h.hp = Math.min(h.hp, h.maxHp);
    if (!h.mp && h.mp !== 0) h.mp = h.maxMp;
    else h.mp = Math.min(h.mp, h.maxMp);
  }

  function makeEnemy(type) {
    const table = {
      bat: { name: "Murciélago", sheet: "bat", hp: 24, atk: 7, def: 2, spd: 13, xp: 18, mp: 0 },
      skel: { name: "Esqueleto", sheet: "skel", hp: 42, atk: 11, def: 4, spd: 7, xp: 28, mp: 0 },
      ghost: { name: "Sombra", sheet: "bat", hp: 34, atk: 10, def: 3, spd: 10, xp: 22, mp: 8 },
      boss: {
        name: state.path === "ambition" ? "Capataz Enfurecido" : "Capataz de Valdrak",
        sheet: "boss",
        hp: state.path === "ambition" ? 200 : 150,
        atk: state.path === "ambition" ? 20 : 15,
        def: state.path === "ambition" ? 7 : 5,
        spd: 8,
        xp: 120,
        mp: 20,
      },
    };
    const t = table[type];
    return {
      id: type + "_" + Math.random().toString(36).slice(2, 6),
      type,
      name: t.name,
      side: "enemy",
      sheet: t.sheet,
      hp: t.hp,
      maxHp: t.hp,
      mp: t.mp,
      maxMp: t.mp,
      atk: t.atk,
      def: t.def,
      spd: t.spd,
      xp: t.xp,
      defending: false,
      dead: false,
      flash: 0,
      x: 0,
      y: 0,
      facingRight: true,
    };
  }

  function resetRun() {
    state.path = null;
    state.node = 0;
    state.visited = {};
    const cazador = makeHero("cazador", "Cazador", "player");
    applyHeroStats(cazador);
    cazador.hp = cazador.maxHp;
    cazador.mp = cazador.maxMp;
    state.party = [cazador];
    state.enemies = [];
    state.log = [];
    state.floats = [];
  }

  // ——— UI helpers ———
  function showOverlay(title, body, actions) {
    overlay.hidden = false;
    panelTitle.textContent = title;
    panelBody.textContent = body;
    panelActions.innerHTML = "";
    for (const a of actions) {
      const b = document.createElement("button");
      b.className = "choice" + (a.primary ? " primary" : "") + (a.ghost ? " ghost" : "");
      b.textContent = a.label;
      b.addEventListener("click", () => {
        AudioFX.unlock();
        AudioFX.ui();
        a.onClick();
      });
      panelActions.appendChild(b);
    }
  }

  function hideOverlay() {
    overlay.hidden = true;
    panelActions.innerHTML = "";
  }

  function log(msg) {
    state.log.push(msg);
    if (state.log.length > 5) state.log.shift();
    battleLog.innerHTML = state.log.map((l) => `<div>${l}</div>`).join("");
  }

  function floatText(x, y, text, color) {
    state.floats.push({ x, y, text, color, t: 1.0, vy: -40 });
  }

  function updatePartyHud() {
    if (state.mode !== "battle") {
      partyHud.hidden = true;
      return;
    }
    partyHud.hidden = false;
    partyHud.innerHTML = state.party
      .map((p) => {
        const active = state.currentActor && state.currentActor.id === p.id ? " active" : "";
        const hpR = p.maxHp ? p.hp / p.maxHp : 0;
        const mpR = p.maxMp ? p.mp / p.maxMp : 0;
        return `<div class="party-card${active}">
          <div class="name">${p.name} <span style="color:#5a6a72;font-weight:400">Nv${p.level}</span></div>
          <div class="bars">
            HP ${Math.max(0, Math.ceil(p.hp))}/${p.maxHp}
            <div class="bar hp"><i style="transform:scaleX(${Math.max(0, hpR)})"></i></div>
            MP ${Math.max(0, Math.ceil(p.mp))}/${p.maxMp}
            <div class="bar mp"><i style="transform:scaleX(${Math.max(0, mpR)})"></i></div>
          </div>
        </div>`;
      })
      .join("");
  }

  function setCmds(title, items) {
    state.menu = items;
    state.menuIndex = 0;
    cmdTitle.textContent = title;
    renderCmds();
  }

  function renderCmds() {
    cmdList.innerHTML = "";
    state.menu.forEach((item, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = item.label;
      b.disabled = !!item.disabled;
      if (i === state.menuIndex) b.classList.add("selected");
      b.addEventListener("click", () => {
        state.menuIndex = i;
        chooseMenu();
      });
      cmdList.appendChild(b);
    });
  }

  // ——— Flow ———
  function showTitle() {
    state.mode = "title";
    battleUi.hidden = true;
    partyHud.hidden = true;
    showOverlay(
      "Juramento Nocturno",
      "RPG por turnos · estética Castlevania de Valdrak.\n\nExplora el castillo, pelea al estilo Final Fantasy y decide el destino de Elias. Tu juramento cambia el duelo final.",
      [
        { label: "Nueva partida", primary: true, onClick: startRun },
        {
          label: "Cómo jugar",
          ghost: true,
          onClick: () =>
            showOverlay(
              "Cómo jugar",
              "Mapa: avanza por Atrio → Capilla → Patio.\nCombate: elige comando cada turno.\nTécnicas gastan MP. El Frasco cura.\nEn la Capilla eliges Compasión o Ambición.",
              [{ label: "Volver", primary: true, onClick: showTitle }]
            ),
        },
      ]
    );
  }

  function startRun() {
    AudioFX.unlock();
    AudioFX.confirm();
    resetRun();
    hideOverlay();
    openMap();
  }

  function openMap() {
    state.mode = "map";
    battleUi.hidden = true;
    partyHud.hidden = true;
    const node = NODES[state.node];
    const actions = [];
    if (!state.visited[node.id]) {
      actions.push({
        label: node.decision ? "Entrar a la Capilla" : node.battle === "boss" ? "Desafiar al Capataz" : "Explorar / Combatir",
        primary: true,
        onClick: () => enterNode(node),
      });
    } else if (state.node < NODES.length - 1) {
      actions.push({
        label: "Avanzar al este →",
        primary: true,
        onClick: () => {
          state.node += 1;
          openMap();
        },
      });
    }
    if (state.visited[node.id] && state.node < NODES.length - 1) {
      // already covered
    }
    if (state.visited.patio) {
      actions.length = 0;
      actions.push({ label: "Ver final", primary: true, onClick: showEnding });
    }
    actions.push({ label: "Estado del grupo", ghost: true, onClick: showPartyStatus });
    actions.push({ label: "Menú", ghost: true, onClick: showTitle });

    const pathLabel = state.path === "mercy" ? "Compasión" : state.path === "ambition" ? "Ambición" : "sin juramento";
    const partyLine = state.party.map((p) => `${p.name} Nv${p.level} HP ${Math.ceil(p.hp)}/${p.maxHp}`).join("\n");
    showOverlay(
      node.name,
      `${node.blurb}\n\nJuramento: ${pathLabel}\n\n${partyLine}`,
      actions
    );
  }

  function showPartyStatus() {
    const body = state.party
      .map(
        (p) =>
          `${p.name} — Nv ${p.level}\nHP ${Math.ceil(p.hp)}/${p.maxHp} · MP ${Math.ceil(p.mp)}/${p.maxMp}\nATQ ${p.atk} · DEF ${p.def} · VEL ${p.spd} · XP ${p.xp}/${p.xpToNext}`
      )
      .join("\n\n");
    showOverlay("Grupo", body, [{ label: "Volver al mapa", primary: true, onClick: openMap }]);
  }

  function enterNode(node) {
    state.visited[node.id] = true;
    if (node.decision) {
      openDecision();
      return;
    }
    startBattle(node.battle);
  }

  function openDecision() {
    state.mode = "decision";
    AudioFX.decision();
    showOverlay(
      "La Capilla Rota",
      "Elias, caballero del pacto, yace bajo un vitral. Su pecho guarda un Sello de Sangre.\n\nPuedes gastar tu Frasco para salvarlo… o tomar el sello y ganar poder.",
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
    const cazador = state.party[0];
    if (path === "mercy") {
      AudioFX.magic();
      const elias = makeHero("elias", "Elias", "ally");
      elias.level = Math.max(1, cazador.level);
      applyHeroStats(elias);
      elias.hp = elias.maxHp;
      elias.mp = elias.maxMp;
      state.party.push(elias);
      // frasco gastado: cura menor al grupo omitida; se pierde objeto
      cazador._noFlask = true;
      showOverlay(
        "Compasión",
        "Elias se alza. Peleará a tu lado contra el Capataz.\nPerdiste el Frasco de vitalidad.",
        [
          {
            label: "Continuar al este",
            primary: true,
            onClick: () => {
              state.node = 2;
              openMap();
            },
          },
        ]
      );
    } else {
      AudioFX.hit();
      cazador.atk += 3;
      cazador.maxHp += 20;
      cazador.hp = Math.min(cazador.hp + 20, cazador.maxHp);
      cazador.bloodSeal = true;
      showOverlay(
        "Ambición",
        "El Sello late en tu mano. +3 ATQ y +20 PV máx.\nEl Capataz sentirá tu traición… y se enfurecerá.",
        [
          {
            label: "Continuar al este",
            primary: true,
            onClick: () => {
              state.node = 2;
              openMap();
            },
          },
        ]
      );
    }
  }

  function startBattle(kind) {
    state.mode = "battle";
    state.phase = "idle";
    state.floats = [];
    state.log = [];
    hideOverlay();
    battleUi.hidden = false;

    let foes = [];
    if (kind === "atrio") foes = [makeEnemy("bat"), makeEnemy("bat"), makeEnemy("skel")];
    else if (kind === "capilla") foes = [makeEnemy("skel"), makeEnemy("ghost"), makeEnemy("skel")];
    else foes = [makeEnemy("boss")];

    state.enemies = foes;
    layoutActors();
    state.party.forEach((p) => {
      p.defending = false;
      p.dead = p.hp <= 0;
    });

    log(kind === "boss" ? "¡El Capataz bloquea el patio!" : "¡Enemigos emergen de la sombra!");
    buildTurnQueue();
    updatePartyHud();
    nextTurn();
  }

  function layoutActors() {
    // enemies left, party right (FF classic)
    state.enemies.forEach((e, i) => {
      const n = state.enemies.length;
      e.x = 140 + (i % 2) * 70;
      e.y = 160 + i * (n === 1 ? 0 : 90);
      if (n === 1) {
        e.x = 180;
        e.y = 200;
      }
      e.facingRight = true;
    });
    state.party.forEach((p, i) => {
      p.x = 680;
      p.y = 170 + i * 110;
      p.facingRight = false;
    });
  }

  function living(side) {
    return (side === "party" ? state.party : state.enemies).filter((a) => !a.dead && a.hp > 0);
  }

  function buildTurnQueue() {
    const all = [...living("party"), ...living("enemy")];
    all.sort((a, b) => b.spd - a.spd + (Math.random() - 0.5));
    state.turnQueue = all.map((a) => a.id);
    state.turnIndex = 0;
  }

  function actorById(id) {
    return state.party.find((p) => p.id === id) || state.enemies.find((e) => e.id === id);
  }

  function nextTurn() {
    if (checkBattleEnd()) return;

    // rebuild if empty
    if (state.turnIndex >= state.turnQueue.length) {
      buildTurnQueue();
    }

    // skip dead
    let guard = 0;
    while (guard++ < 20) {
      if (state.turnIndex >= state.turnQueue.length) buildTurnQueue();
      const actor = actorById(state.turnQueue[state.turnIndex]);
      state.turnIndex++;
      if (!actor || actor.dead || actor.hp <= 0) continue;
      state.currentActor = actor;
      actor.defending = false;
      updatePartyHud();
      if (actor.side === "party") openHeroMenu(actor);
      else enemyAct(actor);
      return;
    }
  }

  function openHeroMenu(actor) {
    state.phase = "menu";
    state.menuStack = [];
    const flaskDisabled = actor.id !== "cazador" || actor._noFlask || actor._flaskUsed;
    setCmds(`${actor.name}`, [
      { label: "Atacar", action: "attack" },
      { label: "Técnicas", action: "skills" },
      {
        label: actor.id === "cazador" ? "Objetos" : "Objetos (—)",
        action: "items",
        disabled: actor.id !== "cazador",
      },
      { label: "Defender", action: "defend" },
    ]);
    // stash flask flag on actor via closure items
    actor._flaskDisabled = flaskDisabled;
  }

  function openSkills(actor) {
    state.menuStack.push("root");
    const skills =
      actor.id === "elias"
        ? [
            { label: `Tajo de pacto (6 MP)`, action: "skill", skill: "pact", mp: 6 },
            { label: `Guardia santa (5 MP)`, action: "skill", skill: "guard", mp: 5 },
          ]
        : [
            { label: `Látigo del alma (5 MP)`, action: "skill", skill: "whip", mp: 5 },
            { label: `Crescent blood (8 MP)`, action: "skill", skill: "crescent", mp: 8 },
            { label: `Juramento oscuro (10 MP)`, action: "skill", skill: "oath", mp: 10, disabled: !actor.bloodSeal },
          ];
    skills.forEach((s) => {
      if (actor.mp < s.mp) s.disabled = true;
      s.label = s.label + (actor.mp < s.mp ? "  [sin MP]" : "");
    });
    setCmds(`Técnicas — ${actor.name}`, [
      ...skills,
      { label: "← Atrás", action: "back" },
    ]);
  }

  function openItems(actor) {
    state.menuStack.push("root");
    setCmds("Objetos", [
      {
        label: actor._flaskUsed || actor._noFlask ? "Frasco (agotado)" : "Frasco de vitalidad",
        action: "item",
        item: "flask",
        disabled: !!(actor._flaskUsed || actor._noFlask),
      },
      { label: "← Atrás", action: "back" },
    ]);
  }

  function openTargets(action) {
    state.phase = "target";
    state.pendingAction = action;
    const foes = living("enemy");
    setCmds("Objetivo", [
      ...foes.map((e) => ({ label: e.name, action: "target", targetId: e.id })),
      { label: "← Atrás", action: "back" },
    ]);
  }

  function chooseMenu() {
    const item = state.menu[state.menuIndex];
    if (!item || item.disabled) return;
    AudioFX.ui();
    const actor = state.currentActor;
    if (item.action === "back") {
      openHeroMenu(actor);
      return;
    }
    if (item.action === "attack") {
      openTargets({ type: "attack" });
      return;
    }
    if (item.action === "skills") {
      openSkills(actor);
      return;
    }
    if (item.action === "items") {
      openItems(actor);
      return;
    }
    if (item.action === "defend") {
      resolveAction(actor, { type: "defend" }, null);
      return;
    }
    if (item.action === "skill") {
      if (item.skill === "guard") {
        resolveAction(actor, { type: "skill", skill: "guard", mp: item.mp }, null);
        return;
      }
      openTargets({ type: "skill", skill: item.skill, mp: item.mp });
      return;
    }
    if (item.action === "item") {
      resolveAction(actor, { type: "item", item: item.item }, actor);
      return;
    }
    if (item.action === "target") {
      const target = actorById(item.targetId);
      resolveAction(actor, state.pendingAction, target);
    }
  }

  function dmgFormula(atk, def, power, defending) {
    const base = Math.max(1, Math.floor(atk * power - def * 0.65 + (Math.random() * 4 - 1)));
    return defending ? Math.max(1, Math.floor(base * 0.5)) : base;
  }

  function resolveAction(actor, action, target) {
    state.phase = "anim";
    setCmds("…", []);

    if (action.type === "defend") {
      actor.defending = true;
      log(`${actor.name} se pone en guardia.`);
      AudioFX.ui();
      afterAction();
      return;
    }

    if (action.type === "item" && action.item === "flask") {
      const heal = 55;
      actor.hp = Math.min(actor.maxHp, actor.hp + heal);
      actor._flaskUsed = true;
      floatText(actor.x + 40, actor.y, `+${heal}`, "#7ec8a3");
      log(`${actor.name} bebe el Frasco (+${heal} PV).`);
      AudioFX.magic();
      afterAction();
      return;
    }

    if (action.type === "skill" && action.skill === "guard") {
      if (actor.mp < action.mp) {
        log("MP insuficiente.");
        openHeroMenu(actor);
        return;
      }
      actor.mp -= action.mp;
      actor.defending = true;
      actor._guardBuff = true;
      log(`${actor.name} invoca Guardia santa.`);
      AudioFX.magic();
      afterAction();
      return;
    }

    if (!target || target.dead) {
      openHeroMenu(actor);
      return;
    }

    if (action.type === "skill" && actor.mp < (action.mp || 0)) {
      log("MP insuficiente.");
      openHeroMenu(actor);
      return;
    }

    if (action.type === "skill") actor.mp -= action.mp || 0;

    let power = 1;
    let label = "Atacar";
    if (action.type === "skill") {
      AudioFX.magic();
      if (action.skill === "whip") {
        power = 1.45;
        label = "Látigo del alma";
      }
      if (action.skill === "crescent") {
        power = 1.85;
        label = "Crescent blood";
      }
      if (action.skill === "oath") {
        power = 2.3;
        label = "Juramento oscuro";
      }
      if (action.skill === "pact") {
        power = 1.55;
        label = "Tajo de pacto";
      }
    } else {
      AudioFX.hit();
    }

    // lunge anim via flash
    actor.flash = 0.2;
    const dmg = dmgFormula(actor.atk, target.def, power, target.defending || target._guardBuff);
    target.hp -= dmg;
    target.flash = 0.25;
    state.shake = 0.18;
    floatText(target.x + 30, target.y + 20, `-${dmg}`, "#e8dcc8");
    log(`${actor.name} usa ${label} → ${target.name} (-${dmg})`);

    if (target.hp <= 0) {
      target.hp = 0;
      target.dead = true;
      log(`${target.name} cae.`);
      AudioFX.hit();
    }

    // crescent hits all lightly
    if (action.type === "skill" && action.skill === "crescent") {
      for (const e of living("enemy")) {
        if (e.id === target.id) continue;
        const splash = Math.max(1, Math.floor(dmg * 0.35));
        e.hp -= splash;
        e.flash = 0.2;
        floatText(e.x + 20, e.y + 10, `-${splash}`, "#c05060");
        if (e.hp <= 0) {
          e.hp = 0;
          e.dead = true;
          log(`${e.name} cae.`);
        }
      }
    }

    updatePartyHud();
    afterAction();
  }

  function afterAction() {
    state.waiting = true;
    setTimeout(() => {
      state.waiting = false;
      if (checkBattleEnd()) return;
      nextTurn();
    }, 550);
  }

  function enemyAct(actor) {
    state.phase = "anim";
    setCmds("Enemigo", []);
    const targets = living("party");
    if (!targets.length) {
      checkBattleEnd();
      return;
    }
    // focus lowest hp sometimes
    targets.sort((a, b) => a.hp - b.hp);
    const target = Math.random() < 0.55 ? targets[0] : targets[Math.floor(Math.random() * targets.length)];

    let power = 1;
    let label = "golpe";
    if (actor.type === "boss" && Math.random() < 0.4) {
      power = 1.5;
      label = "Embate del patio";
      AudioFX.noise(0.12, 0.15, 400);
    } else if (actor.type === "ghost" && actor.mp >= 4 && Math.random() < 0.5) {
      actor.mp -= 4;
      power = 1.35;
      label = "Toque espectral";
      AudioFX.magic();
    } else {
      AudioFX.hurt();
    }

    const def = target.defending || target._guardBuff;
    const dmg = dmgFormula(actor.atk, target.def, power, def);
    if (target._guardBuff) target._guardBuff = false;
    target.hp -= dmg;
    target.flash = 0.3;
    state.shake = 0.2;
    floatText(target.x + 20, target.y, `-${dmg}`, "#c05060");
    log(`${actor.name} · ${label} → ${target.name} (-${dmg})`);
    if (target.hp <= 0) {
      target.hp = 0;
      target.dead = true;
      log(`${target.name} cae…`);
    }
    updatePartyHud();
    afterAction();
  }

  function checkBattleEnd() {
    const partyAlive = living("party").length > 0;
    const enemyAlive = living("enemy").length > 0;
    if (partyAlive && enemyAlive) return false;

    if (!partyAlive) {
      state.mode = "defeat";
      battleUi.hidden = true;
      AudioFX.lose();
      showOverlay(
        "Derrota",
        "La noche de Valdrak te consume.\n\nPuedes jurar de nuevo e intentar otro camino.",
        [
          { label: "Reintentar", primary: true, onClick: startRun },
          { label: "Menú", ghost: true, onClick: showTitle },
        ]
      );
      return true;
    }

    // victory
    const xpGain = state.enemies.reduce((s, e) => s + e.xp, 0);
    gainXp(xpGain);
    AudioFX.win();
    const isBoss = state.enemies.some((e) => e.type === "boss");
    if (isBoss) {
      state.mode = "victory";
      battleUi.hidden = true;
      showEnding();
      return true;
    }

    state.mode = "map";
    battleUi.hidden = true;
    // heal a bit after battle
    state.party.forEach((p) => {
      if (!p.dead) {
        p.hp = Math.min(p.maxHp, p.hp + 12);
        p.mp = Math.min(p.maxMp, p.mp + 4);
      } else {
        // soft revive ally at 1 hp after non-boss? keep dead for drama — revive with 30%
        p.dead = false;
        p.hp = Math.floor(p.maxHp * 0.3);
      }
    });
    showOverlay(
      "Victoria",
      `Los enemigos se disipan.\n+${xpGain} XP\n\nEl corredor sigue hacia el este.`,
      [
        {
          label: "Seguir",
          primary: true,
          onClick: () => {
            if (state.node < NODES.length - 1) state.node += 1;
            openMap();
          },
        },
      ]
    );
    return true;
  }

  function gainXp(amount) {
    for (const p of state.party) {
      if (p.dead && p.hp <= 0) continue;
      p.xp += amount;
      while (p.xp >= p.xpToNext) {
        p.xp -= p.xpToNext;
        p.level += 1;
        p.xpToNext = 30 + p.level * 18;
        applyHeroStats(p);
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        log(`${p.name} sube a nivel ${p.level}!`);
      }
    }
  }

  function showEnding() {
    state.mode = "victory";
    battleUi.hidden = true;
    const ending =
      state.path === "mercy"
        ? "Elias abre la puerta del patio. Valdrak tiembla, pero no está vencido.\nTu compasión te dejó un aliado — y una deuda."
        : state.path === "ambition"
          ? "El Sello de Sangre se calma. El Capataz cae, pero el castillo susurra tu nombre con hambre.\nGanaste poder. Perdiste un hermano de pacto."
          : "Cruzaste Valdrak sin juramento. El castillo recuerda a los indecisos.";
    const p = state.party[0];
    showOverlay(
      "Fin de la noche",
      `${ending}\n\n${state.party.map((h) => `${h.name} Nv${h.level}`).join(" · ")}\nATQ ${p.atk} · DEF ${p.def}`,
      [
        { label: "Otra run", primary: true, onClick: startRun },
        { label: "Menú", ghost: true, onClick: showTitle },
      ]
    );
  }

  // ——— Render ———
  function drawBg() {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#0b1020";
    ctx.fillRect(0, 0, W, H);
    if (assets.hall.width) {
      ctx.globalAlpha = 0.9;
      ctx.drawImage(assets.hall, -40, -10, W * 1.08, H * 0.95);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(5,8,18,0.28)";
      ctx.fillRect(0, 0, W, H);
    }
    // floor band
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(0, 400, W, H - 400);
    // vignette
    const vig = ctx.createRadialGradient(W / 2, H * 0.4, 80, W / 2, H * 0.5, 420);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function drawSheet(img, meta, col, row, dx, dy, flip, flash) {
    if (!img.width) return;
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
  }

  function drawActor(a) {
    if (a.dead && a.hp <= 0) {
      // faint silhouette
      ctx.globalAlpha = 0.25;
    }
    const meta = SHEETS[a.sheet];
    const img = assets[a.sheet === "player" ? "player" : a.sheet];
    const col = Math.floor(state.time * (a.side === "enemy" ? 6 : 5) + (a.x || 0) * 0.01) % meta.cols;
    const row = a.side === "enemy" && a.type === "boss" && state.path === "ambition" ? 1 : 0;
    const dw = meta.fw * meta.scale;
    const dh = meta.fh * meta.scale;
    const dx = a.x;
    const dy = a.y;
    const flip = shouldFlip(meta, a.facingRight);
    // shadow
    ctx.globalAlpha = a.dead ? 0.15 : 0.4;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.ellipse(dx + dw / 2, dy + dh - 4, dw * 0.28, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = a.dead && a.hp <= 0 ? 0.3 : 1;
    drawSheet(img, meta, col, row, dx, dy, flip, a.flash > 0);
    ctx.globalAlpha = 1;

    if (state.mode === "battle" && !a.dead) {
      // tiny HP bar for enemies
      if (a.side === "enemy") {
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.fillRect(dx + 10, dy - 12, 64, 6);
        ctx.fillStyle = "#c05060";
        ctx.fillRect(dx + 10, dy - 12, 64 * (a.hp / a.maxHp), 6);
        ctx.fillStyle = "#c9a227";
        ctx.font = "600 11px Cinzel, serif";
        ctx.fillText(a.name, dx + 10, dy - 16);
      }
      if (state.currentActor && state.currentActor.id === a.id) {
        ctx.fillStyle = "#c9a227";
        ctx.beginPath();
        ctx.moveTo(dx + dw / 2 - 6, dy - 8);
        ctx.lineTo(dx + dw / 2 + 6, dy - 8);
        ctx.lineTo(dx + dw / 2, dy);
        ctx.fill();
      }
    }
  }

  function drawMapScene() {
    drawBg();
    // node markers
    const labels = ["Atrio", "Capilla", "Patio"];
    for (let i = 0; i < 3; i++) {
      const x = 180 + i * 240;
      const y = 280;
      const active = i === state.node;
      ctx.fillStyle = active ? "rgba(201,162,39,0.35)" : "rgba(20,30,40,0.7)";
      ctx.fillRect(x - 50, y - 30, 140, 70);
      ctx.strokeStyle = active ? "#c9a227" : "rgba(126,200,192,0.35)";
      ctx.strokeRect(x - 50, y - 30, 140, 70);
      ctx.fillStyle = active ? "#c9a227" : "#7ec8c0";
      ctx.font = "600 16px Cinzel, serif";
      ctx.fillText(labels[i], x - 20, y + 8);
      if (state.visited[NODES[i].id]) {
        ctx.fillStyle = "#7ec8a3";
        ctx.font = "12px IBM Plex Sans, sans-serif";
        ctx.fillText("✓", x + 70, y - 12);
      }
      if (i < 2) {
        ctx.strokeStyle = "rgba(126,200,192,0.4)";
        ctx.beginPath();
        ctx.moveTo(x + 95, y + 5);
        ctx.lineTo(x + 185, y + 5);
        ctx.stroke();
      }
    }
    // party preview
    const p = state.party[0];
    if (p) {
      p.x = 700;
      p.y = 160;
      p.facingRight = false;
      drawActor(p);
    }
    ctx.fillStyle = "rgba(201,162,39,0.85)";
    ctx.font = "600 13px Cinzel, serif";
    ctx.fillText("MAPA DE VALDRAK — elige en el panel", 40, 48);
  }

  function drawBattle() {
    drawBg();
    for (const e of state.enemies) drawActor(e);
    for (const p of state.party) drawActor(p);

    for (const f of state.floats) {
      ctx.globalAlpha = Math.max(0, f.t);
      ctx.fillStyle = f.color;
      ctx.font = "700 18px Cinzel, serif";
      ctx.textAlign = "center";
      ctx.fillText(f.text, f.x, f.y);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
    }
  }

  function drawTitle() {
    drawBg();
    const meta = SHEETS.player;
    if (assets.player.width) {
      drawSheet(assets.player, { ...meta, scale: 1.6 }, 0, 0, W / 2 - 200, 160, true, false);
    }
    if (assets.skel.width) {
      drawSheet(assets.skel, { ...SHEETS.skel, scale: 0.85 }, 0, 0, 80, 200, false, false);
    }
    ctx.fillStyle = "rgba(201,162,39,0.9)";
    ctx.font = "600 13px Cinzel, serif";
    ctx.textAlign = "center";
    ctx.fillText("RPG POR TURNOS · ESTÉTICA CASTLEVANIA", W / 2, 48);
    ctx.textAlign = "left";
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5);
    }
    if (state.mode === "title" || state.mode === "decision" || state.mode === "victory" || state.mode === "defeat") {
      if (state.mode === "title") drawTitle();
      else drawBg();
    } else if (state.mode === "map") {
      // map drawn under overlay — still paint
      drawMapScene();
    } else if (state.mode === "battle") {
      drawBattle();
    }
    ctx.restore();
  }

  function update(dt) {
    state.time += dt;
    if (state.shake > 0) state.shake -= dt;
    for (const a of [...state.party, ...state.enemies]) {
      if (a.flash > 0) a.flash -= dt;
    }
    for (const f of state.floats) {
      f.t -= dt;
      f.y += f.vy * dt;
    }
    state.floats = state.floats.filter((f) => f.t > 0);
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  // Input
  function unlock() {
    AudioFX.unlock();
  }

  window.addEventListener("keydown", (e) => {
    unlock();
    if (e.key === "m" || e.key === "M") {
      AudioFX.toggleMute();
      return;
    }
    if (state.mode === "battle" && (state.phase === "menu" || state.phase === "target")) {
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        state.menuIndex = (state.menuIndex + 1) % Math.max(1, state.menu.length);
        renderCmds();
        AudioFX.ui();
      } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        state.menuIndex = (state.menuIndex - 1 + state.menu.length) % Math.max(1, state.menu.length);
        renderCmds();
        AudioFX.ui();
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        chooseMenu();
      } else if (e.key === "Escape" || e.key === "Backspace") {
        if (state.currentActor && state.phase === "target") openHeroMenu(state.currentActor);
        else if (state.currentActor) openHeroMenu(state.currentActor);
      }
    }
    if (e.key === "Enter" && !overlay.hidden) {
      const btn = panelActions.querySelector("button.choice.primary") || panelActions.querySelector("button");
      if (btn) btn.click();
    }
  });

  document.getElementById("mute-btn")?.addEventListener("click", () => {
    unlock();
    AudioFX.toggleMute();
  });
  canvas.addEventListener("pointerdown", (ev) => {
    unlock();
    if (state.mode !== "battle" || state.phase !== "target" || !state.pendingAction) return;
    const rect = canvas.getBoundingClientRect();
    const sx = (ev.clientX - rect.left) * (W / rect.width);
    const sy = (ev.clientY - rect.top) * (H / rect.height);
    for (const e of living("enemy")) {
      const meta = SHEETS[e.sheet];
      const dw = meta.fw * meta.scale;
      const dh = meta.fh * meta.scale;
      if (sx >= e.x && sx <= e.x + dw && sy >= e.y && sy <= e.y + dh) {
        resolveAction(state.currentActor, state.pendingAction, e);
        return;
      }
    }
  });

  // debug hook for tests
  window.__JN = state;

  showTitle();
  requestAnimationFrame(frame);
})();
