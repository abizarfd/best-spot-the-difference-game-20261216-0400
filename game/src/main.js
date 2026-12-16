// main.js — boot, campaign flow and the frame loop for The Starlight
// Funicular of Mount Vesper. Scenes paint into cached offscreen panels;
// the engine decides marks, the HUD draws, input steers.
'use strict';
(function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const SAVE_KEY = 'starlight-funicular-vesper-v1';

  function loadCampaign() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        return {
          unlocked: Math.min(VF.scenes.length - 1, data.unlocked || 0),
          stars: Array.isArray(data.stars) ? data.stars : [],
          best: data.best || 0,
        };
      }
    } catch (e) { /* private mode: play unsaved */ }
    return { unlocked: 0, stars: [], best: 0 };
  }
  function saveCampaign() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(G.campaign)); } catch (e) { /* unsaved */ }
  }

  const G = {
    screen: 'menu',           // menu | playing | clear | timeout | victory
    paused: false,
    run: null,
    campaign: loadCampaign(),
    scoreAtSceneStart: 0,
    panelImages: [null, null],
    menuImage: null,
    mouse: null,
    mousePanel: null,
    cursor: { x: VF.PANEL_W / 2, y: VF.PANEL_H / 2, visible: false },
    lensOn: false,
    blink: false,
    blinkHeldByMouse: false,
    message: '',
    messageKind: 'info',
    effects: [],
    shakeUntil: 0,
    shotMode: null,
    lastWholeSecond: -1,
  };

  function renderPanel(scene, variant) {
    const off = document.createElement('canvas');
    off.width = VF.PANEL_W;
    off.height = VF.PANEL_H;
    scene.paint(off.getContext('2d'), variant);
    return off;
  }
  G.menuImage = renderPanel(VF.scenes[VF.scenes.length - 1], 0);

  function setMessage(text, kind) {
    G.message = text;
    G.messageKind = kind || 'info';
  }

  function startScene(sceneIndex, carriedScore) {
    G.run = VF.engine.createRun(sceneIndex, carriedScore || 0);
    G.scoreAtSceneStart = carriedScore || 0;
    G.panelImages = [renderPanel(G.run.scene, 0), renderPanel(G.run.scene, 1)];
    G.screen = 'playing';
    G.paused = false;
    G.blink = false;
    G.effects = [];
    G.cursor = { x: VF.PANEL_W / 2, y: VF.PANEL_H / 2, visible: false };
    G.lastWholeSecond = -1;
    setMessage(G.run.scene.intro, 'info');
  }

  function recordClear() {
    const run = G.run;
    const stars = VF.engine.starsFor(run);
    G.campaign.stars[run.sceneIndex] = Math.max(G.campaign.stars[run.sceneIndex] || 0, stars);
    G.campaign.unlocked = Math.max(G.campaign.unlocked,
      Math.min(VF.scenes.length - 1, run.sceneIndex + 1));
    G.campaign.best = Math.max(G.campaign.best, run.score);
    saveCampaign();
  }

  function mark(panel, x, y) {
    if (G.screen !== 'playing' || G.paused || !G.run) return;
    VF.audio.ensure();
    VF.audio.startAmbience();
    const event = VF.engine.markAt(G.run, x, y);
    const now = performance.now() / 1000;
    if (event.kind === 'found') {
      VF.audio.found(event.combo);
      G.effects.push({ kind: 'found', x: event.diff.x, y: event.diff.y, points: event.points, bornAt: now });
      const left = VF.engine.remainingCount(G.run);
      setMessage('✓ Found: ' + event.diff.label + '  (+' + event.points +
        (event.combo >= 2 ? ', combo ×' + event.combo : '') + ')' +
        (left ? ' — ' + left + ' to go.' : ''), 'good');
      if (G.run.finished && G.run.won) {
        recordClear();
        VF.audio.clear();
        VF.audio.whistle();
        G.screen = G.run.sceneIndex === VF.scenes.length - 1 ? 'victory' : 'clear';
      }
    } else if (event.kind === 'already') {
      VF.audio.already();
      setMessage('Already found: ' + event.diff.label + '.', 'info');
    } else if (event.kind === 'wrong') {
      VF.audio.wrong();
      G.effects.push({ kind: 'wrong', panel, x, y, bornAt: now });
      G.shakeUntil = now + 0.32;
      setMessage('✗ Nothing different there — the clock loses ' + event.penalty +
        ' seconds. Combo broken.', 'bad');
      if (G.run.finished && !G.run.won) {
        VF.audio.timeout();
        G.screen = 'timeout';
      }
    }
  }

  function pressButton(id) {
    VF.audio.ensure();
    if (id !== 'mute') VF.audio.click();
    if (id.startsWith('scene-')) {
      const idx = Number(id.slice(6));
      if (idx <= G.campaign.unlocked) {
        VF.audio.whistle();
        VF.audio.startAmbience();
        startScene(idx, 0);
      }
      return;
    }
    switch (id) {
      case 'hint': {
        if (G.screen !== 'playing' || G.paused) return;
        const ring = VF.engine.useHint(G.run);
        if (ring) {
          VF.audio.hint();
          setMessage('💡 Star-chart hint: one difference hides inside the blue ring (' +
            G.run.hintsLeft + ' hints left).', 'info');
        } else {
          setMessage('No hints left — trust your eyes, conductor.', 'bad');
        }
        break;
      }
      case 'lens':
        G.lensOn = !G.lensOn;
        setMessage(G.lensOn ? '🔍 Magnifier out — hover a picture to study it up close.'
          : 'Magnifier pocketed.', 'info');
        break;
      case 'pause':
        if (G.screen === 'playing') {
          G.paused = !G.paused;
          if (G.paused) VF.audio.stopAmbience(); else VF.audio.startAmbience();
        }
        break;
      case 'restart':
        if (G.run) startScene(G.run.sceneIndex, G.scoreAtSceneStart);
        break;
      case 'replay':
        if (G.run) startScene(G.run.sceneIndex, G.scoreAtSceneStart);
        break;
      case 'next':
        if (G.run && G.run.sceneIndex < VF.scenes.length - 1) {
          VF.audio.whistle();
          startScene(G.run.sceneIndex + 1, G.run.score);
        }
        break;
      case 'again':
        startScene(0, 0);
        break;
      case 'menu':
        G.screen = 'menu';
        G.paused = false;
        G.blink = false;
        break;
      case 'mute': {
        const muted = VF.audio.toggleMuted();
        if (!muted) { VF.audio.ensure(); VF.audio.startAmbience(); }
        setMessage(muted ? '🔇 Sound off.' : '🔊 Sound on.', 'info');
        break;
      }
      default:
        break;
    }
  }

  const input = VF.input.attachInput(canvas, G, {
    mark,
    pressButton,
    setBlink(value) { G.blink = !!value && G.screen === 'playing' && !G.paused; },
  });

  // Screenshot staging (?shot=cover|hint|summit|clear): the same startScene /
  // mark / hint code paths a player uses, arranged mid-hunt for the camera.
  function stageShot(name) {
    G.shotMode = name;
    const find = (ids) => {
      for (const id of ids) {
        const d = G.run.scene.diffs.find((dd) => dd.id === id);
        if (d) VF.engine.markAt(G.run, d.x, d.y);
      }
    };
    if (name === 'cover') {
      startScene(4, 4850);
      find(['firework-colour', 'banner-star', 'map-price', 'dark-bulb', 'balloon', 'cat-crown']);
      G.run.timeLeft = 97; G.run.combo = 3; G.run.comboTimer = 4.2;
      setMessage('✓ Found: Orbit\'s crown became a bow  (+180, combo ×3) — 7 to go.', 'good');
    } else if (name === 'hint') {
      startScene(1, 1320);
      find(['shooting-star', 'poster-word', 'thermos', 'rug-stripes']);
      G.run.hintSeed = (3 * 2654435761) >>> 0; // ring lands on the star chart
      VF.engine.useHint(G.run);
      G.run.timeLeft = 121; G.run.combo = 2; G.run.comboTimer = 3.4;
      G.lensOn = true;
      G.mousePanel = { panel: 1, x: 364, y: 306 };
      G.mouse = { x: 900, y: 380 };
      setMessage('💡 Star-chart hint: one difference hides inside the blue ring (2 hints left).', 'info');
    } else if (name === 'summit') {
      startScene(3, 2640);
      find(['comet-tail', 'planet-ring', 'dome-flag', 'chart-moon', 'snow-star']);
      G.run.timeLeft = 74; G.run.combo = 2; G.run.comboTimer = 2.8;
      G.cursor = { x: 280, y: 200, visible: true };
      setMessage('✓ Found: the snow star turned blue  (+140, combo ×2) — 8 to go.', 'good');
    } else if (name === 'clear') {
      startScene(4, 4850);
      G.run.timeLeft = 63;
      find(G.run.scene.diffs.map((d) => d.id));
      G.campaign.stars = [3, 3, 2, 3, 3];
      G.campaign.unlocked = 4;
      G.campaign.best = Math.max(G.campaign.best, G.run.score);
      G.screen = 'victory';
      setMessage('🏆 Every difference on the line, found. The comet approves.', 'good');
    }
  }

  const shotParam = new URLSearchParams(location.search).get('shot');
  if (shotParam) stageShot(shotParam);

  let lastTime = performance.now() / 1000;
  function frame() {
    const now = performance.now() / 1000;
    const dt = Math.min(0.05, now - lastTime);
    lastTime = now;
    input.steerCursor(dt);
    if (G.screen === 'playing' && !G.paused && !G.shotMode && G.run) {
      const event = VF.engine.tick(G.run, dt);
      const whole = Math.ceil(G.run.timeLeft);
      if (whole !== G.lastWholeSecond) {
        G.lastWholeSecond = whole;
        if (whole <= 10 && whole > 0) VF.audio.tick();
      }
      if (event === 'timeout') {
        VF.audio.timeout();
        G.screen = 'timeout';
        setMessage('⏰ Time! The grey rings show the differences that hid from you.', 'bad');
      }
    }
    G.effects = G.effects.filter((fx) => now - fx.bornAt < 1.2);

    VF.hud.beginFrame();
    ctx.save();
    if (now < G.shakeUntil) {
      const amp = 5 * (G.shakeUntil - now) / 0.32;
      ctx.translate(Math.sin(now * 90) * amp, Math.cos(now * 77) * amp * 0.6);
    }
    VF.hud.drawBackdrop(ctx, now);
    if (G.screen === 'menu') {
      VF.hud.drawMenu(ctx, G, now);
    } else {
      VF.hud.drawHeader(ctx, G, now);
      VF.hud.drawPanels(ctx, G, now);
      VF.hud.drawFooter(ctx, G, now);
      if (G.paused) VF.hud.drawPause(ctx, G);
      if (G.screen === 'clear' || G.screen === 'timeout' || G.screen === 'victory') {
        VF.hud.drawCard(ctx, G, now);
      }
    }
    ctx.restore();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // A small handle for smoke tests and curious conductors in the console.
  window.__VESPER__ = { G, startScene, mark, pressButton, VF };
})();
