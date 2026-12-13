# cartographers-lantern-maze

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/yosh1o0/cartographers-lantern-maze/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/yosh1o0/cartographers-lantern-maze/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**The Cartographer's Lantern** — a maze game of ink and light. The guild's maps
end where the stone begins: carry your lantern into the uncharted dark, gather
the three star-charts hidden in the maze, and reach the gilded gate. Your
parchment chart fills in as you explore, a compass keeps the gate's bearing,
and every run is timed, step-counted and scored.

- Procedurally carved mazes (recursive backtracker with braided loops) — no two alike
- Lantern fog-of-war: bright near you, dim memory behind, darkness ahead
- A live parchment minimap that fills in cell by cell as you chart the maze
- Three star-charts per maze (+150 each), a glowing gilded gate, compass bearing
- Timed, counted runs: time, steps, charts, % charted, level and score HUD
- Three difficulties (15×11 / 19×13 / 25×17) and endless escalating levels
- Keyboard (WASD / arrows) and mouse (click charted floor to pathfind)
- One self-contained `game/index.html`, no network, no dependencies

## Run it

```sh
# play: open game/index.html in a desktop browser
# hand in / verify the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
