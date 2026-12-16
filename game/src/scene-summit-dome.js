// scene-summit-dome.js — Station 4: the Summit Dome star party.
// Professor Sella Marr has the great telescope trained on the comet while the
// terrace fills with tripods, cocoa and charts. 13 differences, finer still.
'use strict';
(function () {
  const K = VF.kit;

  function tripodTelescope(c, x, groundY, s, tubeCol, flip) {
    const dir = flip ? -1 : 1;
    K.line(c, x, groundY - 34 * s, x - 20 * s, groundY, '#3a3355', 4 * s);
    K.line(c, x, groundY - 34 * s, x + 20 * s, groundY, '#3a3355', 4 * s);
    K.line(c, x, groundY - 34 * s, x, groundY, '#3a3355', 4 * s);
    c.save(); c.translate(x, groundY - 40 * s); c.rotate(dir * -0.62);
    K.fillRr(c, -8 * s, -9 * s, 62 * s, 18 * s, 8 * s, tubeCol);
    K.fillRr(c, 44 * s, -11 * s, 12 * s, 22 * s, 5 * s, '#f2c14e');
    K.fillRr(c, -18 * s, -5 * s, 12 * s, 10 * s, 4 * s, '#26305e');
    K.circ(c, 50 * s, 0, 6 * s, '#bfe3ff');
    c.restore();
    K.circ(c, x, groundY - 40 * s, 6 * s, '#26305e');
  }

  function paintSummitDome(c, v) {
    const pick = (left, right) => (v ? right : left);
    K.grad(c, 0, 0, 560, 420, [[0, '#0b1130'], [0.55, '#1d2860'], [1, '#33448c']]);
    K.starfield(c, 4409, 150, 260, 1);
    // The comet itself, tail streaming; its tail shortens in the right picture.
    const tail = pick(118, 74);
    const cg = c.createLinearGradient(452, 66, 452 - tail, 66 - tail * 0.42);
    cg.addColorStop(0, 'rgba(190,240,255,0.95)');
    cg.addColorStop(1, 'rgba(190,240,255,0)');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(452, 58); c.lineTo(452 - tail, 66 - tail * 0.42 - 7);
    c.lineTo(452 - tail, 66 - tail * 0.42 + 13); c.lineTo(452, 76);
    c.closePath(); c.fill();
    K.circ(c, 454, 67, 10, '#eafcff'); K.circ(c, 454, 67, 5.5, '#ffffff');
    // diff: comet-tail
    // A ringed planet keeping watch; its ring vanishes on the right.
    K.circ(c, 96, 74, 15, '#e8b06a');
    K.ell(c, 96, 74, 15, 5, 'rgba(184,106,58,0.55)');
    if (!v) {
      c.beginPath(); c.ellipse(96, 74, 30, 9, -0.28, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(253,230,180,0.9)'; c.lineWidth = 4; c.stroke();
    } // diff: planet-ring
    // The twins' constellation, the Kite; one corner star is missing.
    const kite = [[196, 58], [228, 84], [204, 118], [172, 92], [196, 58]];
    for (let i = 0; i < 4; i++)
      K.line(c, kite[i][0], kite[i][1], kite[i + 1][0], kite[i + 1][1], 'rgba(185,196,238,0.5)', 1.4);
    K.line(c, 196, 58, 204, 118, 'rgba(185,196,238,0.35)', 1.2);
    for (let i = 0; i < 4; i++) {
      if (v && i === 2) continue;                            // diff: kite-star
      K.star(c, kite[i][0], kite[i][1], 5, '#fff6d8');
    }
    K.ridge(c, 300, [[0, 282], [80, 226], [160, 272], [250, 218], [340, 268], [440, 224], [560, 270]],
      '#232a52', '#dfe9fb');
    K.snowGround(c, 300, '#e8eefc');

    // The observatory: stone drum, copper dome, open slit, great telescope.
    K.fillRr(c, 176, 238, 208, 92, 6, '#6e5a7d');
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 6; col++)
        K.strokeRr(c, 184 + col * 34 + (row % 2) * 15, 246 + row * 22, 30, 17, 3, 'rgba(40,30,60,0.4)', 1.4);
    c.beginPath(); c.arc(280, 242, 108, Math.PI, 0);
    c.fillStyle = '#3f7d74'; c.fill();
    c.beginPath(); c.arc(280, 242, 108, Math.PI, 0);
    c.strokeStyle = 'rgba(16,40,38,0.8)'; c.lineWidth = 3; c.stroke();
    for (let i = 1; i < 6; i++) { // dome ribs
      c.beginPath();
      c.ellipse(280, 242, 108 * Math.cos(i * Math.PI / 12), 108, 0, Math.PI, Math.PI * 2);
      c.strokeStyle = 'rgba(16,40,38,0.35)'; c.lineWidth = 2; c.stroke();
    }
    c.globalAlpha = 0.25; // snow cap on the dome shoulder
    c.beginPath(); c.arc(280, 242, 104, Math.PI * 1.08, Math.PI * 1.42);
    c.strokeStyle = '#ffffff'; c.lineWidth = 13; c.stroke();
    c.globalAlpha = 1;
    // Slit doors parted; the telescope barrel pokes through at an angle that
    // changes between pictures.
    K.poly(c, [[262, 242], [268, 140], [292, 140], [298, 242]], '#0b1130');
    c.save(); c.translate(280, 226); c.rotate(pick(-0.5, -0.86));
    K.fillRr(c, -13, -118, 26, 122, 10, '#c9a24b');
    K.fillRr(c, -16, -128, 32, 18, 7, '#26305e');
    K.circ(c, 0, -119, 8, '#bfe3ff');
    K.fillRr(c, -13, -70, 26, 9, 3, '#8a653f');
    c.restore();                                              // diff: telescope-angle
    K.poly(c, [[262, 242], [268, 140], [276, 140], [272, 242]], '#35655e');
    K.poly(c, [[298, 242], [292, 140], [284, 140], [288, 242]], '#35655e');
    // Flag on the dome finial; it changes colour.
    K.line(c, 280, 134, 280, 104, '#26305e', 3.4);
    K.poly(c, [[280, 104], [308, 111], [280, 120]], pick('#e4572e', '#2e8b8b')); // diff: dome-flag
    K.circ(c, 280, 102, 3.4, '#f2c14e');
    // Drum windows and door; one window goes dark.
    K.litWindow(c, 196, 262, 30, 38, true);
    K.litWindow(c, 334, 262, 30, 38, pick(true, false));      // diff: drum-window
    K.fillRr(c, 262, 272, 36, 58, 16, '#3d2c50');
    K.strokeRr(c, 262, 272, 36, 58, 16, '#241d3d', 3);
    K.circ(c, 290, 302, 2.6, '#f2c14e');
    K.signBoard(c, 222, 246, 116, 20, pick('SUMMIT · 2,847 m', 'SUMMIT · 2,874 m'), '#26305e', '#ffe9b0', 12);
    // diff: summit-height (digits swap)
    // Orbit naps on the dome steps wearing a tiny scarf; its colour changes.
    K.fillRr(c, 238, 330, 84, 10, 4, '#5a4a6e');
    K.cat(c, 330, 332, 0.9, '#e8973e', null, true);
    K.fillRr(c, 316, 306, 26, 7, 3.5, pick('#e4572e', '#5d4a9e')); // diff: cat-scarf
    K.fillRr(c, 336, 310, 6, 13, 3, pick('#e4572e', '#5d4a9e'));

    // Terrace: railing, lamps, bunting between poles.
    K.line(c, 16, 344, 544, 344, '#3a3355', 4);
    for (let i = 0; i < 18; i++) K.line(c, 24 + i * 30, 344, 24 + i * 30, 368, '#3a3355', 3);
    K.line(c, 16, 368, 544, 368, '#3a3355', 3);
    K.bunting(c, 30, 300, 176, 316, 20, ['#e4572e', '#f2c14e', '#2e8b8b', '#e88ca0'], 6, false);
    K.bunting(c, 384, 316, 530, 300, 20, ['#2e8b8b', '#e88ca0', '#f2c14e', '#e4572e'], 6, false);
    K.line(c, 30, 300, 30, 368, '#3a3355', 4);
    K.line(c, 530, 300, 530, 368, '#3a3355', 4);
    K.lampPost(c, 58, 404, 66, true);
    K.lampPost(c, 502, 404, 66, pick(true, false));           // diff: terrace-lamp

    // Star-party kit: tripods, chart easel, cocoa stand.
    tripodTelescope(c, 118, 404, 1, '#b23a48', false);
    tripodTelescope(c, 452, 404, 0.9, '#26305e', true);
    // Chart easel; the moon drawn on the chart changes phase.
    K.line(c, 168, 404, 186, 330, '#6b4e33', 4);
    K.line(c, 214, 404, 196, 330, '#6b4e33', 4);
    K.fillRr(c, 158, 318, 66, 52, 4, '#fdf6e0');
    K.strokeRr(c, 158, 318, 66, 52, 4, '#8a653f', 3);
    K.text(c, 'TONIGHT', 191, 328, 9, '#26305e');
    K.moon(c, 178, 350, 11, pick(0, 1));                      // diff: chart-moon
    K.star(c, 204, 342, 4.4, '#26305e'); K.star(c, 212, 356, 3.4, '#b23a48');
    K.line(c, 188, 356, 222, 362, 'rgba(38,48,94,0.6)', 1.6);
    // Cocoa stand with steaming urn; the mug row loses a mug.
    K.fillRr(c, 386, 356, 84, 10, 4, '#8a653f');
    K.fillRr(c, 392, 366, 8, 38, 3, '#6b4e33'); K.fillRr(c, 456, 366, 8, 38, 3, '#6b4e33');
    K.fillRr(c, 398, 322, 30, 34, 8, '#c9cedd');
    K.fillRr(c, 404, 314, 18, 10, 4, '#8a93ad');
    K.circ(c, 413, 344, 4, '#b23a48');
    c.globalAlpha = 0.7;
    K.ell(c, 410, 306, 5, 9, '#ffffff'); K.ell(c, 420, 296, 6, 11, '#ffffff');
    c.globalAlpha = 1;
    const mugs = v ? 3 : 4;
    for (let i = 0; i < mugs; i++)
      K.fillRr(c, 436 + i * 11, 344, 9, 11, 2.5, ['#e4572e', '#2e8b8b', '#f2c14e', '#e88ca0'][i]);
    // diff: cocoa-mugs
    K.signBoard(c, 392, 376, 72, 20, 'COCOA 5¢', '#fdf6e0', '#5d2f3e', 11);

    // People: Professor Sella points at the comet; the twins share a chart;
    // a guest peers through the red telescope.
    K.person(c, 262, 404, 90, { coat: '#5d4a9e', hatStyle: 'earflap', hat: '#3a2c50',
      scarf: pick('#f2c14e', '#e88ca0'), mitten: '#f2c14e', wave: true, skin: '#c98a5e' });
    // diff: sella-scarf
    K.person(c, 150, 406, 60, { coat: '#2e8b8b', hat: '#e4572e', hatBand: '#fdf6e0',
      scarf: '#f2c14e', mitten: '#e4572e' });
    K.person(c, 348, 406, 60, { coat: '#e88ca0', hat: '#5d4a9e', hatBand: '#f2c14e',
      scarf: '#2e8b8b', mitten: '#5d4a9e', flip: true });
    K.person(c, 92, 406, 84, { coat: '#b23a48', hat: '#26305e', hatBand: '#f2c14e',
      scarf: '#fdf6e0', mitten: '#26305e', flip: true });
    // Snow telescope sculpture by the rail; its star topper changes colour.
    K.poly(c, [[492, 404], [506, 372], [520, 404]], '#f4f8ff');
    c.save(); c.translate(506, 370); c.rotate(-0.6);
    K.fillRr(c, -6, -7, 40, 14, 7, '#f4f8ff');
    c.restore();
    K.star(c, 524, 352, 7, pick('#f2c14e', '#7ad0ff'));       // diff: snow-star
    K.fallingSnow(c, 55, 34, 0);
  }

  VF.scenes.push({
    id: 'summit-dome', name: 'Station 4 · Summit Dome', short: 'Summit Dome',
    host: 'Professor Sella Marr', time: 195, paint: paintSummitDome,
    intro: 'The dome slit opens and the comet slides into view. Sella counts the Kite stars twice…',
    diffs: [
      { id: 'comet-tail', x: 408, y: 52, r: 36, label: "the comet's tail shrank" },
      { id: 'planet-ring', x: 96, y: 74, r: 32, label: 'the planet lost its ring' },
      { id: 'kite-star', x: 204, y: 118, r: 26, label: 'a Kite star went missing' },
      { id: 'telescope-angle', x: 322, y: 158, r: 34, label: 'the great telescope swung over' },
      { id: 'dome-flag', x: 294, y: 112, r: 26, label: 'the dome flag changed colour' },
      { id: 'drum-window', x: 349, y: 281, r: 27, label: 'a dome window went dark' },
      { id: 'summit-height', x: 280, y: 256, r: 34, label: 'the summit height digits swapped' },
      { id: 'cat-scarf', x: 329, y: 312, r: 26, label: "Orbit's scarf changed colour" },
      { id: 'terrace-lamp', x: 502, y: 346, r: 28, label: 'a terrace lamp went out' },
      { id: 'chart-moon', x: 178, y: 350, r: 26, label: 'the chart moon changed phase' },
      { id: 'cocoa-mugs', x: 462, y: 350, r: 26, label: 'a cocoa mug is missing' },
      { id: 'sella-scarf', x: 262, y: 356, r: 27, label: "Sella's scarf changed colour" },
      { id: 'snow-star', x: 524, y: 352, r: 24, label: 'the snow star turned blue' },
    ],
  });
})();
