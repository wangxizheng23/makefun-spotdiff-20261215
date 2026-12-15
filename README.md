[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wangxizheng23/makefun-spotdiff-20261215/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/wangxizheng23/makefun-spotdiff-20261215/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

# Mirror Market

An original procedural spot-the-difference game built for the make.fun bounty ([best-spot-the-difference-game-20261215-0400](https://make.fun/c/best-spot-the-difference-game-20261215-0400)).

Explore six vibrant hand-coded canvas worlds—**Sunrise Market**, **Harbor Festival**, **Botanical Garden**, **Cozy Bookshop**, **Mountain Bakery**, and **Moonlit Fair**—rendered side by side as **Original** and **Mirror** panels. Each scene hides **7 distinct, high-contrast differences**: missing or added props, color swaps, changed signs and numbers, shifted objects, pattern swaps, animals, and lit/dark windows.

## How to Play

- **Spot 7 Differences per Scene:** Click (or move the magnifier cursor and press `Enter`/`Space`) on either the Original or Mirror panel to mark a difference. Gold marker rings and check badges appear on both panels.
- **Combo Multiplier (x1–x5):** Find consecutive differences within 8 seconds to build up to a `x5` score multiplier (`250 × combo` points per find).
- **Hearts & Timer:** Each level starts with `3` hearts and a countdown timer (`150s` down to `115s`). Wrong clicks cost `1` heart, `-5` seconds, and reset your combo.
- **Hints (3 per Run):** Click `HINT` or press `H` to pulse a target ring around an unfound difference (`-150` points, resets combo).
- **Final Ledger:** Clear all 6 scenes to view your Final Ledger with total score, accuracy percentage, best combo, time used, `S / A / B / C` grade, and `localStorage` best record.

## Controls

- **Mouse / Touch:** Click either panel to spot a difference, or click HUD buttons (`HINT`, `SFX`, `PAUSE`).
- **Arrows / WASD:** Move the magnifier cursor across panels.
- **Tab:** Jump the magnifier cursor between Original and Mirror panels.
- **Enter / Space:** Start, advance, retry, or spot at the magnifier cursor.
- **H:** Use a hint (`3` per run).
- **P / Esc:** Pause or resume.
- **M:** Mute / unmute synthesized Web Audio sound effects.
- **R:** Restart run from Level 1.

## Files

- `game/index.html` — Offline static entry page (`1280×720` responsive canvas).
- `game/src/config.js` — Layout dimensions, scoring constants, and palette.
- `game/src/random.js` — Deterministic Mulberry32 PRNG and `?seed=` / `?shot=` URL parser.
- `game/src/audio.js` — Web Audio API sound synthesizer (no external audio assets).
- `game/src/levels.js` — Level metadata and all 42 difference definitions (`6 × 7`).
- `game/src/draw-helpers.js` — Shared procedural drawing primitives.
- `game/src/scene-market.js` — Scene 1: Sunrise Market.
- `game/src/scene-harbor.js` — Scene 2: Harbor Festival.
- `game/src/scene-garden.js` — Scene 3: Botanical Garden.
- `game/src/scene-bookshop.js` — Scene 4: Cozy Bookshop.
- `game/src/scene-bakery.js` — Scene 5: Mountain Bakery.
- `game/src/scene-fair.js` — Scene 6: Moonlit Fair.
- `game/src/scenes.js` — Scene renderer registry.
- `game/src/game.js` — Core game state machine, combo/timer/heart rules, and grading.
- `game/src/hud.js` — Top HUD bar and bottom level progress strip.
- `game/src/render.js` — Panel rendering, markers, ripples, cursor, and overlays.
- `game/src/input.js` — Pointer and keyboard controller.
- `game/src/shots.js` — Deterministic `?shot=` staging using real game rules.
- `game/src/main.js` — Bootstrap, animation loop, and canvas scaling.
- `shots.json` — Screenshot manifest (`cover`, `harbor`, `garden`, `ledger`).

## Run Locally

```bash
node serve.ts
# Open http://localhost:8080
```

## License

MIT — see [LICENSE](LICENSE).
