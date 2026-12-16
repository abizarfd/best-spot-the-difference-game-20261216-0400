// scene-base-station.js — Station 1: Vesper Base at 23:55, the last car up.
// Conductor Mirela Voss waves the twins Pip and Nova aboard while Orbit the
// station cat supervises the luggage. 13 differences, the gentlest set.
'use strict';
(function () {
  const K = VF.kit;

  function paintBaseStation(c, v) {
    const pick = (left, right) => (v ? right : left);
    // Night sky, moon and the Vesper ridge behind the station.
    K.grad(c, 0, 0, 560, 420, [[0, '#141c44'], [0.55, '#27336b'], [1, '#3d4a86']]);
    K.starfield(c, 1101, 90, 210, 0.95);
    K.moon(c, 492, 52, 24, pick(0, 1));                       // diff: moon-phase
    K.ridge(c, 250, [[0, 238], [70, 168], [138, 224], [215, 150], [292, 218], [368, 164], [448, 226], [560, 186]],
      '#2c3563', '#dfe9fb');
    K.ridge(c, 300, [[0, 292], [110, 246], [230, 288], [350, 240], [470, 286], [560, 258]], '#232a52', null);
    // Pines on the left shoulder; one vanishes in the right picture.
    K.pine(c, 26, 318, 96, '#1d4a44', true);
    K.pine(c, 58, 326, 72, '#256055', true);
    if (!v) K.pine(c, 88, 330, 56, '#1d4a44', true);          // diff: missing-pine
    K.pine(c, 528, 322, 84, '#1d4a44', true);
    K.snowGround(c, 318, '#e8eefc');

    // The incline track climbing away to the right, sleepers and cable.
    K.line(c, 330, 392, 560, 238, '#4a3a2c', 5);
    K.line(c, 344, 398, 560, 252, '#4a3a2c', 5);
    for (let i = 0; i < 9; i++) {
      const t = i / 8, x = 338 + t * 214, y = 394 - t * 148;
      K.line(c, x - 8, y + 7, x + 10, y - 6, '#6b4e33', 4);
    }
    K.line(c, 392, 330, 560, 196, 'rgba(220,228,255,0.75)', 1.8);

    // Station house: stone walls, steep snow roof, chimney smoke.
    K.fillRr(c, 108, 196, 196, 128, 4, '#8a5a44');
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 6; col++)
        K.strokeRr(c, 114 + col * 32 + (row % 2) * 14, 204 + row * 24, 28, 18, 3, 'rgba(60,36,24,0.35)', 1.4);
    K.poly(c, [[94, 202], [206, 128], [318, 202]], '#5d2f3e');
    K.poly(c, [[94, 202], [206, 128], [318, 202], [306, 202], [206, 140], [106, 202]], '#eef3ff');
    K.fillRr(c, 262, 132, 20, 38, 3, '#6e4636');
    K.ell(c, 276, 118, 10, 7, 'rgba(235,240,255,0.75)');
    K.ell(c, 288, 104, 13, 9, 'rgba(235,240,255,0.55)');
    K.ell(c, 304, 90, 16, 10, 'rgba(235,240,255,0.38)');
    K.signBoard(c, 140, 176, 132, 26, 'VESPER BASE', '#26305e', '#ffe9b0', 16);
    K.clockFace(c, 206, 232, 21, pick(11.92, 0.1) * Math.PI / 6, pick(11, 1) * Math.PI / 6);
    // diff: clock-time (23:55 on the left, 00:05 on the right)
    K.litWindow(c, 126, 224, 34, 42, true);
    K.litWindow(c, 252, 224, 34, 42, pick(true, false));      // diff: dark-window
    K.litWindow(c, 126, 282, 34, 34, true);
    // Arched door with a wreath; the wreath bow changes colour.
    K.fillRr(c, 184, 268, 44, 56, 20, '#3d2c50');
    K.strokeRr(c, 184, 268, 44, 56, 20, '#241d3d', 3);
    K.ring(c, 206, 288, 11, '#2e7d5b', 6);
    K.circ(c, 198, 280, 3, '#e4572e'); K.circ(c, 214, 280, 3, '#e4572e');
    K.circ(c, 206, 299, 4.4, pick('#e4572e', '#f2c14e'));     // diff: wreath-bow
    K.circ(c, 220, 298, 2.6, '#f2c14e');
    // Notice board with the timetable; the departure minute changes.
    K.fillRr(c, 240, 282, 48, 40, 3, '#fdf6e0');
    K.strokeRr(c, 240, 282, 48, 40, 3, '#5d2f3e', 3);
    K.text(c, 'LAST CAR', 264, 292, 9, '#5d2f3e');
    K.text(c, pick('23:55', '23:45'), 264, 306, 14, '#b23a48'); // diff: timetable
    K.text(c, 'SUMMIT', 264, 317, 8, '#5d2f3e');
    // Bunting under the eaves; its colour order flips.
    K.bunting(c, 104, 206, 308, 206, 16, ['#e4572e', '#f2c14e', '#2e8b8b', '#e88ca0'], 9, !!v);
    // diff: bunting-order

    // The funicular car waiting on the incline, headlamp lit.
    c.save(); c.translate(448, 300); c.rotate(-0.565);
    K.fillRr(c, -58, -64, 116, 72, 10, '#b23a48');
    K.fillRr(c, -58, -64, 116, 16, 8, '#7e2733');
    K.fillRr(c, -64, -78, 128, 16, 8, '#26305e');
    K.text(c, 'VESPER', 0, -56, 13, '#ffe9b0');
    for (let i = 0; i < 3; i++) K.litWindow(c, -48 + i * 36, -44, 28, 34, true, '#5d1f28');
    K.fillRr(c, -58, -6, 116, 8, 3, '#f2c14e');
    K.circ(c, 44, 12, 8, '#2a2f52'); K.circ(c, -44, 12, 8, '#2a2f52');
    K.glowLamp(c, 62, -26, 7, true);
    c.restore();
    K.signBoard(c, 356, 196, 104, 24, pick('PLATFORM 1', 'PLATFORM 2'), '#fdf6e0', '#26305e', 13);
    // diff: platform-number
    K.line(c, 408, 220, 408, 268, '#3a3355', 4);

    // Platform lamps; the right-hand one is out in the right picture.
    K.lampPost(c, 96, 356, 74, true);
    K.lampPost(c, 512, 356, 74, pick(true, false));           // diff: lamp-out

    // People: Mirela waves, the twins wait, Old Bram guards his bag.
    K.person(c, 330, 368, 92, { coat: '#26305e', hatStyle: 'cap', scarf: pick('#e4572e', '#2e8b8b'),
      mitten: '#f2c14e', wave: true });                       // diff: mirela-scarf
    K.person(c, 150, 372, 62, { coat: '#2e8b8b', hat: '#e4572e', hatBand: '#fdf6e0',
      bobble: pick('#fdf6e0', '#f2c14e'), scarf: '#f2c14e', mitten: '#e4572e' });
    // diff: pip-bobble
    K.person(c, 188, 372, 62, { coat: '#e88ca0', hat: '#5d4a9e', hatBand: '#f2c14e',
      bobble: '#fdf6e0', scarf: '#2e8b8b', mitten: '#5d4a9e', flip: true });
    K.person(c, 262, 370, 88, { coat: '#4a5d3a', hatStyle: 'earflap', hat: '#6b4e33',
      scarf: '#b23a48', mitten: '#6b4e33', bag: '#7a4a21', skin: '#c98a5e' });
    // Luggage pile and crates; one suitcase changes colour.
    K.suitcase(c, 108, 378, 46, 30, pick('#2e8b8b', '#e4572e'), '#26305e'); // diff: suitcase
    K.suitcase(c, 118, 352, 38, 26, '#f2c14e', '#b23a48');
    K.woodenCrate(c, 470, 374, 40, 34, '#a9713f', 'TEA');
    K.woodenCrate(c, 478, 344, 32, 30, '#8a5a30', null);
    // Orbit the cat sits on the platform edge, star-tag collar on.
    K.cat(c, 404, 392, 1.05, '#e8973e', pick('#b23a48', '#2e8b8b'), false); // diff: cat-collar
    // Footprints in the snow toward the car.
    c.fillStyle = 'rgba(150,168,214,0.55)';
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.ellipse(300 + i * 22, 398 - (i % 2) * 7, 6, 3.4, -0.4, 0, Math.PI * 2);
      c.fill();
    }
    K.fallingSnow(c, 77, 46, 0);
  }

  VF.scenes.push({
    id: 'base-station', name: 'Station 1 · Vesper Base', short: 'Vesper Base',
    host: 'Conductor Mirela Voss', time: 150, paint: paintBaseStation,
    intro: 'Mirela waves Pip and Nova aboard the last car. Orbit the cat has already spotted something…',
    diffs: [
      { id: 'moon-phase', x: 492, y: 52, r: 30, label: 'the moon lost a bite' },
      { id: 'missing-pine', x: 88, y: 300, r: 34, label: 'a pine tree vanished' },
      { id: 'clock-time', x: 206, y: 232, r: 27, label: 'the station clock jumped ten minutes' },
      { id: 'dark-window', x: 269, y: 245, r: 27, label: 'a station window went dark' },
      { id: 'wreath-bow', x: 206, y: 292, r: 22, label: 'the wreath bow changed colour' },
      { id: 'timetable', x: 264, y: 302, r: 27, label: 'the last-car time changed' },
      { id: 'bunting-order', x: 206, y: 216, r: 34, label: 'the bunting colours reversed' },
      { id: 'platform-number', x: 408, y: 208, r: 34, label: 'the platform number changed' },
      { id: 'lamp-out', x: 512, y: 288, r: 28, label: 'a platform lamp went out' },
      { id: 'mirela-scarf', x: 330, y: 322, r: 26, label: "Mirela's scarf changed colour" },
      { id: 'pip-bobble', x: 150, y: 316, r: 22, label: "Pip's bobble turned gold" },
      { id: 'suitcase', x: 131, y: 393, r: 30, label: 'a suitcase changed colour' },
      { id: 'cat-collar', x: 404, y: 366, r: 26, label: "Orbit's collar changed colour" },
    ],
  });
})();
