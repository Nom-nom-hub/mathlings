// Round 22 full sweep: all 32 Summit lessons x 3 teach slides in a real browser at 390x844.
import { chromium } from '/workspace/chats/fc5d371993c516dc91b4ba59/node_modules/playwright/index.mjs';
const base = process.env.BASE || 'http://localhost:3000/';
const browser = await chromium.launch({
  executablePath: '/workspace/homes/fc5d371993c516dc91b4ba59/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--disable-gpu'],
});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
await page.addInitScript(() => {
  class U { constructor(t) { this.text = t; this.lang = ''; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; } }
  const synth = { getVoices() { return []; }, speak() {}, cancel() {}, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; }, speaking: false, pending: false, paused: false };
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: U, configurable: true });
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
});
const SAVE = { version: 1, activeId: 'p1', profiles: [{ id: 'p1', name: 'Mia', avatar: 'taffy', save: { version: 1, name: 'Mia', muted: false, createdAt: 1, lessons: {}, pets: [], activePet: null, voice: null, legacyDone: [] } }] };

async function openFresh(world, lesson) {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate((d) => { localStorage.clear(); localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d)); }, SAVE);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('.r14-home');
  await page.locator('.r14-door[data-subject="math"]').click();
  await page.waitForSelector('.r14-grid');
  await page.locator(`.r14-world[data-world="${world}"]`).click();
  await page.waitForSelector('.r14-lessons');
  await page.waitForTimeout(80);
  const ids = await page.evaluate(() => [...document.querySelectorAll('.r14-lesson')].map((e) => e.getAttribute('data-lesson')));
  await page.locator(`.r14-lesson[data-lesson="${lesson}"]`).click();
  await page.waitForSelector('.teach-card');
  return ids;
}

const worlds = ['unknown-garden', 'step-by-step', 'chance-and-data', 'big-numbers-patterns'];
let total = 0; const bad = [];
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate((d) => { localStorage.clear(); localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d)); }, SAVE);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForSelector('.r14-home');
const first = await openFresh(worlds[0], 'ug-missing-add');
const map = { 'unknown-garden': first };
for (const world of worlds.slice(1)) {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.locator('.r14-door[data-subject="math"]').click();
  await page.waitForSelector('.r14-grid');
  await page.locator(`.r14-world[data-world="${world}"]`).click();
  await page.waitForSelector('.r14-lessons');
  map[world] = await page.evaluate(() => [...document.querySelectorAll('.r14-lesson')].map((e) => e.getAttribute('data-lesson')));
}
for (const world of worlds) {
  for (const id of map[world]) {
    await openFresh(world, id);
    for (let i = 0; i < 3; i++) {
      await page.waitForTimeout(i === 1 ? 900 : 180);
      const info = await page.evaluate(() => {
        const card = document.querySelector('.teach-card');
        const svg = card?.querySelector('.r22-picture');
        const box = card?.getBoundingClientRect();
        const pb = svg?.getBoundingClientRect();
        const bb = svg?.getBoundingClientRect();
        const outside = [];
        const texts = [...(svg?.querySelectorAll('text') ?? [])];
        for (const t of texts) {
          const r = t.getBoundingClientRect();
          if ((t.textContent || '').trim() && (r.left < bb.left - 1 || r.right > bb.right + 1 || r.top < bb.top - 1 || r.bottom > bb.bottom + 1)) {
            outside.push({ text: (t.textContent || '').trim().slice(0, 24), l: Math.round(r.left - bb.left), r: Math.round(r.right - bb.right) });
          }
        }
        const ans = svg?.getAttribute('data-answer') || '';
        return {
          variant: svg?.getAttribute('data-summit-step-picture') || '',
          family: svg?.getAttribute('data-family') || '',
          answer: ans,
          shapes: svg ? svg.querySelectorAll('path, circle, ellipse, rect, line, polygon, polyline').length : 0,
          answerCard: svg?.querySelector('[data-answer-card]')?.getAttribute('data-answer-card') || '',
          answerText: [...(svg?.querySelectorAll('text') ?? [])].some((t) => t.textContent?.trim() === ans),
          cardOk: !!box && box.top >= -1 && box.bottom <= innerHeight + 1 && box.left >= -0.5 && box.right <= innerWidth + 0.5,
          cardH: box ? Math.round(box.height) : 0,
          picW: pb ? Math.round(pb.width) : 0,
          picH: pb ? Math.round(pb.height) : 0,
          scrollOk: document.documentElement.scrollHeight <= innerHeight + 1,
          outside,
        };
      });
      total += 1;
      const tag = `${world}/${id} slide ${i + 1} ${info.variant}`;
      if (!info.variant || info.family === 'fallback') bad.push(`${tag}: fallback ${info.family}`);
      if (info.shapes < 15) bad.push(`${tag}: only ${info.shapes} shapes`);
      if (!info.cardOk) bad.push(`${tag}: card off screen`);
      if (!info.scrollOk) bad.push(`${tag}: page scrolls`);
      if (i === 0 && !info.answerCard) bad.push(`${tag}: no hidden answer slot`);
      if (i > 0) {
        if (info.answerCard !== info.answer) bad.push(`${tag}: answer slot ${info.answerCard} != ${info.answer}`);
        if (!info.answerText) bad.push(`${tag}: answer ${info.answer} not in text`);
      }
      if (info.outside.length) bad.push(`${tag}: text outside svg ${JSON.stringify(info.outside.slice(0, 3))}`);
      if (i === 0 && info.cardH < 700) bad.push(`${tag}: card height ${info.cardH}`);
      if (info.picW < 280 || info.picH < 250) bad.push(`${tag}: picture ${info.picW}x${info.picH}`);
      if (i < 2) {
        await page.locator('[data-action="teach-next"]').click();
        await page.waitForTimeout(160);
      }
    }
  }
}
console.log(`sweep checked ${total} slides, ${bad.length} problems`);
for (const b of bad.slice(0, 40)) console.log('  BAD ' + b);
if (errors.length) console.log('browser errors:', errors.slice(0, 5));
await browser.close();
process.exit(bad.length === 0 && errors.length === 0 ? 0 : 1);
