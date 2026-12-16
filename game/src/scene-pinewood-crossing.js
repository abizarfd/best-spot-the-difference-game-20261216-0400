// scene-pinewood-crossing.js — Station 3: Pinewood Crossing over the gorge.
// A viaduct, a signal cabin, deer at the treeline and an owl who has seen
// everything. 13 differences, quieter than the last set.
'use strict';
(function () {
  const K = VF.kit;

  function deer(c, x, groundY, s, flip, antlers) {
    const dir = flip ? -1 : 1, fur = '#9a6a44', dark = '#6e4a2e';
    K.ell(c, x, groundY + 2, 30 * s, 5 * s, 'rgba(10,12,34,0.3)');
    for (const dx of [-20, -12, 14, 22]) {
      K.line(c, x + dx * s, groundY - 34 * s, x + dx * s, groundY, dark, 5 * s);
      K.fillRr(c, x + dx * s - 4 * s, groundY - 4 * s, 9 * s, 4.5 * s, 2 * s, '#3a2a1c');
    }
    K.ell(c, x, groundY - 44 * s, 32 * s, 17 * s, fur);
    K.ell(c, x - dir * 6 * s, groundY - 38 * s, 20 * s, 10 * s, 'rgba(253,246,224,0.5)');
    for (let i = 0; i < 5; i++) K.circ(c, x + (-18 + i * 9) * s, groundY - (50 - (i % 2) * 7) * s, 2.4 * s, 'rgba(253,246,224,0.75)');
    K.poly(c, [[x + dir * 24 * s, groundY - 52 * s], [x + dir * 40 * s, groundY - 78 * s],
               [x + dir * 50 * s, groundY - 72 * s], [x + dir * 34 * s, groundY - 42 * s]], fur);
    K.ell(c, x + dir * 50 * s, groundY - 76 * s, 13 * s, 9 * s, fur, dir * 0.5);
    K.circ(c, x + dir * 61 * s, groundY - 72 * s, 3.4 * s, '#2a1c12');
    K.circ(c, x + dir * 48 * s, groundY - 79 * s, 2.6 * s, '#1c1428');
    K.ell(c, x + dir * 40 * s, groundY - 84 * s, 7 * s, 3.6 * s, dark, dir * -0.7);
    if (antlers) {
      for (const side of [-1, 1]) {
        const bx = x + dir * (44 + side * 3) * s, by = groundY - 84 * s;
        K.line(c, bx, by, bx + dir * 4 * s, by - 20 * s, '#d9c39a', 3.4 * s);
        K.line(c, bx + dir * 2 * s, by - 10 * s, bx + dir * 11 * s, by - 16 * s, '#d9c39a', 2.6 * s);
        K.line(c, bx + dir * 3.4 * s, by - 16 * s, bx + dir * 12 * s, by - 24 * s, '#d9c39a', 2.6 * s);
      }
    }
    K.poly(c, [[x - dir * 30 * s, groundY - 52 * s], [x - dir * 40 * s, groundY - 40 * s],
               [x - dir * 28 * s, groundY - 36 * s]], '#fdf6e0');
  }

  function paintPinewoodCrossing(c, v) {
    const pick = (left, right) => (v ? right : left);
    K.grad(c, 0, 0, 560, 420, [[0, '#101838'], [0.6, '#24306a'], [1, '#3a4a8c']]);
    K.starfield(c, 3307, 110, 230, 0.95);
    K.moon(c, 66, 54, 21, 0);
    K.ridge(c, 240, [[0, 210], [90, 140], [170, 205], [265, 128], [355, 200], [450, 148], [560, 205]],
      '#2c3563', '#dfe9fb');
    // Far pine forest band.
    for (let i = 0; i < 14; i++)
      K.pine(c, 14 + i * 41, 268 - (i % 3) * 8, 62 + (i % 4) * 13, i % 2 ? '#1d4a44' : '#173c36', true);
    K.snowGround(c, 252, '#dfe8fa');

    // The gorge and its half-frozen river.
    K.poly(c, [[150, 420], [196, 318], [330, 306], [392, 420]], '#39406e');
    K.poly(c, [[196, 318], [330, 306], [352, 420], [216, 420]], '#2a5d7d');
    K.poly(c, [[232, 420], [252, 322], [292, 318], [306, 420]], '#3d7ea6');
    const floes = v ? [[238, 352], [292, 382], [258, 404]] : [[238, 352], [292, 382], [258, 404], [312, 344]];
    for (const f of floes) K.ell(c, f[0], f[1], 17, 6, 'rgba(240,248,255,0.9)');
    // diff: ice-floe (one floe melts away)
    if (!v) { // diff: moon-reflection shimmering on the water
      c.globalAlpha = 0.75;
      for (let i = 0; i < 5; i++) K.fillRr(c, 262 - i * 3, 330 + i * 15, 22 + i * 6, 3.4, 1.7, '#ffeeb8');
      c.globalAlpha = 1;
    }

    // Stone viaduct arches carrying the track across the gorge.
    K.fillRr(c, 120, 268, 320, 16, 4, '#5a5f85');
    for (let i = 0; i < 4; i++) {
      const x = 138 + i * 78;
      K.fillRr(c, x, 284, 22, 96, 4, '#4a4f75');
      c.beginPath(); c.arc(x + 49, 316, 27, Math.PI, 0);
      c.strokeStyle = '#4a4f75'; c.lineWidth = 13; c.stroke();
    }
    for (let i = 0; i < 12; i++) K.line(c, 126 + i * 27, 268, 126 + i * 27, 256, '#3a3355', 3.4);
    K.line(c, 118, 258, 444, 258, '#3a3355', 4);
    K.line(c, 118, 272, 444, 272, '#2a2f52', 3);
    // Lanterns along the viaduct rail; the third is dark on the right.
    for (let i = 0; i < 4; i++)
      K.glowLamp(c, 162 + i * 80, 250, 5.5, i === 2 ? pick(true, false) : true);
    // diff: viaduct-lantern
    // The little car crossing, silhouettes in its windows.
    c.save(); c.translate(300, 214);
    K.fillRr(c, -52, -40, 104, 52, 9, '#2e8b8b');
    K.fillRr(c, -58, -52, 116, 14, 7, '#26305e');
    K.text(c, 'VESPER', 0, -45, 11, '#ffe9b0');
    for (let i = 0; i < 3; i++) K.litWindow(c, -44 + i * 32, -30, 26, 30, true, '#17403d');
    K.circ(c, -31, -12, 6, '#3a2c50'); K.fillRr(c, -38, -7, 14, 9, 4, '#3a2c50');
    K.circ(c, 1, -12, 6, '#5d2f3e'); K.fillRr(c, -6, -7, 14, 9, 4, '#5d2f3e');
    if (!v) { K.circ(c, 33, -12, 6, '#26305e'); K.fillRr(c, 26, -7, 14, 9, 4, '#26305e'); }
    // diff: car-passenger (third silhouette gone)
    K.fillRr(c, -52, 6, 104, 7, 3, '#f2c14e');
    K.circ(c, 36, 20, 8, '#2a2f52'); K.circ(c, -36, 20, 8, '#2a2f52');
    K.glowLamp(c, 56, -16, 6, true);
    c.restore();

    // Signal cabin on the left bank, keeper's window warm.
    K.fillRr(c, 26, 286, 104, 76, 4, '#7a4a35');
    for (let i = 0; i < 5; i++) K.line(c, 26, 300 + i * 15, 130, 300 + i * 15, 'rgba(50,30,18,0.4)', 2);
    K.poly(c, [[16, 290], [78, 244], [140, 290]], '#3d2c50');
    K.poly(c, [[16, 290], [78, 244], [140, 290], [128, 290], [78, 254], [28, 290]], '#eef3ff');
    K.litWindow(c, 42, 306, 32, 36, true);
    // Curtain half-drawn; it swaps sides.
    K.fillRr(c, pick(42, 58), 306, 16, 36, 2, '#b23a48');     // diff: cabin-curtain
    K.fillRr(c, 92, 310, 28, 52, 4, '#4a3220');
    K.circ(c, 114, 338, 2.6, '#f2c14e');
    K.signBoard(c, 34, 268, 88, 20, 'PINEWOOD', '#26305e', '#ffe9b0', 12);
    // Woodpile beside the cabin; the top log is taken in.
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
        const x = 142 + i * 17 + row * 8, y = 356 - row * 15;
        if (row === 2 && i === 2 && v) continue;              // diff: woodpile-log
        K.circ(c, x, y, 8, '#a9713f'); K.ring(c, x, y, 8, '#6b4e33', 2);
        K.ring(c, x, y, 3.6, '#c98a4b', 1.6);
      }
    // Crossing sign with its number; the number changes.
    K.line(c, 470, 356, 470, 282, '#3a3355', 5);
    K.poly(c, [[438, 262], [502, 292], [502, 306], [438, 276]], '#fdf6e0');
    K.poly(c, [[502, 262], [438, 292], [438, 306], [502, 276]], '#fdf6e0');
    K.text(c, 'VESPER', 470, 276, 11, '#26305e');
    K.signBoard(c, 452, 310, 36, 26, pick('3', '5'), '#b23a48', '#ffffff', 17);
    // diff: crossing-number
    // Signal gantry light: green for go, red in the right picture.
    K.line(c, 516, 356, 516, 262, '#232946', 5);
    K.fillRr(c, 504, 224, 24, 42, 6, '#1c2140');
    K.glowLamp(c, 516, 236, 6, !!v, '#ff6a5e');
    K.glowLamp(c, 516, 254, 6, !v, '#5ee08a');                // diff: signal-light

    // Deer at the treeline; the fawn steps behind a pine in the right picture.
    deer(c, 452, 398, 0.92, true, true);
    if (!v) deer(c, 382, 404, 0.52, true, false);             // diff: missing-fawn
    else K.pine(c, 382, 408, 74, '#1d4a44', true);
    // Owl in the big foreground pine; its eyes close in the right picture.
    K.pine(c, 40, 420, 168, '#173c36', true);
    K.ell(c, 58, 300, 13, 17, '#8a653f');
    K.circ(c, 58, 286, 11, '#a97d4f');
    K.poly(c, [[49, 278], [52, 268], [56, 277]], '#8a653f');
    K.poly(c, [[61, 277], [66, 268], [68, 278]], '#8a653f');
    if (v) { // diff: owl-asleep
      K.line(c, 50, 286, 56, 286, '#2a1c12', 2.2);
      K.line(c, 61, 286, 67, 286, '#2a1c12', 2.2);
    } else {
      K.circ(c, 53, 286, 4.4, '#fdf6e0'); K.circ(c, 64, 286, 4.4, '#fdf6e0');
      K.circ(c, 53, 286, 2.2, '#1c1428'); K.circ(c, 64, 286, 2.2, '#1c1428');
    }
    K.poly(c, [[55, 291], [61, 291], [58, 295]], '#e8973e');
    K.ell(c, 58, 306, 8, 10, 'rgba(253,246,224,0.65)');
    // Garland of coloured bulbs on the cabin eaves; one bulb changes colour.
    K.bulbString(c, 22, 292, 134, 292, 13, 7, -1, '#ffd678');
    K.glowLamp(c, 86, 313, 4.6, true, pick('#ffd678', '#7ad0ff')); // diff: garland-bulb
    // Sled leaning by the cabin, scarf draped over it; the scarf changes.
    c.save(); c.translate(168, 392); c.rotate(-0.16);
    K.line(c, -34, 14, 38, 14, '#6b4e33', 4);
    K.line(c, 38, 14, 48, 4, '#6b4e33', 4);
    for (let i = 0; i < 4; i++) K.fillRr(c, -32 + i * 18, -2, 13, 12, 3, '#b23a48');
    K.fillRr(c, -6, -12, 26, 8, 4, pick('#2e8b8b', '#f2c14e')); // diff: sled-scarf
    K.fillRr(c, 14, -6, 7, 16, 3, pick('#2e8b8b', '#f2c14e'));
    c.restore();
    // Snowman by the crossing sign; his carrot nose flips direction.
    K.circ(c, 416, 388, 21, '#f4f8ff'); K.circ(c, 416, 354, 15, '#f4f8ff');
    K.circ(c, 411, 350, 2.2, '#1c1428'); K.circ(c, 421, 350, 2.2, '#1c1428');
    const noseDir = pick(1, -1);
    K.poly(c, [[416 + noseDir * 3, 354], [416 + noseDir * 20, 357], [416 + noseDir * 3, 359]], '#e4572e');
    // diff: snowman-nose
    K.fillRr(c, 402, 362, 28, 7, 3.5, '#2e8b8b');
    K.fillRr(c, 424, 366, 7, 18, 3, '#2e8b8b');
    K.circ(c, 416, 382, 2.6, '#1c1428'); K.circ(c, 416, 394, 2.6, '#1c1428');
    K.line(c, 398, 380, 378, 364, '#6b4e33', 3.4);
    K.line(c, 434, 380, 454, 366, '#6b4e33', 3.4);
    K.fallingSnow(c, 99, 40, 0);
  }

  VF.scenes.push({
    id: 'pinewood-crossing', name: 'Station 3 · Pinewood Crossing', short: 'Pinewood',
    host: 'Old Bram, signal keeper', time: 180, paint: paintPinewoodCrossing,
    intro: 'Halfway up. Bram keeps the signal green and the owl keeps watch. Something down there moved…',
    diffs: [
      { id: 'ice-floe', x: 312, y: 344, r: 26, label: 'an ice floe melted away' },
      { id: 'moon-reflection', x: 276, y: 362, r: 34, label: 'the moon stopped reflecting' },
      { id: 'viaduct-lantern', x: 322, y: 250, r: 26, label: 'a viaduct lantern went dark' },
      { id: 'car-passenger', x: 333, y: 202, r: 28, label: 'a car passenger vanished' },
      { id: 'cabin-curtain', x: 58, y: 324, r: 28, label: 'the cabin curtain swapped sides' },
      { id: 'woodpile-log', x: 176, y: 326, r: 26, label: 'a log left the woodpile' },
      { id: 'crossing-number', x: 470, y: 323, r: 28, label: 'the crossing number changed' },
      { id: 'signal-light', x: 516, y: 245, r: 30, label: 'the signal turned red' },
      { id: 'missing-fawn', x: 382, y: 376, r: 36, label: 'the fawn hid behind a pine' },
      { id: 'owl-asleep', x: 58, y: 292, r: 28, label: 'the owl fell asleep' },
      { id: 'garland-bulb', x: 86, y: 310, r: 24, label: 'a garland bulb turned blue' },
      { id: 'sled-scarf', x: 172, y: 386, r: 30, label: 'the sled scarf changed colour' },
      { id: 'snowman-nose', x: 416, y: 356, r: 28, label: "the snowman's nose flipped" },
    ],
  });
})();
