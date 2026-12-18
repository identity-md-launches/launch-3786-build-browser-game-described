# BURROW: design record

BURROW is a real-time 3D game built on the template's Three.js kit. The kit owns the page, the title,
pause, settings and end screens, and the HUD pieces (objective, meters, counters, notices). The game in
`src/game` supplies the world, the play, the sound, the theme colours and a marker overlay on
`kit.hud.canvas`. This file describes what the final source does.

## Tokens

### Theme (passed to the kit's screens, `src/game/index.ts:893`)

| Token | Value | Use |
| --- | --- | --- |
| `accent` | `#f2b766` (lamplight amber) | Primary button, meter fills, highlights on kit screens |
| `ink` | `#f4ead9` (pale bone) | Text on kit screens |
| `surface` | `#17110c` (wet earth) | Panels and screen backgrounds |

Contrast, computed from the hex values with the WCAG formula (not measured on screen): ink on surface
15.7:1, accent on surface 10.5:1.

### Overlay marker colours (`src/game/overlay.ts`)

| Marker | Colour | Chip behind label |
| --- | --- | --- |
| Family member waiting | `#ffcf8a` | `rgba(14,10,8,0.6)` |
| The hill (goal) | `#f6e27a` | same |
| Weeping wall (leak) | `#7fd8ff` | same |
| Nearest grub nest (shown when strength is under 45 %) | `#d8f59a` | same |

Contrast of each against the opaque chip colour `#0e0a08`: 13.7:1, 15.1:1, 12.4:1 and about 16:1. The chip is
partly transparent over the 3D view, so the rendered pairs vary.

Action light (`index.ts:118`): one point light flares where something happens and fades over about 0.2 s:
dig-through `#ffd8a0`, root `#ffc27a`, grub `#d8ff8a`, shore or plug `#ffb060`, family `#ffe08a`, bite `#ff3020`,
wall burst `#6fd8ff`, scurry `#a8d8ff`. During the cloudburst a hemisphere light `#cfe0ff` gives lightning
strikes (none with reduced motion).

Screen tints: underwater `rgba(20,70,95,0.3)`; a bite shows a red vignette `rgba(160,20,10,0.45)`.
The bite vignette and camera shake are off when the player asks for reduced motion.

### World palette (`src/game/terrain.ts`, `KIND_COLOUR`)

Turf `#6f9a44`, topsoil `#5e4130`, loam `#80573a`, clay `#a8653f`, gravel `#9a968a`, bedrock
`#4d525c`, root `#c09062`, braced root `#e6c07e`, root plug `#b07a40`, grub nest `#ffe9a8` drawn at 2.1× brightness so that bloom makes it glow. Every soil cell is tinted with a small random
variation and gets slightly lighter toward the surface. Water is `#6fb2c4` with emissive `#0d3442`.
The glow fungus is `#9ff7e0`. Fog shifts from storm sky `#283246` above ground to earth `#1b130d`
below ground and to flood water `#0f3442` when the camera is under the water line.

## Typography

- The kit's screens and HUD use the platform stylesheet (`src/platform/shell.css`, protected).
- The game draws only marker labels: `600 13px system-ui, sans-serif` in the wide layout and
  `600 12px` on phones (`src/game/overlay.ts:44`). There are two sizes, both centred under the marker.
- All copy is sentence case and in the game's own voice ("Pip is with you. 3 still out there.").

## Components

- **Title**: title "BURROW", tagline, a three-sentence briefing, one option (Difficulty: Steady rain /
  Drizzle (gentle) / Cloudburst (hard)), and Play. The kit draws these from `gameDefinition`.
- **HUD (kit)**: the objective names the current task and the count ("Find Pip in the deep tunnels: 0 of 4
  safe", "Lead Bramble up into the hill: 1 of 4 safe", "Listen for your family: 2 of 4 safe"), prefixed
  "Cloudburst!" during the peak. Health, Breath and Strength meters; the Strength label becomes
  "Strength: tired" below 15 %. Roots (`n/6`) and Water (distance below the mole, or "over you") counters,
  and short notices that say what to do next.
- **Markers (game)**: a ring, plus a label on a dark chip, for each waiting family member, the hill and
  each leak. A marker that is off screen or behind the camera sits on the edge of the free area with an
  arrow pointing the way. Markers that would overlap are moved 38 px apart (`overlay.ts:57`).
- **Actions**: Dig hard (primary), Dig down (secondary), Dig up (jump), Scurry (dash), Shore or plug (use):
  it shores the nearest weeping wall in reach, or else plugs the open tunnel the mole faces.
  The kit shows them on its controls screen and as touch buttons.
- **End screen (kit)**: a heading in the game's words ("Safe on the hill", "The water caught you",
  "The badger caught you", "The water took them", "The tunnels are full"), one reason, and six result
  lines (time, family on the hill, cells dug, roots used as walls and plugs, grubs eaten, water line).
- **3D scene**: an instanced block of soil cells (24 × 16 × 18) with a cut-away shader that opens a
  window between the camera and the mole. On top are the turf, trees, the grass hill with a lit den
  and a beacon, rain, a flooded river on the near side, a rising water sheet, glowing fungus, the mole,
  four family moles (only those who have called are shown), the badger, root plugs and glowing grub nests.

## Responsive behaviour

- Each frame, the overlay reads `kit.hud.layout()` and draws only inside the free rectangle (and the gap
  in the top row) that `hudroom.ts` and `keepClear` work out from it. It never draws over the kit's
  objective, meters, counters, notice line, pause button or touch buttons, in any of the three layouts
  (wide, upright, short).
- On an upright phone or a phone on its side, labels drop to 12 px. In a cramped short view
  (`room.tight`), leak and grub labels are left out and only their rings are drawn.
- Render targets (bloom composer) are sized from `renderer.getDrawingBufferSize()`. The pixel ratio is
  never set.
- `kit.quality` scales the shadow map (off, 1024 or 2048), the rain drops (300, 700 or 1200), the
  particle pool, the fungus count and the bloom pass (off on low).
