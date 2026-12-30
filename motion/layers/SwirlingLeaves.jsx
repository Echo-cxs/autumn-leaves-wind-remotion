import React, { useMemo } from "react";
import { getLeafPath } from "./AutumnTree.jsx";
import { pickAutumnLeafColor } from "../palette.js";
import { createRng } from "../random.js";
import { getCumulativeWindShift } from "../timeline.js";

function wrap(val, min, span) {
  return min + (((val - min) % span) + span) % span;
}

/**
 * Three depth-of-field layers of pseudo-3D tumbling autumn leaves:
 *   - "wall": dense crisp mid-far stream hugging the plaster wall with soft drop shadows!
 *   - "hero": vibrant mid-ground ribbons sweeping across the doorway & girl's raised hand
 *   - "foreground": large out-of-focus bokeh leaves streaking across the lens during gusts
 */
export function SwirlingLeaves({
  layer = "wall",
  timeSec,
  durationSec = 12,
  windStrength = 1.0,
  leafDensity = 1.0,
  seed = 20261230,
}) {
  const specs = useMemo(() => {
    const seedOffset = layer === "wall" ? 707 : layer === "hero" ? 808 : 909;
    const rng = createRng(seed + seedOffset);
    const baseCount = layer === "wall" ? 185 : layer === "hero" ? 88 : 24;
    const count = Math.max(8, Math.round(baseCount * leafDensity));

    return Array.from({ length: count }, (_, i) => {
      const heat =
        layer === "wall"
          ? 0.08 + rng() * 0.88
          : layer === "hero"
          ? 0.06 + rng() * 0.84
          : 0.1 + rng() * 0.74;

      // Concentrate leaves into the sweeping diagonal canopy -> right-corner wind river
      const streamBand = rng();
      let startX, startY;
      if (layer === "wall") {
        if (streamBand < 0.76) {
          // Main dense plume bursting from upper-right canopy across sunlit wall
          const t = rng();
          startX = 340 + t * 820 + (rng() - 0.5) * 220;
          startY = 65 + t * 490 + (rng() - 0.5) * 260;
        } else {
          // Secondary lower eddy drifting past doorway & above girl's raised hand
          startX = rng() * 1180 - 80;
          startY = 520 + rng() * 480;
        }
      } else if (layer === "hero") {
        if (streamBand < 0.62) {
          const t = rng();
          startX = 280 + t * 900 + (rng() - 0.5) * 200;
          startY = 90 + t * 620 + (rng() - 0.5) * 250;
        } else {
          startX = rng() * 1240 - 100;
          startY = 540 + rng() * 460;
        }
      } else {
        startX = rng() * 1240 - 100;
        startY = 30 + rng() * 1020;
      }

      const baseScale =
        layer === "wall"
          ? 0.48 + rng() * 0.72
          : layer === "hero"
          ? 0.92 + rng() * 1.15
          : 2.3 + rng() * 3.1;

      const speedX =
        layer === "wall"
          ? 95 + rng() * 115
          : layer === "hero"
          ? 145 + rng() * 165
          : 280 + rng() * 320;

      const driftY =
        layer === "wall"
          ? 24 + rng() * 52
          : layer === "hero"
          ? 34 + rng() * 68
          : 55 + rng() * 115;

      return {
        id: i,
        startX,
        startY,
        scale: baseScale,
        speedX,
        driftY,
        swirlAmpX: (layer === "foreground" ? 36 : 22) + rng() * 42,
        swirlAmpY: (layer === "foreground" ? 48 : 26) + rng() * 56,
        swirlFreq: 0.85 + rng() * 1.45,
        spinSpeed: (rng() > 0.5 ? 1 : -1) * (58 + rng() * 165),
        tumbleSpeed: 1.8 + rng() * 3.6,
        phase: rng() * Math.PI * 2,
        color: pickAutumnLeafColor(heat, rng),
        shape: Math.floor(rng() * 4),
        opacity:
          layer === "wall"
            ? 0.78 + rng() * 0.2
            : layer === "hero"
            ? 0.88 + rng() * 0.12
            : 0.56 + rng() * 0.28,
        blurBucket: layer === "foreground" ? (i % 3 === 0 ? "bokehHeavy" : "bokehSoft") : null,
      };
    });
  }, [layer, leafDensity, seed]);

  const windShift = getCumulativeWindShift(timeSec, windStrength, durationSec);

  return (
    <g>
      {layer === "foreground" && (
        <defs>
          <filter id="bokehSoft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.8" />
          </filter>
          <filter id="bokehHeavy" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7.5" />
          </filter>
        </defs>
      )}

      {specs.map((leaf) => {
        // Horizontal wrap across wider margin so leaves enter & exit seamlessly
        const rawX =
          leaf.startX +
          windShift * leaf.speedX +
          Math.sin(timeSec * leaf.swirlFreq + leaf.phase) * leaf.swirlAmpX;
        const x = wrap(rawX, -140, 1360);

        // Gently descend with rising thermal curls matching swirling autumn breeze
        const rawY =
          leaf.startY +
          windShift * leaf.driftY +
          Math.sin(timeSec * leaf.swirlFreq * 0.82 + leaf.phase * 1.3) * leaf.swirlAmpY -
          Math.sin((x / 1080) * Math.PI) * (layer === "wall" ? 36 : 24);
        const y = wrap(rawY, -110, 1280);

        // Pseudo-3D fluttering tumble
        const angle = leaf.phase * 57 + timeSec * leaf.spinSpeed;
        const tumble = Math.cos(timeSec * leaf.tumbleSpeed + leaf.phase);
        const scaleX = leaf.scale * (0.28 + 0.72 * Math.abs(tumble));
        const scaleY = leaf.scale * (0.76 + 0.24 * Math.sin(timeSec * leaf.tumbleSpeed * 0.7 + leaf.phase));

        const filterAttr = leaf.blurBucket ? `url(#${leaf.blurBucket})` : undefined;

        return (
          <g key={leaf.id} filter={filterAttr}>
            {/* Tactile soft drop shadow cast onto the cream plaster wall behind mid-far leaves */}
            {layer === "wall" && (
              <path
                d={getLeafPath(leaf.shape)}
                fill="#5E4C3B"
                opacity={leaf.opacity * 0.19}
                transform={`translate(${(x - 10).toFixed(1)}, ${(y + 13).toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${(scaleX * 0.92).toFixed(2)}, ${(scaleY * 0.92).toFixed(2)})`}
              />
            )}

            <path
              d={getLeafPath(leaf.shape)}
              fill={leaf.color}
              opacity={leaf.opacity}
              transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scaleX.toFixed(2)}, ${scaleY.toFixed(2)})`}
            />

            {/* Tiny sunlit central vein glint on crisp hero leaves */}
            {layer === "hero" && leaf.scale > 1.35 && Math.abs(tumble) > 0.55 && (
              <line
                x1="0"
                y1="-6.5"
                x2="0"
                y2="6.5"
                stroke="#FDE6A2"
                strokeWidth="0.65"
                opacity="0.45"
                transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scaleX.toFixed(2)}, ${scaleY.toFixed(2)})`}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}
