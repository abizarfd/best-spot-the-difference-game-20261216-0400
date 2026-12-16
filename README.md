# The Starlight Funicular of Mount Vesper

**5 Stations, 65 Differences, Blink-Compare, Star-Chart Hints & Conductor's Combo**

A spot-the-difference game about the last funicular car up Mount Vesper on
comet night. Conductor Mirela Voss, the twins Pip and Nova, Professor Sella
Marr, signal keeper Old Bram — and Orbit the station cat — ride from Vesper
Base through the Glass Observatory Car and Pinewood Crossing to the Summit
Dome, then back down to the Comet Festival at dawn. Something small has
changed in every picture. Find it before the car leaves.

## How to play

- Two near-identical pictures sit side by side. Click (or tap) either one to
  mark a difference; found differences get a gold star ring on **both**
  pictures, and the big counter shows how many are left.
- Wrong marks cost 5 seconds and break your combo. Fast consecutive finds
  build the Conductor's Combo for bonus points.
- Tools: **H** star-chart hint (rings a region, never the exact spot, 3 per
  station), **L** magnifier lens, hold **B** to blink-compare the right
  picture against the left, **P** pause, **M** mute, **R** restart.
- Keyboard only works too: arrows/WASD steer the brass cursor, Enter marks.
- Clear a station to unlock the next; earn up to 3 stars per station for
  accuracy and speed. Best score and progress save in `localStorage`.

## The five stations (13 differences each, 65 in all)

1. **Vesper Base** — the last car, a platform clock, luggage and one cat.
2. **Glass Observatory Car** — arched windows, a star chart, four passengers.
3. **Pinewood Crossing** — a viaduct, a signal cabin, deer and an owl.
4. **Summit Dome** — the great telescope, a comet and a star party.
5. **Comet Festival** — dawn, stalls, a carousel and the whole village.

Differences are hidden by design: clock times and timetable minutes, lit and
unlit lamps, swapped digits, recoloured scarves and suitcases, missing
passengers, a planet losing its ring, a snowman's nose flipping direction.

## Running it

The game is plain static files under `game/` with no build step, no library
and no network requests; every picture is painted in code on canvas and every
sound is synthesised with WebAudio. Serve `game/` with any static file server
and open `index.html` in a desktop browser:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) is the make.fun hand-in program:
it copies `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`)
and writes `dossier.json` with `buildDossier` from the kit's vendored
`vendor/makefun-game.ts`.

## Source layout

- `game/src/painter-kit.js` — shared flat-illustration brushes (people, cat,
  pines, lamps, signs, bunting, seeded starfields).
- `game/src/scene-*.js` — one painter per station; each draws both panels
  from a single function with difference flags, so the pictures match
  exactly except for the 13 named differences.
- `game/src/difference-engine.js` — marking, combo scoring, wrong-click
  penalties, region hints, countdown and star grading.
- `game/src/hud-and-screens.js` — header counter, found pips, timer pressure
  bar, footer buttons, station-map menu, clear/timeout/victory cards, lens.
- `game/src/input-cursor.js` — mouse, touch and the brass keyboard cursor.
- `game/src/audio-synth.js` — WebAudio chimes, whistle, wind and cable hum.
- `game/src/main.js` — boot, campaign flow, panel cache, frame loop.
