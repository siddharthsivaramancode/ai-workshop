// Render each Spline scene in headless Chrome and list its objects. Files are served by request
// interception (no local server). Third-party requests are recorded and blocked.
// Usage: node inspect.mjs <site-dir> <scene-name>
import { launch } from './cdp.mjs';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [site, name] = process.argv.slice(2);
const origin = 'http://spline.test';
const b = await launch(9350 + Math.floor(Math.random() * 40), ['--ignore-gpu-blocklist', '--window-size=1200,800']);
const blocked = [];
const types = { js: 'text/javascript', wasm: 'application/wasm', html: 'text/html', splinecode: 'application/octet-stream', json: 'application/json' };

const page = `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#0a0a0b}canvas{width:1200px;height:800px;display:block}</style>
<canvas id="c" width="1200" height="800"></canvas>
<script type="module">
  window.state = { done: false };
  try {
    const { Application } = await import('/rt/runtime.js');
    const app = new Application(document.getElementById('c'), { wasmPath: '/rt' });
    window.app = app;
    await app.load('/3d/${name}.splinecode');
    window.state = { done: true };
  } catch (e) { window.state = { done: true, error: String(e && e.stack || e) }; }
</script>`;

b.on('Fetch.requestPaused', async ({ requestId, request }) => {
  const url = new URL(request.url);
  const reply = (body, type, code = 200) => b.send('Fetch.fulfillRequest', { requestId, responseCode: code, responseHeaders: [{ name: 'Content-Type', value: type }, { name: 'Access-Control-Allow-Origin', value: '*' }], body: Buffer.from(body).toString('base64') }).catch(() => {});
  if (url.origin !== origin) {
    blocked.push(request.url);
    return b.send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
  }
  if (url.pathname === '/') return reply(page, types.html);
  const file = url.pathname.startsWith('/rt/draco') ? join(site, 'node_modules/three/examples/jsm/libs/draco', url.pathname.slice(4)) : url.pathname.startsWith('/rt/')
    ? join(site, 'node_modules/@splinetool/runtime/build', url.pathname.slice(4))
    : join(site, 'public', url.pathname);
  if (!existsSync(file)) return reply('missing', 'text/plain', 404);
  return reply(readFileSync(file), types[file.split('.').pop()] ?? 'application/octet-stream');
});
await b.send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
await b.size(1200, 800, false);
await b.goto(`${origin}/`, 1000);

let state = { done: false };
for (let i = 0; i < 90 && !state.done; i++) {
  await b.sleep(1000);
  state = await b.eval('window.state ?? { done: false }');
}
console.log(name, 'load:', JSON.stringify(state).slice(0, 500));
if (state.done && !state.error) {
  await b.sleep(4000);
  const objects = await b.eval(`app.getAllObjects().map((o) => ({ name: o.name, type: o.type, visible: o.visible, id: o.uuid ?? o.id, states: o.states ? Object.keys(o.states) : undefined }))`);
  const events = await b.eval(`(() => { try { return JSON.stringify(app.getSplineEvents()).slice(0, 900) } catch (e) { return String(e) } })()`);
  const vars = await b.eval(`(() => { try { return JSON.stringify(app.getVariables()).slice(0, 400) } catch (e) { return String(e) } })()`);
  writeFileSync(`spline/${name}.json`, JSON.stringify({ objects, events, vars }, null, 1));
  await b.shot(`spline/${name}.png`);
  const counts = {};
  for (const o of objects) counts[`${o.name} [${o.type ?? '?'}]${o.visible === false ? ' hidden' : ''}`] = (counts[`${o.name} [${o.type ?? '?'}]${o.visible === false ? ' hidden' : ''}`] ?? 0) + 1;
  console.log('objects', objects.length);
  console.log(Object.entries(counts).map(([k, v]) => (v > 1 ? `${k} x${v}` : k)).join(' | ').slice(0, 3500));
  console.log('events', events);
  console.log('variables', vars);
}
console.log('blocked third-party requests', JSON.stringify([...new Set(blocked)]));
console.log('errors', JSON.stringify(b.errors.slice(0, 6)).slice(0, 900));
await b.close();
