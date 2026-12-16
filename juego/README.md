# Juramento Nocturno — prototipo

Vertical slice de acción lateral estilo Castlevania con look **indie 2D contemporáneo** (atmósfera tipo Hollow Knight: cavernas, soul-teal, caballero — arte propio, sin assets oficiales). Full-res + iluminación suave. Rol ligero y una decisión que cambia el final de la run.

## Cómo jugar

Desde la raíz del repo:

```bash
cd juego
python3 -m http.server 8080
```

Abre [http://localhost:8080](http://localhost:8080).

**Muestra visual** (atmósfera Hollow Knight, arte propio): [http://localhost:8080/showcase.html](http://localhost:8080/showcase.html)

En GitHub Pages / CriticGaming: `/juego/` y `/juego/showcase.html`.

### Controles

| Tecla | Acción |
|-------|--------|
| A/D o flechas | Mover |
| W / Espacio / ↑ | Saltar |
| J / K / clic | Látigo |
| Enter | Confirmar en menús |

## Qué incluye esta slice

- Corredor del Castillo de Valdrak (Atrio → Capilla Rota → Patio del Capataz)
- Murciélagos, esqueletos y mini-jefe (Capataz)
- RPG: nivel, XP, VIT / ATQ / DEF
- Decisión: **Compasión** (aliado Elias) vs **Ambición** (Sello de Sangre, jefe enfurecido)

## Archivos

- `index.html` — shell y HUD
- `style.css` — presentación
- `game.js` — lógica del prototipo
- `assets/pack/` — sprites Superpowers / RPG Battle (CC0; ver CREDIT/LICENSE)
- `showcase.html` — muestra visual
