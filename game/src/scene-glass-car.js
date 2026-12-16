// scene-glass-car.js — Station 2: inside the Glass Observatory Car, climbing.
// Arched windows, a star chart, hanging lamps and four very different
// passengers. 13 differences, several hiding in the window glass.
'use strict';
(function () {
  const K = VF.kit;

  function seatedPassenger(c, x, seatY, o) {
    // Torso and head above the bench back; legs tucked under a blanket.
    K.poly(c, [[x - 17, seatY], [x - 13, seatY - 42], [x + 13, seatY - 42], [x + 17, seatY]], o.coat);
    K.line(c, x, seatY - 40, x, seatY - 4, 'rgba(20,16,40,0.3)', 2);
    K.circ(c, x, seatY - 54, 12, o.skin || '#f2c49b');
    K.circ(c, x - 4, seatY - 55, 1.6, '#26224a');
    K.circ(c, x + 4, seatY - 55, 1.6, '#26224a');
    c.beginPath(); c.arc(x, seatY - 49, 4.4, 0.15 * Math.PI, 0.85 * Math.PI);
    c.strokeStyle = '#8a4b3a'; c.lineWidth = 1.7; c.stroke();
    K.circ(c, x - 8, seatY - 49, 3, 'rgba(240,120,110,0.5)');
    K.circ(c, x + 8, seatY - 49, 3, 'rgba(240,120,110,0.5)');
    if (o.hatStyle === 'bobble') {
      c.beginPath(); c.arc(x, seatY - 58, 13, Math.PI, 0); c.fillStyle = o.hat; c.fill();
      K.fillRr(c, x - 13.5, seatY - 61, 27, 6, 3, o.hatBand || '#fdf6e0');
      K.circ(c, x, seatY - 73, 5, o.bobble || '#fdf6e0');
    } else if (o.hatStyle === 'bun') {
      c.beginPath(); c.arc(x, seatY - 57, 12.5, Math.PI * 0.95, Math.PI * 2.05);
      c.fillStyle = o.hat; c.fill();
      K.circ(c, x, seatY - 71, 6, o.hat);
      K.star(c, x, seatY - 71, 3.4, '#f2c14e');
    } else if (o.hatStyle === 'flat') {
      K.fillRr(c, x - 13, seatY - 68, 26, 8, 4, o.hat);
      K.fillRr(c, x - 16, seatY - 62, 32, 4, 2, o.hat);
    }
    K.fillRr(c, x - 12, seatY - 45, 24, 7, 3.5, o.scarf);
    K.fillRr(c, x - 21, seatY + 16, 42, 26, 8, o.blanket || '#2e6b6b');
    K.fillRr(c, x - 21, seatY + 16, 42, 7, 3.5, 'rgba(253,246,224,0.55)');
  }

  function paintGlassCar(c, v) {
    const pick = (left, right) => (v ? right : left);
    // Carriage wall: deep teal panels over warm wood wainscot.
    K.grad(c, 0, 0, 560, 420, [[0, '#173f3f'], [0.62, '#1f5652'], [1, '#17403d']]);
    K.fillRr(c, 0, 300, 560, 120, 0, '#6b4e33');
    for (let i = 0; i < 12; i++) K.line(c, i * 48, 300, i * 48, 420, 'rgba(40,26,14,0.4)', 2);
    K.fillRr(c, 0, 292, 560, 10, 0, '#8a653f');
    // Curved glass roof ribs.
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.arc(280, 470, 452 - i * 4, Math.PI * 1.18, Math.PI * 1.82);
      c.strokeStyle = i % 2 ? 'rgba(242,193,78,0.5)' : 'rgba(16,34,40,0.9)';
      c.lineWidth = i % 2 ? 2 : 7; c.stroke();
    }
    K.text(c, '· GLASS OBSERVATORY CAR ·', 280, 26, 15, '#ffe9b0');

    // Three arched windows onto the night; each frames a slice of the climb.
    const winX = [36, 208, 380];
    for (let w = 0; w < 3; w++) {
      const x = winX[w];
      c.save();
      K.rr(c, x, 52, 144, 178, 62); c.clip();
      K.grad(c, x, 52, 144, 178, [[0, '#101838'], [0.7, '#2a3670'], [1, '#46539a']]);
      K.starfield(c, 2200 + w * 31, 34, 150, 0.9);
      if (w === 0) K.moon(c, x + 104, 92, 17, 0);
      if (w === 1 && !v) { // diff: shooting-star (only in the left picture)
        K.line(c, x + 26, 78, x + 74, 108, 'rgba(255,246,216,0.95)', 3);
        K.line(c, x + 34, 72, x + 74, 100, 'rgba(255,246,216,0.45)', 2);
        K.star(c, x + 78, 110, 6, '#fff6d8');
      }
      if (w === 2) { // distant summit dome with its beacon
        K.poly(c, [[x, 230], [x + 52, 168], [x + 96, 196], [x + 144, 160], [x + 144, 230]], '#232a52');
        K.poly(c, [[x + 96, 196], [x + 120, 176], [x + 144, 196]], '#39406e');
        K.glowLamp(c, x + 120, 172, 4, pick(true, false), '#ff8a7a'); // diff: summit-beacon
      } else {
        K.poly(c, [[x, 230], [x + 40, 182], [x + 84, 208], [x + 118, 176], [x + 144, 200], [x + 144, 230]], '#232a52');
        for (let p = 0; p < 4; p++) K.pine(c, x + 22 + p * 34, 232, 44 + (p % 2) * 14, '#173c36', true);
      }
      // Glass sheen, identical in both.
      c.globalAlpha = 0.13;
      K.poly(c, [[x + 18, 230], [x + 66, 52], [x + 92, 52], [x + 44, 230]], '#ffffff');
      c.globalAlpha = 1;
      c.restore();
      K.strokeRr(c, x, 52, 144, 178, 62, '#0f2c2c', 7);
      K.line(c, x + 72, 54, x + 72, 228, '#0f2c2c', 5);
      // Curtain tie-backs; the middle one changes colour.
      const tie = w === 1 ? pick('#e4572e', '#f2c14e') : '#e4572e';
      K.poly(c, [[x + 4, 60], [x + 26, 60], [x + 8, 150]], '#7e2733');
      K.poly(c, [[x + 140, 60], [x + 118, 60], [x + 136, 150]], '#7e2733');
      K.circ(c, x + 12, 148, 5, tie); K.circ(c, x + 132, 148, 5, tie);
      if (w === 1) { /* diff: curtain-tie at the middle window */ }
    }

    // Hanging lamps between the windows; one is dark on the right.
    for (let i = 0; i < 2; i++) {
      const x = 194 + i * 172;
      K.line(c, x, 40, x, 84, '#0f2c2c', 3);
      K.poly(c, [[x - 16, 100], [x, 82], [x + 16, 100]], '#b23a48');
      K.glowLamp(c, x, 106, 8, i === 0 ? true : pick(true, false));
    } // diff: hanging-lamp (right lamp)
    // Leather hanging straps along the ceiling rail; one is missing.
    K.line(c, 30, 44, 530, 44, '#0f2c2c', 4);
    const strapAt = v ? [86, 280, 474] : [86, 216, 344, 474];
    for (const x of strapAt) {
      K.line(c, x, 44, x, 66, '#8a5a30', 4);
      K.ring(c, x, 76, 9, '#c98a4b', 4);
    } // diff: missing-strap (the 344 strap)

    // Star chart pinned between the left windows; a constellation gains a star.
    K.fillRr(c, 150, 150, 92, 74, 4, '#fdf6e0');
    K.strokeRr(c, 150, 150, 92, 74, 4, '#8a653f', 3);
    K.text(c, 'VESPER SKY', 196, 162, 10, '#26305e');
    const cons = [[166, 196], [182, 182], [198, 190], [214, 174], [228, 184]];
    for (let i = 0; i < cons.length - 1; i++)
      K.line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(38,48,94,0.55)', 1.4);
    for (const p of cons) K.star(c, p[0], p[1], 3.6, '#26305e');
    if (v) K.star(c, 206, 204, 4.2, '#b23a48');               // diff: extra-star
    K.circ(c, 158, 157, 3, '#b23a48'); K.circ(c, 234, 157, 3, '#b23a48');
    // Poster on the right wall; its headline changes.
    K.fillRr(c, 452, 140, 88, 96, 4, '#26305e');
    K.strokeRr(c, 452, 140, 88, 96, 4, '#f2c14e', 3);
    K.star(c, 496, 162, 11, '#f2c14e');
    K.text(c, 'COMET', 496, 188, 15, '#ffe9b0');
    K.text(c, pick('TONIGHT', 'TOMORROW'), 496, 206, 12, '#ffffff'); // diff: poster-word
    K.text(c, 'SUMMIT DOME', 496, 222, 9, '#b9c4ee');

    // Luggage rack with cases; a round hat box appears on the right.
    K.line(c, 36, 252, 250, 252, '#0f2c2c', 5);
    for (let i = 0; i < 7; i++) K.line(c, 44 + i * 34, 252, 44 + i * 34, 240, '#0f2c2c', 3);
    K.suitcase(c, 48, 222, 52, 30, '#7a4a21', '#26305e');
    K.suitcase(c, 112, 228, 44, 24, '#2e8b8b', '#f2c14e');
    if (v) { K.circ(c, 196, 234, 19, '#e88ca0'); K.ring(c, 196, 234, 19, '#b25a78', 3);
             K.line(c, 177, 234, 215, 234, '#b25a78', 3); }   // diff: hat-box
    else { K.woodenCrate(c, 176, 220, 38, 32, '#a9713f', null); }

    // Bench seats with buttoned cushions; one cushion changes colour.
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const x = 44 + sIdx * 262;
      K.fillRr(c, x, 322, 232, 62, 10, '#5d2f3e');
      for (let i = 0; i < 4; i++) {
        const cx = x + 8 + i * 56;
        const col = (sIdx === 1 && i === 2) ? pick('#7e3a4e', '#2e6b6b') : '#7e3a4e';
        K.fillRr(c, cx, 330, 50, 46, 8, col);
        K.circ(c, cx + 25, 353, 3, 'rgba(20,16,40,0.45)');
      } // diff: cushion-colour (right bench, third cushion)
      K.fillRr(c, x - 4, 382, 240, 14, 6, '#3d2430');
    }
    // Passengers: Pip, Nova, a reader with a book, Old Bram asleep-ish.
    seatedPassenger(c, 104, 330, { coat: '#2e8b8b', hatStyle: 'bobble', hat: '#e4572e',
      hatBand: '#fdf6e0', bobble: '#fdf6e0', scarf: '#f2c14e' });
    seatedPassenger(c, 196, 330, { coat: '#e88ca0', hatStyle: 'bobble', hat: '#5d4a9e',
      hatBand: '#f2c14e', scarf: '#2e8b8b' });
    seatedPassenger(c, 368, 330, { coat: '#5d4a9e', hatStyle: 'bun', hat: '#3a2c50',
      scarf: '#e88ca0', skin: '#c98a5e' });
    seatedPassenger(c, 492, 330, { coat: '#4a5d3a', hatStyle: 'flat', hat: '#6b4e33',
      scarf: '#b23a48', skin: '#c98a5e' });
    // The reader's open book; its cover colour changes.
    K.poly(c, [[344, 330], [368, 322], [368, 346], [344, 352]], pick('#b23a48', '#2e8b8b'));
    K.poly(c, [[392, 330], [368, 322], [368, 346], [392, 352]], pick('#b23a48', '#2e8b8b'));
    K.poly(c, [[348, 329], [366, 323], [366, 343], [348, 348]], '#fdf6e0');
    K.poly(c, [[388, 329], [370, 323], [370, 343], [388, 348]], '#fdf6e0');
    K.star(c, 357, 334, 3, '#26305e'); K.star(c, 379, 334, 3, '#26305e');
    // diff: book-cover
    // Thermos and mugs on the fold-down table between the twins.
    K.fillRr(c, 128, 348, 44, 6, 3, '#8a653f');
    K.fillRr(c, 140, 320, 13, 28, 4, pick('#e4572e', '#2e8b8b')); // diff: thermos
    K.fillRr(c, 142, 313, 9, 8, 2, '#c9cedd');
    K.fillRr(c, 158, 336, 11, 12, 3, '#fdf6e0');
    K.line(c, 169, 339, 174, 342, '#fdf6e0', 2.4);
    // Orbit rides in a basket at Nova's feet; his tail flips side.
    K.poly(c, [[222, 386], [274, 386], [266, 412], [230, 412]], '#a9713f');
    for (let i = 0; i < 4; i++) K.line(c, 228 + i * 12, 388, 232 + i * 10, 410, 'rgba(40,26,14,0.5)', 2);
    K.cat(c, 248, 392, 0.82, '#e8973e', '#b23a48', !!v);      // diff: cat-tail
    // Rug runner down the aisle; its stripe count changes.
    K.fillRr(c, 60, 402, 440, 14, 7, '#7e2733');
    const stripes = v ? 9 : 7;
    for (let i = 0; i < stripes; i++)
      K.fillRr(c, 78 + i * (404 / stripes), 404, 7, 10, 3, '#f2c14e'); // diff: rug-stripes
  }

  VF.scenes.push({
    id: 'glass-car', name: 'Station 2 · Glass Observatory Car', short: 'Glass Car',
    host: 'Pip & Nova, twins', time: 165, paint: paintGlassCar,
    intro: 'The car climbs through pine forest. Pip swears a shooting star just went past the middle window…',
    diffs: [
      { id: 'shooting-star', x: 258, y: 94, r: 34, label: 'the shooting star vanished' },
      { id: 'summit-beacon', x: 500, y: 172, r: 26, label: 'the summit beacon went dark' },
      { id: 'curtain-tie', x: 220, y: 148, r: 30, label: 'a curtain tie changed colour' },
      { id: 'hanging-lamp', x: 366, y: 100, r: 28, label: 'a hanging lamp went out' },
      { id: 'missing-strap', x: 344, y: 64, r: 28, label: 'a hanging strap is missing' },
      { id: 'extra-star', x: 206, y: 198, r: 28, label: 'the star chart gained a star' },
      { id: 'poster-word', x: 496, y: 198, r: 32, label: 'the comet poster changed its day' },
      { id: 'hat-box', x: 196, y: 234, r: 30, label: 'a hat box replaced the crate' },
      { id: 'cushion-colour', x: 443, y: 353, r: 32, label: 'a seat cushion changed colour' },
      { id: 'book-cover', x: 368, y: 336, r: 30, label: "the reader's book changed colour" },
      { id: 'thermos', x: 147, y: 332, r: 24, label: 'the thermos changed colour' },
      { id: 'cat-tail', x: 248, y: 372, r: 30, label: "Orbit's tail curled the other way" },
      { id: 'rug-stripes', x: 280, y: 409, r: 36, label: 'the rug gained stripes' },
    ],
  });
})();
