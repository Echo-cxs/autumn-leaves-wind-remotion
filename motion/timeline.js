import { clamp, easeInOutCubic, lerp, smoothstep } from "./random.js";

/**
 * Computes continuous autumn wind intensity (0..1+) across normalized progress [0, 1].
 * Mirrors scripts/generate-audio.py wind_envelope() so audio swells match gusts.
 */
export function getWindIntensity(progress, windStrength = 1.0) {
  const p = clamp(progress, 0, 1);
  const swell1 = Math.exp(-Math.pow((p - 0.34) / 0.16, 2)) * 0.55;
  const swell2 = Math.exp(-Math.pow((p - 0.56) / 0.19, 2)) * 0.90;
  const swell3 = Math.exp(-Math.pow((p - 0.78) / 0.14, 2)) * 0.42;
  const base = 0.22 + 0.06 * Math.sin(Math.PI * 2 * p * 2.0);
  return (base + swell1 + swell2 + swell3) * windStrength;
}

/**
 * Integrates cumulative wind displacement so leaves accelerate naturally during gusts
 * without ever jumping backwards or popping.
 */
export function getCumulativeWindShift(timeSec, windStrength = 1.0, durationSec = 12) {
  const steps = 32;
  const dt = timeSec / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) * dt;
    const p = t / durationSec;
    const gust = getWindIntensity(p, windStrength);
    sum += (0.48 + 1.12 * gust) * dt;
  }
  return sum;
}

/**
 * Subtle cinematic camera choreography echoing the reference video:
 * gentle push-in + subtle rightward drift as wind intensifies, returning calmly at the end.
 */
export function getCameraTransform(progress) {
  const p = clamp(progress, 0, 1);
  const pushIn = smoothstep(0.06, 0.55, p) * (1 - smoothstep(0.76, 1.0, p) * 0.72);
  const driftX = -pushIn * 24 - Math.sin(p * Math.PI) * 14;
  const driftY = pushIn * 10 - Math.sin(p * Math.PI * 2) * 3;
  const scale = 1.0 + pushIn * 0.062;
  return { scale, x: driftX, y: driftY };
}

/**
 * Girl figure choreography across the 12-second short:
 * - 0.0s–2.2s: walks gracefully rightward onto her viewpoint on the stone sidewalk
 * - 2.2s–4.2s: pauses, tilts head upward, extends right arm toward the swirling leaves
 * - 4.2s–8.6s: holds poetic reaching silhouette while coat hem, hair, and scarf ripple in gusts
 * - 8.6s–12.0s: gently relaxes her hand as the late-afternoon gust settles
 */
export function getGirlPose(timeSec, progress, windIntensity) {
  const p = clamp(progress, 0, 1);

  // Walk in from near doorway edge (x=612) to her poised mark (x=714) during first 2.15s
  const walkT = smoothstep(0.0, 0.19, p);
  const walkProgress = easeInOutCubic(walkT);
  const x = lerp(612, 718, walkProgress);
  const walkingWeight = 1 - smoothstep(0.14, 0.21, p);
  const stridePhase = timeSec * 5.2;
  const walkBob = walkingWeight * Math.abs(Math.sin(stridePhase)) * 3.5;

  // Arm raising toward the falling golden leaves
  const armRaise = smoothstep(0.16, 0.34, p);
  const armLower = smoothstep(0.74, 0.96, p) * 0.42;
  const reachFactor = clamp(armRaise - armLower, 0, 1);
  const armFlutter =
    Math.sin(timeSec * 2.1) * 3.2 * reachFactor +
    Math.sin(timeSec * 4.4) * 1.4 * windIntensity * reachFactor;
  // Right arm rotation: down-front (~52deg) -> raised gracefully up-right (~-38deg)
  const rightArmDeg = lerp(52, -38, reachFactor) + armFlutter;

  // Rear left arm balances slightly back as she leans into the breeze
  const leftArmDeg = lerp(-16, 26, reachFactor) - Math.sin(timeSec * 1.9 + 1.0) * 3.0;

  // Head tilt upward toward the canopy cascade
  const headTiltDeg = lerp(4, -22, reachFactor) + Math.sin(timeSec * 1.4) * 2.2;

  // Coat billowing right-or-left with wind swirls + breathing
  const billow =
    (windIntensity * 14.5 + Math.sin(timeSec * 6.2) * (3.5 + windIntensity * 3.2)) *
    (0.45 + 0.55 * smoothstep(0.05, 0.25, p));

  const bodyLeanDeg = lerp(2.5, -1.8, reachFactor) + windIntensity * 2.4;

  // Soft step angle for legs during walk-in, then poised wide stance matching ref.mp4
  const legSpread = walkingWeight * Math.sin(stridePhase) * 14 + (1 - walkingWeight) * 12;

  return {
    x,
    y: 1005 - walkBob,
    walkBob,
    walkingWeight,
    stridePhase,
    legSpread,
    rightArmDeg,
    leftArmDeg,
    headTiltDeg,
    billow,
    bodyLeanDeg,
    reachFactor,
    hairFlutter: Math.sin(timeSec * 5.8) * (2.5 + windIntensity * 4.5),
  };
}
