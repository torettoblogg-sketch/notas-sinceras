# Tenkaichi Duel

A small browser fighting game: Vegeta vs a tinted Shadow Vegeta on the Tenkaichi Budokai stage. Final Flash uses a 30-frame sprite sequence (interpolated from the original 8 keyframes).

## Run locally

From the repo root (or this folder):

```bash
npx --yes serve fight-game
```

Or:

```bash
cd fight-game && npx --yes serve .
```

Open the URL it prints (usually `http://localhost:3000`). Entry point: `index.html`.

You can also use any static server (`python3 -m http.server` from inside `fight-game/`, etc.). Opening `index.html` as a `file://` URL may fail depending on the browser; prefer a local server.

## Controls

| Input | Action |
| --- | --- |
| ← → / A D | Move |
| ↑ / W | Jump |
| ↓ / S | Duck |
| Z | Punch |
| X | Kick |
| C or Space | Final Flash (needs ki) |
| Enter | Rematch after KO |

On touch devices, on-screen buttons appear under the stage.

## Assets

Copied into `assets/` for a self-contained build:

- `tenkaichi-budokai-bg.jpg` — stage background
- `final-flash/frame-01.png` … `frame-30.png` — Vegeta / Final Flash animation (30 frames)
