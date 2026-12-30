import React from "react";
import { PALETTE } from "../palette.js";
import { getGirlPose } from "../timeline.js";

/**
 * Illustrated profile figure of the girl in an ochre-amber wool coat,
 * chestnut bob/bun hair, dark stockings, and crimson shoes.
 * Grounded on the stone sidewalk slab with soft leftward cast shadow.
 */
export function GirlFigure({ timeSec, progress, windIntensity }) {
  const pose = getGirlPose(timeSec, progress, windIntensity);
  const {
    x,
    y,
    legSpread,
    rightArmDeg,
    leftArmDeg,
    headTiltDeg,
    billow,
    bodyLeanDeg,
    hairFlutter,
    reachFactor,
  } = pose;

  // Dynamic coat hem flares slightly backwards/leftward & ripples organically in gusts
  const hemBackX = -26 - billow * 0.85;
  const hemFrontX = 24 - billow * 0.12;
  const waistBackX = -15 - billow * 0.18;

  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}>
      <defs>
        <linearGradient id="coatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={PALETTE.coatShadow} />
          <stop offset="46%" stopColor={PALETTE.coatMid} />
          <stop offset="100%" stopColor={PALETTE.coatHighlight} />
        </linearGradient>
        <linearGradient id="coatFoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.coatHighlight} stopOpacity="0.45" />
          <stop offset="100%" stopColor={PALETTE.coatDeep} stopOpacity="0.48" />
        </linearGradient>
      </defs>

      {/* Soft elongated cast shadow grounded leftward across the stone sidewalk */}
      <ellipse cx={-26 - billow * 0.15} cy={2} rx={48} ry={4.8} fill="#4F4032" opacity="0.28" />
      <ellipse cx={-4} cy={1.5} rx={18} ry={3.2} fill="#3F3227" opacity="0.32" />

      {/* Back leg (dark stocking + crimson shoe — positive SVG deg swings leg backward/left!) */}
      <g transform={`translate(-6, -38) rotate(${(legSpread * 1.15).toFixed(1)})`}>
        <path d="M -2.8 0 L -2.1 34 L 2.8 34 L 3.2 0 Z" fill={PALETTE.stockings} />
        {/* Crimson shoe pointing right */}
        <path
          d="M -3.5 32.5 C -3.5 37.5, 9.5 39, 12 36 C 12.5 33.8, 6.2 32.8, 2.5 31.8 Z"
          fill={PALETTE.shoesShadow}
          stroke={PALETTE.inkLine}
          strokeWidth="0.7"
        />
      </g>

      {/* Front leg (dark stocking + bright crimson shoe — negative SVG deg swings leg forward/right!) */}
      <g transform={`translate(7, -38) rotate(${(-legSpread * 1.05).toFixed(1)})`}>
        <path d="M -3 0 L -2 34 L 2.6 34 L 3 0 Z" fill={PALETTE.stockings} />
        <path
          d="M -3 32.5 C -3 37.5, 11 39, 14 36 C 14.5 33.6, 7 32.8, 2.8 31.8 Z"
          fill={PALETTE.shoesRed}
          stroke={PALETTE.inkLine}
          strokeWidth="0.75"
        />
      </g>

      {/* Upper body swaying slightly into the breeze */}
      <g transform={`translate(0, -38) rotate(${bodyLeanDeg.toFixed(2)})`}>
        {/* Back arm (balances slightly behind as she leans forward & reaches up) */}
        <g transform={`translate(-6, -84) rotate(${leftArmDeg.toFixed(1)})`}>
          <path
            d="M -5 0 C -6 14, -7 28, -5.5 40 L 2 40 C 3 27, 4 13, 3.5 0 Z"
            fill={PALETTE.coatShadow}
            stroke={PALETTE.inkLine}
            strokeWidth="0.9"
          />
          {/* Small warm cuff + hand */}
          <ellipse cx="-1.5" cy="43" rx="3.4" ry="4.5" fill={PALETTE.skinShadow} />
        </g>

        {/* Flowing pleated skirt peek beneath coat hem */}
        <path
          d={`M ${hemBackX + 5} -12 Q -4 4 ${hemFrontX - 4} -8 L ${hemFrontX - 6} 2 Q -8 9 ${hemBackX + 2} 1 Z`}
          fill="#BA5E1E"
          stroke={PALETTE.inkLine}
          strokeWidth="0.85"
        />

        {/* Billowing ochre-amber A-line wool coat */}
        <path
          d={`M -11 -96
             C -16 -74, ${waistBackX} -46, ${hemBackX} -6
             Q ${(-billow * 0.48).toFixed(1)} 2 ${hemFrontX} -10
             C 22 -42, 16 -72, 11 -96 Z`}
          fill="url(#coatGrad)"
          stroke={PALETTE.inkLine}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Sculpted drapery fold shadows rippling inside the coat */}
        <path
          d={`M -6 -90 C -9 -62, ${waistBackX + 4} -36, ${hemBackX + 12} -5`}
          fill="none"
          stroke={PALETTE.coatDeep}
          strokeWidth="1.8"
          opacity="0.48"
        />
        <path
          d={`M 3 -88 C 6 -62, 11 -36, ${hemFrontX - 8} -8`}
          fill="none"
          stroke={PALETTE.coatHighlight}
          strokeWidth="2.0"
          opacity="0.55"
        />
        <path
          d={`M -10 -54 Q -2 -51 12 -55`}
          fill="none"
          stroke={PALETTE.coatDeep}
          strokeWidth="2.2"
          opacity="0.62"
          strokeLinecap="round"
        />

        {/* Soft S-curve fluttering scarf tail drifting naturally in the breeze */}
        <path
          d={`M -9 -94 C ${-18 - billow * 0.35} ${-86 + hairFlutter * 0.3}, ${-28 - billow * 0.65} ${-76 + hairFlutter * 0.55}, ${-34 - billow * 0.85} ${-66 + hairFlutter * 0.7} C ${-25 - billow * 0.7} ${-71 + hairFlutter * 0.45}, ${-15 - billow * 0.25} ${-80 + hairFlutter * 0.2}, -6 -88 Z`}
          fill="#C2471F"
          stroke={PALETTE.inkLine}
          strokeWidth="0.75"
        />
        <path
          d="M -11 -95 Q 0 -89 12 -96 L 10 -86 Q -2 -82 -12 -88 Z"
          fill={PALETTE.coatShadow}
          stroke={PALETTE.inkLine}
          strokeWidth="0.95"
        />

        {/* Front right arm gracefully raised upward-right to catch autumn leaves */}
        <g transform={`translate(8, -86) rotate(${rightArmDeg.toFixed(1)})`}>
          {/* Coat sleeve */}
          <path
            d="M -4 -4 C 12 -6.5, 28 -5.5, 42 -3.5 L 42 5 C 28 7, 12 7.5, -4 6 Z"
            fill={PALETTE.coatHighlight}
            stroke={PALETTE.inkLine}
            strokeWidth="1.1"
          />
          <path
            d="M 4 3.5 C 18 4.8, 30 4.5, 41 2.8"
            fill="none"
            stroke={PALETTE.coatShadow}
            strokeWidth="1.4"
            opacity="0.6"
          />
          {/* Cuff band */}
          <rect x="38" y="-3.8" width="5.5" height="9" rx="1.2" fill={PALETTE.coatMid} stroke={PALETTE.inkLine} strokeWidth="0.7" />
          {/* Delicate open reaching hand */}
          <path
            d="M 43 -2 C 48 -4, 52 -3.5, 55 -1.8 C 52 0.2, 54 1.2, 52.5 2.4 C 50 3.5, 46 3.5, 43 2.5 Z"
            fill={PALETTE.skinWarm}
            stroke={PALETTE.inkLine}
            strokeWidth="0.7"
          />
        </g>

        {/* Neck & upward-tilted profile head */}
        <g transform={`translate(1, -100) rotate(${headTiltDeg.toFixed(1)})`}>
          {/* Neck */}
          <rect x="-4" y="-8" width="8" height="11" fill={PALETTE.skinShadow} />
          {/* Profile face silhouette facing right */}
          <path
            d="M -5 -22 C 6 -23, 12 -16, 12 -10 L 14 -7.5 L 11.5 -5.8 C 11.2 -2.5, 8.5 0, 2 0 C -4 0, -7 -6, -7 -13 Z"
            fill={PALETTE.skinWarm}
            stroke={PALETTE.inkLine}
            strokeWidth="0.9"
          />
          {/* Subtle rosy cheek & calm eye */}
          <circle cx="7.5" cy="-10.5" r="2.1" fill="#D97C5E" opacity="0.38" />
          <path d="M 6.5 -14 Q 8.2 -15 9.8 -13.8" fill="none" stroke={PALETTE.hairDark} strokeWidth="1.1" strokeLinecap="round" />

          {/* Chestnut hair bob + soft bun */}
          <path
            d="M -12 -15 C -14 -26, 2 -30, 10 -22 C 12 -19, 10 -15, 7 -15 C 3 -14, 1 -10, 0 -4 C -4 -2, -10 -5, -12 -15 Z"
            fill={PALETTE.hairDark}
            stroke={PALETTE.inkLine}
            strokeWidth="0.9"
          />
          {/* Hair highlight sheen */}
          <path
            d="M -6 -22 Q 1 -26 7 -20"
            fill="none"
            stroke={PALETTE.hairHighlight}
            strokeWidth="2.0"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Rear hair bun fluttering in the breeze */}
          <ellipse cx="-14" cy="-14" rx="6.2" ry="5.5" fill={PALETTE.hairDark} stroke={PALETTE.inkLine} strokeWidth="0.8" />
          <path
            d={`M -16 -12 Q ${-24 - billow * 0.35} ${-10 + hairFlutter * 0.6} ${-28 - billow * 0.55} ${-5 + hairFlutter * 0.9}`}
            fill="none"
            stroke={PALETTE.hairDark}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity={0.75 + reachFactor * 0.15}
          />
        </g>
      </g>
    </g>
  );
}
