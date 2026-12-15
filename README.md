# Twin Lantern Bay — Spot the Difference

[![Competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
![Rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alvinzen76-ui/twin-lantern-bay/rank.svg)
![Reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/alvinzen76-ui/twin-lantern-bay/reward.svg)

A cozy, zero-dependency HTML5 Canvas spot-the-difference game set along **Twin Lantern Bay**. Compare side-by-side **Original** and **Twin** storybook illustrations rendered entirely in procedural code—with no external image or audio assets—and uncover subtle color swaps, missing critters, flipped props, and changed signboards before the lantern timer fades.

## About

- **Five Hand-Drawn-in-Code Twin Scenes**: Every vista is painted procedurally on a 1280×720 canvas with precomputed deterministic detail caches so non-difference pixels match identically across both panels:
  1. **Harbor Dawn** (`120s` base) — mist lifting off the striped lighthouse pier, harbor cottages, sailboats, and fishing docks.
  2. **Lantern Night Market** (`125s` base) — glowing paper lanterns, cobblestone stalls, steaming broth pots, spice jars, and a vintage bicycle.
  3. **Snowpine Camp** (`130s` base) — aurora ribbons over snowy peaks, a cozy log cabin, an iron lantern post, a snowman, and a frozen lake.
  4. **Coral Reef** (`135s` base) — underwater sunbeams, sea turtles, glowing jellyfish, clownfish, staghorn coral, and a sunken treasure chest.
  5. **Autumn Orchard** (`140s` base) — golden sunset hills, a wooden windmill, hilltop barn, apple trees, scarecrow, pumpkin patch, and farm dog.
- **50 Handcrafted Differences**: Each scene defines 10 clear, fair visual differences; active differences are selected deterministically from the level seed and difficulty.
- **Three Difficulty Modes**:
  - **Cozy**: 6 differences · 1.5× timer · 5 hints · `-3s` miss penalty
  - **Normal**: 8 differences · 1.0× timer · 3 hints · `-6s` miss penalty
  - **Expert**: 10 differences · 0.75× timer · 2 hints · `-10s` miss penalty
- **Lantern Hints**: Trigger a pulsing magenta dashed ring around an unfound difference on both panels for 2.5 seconds.
- **Countdown Timer & Mistakes**: A live progress bar shifts from teal to amber and pulses crimson under 20 seconds. Wrong clicks flash a red `X` ripple, deduct time (`-3s` / `-6s` / `-10s`), subtract `30` points, and reset your combo streak.
- **Combo Scoring & 3-Star Progression**: Earn `100` base points per find + `25 × combo` streak bonus + up to `25` speed bonus points, plus end-of-level bonuses (`remaining seconds × 10` and `unused hints × 50`). Clearing a scene unlocks the next bay vista and saves your best scores and stars locally.
- **Full Mouse & Keyboard Cursor Support**: Spot differences by clicking either panel or navigating with an on-canvas high-contrast crosshair cursor (`Arrow` keys / `WASD`, `Shift` for fine steps, `Tab` to switch panels, `Enter` / `Space` to guess), accompanied by synthesized Web Audio chimes.

## How to Play

1. Choose a difficulty (**Cozy**, **Normal**, or **Expert**) on the level-select screen and pick an unlocked scene.
2. Inspect the **ORIGINAL** (left) and **TWIN** (right) panels side by side.
3. Click directly on a difference in **either** panel (or aim the keyboard crosshair and press `Enter` / `Space`). Matched differences are circled on both panels with a green/gold check badge.
4. Use **Hint** (`H`) if you get stuck, avoid misclicks to keep your timer and combo multiplier intact, and find every remaining difference to earn up to 3 stars.

### Controls

| Input | Action |
| --- | --- |
| **Left Click** | Spot a difference on either panel, or press HUD/menu buttons |
| **Arrow Keys / WASD** | Move the keyboard crosshair cursor (`Hold Shift` for fine movement) |
| **Tab** | Switch the keyboard cursor between **ORIGINAL** and **TWIN** panels |
| **Enter / Space** | Submit a guess at the crosshair, or confirm active overlay actions |
| **H** | Activate a Lantern Hint (pulses an unfound difference on both panels) |
| **P / Esc** | Pause or resume gameplay, close Help, or return to Menu from results |
| **R** | Restart the current level |
| **M** | Toggle synthesized Web Audio sound effects & ambient pad |
| **1–5** | Jump directly to an unlocked scene |
| **D** (on Menu) | Cycle difficulty (**Cozy** → **Normal** → **Expert**) |

## Screenshots

Deterministic frozen renders defined in [shots.json](shots.json):

- `screenshots/1-cover.jpg` (`?shot=cover&seed=7`) — **Harbor Dawn** mid-game with 3 found differences circled, combo active, and `5 LEFT` on the top HUD.
- `screenshots/2-market.jpg` (`?shot=market&seed=7`) — **Lantern Night Market** gameplay with 2 found markers and an active pulsing magenta Lantern Hint ring.
- `screenshots/3-levels.jpg` (`?shot=levels&seed=7`) — Main level-select menu displaying all five live miniature scene previews, difficulty pills, star progress, and How-to-Play guide.
- `screenshots/4-victory.jpg` (`?shot=victory&seed=7`) — **Level Complete!** celebration overlay with 3-star award, full score breakdown, and confetti over Harbor Dawn.

## Run Instructions

### Play in a Browser

Open `game/index.html` directly in any modern desktop browser, or serve `game/` locally with any static file server:

```bash
python3 -m http.server -d game 8000
# Open http://localhost:8000/
```

To inspect any deterministic screenshot state directly in the browser, append its query string from `shots.json`, for example:

```text
http://localhost:8000/?shot=cover&seed=7
http://localhost:8000/?shot=market&seed=7
http://localhost:8000/?shot=levels&seed=7
http://localhost:8000/?shot=victory&seed=7
```

### Build Package & Dossier (Node 22+)

Requires Node 22+ (no npm install or build step needed):

```bash
# Writes game/, screenshots/, and canonical dossier.json into /output
node main.ts

# Or target a custom output directory locally
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
