import React, { useMemo } from "react";
import { PALETTE } from "../palette.js";
import { createRng } from "../random.js";

/**
 * Sunlit cream plaster / stucco wall with impasto trowel texture,
 * subtle vertical masonry seam, warm upper-left illumination,
 * and softly drifting dappled foliage shadows from off-screen trees.
 */
export function PlasterWall({ width, height, timeSec, windIntensity, seed = 20261230 }) {
  const dapples = useMemo(() => {
    const rng = createRng(seed + 101);
    return Array.from({ length: 18 }, (_, i) => {
      const upperLeft = i < 13;
      return {
        id: i,
        cx: upperLeft ? rng() * 340 - 30 : rng() * 260 + 780,
        cy: upperLeft ? rng() * 440 - 20 : rng() * 320 - 30,
        rx: 28 + rng() * 76,
        ry: 16 + rng() * 44,
        rot: -32 + rng() * 64,
        opacity: upperLeft ? 0.08 + rng() * 0.14 : 0.04 + rng() * 0.07,
        phase: rng() * Math.PI * 2,
        speed: 0.7 + rng() * 0.7,
      };
    });
  }, [seed]);

  const smudges = useMemo(() => {
    const rng = createRng(seed + 202);
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      cx: rng() * width,
      cy: rng() * height,
      rx: 70 + rng() * 190,
      ry: 50 + rng() * 160,
      fill: rng() > 0.45 ? PALETTE.wallTopLeft : PALETTE.wallBottomRight,
      opacity: 0.14 + rng() * 0.18,
    }));
  }, [seed, width, height]);

  const swayX = Math.sin(timeSec * 1.15) * (6 + windIntensity * 9);
  const swayY = Math.cos(timeSec * 0.85) * (3 + windIntensity * 3.5);

  return (
    <g>
      <defs>
        <filter id="smudgeBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="52" />
        </filter>
        <linearGradient id="wallBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={PALETTE.wallTopLeft} />
          <stop offset="48%" stopColor={PALETTE.wallMid} />
          <stop offset="100%" stopColor={PALETTE.wallBottomRight} />
        </linearGradient>

        <radialGradient id="wallSunGlow" cx="26%" cy="22%" r="72%">
          <stop offset="0%" stopColor="#F5EFE3" stopOpacity="0.58" />
          <stop offset="55%" stopColor="#E6DBC7" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#B8A78F" stopOpacity="0.22" />
        </radialGradient>

        <linearGradient id="wallRightShade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8C7E6A" stopOpacity="0" />
          <stop offset="68%" stopColor="#8C7E6A" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#6D5F4D" stopOpacity="0.24" />
        </linearGradient>

        {/* Tactile stucco plaster bump relief using fractal noise + diffuse lighting */}
        <filter id="stuccoRelief" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.042 0.055"
            numOctaves="4"
            seed="17"
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            lightingColor="#F6EFE2"
            surfaceScale="1.9"
            azimuth="132"
            elevation="54"
            result="light"
          >
            <feDistantLight azimuth="132" elevation="54" />
          </feDiffuseLighting>
          <feComponentTransfer in="light" result="softLight">
            <feFuncR type="linear" slope="0.92" intercept="0.08" />
            <feFuncG type="linear" slope="0.90" intercept="0.08" />
            <feFuncB type="linear" slope="0.86" intercept="0.08" />
          </feComponentTransfer>
        </filter>

        {/* Fine sand / brushstroke plaster grain */}
        <filter id="plasterGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.62 0.58"
            numOctaves="2"
            seed="43"
            result="grain"
          />
          <feColorMatrix
            type="matrix"
            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0.075 0"
          />
        </filter>

        <filter id="dappleBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>

        <linearGradient id="seamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9E907C" stopOpacity="0" />
          <stop offset="48%" stopColor="#8A7C68" stopOpacity="0.24" />
          <stop offset="52%" stopColor="#F4EEE2" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#F4EEE2" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base plaster tone */}
      <rect x={-80} y={-80} width={width + 160} height={height + 160} fill="url(#wallBaseGrad)" />

      {/* Organic painterly trowel patches (heavily blurred so zero hard edges show) */}
      <g filter="url(#smudgeBlur)">
        {smudges.map((s) => (
          <ellipse
            key={s.id}
            cx={s.cx}
            cy={s.cy}
            rx={s.rx}
            ry={s.ry}
            fill={s.fill}
            opacity={s.opacity * 0.85}
          />
        ))}
      </g>

      {/* Tactile stucco lighting texture */}
      <rect
        x={-60}
        y={-60}
        width={width + 120}
        height={height + 120}
        filter="url(#stuccoRelief)"
        opacity="0.26"
        style={{ mixBlendMode: "multiply" }}
      />

      {/* Fine oil/gouache plaster speckle */}
      <rect
        x={-60}
        y={-60}
        width={width + 120}
        height={height + 120}
        filter="url(#plasterGrain)"
        opacity="0.85"
      />

      {/* Sunlit directional glow + right-side ambient shadow */}
      <rect x={-80} y={-80} width={width + 160} height={height + 160} fill="url(#wallSunGlow)" />
      <rect x={-80} y={-80} width={width + 160} height={height + 160} fill="url(#wallRightShade)" />

      {/* Subtle vertical plaster panel seam (iconic architectural detail from reference) */}
      <rect x={796} y={-60} width={16} height={height + 120} fill="url(#seamGrad)" opacity="0.38" />

      {/* Softly swaying dappled tree shadows in upper-left plaster */}
      <g filter="url(#dappleBlur)">
        {dapples.map((d) => {
          const dx = swayX * (0.5 + d.speed * 0.45) + Math.sin(timeSec * d.speed + d.phase) * 9;
          const dy = swayY * (0.6 + d.speed * 0.35) + Math.cos(timeSec * d.speed * 0.9 + d.phase) * 5;
          return (
            <ellipse
              key={d.id}
              cx={d.cx + dx}
              cy={d.cy + dy}
              rx={d.rx}
              ry={d.ry}
              transform={`rotate(${d.rot} ${d.cx + dx} ${d.cy + dy})`}
              fill={d.id % 2 === 0 ? PALETTE.dappleDark : PALETTE.dappleMid}
              opacity={d.opacity}
            />
          );
        })}
      </g>

      {/* Soft vertical grounding band below sidewalk */}
      <rect x={-80} y={1022} width={width + 160} height={140} fill="#BCAE98" opacity="0.82" />
    </g>
  );
}
