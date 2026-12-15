import { LEVELS } from './levels.js';

function clickDiff(game, idx, panel = 'left') {
  const diff = game.level.differences[idx];
  return game.handlePanelClick(panel, diff.x, diff.y);
}

function advanceTime(game, seconds) {
  let remaining = seconds;
  while (remaining > 1e-6) {
    const step = Math.min(0.1, remaining);
    game.tick(step);
    remaining -= step;
  }
}

function clearLevelQuickly(game, stepDt = 1.4) {
  for (let i = 0; i < game.level.differences.length; i++) {
    clickDiff(game, i, i % 2 === 0 ? 'left' : 'right');
    advanceTime(game, stepDt);
  }
}

/**
 * Stages deterministic screenshot scenes purely through real MirrorMarketGame actions.
 */
export function applyShotScene(game, shotName) {
  if (!shotName) return false;

  if (shotName === 'cover') {
    game.startRun(0);
    // Advance clock to ~01:47 remaining, then score 3 consecutive finds for x3 combo
    advanceTime(game, 39.8);
    clickDiff(game, 0, 'left');
    advanceTime(game, 1.5);
    clickDiff(game, 1, 'right');
    advanceTime(game, 1.5);
    clickDiff(game, 3, 'left');
    advanceTime(game, 0.2);
    return true;
  }

  if (shotName === 'harbor') {
    game.startRun(0);
    clearLevelQuickly(game, 2.0);
    game.nextLevel(); // Level 2: Harbor Festival
    advanceTime(game, 14.0);
    game.useHint(); // Highlights first unfound difference (harbor-sail)
    clickDiff(game, 1, 'left');
    advanceTime(game, 1.4);
    clickDiff(game, 2, 'right');
    advanceTime(game, 1.4);
    clickDiff(game, 5, 'right');
    advanceTime(game, 1.4);
    clickDiff(game, 6, 'left');
    advanceTime(game, 0.35);
    return true;
  }

  if (shotName === 'garden') {
    game.startRun(0);
    clearLevelQuickly(game, 2.0);
    game.nextLevel();
    clearLevelQuickly(game, 2.0);
    game.nextLevel(); // Level 3: Botanical Garden
    advanceTime(game, 20.0);
    clickDiff(game, 0, 'left');
    advanceTime(game, 1.6);
    clickDiff(game, 1, 'right');
    advanceTime(game, 1.2);
    // Intentional wrong click in open lawn/pond margin (well clear of all 7 diffs)
    game.handlePanelClick('left', 225, 325);
    advanceTime(game, 0.22);
    return true;
  }

  if (shotName === 'ledger') {
    game.startRun(0);
    for (let lv = 0; lv < LEVELS.length; lv++) {
      clearLevelQuickly(game, 1.3);
      if (lv < LEVELS.length - 1) {
        game.nextLevel();
      }
    }
    return true;
  }

  return false;
}
