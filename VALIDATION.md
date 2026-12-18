# BURROW: validation record (stage 3, finish)

## Scope

- Changed: `src/game/*.ts` (new file `ambient.ts`), `DESIGN.md`, this file, the README's validation section, and the
  rebuilt export in `dist/` (force-added; `dist/` is in the unchanged `.gitignore`). `items.json` is still
  `{ "items": [] }`. No file calls `kit.owns`; the game has no `resume` and the definition no `preview`.
  Nothing is sold, priced, locked or promised for later.
- Not changed (protected): `index.html`, `package.json`, the lockfile, `vite.config.mjs` (`base: './'`, so the
  export uses relative `./assets/...` URLs), `src/platform/**`.

## What stage 3 adds

- **Materials**: soil grain doubles as a bump map; fur texture plus bump on all moles and the badger; bark and leaf
  textures; subdivided tree crowns.
- **Atmosphere**: tunnel dust motes, analytic waves on the flood, ripple rings from drips, splashes and the badger
  fleeing, swaying instanced grass on the banks, and a lightning bolt in the cloudburst. Surface light is slightly
  brighter. Fungus between the camera and the mole is cut away with the soil.
- **Animation**: snout twitch, tail wag, a sniffing head turn when still, waiting family hop, family on the hill
  bounce, and sparks over the hill behind the end screen after a win.
- **Sound** (all `kit.audio.ctx` into `kit.audio.out`): a generative pentatonic music line through an echo that
  quickens with the flood and storm and muffles under water, panned drips, footsteps, a cheer on winning.
- **Effects on events**: new particles for a leak opening, a root gathered, a family member calling, the badger
  fleeing, a loss, and sweat when tired.
- **Rules**: the `Particles` class no longer declares `constructor` (refused name). It uses field initialisers and
  `reserve()`. Difficulty labels were Steady / Easy / Hard (see the findings below); the revision renamed Steady to Normal.

## Checks actually run

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | exit 0 |
| Build | `npm run build` (`vite build`) | `dist/index.html`, 1 CSS (10.6 kB), 1 JS (794 kB, 218 kB gzip) |
| Source rules | grep of `src/game/*.ts` for page globals, refused names, `any`, casts, `Object.*`, `kit.owns`, `resume`, `preview`, `destination`, imports | Matches only in comments (e.g. "window" for the cut-away). Imports: `three`, own files, kit types and `three/addons/postprocessing` only |
| Headless play (`test/scratch/sim.mjs`) | real `src/game` bundled with esbuild, mocked kit, 30 Hz | Idle loss: Steady 70–72 s, Easy 86 s, Hard 64 s (all "The water caught you", under 2 min). Random-input runs on all three difficulties, with low, medium and high quality and reduced motion: no exceptions, progress never went down, all snapshot values finite. Visible scene: 117,500 (low) to 132,100 (high) triangles. Update cost after warm-up: mean 0.26–0.31 ms, p99 0.46 ms, with occasional 50–60 ms single frames that look like garbage collection or run start |
| Browser (`test/scratch/play.mjs`) | Playwright Chromium headless shell 1260 with system libraries unpacked into /tmp, SwiftShader WebGL | **Wide 1280×720**: title and in-play screenshots. The kit HUD, marker labels and notice don't overlap and nothing is cut off. **Side 844×390, touch**: title and in-play. Objective, counters, pause, meters, five touch buttons and the Pip marker sit inside the screen with no overlap. No horizontal overflow, `document.title` "BURROW", no external requests, and no console errors (one three.js warning: PCFSoftShadowMap falls back to PCFShadowMap, from the kit's renderer). **Upright 390×844**: title screenshot only. Tapping Play timed out under software rendering |

Not established: frame rate on a real GPU. SwiftShader renders on the CPU, so its numbers say nothing about the
30 fps target, and **30 fps at 1280×720 was not measured**. The cost is bounded by design: about 130k triangles,
one shadow-casting light (none on low), bloom at half resolution (off on low), and every new effect scaled by
`kit.quality`. The kit also lowers resolution by itself when frames run slow. No full human playthrough was timed in a
browser. Stage 2's bot results (wins on every difficulty in 2:14–3:15) still apply, because the rules are unchanged.

Design probe: `taste.mjs` was run once before Playwright was installed and reported only "Playwright is not
installed". It was not run again: the export is a WebGL game that SwiftShader renders at a few frames a second, and
the 390-wide title screenshot above covers its first-screen check. **There are no probe results.**

## Better Interface review (six domains)

| Domain | Coverage | Findings and fixes |
| --- | --- | --- |
| Layout | Rendered at 1280×720, 844×390 and 390×844 (title) | **Fixed**: at 390 wide the difficulty choices ran past the right edge ("Cloudburst (hard)" cut off), `src/game/index.ts:940`. Labels shortened to Steady / Easy / Hard. Not re-rendered after the fix. Play is on the first screen at 390. |
| Accessibility | Source | Reduced motion turns off shake, flashes, the vignette and the bolt, and slows the dust. Markers carry text labels, not colour alone. All input goes through `InputState`. Screen reader and physical devices: not checked. |
| Writing | Source and screenshots | Briefing rewritten to say the goal plainly (`index.ts:936`). Notices say what to do next. |
| Typography | Screenshots | The game draws 12/13 px labels only. The kit's uppercase tracked tagline and labels come from the protected `shell.css`. |
| Colours | Computed from hex | Theme ink on surface 15.7:1. Marker colours on chip 12–16:1. Not measured on screen. |
| UI | Screenshots | Every declared action is shown and used. The overlay keeps clear of the kit's pieces in both rendered layouts. |

## Open items outside `src/game` (protected files, not fixable here)

- `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is "Game" (the kit sets
  "BURROW" at run time).
- The kit's tagline style uses small tracked capitals (`shell.css`).
- Remaining look note: fungus beside the camera (not between the camera and the mole) can still bloom at the edge
  of the view in tight tunnels.

## Revision: reviewer findings (round 2)

Changed only `src/game/index.ts`, `src/game/badger.ts`, the rebuilt `dist/`, `DESIGN.md` (difficulty labels and objective
text) and this section. Answers are in `.imd-responses.json`.

| Finding | Reproduced? | Change |
| --- | --- | --- |
| Shoring an already dug-out leak braces open tunnel, mole entombed (high) | Yes, headless, on the old `HEAD` source: mole standing in the dug leak cell, `shore()` set it to BRACED (kind 8) and spent a root | The leak loop drops any leak whose wall is no longer solid. A wall dug out by the mole or the badger gives way and lets the water in (+0.35, burst sound, notice "The weeping wall gave way."). `shore()` only considers leaks whose cell is still a diggable solid, and refuses if the mole, a follower or the badger is in the cell |
| Dazing the badger spends a root without placing a plug | Yes, by reading `plug()` | The plug always goes in. If the badger's body is in the cell, it is dazed, the root is kept and the notice says "Plug it now". New `Badger.giveWay()` clears its move into a cell that is being plugged, so it never walks into the plug |
| Objective said "of 4 safe", end screen "of 5" | Yes | The objective counts out of 5, the player included once in the den (`homeCount()`) |
| Best score never shown | No: the kit's end screen already shows Score and Best (`src/platform/kit/kit.ts:523-524`), and results are capped at six lines, all in use | None |
| Difficulty read Steady, Easy, Hard | Yes | Steady renamed Normal (still the default, id `steady` unchanged) |
| Composer targets multiplied by the pixel ratio twice | Yes, by reading `EffectComposer.js:61, 317-330` | `composer.setPixelRatio(1)` right after construction; it is then sized from `getDrawingBufferSize()` only |
| A repeated short notice is swallowed forever | Yes | `say()` drops a repeat only while the same line is still on screen |
| Restart after drowning plays a gasp and blue tint | Yes, by reading `start()` | `start()` resets `wasUnder` and `underTint` |

Checks run after the change:

- `npx tsc --noEmit -p .`: exit 0. `npm run build`: `dist/index.html`, CSS 10.64 kB, JS 795.00 kB (217.95 kB gzip).
- Headless test (`test/scratch/t.mjs`, the real `src/game` bundled with esbuild, a stubbed kit, a test hook added only in
  the scratch copy): 13 of 13 checks pass. They cover a dug leak cell that is not braced and costs no root, the leak
  dropped with the water rising 0.351, a valid leak still shored, a plug with a dazed badger next door placed and the
  badger giving way, a dazed badger inside the cell leaving the root, a repeat notice shown again after 3.3 s,
  `wasUnder` reset on restart, and choices "Normal, Easy, Hard". The same test against the old source failed the
  bracing check (kind 8, root spent).
- Not done in this revision: no browser render or playthrough, so no new screenshots, frame-rate or layout
  measurements. The visual and layout results above are from the earlier round. The changed objective strings
  are the same length as before ("of 4" became "of 5").
