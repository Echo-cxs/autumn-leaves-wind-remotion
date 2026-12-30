import React from "react";
import { Composition } from "remotion";
import { ACTIVE_COMPOSITION } from "../motion/project.js";
import { VideoComposition } from "./VideoComposition.jsx";

export function CompositionRoot() {
  const { id, fps, width, height, durationInFrames, plugin } = ACTIVE_COMPOSITION;

  return (
    <Composition
      id={id}
      component={VideoComposition}
      durationInFrames={durationInFrames}
      fps={fps}
      width={width}
      height={height}
      defaultProps={plugin.defaultProps}
    />
  );
}
