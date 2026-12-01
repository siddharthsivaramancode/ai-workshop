// Serve the built site to headless Chrome by request interception (no local server), so shots
// work without starting any background process. Anything off-site is blocked and recorded.
import { launch } from './cdp.mjs';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const origin = 'http://cw.test';
export const base = `${origin}/ai-workshop`;
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', glb: 'model/gltf-binary', woff2: 'font/woff2', json: 'application/json', png: 'image/png' };

export async function open(dist, port, { still = true, extra = [] } = {}) {
  const b = await launch(port, ['--ignore-gpu-blocklist', ...extra]);
  const blocked = [];
  b.blocked = blocked;
  b.on('Fetch.requestPaused', ({ requestId, request }) => {
    const url = new URL(request.url);
    const reply = (body, type, code = 200) => b.send('Fetch.fulfillRequest', { requestId, responseCode: code, responseHeaders: [{ name: 'Content-Type', value: type }], body: Buffer.from(body).toString('base64') }).catch(() => {});
    if (url.origin !== origin) {
      blocked.push(request.url);
      return b.send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
    }
    let path = decodeURIComponent(url.pathname).replace(/^\/ai-workshop/, '') || '/';
    let file = join(dist, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file) && !/\.\w+$/.test(path)) file = join(dist, path, 'index.html');
    if (!existsSync(file)) return reply(readFileSync(join(dist, '404.html')), types.html, 404);
    return reply(readFileSync(file), types[file.split('.').pop()] ?? 'application/octet-stream');
  });
  await b.send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });
  if (still) await b.send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__cwStill = true' });
  return b;
}
