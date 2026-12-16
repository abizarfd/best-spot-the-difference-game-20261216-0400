// difference-engine.js — the hunt rules: marking, combo scoring, wrong-click
// penalties, region hints, the countdown and star grading. No drawing here;
// hud-and-screens.js renders whatever this engine decides.
'use strict';
(function () {
  const HINTS_PER_SCENE = 3;
  const WRONG_TIME_PENALTY = 5;      // seconds off the clock per wrong mark
  const COMBO_WINDOW = 6;            // seconds to keep a combo alive

  function totalDifferences() {
    return VF.scenes.reduce((sum, s) => sum + s.diffs.length, 0);
  }

  function createRun(sceneIndex, carriedScore) {
    const scene = VF.scenes[sceneIndex];
    return {
      sceneIndex,
      scene,
      found: {},              // diff id -> true
      foundOrder: [],         // ids in the order they were found
      score: carriedScore || 0,
      sceneScore: 0,
      combo: 0,
      bestCombo: 0,
      comboTimer: 0,
      mistakes: 0,
      hintsLeft: HINTS_PER_SCENE,
      hintsUsed: 0,
      hintRings: [],          // {x, y, r, bornAt} in panel coordinates
      timeLeft: scene.time,
      timeTotal: scene.time,
      elapsed: 0,
      finished: false,
      won: false,
      lastFindAt: -99,
      hintSeed: 1234567 + sceneIndex * 7919,
    };
  }

  function remainingCount(run) {
    return run.scene.diffs.length - run.foundOrder.length;
  }

  function unfoundDiffs(run) {
    return run.scene.diffs.filter((d) => !run.found[d.id]);
  }

  // Mark panel coordinates (x, y). Returns an event describing what happened:
  // {kind:'found', diff, points, combo} | {kind:'already', diff} |
  // {kind:'wrong', penalty} | {kind:'finished'}
  function markAt(run, x, y) {
    if (run.finished) return { kind: 'finished' };
    let nearest = null, nearestDist = Infinity;
    for (const d of run.scene.diffs) {
      const dist = Math.hypot(d.x - x, d.y - y);
      if (dist < nearestDist) { nearestDist = dist; nearest = d; }
    }
    if (nearest && nearestDist <= nearest.r) {
      if (run.found[nearest.id]) return { kind: 'already', diff: nearest };
      run.found[nearest.id] = true;
      run.foundOrder.push(nearest.id);
      run.combo = run.comboTimer > 0 ? run.combo + 1 : 1;
      run.comboTimer = COMBO_WINDOW;
      run.bestCombo = Math.max(run.bestCombo, run.combo);
      const points = 100 + (run.combo - 1) * 40;
      run.score += points;
      run.sceneScore += points;
      run.lastFindAt = run.elapsed;
      run.hintRings = run.hintRings.filter((ring) => !ring.diffId || ring.diffId !== nearest.id);
      if (remainingCount(run) === 0) finishRun(run, true);
      return { kind: 'found', diff: nearest, points, combo: run.combo };
    }
    run.mistakes += 1;
    run.combo = 0;
    run.comboTimer = 0;
    run.timeLeft = Math.max(0, run.timeLeft - WRONG_TIME_PENALTY);
    if (run.timeLeft <= 0) finishRun(run, false);
    return { kind: 'wrong', penalty: WRONG_TIME_PENALTY };
  }

  // A hint rings a generous region around one unfound difference — the ring is
  // deliberately off-centre so it narrows the search without giving the spot.
  function useHint(run) {
    if (run.finished || run.hintsLeft <= 0) return null;
    const pool = unfoundDiffs(run);
    if (!pool.length) return null;
    run.hintSeed = (run.hintSeed * 1664525 + 1013904223) >>> 0;
    const diff = pool[run.hintSeed % pool.length];
    const angle = ((run.hintSeed >> 8) % 628) / 100;
    const offset = 34;
    const ring = {
      x: Math.max(56, Math.min(VF.PANEL_W - 56, diff.x + Math.cos(angle) * offset)),
      y: Math.max(56, Math.min(VF.PANEL_H - 56, diff.y + Math.sin(angle) * offset)),
      r: 82,
      bornAt: run.elapsed,
      diffId: diff.id,
    };
    run.hintsLeft -= 1;
    run.hintsUsed += 1;
    run.combo = 0;
    run.comboTimer = 0;
    run.hintRings.push(ring);
    return ring;
  }

  // Advance the clock. Returns 'timeout' on the tick the clock runs out.
  function tick(run, dt) {
    if (run.finished) return null;
    run.elapsed += dt;
    run.timeLeft -= dt;
    if (run.comboTimer > 0) {
      run.comboTimer -= dt;
      if (run.comboTimer <= 0) run.combo = 0;
    }
    run.hintRings = run.hintRings.filter((ring) => run.elapsed - ring.bornAt < 7);
    if (run.timeLeft <= 0) {
      run.timeLeft = 0;
      finishRun(run, false);
      return 'timeout';
    }
    return null;
  }

  function finishRun(run, won) {
    if (run.finished) return;
    run.finished = true;
    run.won = won;
    if (won) {
      const timeBonus = Math.round(run.timeLeft) * 5;
      const cleanBonus = run.mistakes === 0 ? 250 : 0;
      run.timeBonus = timeBonus;
      run.cleanBonus = cleanBonus;
      run.score += timeBonus + cleanBonus;
      run.sceneScore += timeBonus + cleanBonus;
    }
  }

  // 1-3 stars: finishing earns one, accuracy the second, speed/hints the third.
  function starsFor(run) {
    if (!run.won) return 0;
    let stars = 1;
    const attempts = run.foundOrder.length + run.mistakes;
    const accuracy = attempts ? run.foundOrder.length / attempts : 1;
    if (accuracy >= 0.8) stars += 1;
    if (run.timeLeft >= run.timeTotal * 0.25 && run.hintsUsed <= 1) stars += 1;
    return stars;
  }

  function accuracyOf(run) {
    const attempts = run.foundOrder.length + run.mistakes;
    return attempts ? Math.round((run.foundOrder.length / attempts) * 100) : 100;
  }

  VF.engine = {
    HINTS_PER_SCENE, WRONG_TIME_PENALTY, COMBO_WINDOW,
    totalDifferences, createRun, remainingCount, unfoundDiffs,
    markAt, useHint, tick, finishRun, starsFor, accuracyOf,
  };
})();
