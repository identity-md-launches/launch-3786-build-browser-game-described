# BURROW: validation record (stage 2, depth)

## Scope and assumptions

- Delivered: the game in `src/game` (TypeScript; `items.json` is still `{ "items": [] }`), the
  production export in `dist/` (built with `npm run build`; the protected `vite.config.mjs` sets `base: './'`,
  so asset URLs are relative `./assets/...`), `DESIGN.md` and this file.
- Only `src/game` was changed among source files. `index.html`, `README.md`, `package.json`, the lockfile,
  `src/platform/**` and the other platform files are untouched. `dist/` is listed in `.gitignore`, so it is
  force-added. The ignore file is unchanged.
- Install, preview and rebuild steps are in the existing README: `npm install`, `npm run dev` (preview) and
  `npm run build` (rebuilds `dist/`). To preview the export itself, serve `dist/` with any static file server,
  for example `npx vite preview`.

## What stage 2 adds

| Mechanic | How it plays | Where |
| --- | --- | --- |
| **Rescue trips** (run structure) | Pip waits near the start. Each time a family member reaches the hill, the next one calls 4 s later from about 3 layers above the current water line, at the spot farthest from the hill. You make four trips down into a flood that keeps rising. Rescued moles walk your trail more slowly than you (1.8 u/s), so you escort them. | `index.ts:187` (`reveal`), `index.ts:505` |
| **Strength and grub nests** (resource) | Digging costs strength (Dig hard costs double for 1.6× speed). Scurrying costs strength too. Below 15 % you are *tired*: digging runs at 45 % speed and you cannot scurry. Glowing grub nests (34 cells, most of them deep, near the water) give back 40 % strength and 12 % health. A marker points to the nearest nest when strength is low. | `index.ts:365`, `index.ts:394`, `index.ts:548`, `grid.ts:192` |
| **Root plugs** (risk and reward on the existing roots) | With no leak in reach, *Shore or plug* seals the open tunnel you face with a root. The badger cannot path through a plug: it has to gnaw through (about 12 s) or dig around. A plug rammed into the badger's face dazes it for 3 s (risky, extra score). Roots are now split between leaks (the flood) and plugs (the badger). | `index.ts:318`, `badger.ts:62` |
| **Cloudburst peak** | When the third family member is found (or at 3:50), the storm peaks for 35 s: thunder and lightning (no flash with reduced motion), heavier rain and rain sound, the flood rises faster, two walls start leaking at once, new leaks come twice as often, and the badger returns and speeds up. | `index.ts:752` |
| **Difficulty** | `Difficulty`: Steady rain (default), Drizzle (gentle), Cloudburst (hard). Each choice changes the flood's starting speed and acceleration, leak spacing, badger speed and bite, how fast digging tires you, when the badger first arrives, and the score multiplier. Each has its own best-score key. | `index.ts:57` |
| **Light on every action** | A pulse light flares where something happens: dig-through (warm), root (amber), grub (green-gold), shore/plug (strong amber + small shake), family found or home (gold), bite (red + shake + vignette), wall burst (cyan + shake), scurry (blue). | `index.ts:118` |

Opponents and hazards, each behaving differently: the **flood** (global, rising faster all run), **leaks**
(local timers that burst and raise the water), the **badger** (a chaser that paths through tunnels, digs
when it must, flees the water and gnaws plugs) and the **cloudburst** (a timed surge).

Stage 1 bugs found and fixed while tuning:

1. HIGH, `index.ts:505`: following family members aimed at a trail point a fixed number of points behind
   the player. When the player stopped in the den the trail stopped growing, so followers stopped short of the
   hill and drowned (the bot reached the den with all four found and still lost). They now walk the trail point
   by point, and come all the way in when the player is in the den.
2. HIGH, `index.ts:797`: after the mole was slowed, the badger (up to 2.8 u/s) outran it (2.3 u/s), so being
   chased while digging was always fatal on Cloudburst. Its speed is now capped below the mole's.
3. HIGH (run length): with perfect routing, a full stage-1 run took 33 to 44 s. The rescue-trip structure,
   slower digging and walking, fewer pre-dug tunnels and a slower, accelerating flood bring it into range (below).

## Verification (commands actually run, on the final source)

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | exit 0, no errors |
| Production build | `npm run build` | built: `dist/index.html`, one CSS file, one JS file (783 kB, 214 kB gzip) |
| Source rules (static) | `grep` over `src/game/*.ts` for page globals, refused member names, `any`, `as unknown`, `Object.keys/values/entries/assign`, `kit.owns`, `resume`, `preview`, `destination` | No hits in code. The only match is the `constructor` of the `Particles` class in `particles.ts`, which comes unchanged from the template's sample game. `items.json` is `{ "items": [] }`. |
| Idle loss | `node test/scratch/sim.mjs idle <difficulty>`: the real game bundled with esbuild, a mocked kit, `update(1/30)` with no input | Steady: lost at 70–89 s. Drizzle: 84 s. Cloudburst: 64 s. All "The water caught you", all under 120 s. |
| Full runs | `node test/scratch/sim.mjs bot <difficulty> 6`: a scripted bot with **perfect knowledge of the soil** routes by dig cost (avoiding flooded cells), escorts each family member to the hill, plugs when the badger is within 3 cells, and scurries when it is close. It never seeks roots or grubs and never shores leaks on purpose. | Drizzle: 5 of 6 won, at 2:27–2:52, and a smoke check on the final build won 2 of 2, at 2:22 and 2:45. Steady: 3 of 6 won, at 2:23–3:15. Cloudburst: 1 of 6 won, at 2:14. Most losses were to the badger. On every run progress never went down, and score, health and progress were always numbers. |

Reading the run length: the bot knows where every cell, family member and tunnel is, and digs the cheapest
path without turning the camera. Its winning runs, 2:14 to 3:15, are a floor. A human sees the soil only
through the cut-away around the mole, has to aim, and can't read the soil's dig costs, so a good human run
should be longer. I expect about 4 to 6 minutes, **but no human run was timed**. The flood
reaches the turf at about 6:30 on Steady without leaks, so runs cannot exceed 8 minutes. Pressure rises
throughout: the flood accelerates, leaks come more often, the badger speeds up, each caller is nearer the water
and the drowning window shrinks, and the cloudburst is the peak.

## Browser checks: not performed

`test/scratch/play.mjs` (Playwright, Chromium headless shell 1260) could not start on this machine:
`error while loading shared libraries: libglib-2.0.so.0`. Installing system libraries needs root. So:

- No screenshot was taken and nothing was observed in a browser for stage 2: not the title at 390 or 1280,
  not play, the HUD layout or the console.
- The design probe `taste.mjs --out test/scratch/taste` was **not run**, for the same reason. In stage 1 it
  ran and timed out on screenshots. There are no probe results.

## Better Interface review: coverage

Sources only, plus the HUD contract. No rendered checks.

| Domain | Status | Evidence and findings |
| --- | --- | --- |
| Accessibility | Checked in source | Lightning, camera shake, the bite vignette and screen flashes are off with reduced motion (`index.ts:752` onward, `overlay.ts:33`). The new grub marker has a text label ("Grubs"), not colour alone. The tired state shows in the meter's label ("Strength: tired") as well as its fill. All input goes through `InputState`. Not performed: screen reader, physical touch device, native zoom. |
| Layout | Checked in source | The new grub marker uses the same placement code, kept inside `kit.hud.layout()`'s free area. In a tight short view its label is dropped like leak labels (`overlay.ts:84`). One more kit meter (Strength) and no new counters, so the kit lays out its own pieces. |
| Writing | Checked | Finding: the use action was labelled "Shore up" but now also plugs tunnels. Renamed to "Shore or plug" (`index.ts:894`). The objective now names who to find or lead and how many are safe ("Lead Pip up into the hill: 0 of 4 safe"). The briefing was rewritten to three sentences covering roots, plugs and grubs. Every new notice says what to do next. |
| Typography | Checked | No new sizes: overlay labels stay at 12/13 px. The kit's type scale is platform-owned. |
| Colours | Checked (computed, not measured) | New grub marker `#d8f59a` against the chip base `#0e0a08`: about 16:1, computed from hex. Rendered contrast over the 3D view was not measured. |
| UI | Checked | The meters and counters follow the kit's pattern: Health, Breath, Strength, Roots, Water. Every declared action does something: Dig hard, Dig down, Dig up, Scurry, Shore or plug. |

## Open items outside `src/game` (not fixed: protected platform files)

- `index.html` has a title (the kit sets "BURROW" at run time) but no description, favicon, `og:title` or
  `og:image`. The file is platform-owned and the publisher replaces it.
- The tagline on the kit's title screen uses the kit's small tracked capitals (`shell.css`).
- The README is the template's. Its install, dev and build steps apply as they are.

## Completion

Stage 2 is implemented, typechecks, builds, and was checked in the headless simulation. This validation is
**incomplete**: no browser or design-probe check ran on this machine, and no human playtest was timed.
