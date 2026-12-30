import { DEFAULT_MOTION_PROPS } from "./config.js";
import { Scene } from "./Scene.jsx";

export const motionPlugin = Object.freeze({
  id: "autumn-leaves-wind",
  title: "秋天落叶随风飘扬动效 (Autumn Leaves in the Wind)",
  defaultProps: DEFAULT_MOTION_PROPS,
  Component: Scene,
});
