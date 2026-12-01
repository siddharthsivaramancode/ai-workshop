// Render a transparent still of the Spline figure: logo hidden, turned toward the bust.
// Usage: node still.mjs <site-dir> <out.png> <yaw-radians>
import { launch } from './cdp.mjs';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [site, out, yaw] = process.argv.slice(2);
const origin = 'http://spline.test';
const [W, H] = [900, 1100];
const b = await launch(9391, ['--ignore-gpu-blocklist']);
const types = { js: 'text/javascript', wasm: 'application/wasm' };
const page = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}canvas{width:${W}px;height:${H}px;display:block}</style>
<canvas id="c" width="${W}" height="${H}"></canvas>
<script type="module">
  const { Application } = await import('/rt/runtime.js');
  const app = new Application(document.getElementById('c'), { wasmPath: '/rt' });
  await app.load('/3d/machine-figure.splinecode');
  app.setBackgroundColor('transparent');
  const logo = app.findObjectByName('logo'); if (logo) logo.visible = false;
  const bot = app.findObjectByName('Bot'); if (bot) bot.rotation.y += ${Number(yaw)};
  window.app = app; window.done = true;
</script>`;
b.on('Fetch.requestPaused', ({ requestId, request }) => {
  const url = new URL(request.url);
  const reply = (body, type, code = 200) => b.send('Fetch.fulfillRequest', { requestId, responseCode: code, responseHeaders: [{ name: 'Content-Type', value: type }], body: Buffer.from(body).toString('base64') }).catch(() => {});
  if (url.origin !== origin) return b.send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
  if (url.pathname === '/') return reply(page, 'text/html');
  const file = url.pathname.startsWith('/rt/draco') ? join(site, 'node_modules/three/examples/jsm/libs/draco', url.pathname.slice(4))
    : url.pathname.startsWith('/rt/') ? join(site, 'node_modules/@splinetool/runtime/build', url.pathname.slice(4))
    : join(site, 'assets-src', url.pathname);
  return existsSync(file) ? reply(readFileSync(file), types[file.split('.').pop()] ?? 'application/octet-stream') : reply('', 'text/plain', 404);
});
await b.send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
await b.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await b.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
await b.goto(`${origin}/`, 1000);
for (let i = 0; i < 90 && !(await b.eval('!!window.done')); i++) await b.sleep(1000);
await b.sleep(3500);
const { data } = await b.send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(data, 'base64'));
console.log('done', await b.eval('!!window.done'), JSON.stringify(b.errors.slice(0, 3)).slice(0, 300));
await b.close();
