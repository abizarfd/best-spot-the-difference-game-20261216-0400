// painter-kit.js — shared flat-illustration brushes for every Vesper scene.
// Each scene painter draws one 560x420 panel; the same painter runs twice with
// a variant flag (0 = left picture, 1 = right picture) so the two panels match
// exactly except where a named difference flips a detail.
'use strict';
window.VF = window.VF || {};
VF.PANEL_W = 560;
VF.PANEL_H = 420;
VF.scenes = [];

VF.kit = (function () {
  const INK = 'rgba(24,20,48,0.85)';

  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function fillRr(c, x, y, w, h, r, col) { rr(c, x, y, w, h, r); c.fillStyle = col; c.fill(); }
  function strokeRr(c, x, y, w, h, r, col, lw) {
    rr(c, x, y, w, h, r); c.strokeStyle = col; c.lineWidth = lw || 2; c.stroke();
  }
  function circ(c, x, y, r, col) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill();
  }
  function ring(c, x, y, r, col, lw) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = col; c.lineWidth = lw || 2.5; c.stroke();
  }
  function ell(c, x, y, rx, ry, col, rot) {
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    c.fillStyle = col; c.fill();
  }
  function line(c, x1, y1, x2, y2, col, lw) {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = col; c.lineWidth = lw || 2; c.lineCap = 'round'; c.stroke();
  }
  function poly(c, pts, col) {
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = col; c.fill();
  }
  function text(c, str, x, y, size, col, align, weight, font) {
    c.font = (weight || '700') + ' ' + size + 'px ' + (font || 'Georgia, "Times New Roman", serif');
    c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(str, x, y);
  }
  function grad(c, x, y, w, h, stops) {
    const g = c.createLinearGradient(x, y, x, y + h);
    for (const s of stops) g.addColorStop(s[0], s[1]);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  // Deterministic scatter: same seed -> same stars/snow in both panels.
  function seeded(seed) {
    let s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function starfield(c, seed, count, maxY, bright) {
    const rnd = seeded(seed);
    for (let i = 0; i < count; i++) {
      const x = rnd() * 560, y = rnd() * maxY, r = 0.7 + rnd() * 1.7;
      c.globalAlpha = (bright || 0.9) * (0.35 + rnd() * 0.65);
      circ(c, x, y, r, '#fff6d8');
      if (r > 2.1) { // four-point sparkle on the biggest stars
        line(c, x - 5, y, x + 5, y, 'rgba(255,246,216,0.7)', 1);
        line(c, x, y - 5, x, y + 5, 'rgba(255,246,216,0.7)', 1);
      }
    }
    c.globalAlpha = 1;
  }
  function moon(c, x, y, r, phase) { // phase 0 full, 1 crescent bite from the right
    circ(c, x, y, r + 9, 'rgba(255,240,190,0.16)');
    circ(c, x, y, r, '#ffeeb8');
    circ(c, x - r * 0.35, y - r * 0.2, r * 0.16, 'rgba(214,190,130,0.55)');
    circ(c, x + r * 0.25, y + r * 0.35, r * 0.12, 'rgba(214,190,130,0.5)');
    if (phase) circ(c, x + r * 0.72, y - r * 0.28, r * 0.86, '#1b2450');
  }
  function ridge(c, baseY, peaks, col, snowCol) {
    poly(c, peaks.concat([[560, 420], [0, 420]]), col);
    if (snowCol) {
      for (let i = 1; i < peaks.length - 1; i++) {
        const p = peaks[i];
        if (p[1] < baseY - 40) {
          poly(c, [[p[0] - 17, p[1] + 24], [p[0], p[1]], [p[0] + 17, p[1] + 24],
                   [p[0] + 6, p[1] + 17], [p[0], p[1] + 23], [p[0] - 7, p[1] + 16]], snowCol);
        }
      }
    }
  }
  function pine(c, x, groundY, h, col, snow) {
    fillRr(c, x - 3, groundY - h * 0.16, 6, h * 0.16, 2, '#4a3220');
    const tiers = 3;
    for (let i = 0; i < tiers; i++) {
      const w = h * (0.52 - i * 0.13), topY = groundY - h * (0.28 + i * 0.26);
      poly(c, [[x - w / 2, topY + h * 0.3], [x, topY - h * 0.08], [x + w / 2, topY + h * 0.3]], col);
      if (snow) poly(c, [[x - w * 0.2, topY + h * 0.1], [x, topY - h * 0.08], [x + w * 0.2, topY + h * 0.1]], 'rgba(240,246,255,0.85)');
    }
  }
  function glowLamp(c, x, y, r, lit, bulbCol) {
    if (lit) {
      const g = c.createRadialGradient(x, y, 1, x, y, r * 3.4);
      g.addColorStop(0, 'rgba(255,214,120,0.55)');
      g.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.4, 0, Math.PI * 2); c.fill();
    }
    circ(c, x, y, r, lit ? (bulbCol || '#ffd678') : '#5a6285');
    ring(c, x, y, r, INK, 1.6);
  }
  function lampPost(c, x, groundY, h, lit, bulbCol) {
    line(c, x, groundY, x, groundY - h, '#232946', 4);
    line(c, x - 9, groundY, x + 9, groundY, '#232946', 4);
    poly(c, [[x - 10, groundY - h - 4], [x, groundY - h - 15], [x + 10, groundY - h - 4]], '#232946');
    glowLamp(c, x, groundY - h + 3, 6.5, lit, bulbCol);
  }
  function litWindow(c, x, y, w, h, lit, frameCol) {
    fillRr(c, x - 2, y - 2, w + 4, h + 4, 3, frameCol || '#2a2f52');
    fillRr(c, x, y, w, h, 2, lit ? '#ffca6a' : '#39406e');
    line(c, x + w / 2, y, x + w / 2, y + h, frameCol || '#2a2f52', 2);
    line(c, x, y + h / 2, x + w, y + h / 2, frameCol || '#2a2f52', 2);
    if (lit) { c.globalAlpha = 0.35; fillRr(c, x, y, w, h * 0.45, 2, '#fff3cf'); c.globalAlpha = 1; }
  }
  function signBoard(c, x, y, w, h, label, bg, fg, size) {
    fillRr(c, x, y, w, h, 5, bg);
    strokeRr(c, x, y, w, h, 5, INK, 2);
    circ(c, x + 7, y + 7, 2, 'rgba(255,255,255,0.65)');
    circ(c, x + w - 7, y + 7, 2, 'rgba(255,255,255,0.65)');
    text(c, label, x + w / 2, y + h / 2 + 1, size || 13, fg);
  }
  function clockFace(c, x, y, r, hourAngle, minAngle, rimCol) {
    circ(c, x, y, r, '#fdf6e0'); ring(c, x, y, r, rimCol || '#7a4a21', 4);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line(c, x + Math.sin(a) * (r - 5), y - Math.cos(a) * (r - 5),
              x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), '#3a3355', i % 3 ? 1.4 : 2.6);
    }
    line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, '#26224a', 3.4);
    line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, '#26224a', 2.2);
    circ(c, x, y, 2.6, '#b23a48');
  }
  // A bundled-up traveller. (x, feetY); opts: coat, hat, scarf, skin, flip, wave, bag
  function person(c, x, feetY, h, o) {
    o = o || {};
    const s = h / 86, dir = o.flip ? -1 : 1;
    ell(c, x, feetY + 2, 15 * s, 4 * s, 'rgba(10,12,34,0.3)');
    // legs + boots
    fillRr(c, x - 8 * s, feetY - 22 * s, 6.5 * s, 22 * s, 3 * s, o.trousers || '#33395f');
    fillRr(c, x + 2 * s, feetY - 22 * s, 6.5 * s, 22 * s, 3 * s, o.trousers || '#33395f');
    fillRr(c, x - 10 * s, feetY - 5 * s, 11 * s, 5.5 * s, 2.5 * s, '#241d33');
    fillRr(c, x + 1 * s, feetY - 5 * s, 11 * s, 5.5 * s, 2.5 * s, '#241d33');
    // coat body, slightly bell shaped
    poly(c, [[x - 14 * s, feetY - 18 * s], [x - 11 * s, feetY - 56 * s],
             [x + 11 * s, feetY - 56 * s], [x + 14 * s, feetY - 18 * s]], o.coat || '#b23a48');
    line(c, x, feetY - 54 * s, x, feetY - 20 * s, 'rgba(20,16,40,0.35)', 2 * s);
    circ(c, x, feetY - 46 * s, 1.9 * s, '#ffe9b0');
    circ(c, x, feetY - 37 * s, 1.9 * s, '#ffe9b0');
    circ(c, x, feetY - 28 * s, 1.9 * s, '#ffe9b0');
    // arms: one waves when asked, otherwise both hang with mittens
    const shY = feetY - 52 * s;
    if (o.wave) {
      line(c, x + dir * 10 * s, shY, x + dir * 21 * s, shY - 17 * s, o.coat || '#b23a48', 7 * s);
      circ(c, x + dir * 22 * s, shY - 19 * s, 4.4 * s, o.mitten || '#f2c14e');
      line(c, x - dir * 10 * s, shY, x - dir * 15 * s, shY + 19 * s, o.coat || '#b23a48', 7 * s);
      circ(c, x - dir * 15 * s, shY + 21 * s, 4.4 * s, o.mitten || '#f2c14e');
    } else {
      line(c, x - 10 * s, shY, x - 16 * s, shY + 20 * s, o.coat || '#b23a48', 7 * s);
      line(c, x + 10 * s, shY, x + 16 * s, shY + 20 * s, o.coat || '#b23a48', 7 * s);
      circ(c, x - 16 * s, shY + 22 * s, 4.4 * s, o.mitten || '#f2c14e');
      circ(c, x + 16 * s, shY + 22 * s, 4.4 * s, o.mitten || '#f2c14e');
    }
    if (o.bag) {
      fillRr(c, x + dir * 13 * s, feetY - 34 * s, 15 * s, 18 * s, 3 * s, o.bag);
      line(c, x + dir * 17 * s, feetY - 34 * s, x + dir * 17 * s, feetY - 40 * s, INK, 2 * s);
      line(c, x + dir * 24 * s, feetY - 34 * s, x + dir * 24 * s, feetY - 40 * s, INK, 2 * s);
    }
    // head, scarf, hat
    circ(c, x, feetY - 66 * s, 10.5 * s, o.skin || '#f2c49b');
    circ(c, x - 3.6 * s, feetY - 67 * s, 1.5 * s, '#26224a');
    circ(c, x + 3.6 * s, feetY - 67 * s, 1.5 * s, '#26224a');
    c.beginPath(); c.arc(x, feetY - 62.5 * s, 4 * s, 0.15 * Math.PI, 0.85 * Math.PI);
    c.strokeStyle = '#8a4b3a'; c.lineWidth = 1.6 * s; c.stroke();
    circ(c, x - 7 * s, feetY - 62 * s, 2.6 * s, 'rgba(240,120,110,0.55)');
    circ(c, x + 7 * s, feetY - 62 * s, 2.6 * s, 'rgba(240,120,110,0.55)');
    fillRr(c, x - 11 * s, feetY - 58 * s, 22 * s, 7 * s, 3.5 * s, o.scarf || '#2e8b8b');
    fillRr(c, x + dir * 4 * s, feetY - 52 * s, 6 * s, 14 * s, 3 * s, o.scarf || '#2e8b8b');
    if (o.hatStyle === 'cap') { // conductor cap with a brass badge
      poly(c, [[x - 11 * s, feetY - 73 * s], [x - 9 * s, feetY - 83 * s],
               [x + 9 * s, feetY - 83 * s], [x + 11 * s, feetY - 73 * s]], o.hat || '#26305e');
      fillRr(c, x - 12 * s, feetY - 75 * s, 24 * s, 4 * s, 2 * s, '#1a2148');
      circ(c, x, feetY - 79 * s, 3 * s, '#f2c14e');
    } else if (o.hatStyle === 'earflap') {
      c.beginPath(); c.arc(x, feetY - 70 * s, 11.5 * s, Math.PI, 0);
      c.fillStyle = o.hat || '#7a4a21'; c.fill();
      fillRr(c, x - 13 * s, feetY - 72 * s, 5 * s, 13 * s, 2.5 * s, o.hat || '#7a4a21');
      fillRr(c, x + 8 * s, feetY - 72 * s, 5 * s, 13 * s, 2.5 * s, o.hat || '#7a4a21');
    } else { // bobble hat
      c.beginPath(); c.arc(x, feetY - 70 * s, 11.5 * s, Math.PI, 0);
      c.fillStyle = o.hat || '#2e8b8b'; c.fill();
      fillRr(c, x - 12 * s, feetY - 73 * s, 24 * s, 5.5 * s, 2.7 * s, o.hatBand || '#f2c14e');
      circ(c, x, feetY - 83 * s, 4.6 * s, o.bobble || '#fdf6e0');
    }
  }
  // Orbit the station cat, sitting, tail curled. flip mirrors the tail side.
  function cat(c, x, groundY, s, fur, collar, flip) {
    const dir = flip ? -1 : 1;
    ell(c, x, groundY + 2, 16 * s, 4 * s, 'rgba(10,12,34,0.3)');
    c.beginPath(); // tail
    c.moveTo(x - dir * 12 * s, groundY - 4 * s);
    c.quadraticCurveTo(x - dir * 26 * s, groundY - 6 * s, x - dir * 24 * s, groundY - 22 * s);
    c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke();
    ell(c, x, groundY - 14 * s, 14 * s, 15 * s, fur);           // body
    ell(c, x + dir * 3 * s, groundY - 9 * s, 8 * s, 9 * s, 'rgba(255,248,230,0.85)');
    circ(c, x + dir * 2 * s, groundY - 33 * s, 10 * s, fur);    // head
    poly(c, [[x - 7 * s, groundY - 40 * s], [x - 5 * s, groundY - 50 * s], [x + 1 * s, groundY - 42 * s]], fur);
    poly(c, [[x + 4 * s, groundY - 42 * s], [x + 10 * s, groundY - 50 * s], [x + 12 * s, groundY - 39 * s]], fur);
    circ(c, x - 1.5 * s, groundY - 34 * s, 1.7 * s, '#20301e');
    circ(c, x + 6 * s, groundY - 34 * s, 1.7 * s, '#20301e');
    poly(c, [[x + 1 * s, groundY - 30 * s], [x + 4 * s, groundY - 30 * s], [x + 2.5 * s, groundY - 27.5 * s]], '#e88ca0');
    if (collar) { // star-tag collar
      c.beginPath(); c.arc(x + dir * 2 * s, groundY - 25 * s, 8.5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
      c.strokeStyle = collar; c.lineWidth = 3.4 * s; c.stroke();
      star(c, x + dir * 2 * s, groundY - 16.5 * s, 3.6 * s, '#f2c14e');
    }
    fillRr(c, x - 9 * s, groundY - 5 * s, 8 * s, 5 * s, 2.5 * s, fur);
    fillRr(c, x + 3 * s, groundY - 5 * s, 8 * s, 5 * s, 2.5 * s, fur);
  }
  function star(c, x, y, r, col) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = col; c.fill();
  }
  // A sagging string of bunting flags between two points; colours cycle.
  function bunting(c, x1, y1, x2, y2, sag, cols, count, flipOrder) {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]);
    }
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) c.lineTo(p[0], p[1]);
    c.strokeStyle = 'rgba(240,230,200,0.8)'; c.lineWidth = 1.6; c.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
      const col = cols[(flipOrder ? count - 1 - i : i) % cols.length];
      poly(c, [[x - 8, y], [x + 8, y], [x, y + 15]], col);
    }
  }
  // A string of round festival bulbs along a sagging wire; litMask picks dark ones.
  function bulbString(c, x1, y1, x2, y2, sag, count, darkIndex, bulbCol) {
    c.beginPath();
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.strokeStyle = 'rgba(30,28,54,0.9)'; c.lineWidth = 1.8; c.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
      line(c, x, y, x, y + 5, '#1e1c36', 1.6);
      glowLamp(c, x, y + 10, 4.6, i !== darkIndex, bulbCol);
    }
  }
  function snowGround(c, y, col) {
    poly(c, [[0, y + 14], [90, y], [210, y + 10], [330, y - 4], [450, y + 8], [560, y], [560, 420], [0, 420]], col);
    c.globalAlpha = 0.5;
    ell(c, 120, y + 42, 90, 10, '#ffffff');
    ell(c, 430, y + 58, 110, 12, '#ffffff');
    c.globalAlpha = 1;
  }
  function fallingSnow(c, seed, count, drift) {
    const rnd = seeded(seed);
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < count; i++) {
      const x = (rnd() * 560 + (drift || 0)) % 560, y = rnd() * 420;
      c.beginPath(); c.arc(x, y, 1 + rnd() * 1.8, 0, Math.PI * 2); c.fill();
    }
  }
  function woodenCrate(c, x, y, w, h, col, label) {
    fillRr(c, x, y, w, h, 3, col);
    strokeRr(c, x, y, w, h, 3, 'rgba(40,26,14,0.7)', 2);
    line(c, x, y, x + w, y + h, 'rgba(40,26,14,0.45)', 2);
    line(c, x + w, y, x, y + h, 'rgba(40,26,14,0.45)', 2);
    if (label) text(c, label, x + w / 2, y + h / 2, 11, '#fdf6e0');
  }
  function suitcase(c, x, y, w, h, col, strapCol) {
    fillRr(c, x, y, w, h, 5, col);
    strokeRr(c, x, y, w, h, 5, INK, 2);
    fillRr(c, x + w * 0.22, y, 5, h, 2, strapCol);
    fillRr(c, x + w * 0.68, y, 5, h, 2, strapCol);
    line(c, x + w * 0.38, y, x + w * 0.38, y - 7, INK, 2.4);
    line(c, x + w * 0.62, y, x + w * 0.62, y - 7, INK, 2.4);
    line(c, x + w * 0.38, y - 7, x + w * 0.62, y - 7, INK, 2.4);
  }

  return {
    INK, rr, fillRr, strokeRr, circ, ring, ell, line, poly, text, grad, seeded,
    starfield, moon, ridge, pine, glowLamp, lampPost, litWindow, signBoard,
    clockFace, person, cat, star, bunting, bulbString, snowGround, fallingSnow,
    woodenCrate, suitcase,
  };
})();
