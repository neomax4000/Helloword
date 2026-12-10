// Render en lote con un solo bundle: node render_lote.mjs '<json [[comp, salida, scale, kind]]>'
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs';
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const serveUrl = await bundle({entryPoint: new URL('./src/index.ts', import.meta.url).pathname, onProgress: () => {}});
const browser = await openBrowser('chrome', {browserExecutable: '/tmp/chromium', chromeMode: 'headless-shell', chromiumOptions: {gl: 'swangle'}});
for (const [id, out, scale, kind] of jobs) {
  if (fs.existsSync(out)) { console.log('ya', out); continue; }
  const comp = await selectComposition({serveUrl, id, puppeteerInstance: browser});
  const tmp = out.replace(/(\.\w+)$/, '.tmp$1');
  if (kind === 'png') await renderStill({composition: comp, serveUrl, output: tmp, frame: 12, puppeteerInstance: browser, scale});
  else await renderMedia({composition: comp, serveUrl, codec: 'h264', outputLocation: tmp, puppeteerInstance: browser, crf: 18, scale, audioCodec: 'aac', audioBitrate: '192k', concurrency: 2, enforceAudioTrack: true});
  fs.renameSync(tmp, out);
  console.log('ok', out);
}
await browser.close({silent: true});
console.log('FIN');
