export const PALETTE = Object.freeze({
  // Sunlit cream plaster / stucco wall
  wallTopLeft: "#EBE3D3",
  wallMid: "#DFD3BE",
  wallBottomRight: "#CBBCA4",
  wallShadowSoft: "#A99B86",
  wallSeam: "#B8AA95",

  // Dappled ambient foliage shadows on wall
  dappleDark: "#7C6E5A",
  dappleMid: "#94856E",

  // Exposed brick & classical doorway
  brickBase: ["#DCD1BE", "#D3C6B1", "#E2D8C7", "#CBBCA6", "#D8CBB6"],
  brickMortar: "#4B3E33",
  inkLine: "#2C231B",
  inkSoft: "#46382C",
  trimLight: "#E5DAC7",
  trimMid: "#D0C2AC",
  trimShadow: "#A59680",
  stepTop: "#ABA091",
  stepFront: "#887D6F",
  sidewalkTop: "#CDC3B4",
  sidewalkEdge: "#8F8374",

  // Mahogany / honey-teak doorway wood
  woodLight: "#C87930",
  woodMid: "#A8591D",
  woodDark: "#743610",
  woodDeep: "#4E2209",
  brass: "#D8AD54",

  // Glass & shopfront art collage
  glassDeep: "#252B31",
  glassMid: "#3E4A52",
  glassWarm: "#8B5832",
  posterBg: ["#D7D2C7", "#C5BEB2", "#9D968B", "#6D6860", "#ECE8DF"],
  posterInk: "#2A2622",

  // Tree trunk & bark
  barkDeep: "#2A1A10",
  barkMid: "#432B1B",
  barkLight: "#69452B",
  barkHighlight: "#8E5E36",

  // Autumn leaf ramp (shadow core -> blazing mid -> sunlit tips)
  leavesDeepCrimson: ["#7D0F13", "#981619", "#AB1B1A"],
  leavesScarlet: ["#C42314", "#D83016", "#E23F17"],
  leavesOrange: ["#E65D14", "#EE7217", "#F28419"],
  leavesGold: ["#F39C1C", "#F6B024", "#F5C43B"],
  leavesSunlit: ["#F8D052", "#F4BC34", "#EFA222"],

  // Girl figure in ochre wool coat
  coatHighlight: "#EBA636",
  coatMid: "#D6821E",
  coatShadow: "#AD5E12",
  coatDeep: "#803E0C",
  hairDark: "#3F1E13",
  hairHighlight: "#6E3520",
  skinWarm: "#E8B794",
  skinShadow: "#C98D69",
  stockings: "#23252A",
  shoesRed: "#C9241E",
  shoesShadow: "#8C1511",
});

export function pickAutumnLeafColor(t, rng) {
  // t in [0, 1]: 0 = shadowed deep crimson core, 1 = sunlit golden windward tip
  const jitter = (rng() - 0.5) * 0.24;
  const v = Math.max(0, Math.min(1, t + jitter));
  let pool;
  if (v < 0.24) pool = PALETTE.leavesDeepCrimson;
  else if (v < 0.44) pool = PALETTE.leavesScarlet;
  else if (v < 0.66) pool = PALETTE.leavesOrange;
  else if (v < 0.86) pool = PALETTE.leavesGold;
  else pool = PALETTE.leavesSunlit;
  return pool[Math.floor(rng() * pool.length)];
}
