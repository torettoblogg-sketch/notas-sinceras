# Juramento Nocturno — prototipo

Vertical slice de acción lateral estilo Castlevania con **sprites pixel RPG** (Superpowers CC0), fondo de castillo pixel a juego, música gótica sintetizada y SFX. Rol ligero y una decisión que cambia el final de la run.

## Cómo jugar

Desde la raíz del repo:

```bash
cd juego
python3 -m http.server 8080
```

Abre [http://localhost:8080](http://localhost:8080).

- **Torneo del Cielo (lucha 2D)**: [http://localhost:8080/lucha.html](http://localhost:8080/lucha.html)
- **RPG por turnos** (Final Fantasy × Castlevania): [http://localhost:8080/turnos.html](http://localhost:8080/turnos.html)
- Acción lateral: [http://localhost:8080/](http://localhost:8080/)
- Muestra visual: [http://localhost:8080/showcase.html](http://localhost:8080/showcase.html)

En GitHub Pages / CriticGaming: `/juego/lucha.html`, `/juego/turnos.html`, `/juego/`, `/juego/showcase.html`.

### Controles

| Tecla | Acción |
|-------|--------|
| A/D o flechas | Mover |
| W / Espacio / ↑ | Saltar |
| J / K / clic | Látigo |
| Enter | Confirmar en menús |
| M | Sonido on/off |

## Qué incluye esta slice

- Corredor del Castillo de Valdrak (Atrio → Capilla Rota → Patio del Capataz)
- Murciélagos, esqueletos y mini-jefe (Capataz)
- RPG: nivel, XP, VIT / ATQ / DEF
- Decisión: **Compasión** (aliado Elias) vs **Ambición** (Sello de Sangre, jefe enfurecido)

## Archivos

- `lucha.html` / `lucha.js` / `lucha.css` — **lucha 2D** (Cazador vs Capataz/Elias/Esqueleto)
- `turnos.html` / `turnos.js` / `turnos.css` — **RPG por turnos** (mapa Valdrak, combate FF, juramento)
- `index.html` — acción lateral (slice original)
- `style.css` / `game.js` — presentación y lógica de la versión acción
- `assets/pack/` — sprites Superpowers / RPG Battle (CC0; ver CREDIT/LICENSE)
- `assets/pixel/` — hall, tileset y tiles de entorno
- `showcase.html` — muestra visual
