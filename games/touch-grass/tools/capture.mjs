// Frame-exact gameplay capture: the page runs with ?capture (no animation loop); each frame we step the sim 1/30 s and
// screenshot the page (HUD included). Writes out/capture/<seg>/f00000.png ... plus events.json per segment.
//   node tools/capture.mjs <url-base> <seg> <query> <seconds> [warmup]
import { chromium } from '/Users/hammer/Desktop/vibe/_tools/playwright-cli/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';

const [base, seg, query, secs, warm = '0'] = process.argv.slice(2);
const out = path.resolve('out/capture', seg);
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/Users/hammer/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`${base}?capture&${query}`);
await page.waitForFunction(() => window.__tg && window.__meshStrips !== undefined, null, { timeout: 20000 });
await page.waitForTimeout(400);
if (Number(warm) > 0) await page.evaluate((w) => window.__tg.advance(w), Number(warm));
const f0 = await page.evaluate(() => window.__tg.s.f);
const n = Math.round(Number(secs) * 30);
const looks = [];
for (let i = 0; i < n; i++) {
  looks.push(await page.evaluate(() => { window.__tg.advance(1 / 30); return window.__tg.look; }));
  await page.screenshot({ path: path.join(out, `f${String(i).padStart(5, '0')}.png`) });
}
const log = await page.evaluate((f) => window.__tg.evlog.filter((e) => e.f > f).map((e) => ({ ...e, t: (e.f - f) / 60 })), f0);
fs.writeFileSync(path.join(out, 'events.json'), JSON.stringify({ seg, query, frames: n, fps: 30, theme: await page.evaluate(() => window.__tg.s.st.def.theme), looks, events: log }, null, 1));
console.log(seg, n, 'frames', log.length, 'events', errors.length ? 'ERRORS ' + errors.join(' | ') : '0 errors');
await browser.close();
