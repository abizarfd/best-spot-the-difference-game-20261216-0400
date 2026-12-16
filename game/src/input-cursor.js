// input-cursor.js — mouse, touch and the brass keyboard cursor. Clicking
// either picture marks it; arrows/WASD steer the cursor and Enter marks;
// H/L/B/P/M/R are the one-key tools (hint, lens, blink, pause, mute, restart).
'use strict';
(function () {
  function attachInput(canvas, G, actions) {
    function toGameCoords(event) {
      const rect = canvas.getBoundingClientRect();
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;
      const clientY = event.touches ? event.touches[0].clientY : event.clientY;
      return {
        x: (clientX - rect.left) * (VF.hud.W / rect.width),
        y: (clientY - rect.top) * (VF.hud.H / rect.height),
      };
    }
    function refreshMouse(pos) {
      G.mouse = pos;
      G.mousePanel = VF.hud.screenToPanel(pos.x, pos.y);
      if (G.mousePanel) {
        G.cursor.x = G.mousePanel.x;
        G.cursor.y = G.mousePanel.y;
      }
    }

    canvas.addEventListener('mousemove', (event) => refreshMouse(toGameCoords(event)));
    canvas.addEventListener('mouseleave', () => { G.mouse = null; G.mousePanel = null; });
    canvas.addEventListener('mousedown', (event) => {
      const pos = toGameCoords(event);
      refreshMouse(pos);
      VF.audio.ensure();
      const id = VF.hud.buttonAt(pos.x, pos.y);
      if (id === 'blink') { G.blinkHeldByMouse = true; actions.setBlink(true); return; }
      if (id) { actions.pressButton(id); return; }
      const panelHit = VF.hud.screenToPanel(pos.x, pos.y);
      if (panelHit && G.screen === 'playing' && !G.paused) {
        G.cursor.visible = false;
        actions.mark(panelHit.panel, panelHit.x, panelHit.y);
      }
    });
    window.addEventListener('mouseup', () => {
      if (G.blinkHeldByMouse) { G.blinkHeldByMouse = false; actions.setBlink(false); }
    });
    canvas.addEventListener('touchstart', (event) => {
      event.preventDefault();
      const pos = toGameCoords(event);
      refreshMouse(pos);
      VF.audio.ensure();
      const id = VF.hud.buttonAt(pos.x, pos.y);
      if (id === 'blink') { G.blinkHeldByMouse = true; actions.setBlink(true); return; }
      if (id) { actions.pressButton(id); return; }
      const panelHit = VF.hud.screenToPanel(pos.x, pos.y);
      if (panelHit && G.screen === 'playing' && !G.paused) {
        actions.mark(panelHit.panel, panelHit.x, panelHit.y);
      }
    }, { passive: false });
    canvas.addEventListener('touchmove', (event) => {
      event.preventDefault();
      refreshMouse(toGameCoords(event));
    }, { passive: false });
    canvas.addEventListener('touchend', () => {
      if (G.blinkHeldByMouse) { G.blinkHeldByMouse = false; actions.setBlink(false); }
    });

    const held = {};
    window.addEventListener('keydown', (event) => {
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
      if (event.repeat && key !== 'b') { held[key] = true; return; }
      held[key] = true;
      VF.audio.ensure();
      if (key === 'b') { actions.setBlink(true); return; }
      if (key === 'h') actions.pressButton('hint');
      else if (key === 'l') actions.pressButton('lens');
      else if (key === 'p' || key === 'escape') actions.pressButton('pause');
      else if (key === 'm') actions.pressButton('mute');
      else if (key === 'r' && G.screen !== 'menu') actions.pressButton('restart');
      else if (key >= '1' && key <= '5' && G.screen === 'menu') actions.pressButton('scene-' + (Number(key) - 1));
      else if ((key === 'enter' || key === ' ') && G.screen === 'playing' && !G.paused) {
        G.cursor.visible = true;
        actions.mark(0, G.cursor.x, G.cursor.y);
      } else if (key === 'enter' && G.screen === 'menu') {
        actions.pressButton('scene-' + Math.min(G.campaign.unlocked, VF.scenes.length - 1));
      } else if (key === 'enter' && (G.screen === 'clear' || G.screen === 'victory' || G.screen === 'timeout')) {
        actions.pressButton(G.screen === 'clear' && G.run.sceneIndex < VF.scenes.length - 1 ? 'next' : 'replay');
      }
      if (key.startsWith('arrow') || 'wasd'.includes(key)) G.cursor.visible = true;
    });
    window.addEventListener('keyup', (event) => {
      const key = event.key.toLowerCase();
      held[key] = false;
      if (key === 'b') actions.setBlink(false);
    });

    // Called every frame: glide the brass cursor while a direction is held.
    function steerCursor(dt) {
      if (G.screen !== 'playing' || G.paused) return;
      const speed = (held.shift ? 90 : 300) * dt;
      let moved = false;
      if (held.arrowleft || held.a) { G.cursor.x -= speed; moved = true; }
      if (held.arrowright || held.d) { G.cursor.x += speed; moved = true; }
      if (held.arrowup || held.w) { G.cursor.y -= speed; moved = true; }
      if (held.arrowdown || held.s) { G.cursor.y += speed; moved = true; }
      if (moved) {
        G.cursor.visible = true;
        G.cursor.x = Math.max(4, Math.min(VF.PANEL_W - 4, G.cursor.x));
        G.cursor.y = Math.max(4, Math.min(VF.PANEL_H - 4, G.cursor.y));
      }
    }
    return { steerCursor };
  }

  VF.input = { attachInput };
})();
