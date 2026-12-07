# ONEWAY SKY — every jump burns the star you left behind

[![Make.fun bounty](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/banggipalok-coder/oneway-sky/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![Reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/banggipalok-coder/oneway-sky/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)

**ONEWAY SKY — every jump burns the star you left behind: 48 seeded systems,
8 planet kinds, 6 site types, 6 stations, 5 drifting void storms, 8 arrival
events, 2 ship upgrades, one road to the Core.**

## The one law

Your drive eats a star to throw you forward. Every jump **extinguishes the
system you leave** — it goes dark forever, marked with a cinder and an ash
road across the chart — and the drive can only lock onto systems **ahead of
your wake**. The chart opens forward or not at all. There is no backtracking,
no safe farming loop, no unspending a route: every decision is permanent, and
the map itself is the record of what you burned to get here.

Reach **THE CORE** at the far edge of the chart to win. Run out of reachable
stars, fuel, or hull, and your own wake strands you.

## How to play

Open `game/index.html` in a desktop browser (fully offline, one file).
Keyboard + mouse:

- **Click** a system to inspect it; **double-click** or **Enter** to jump
  (burns your origin star, costs fuel by distance)
- **S** scan for survey data ◆ · **X** mine ore ⬢ · **D** dock/trade at stations
- **Tab** cycle reachable targets · **H** help · **R** restart (Shift+R new
  chart) · **M** mute

The target card shows distance, jump fuel, survey value and **onward routes**
— how many jumps a system would offer if you landed there — so a one-way
pilot can spot dead ends before burning the way back.

## Systems

- **Seeded chart generation** — 48 systems in 12 columns between First Light
  and the Core, forged names, 8 planet kinds (ocean, jungle, desert, ice,
  volcanic, gas giant, barren, crystal), 6 site types (station, asteroid
  belt, derelict, ancient ruins, anomaly, nebula)
- **Burn-on-jump navigation** — extinguished cinders, dashed wake road,
  forward-only lock, jump range ring with per-target fuel costs
- **Scan / mine / dock economy** — fuel, hull, credits, survey data and ore;
  flat honest station prices; long-range drive and cinder-plating upgrades
- **Drifting void storms** — 5 hazards that move after every jump and tear
  the hull if you land inside one
- **8 arrival events** — distress calls, one-way traders, solar flares,
  chart caches, comet rides, impossible signals, quiet arrivals, and wake
  pirates who tax the living (pay or run)
- **Win / lose / grade** — reach the Core for an S/A/B/C/D grade by data,
  ore, charted systems, hull and days; strand, starve or break up to lose
- **Synthesized WebAudio** — jump, scan, mine, dock, alarm and win sounds,
  no audio assets
- **Discovery log** — every jump, survey, find and warning, in order

## Entry layout

- `game/index.html` — the complete game, single file, offline
- `main.ts` — Node 22 entry program; copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` and writes `dossier.json` via the vendored library
- `vendor/makefun-game.ts` — the make.fun game library, copied unchanged
- `screenshots/` — 4 real headless-Chromium renders of genuine game states
  (mid-voyage cover, station trade, wake-pirate choice, the Core in range),
  produced through the game's own `#demo=` scenes, which play real actions
  through the real rules

## Run the dossier build

```sh
MAKEFUN_OUTPUT_DIR=/tmp/space-out node main.ts
```

MIT licensed. Built for the make.fun space exploration bounty.
