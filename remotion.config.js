import { Config } from "@remotion/cli/config";

const entryPoint = process.env.REMOTION_ENTRY_POINT || "./remotion/index.jsx";
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE;

Config.setEntryPoint(entryPoint);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);

if (typeof browserExecutable === "string" && browserExecutable.trim().length > 0) {
  Config.setBrowserExecutable(browserExecutable.trim());
}
