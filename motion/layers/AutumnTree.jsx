import React, { useMemo } from "react";
import { PALETTE, pickAutumnLeafColor } from "../palette.js";
import { createRng } from "../random.js";

/**
 * Generates an organic tapered autumn leaf path (4 distinct painterly silhouettes).
 */
export function getLeafPath(shapeIdx) {
  switch (shapeIdx % 4) {
    case 0:
      // Tapered painterly almond / willow-like autumn leaf
      return "M 0 -10 C 5.5 -6, 6.2 3, 0 11 C -6.2 3, -5.5 -6, 0 -10 Z";
    case 1:
      // Curved fluttering petal blade
      return "M -1 -11 C 6.5 -6.5, 7 2, 1.2 10.5 C -3 7, -6.8 1, -1 -11 Z";
    case 2:
      // Broad ginkgo / autumn fan leaf
      return "M 0 10 L -1.2 4 C -8 1, -9 -6.5, -2 -9.5 C 0 -7.5, 1.5 -10, 4.5 -8.8 C 9 -5.5, 7.8 2, 1.2 4.5 Z";
    default:
      // Lobed miniature maple silhouette
      return "M 0 -11 L 2.4 -5.5 L 7.5 -6.8 L 4.8 -1 L 8.5 2.5 L 2.6 3.8 L 0.8 10 L -0.8 10 L -2.6 3.8 L -8.5 2.5 L -4.8 -1 L -7.5 -6.8 L -2.4 -5.5 Z";
  }
}

/**
 * Gnarly twisting espresso-umber trunk hugging left of doorway, arching over bricks,
 * multi-layered lush wind-swept canopy of ~760 painterly autumn leaves,
 * dynamic wall cast shadow, and layered fallen leaf mound at the base.
 */
export function AutumnTree({ timeSec, windIntensity, seed = 20261230 }) {
  const canopyLeaves = useMemo(() => {
    const rng = createRng(seed + 505);
    const leaves = [];
    const total = 760;

    for (let i = 0; i < total; i++) {
      let cx, cy;
      let forceHeat = null;

      if (i < 220) {
        // Dense lower-left deep crimson & scarlet heart hugging the arching limb above the bricks
        const angle = rng() * Math.PI * 2;
        const rx = 148 * Math.sqrt(rng());
        const ry = 108 * Math.sqrt(rng());
        cx = 264 + Math.cos(angle) * rx;
        cy = 342 + Math.sin(angle) * ry;
        if (cx < 260 && cy > 320) forceHeat = 0.08 + rng() * 0.28;
      } else if (i < 530) {
        // Lush sweeping scarlet -> burnt orange -> tangerine body curving across & upward-right
        const t = rng();
        const spineX = 205 + t * 365;
        const spineY = 305 - Math.pow(t, 0.72) * 165 - Math.sin(t * Math.PI) * 32;
        const spreadY = (1 - t * 0.32) * 162 * (rng() - 0.5);
        const spreadX = (rng() - 0.5) * 108;
        cx = spineX + spreadX;
        cy = spineY + spreadY;
      } else if (i < 670) {
        // Upper cresting golden-amber wind plume flaring up-right
        const t = rng();
        const spineX = 305 + t * 335;
        const spineY = 235 - Math.pow(t, 0.65) * 108 + Math.sin(t * Math.PI * 1.1) * 18;
        cx = spineX + (rng() - 0.5) * 110;
        cy = spineY + (rng() - 0.5) * 124;
        forceHeat = 0.52 + t * 0.44;
      } else {
        // Feathered bright orange & sunlit marigold tips peeling off the right canopy edge
        const t = rng();
        cx = 470 + t * 270 + (rng() - 0.5) * 55;
        cy = 96 + t * 265 + (rng() - 0.5) * 105;
        forceHeat = 0.48 + rng() * 0.52;
      }

      const heat =
        forceHeat !== null
          ? forceHeat
          : Math.max(0, Math.min(1, ((cx - 175) / 425) * 0.7 + ((400 - cy) / 310) * 0.42));

      const edgeDist = Math.max(0, (cx - 505) / 235);
      const isFeather = i >= 670;
      const scale = isFeather
        ? (0.58 + rng() * 0.85) * (1 - edgeDist * 0.25)
        : (1.05 + rng() * 1.55) * (1 - edgeDist * 0.35);

      const distFromTrunk = Math.max(0, Math.min(1.1, (cx - 165) / 520));
      const baseRot = 52 + (rng() - 0.5) * 64 + distFromTrunk * 24;

      leaves.push({
        id: i,
        cx,
        cy,
        scale,
        rot: baseRot,
        color: pickAutumnLeafColor(heat, rng),
        shape: Math.floor(rng() * 4),
        opacity: isFeather ? 0.80 + rng() * 0.2 : 0.93 + rng() * 0.07,
        layer: heat < 0.32 ? 0 : heat < 0.62 ? 1 : 2,
        distFromTrunk,
        phase: rng() * Math.PI * 2,
        freq: 2.1 + rng() * 2.2,
        amp: (2.8 + rng() * 6.8) * (0.3 + distFromTrunk * 1.2),
      });
    }

    return leaves.sort((a, b) => a.layer - b.layer || a.cy - b.cy);
  }, [seed]);

  // Ground pile of fallen leaves pooled snugly around the tree base & left pilaster
  const fallenPile = useMemo(() => {
    const rng = createRng(seed + 606);
    const items = [];
    for (let i = 0; i < 96; i++) {
      const spread = (rng() - 0.5) * 2;
      const cx = 214 + spread * 134 + (rng() - 0.5) * 24;
      const moundHeight = Math.exp(-Math.pow((cx - 216) / 92, 2)) * 30;
      const cy = 1003 - rng() * moundHeight + (rng() - 0.5) * 3;
      const heat = 0.1 + rng() * 0.82;
      items.push({
        id: i,
        cx,
        cy,
        rx: 5.5 + rng() * 9.5,
        ry: 2.5 + rng() * 3.8,
        rot: -28 + rng() * 56,
        color: pickAutumnLeafColor(heat, rng),
        opacity: 0.9 + rng() * 0.1,
      });
    }
    return items.sort((a, b) => a.cy - b.cy);
  }, [seed]);

  const canopyBend = windIntensity * 14 + Math.sin(timeSec * 1.9) * (5 + windIntensity * 6);
  const shadowSwayX = -20 + canopyBend * 0.55;
  const shadowSwayY = 18 + Math.cos(timeSec * 1.5) * 4;

  return (
    <g>
      <defs>
        <linearGradient id="barkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={PALETTE.barkDeep} />
          <stop offset="38%" stopColor={PALETTE.barkMid} />
          <stop offset="76%" stopColor={PALETTE.barkLight} />
          <stop offset="100%" stopColor={PALETTE.barkDeep} />
        </linearGradient>
        <filter id="canopyWallShadowBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Dynamic soft shadow cast by trunk & wind-blown canopy onto cream plaster & brick */}
      <g filter="url(#canopyWallShadowBlur)" opacity="0.24" transform={`translate(${shadowSwayX}, ${shadowSwayY})`}>
        <path
          d="M 188 1005 C 194 900, 146 790, 146 665 C 146 530, 198 442, 265 408 C 350 365, 455 340, 520 315 L 495 270 C 410 295, 315 335, 232 390 C 160 442, 118 545, 122 668 C 126 795, 168 905, 162 1005 Z"
          fill="#4A3A2C"
        />
        <ellipse cx="328" cy="306" rx="205" ry="138" transform="rotate(-14 328 306)" fill="#523E2D" />
        <ellipse cx="485" cy="215" rx="165" ry="96" transform="rotate(-20 485 215)" fill="#5E4835" />
      </g>

      {/* Gnarled winding tree trunk hugging left side of doorway & arching over exposed bricks */}
      <g>
        <path
          d="M 244 1006
             C 242 965, 238 920, 226 868
             C 210 798, 174 725, 164 635
             C 155 548, 178 468, 228 424
             C 278 380, 354 366, 428 342
             C 356 382, 286 402, 240 448
             C 198 492, 186 558, 194 632
             C 202 710, 238 784, 254 862
             C 266 918, 266 968, 272 1006 Z"
          fill="url(#barkGrad)"
          stroke={PALETTE.inkLine}
          strokeWidth="1.2"
          transform="translate(-32, 0)"
        />

        <path
          d="M 195 995 C 194 920, 178 820, 152 708 C 136 638, 138 548, 184 468 C 218 408, 286 384, 342 365"
          fill="none"
          stroke={PALETTE.barkHighlight}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
        />

        <path
          d="M 206 965 C 204 888, 186 792, 162 688 C 148 618, 152 542, 194 474"
          fill="none"
          stroke={PALETTE.barkDeep}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.82"
        />

        {/* Expressive side twig shooting left-upward */}
        <path
          d="M 148 662 C 122 612, 102 566, 98 518 C 108 552, 128 594, 156 640 Z"
          fill={PALETTE.barkMid}
          stroke={PALETTE.inkLine}
          strokeWidth="0.9"
        />
        <path
          d="M 116 584 C 98 554, 86 528, 86 502"
          fill="none"
          stroke={PALETTE.barkDeep}
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Organic tapered limbs tucked naturally inside the canopy silhouette */}
        <path
          d={`M 218 440 Q ${315 + canopyBend * 0.22} ${382 - canopyBend * 0.08} ${412 + canopyBend * 0.4} ${344 - canopyBend * 0.16} Q ${318 + canopyBend * 0.22} ${394 - canopyBend * 0.08} 222 452 Z`}
          fill={PALETTE.barkDeep}
        />
        <path
          d={`M 235 418 Q ${310 + canopyBend * 0.25} ${350 - canopyBend * 0.1} ${386 + canopyBend * 0.42} ${296 - canopyBend * 0.18} Q ${312 + canopyBend * 0.24} ${362 - canopyBend * 0.1} 238 428 Z`}
          fill={PALETTE.barkMid}
        />
        <path
          d={`M 188 456 Q ${242 + canopyBend * 0.18} ${375 - canopyBend * 0.07} ${312 + canopyBend * 0.35} ${298 - canopyBend * 0.15} Q ${246 + canopyBend * 0.18} ${384 - canopyBend * 0.07} 195 462 Z`}
          fill={PALETTE.barkDeep}
        />
      </g>

      {/* Painterly layered autumn canopy (~760 wind-rippling leaf strokes) */}
      <g>
        {canopyLeaves.map((leaf) => {
          const lag = leaf.distFromTrunk * 1.45;
          const gustPush = canopyBend * (0.16 + Math.pow(leaf.distFromTrunk, 1.15) * 1.28);
          const flutterX = Math.sin(timeSec * leaf.freq + leaf.phase - lag) * leaf.amp * (0.65 + windIntensity * 0.65);
          const flutterY = Math.cos(timeSec * leaf.freq * 0.85 + leaf.phase) * leaf.amp * 0.42;
          const rotOsc = Math.sin(timeSec * (leaf.freq * 0.9) + leaf.phase) * (5 + windIntensity * 12 * leaf.distFromTrunk);

          const x = leaf.cx + gustPush + flutterX;
          const y = leaf.cy + flutterY - gustPush * 0.12;
          const rot = leaf.rot + rotOsc;

          return (
            <path
              key={leaf.id}
              d={getLeafPath(leaf.shape)}
              fill={leaf.color}
              opacity={leaf.opacity}
              transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${leaf.scale.toFixed(2)})`}
            />
          );
        })}
      </g>

      {/* Fallen leaf mound around tree root */}
      <g>
        {fallenPile.map((f) => (
          <ellipse
            key={f.id}
            cx={f.cx}
            cy={f.cy}
            rx={f.rx}
            ry={f.ry}
            transform={`rotate(${f.rot} ${f.cx} ${f.cy})`}
            fill={f.color}
            opacity={f.opacity}
          />
        ))}
      </g>
    </g>
  );
}
