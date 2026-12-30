import { ACTIVE_COMPOSITION_ID } from "./composition-id.js";
import { motionPlugin } from "./plugin.js";

export const ACTIVE_COMPOSITION = Object.freeze({
  id: ACTIVE_COMPOSITION_ID,
  fps: 30,
  width: 1080,
  height: 1080,
  durationInFrames: 360,
  plugin: motionPlugin,
});

export { ACTIVE_COMPOSITION_ID };
