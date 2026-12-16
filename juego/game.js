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

  // ——— 16-bit look: low-res buffer (320×180) → nearest-neighbor upscale ———
  const SCALE = 3;
  const VW = W / SCALE;
  const VH = H / SCALE;
  const low = document.createElement("canvas");
  low.width = VW;
  low.height = VH;
  const g = low.getContext("2d");
  g.imageSmoothingEnabled = false;

  // Hollow Knight–inspired palette (original art, not Team Cherry assets)
  const PAL = {
    void: "#05060a",
    sky0: "#0a0e14",
    sky1: "#101820",
    sky2: "#162028",
    brick: "#1e2830",
    brickDk: "#12181e",
    brickLt: "#2e3a44",
    mortar: "#0c1014",
    stone: "#2a343c",
    stoneLt: "#3e4c56",
    gold: "#7ec8c0", // soul teal
    goldDk: "#3a7a74",
    blood: "#c05060",
    bloodDk: "#602030",
    bone: "#d8e0e4",
    boneDk: "#8a989e",
    cape: "#141820",
    armor: "#1a222a",
    skin: "#c8d0d4",
    hair: "#0a0c10",
    bat: "#4a6070",
    batDk: "#2a3844",
    boss: "#243038",
    bossRage: "#503040",
    moss: "#2a4840",
    candle: "#a8e8e0",
    white: "#eef4f6",
    black: "#000000",
    glow: "#9ef0e8",
    fog: "#1a2830",
  };

  function camX() {
    return Math.floor(state.cameraX / SCALE) * SCALE;
  }

  function sx(worldX) {
    return Math.floor((worldX - camX()) / SCALE);
  }

  function sy(worldY) {
    return Math.floor(worldY / SCALE);
  }

  function px(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x | 0, y | 0, Math.max(1, w | 0), Math.max(1, h | 0));
  }

  /** rows of chars → pixels. . transparent, letters map to palette keys via map */
  function blitSprite(ox, oy, rows, map, flip) {
    const h = rows.length;
    const w = rows[0].length;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const ch = rows[y][flip ? w - 1 - x : x];
        if (ch === "." || ch === " ") continue;
        const c = map[ch];
        if (c) px(ox + x, oy + y, 1, 1, c);
      }
    }
  }

  // Small horned knight + cloak (original silhouette, HK mood)
  const SPR_HUNTER = [
    "...h..h...",
    "...hhhh...",
    "..hooooh..",
    "..h.ww.h..",
    "...hhhh...",
    "..cccccc..",
    ".cc.aa.cc.",
    "cc..aa..cc",
    "c...aa...c",
    "....aa....",
    "....a.a...",
    "....b.b...",
    "...bb.bb..",
  ];
  const MAP_HUNTER = {
    h: PAL.hair, o: PAL.black, w: PAL.white, c: PAL.cape, a: PAL.armor, b: PAL.brickDk,
  };

  const SPR_BAT_A = [
    "bb...bb",
    ".bbGbb.",
    "..bGb..",
    "...w...",
  ];
  const SPR_BAT_B = [
    ".b...b.",
    "bb.G.bb",
    ".bbGbb.",
    "...w...",
  ];
  const MAP_BAT = { b: PAL.batDk, G: PAL.bat, w: PAL.glow };

  // Crawling husk / bug warrior
  const SPR_SKEL = [
    "..gggg..",
    ".g.ww.g.",
    "..gggg..",
    "...aa...",
    ".aaaaaa.",
    "a..aa..a",
    "...aa...",
    "..a..a..",
    "..a..a..",
    ".aa..aa.",
  ];
  const MAP_SKEL = { g: PAL.boneDk, w: PAL.glow, a: PAL.stone };

  const SPR_BOSS = [
    ".g....g.",
    ".ggwwgg.",
    "..bbbb..",
    ".b.ww.b.",
    ".bbbbbb.",
    "..b..b..",
    ".BBBBBB.",
    ".B.BB.B.",
    ".B.BB.B.",
    "..B..B..",
    "..B..B..",
    ".BB..BB.",
  ];
  const MAP_BOSS = {
    g: PAL.goldDk, b: PAL.boss, B: PAL.brickLt, w: PAL.glow,
  };
  const MAP_BOSS_RAGE = {
    g: PAL.blood, b: PAL.bossRage, B: PAL.bloodDk, w: PAL.white,
  };

  const SPR_ELIAS = [
    "...hh...",
    "..hooh..",
    "..hweh..",
    "...hh...",
    "..aaaa..",
    "...a.a..",
    "...b.b..",
  ];
  const MAP_ELIAS = { h: PAL.hair, o: PAL.black, w: PAL.white, e: PAL.glow, a: PAL.stone, b: PAL.brickDk };

  function drawBackground() {
    // Deep cavern bands
    px(0, 0, VW, 40, PAL.sky0);
    px(0, 40, VW, 36, PAL.sky1);
    px(0, 76, VW, 40, PAL.sky2);
    px(0, 116, VW, VH - 116, PAL.void);

    // floating soul motes
    for (let i = 0; i < 22; i++) {
      const x = (i * 41 + Math.floor(state.time * 8 + camX() * 0.01)) % VW;
      const y = 8 + (i * 17) % 90;
      if ((i + Math.floor(state.time * 3)) % 5 !== 0) px(x, y, 1, 1, i % 3 ? PAL.goldDk : PAL.glow);
    }

    // distant cavern pillars
    const scroll = Math.floor((camX() * 0.18) / SCALE);
    for (let i = -1; i < 9; i++) {
      const x = i * 44 - (scroll % 44);
      px(x + 10, 30, 14, 110, PAL.brickDk);
      px(x + 12, 22, 10, 10, PAL.brick);
      // teal vein
      px(x + 15, 50, 2, 18, PAL.goldDk);
      px(x + 15, 80, 2, 12, PAL.moss);
    }

    // soft fog band
    for (let x = 0; x < VW; x += 4) {
      if ((x / 4 + Math.floor(state.time)) % 3 !== 0) px(x, 108, 3, 6, PAL.fog);
    }

    // mid stone wall
    px(0, 100, VW, 22, PAL.brickDk);
    for (let x = 0; x < VW; x += 10) {
      px(x, 100, 9, 10, PAL.brick);
      px(x + 2, 103, 2, 2, PAL.brickLt);
      px(x, 110, 9, 10, PAL.stone);
      if ((x / 10) % 4 === 0) px(x + 3, 106, 2, 8, PAL.goldDk);
    }

    // chapel → ruined shrine with soul glow
    const chapel = sx(1260);
    if (chapel > -60 && chapel < VW + 10) {
      px(chapel, 78, 52, 62, PAL.brickDk);
      for (let i = 0; i < 14; i++) {
        px(chapel + 26 - i * 2, 64 + i, 4 + i * 4, 1, PAL.brick);
      }
      px(chapel + 22, 95, 10, 45, PAL.mortar);
      px(chapel + 8, 86, 6, 12, PAL.goldDk);
      px(chapel + 38, 86, 6, 12, PAL.goldDk);
      px(chapel + 9, 88, 4, 4, PAL.glow);
      px(chapel + 39, 88, 4, 4, PAL.glow);
      // floating mote above shrine
      px(chapel + 25, 72 + (Math.sin(state.time * 2) > 0 ? 0 : 1), 2, 2, PAL.glow);
    }

    // boss gate — black gates with soul lanterns
    const gate = sx(2480);
    if (gate > -80 && gate < VW) {
      px(gate, 70, 12, 70, PAL.brickDk);
      px(gate + 66, 70, 12, 70, PAL.brickDk);
      px(gate + 2, 82, 8, 14, PAL.goldDk);
      px(gate + 68, 82, 8, 14, PAL.goldDk);
      px(gate + 4, 86, 4, 4, PAL.glow);
      px(gate + 70, 86, 4, 4, PAL.glow);
      px(gate + 14, 100, 50, 4, PAL.moss);
    }

    // vignette sides
    px(0, 0, 6, VH, PAL.black);
    px(VW - 6, 0, 6, VH, PAL.black);
  }

  function drawGroundTile(x, y) {
    px(x, y, 8, 3, PAL.stoneLt);
    px(x, y + 3, 8, 5, PAL.stone);
    px(x, y + 1, 8, 1, PAL.mortar);
    px(x + 1, y + 4, 2, 2, PAL.brickLt);
    px(x, y + 8, 8, 8, PAL.brickDk);
    px(x + 2, y + 10, 3, 2, PAL.mortar);
    px(x, y + 16, 8, VH - (y + 16), PAL.void);
    if (((x / 8) | 0) % 3 === 0) px(x + 2, y - 1, 3, 1, PAL.moss);
    if (((x / 8) | 0) % 5 === 0) px(x + 3, y + 2, 1, 3, PAL.goldDk);
  }

  function drawSolids() {
    for (const s of state.solids) {
      const x = sx(s.x);
      const y = sy(s.y);
      const w = Math.ceil(s.w / SCALE);
      if (x + w < 0 || x > VW) continue;
      if (s.kind === "plat") {
        px(x, y, w, 2, PAL.stoneLt);
        px(x, y + 2, w, 3, PAL.brick);
        px(x, y + 1, w, 1, PAL.mortar);
      } else if (s.y >= 400) {
        for (let tx = -8; tx < w + 8; tx += 8) drawGroundTile(x + tx, y);
      }
    }

    // pixel candles
    for (let i = 0; i < 20; i++) {
      const cx = sx(160 + i * 150);
      if (cx < -4 || cx > VW) continue;
      px(cx, 128, 1, 10, PAL.brickDk);
      const on = Math.sin(state.time * 10 + i) > -0.2;
      if (on) {
        px(cx - 1, 126, 3, 3, PAL.goldDk);
        px(cx, 125, 1, 1, PAL.glow);
      }
    }
  }

  function drawPlayer() {
    if (player.invuln > 0 && Math.floor(state.time * 18) % 2 === 0) return;
    const x = sx(player.x) - 1;
    const y = sy(player.y) - 2;
    const flip = player.facing < 0;
    const map = player.flash > 0
      ? { h: PAL.white, s: PAL.white, o: PAL.black, c: PAL.white, a: PAL.white, b: PAL.white }
      : MAP_HUNTER;
    // shadow
    px(x + 2, y + 12, 6, 1, PAL.black);
    blitSprite(x, y, SPR_HUNTER, map, flip);

    if (player.whipT > 0) {
      const hit = whipHitbox();
      if (hit) {
        const hx = sx(hit.x);
        const hy = sy(hit.y) + 2;
        const len = Math.max(2, Math.floor(hit.w / SCALE));
        const startX = flip ? x + 1 : x + 9;
        for (let i = 0; i < len; i++) {
          const yy = hy + ((i % 3) === 1 ? -1 : 0);
          px(flip ? startX - i : startX + i, yy, 1, 1, i % 2 ? PAL.glow : PAL.gold);
        }
        px(flip ? hx : hx + len - 1, hy - 1, 2, 3, PAL.white);
      }
    } else {
      px(flip ? x : x + 9, y + 7, 2, 2, PAL.goldDk);
    }
  }

  function drawEnemy(e) {
    const x = sx(e.x);
    const y = sy(e.y);
    if (x < -20 || x > VW + 10) return;
    const flash = e.hurt > 0;

    if (e.type === "bat") {
      const flap = Math.sin(state.time * 14 + e.t) > 0;
      const map = flash ? { b: PAL.white, B: PAL.white, r: PAL.blood } : MAP_BAT;
      blitSprite(x, y, flap ? SPR_BAT_A : SPR_BAT_B, map, false);
    } else if (e.type === "skel") {
      const map = flash ? { w: PAL.white } : MAP_SKEL;
      blitSprite(x, y - 1, SPR_SKEL, map, e.facing < 0);
      // bone sword
      px(e.facing > 0 ? x + 7 : x - 2, y + 4, 4, 1, flash ? PAL.white : PAL.boneDk);
    } else if (e.type === "boss") {
      const map = flash
        ? { g: PAL.white, b: PAL.white, B: PAL.white, r: PAL.blood }
        : e.enraged
          ? MAP_BOSS_RAGE
          : MAP_BOSS;
      blitSprite(x - 1, y - 4, SPR_BOSS, map, e.facing < 0);
      // HP bar
      const bw = 18;
      px(x - 2, y - 8, bw, 2, PAL.black);
      px(x - 2, y - 8, Math.max(1, Math.floor(bw * (e.hp / e.maxHp))), 2, PAL.blood);
      px(x - 2, y - 9, bw, 1, PAL.goldDk);
      g.fillStyle = PAL.gold;
      g.font = "5px monospace";
      g.fillText(e.enraged ? "CAPATAZ!!" : "CAPATAZ", x - 2, y - 10);
    }

    if (e.type !== "boss" && e.hp < e.maxHp) {
      const bw = 8;
      px(x, y - 3, bw, 1, PAL.black);
      px(x, y - 3, Math.max(1, Math.floor(bw * (e.hp / e.maxHp))), 1, PAL.blood);
    }
  }

  function drawEliasHint() {
    if (!state.decisionDone || state.path !== "mercy" || !state.bossSpawned) return;
    const boss = state.entities.find((e) => e.type === "boss" && !e.dead);
    if (!boss) return;
    const x = sx(boss.x - 70);
    const y = sy(420 - 36);
    blitSprite(x, y, SPR_ELIAS, MAP_ELIAS, false);
    g.fillStyle = PAL.gold;
    g.font = "5px monospace";
    g.fillText("ELIAS", x, y - 2);
  }

  function drawDecisionNpc() {
    if (state.decisionDone) return;
    const t = state.triggers.find((tr) => tr.id === "decision");
    if (!t) return;
    const x = sx(t.x);
    // wounded Elias on floor
    px(x + 6, 136, 10, 3, PAL.armor);
    px(x + 14, 134, 4, 3, PAL.skin);
    px(x + 8, 137, 3, 1, PAL.blood);
    if (Math.abs(player.x - t.x) < 140) {
      g.fillStyle = PAL.gold;
      g.font = "6px monospace";
      const bob = Math.floor(Math.sin(state.time * 4) * 1);
      g.fillText("! DECISION", x - 4, 118 + bob);
    }
  }

  function drawFx() {
    for (const p of state.particles) {
      const x = sx(p.x);
      const y = sy(p.y);
      px(x, y, 1, 1, p.color === "#c9a227" ? PAL.gold : p.color === "#c43c3c" ? PAL.blood : PAL.bone);
    }
    g.textAlign = "center";
    g.font = "6px monospace";
    for (const f of state.floats) {
      g.globalAlpha = Math.max(0, Math.min(1, f.t));
      g.fillStyle = f.color.includes("7ec8") ? "#60c090" : f.color.includes("c9a") ? PAL.gold : PAL.bone;
      g.fillText(f.text, sx(f.x), sy(f.y));
      g.globalAlpha = 1;
    }
    g.textAlign = "left";

    if (state.messageT > 0 && state.message) {
      px(20, VH - 18, VW - 40, 12, PAL.black);
      px(20, VH - 18, VW - 40, 1, PAL.goldDk);
      g.fillStyle = PAL.bone;
      g.font = "6px monospace";
      g.textAlign = "center";
      g.fillText(state.message.slice(0, 52), VW / 2, VH - 9);
      g.textAlign = "left";
    }
  }

  function drawTitleBackdrop() {
    // freeze cam for title art
    const saved = state.cameraX;
    state.cameraX = 400;
    drawBackground();
    drawSolids();
    state.cameraX = saved;
    // hunter pose
    blitSprite(VW / 2 - 5, 110, SPR_HUNTER, MAP_HUNTER, false);
    for (let i = 0; i < 16; i++) {
      px(VW / 2 + 5 + i, 116 + (i % 3 === 0 ? -1 : 0), 1, 1, i % 2 ? PAL.glow : PAL.gold);
    }
    g.fillStyle = PAL.glow;
    g.font = "8px monospace";
    g.textAlign = "center";
    g.fillText("SOUL OF VALDRAK", VW / 2, 28);
    g.textAlign = "left";
  }

  function present() {
    ctx.imageSmoothingEnabled = false;
    if (state.shake > 0) {
      const ox = ((Math.random() * 2) | 0) - 0;
      const oy = ((Math.random() * 2) | 0) - 0;
      ctx.drawImage(low, ox * SCALE, oy * SCALE, W, H);
    } else {
      ctx.drawImage(low, 0, 0, W, H);
    }
  }

  function renderScene(fullPlay) {
    g.imageSmoothingEnabled = false;
    drawBackground();
    drawSolids();
    if (fullPlay) drawDecisionNpc();
    for (const e of state.entities) if (!e.dead) drawEnemy(e);
    drawEliasHint();
    if (state.mode !== "title") drawPlayer();
    drawFx();
    if (fullPlay) {
      g.fillStyle = PAL.goldDk;
      g.font = "5px monospace";
      const labels = [
        { x: 100, t: "ATRIO" },
        { x: 1280, t: "CAPILLA" },
        { x: 2550, t: "PATIO" },
      ];
      for (const l of labels) {
        const x = sx(l.x);
        if (x > 0 && x < VW - 20) g.fillText(l.t, x, 22);
      }
    }
  }

  function render() {
    if (state.mode === "title") {
      drawTitleBackdrop();
      present();
      return;
    }
    renderScene(state.mode === "play");
    present();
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
