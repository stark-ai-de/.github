import config from './workbench-mobile-motion-data.json' with { type: 'json' };
import { renderRasterFrame } from './workbench-motion.mjs';
export default {
  schemaVersion: 1,
  source: 'profile/assets/workbench/workbench-mobile-logo.svg',
  staticOutput: 'profile/assets/workbench/workbench-mobile-logo-static.png',
  animatedOutput: 'profile/assets/workbench/workbench-mobile-logo-animated.gif',
  width: 480, height: 560, fps: 15, frameCount: 240,
  maxFileBytes: 4_000_000, gifMaxColors: 128, preserveTransparency: false,
  renderFrame({ sourceSvg, timeSeconds }) { return renderRasterFrame(sourceSvg, config, timeSeconds); },
};
