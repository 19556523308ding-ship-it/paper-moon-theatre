# paper-moon-theatre

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/19556523308ding-ship-it/paper-moon-theatre/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/19556523308ding-ship-it/paper-moon-theatre/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Paper Moon Theatre** — a spot-the-difference game staged as five
paper-cut theatre acts. Each act is shown as twins: the rehearsal and
opening night. Between the two, 7–10 quiet changes slipped in — a moon
turned around, an owl's hat vanished, a planet lost its ring. Click
either picture to mark a change; gold rings bloom on both twins, the
big **STILL HIDING** counter ticks down, and every find is named in words.

- **Five original acts** — Foxwood, the Coral Court, the Dune Caravan,
  the Snow Post Village, and the Starlight Observatory — every object
  drawn with canvas code in a layered paper-cut style. No image assets,
  no network, plain static files under `game/`.
- **A hunt that stays fun**: streaks pay bonus points, wrong clicks cost
  25 and five seconds, a lantern hint glows near one hidden change
  (−40, three per act), and the clock tightens as the acts grow.
- **Mouse, touch, or keyboard**: click either panel, or move the dashed
  ring with the arrow keys (`Tab` switches picture, `Enter` marks).
  `H` hint, `L` magnifier lens (both twins magnify together), `P` pause.
- Synthesised music-box chimes, particle bursts, floating points, a
  1–3 star curtain call naming every change, and progress (stars, best
  scores, unlocked acts) remembered between visits.

## Run it

```sh
node serve.ts
```

Then open the printed address in a desktop browser. To hand the game in
the way the grader does: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Layout

- `game/index.html` — the proscenium: marquee HUD, twin panels, curtain.
- `game/src/scenes.js` — the five acts and their hidden differences.
- `game/src/paint.js` — paper-cut drawing primitives.
- `game/src/main.js` — state, input, overlays, progression, shot staging.
- `game/src/audio.js` — synthesised chimes (WebAudio, no files).
- `game/src/style.css` — the plum-and-brass theatre frame.

---

<sub>Entered on [make.fun](https://make.fun/?ref=r5k9102r&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
