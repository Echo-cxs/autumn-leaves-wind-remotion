import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const CANDIDATE_BROWSERS = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const detectedBrowser = CANDIDATE_BROWSERS.find((p) => fs.existsSync(p));
const outFile = process.argv[2] || path.join("out", "autumn-leaves-wind.mp4");
const compositionId = process.argv[3] || "AutumnLeavesWind";

const args = [
  "remotion",
  "render",
  compositionId,
  outFile,
  "--codec=h264",
  "--crf=18",
  "--pixel-format=yuv420p",
  ...(detectedBrowser ? [`--browser-executable=${detectedBrowser}`] : []),
  ...process.argv.slice(4),
];

fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });

console.log(`Rendering ${compositionId} -> ${outFile}`);
if (detectedBrowser) {
  console.log(`Using browser executable: ${detectedBrowser}`);
}

const result = spawnSync("npx", args, {
  stdio: "inherit",
  env: {
    ...process.env,
    ...(detectedBrowser ? { REMOTION_BROWSER_EXECUTABLE: detectedBrowser } : {}),
  },
});

if (result.error) {
  console.error(result.error);
  process.exit(1);
}
process.exit(result.status ?? 0);
