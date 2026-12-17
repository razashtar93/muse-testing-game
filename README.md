# תפוס את הכוכב ⭐ — Muse Testing Game

A tiny browser game built by Muse for Raz, to test the full flow:
idea → code → GitHub → a link anyone can open and play.

Move the basket with mouse, touch, or arrow keys. Catch stars,
avoid bombs, survive 60 seconds.

## Play

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step, no dependencies.

## Architecture

The point of this little project is clean structure, not size:

- `src/core/game.js` — pure game logic. No DOM, no canvas, no storage.
  Deterministic when given a seeded `random`, so it is easy to test.
- `src/adapters/input.js` — mouse / touch / keyboard become one
  simple signal. A gamepad or phone-tilt adapter could replace it
  without touching the core.
- `src/adapters/storage.js` — best-score persistence behind a tiny
  interface. Swap `localStorage` for a server API later, core unchanged.
- `src/ui/renderer.js` — canvas drawing only. The core does not know
  how it looks.
- `src/main.js` — the composition root that wires everything together.

This is ports-and-adapters in miniature: the rules live in the middle,
the outside world plugs in at the edges.

## Tests

```bash
node --test
```
