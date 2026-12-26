import { existsSync } from 'node:fs';
import { Config } from '@remotion/cli/config';

// No GPU on the render machine: draw WebGL with the software ANGLE backend.
Config.setChromiumOpenGlRenderer('swangle');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);

// Where Remotion cannot download its own browser, use the one already installed.
const installed = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell';
if (existsSync(installed)) Config.setBrowserExecutable(installed);
