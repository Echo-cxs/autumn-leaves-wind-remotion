import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PlasterWall } from "./layers/PlasterWall.jsx";
import { DoorwayFacade } from "./layers/DoorwayFacade.jsx";
import { AutumnTree } from "./layers/AutumnTree.jsx";
import { GirlFigure } from "./layers/GirlFigure.jsx";
import { SwirlingLeaves } from "./layers/SwirlingLeaves.jsx";
import { AtmosphericOverlays } from "./layers/AtmosphericOverlays.jsx";
import { getCameraTransform, getWindIntensity } from "./timeline.js";

/**
 * Main 1080x1080 Autumn Leaves in the Wind Remotion scene.
 * Pure deterministic frame-driven procedural SVG illustration — zero raster dependencies.
 */
export function Scene({
  videoWidth = 1080,
  videoHeight = 1080,
  seed = 20261230,
  windStrength = 1.0,
  leafDensity = 1.0,
  enableAudio = true,
  showTitleOverlay = false,
  titleText = "秋风落叶",
  subtitleText = "AUTUMN GUST",
}) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const durationSec = durationInFrames / fps;
  const timeSec = frame / fps;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const windIntensity = getWindIntensity(progress, windStrength);
  const camera = getCameraTransform(progress);

  // Subtle breathing opacity envelope at very start/end for a graceful finish
  const fadeIn = Math.min(1, frame / 10);
  const fadeOut = Math.min(1, (durationInFrames - 1 - frame) / 14);
  const canvasOpacity = Math.max(0.92, Math.min(fadeIn, fadeOut));

  return (
    <AbsoluteFill style={{ backgroundColor: "#DFD3BE", overflow: "hidden" }}>
      {enableAudio && (
        <Audio src={staticFile("audio/autumn-wind-piano.wav")} volume={0.85} />
      )}

      <svg
        width={videoWidth}
        height={videoHeight}
        viewBox="0 0 1080 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          opacity: canvasOpacity,
        }}
      >
        <g
          transform={`translate(${(540 + camera.x).toFixed(2)}, ${(540 + camera.y).toFixed(2)}) scale(${camera.scale.toFixed(4)}) translate(-540, -540)`}
        >
          {/* 1. Textured warm cream plaster wall & drifting dappled shadows */}
          <PlasterWall
            width={1080}
            height={1080}
            timeSec={timeSec}
            windIntensity={windIntensity}
            seed={seed}
          />

          {/* 2. Classical doorway, exposed hand-inked brick & art-poster shop window */}
          <DoorwayFacade seed={seed} timeSec={timeSec} windIntensity={windIntensity} />

          {/* 3. Mid-far leaves hugging plaster wall with subtle drop shadows */}
          <SwirlingLeaves
            layer="wall"
            timeSec={timeSec}
            durationSec={durationSec}
            windStrength={windStrength}
            leafDensity={leafDensity}
            seed={seed}
          />

          {/* 4. Winding espresso tree trunk & ~480 wind-rippling painterly canopy leaves */}
          <AutumnTree timeSec={timeSec} windIntensity={windIntensity} seed={seed} />

          {/* 5. Girl in ochre wool coat walking onto ledge & reaching toward the leaves */}
          <GirlFigure timeSec={timeSec} progress={progress} windIntensity={windIntensity} />

          {/* 6. Vibrant mid-ground hero leaves spiraling past doorway & outstretched hand */}
          <SwirlingLeaves
            layer="hero"
            timeSec={timeSec}
            durationSec={durationSec}
            windStrength={windStrength}
            leafDensity={leafDensity}
            seed={seed}
          />

          {/* 7. Large soft-blurred foreground bokeh leaves streaking across the lens */}
          <SwirlingLeaves
            layer="foreground"
            timeSec={timeSec}
            durationSec={durationSec}
            windStrength={windStrength}
            leafDensity={leafDensity}
            seed={seed}
          />
        </g>

        {/* 8. Sunbeam sheen, floating golden dust motes, vignette & optional title */}
        <AtmosphericOverlays
          width={1080}
          height={1080}
          timeSec={timeSec}
          progress={progress}
          windIntensity={windIntensity}
          seed={seed}
          showTitleOverlay={showTitleOverlay}
          titleText={titleText}
          subtitleText={subtitleText}
        />
      </svg>
    </AbsoluteFill>
  );
}
