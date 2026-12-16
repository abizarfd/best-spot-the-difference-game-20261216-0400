// hud-and-screens.js — everything around the two pictures: the header with
// the big remaining counter, found pips, timer pressure bar, score and combo,
// footer buttons, the station-map menu, and clear / timeout / victory cards.
'use strict';
(function () {
  const K = VF.kit;
  const W = 1280, H = 720;
  const PANEL = { y: 108, w: 613, h: 460, leftX: 17, rightX: 650 };
  PANEL.scale = PANEL.w / VF.PANEL_W;

  const buttons = [];
  function button(c, id, x, y, w, h, label, opts) {
    opts = opts || {};
    buttons.push({ id, x, y, w, h, disabled: !!opts.disabled });
    const hover = opts.hover;
    K.fillRr(c, x, y, w, h, 12, opts.disabled ? '#2c3157' : hover ? '#46539a' : '#333c73');
    K.strokeRr(c, x, y, w, h, 12, opts.accent || '#8fa0e8', 2);
    if (opts.badge) { // small count badge, e.g. hints remaining
      K.circ(c, x + w - 4, y + 2, 13, '#e4572e');
      K.text(c, String(opts.badge), x + w - 4, y + 3, 14, '#ffffff', 'center', '800',
        'Verdana, sans-serif');
    }
    K.text(c, label, x + w / 2, y + h / 2 + 1, opts.size || 17,
      opts.disabled ? '#7d86b8' : '#ffffff', 'center', '700', 'Verdana, sans-serif');
  }
  function buttonAt(x, y) {
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (!b.disabled && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
    }
    return null;
  }
  function isHover(G, x, y, w, h) {
    return G.mouse && G.mouse.x >= x && G.mouse.x <= x + w && G.mouse.y >= y && G.mouse.y <= y + h;
  }
  function panelToScreen(panelIndex, px, py) {
    const originX = panelIndex === 0 ? PANEL.leftX : PANEL.rightX;
    return { x: originX + px * PANEL.scale, y: PANEL.y + py * PANEL.scale };
  }
  function screenToPanel(x, y) {
    if (y < PANEL.y || y > PANEL.y + PANEL.h) return null;
    for (let i = 0; i < 2; i++) {
      const originX = i === 0 ? PANEL.leftX : PANEL.rightX;
      if (x >= originX && x <= originX + PANEL.w) {
        return {
          panel: i,
          x: (x - originX) / PANEL.scale,
          y: (y - PANEL.y) / PANEL.scale,
        };
      }
    }
    return null;
  }
  function formatClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function drawBackdrop(c, now) {
    K.grad(c, 0, 0, W, H, [[0, '#141a3d'], [0.6, '#1d2653'], [1, '#141a3d']]);
    const rnd = K.seeded(20261216);
    for (let i = 0; i < 130; i++) {
      c.globalAlpha = 0.25 + rnd() * 0.6;
      K.circ(c, rnd() * W, rnd() * H, 0.8 + rnd() * 1.4, '#fff6d8');
    }
    c.globalAlpha = 1;
    // Drifting snow in front of the frame, behind the panels.
    const snow = K.seeded(4242);
    c.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 60; i++) {
      const x = (snow() * W + now * 14 * (0.4 + snow())) % W;
      const y = (snow() * H + now * 26) % H;
      c.beginPath(); c.arc(x, y, 1.1 + snow() * 1.6, 0, Math.PI * 2); c.fill();
    }
  }

  function drawHeader(c, G, now) {
    const run = G.run, scene = run.scene;
    const left = VF.engine.remainingCount(run);
    // Station name and host, left.
    K.text(c, scene.name.toUpperCase(), 24, 30, 21, '#ffe9b0', 'left', '800');
    K.text(c, scene.host + '  ·  find every difference', 24, 58, 15, '#b9c4ee', 'left', '600',
      'Verdana, sans-serif');
    // Campaign stamps: five station dots with earned stars.
    for (let i = 0; i < VF.scenes.length; i++) {
      const x = 30 + i * 34, y = 82;
      const done = (G.campaign.stars[i] || 0) > 0;
      K.circ(c, x, y, 10, done ? '#f2c14e' : i === run.sceneIndex ? '#e4572e' : '#333c73');
      K.text(c, String(i + 1), x, y + 1, 12, done || i === run.sceneIndex ? '#26224a' : '#b9c4ee',
        'center', '800', 'Verdana, sans-serif');
      if (i < VF.scenes.length - 1) K.line(c, x + 11, y, x + 23, y, '#46539a', 2.4);
    }
    // The big remaining counter, centre — the number the whole game is about.
    const pulse = left <= 3 && !run.finished ? 1 + Math.sin(now * 6) * 0.045 : 1;
    c.save(); c.translate(W / 2, 40); c.scale(pulse, pulse);
    K.fillRr(c, -118, -32, 236, 64, 16, left === 0 ? '#2e7d5b' : '#e4572e');
    K.strokeRr(c, -118, -32, 236, 64, 16, '#ffe9b0', 3);
    K.text(c, left + ' LEFT', 0, 2, 40, '#ffffff', 'center', '900', 'Verdana, sans-serif');
    c.restore();
    // Found pips under the counter.
    const total = scene.diffs.length;
    const pipGap = Math.min(26, 300 / total);
    for (let i = 0; i < total; i++) {
      const x = W / 2 + (i - (total - 1) / 2) * pipGap;
      const got = i < run.foundOrder.length;
      K.circ(c, x, 86, 7.5, got ? '#5ee08a' : '#333c73');
      if (got) K.text(c, '✓', x, 87, 10, '#173c2a', 'center', '900', 'Verdana, sans-serif');
      else K.ring(c, x, 86, 7.5, '#8fa0e8', 1.6);
    }
    // Score, combo and clock, right.
    K.text(c, 'SCORE ' + run.score.toLocaleString('en-US'), W - 24, 28, 23, '#ffffff',
      'right', '900', 'Verdana, sans-serif');
    if (run.combo >= 2 && !run.finished) {
      const comboPulse = 1 + Math.sin(now * 10) * 0.06;
      c.save(); c.translate(W - 24, 56); c.scale(comboPulse, comboPulse);
      K.text(c, 'COMBO ×' + run.combo + '  🔥', 0, 0, 19, '#ffb35e', 'right', '900',
        'Verdana, sans-serif');
      c.restore();
      // Combo fuse bar.
      K.fillRr(c, W - 174, 70, 150, 7, 3.5, '#333c73');
      K.fillRr(c, W - 174, 70, 150 * Math.max(0, run.comboTimer / VF.engine.COMBO_WINDOW), 7, 3.5, '#ffb35e');
    } else {
      K.text(c, 'BEST ' + Math.max(G.campaign.best, run.score).toLocaleString('en-US'),
        W - 24, 56, 15, '#b9c4ee', 'right', '700', 'Verdana, sans-serif');
    }
    // Timer pressure bar across the whole frame.
    const frac = Math.max(0, run.timeLeft / run.timeTotal);
    const danger = run.timeLeft <= 30 && !run.finished;
    K.fillRr(c, 17, 98, W - 34, 8, 4, '#262c52');
    const barCol = frac > 0.45 ? '#5ee08a' : frac > 0.2 ? '#f2c14e' : '#e4572e';
    K.fillRr(c, 17, 98, (W - 34) * frac, 8, 4, danger && Math.sin(now * 8) > 0 ? '#ff8a5e' : barCol);
    K.fillRr(c, W / 2 - 44, 92, 88, 20, 10, '#141a3d');
    K.text(c, '⏱ ' + formatClock(run.timeLeft), W / 2, 103, 14, danger ? '#ff9a8a' : '#ffffff',
      'center', '800', 'Verdana, sans-serif');
  }

  function drawPanels(c, G, now) {
    const run = G.run;
    for (let i = 0; i < 2; i++) {
      const x = i === 0 ? PANEL.leftX : PANEL.rightX;
      // Blink-compare: holding blink shows the left picture in the right frame.
      const image = G.blink && i === 1 ? G.panelImages[0] : G.panelImages[i];
      c.save();
      K.rr(c, x, PANEL.y, PANEL.w, PANEL.h, 14); c.clip();
      c.drawImage(image, x, PANEL.y, PANEL.w, PANEL.h);
      // Hint rings pulse on both panels.
      for (const ring of run.hintRings) {
        const p = panelToScreen(i, ring.x, ring.y);
        const age = run.elapsed - ring.bornAt;
        const fade = Math.max(0, 1 - age / 7);
        c.globalAlpha = 0.35 + 0.55 * fade;
        K.ring(c, p.x, p.y, ring.r * PANEL.scale * (1 + Math.sin(now * 4) * 0.03), '#7ad0ff', 4);
        K.ring(c, p.x, p.y, ring.r * PANEL.scale * 0.82, 'rgba(122,208,255,0.6)', 2);
        c.globalAlpha = 1;
      }
      // Found markers: a gold ring with a star on BOTH panels.
      for (const id of run.foundOrder) {
        const d = run.scene.diffs.find((dd) => dd.id === id);
        const p = panelToScreen(i, d.x, d.y);
        const r = Math.min(36, Math.max(20, d.r * PANEL.scale * 0.8));
        K.ring(c, p.x, p.y, r, 'rgba(38,34,74,0.85)', 7);
        K.ring(c, p.x, p.y, r, '#f2c14e', 4);
        K.star(c, p.x, p.y - r, 9, '#f2c14e');
        K.star(c, p.x, p.y - r, 9, 'rgba(38,34,74,0)');
      }
      // After a timeout the unfound ones are revealed in grey.
      if (run.finished && !run.won) {
        for (const d of VF.engine.unfoundDiffs(run)) {
          const p = panelToScreen(i, d.x, d.y);
          K.ring(c, p.x, p.y, Math.max(19, d.r * PANEL.scale * 0.9),
            'rgba(255,255,255,' + (0.55 + Math.sin(now * 4) * 0.3) + ')', 3.4);
          K.text(c, '?', p.x, p.y + 1, 20, '#ffffff', 'center', '900', 'Verdana, sans-serif');
        }
      }
      // Floating effects: burst rings, +points, wrong-mark crosses.
      for (const fx of G.effects) {
        const age = now - fx.bornAt;
        if (age > 1.1) continue;
        const p = panelToScreen(i, fx.x, fx.y);
        if (fx.kind === 'found') {
          c.globalAlpha = 1 - age / 1.1;
          K.ring(c, p.x, p.y, 14 + age * 56, '#ffe9b0', 4);
          K.text(c, '+' + fx.points, p.x, p.y - 30 - age * 34, 21, '#ffe9b0',
            'center', '900', 'Verdana, sans-serif');
          c.globalAlpha = 1;
        } else if (fx.kind === 'wrong' && fx.panel === i) {
          const s = 15;
          K.line(c, p.x - s, p.y - s, p.x + s, p.y + s, '#ff5e4e', 6);
          K.line(c, p.x + s, p.y - s, p.x - s, p.y + s, '#ff5e4e', 6);
          K.text(c, '−5s', p.x, p.y - 30 - age * 22, 19, '#ff8a7a',
            'center', '900', 'Verdana, sans-serif');
        }
      }
      // Keyboard cursor: a brass crosshair ring.
      if (G.cursor.visible && !run.finished) {
        const p = panelToScreen(i, G.cursor.x, G.cursor.y);
        const r = 24 + Math.sin(now * 5) * 2;
        K.ring(c, p.x, p.y, r, 'rgba(38,34,74,0.8)', 6);
        K.ring(c, p.x, p.y, r, '#7ad0ff', 3.4);
        K.line(c, p.x - r - 8, p.y, p.x - r + 6, p.y, '#7ad0ff', 3);
        K.line(c, p.x + r - 6, p.y, p.x + r + 8, p.y, '#7ad0ff', 3);
        K.line(c, p.x, p.y - r - 8, p.x, p.y - r + 6, '#7ad0ff', 3);
        K.line(c, p.x, p.y + r - 6, p.x, p.y + r + 8, '#7ad0ff', 3);
        K.circ(c, p.x, p.y, 3, '#7ad0ff');
      }
      c.restore();
      K.strokeRr(c, x, PANEL.y, PANEL.w, PANEL.h, 14,
        G.blink && i === 1 ? '#7ad0ff' : '#8fa0e8', G.blink && i === 1 ? 4 : 2.6);
      const label = i === 0 ? 'LEFT PICTURE' : G.blink ? 'BLINKING…' : 'RIGHT PICTURE';
      K.fillRr(c, x + 10, PANEL.y + PANEL.h - 30, label.length * 9.4 + 18, 22, 11, 'rgba(20,26,61,0.78)');
      K.text(c, label, x + 19, PANEL.y + PANEL.h - 18, 13, 'rgba(255,255,255,0.95)', 'left', '800',
        'Verdana, sans-serif');
    }
    // Magnifier lens over the hovered panel.
    if (G.lensOn && G.mousePanel && !run.finished) {
      const mp = G.mousePanel;
      const centre = panelToScreen(mp.panel, mp.x, mp.y);
      const lensR = 92, zoom = 2.1;
      c.save();
      c.beginPath(); c.arc(centre.x, centre.y, lensR, 0, Math.PI * 2); c.clip();
      const srcW = (lensR * 2) / (PANEL.scale * zoom);
      c.drawImage(G.panelImages[mp.panel],
        mp.x - srcW / 2, mp.y - srcW / 2, srcW, srcW,
        centre.x - lensR, centre.y - lensR, lensR * 2, lensR * 2);
      // Found rings stay visible inside the lens.
      for (const id of run.foundOrder) {
        const d = run.scene.diffs.find((dd) => dd.id === id);
        const lx = centre.x + (d.x - mp.x) * PANEL.scale * zoom;
        const ly = centre.y + (d.y - mp.y) * PANEL.scale * zoom;
        K.ring(c, lx, ly, Math.min(36, Math.max(20, d.r * PANEL.scale * 0.8)) * zoom, '#f2c14e', 4);
      }
      c.restore();
      K.ring(c, centre.x, centre.y, lensR, '#26305e', 9);
      K.ring(c, centre.x, centre.y, lensR, '#f2c14e', 4);
      K.line(c, centre.x + lensR * 0.72, centre.y + lensR * 0.72,
        centre.x + lensR * 1.14, centre.y + lensR * 1.14, '#8a653f', 13);
      K.text(c, '×2.1', centre.x, centre.y + lensR - 16, 14, '#ffe9b0', 'center', '800',
        'Verdana, sans-serif');
    }
  }

  function drawFooter(c, G, now) {
    const run = G.run;
    // Message line: the last find, a warning, or the scene intro.
    K.fillRr(c, 17, 578, W - 34, 40, 12, 'rgba(24,30,66,0.92)');
    K.strokeRr(c, 17, 578, W - 34, 40, 12, '#46539a', 1.8);
    const msgCol = G.messageKind === 'bad' ? '#ff9a8a'
      : G.messageKind === 'good' ? '#9fe8b0' : '#e8ecff';
    K.text(c, G.message, W / 2, 599, 18, msgCol, 'center', '700', 'Verdana, sans-serif');
    // Buttons.
    const y = 630, h = 48;
    button(c, 'hint', 17, y, 196, h, '💡 Hint  (H)', {
      hover: isHover(G, 17, y, 196, h), disabled: run.hintsLeft <= 0 || run.finished,
      badge: run.hintsLeft, accent: '#7ad0ff',
    });
    button(c, 'lens', 225, y, 196, h, G.lensOn ? '🔍 Lens ON  (L)' : '🔍 Lens  (L)', {
      hover: isHover(G, 225, y, 196, h), accent: G.lensOn ? '#f2c14e' : '#8fa0e8',
    });
    button(c, 'blink', 433, y, 236, h, G.blink ? '👁 Blinking…' : '👁 Hold Blink  (B)', {
      hover: isHover(G, 433, y, 236, h), accent: G.blink ? '#7ad0ff' : '#8fa0e8',
    });
    button(c, 'pause', 681, y, 150, h, G.paused ? '▶ Resume' : '⏸ Pause  (P)', {
      hover: isHover(G, 681, y, 150, h),
    });
    button(c, 'restart', 843, y, 168, h, '↻ Restart  (R)', { hover: isHover(G, 843, y, 168, h) });
    button(c, 'mute', 1023, y, 110, h, VF.audio.isMuted() ? '🔇  (M)' : '🔊  (M)', {
      hover: isHover(G, 1023, y, 110, h),
    });
    button(c, 'menu', 1145, y, 118, h, '☰ Menu', { hover: isHover(G, 1145, y, 118, h) });
    K.text(c, 'Click either picture to mark  ·  Arrows/WASD + Enter for the brass cursor  ·  ' +
      'wrong marks cost 5 seconds', W / 2, 700, 14, '#8fa0e8', 'center', '600', 'Verdana, sans-serif');
  }

  function drawStarsRow(c, x, y, earned, size) {
    for (let i = 0; i < 3; i++) {
      const sx = x + (i - 1) * (size * 2.5);
      K.star(c, sx, y, size, i < earned ? '#f2c14e' : '#333c73');
      if (i < earned) K.star(c, sx, y, size * 0.55, '#ffe9b0');
    }
  }

  function drawCard(c, G, now) {
    const run = G.run;
    c.fillStyle = 'rgba(10,13,34,0.62)';
    c.fillRect(0, 0, W, H);
    const cardW = 560, cardH = 400, x = (W - cardW) / 2, y = 128;
    K.fillRr(c, x, y, cardW, cardH, 22, '#1d2653');
    K.strokeRr(c, x, y, cardW, cardH, 22, '#f2c14e', 3.4);
    const isVictory = G.screen === 'victory';
    const won = run.won;
    K.text(c, isVictory ? '🏆 COMET DAWN — LINE COMPLETE!' : won ? '🎉 STATION CLEAR!' : '⏰ THE CAR LEFT WITHOUT YOU',
      W / 2, y + 46, isVictory ? 27 : 30, '#ffe9b0', 'center', '900', 'Verdana, sans-serif');
    K.text(c, isVictory
      ? 'All five stations cleared. Mirela punches your golden ticket.'
      : run.scene.name + (won ? ' — every difference found.' : ' — the grey rings show what hid from you.'),
      W / 2, y + 82, 16, '#b9c4ee', 'center', '600', 'Verdana, sans-serif');
    if (won) drawStarsRow(c, W / 2, y + 128, VF.engine.starsFor(run), 26);
    const rows = [
      ['Differences found', run.foundOrder.length + ' / ' + run.scene.diffs.length],
      ['Accuracy', VF.engine.accuracyOf(run) + '%  (' + run.mistakes + ' wrong)'],
      ['Best combo', '×' + Math.max(1, run.bestCombo)],
      ['Hints used', String(run.hintsUsed)],
      ['Time left', formatClock(run.timeLeft)],
    ];
    if (won && run.timeBonus) rows.push(['Time bonus', '+' + run.timeBonus + (run.cleanBonus ? '  ·  flawless +' + run.cleanBonus : '')]);
    rows.push(['Score', run.score.toLocaleString('en-US')]);
    let ry = y + (won ? 172 : 128);
    for (const row of rows) {
      K.text(c, row[0], x + 84, ry, 17, '#b9c4ee', 'left', '600', 'Verdana, sans-serif');
      K.text(c, row[1], x + cardW - 84, ry, 17, '#ffffff', 'right', '800', 'Verdana, sans-serif');
      ry += 27;
    }
    const by = y + cardH - 72;
    if (isVictory) {
      button(c, 'again', x + 44, by, 220, 52, '↻ Ride Again', { hover: isHover(G, x + 44, by, 220, 52), accent: '#f2c14e' });
      button(c, 'menu', x + cardW - 264, by, 220, 52, '☰ Station Map', { hover: isHover(G, x + cardW - 264, by, 220, 52) });
    } else if (won && run.sceneIndex < VF.scenes.length - 1) {
      button(c, 'next', x + 44, by, 220, 52, 'Next Station ▶', { hover: isHover(G, x + 44, by, 220, 52), accent: '#5ee08a' });
      button(c, 'replay', x + 280, by, 120, 52, '↻ Replay', { hover: isHover(G, x + 280, by, 120, 52) });
      button(c, 'menu', x + cardW - 164, by, 120, 52, '☰ Map', { hover: isHover(G, x + cardW - 164, by, 120, 52) });
    } else {
      button(c, 'replay', x + 44, by, 220, 52, won ? '↻ Replay' : '↻ Try Again',
        { hover: isHover(G, x + 44, by, 220, 52), accent: '#5ee08a' });
      button(c, 'menu', x + cardW - 264, by, 220, 52, '☰ Station Map', { hover: isHover(G, x + cardW - 264, by, 220, 52) });
    }
  }

  function drawPause(c, G) {
    c.fillStyle = 'rgba(10,13,34,0.66)';
    c.fillRect(0, 0, W, H);
    const cardW = 460, cardH = 300, x = (W - cardW) / 2, y = 190;
    K.fillRr(c, x, y, cardW, cardH, 22, '#1d2653');
    K.strokeRr(c, x, y, cardW, cardH, 22, '#8fa0e8', 3);
    K.text(c, '⏸ PAUSED', W / 2, y + 52, 34, '#ffe9b0', 'center', '900', 'Verdana, sans-serif');
    K.text(c, 'The car waits at ' + G.run.scene.short + '. Cocoa?', W / 2, y + 92, 16,
      '#b9c4ee', 'center', '600', 'Verdana, sans-serif');
    button(c, 'pause', x + 60, y + 126, 340, 52, '▶ Resume  (P)', { hover: isHover(G, x + 60, y + 126, 340, 52), accent: '#5ee08a' });
    button(c, 'restart', x + 60, y + 192, 162, 52, '↻ Restart', { hover: isHover(G, x + 60, y + 192, 162, 52) });
    button(c, 'menu', x + 238, y + 192, 162, 52, '☰ Map', { hover: isHover(G, x + 238, y + 192, 162, 52) });
  }

  function drawMenu(c, G, now) {
    // The festival picture glows behind the title card.
    c.save();
    K.rr(c, 240, 86, 800, 600, 24); c.clip();
    c.drawImage(G.menuImage, 240, 86, 800, 600);
    c.fillStyle = 'rgba(16,20,48,0.72)';
    c.fillRect(240, 86, 800, 600);
    c.restore();
    K.strokeRr(c, 240, 86, 800, 600, 24, '#f2c14e', 3);
    K.star(c, 330, 138, 13, '#f2c14e'); K.star(c, 950, 138, 13, '#f2c14e');
    K.text(c, 'THE STARLIGHT FUNICULAR', W / 2, 132, 40, '#ffe9b0', 'center', '900');
    K.text(c, 'of Mount Vesper', W / 2, 168, 24, '#e88ca0', 'center', '700');
    K.text(c, '5 stations · ' + VF.engine.totalDifferences() + ' differences · one comet, one cat, ' +
      'last car at midnight', W / 2, 200, 17, '#e8ecff', 'center', '700', 'Verdana, sans-serif');
    K.text(c, 'Two pictures, almost the same. Mark every difference before the car leaves — ' +
      'click either side.', W / 2, 228, 15, '#b9c4ee', 'center', '600', 'Verdana, sans-serif');
    // The line map: five stations up the mountain.
    const mapY = 330;
    K.line(c, 360, mapY + 40, 920, mapY - 40, '#8fa0e8', 4);
    for (let i = 0; i < VF.scenes.length; i++) {
      const x = 360 + i * 140, y = mapY + 40 - i * 20;
      const unlocked = i <= G.campaign.unlocked;
      const stars = G.campaign.stars[i] || 0;
      buttons.push({ id: 'scene-' + i, x: x - 58, y: y - 52, w: 116, h: 150, disabled: !unlocked });
      const hover = unlocked && isHover(G, x - 58, y - 52, 116, 150);
      K.circ(c, x, y, hover ? 31 : 27, unlocked ? '#e4572e' : '#333c73');
      K.ring(c, x, y, hover ? 31 : 27, '#ffe9b0', 3);
      K.text(c, unlocked ? String(i + 1) : '🔒', x, y + 1, unlocked ? 24 : 19, '#ffffff',
        'center', '900', 'Verdana, sans-serif');
      K.text(c, VF.scenes[i].short, x, y + 52, 15, unlocked ? '#ffffff' : '#7d86b8',
        'center', '800', 'Verdana, sans-serif');
      K.text(c, VF.scenes[i].diffs.length + ' diffs', x, y + 72, 13, '#b9c4ee',
        'center', '600', 'Verdana, sans-serif');
      for (let s = 0; s < 3; s++)
        K.star(c, x + (s - 1) * 22, y + 94, 8.5, s < stars ? '#f2c14e' : '#333c73');
    }
    const startIdx = Math.min(G.campaign.unlocked, VF.scenes.length - 1);
    button(c, 'scene-' + startIdx, W / 2 - 190, 520, 380, 58,
      '▶  Board at ' + VF.scenes[startIdx].short, {
        hover: isHover(G, W / 2 - 190, 520, 380, 58), accent: '#5ee08a', size: 20,
      });
    K.text(c, 'H hint · L lens · hold B blink-compare · P pause · M mute · arrows + Enter mark · ' +
      'wrong marks −5s', W / 2, 606, 14.5, '#b9c4ee', 'center', '600', 'Verdana, sans-serif');
    K.text(c, 'Best score ' + G.campaign.best.toLocaleString('en-US') +
      '  ·  Conductor Mirela, twins Pip & Nova, Professor Sella, Old Bram — and Orbit the cat',
      W / 2, 634, 14.5, '#8fa0e8', 'center', '600', 'Verdana, sans-serif');
    button(c, 'mute', 1145, 630, 118, 48, VF.audio.isMuted() ? '🔇  (M)' : '🔊  (M)',
      { hover: isHover(G, 1145, 630, 118, 48) });
  }

  VF.hud = {
    W, H, PANEL, buttons, buttonAt, panelToScreen, screenToPanel, formatClock,
    beginFrame() { buttons.length = 0; },
    drawBackdrop, drawHeader, drawPanels, drawFooter, drawCard, drawPause, drawMenu,
  };
})();
