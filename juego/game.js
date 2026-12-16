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
  const WHIP_RANGE = 58;
  const INVULN = 0.7;

  const keys = new Set();
  let mouseDown = false;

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
      burst(player.x + player.w / 2, player.y + 10, "#c9a227", 14);
    }
    updateHud();
  }

  function toast(text) {
    state.message = text;
    state.messageT = 2.8;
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
        vx: -40 - Math.random() * 30,
        damage: 8, dead: false, hurt: 0,
      };
    }
    if (type === "skel") {
      return {
        type, x, y, w: 22, h: 36,
        hp: 22, maxHp: 22, xp: 20,
        vx: -55, facing: -1, damage: 12,
        dead: false, hurt: 0, attackCd: 0,
      };
    }
    // boss
    return {
      type: "boss", x, y, w: 36, h: 52,
      hp: state.path === "ambition" ? 160 : 110,
      maxHp: state.path === "ambition" ? 160 : 110,
      xp: 80, vx: 0, facing: -1,
      damage: state.path === "ambition" ? 22 : 16,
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
    state.entities.push(makeEnemy("bat", 360, 250));
    state.entities.push(makeEnemy("bat", 520, 220));
    state.entities.push(makeEnemy("skel", 820, groundY - 36));
    state.entities.push(makeEnemy("bat", 980, 240));
    state.entities.push(makeEnemy("skel", 1220, groundY - 36));
    state.entities.push(makeEnemy("bat", 1500, 230));
    state.entities.push(makeEnemy("skel", 1850, groundY - 36));
    state.entities.push(makeEnemy("bat", 2050, 260));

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
    resetPlayerCombat();
    buildLevel();
    state.mode = "play";
    state.time = 0;
    player.invuln = 1.4; // brief grace so the atrio is readable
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
      "Vertical slice con atmósfera tipo Hollow Knight (arte propio, no assets oficiales).\n\nExplora Valdrak, gana experiencia y decide el destino de Elias. Tu juramento cambia el duelo final.",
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
      toast("Elias se retira a curarse. Te cubrirá contra el Capataz.");
      floatText(player.x + 20, player.y - 10, "Aliado ganado", "#7ec8a3");
    } else {
      player.bloodSeal = true;
      player.hasVial = true;
      player.atk += 0; // seal bonus applied in damage calc
      toast("El Sello late en tu mano. Algo en el castillo se enfurece.");
      floatText(player.x + 20, player.y - 10, "+2 ATQ (Sello)", "#c43c3c");
      burst(player.x + 11, player.y + 10, "#c43c3c", 16);
    }
    updateHud();
  }

  function damagePlayer(amount, fromX) {
    if (player.invuln > 0 || state.mode !== "play") return;
    const reduced = Math.max(1, amount - player.def * 2);
    player.hp -= reduced;
    player.invuln = INVULN;
    player.flash = 0.2;
    player.vx = fromX < player.x ? 180 : -180;
    player.vy = -220;
    state.shake = 0.25;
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
  }

  function defeat() {
    state.mode = "defeat";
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
    }

    player.vy += GRAVITY * dt;
    moveActor(player, dt);

    if (player.whipT > 0) player.whipT -= dt;
    if (player.whipCd > 0) player.whipCd -= dt;
    if (player.invuln > 0) player.invuln -= dt;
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
          e.vx = player.facing * 120;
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
        const aggro = Math.abs(dx) < 160;
        if (aggro) e.facing = dx >= 0 ? 1 : -1;
        else if (!e.patrolDir) e.patrolDir = e.facing || -1;
        const dir = aggro ? e.facing : e.patrolDir;
        const speed = aggro ? 50 : 28;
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

      // Contact damage
      if (!e.dead && rectsOverlap(player, e) && player.invuln <= 0) {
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
  const assets = {
    bg: new Image(),
    knight: new Image(),
    boss: new Image(),
    bat: new Image(),
    skel: new Image(),
  };
  assets.bg.src = "assets/valdrak_cavern_bg.jpg";
  assets.knight.src = "assets/valdrak_knight.jpg";
  assets.boss.src = "assets/valdrak_boss.jpg";
  assets.bat.src = "assets/valdrak_bat.jpg";
  assets.skel.src = "assets/valdrak_skel.jpg";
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

  function drawParallaxBg(cam) {
    ctx.fillStyle = "#05060a";
    ctx.fillRect(0, 0, W, H);
    if (assets.bg.width) {
      const layers = [
        { z: 0.12, a: 0.45, s: 1.08, y: -30 },
        { z: 0.35, a: 0.7, s: 1.14, y: -10 },
        { z: 0.7, a: 1, s: 1.2, y: 0 },
      ];
      for (const L of layers) {
        const dw = W * L.s;
        const dh = H * L.s;
        const ox = -cam * L.z;
        ctx.save();
        ctx.globalAlpha = L.a;
        // tile-ish cover
        const img = assets.bg;
        const ir = img.width / img.height;
        const tr = dw / dh;
        let sw = img.width, sh = img.height, sx = 0, sy = 0;
        if (ir > tr) { sw = img.height * tr; sx = (img.width - sw) / 2; }
        else { sh = img.width / tr; sy = (img.height - sh) / 2; }
        ctx.drawImage(img, sx, sy, sw, sh, ox - (dw - W) * 0.3, L.y - (dh - H) / 2, dw, dh);
        ctx.restore();
      }
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#0a1218");
      g.addColorStop(1, "#05060a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // ambient soul shafts
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const shaftX = 520 + Math.sin(state.time * 0.35) * 60 - cam * 0.05;
    const shaft = ctx.createLinearGradient(shaftX, 0, shaftX - 100, H);
    shaft.addColorStop(0, "rgba(126,200,192,0.10)");
    shaft.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = shaft;
    ctx.beginPath();
    ctx.moveTo(shaftX - 40, 0);
    ctx.lineTo(shaftX + 100, 0);
    ctx.lineTo(shaftX + 20, H);
    ctx.lineTo(shaftX - 160, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // floating motes
    for (let i = 0; i < 24; i++) {
      const x = ((i * 97 + state.time * 12 - cam * 0.2) % (W + 40)) - 20;
      const y = 40 + (i * 37) % 280;
      softOrb(x, y, 3 + (i % 3), "rgba(158,240,232,0.9)", 0.25 + (i % 4) * 0.08);
    }
  }

  function drawSolids(cam) {
    for (const s of state.solids) {
      const x = s.x - cam;
      if (x + s.w < -40 || x > W + 40) continue;
      if (s.kind === "plat") {
        ctx.fillStyle = "rgba(40,55,65,0.92)";
        roundRect(x, s.y, s.w, s.h, 4);
        ctx.fill();
        ctx.fillStyle = "rgba(126,200,192,0.35)";
        ctx.fillRect(x + 4, s.y + 2, s.w - 8, 2);
        softOrb(x + s.w / 2, s.y, 30, "rgba(126,200,192,0.25)", 0.2);
      } else if (s.y >= 400) {
        // soft ground band
        const g = ctx.createLinearGradient(0, s.y - 8, 0, H);
        g.addColorStop(0, "rgba(30,42,50,0)");
        g.addColorStop(0.08, "rgba(28,40,48,0.95)");
        g.addColorStop(0.25, "#121820");
        g.addColorStop(1, "#05060a");
        ctx.fillStyle = g;
        ctx.fillRect(x, s.y - 8, s.w, H - s.y + 8);
        // moss/teal edge
        ctx.fillStyle = "rgba(90,140,130,0.35)";
        for (let tx = 0; tx < s.w; tx += 48) {
          ctx.fillRect(x + tx + 8, s.y - 3, 18, 3);
        }
      }
    }

    // lanterns
    for (let i = 0; i < 18; i++) {
      const lx = 180 + i * 160 - cam;
      if (lx < -20 || lx > W + 20) continue;
      ctx.fillStyle = "#1a2228";
      ctx.fillRect(lx, 390, 3, 28);
      const pulse = 0.55 + Math.sin(state.time * 3 + i) * 0.25;
      softOrb(lx + 1.5, 386, 16, "rgba(158,240,232,0.85)", pulse * 0.55);
      ctx.fillStyle = `rgba(200,255,245,${0.7 * pulse})`;
      ctx.beginPath();
      ctx.arc(lx + 1.5, 388, 2.5, 0, Math.PI * 2);
      ctx.fill();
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

  function drawPlayer(cam) {
    // Only flicker when actually hurt, not during start grace
    if (player.invuln > 0 && player.invuln < INVULN && Math.floor(state.time * 20) % 2 === 0) return;
    const x = player.x - cam;
    const y = player.y;
    const flip = player.facing < 0;
    const spr = keyedSprite(assets.knight);

    // soft shadow + warm rim so dark armor reads on dark halls
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(x + player.w / 2, y + player.h + 2, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    softOrb(x + player.w / 2, y + 8, 70, "rgba(180,60,80,0.45)", 0.45);
    softOrb(x + player.w / 2, y + 16, 40, "rgba(201,162,39,0.35)", 0.35);

    if (spr) {
      const h = 110;
      const w = h * (spr.width / spr.height);
      ctx.save();
      if (flip) {
        ctx.translate(x + player.w / 2, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(spr, -w / 2, y - 58, w, h);
      } else {
        ctx.drawImage(spr, x + player.w / 2 - w / 2, y - 58, w, h);
      }
      if (player.flash > 0) {
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.4;
        if (flip) ctx.drawImage(spr, -w / 2, y - 58, w, h);
        else ctx.drawImage(spr, x + player.w / 2 - w / 2, y - 58, w, h);
      }
      ctx.restore();
    } else {
      // fallback soft knight
      ctx.fillStyle = player.flash > 0 ? "#fff" : "#141820";
      ctx.beginPath();
      ctx.ellipse(x + 11, y + 22, 10, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e8f0f2";
      ctx.beginPath();
      ctx.arc(x + 11, y + 8, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0a0c10";
      ctx.fillRect(x + 8, y + 6, 2, 3);
      ctx.fillRect(x + 13, y + 6, 2, 3);
    }

    // soul whip
    if (player.whipT > 0) {
      const hit = whipHitbox();
      if (hit) {
        const hx = hit.x - cam;
        ctx.save();
        ctx.strokeStyle = "rgba(158,240,232,0.95)";
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#7ec8c0";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        const startX = flip ? x : x + player.w;
        const endX = flip ? hx : hx + hit.w;
        ctx.moveTo(startX, y + 16);
        ctx.quadraticCurveTo((startX + endX) / 2, y - 10, endX, y + 18);
        ctx.stroke();
        softOrb(endX, y + 18, 14, "rgba(158,240,232,0.9)", 0.6);
        ctx.restore();
      }
    }
  }

  function drawEnemy(e, cam) {
    const x = e.x - cam;
    if (x < -80 || x > W + 80) return;
    const flash = e.hurt > 0;

    if (e.type === "bat") {
      const spr = keyedSprite(assets.bat);
      softOrb(x + 10, e.y + 8, 22, "rgba(160,40,60,0.35)", 0.4);
      if (spr) {
        const bob = Math.sin(state.time * 10 + e.t) * 4;
        const h = 48;
        const w = h * (spr.width / spr.height);
        ctx.save();
        ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 18 + bob, w, h);
        if (flash) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.35;
          ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 18 + bob, w, h);
        }
        ctx.restore();
      } else {
        const wing = Math.sin(state.time * 14 + e.t) * 10;
        ctx.fillStyle = flash ? "#fff" : "#4a6070";
        ctx.beginPath();
        ctx.ellipse(x + 10, e.y + 8, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 2, e.y + 8);
        ctx.quadraticCurveTo(x - 12, e.y + 8 - wing, x + 2, e.y + 14);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 18, e.y + 8);
        ctx.quadraticCurveTo(x + 32, e.y + 8 - wing, x + 18, e.y + 14);
        ctx.fill();
      }
    } else if (e.type === "skel") {
      const spr = keyedSprite(assets.skel);
      softOrb(x + 11, e.y + 16, 28, "rgba(126,200,192,0.22)", 0.3);
      if (spr) {
        const h = 72;
        const w = h * (spr.width / spr.height);
        ctx.save();
        if (e.facing < 0) {
          ctx.translate(x + e.w / 2, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(spr, -w / 2, e.y - 28, w, h);
        } else {
          ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 28, w, h);
        }
        if (flash) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.35;
          if (e.facing < 0) ctx.drawImage(spr, -w / 2, e.y - 28, w, h);
          else ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 28, w, h);
        }
        ctx.restore();
      } else {
        ctx.fillStyle = flash ? "#fff" : "#8a989e";
        roundRect(x + 4, e.y + 10, 14, 22, 4);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 11, e.y + 8, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (e.type === "boss") {
      const spr = keyedSprite(assets.boss);
      softOrb(x + 18, e.y + 20, 70, e.enraged ? "rgba(200,80,90,0.35)" : "rgba(126,200,192,0.3)", 0.4);
      if (spr) {
        const h = 140;
        const w = h * (spr.width / spr.height);
        ctx.save();
        if (e.facing < 0) {
          ctx.translate(x + e.w / 2, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(spr, -w / 2, e.y - 50, w, h);
        } else {
          ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 50, w, h);
        }
        if (flash) {
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 0.35;
          if (e.facing < 0) ctx.drawImage(spr, -w / 2, e.y - 50, w, h);
          else ctx.drawImage(spr, x + e.w / 2 - w / 2, e.y - 50, w, h);
        }
        ctx.restore();
      } else {
        ctx.fillStyle = flash ? "#fff" : e.enraged ? "#503040" : "#243038";
        roundRect(x, e.y, e.w, e.h, 6);
        ctx.fill();
      }
      // HP bar
      const bw = 64;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      roundRect(x - 10, e.y - 28, bw, 8, 3);
      ctx.fill();
      ctx.fillStyle = e.enraged ? "#c05060" : "#7ec8c0";
      roundRect(x - 10, e.y - 28, bw * (e.hp / e.maxHp), 8, 3);
      ctx.fill();
      ctx.fillStyle = "#7ec8c0";
      ctx.font = "600 11px Cinzel, serif";
      ctx.fillText(e.enraged ? "Capataz enfurecido" : "Capataz de Valdrak", x - 10, e.y - 34);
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
    const x = boss.x - 80 - cam;
    const y = 420 - 40;
    softOrb(x + 12, y + 10, 28, "rgba(126,200,192,0.3)", 0.35);
    ctx.fillStyle = "#1a222a";
    roundRect(x + 4, y + 10, 16, 24, 4);
    ctx.fill();
    ctx.fillStyle = "#e8f0f2";
    ctx.beginPath();
    ctx.arc(x + 12, y + 8, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7ec8c0";
    ctx.font = "600 11px IBM Plex Sans, sans-serif";
    ctx.fillText("Elias", x, y - 6);
  }

  function drawDecisionNpc(cam) {
    if (state.decisionDone) return;
    const t = state.triggers.find((tr) => tr.id === "decision");
    if (!t) return;
    const x = t.x - cam;
    softOrb(x + 40, 380, 50, "rgba(126,200,192,0.25)", 0.4);
    ctx.fillStyle = "#1a222a";
    ctx.fillRect(x + 20, 400, 34, 14);
    ctx.fillStyle = "#e8f0f2";
    ctx.beginPath();
    ctx.arc(x + 48, 402, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c05060";
    ctx.fillRect(x + 30, 404, 10, 3);
    if (Math.abs(player.x - t.x) < 140) {
      ctx.fillStyle = "#7ec8c0";
      ctx.font = "600 14px Cinzel, serif";
      ctx.fillText("Acércate — decisión", x - 10, 360 + Math.sin(state.time * 3) * 3);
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
    // knight center
    const spr = keyedSprite(assets.knight);
    if (spr) {
      const h = 220;
      const w = h * (spr.width / spr.height);
      softOrb(W / 2, H * 0.55, 120, "rgba(126,200,192,0.35)", 0.45);
      ctx.drawImage(spr, W / 2 - w / 2, H * 0.38, w, h);
    }
    drawVignette();
    ctx.fillStyle = "rgba(126,200,192,0.85)";
    ctx.font = "600 13px Cinzel, serif";
    ctx.textAlign = "center";
    ctx.fillText("INDIE · ATMÓSFERA CONTEMPORÁNEA", W / 2, 48);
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
  window.addEventListener("keydown", (e) => {
    keys.add(e.key);
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }
    if (e.key === "Enter") {
      const btn = panelActions.querySelector("button.choice.primary") || panelActions.querySelector("button");
      if (btn && !overlay.hidden) btn.click();
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key));
  canvas.addEventListener("mousedown", () => {
    mouseDown = true;
    tryWhip();
  });
  window.addEventListener("mouseup", () => {
    mouseDown = false;
  });

  // Touch: tap to whip, simple left/right thirds
  canvas.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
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
