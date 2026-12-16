// scene-comet-festival.js — Station 5: Comet Festival at dawn, back at base.
// The whole village turned out: stalls, a carousel, balloons, cocoa and the
// decorated car. 13 differences hidden in the busiest picture of the night.
'use strict';
(function () {
  const K = VF.kit;

  function stall(c, x, groundY, awningA, awningB, sign, signCol) {
    K.fillRr(c, x, groundY - 74, 108, 74, 4, '#7a4a35');
    for (let i = 0; i < 5; i++) K.line(c, x, groundY - 60 + i * 15, x + 108, groundY - 60 + i * 15, 'rgba(50,30,18,0.4)', 2);
    K.fillRr(c, x - 6, groundY - 46, 120, 10, 4, '#8a653f');
    for (let i = 0; i < 6; i++) // striped awning
      K.poly(c, [[x - 10 + i * 21, groundY - 96], [x + 11 + i * 21, groundY - 96],
                 [x + 6 + i * 21, groundY - 74], [x - 14 + i * 21, groundY - 74]],
        i % 2 ? awningA : awningB);
    K.signBoard(c, x + 14, groundY - 70, 80, 20, sign, '#fdf6e0', signCol, 12);
    K.line(c, x + 4, groundY - 96, x + 4, groundY, '#4a3220', 4);
    K.line(c, x + 104, groundY - 96, x + 104, groundY, '#4a3220', 4);
  }

  function paintCometFestival(c, v) {
    const pick = (left, right) => (v ? right : left);
    // Dawn sky: indigo melting into apricot over the ridge.
    K.grad(c, 0, 0, 560, 420, [[0, '#232a5e'], [0.42, '#6a4a7d'], [0.72, '#d97a5e'], [1, '#f2a65e']]);
    K.starfield(c, 5501, 60, 130, 0.55);
    // Rising sun with rays; one ray is missing in the right picture.
    const rays = v ? 7 : 8;
    for (let i = 0; i < rays; i++) {
      const a = Math.PI + (i / 7) * Math.PI;
      K.line(c, 498 + Math.cos(a) * 32, 158 + Math.sin(a) * 32,
              498 + Math.cos(a) * 46, 158 + Math.sin(a) * 46, 'rgba(255,214,120,0.9)', 4);
    } // diff: sun-ray
    K.circ(c, 498, 158, 28, '#ffd678');
    K.circ(c, 498, 158, 22, '#ffe9b0');
    K.ridge(c, 280, [[0, 252], [80, 196], [160, 244], [250, 190], [340, 240], [440, 200], [560, 246]],
      '#3a3568', '#f6e3d8');
    // Firework bursts fading into dawn; one changes colour.
    function firework(x, y, r, col) {
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5;
        K.line(c, x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35,
                x + Math.cos(a) * r, y + Math.sin(a) * r, col, 2.6);
        K.circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 2.6, col);
      }
      K.circ(c, x, y, 3.4, '#ffffff');
    }
    firework(88, 72, 34, pick('#ff8ab0', '#7ad0ff'));         // diff: firework-colour
    firework(300, 52, 26, '#ffd678');
    firework(430, 96, 22, '#9fe8c0');
    K.snowGround(c, 300, '#f3e9e4');

    // Festival banner strung between poles; its star count changes.
    K.line(c, 44, 118, 44, 330, '#3a3355', 5);
    K.line(c, 516, 118, 516, 330, '#3a3355', 5);
    K.fillRr(c, 92, 104, 376, 44, 8, '#26305e');
    K.strokeRr(c, 92, 104, 376, 44, 8, '#f2c14e', 3);
    K.text(c, 'COMET FESTIVAL', 280, 127, 27, '#ffe9b0');
    const bannerStars = v ? [120, 440] : [120, 280, 440];
    for (const x of bannerStars) K.star(c, x, x === 280 ? 113 : 126, x === 280 ? 7 : 10, '#f2c14e');
    // diff: banner-star (the small star above the words)
    K.bunting(c, 44, 122, 92, 112, 10, ['#e4572e', '#f2c14e', '#2e8b8b'], 3, false);
    K.bunting(c, 468, 112, 516, 122, 10, ['#2e8b8b', '#e88ca0', '#f2c14e'], 3, false);
    // Bulb strings swooping over the square; one bulb is dark on the right.
    K.bulbString(c, 44, 150, 280, 168, 26, 9, v ? 4 : -1, '#ffd678'); // diff: dark-bulb
    K.bulbString(c, 280, 168, 516, 150, 26, 9, -1, '#ffd678');

    // The decorated funicular car, garlanded, headlamp still on.
    c.save(); c.translate(280, 268);
    K.fillRr(c, -86, -52, 172, 66, 12, '#b23a48');
    K.fillRr(c, -94, -68, 188, 18, 9, '#26305e');
    K.text(c, 'VESPER', 0, -59, 14, '#ffe9b0');
    for (let i = 0; i < 4; i++) K.litWindow(c, -74 + i * 40, -40, 32, 36, true, '#5d1f28');
    K.bunting(c, -86, -44, 86, -44, 14, ['#f2c14e', '#2e8b8b', '#e88ca0', '#e4572e'], 8, false);
    K.fillRr(c, -86, 6, 172, 8, 3, '#f2c14e');
    K.circ(c, 62, 22, 10, '#2a2f52'); K.circ(c, -62, 22, 10, '#2a2f52');
    K.glowLamp(c, 92, -22, 8, pick(true, false));             // diff: car-headlamp
    K.ring(c, -92, -22, 11, '#2e7d5b', 6);
    K.circ(c, -92, -11, 4, '#e4572e');
    c.restore();
    K.line(c, 120, 306, 440, 306, '#4a3a2c', 5);
    for (let i = 0; i < 11; i++) K.line(c, 132 + i * 30, 300, 132 + i * 30, 312, '#6b4e33', 4);

    // Stalls: star maps on the left, mittens and cocoa on the right.
    stall(c, 18, 404, '#b23a48', '#fdf6e0', pick('MAPS 10¢', 'MAPS 15¢'), '#26305e');
    // diff: map-price
    for (let i = 0; i < 3; i++) { // rolled star maps in a bucket
      K.fillRr(c, 34 + i * 14, 352, 10, 34, 5, '#fdf6e0');
      K.star(c, 39 + i * 14, 362, 3.4, '#26305e');
    }
    K.poly(c, [[28, 384], [84, 384], [78, 404], [34, 404]], '#2e8b8b');
    stall(c, 434, 404, pick('#2e8b8b', '#5d4a9e'), '#fdf6e0', 'MITTENS', '#7e2733');
    // diff: awning-colour (right stall)
    for (let i = 0; i < 4; i++) // mitten pairs on a line
      K.circ(c, 452 + i * 24, 356, 7, ['#e4572e', '#f2c14e', '#e88ca0', '#2e8b8b'][i]);
    K.line(c, 442, 348, 534, 348, '#3a3355', 2);
    // Prize star plush on the mitten stall; it changes colour.
    K.star(c, 488, 386, 15, pick('#f2c14e', '#e88ca0'));      // diff: prize-star
    K.circ(c, 484, 384, 2, '#26224a'); K.circ(c, 492, 384, 2, '#26224a');

    // Little carousel between the stalls and the car, one horse recoloured.
    K.line(c, 150, 404, 150, 316, '#5d2f3e', 6);
    K.poly(c, [[104, 322], [150, 288], [196, 322]], '#b23a48');
    K.poly(c, [[104, 322], [150, 288], [196, 322], [182, 322], [150, 298], [118, 322]], '#fdf6e0');
    K.star(c, 150, 284, 8, '#f2c14e');
    K.ell(c, 150, 404, 52, 9, '#5d2f3e');
    const horseCols = ['#fdf6e0', pick('#e88ca0', '#7ad0ff'), '#c98a5e'];
    for (let i = 0; i < 3; i++) {
      const hx = 116 + i * 34, hy = 368 + (i % 2) * 10;
      K.line(c, hx, 322, hx, hy - 14, '#c9a24b', 3);
      K.ell(c, hx, hy, 15, 8.5, horseCols[i]);
      K.poly(c, [[hx + 10, hy - 4], [hx + 20, hy - 14], [hx + 24, hy - 8], [hx + 15, hy + 2]], horseCols[i]);
      K.circ(c, hx + 21, hy - 11, 1.8, '#26224a');
      K.fillRr(c, hx - 7, hy - 9, 13, 8, 3, '#b23a48');
      K.line(c, hx - 10, hy + 6, hx - 13, hy + 17, horseCols[i], 4);
      K.line(c, hx + 10, hy + 6, hx + 14, hy + 16, horseCols[i], 4);
      K.poly(c, [[hx - 14, hy - 3], [hx - 22, hy + 8], [hx - 12, hy + 7]], '#8a653f');
    } // diff: carousel-horse (middle horse)

    // Crowd: Mirela with her lantern, the twins, Sella, Bram, neighbours.
    K.person(c, 226, 404, 88, { coat: '#26305e', hatStyle: 'cap', scarf: '#e4572e',
      mitten: '#f2c14e', wave: true });
    K.line(c, 248, 356, 258, 366, '#3a3355', 3);
    K.fillRr(c, 250, 366, 17, 22, 4, '#26305e');
    K.glowLamp(c, 258, 377, 6, pick(true, false));            // diff: mirela-lantern
    K.person(c, 322, 406, 60, { coat: '#2e8b8b', hat: '#e4572e', hatBand: '#fdf6e0',
      scarf: '#f2c14e', mitten: '#e4572e', wave: true });
    // Pip's comet balloon; it changes colour.
    K.line(c, 343, 356, 356, 316, 'rgba(38,34,74,0.8)', 1.8);
    K.ell(c, 358, 300, 15, 18, pick('#e4572e', '#2e8b8b'));   // diff: balloon
    K.star(c, 358, 300, 7, '#fdf6e0');
    K.poly(c, [[354, 317], [362, 317], [358, 323]], pick('#e4572e', '#2e8b8b'));
    K.person(c, 392, 406, 60, { coat: '#e88ca0', hat: '#5d4a9e', hatBand: '#f2c14e',
      scarf: '#2e8b8b', mitten: '#5d4a9e', flip: true });
    K.person(c, 96, 406, 84, { coat: '#5d4a9e', hatStyle: 'earflap', hat: '#3a2c50',
      scarf: '#f2c14e', mitten: '#f2c14e', skin: '#c98a5e' });
    K.person(c, 486, 330, 78, { coat: '#4a5d3a', hatStyle: 'flat', hat: '#6b4e33',
      scarf: '#b23a48', mitten: '#6b4e33', skin: '#c98a5e', flip: true });
    // A neighbour in a bobble hat by the map stall; the bobble changes.
    K.person(c, 140, 408, 80, { coat: '#d97a2e', hat: '#2e6b6b', hatBand: '#fdf6e0',
      bobble: pick('#fdf6e0', '#e4572e'), scarf: '#7e2733', mitten: '#2e6b6b' });
    // diff: neighbour-bobble
    // Orbit, festival royalty, crowned on a crate — or bow-tied.
    K.woodenCrate(c, 252, 374, 44, 34, '#a9713f', null);
    K.cat(c, 274, 378, 0.95, '#e8973e', '#b23a48', false);
    if (v) { // diff: cat-crown (crown becomes a bow)
      K.poly(c, [[262, 336], [272, 344], [262, 352]], '#e88ca0');
      K.poly(c, [[286, 336], [276, 344], [286, 352]], '#e88ca0');
      K.circ(c, 274, 344, 4, '#b25a78');
    } else {
      K.poly(c, [[260, 342], [260, 330], [268, 337], [274, 328], [280, 337], [288, 330], [288, 342]], '#f2c14e');
      K.circ(c, 274, 338, 2.6, '#b23a48');
    }
    // Confetti in the dawn air, same both pictures.
    const rnd = K.seeded(808);
    const confCols = ['#e4572e', '#f2c14e', '#2e8b8b', '#e88ca0', '#7ad0ff'];
    for (let i = 0; i < 46; i++) {
      c.save();
      c.translate(rnd() * 560, 160 + rnd() * 220);
      c.rotate(rnd() * Math.PI);
      K.fillRr(c, -3.4, -1.6, 6.8, 3.2, 1.4, confCols[i % confCols.length]);
      c.restore();
    }
  }

  VF.scenes.push({
    id: 'comet-festival', name: 'Station 5 · Comet Festival', short: 'Comet Festival',
    host: 'The whole village', time: 210, paint: paintCometFestival,
    intro: 'Dawn, cocoa, and the comet fading overhead. Everyone is here — and so are the last differences.',
    diffs: [
      { id: 'sun-ray', x: 498, y: 130, r: 34, label: 'the sun lost a ray' },
      { id: 'firework-colour', x: 88, y: 72, r: 38, label: 'a firework changed colour' },
      { id: 'banner-star', x: 280, y: 113, r: 24, label: 'a banner star vanished' },
      { id: 'dark-bulb', x: 162, y: 188, r: 28, label: 'a festival bulb went dark' },
      { id: 'car-headlamp', x: 372, y: 246, r: 28, label: "the car's headlamp went out" },
      { id: 'map-price', x: 72, y: 344, r: 32, label: 'the star-map price went up' },
      { id: 'awning-colour', x: 488, y: 322, r: 36, label: 'a stall awning changed colour' },
      { id: 'prize-star', x: 488, y: 386, r: 26, label: 'the prize star changed colour' },
      { id: 'carousel-horse', x: 150, y: 378, r: 32, label: 'a carousel horse changed colour' },
      { id: 'mirela-lantern', x: 258, y: 377, r: 26, label: "Mirela's lantern went out" },
      { id: 'balloon', x: 358, y: 300, r: 30, label: "Pip's balloon changed colour" },
      { id: 'neighbour-bobble', x: 140, y: 332, r: 26, label: "a neighbour's bobble changed" },
      { id: 'cat-crown', x: 274, y: 338, r: 28, label: "Orbit's crown became a bow" },
    ],
  });
})();
