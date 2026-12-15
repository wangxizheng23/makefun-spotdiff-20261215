import { drawMarketScene } from './scene-market.js';
import { drawHarborScene } from './scene-harbor.js';
import { drawGardenScene } from './scene-garden.js';
import { drawBookshopScene } from './scene-bookshop.js';
import { drawBakeryScene } from './scene-bakery.js';
import { drawFairScene } from './scene-fair.js';

const SCENE_RENDERERS = {
  market: drawMarketScene,
  harbor: drawHarborScene,
  garden: drawGardenScene,
  bookshop: drawBookshopScene,
  bakery: drawBakeryScene,
  fair: drawFairScene,
};

export function drawLevelScene(ctx, levelId, options) {
  const fn = SCENE_RENDERERS[levelId] ?? drawMarketScene;
  fn(ctx, options);
}
