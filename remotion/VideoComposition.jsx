import React from "react";
import { ACTIVE_COMPOSITION } from "../motion/project.js";

export function VideoComposition(props) {
  const { Component, defaultProps } = ACTIVE_COMPOSITION.plugin;
  return <Component {...defaultProps} {...props} />;
}
