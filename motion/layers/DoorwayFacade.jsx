import React, { useMemo } from "react";
import { PALETTE } from "../palette.js";
import { createRng } from "../random.js";

/**
 * Hand-inked classical shopfront doorway, exposed cream brick patch above cornice,
 * honey-teak wooden door + window with art poster collage, stone step & sidewalk stage.
 * Anchored left-of-center to leave sweeping negative space across the cream wall.
 */
export function DoorwayFacade({ seed = 20261230, timeSec = 0, windIntensity = 0.5 }) {
  // Hand-jittered exposed brick courses tucked right beneath the arching tree branch
  const bricks = useMemo(() => {
    const rng = createRng(seed + 303);
    const rows = [
      { y: 408, h: 16, cols: [338, 368, 396, 428] },
      { y: 425, h: 17, cols: [314, 344, 376, 408, 440] },
      { y: 443, h: 17, cols: [298, 326, 358, 392, 426, 462] },
      { y: 461, h: 17, cols: [282, 310, 342, 374, 408, 442, 476] },
      { y: 479, h: 18, cols: [272, 304, 336, 370, 402, 434, 468, 496] },
      { y: 498, h: 17, cols: [262, 294, 326, 360, 394, 428, 462, 494] },
      { y: 516, h: 18, cols: [268, 300, 334, 368, 400, 434, 468, 502] },
      { y: 535, h: 16, cols: [264, 298, 330, 362, 396, 430, 464, 496] },
    ];
    const items = [];
    rows.forEach((row, rIdx) => {
      for (let i = 0; i < row.cols.length - 1; i++) {
        // Skip a few edge bricks so plaster bleeds naturally over masonry
        if ((i === 0 || i === row.cols.length - 2) && rng() < 0.28 && rIdx < 3) continue;
        const x = row.cols[i] + (rng() - 0.5) * 1.5;
        const w = row.cols[i + 1] - row.cols[i] - 2.2;
        const y = row.y + (rng() - 0.5) * 1.0;
        const h = row.h - 2.0;
        const fill = PALETTE.brickBase[Math.floor(rng() * PALETTE.brickBase.length)];
        const shade = 0.08 + rng() * 0.14;
        const crack = rng() < 0.24;
        items.push({ id: `${rIdx}-${i}`, x, y, w, h, fill, shade, crack });
      }
    });
    return items;
  }, [seed]);

  // Miniature framed prints / posters displayed inside the left shopfront window
  const posters = useMemo(() => {
    const rng = createRng(seed + 404);
    const items = [];
    const cols = 4;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const w = 16 + rng() * 5.5;
        const h = 15 + rng() * 9.5;
        const px = 285 + c * 22.5 + (rng() - 0.5) * 2.5;
        const py = 838 + r * 22 + (rng() - 0.5) * 2.5;
        if (px + w > 376 || py + h > 948) continue;
        items.push({
          id: `p-${r}-${c}`,
          x: px,
          y: py,
          w,
          h,
          bg: PALETTE.posterBg[Math.floor(rng() * PALETTE.posterBg.length)],
          rot: (rng() - 0.5) * 3.2,
          hasBlock: rng() > 0.35,
        });
      }
    }
    return items;
  }, [seed]);

  // Subtle shifting canopy shadow dipping across top of exposed brick
  const shadowDrift = Math.sin(timeSec * 1.8) * (4 + windIntensity * 6);

  return (
    <g>
      <defs>
        <linearGradient id="woodVertical" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={PALETTE.woodDark} />
          <stop offset="28%" stopColor={PALETTE.woodLight} />
          <stop offset="62%" stopColor={PALETTE.woodMid} />
          <stop offset="100%" stopColor={PALETTE.woodDeep} />
        </linearGradient>

        <linearGradient id="woodHorizontal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.woodLight} />
          <stop offset="55%" stopColor={PALETTE.woodMid} />
          <stop offset="100%" stopColor={PALETTE.woodDark} />
        </linearGradient>

        <linearGradient id="glassReflect" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.glassWarm} stopOpacity="0.92" />
          <stop offset="28%" stopColor="#3B454C" stopOpacity="0.96" />
          <stop offset="68%" stopColor={PALETTE.glassDeep} stopOpacity="0.98" />
          <stop offset="100%" stopColor="#1B1F23" stopOpacity="1" />
        </linearGradient>

        <linearGradient id="trimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.trimLight} />
          <stop offset="60%" stopColor={PALETTE.trimMid} />
          <stop offset="100%" stopColor={PALETTE.trimShadow} />
        </linearGradient>

        <linearGradient id="doorwayCastShadow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A3D30" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#4A3D30" stopOpacity="0" />
        </linearGradient>

        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Soft cast shadow behind facade edge onto cream plaster */}
      <polygon
        points="232,554 538,554 548,1005 224,1005"
        fill="#534436"
        opacity="0.16"
        transform="translate(-14, 6)"
        filter="url(#softShadow)"
      />

      {/* Sidewalk stage slab (extends rightward under the girl) */}
      <g>
        {/* Slab drop shadow */}
        <polygon points="108,1022 908,1022 894,1034 102,1034" fill="#635545" opacity="0.28" />
        {/* Top ledge */}
        <polygon
          points="126,1004 892,1004 904,1010 112,1010"
          fill={PALETTE.sidewalkTop}
          stroke={PALETTE.inkSoft}
          strokeWidth="1.2"
        />
        {/* Front vertical stone face */}
        <rect
          x="112"
          y="1010"
          width="792"
          height="13"
          fill={PALETTE.sidewalkEdge}
          stroke={PALETTE.inkLine}
          strokeWidth="1.25"
        />
        {/* Subtle stone paving joints */}
        {[240, 385, 535, 675, 795].map((jx) => (
          <line
            key={jx}
            x1={jx}
            y1={1004}
            x2={jx - 3}
            y2={1023}
            stroke={PALETTE.inkSoft}
            strokeWidth="1"
            opacity="0.55"
          />
        ))}
      </g>

      {/* Exposed cream brick patch above classical doorway cornice */}
      <g>
        {bricks.map((b) => (
          <g key={b.id}>
            {/* Recessed mortar shadow */}
            <rect x={b.x + 0.8} y={b.y + 1.2} width={b.w} height={b.h} rx="1" fill={PALETTE.brickMortar} opacity="0.72" />
            {/* Individual textured brick */}
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="1.2"
              fill={b.fill}
              stroke={PALETTE.inkSoft}
              strokeWidth="0.72"
            />
            {/* Sunlit top bevel */}
            <line
              x1={b.x + 1.2}
              y1={b.y + 1.1}
              x2={b.x + b.w - 1.2}
              y2={b.y + 1.1}
              stroke="#F3EDE0"
              strokeWidth="0.85"
              opacity="0.65"
            />
            {/* Shadow under brick */}
            <rect x={b.x} y={b.y + b.h - 2.6} width={b.w} height={2.6} fill="#6E5F4E" opacity={b.shade} />
            {b.crack && (
              <path
                d={`M ${b.x + b.w * 0.35} ${b.y + 2} l 2 5 l -3 4`}
                stroke={PALETTE.inkSoft}
                strokeWidth="0.7"
                fill="none"
                opacity="0.6"
              />
            )}
          </g>
        ))}

        {/* Soft cast shadow from tree canopy curving down onto upper bricks */}
        <path
          d={`M 255 398 Q 355 ${416 + shadowDrift * 0.35} 484 ${432 + shadowDrift * 0.25} L 490 486 Q 372 ${494 + shadowDrift * 0.3} 258 522 Z`}
          fill="#3E2D1F"
          opacity="0.28"
          filter="url(#softShadow)"
        />
      </g>

      {/* Main classical stone surround & pilasters */}
      <g>
        {/* Outer frame body */}
        <rect
          x="246"
          y="610"
          width="282"
          height="394"
          fill="url(#trimGrad)"
          stroke={PALETTE.inkLine}
          strokeWidth="1.5"
        />

        {/* Deep doorway recess background */}
        <rect x="268" y="656" width="238" height="348" fill="#5A4B3C" />

        {/* Left pilaster */}
        <rect x="249" y="618" width="21" height="386" fill="#DDD2BE" stroke={PALETTE.inkLine} strokeWidth="1.2" />
        <line x1="255" y1="628" x2="255" y2="994" stroke={PALETTE.trimShadow} strokeWidth="1.2" />
        <line x1="263" y1="628" x2="263" y2="994" stroke="#F0E8DA" strokeWidth="1.0" opacity="0.7" />

        {/* Center dividing mullion pilaster */}
        <rect x="386" y="622" width="18" height="382" fill="#E1D6C3" stroke={PALETTE.inkLine} strokeWidth="1.2" />
        <line x1="392" y1="632" x2="392" y2="994" stroke={PALETTE.trimShadow} strokeWidth="1.1" />
        <line x1="399" y1="632" x2="399" y2="994" stroke="#F2EADC" strokeWidth="1.0" opacity="0.75" />

        {/* Right pilaster */}
        <rect x="506" y="618" width="20" height="386" fill="#D5C7B2" stroke={PALETTE.inkLine} strokeWidth="1.2" />
        <line x1="513" y1="628" x2="513" y2="994" stroke={PALETTE.trimShadow} strokeWidth="1.2" />

        {/* Molded classical cornice & frieze */}
        {/* Shadow beneath cornice */}
        <rect x="239" y="608" width="296" height="10" fill="#5E4E3E" opacity="0.28" />
        {/* Lower architrave band */}
        <rect x="242" y="596" width="290" height="14" fill="#CFC1AC" stroke={PALETTE.inkLine} strokeWidth="1.3" />
        {/* Frieze band */}
        <rect x="246" y="566" width="282" height="30" fill="#DFD4C0" stroke={PALETTE.inkLine} strokeWidth="1.3" />
        {/* Decorative dentils */}
        {Array.from({ length: 17 }).map((_, i) => (
          <rect
            key={i}
            x={252 + i * 16.4}
            y={567}
            width={9}
            height={6}
            fill="#C7B7A0"
            stroke={PALETTE.inkSoft}
            strokeWidth="0.65"
          />
        ))}
        {/* Top projecting cornice ledge */}
        <rect x="232" y="550" width="310" height="17" fill="#E6DCCB" stroke={PALETTE.inkLine} strokeWidth="1.4" />
        <line x1="234" y1="556" x2="540" y2="556" stroke="#F4EEE3" strokeWidth="1.4" opacity="0.85" />
        <line x1="234" y1="562" x2="540" y2="562" stroke="#9B8B76" strokeWidth="1.1" opacity="0.8" />

        {/* Left shopfront sill */}
        <rect x="266" y="958" width="122" height="10" fill="#D4C7B3" stroke={PALETTE.inkLine} strokeWidth="1.1" />
        <rect x="270" y="968" width="116" height="36" fill="#C9BAA4" stroke={PALETTE.inkLine} strokeWidth="1.1" />
      </g>

      {/* Left Shopfront Window: honey-teak frame + dark slate glass + miniature gallery posters */}
      <g>
        {/* Outer wood frame */}
        <rect
          x="270"
          y="658"
          width="116"
          height="300"
          fill="url(#woodVertical)"
          stroke={PALETTE.inkLine}
          strokeWidth="1.35"
        />
        {/* Glass pane */}
        <rect x="281" y="672" width="94" height="275" fill="url(#glassReflect)" stroke={PALETTE.woodDeep} strokeWidth="1.3" />

        {/* Upper glass autumn warm reflection */}
        <path d="M 281 672 L 375 672 L 375 745 Q 328 765 281 730 Z" fill="#C66622" opacity="0.42" />
        <path d="M 281 672 L 355 672 L 281 785 Z" fill="#F2AA44" opacity="0.16" />

        {/* Miniature gallery prints & framed art cards visible inside lower window */}
        <g clipPath="url(#windowClip)">
          <defs>
            <clipPath id="windowClip">
              <rect x="282" y="832" width="92" height="114" />
            </clipPath>
          </defs>
          <rect x="282" y="832" width="92" height="114" fill="#323537" opacity="0.88" />
          {posters.map((p) => (
            <g key={p.id} transform={`rotate(${p.rot} ${p.x + p.w / 2} ${p.y + p.h / 2})`}>
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                fill={p.bg}
                stroke={PALETTE.posterInk}
                strokeWidth="0.95"
              />
              {p.hasBlock && (
                <rect
                  x={p.x + 2.4}
                  y={p.y + 2.4}
                  width={Math.max(3, p.w - 4.8)}
                  height={Math.max(3, p.h * 0.56)}
                  fill={PALETTE.posterInk}
                  opacity="0.72"
                />
              )}
            </g>
          ))}
        </g>

        {/* Diagonal glass sheen streak */}
        <polygon points="282,810 375,708 375,738 282,842" fill="#E8EEF2" opacity="0.11" />
        <polygon points="282,872 375,770 375,782 282,884" fill="#F5D7AA" opacity="0.09" />

        {/* Transom horizontal bar */}
        <rect x="275" y="758" width="106" height="8" fill="url(#woodHorizontal)" stroke={PALETTE.inkLine} strokeWidth="1" />
      </g>

      {/* Right Paneled Wooden Door */}
      <g>
        {/* Outer wood frame */}
        <rect
          x="404"
          y="658"
          width="102"
          height="346"
          fill="url(#woodVertical)"
          stroke={PALETTE.inkLine}
          strokeWidth="1.35"
        />
        {/* Inner door leaf */}
        <rect x="415" y="669" width="80" height="328" fill="url(#woodVertical)" stroke={PALETTE.woodDeep} strokeWidth="1.2" />

        {/* Upper transom glass window */}
        <rect x="424" y="680" width="62" height="58" fill="url(#glassReflect)" stroke={PALETTE.woodDeep} strokeWidth="1.3" />
        <path d="M 424 680 L 486 680 L 486 716 Q 452 726 424 704 Z" fill="#D27228" opacity="0.34" />

        {/* Main tall door glass panel */}
        <rect x="424" y="754" width="62" height="152" fill="url(#glassReflect)" stroke={PALETTE.woodDeep} strokeWidth="1.3" />
        <path d="M 424 754 L 486 754 L 486 802 Q 448 825 424 795 Z" fill="#C46A28" opacity="0.28" />
        <polygon points="424,872 486,784 486,804 424,892" fill="#DCE5EC" opacity="0.11" />
        <polygon points="424,904 486,826 486,834 424,906" fill="#F2CAA0" opacity="0.08" />

        {/* Recessed lower wooden kickpanel */}
        <rect x="424" y="920" width="62" height="62" fill="#8C4315" stroke={PALETTE.woodDeep} strokeWidth="1.2" />
        <rect x="430" y="926" width="50" height="50" fill="#9E501B" stroke="#622B0B" strokeWidth="1.0" />
        <line x1="431" y1="927" x2="479" y2="927" stroke="#D38A42" strokeWidth="1" opacity="0.65" />

        {/* Subtle warm brass door handle */}
        <rect x="418" y="885" width="4" height="14" rx="1.5" fill={PALETTE.brass} stroke={PALETTE.inkLine} strokeWidth="0.6" />
        <circle cx="420" cy="889" r="2.2" fill="#EBD08A" />

        {/* Doorway horizontal shadow inside sill */}
        <rect x="404" y="658" width="16" height="346" fill="url(#doorwayCastShadow)" />

        {/* Stone threshold step */}
        <rect
          x="398"
          y="990"
          width="112"
          height="14"
          fill={PALETTE.stepTop}
          stroke={PALETTE.inkLine}
          strokeWidth="1.2"
        />
        <rect
          x="394"
          y="999"
          width="120"
          height="8"
          fill={PALETTE.stepFront}
          stroke={PALETTE.inkLine}
          strokeWidth="1.15"
        />
      </g>
    </g>
  );
}
