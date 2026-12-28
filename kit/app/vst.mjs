import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs';
const jobs = JSON.parse(process.argv[2]);
const serveUrl = await bundle({entryPoint: new URL('./src/index.ts', import.meta.url).pathname, onProgress: () => {}});
const browser = await openBrowser('chrome', {browserExecutable: '/tmp/chromium', chromeMode: 'headless-shell', chromiumOptions: {gl: 'swangle'}});
fs.mkdirSync('/tmp/vst', {recursive: true});
for (const [id, ts, sc] of jobs) {
  const comp = await selectComposition({serveUrl, id, puppeteerInstance: browser, inputProps: {audio: false}});
  for (const t of ts) await renderStill({composition: comp, serveUrl, inputProps: {audio: false}, frame: Math.min(comp.durationInFrames - 1, Math.round(t * 30)), output: `/tmp/vst/${id}_${String(Math.round(t*100)).padStart(5,'0')}.png`, puppeteerInstance: browser, scale: sc});
}
await browser.close({silent: true});
console.log('ok');
