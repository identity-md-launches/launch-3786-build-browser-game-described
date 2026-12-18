# BURROW: validation record (stage 1, world and core loop)

## Scope and assumptions

- Delivered: the game in `src/game` (TypeScript, plus `items.json`, still `{ "items": [] }`), the
  production export in `dist/` (built with `npm run build`; relative `./assets/` URLs from the
  protected `vite.config.mjs`, which sets `base: './'`), `DESIGN.md` and this file.
- The game rules allow changes only under `src/game`. `index.html`, `README.md`, `package.json`,
  `src/platform/**` and the other platform files are untouched. `dist/` is listed in `.gitignore`, so it
  was force-added. The ignore file is unchanged.
- Install, preview and rebuild are covered in the existing README: `npm install`, `npm run dev`
  (preview) and `npm run build` (rebuilds `dist/`). To preview the export itself, serve `dist/` with
  any static file server.

## How a run plays

You start deep in the soil. Push into soil to dig (the time it takes depends on the layer). Look
to aim; Space or G digs up or down. Find the four family moles, who then follow your path. Dig
root cells to gather roots (up to 6), and spend a root with Shore up on a weeping wall. Each open
leak speeds up the flood, and a leak bursts after 30 s. The badger appears after about 24 s. It
follows open tunnels or digs straight at you, flees if the flood catches it, and comes back later.
The water rises the whole time.

- **Win**: all five moles are in the hill den.
- **Lose**: out of breath under water, three badger bites, a family member caught by the flood, or
  the flood reaching the turf.

## Verification (commands actually run, final source)

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | exit 0, no errors |
| Production build | `npm run build` | built; `dist/index.html`, one CSS file, one JS file (775 kB, 211 kB gzip) |
| Idle loss | `node test/scratch/sim.mjs`: the real game code bundled with esbuild, a mocked kit, `update(1/20)` with no input | Steady rain: lost at 57.8 s ("The water caught you"). Cloudburst: lost at 41.5 s. Both under 120 s. |
| Core loop | `node test/scratch/bot.mjs`: a scripted bot moves and digs toward each family member, then the hill, through `InputState` | 6 runs: 4 won ("Safe on the hill", 108–136 s), 1 lost to the badger, 1 lost when Pip drowned. Progress reached 1.00 on wins and never went down; snapshot stats are all numbers. |
| Browser | `node test/scratch/play.mjs` (Playwright Chromium, software GL) on the built export at 1280×720 and 390×844: title, Play, hold W, Space, Shift, E | No page errors and no console errors. The only warning is three's "PCFSoftShadowMap has been removed", which comes from the kit's renderer setup. Screenshots were checked by eye: title at 390 shows title, briefing and Play on the first screen; play view shows the lit tunnel, the mole, markers and the kit HUD. |
| Design probe | `taste.mjs --out test/scratch/taste` | **Did not run**: "page.screenshot: Timeout 30000ms exceeded". The continuously rendering WebGL page did not settle under software GL. No probe results exist. |

Because software GL renders so slowly, the in-browser runs advance game time far more slowly than
real time, so no in-browser run reached an end screen. Win and loss were checked in the Node simulation
above, which runs the real game code. A human run takes longer than the bot's straight-line route and
has not been timed. Making sure runs last 3 to 8 minutes is left to stage 2.

## Better Interface review: coverage

| Domain | Status | Evidence |
| --- | --- | --- |
| Accessibility | Checked (source + screenshots) | Reduced motion turns off camera shake and the bite vignette (`index.ts:177`, `index.ts:558`, `overlay.ts:33`). Markers carry text labels, not colour alone. Input works on keyboard, mouse, touch and controller through the kit's `InputState`. Not performed: screen reader, physical touch device, native zoom. |
| Layout | Checked | The overlay is clipped to the kit's free area (`overlay.ts:40`). Off-screen markers sit on the edge with an arrow. Overlap avoidance added (finding 3). |
| Writing | Checked | Sentence-case, in-voice notices and end reasons. An action label was fixed (finding 4). |
| Typography | Checked | Two label sizes (12/13 px). The kit's type scale is platform-owned. |
| Colours | Checked (computed, not measured on screen) | Token contrast computed from hex values (see DESIGN.md). Rendered contrast over the 3D view was not measured. |
| UI | Checked | Markers, tints and the meter and counter set are consistent. Shown on screenshots. |

## Findings and fixes

1. HIGH, `src/game/index.ts:292`: from behind, the mole rendered almost black because the only light
   sat above it, on the far side from the camera (seen on the 1280 dig screenshot). Fix: the lamp now
   follows the camera's shoulder, with a soft second light ahead of the mole. Rechecked on a new
   screenshot: the mole and the tunnel are clearly lit.
2. HIGH, `src/game/index.ts:513`: after climbing, the mole could rest between two layers, so a sideways
   push met a wall it could not dig (found by the bot: stuck at 2 points). Fix: the mole settles to the
   nearest layer, and the dig target uses that layer. Rechecked: the bot now digs its whole route.
3. MEDIUM, `src/game/overlay.ts:57`: the "Bramble" and "Tuck" markers overlapped at the top right on
   the 390 screenshot. Fix: markers that would collide are moved 38 px apart.
4. LOW, `src/game/index.ts:655`: the action label "Claw" did not say what it does. Renamed to "Dig hard".
5. LOW, `src/game/overlay.ts:44`: marker labels were 11 px on phones. Raised to 12 px.
6. MEDIUM, `src/game/terrain.ts:91`: under bloom, the fungus glow covered a large part of the 390 view.
   Emissive intensity halved.
7. MEDIUM, `src/game/grid.ts:178`: a random boulder could sit right in front of the start, so the first
   push did nothing. A soft corridor is now guaranteed.

## Open items outside `src/game` (not fixed: protected platform files)

- `index.html` has a title (set at run time to "BURROW" by the kit) but no description, favicon,
  `og:title` or `og:image`. The file is platform-owned, and the publisher replaces it.
- The tagline on the kit's title screen uses the kit's small tracked capitals (`shell.css`).
- The README was left as is, for the same reason. Its install, dev and build steps still apply.

## Completion

The game is complete for stage 1, but this validation is **incomplete**: the design probe did not
run, and the rendered checks listed above (screen reader, native zoom, physical devices, rendered
contrast) were not performed.
