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
      "Vertical slice Castlevania con rol.\n\nExplora el corredor del Castillo de Valdrak, gana experiencia y decide el destino del caballero Elias. Tu juramento cambia el duelo final.",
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

  // ——— Drawing ———
  function drawBackground() {
    const cam = state.cameraX;
    // sky
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1a0c14");
    g.addColorStop(0.55, "#2a121c");
    g.addColorStop(1, "#0c0709");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // moon
    ctx.fillStyle = "#e8dcc8";
    ctx.beginPath();
    ctx.arc(720 - cam * 0.05, 90, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2a121c";
    ctx.beginPath();
    ctx.arc(732 - cam * 0.05, 82, 28, 0, Math.PI * 2);
    ctx.fill();

    // distant towers (parallax)
    for (let i = 0; i < 8; i++) {
      const x = i * 420 - (cam * 0.25) % 420;
      ctx.fillStyle = "#12080d";
      ctx.fillRect(x, 140, 70, 300);
      ctx.fillRect(x + 18, 100, 34, 50);
      ctx.fillStyle = "#3a1520";
      ctx.fillRect(x + 28, 160, 12, 22);
      ctx.fillRect(x + 28, 210, 12, 22);
    }

    // mid fog
    ctx.fillStyle = "rgba(80,40,50,0.15)";
    ctx.fillRect(0, 300, W, 80);

    // chapel silhouette near decision
    const chapelX = 1260 - cam;
    if (chapelX > -200 && chapelX < W + 50) {
      ctx.fillStyle = "#1c0e14";
      ctx.fillRect(chapelX, 250, 160, 170);
      ctx.beginPath();
      ctx.moveTo(chapelX - 10, 250);
      ctx.lineTo(chapelX + 80, 180);
      ctx.lineTo(chapelX + 170, 250);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#5a2030";
      ctx.fillRect(chapelX + 60, 300, 40, 120);
      // stained glass
      ctx.fillStyle = "rgba(120,40,80,0.55)";
      ctx.fillRect(chapelX + 30, 270, 22, 40);
      ctx.fillRect(chapelX + 108, 270, 22, 40);
    }

    // boss gate
    const gateX = 2480 - cam;
    if (gateX > -100 && gateX < W) {
      ctx.fillStyle = "#140a10";
      ctx.fillRect(gateX, 200, 40, 220);
      ctx.fillRect(gateX + 200, 200, 40, 220);
      ctx.fillStyle = "#3a1520";
      ctx.fillRect(gateX + 10, 240, 20, 40);
      ctx.fillRect(gateX + 210, 240, 20, 40);
    }
  }

  function drawSolids() {
    const cam = state.cameraX;
    for (const s of state.solids) {
      const x = s.x - cam;
      if (x + s.w < 0 || x > W) continue;
      if (s.kind === "plat") {
        ctx.fillStyle = "#3a2a28";
        ctx.fillRect(x, s.y, s.w, s.h);
        ctx.fillStyle = "#6a4a3a";
        ctx.fillRect(x, s.y, s.w, 4);
      } else if (s.y >= 400) {
        // ground strip
        ctx.fillStyle = "#1a1014";
        ctx.fillRect(x, s.y, s.w, s.h);
        ctx.fillStyle = "#2e1c22";
        ctx.fillRect(x, s.y, s.w, 12);
        // tiles
        ctx.strokeStyle = "rgba(0,0,0,0.35)";
        for (let tx = 0; tx < s.w; tx += 32) {
          ctx.strokeRect(x + tx, s.y, 32, 12);
        }
        // blood moss
        ctx.fillStyle = "#4a1520";
        for (let tx = 0; tx < s.w; tx += 64) {
          ctx.fillRect(x + tx + 8, s.y - 4, 18, 4);
        }
      }
    }

    // candles every so often
    for (let i = 0; i < 20; i++) {
      const cx = 160 + i * 150 - cam;
      if (cx < -20 || cx > W) continue;
      ctx.fillStyle = "#2a1a18";
      ctx.fillRect(cx, 390, 4, 30);
      const flicker = 0.7 + Math.sin(state.time * 8 + i) * 0.3;
      ctx.fillStyle = `rgba(255,180,80,${0.35 * flicker})`;
      ctx.beginPath();
      ctx.arc(cx + 2, 386, 10 * flicker, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffcc66";
      ctx.beginPath();
      ctx.arc(cx + 2, 388, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPlayer() {
    const cam = state.cameraX;
    const x = player.x - cam;
    const y = player.y;
    if (player.invuln > 0 && Math.floor(state.time * 20) % 2 === 0) return;

    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + player.w / 2, y + player.h + 2, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // body
    ctx.fillStyle = player.flash > 0 ? "#fff" : "#2a3040";
    ctx.fillRect(x + 4, y + 10, 14, 20);
    // cape
    ctx.fillStyle = "#6b1a24";
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 12);
    ctx.lineTo(x + (player.facing > 0 ? -4 : 26), y + 34);
    ctx.lineTo(x + 16, y + 30);
    ctx.closePath();
    ctx.fill();
    // head
    ctx.fillStyle = "#e0c8a8";
    ctx.fillRect(x + 6, y + 2, 10, 10);
    // hair
    ctx.fillStyle = "#1a1014";
    ctx.fillRect(x + 5, y, 12, 4);

    // whip
    if (player.whipT > 0) {
      const hit = whipHitbox();
      if (hit) {
        const hx = hit.x - cam;
        ctx.strokeStyle = "#c9a227";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + (player.facing > 0 ? player.w : 0), y + 16);
        ctx.quadraticCurveTo(
          hx + hit.w * 0.5,
          y + 4,
          player.facing > 0 ? hx + hit.w : hx,
          y + 18
        );
        ctx.stroke();
        ctx.fillStyle = "#e8dcc8";
        ctx.fillRect(
          player.facing > 0 ? hx + hit.w - 6 : hx,
          y + 14,
          6,
          8
        );
      }
    } else {
      // idle whip coil
      ctx.strokeStyle = "#8a7030";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + (player.facing > 0 ? 20 : 2), y + 22, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawEnemy(e) {
    const cam = state.cameraX;
    const x = e.x - cam;
    if (x + e.w < -40 || x > W + 40) return;
    const flash = e.hurt > 0;

    if (e.type === "bat") {
      ctx.fillStyle = flash ? "#fff" : "#4a3a55";
      ctx.beginPath();
      ctx.ellipse(x + 10, e.y + 8, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      const wing = Math.sin(state.time * 12 + e.t) * 8;
      ctx.beginPath();
      ctx.moveTo(x + 4, e.y + 8);
      ctx.lineTo(x - 8, e.y + 8 - wing);
      ctx.lineTo(x + 4, e.y + 12);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 16, e.y + 8);
      ctx.lineTo(x + 28, e.y + 8 - wing);
      ctx.lineTo(x + 16, e.y + 12);
      ctx.fill();
      ctx.fillStyle = "#c43c3c";
      ctx.fillRect(x + 8, e.y + 6, 2, 2);
      ctx.fillRect(x + 12, e.y + 6, 2, 2);
    } else if (e.type === "skel") {
      ctx.fillStyle = flash ? "#fff" : "#d8d0c0";
      ctx.fillRect(x + 5, e.y + 8, 12, 18);
      ctx.fillRect(x + 6, e.y, 10, 10);
      ctx.fillStyle = "#1a1014";
      ctx.fillRect(x + 8, e.y + 3, 2, 3);
      ctx.fillRect(x + 12, e.y + 3, 2, 3);
      ctx.fillStyle = flash ? "#fff" : "#a09080";
      ctx.fillRect(x + (e.facing > 0 ? 16 : -4), e.y + 14, 10, 3);
    } else if (e.type === "boss") {
      ctx.fillStyle = flash ? "#fff" : e.enraged ? "#4a1020" : "#2a2030";
      ctx.fillRect(x + 4, e.y + 12, 28, 36);
      ctx.fillStyle = flash ? "#fff" : "#3a2a20";
      ctx.fillRect(x + 8, e.y, 20, 16);
      // horns
      ctx.fillStyle = "#c9a227";
      ctx.fillRect(x + 6, e.y - 8, 4, 12);
      ctx.fillRect(x + 26, e.y - 8, 4, 12);
      ctx.fillStyle = e.enraged ? "#ff4455" : "#c43c3c";
      ctx.fillRect(x + 12, e.y + 6, 3, 3);
      ctx.fillRect(x + 20, e.y + 6, 3, 3);
      // HP bar
      const bw = 48;
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(x - 6, e.y - 18, bw, 6);
      ctx.fillStyle = "#c43c3c";
      ctx.fillRect(x - 6, e.y - 18, bw * (e.hp / e.maxHp), 6);
      ctx.strokeStyle = "#c9a227";
      ctx.strokeRect(x - 6, e.y - 18, bw, 6);
      ctx.fillStyle = "#c9a227";
      ctx.font = "10px Cinzel, serif";
      ctx.fillText(e.enraged ? "Capataz enfurecido" : "Capataz de Valdrak", x - 10, e.y - 22);
    }

    // small hp for normal enemies when hurt
    if (e.type !== "boss" && e.hp < e.maxHp) {
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(x, e.y - 8, e.w, 4);
      ctx.fillStyle = "#c43c3c";
      ctx.fillRect(x, e.y - 8, e.w * (e.hp / e.maxHp), 4);
    }
  }

  function drawEliasHint() {
    if (!state.decisionDone || state.path !== "mercy") return;
    // wounded then later standing near boss
    const cam = state.cameraX;
    if (!state.bossSpawned) {
      // empty chapel body already used
      return;
    }
    const boss = state.entities.find((e) => e.type === "boss" && !e.dead);
    if (!boss) return;
    const x = boss.x - 70 - cam;
    const y = 420 - 36;
    ctx.fillStyle = "#3a4050";
    ctx.fillRect(x + 4, y + 10, 14, 20);
    ctx.fillStyle = "#e0c8a8";
    ctx.fillRect(x + 6, y + 2, 10, 10);
    ctx.fillStyle = "#c9a227";
    ctx.fillRect(x + 16, y + 14, 12, 3);
    ctx.fillStyle = "#7ec8a3";
    ctx.font = "11px IBM Plex Sans, sans-serif";
    ctx.fillText("Elias", x, y - 6);
  }

  function drawDecisionNpc() {
    if (state.decisionDone) return;
    const t = state.triggers.find((tr) => tr.id === "decision");
    if (!t) return;
    const cam = state.cameraX;
    const x = t.x - cam;
    // Elias on floor
    ctx.fillStyle = "#3a4050";
    ctx.fillRect(x + 20, 400, 28, 12);
    ctx.fillStyle = "#e0c8a8";
    ctx.fillRect(x + 40, 396, 10, 8);
    ctx.fillStyle = "#c43c3c";
    ctx.fillRect(x + 28, 402, 8, 3);
    // prompt
    if (Math.abs(player.x - t.x) < 140) {
      ctx.fillStyle = "#c9a227";
      ctx.font = "13px Cinzel, serif";
      ctx.fillText("Acércate — decisión", x - 10, 360 + Math.sin(state.time * 3) * 3);
    }
  }

  function drawFx() {
    const cam = state.cameraX;
    for (const p of state.particles) {
      ctx.globalAlpha = Math.max(0, p.life * 2);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - cam, p.y, p.size, p.size);
      ctx.globalAlpha = 1;
    }
    for (const f of state.floats) {
      ctx.globalAlpha = Math.max(0, f.t);
      ctx.fillStyle = f.color;
      ctx.font = "12px IBM Plex Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(f.text, f.x - cam, f.y);
      ctx.textAlign = "left";
      ctx.globalAlpha = 1;
    }

    if (state.messageT > 0 && state.message) {
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(W / 2 - 220, H - 56, 440, 36);
      ctx.strokeStyle = "rgba(201,162,39,0.4)";
      ctx.strokeRect(W / 2 - 220, H - 56, 440, 36);
      ctx.fillStyle = "#e8dcc8";
      ctx.font = "13px IBM Plex Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.message, W / 2, H - 33);
      ctx.textAlign = "left";
    }
  }

  function drawTitleBackdrop() {
    drawBackground();
    // decorative ground
    ctx.fillStyle = "#1a1014";
    ctx.fillRect(0, 420, W, 120);
    ctx.fillStyle = "#2e1c22";
    ctx.fillRect(0, 420, W, 12);
    // silhouette hunter
    ctx.fillStyle = "#1a1018";
    ctx.fillRect(W / 2 - 20, 360, 24, 50);
    ctx.fillRect(W / 2 - 16, 348, 16, 14);
    ctx.strokeStyle = "#c9a227";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 + 4, 375);
    ctx.quadraticCurveTo(W / 2 + 50, 350, W / 2 + 80, 378);
    ctx.stroke();
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    }

    if (state.mode === "title" || state.mode === "defeat" || state.mode === "victory" || state.mode === "decision") {
      if (state.mode === "title") drawTitleBackdrop();
      else {
        drawBackground();
        drawSolids();
        for (const e of state.entities) if (!e.dead) drawEnemy(e);
        drawPlayer();
        drawEliasHint();
        drawFx();
      }
      ctx.restore();
      return;
    }

    drawBackground();
    drawSolids();
    drawDecisionNpc();
    for (const e of state.entities) if (!e.dead) drawEnemy(e);
    drawEliasHint();
    drawPlayer();
    drawFx();

    // zone labels
    ctx.fillStyle = "rgba(201,162,39,0.55)";
    ctx.font = "11px Cinzel, serif";
    const labels = [
      { x: 100, t: "Atrio" },
      { x: 1280, t: "Capilla Rota" },
      { x: 2550, t: "Patio del Capataz" },
    ];
    for (const l of labels) {
      const x = l.x - state.cameraX;
      if (x > 0 && x < W) ctx.fillText(l.t, x, 70);
    }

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
