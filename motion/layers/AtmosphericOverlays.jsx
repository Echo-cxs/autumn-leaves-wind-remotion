import React, { useMemo } from "react";
import { createRng, smoothstep } from "../random.js";

/**
 * Floating golden autumn dust motes, drifting sunlit sheen,
 * delicate painterly vignette, and optional minimal vibe-motion title stamp.
 */
export function AtmosphericOverlays({
  width,
  height,
  timeSec,
  progress,
  windIntensity,
  seed = 20261230,
  showTitleOverlay = false,
  titleText = "秋风落叶",
  subtitleText = "AUTUMN GUST",
}) {
  const motes = useMemo(() => {
    const rng = createRng(seed + 1010);
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      x: rng() * width,
      y: rng() * height,
      r: 1.1 + rng() * 2.4,
      speedX: 20 + rng() * 38,
      speedY: 4 + rng() * 14,
      phase: rng() * Math.PI * 2,
      opacity: 0.14 + rng() * 0.28,
    }));
  }, [seed, width, height]);

  // Subtle title overlay fade (off by default to stay faithful to the text-free reference)
  const titleIn = smoothstep(0.05, 0.16, progress);
  const titleOut = 1 - smoothstep(0.76, 0.90, progress);
  const titleOpacity = showTitleOverlay ? titleIn * titleOut * 0.88 : 0;

  return (
    <g>
      <defs>
        <linearGradient id="sunSweep" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#FFF4DA" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#FCE8B8" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#4A3A28" stopOpacity="0.08" />
        </linearGradient>

        <radialGradient id="edgeVignette" cx="50%" cy="48%" r="72%">
          <stop offset="68%" stopColor="#382A1E" stopOpacity="0" />
          <stop offset="100%" stopColor="#322419" stopOpacity="0.24" />
        </radialGradient>
      </defs>

      {/* Subtle warm diagonal autumn sunlight sheen */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="url(#sunSweep)"
        opacity={0.7 + 0.3 * Math.sin(timeSec * 0.7)}
        pointerEvents="none"
      />

      {/* Drifting golden dust motes */}
      <g>
        {motes.map((m) => {
          const x = ((m.x + timeSec * m.speedX * (0.7 + windIntensity * 0.5)) % (width + 60)) - 30;
          const y =
            ((m.y + Math.sin(timeSec * 1.4 + m.phase) * 18 + timeSec * m.speedY) % (height + 40)) -
            20;
          const pulse = 0.65 + 0.35 * Math.sin(timeSec * 2.6 + m.phase);
          return (
            <circle
              key={m.id}
              cx={x}
              cy={y}
              r={m.r}
              fill="#FBE7B5"
              opacity={m.opacity * pulse}
            />
          );
        })}
      </g>

      {/* Soft cinematic edge vignette */}
      <rect x={0} y={0} width={width} height={height} fill="url(#edgeVignette)" />

      {/* Optional poetic editorial title watermark (off by default) */}
      {titleOpacity > 0.005 && (
        <g opacity={titleOpacity} transform="translate(888, 92)">
          <text
            x="0"
            y="0"
            textAnchor="end"
            fill="#3B2B1F"
            fontFamily="'Songti SC', 'Noto Serif SC', Georgia, serif"
            fontSize="34"
            letterSpacing="6"
          >
            {titleText}
          </text>
          <text
            x="0"
            y="24"
            textAnchor="end"
            fill="#6B543E"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="12"
            letterSpacing="4"
          >
            {subtitleText}
          </text>
        </g>
      )}
    </g>
  );
}
