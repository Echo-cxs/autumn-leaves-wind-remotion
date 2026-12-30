export const DEFAULT_LAYOUT_PARAMS = Object.freeze({
  videoWidth: 1080,
  videoHeight: 1080,
});

export const DEFAULT_ANIMATION_PARAMS = Object.freeze({
  durationSeconds: 12,
  fps: 30,
  seed: 20261230,
  windStrength: 1.0,
  leafDensity: 1.0,
  enableAudio: true,
  showTitleOverlay: false,
  titleText: "秋风落叶",
  subtitleText: "AUTUMN GUST",
});

export const DEFAULT_MOTION_PROPS = Object.freeze({
  ...DEFAULT_LAYOUT_PARAMS,
  ...DEFAULT_ANIMATION_PARAMS,
});
