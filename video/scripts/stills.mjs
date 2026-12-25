// Fast contact sheets: one browser, several stills at once.
//   node scripts/stills.mjs P1:3,12,20 P2:5,30 S10:4,20     (id : narration seconds)
// Writes out/sheets/<id>.png for each composition and prints the paths.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
const jobs = [];
const chromiumOptions = { gl: 'swangle' };
const installed = process.env.REMOTION_BROWSER ?? '/opt/pw-browsers/chromium_headless_shell';
const browserExecutable = existsSync(installed) ? installed : null;
const browser = await openBrowser('chrome', { chromiumOptions, browserExecutable });
for (const arg of process.argv.slice(2)) {
  const [id, list] = arg.split(':');
  const composition = await selectComposition({ serveUrl: (process.env.BUNDLE ?? 'out/bundle'), id, puppeteerInstance: browser, chromiumOptions, browserExecutable });
  const tall = composition.height > composition.width;
  const dir = `out/sheets/tmp-${id}`;
  mkdirSync(dir, { recursive: true });
  list.split(',').forEach((t, i) => jobs.push({ id, dir, composition, tall, i, frame: Math.min(composition.durationInFrames - 1, Math.round((tall ? 10 : 20) + Number(t) * 30)) }));
}
const all = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let j; (j = jobs.shift()); ) await renderStill({ serveUrl: (process.env.BUNDLE ?? 'out/bundle'), composition: j.composition, frame: j.frame, scale: j.tall ? 0.3 : 0.5, output: `${j.dir}/${String(j.i).padStart(2, '0')}.png`, puppeteerInstance: browser, chromiumOptions, browserExecutable, overwrite: true });
}));
await browser.close({ silent: true });
for (const id of new Set(all.map((j) => j.id))) {
  const mine = all.filter((j) => j.id === id);
  const cols = mine[0].tall ? mine.length : 3;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', `${mine[0].dir}/%02d.png`, '-vf', `tile=${cols}x${Math.ceil(mine.length / cols)}`, '-frames:v', '1', `out/sheets/${id}.png`]);
  rmSync(`out/sheets/tmp-${id}`, { recursive: true });
  console.log(`out/sheets/${id}.png`);
}
