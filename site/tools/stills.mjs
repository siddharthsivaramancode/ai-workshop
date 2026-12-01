// Render the real hero scene to still images (what low-power devices and phones see first).
import { open, base } from './dist.mjs';
import { writeFileSync } from 'node:fs';
const b = await open(process.argv[2], 9417);
for (const [tag, w, h, dsf] of [['desk', 1440, 900, 1], ['mob', 390, 844, 2]]) {
  await b.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dsf, mobile: w < 760 });
  await b.goto(`${base}/?x`, 400);
  await b.eval('sessionStorage.setItem("cw-intro","1")');
  await b.goto(`${base}/?${tag}`, 1000);
  if (tag === 'mob') { await b.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 100, y: 300 }] }); await b.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
  for (let i = 0; i < 60 && !(await b.eval(`!!document.querySelector('[data-world].live')`)); i++) await b.sleep(500);
  await b.sleep(1500);
  const url = await b.eval(`document.querySelector('[data-world]').scrub(0)`);
  writeFileSync(`${process.argv[3]}/still-${tag}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  console.log(tag, Math.round(url.length / 1024), 'KB');
}
await b.close();
