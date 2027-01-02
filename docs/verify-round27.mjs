// Round 27: teach card fills the screen at phone, tablet and laptop sizes.
// Run local: BASE=http://localhost:3000/ node docs/verify-round27.mjs
// Run live:  BASE=https://nom-nom-hub.github.io/piptrail/ node docs/verify-round27.mjs
import { chromium } from '/workspace/chats/fc5d371993c516dc91b4ba59/node_modules/playwright/index.mjs';

const base = process.env.BASE || 'http://localhost:3000/';
const local = base.includes('localhost');
const shots = '/workspace/chats/fc5d371993c516dc91b4ba59/docs/screenshots/';
const prefix = local ? 'round27' : 'round27-live';
const SIZES = [
  { tag: '390x844', width: 390, height: 844, shot: true },
  { tag: '768x1024', width: 768, height: 1024, shot: true },
  { tag: '360x800', width: 360, height: 800, shot: false },
  { tag: '1024x768', width: 1024, height: 768, shot: false },
];
const CASES = [
  { subject: 'math', world: 'candy', lesson: 'count-on' },
  { subject: 'reading', world: 'letter-sounds', lesson: 'ls-first-sounds' },
  { subject: 'science', world: 'weather-watch', lesson: 'wx-sun' },
  { subject: 'world', world: 'our-street', lesson: 'st-home' },
  { subject: 'art', world: 'colours-shapes', lesson: 'cs-colours' },
  { subject: 'life', world: 'all-about-me', lesson: 'me-name' },
  { subject: 'summit', world: 'unknown-garden', lesson: 'ug-missing-add', door: 'math' },
  { subject: 'reading', world: 'rhyme-time', lesson: 'rt-ing', fallback: true },
];

const browser = await chromium.launch({
  executablePath: '/workspace/homes/fc5d371993c516dc91b4ba59/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--disable-gpu'],
});
const errors = [];
let failed = 0;
const check = (ok, label) => {
  if (!ok) failed++;
  console.log((ok ? '  ok   ' : '  FAIL ') + label);
};
const FAKE_SPEECH = () => {
  const synth = {
    getVoices() { return []; }, speak() {}, cancel() {}, pause() {}, resume() {},
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    get speaking() { return false; }, get pending() { return false; }, get paused() { return false; },
  };
  class FakeUtterance { constructor(text) { this.text = text; } }
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: FakeUtterance, configurable: true, writable: true });
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true, writable: true });
};
const PROFILE = {
  version: 1,
  activeId: 'p1',
  profiles: [{
    id: 'p1', name: 'Mia', avatar: 'taffy',
    save: { version: 1, name: 'Mia', muted: true, createdAt: 1, lessons: {}, pets: [], activePet: null, voice: null, legacyDone: [] },
  }],
};
const intersects = (a, b) => !!a && !!b && a.x < b.r - 0.5 && a.r > b.x + 0.5 && a.y < b.b - 0.5 && a.b > b.y + 0.5;

async function openTeach(page, c) {
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d));
  }, PROFILE);
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('.r14-home', { timeout: 15000 });
  await page.click(`.r14-door[data-subject="${c.door ?? c.subject}"]`);
  await page.waitForSelector('.r14-world');
  await page.click(`.r14-world[data-world="${c.world}"]`);
  await page.waitForSelector('.r14-lesson');
  await page.click(`.r14-lesson[data-lesson="${c.lesson}"]`);
  await page.waitForSelector('.teach-card');
  await page.waitForTimeout(500);
}

async function measure(page) {
  return page.evaluate(() => {
    const rect = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), b: +b.bottom.toFixed(1), r: +b.right.toFixed(1) };
    };
    const q = (s) => document.querySelector(s);
    const card = q('.teach-card');
    const cs = getComputedStyle(card);
    const direct = [...card.children].map((el) => ({ tag: el.tagName, cls: el.className, box: rect(el) })).filter((x) => x.box && x.box.w > 0 && x.box.h > 0).sort((a, b) => a.box.y - b.box.y);
    const scene = q('.teach-card > .r26-scene, .teach-card > .r17-pic--teach');
    const art = scene ? scene.querySelector('svg, .r12-pic') : null;
    const title = q('.teach-card .r12-teach-card__title, .teach-card .teach-card__title');
    const lines = q('.teach-card .r12-teach-lines, .teach-card .teach-lines');
    const head = q('.teach-card .r12-teach-card__head, .teach-card .teach-card__head');
    const count = q('.teach-card .r12-teach-card__step, .teach-card .teach-card__count');
    const tag = q('.teach-card .r12-chip, .teach-card .tag');
    const allSpeaks = [...document.querySelectorAll('.teach-card .r26-read, .teach-card .r12-speak')].filter((el) => {
      const b = rect(el);
      return getComputedStyle(el).display !== 'none' && b.w > 0 && b.h > 0;
    });
    const read = allSpeaks[0] || null;
    const readButtons = [...document.querySelectorAll('.teach-card .r26-read, .teach-card > .r12-teach-lines > .r12-speak')].filter((el) => {
      const b = rect(el);
      return getComputedStyle(el).display !== 'none' && b.w > 0 && b.h > 0;
    });
    const readAfter = read ? getComputedStyle(read, '::after').content : '';
    const next = q('.teach-card .r12-next, .teach-card .teach-actions .btn--next');
    const buddy = q('.teach__buddy');
    const buddyVisible = !!buddy && getComputedStyle(buddy).display !== 'none' && rect(buddy).w > 0;
    const insideCard = (b) => !!b && b.x >= rect(card).x - 0.5 && b.r <= rect(card).r + 0.5 && b.y >= rect(card).y - 0.5 && b.b <= rect(card).b + 0.5;
    const ordered = direct.every((x, i) => i === 0 || x.box.y >= direct[i - 1].box.b - 1);
    const lineEls = [...document.querySelectorAll('.teach-card .r12-teach-lines p, .teach-card .teach-lines li')];
    const fontOf = (el) => (el ? parseFloat(getComputedStyle(el).fontSize) : 0);
    return {
      innerW: innerWidth, innerH: innerHeight,
      docH: document.documentElement.scrollHeight,
      card: rect(card),
      cardScrollH: card.scrollHeight, cardClientH: card.clientHeight,
      cardOverflow: cs.overflowY,
      topbar: rect(q('.topbar')),
      scene: rect(scene),
      art: rect(art),
      head: rect(head), title: rect(title), lines: rect(lines),
      countText: count?.textContent || '', tagText: tag?.textContent || '',
      titleText: title?.textContent || '',
      lineCount: lineEls.length,
      lastLineBottom: Math.max(...lineEls.map((el) => rect(el).b)),
      lineFont: Math.min(...lineEls.map(fontOf)),
      titleFont: fontOf(title),
      read: rect(read),
      readCount: readButtons.length,
      readText: `${read?.textContent || ''}${readAfter && readAfter !== 'none' ? readAfter : ''}`,
      oldSpeakers: allSpeaks.length - readButtons.length,
      next: rect(next),
      buddy: rect(buddy), buddyVisible,
      insideCard: {
        scene: insideCard(rect(scene)), head: insideCard(rect(head)), title: insideCard(rect(title)),
        lines: insideCard(rect(lines)), read: insideCard(rect(read)), next: insideCard(rect(next)),
      },
      ordered,
    };
  });
}

const gaps = {};
for (const sz of SIZES) {
  gaps[sz.tag] = [];
  const ctx = await browser.newContext({ viewport: { width: sz.width, height: sz.height } });
  await ctx.addInitScript(FAKE_SPEECH);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${sz.tag} console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${sz.tag} pageerror: ${e.message}`));

  for (const c of CASES) {
    const tag = `${sz.tag} ${c.subject}${c.fallback ? '-fallback' : ''}`;
    await openTeach(page, c);
    const d = await measure(page);
    const gap = +(d.innerH - d.card.b).toFixed(1);
    const maxGap = +(d.innerH * 0.08).toFixed(1);
    if (!c.fallback) gaps[sz.tag].push(gap);
    console.log(`\n=== ${tag} card=${d.card.y}..${d.card.b} h=${d.card.h} gap=${gap} scene=${d.scene.h} art=${d.art.w}x${d.art.h} next=${d.next.w}x${d.next.h}`);

    check(d.docH <= d.innerH + 1, `${tag}: page fits one screen (${d.docH}/${d.innerH})`);
    check(d.cardScrollH <= d.cardClientH + 1 && d.card.b <= d.innerH + 0.5, `${tag}: card fits without scroll and is fully on screen`);
    check(gap >= 0 && gap <= maxGap, `${tag}: blank under card is ${gap}px, within 8% (${maxGap}px)`);
    check(d.card.x >= -0.5 && d.card.r <= d.innerW + 0.5, `${tag}: card stays inside the screen width`);
    check(d.card.y >= d.topbar.b - 0.5 && d.card.y - d.topbar.b <= 10, `${tag}: card starts right under the top bar`);
    check(!!d.scene && Math.abs(d.scene.y - (d.card.y + 4)) <= 3, `${tag}: scene band is at the top of the card`);
    check(d.scene.h >= 190 && d.scene.h >= d.card.h * 0.35, `${tag}: scene band grows to use the room (${d.scene.h}px of ${d.card.h}px)`);
    check(d.scene.w >= d.card.w - 12, `${tag}: scene band spans the card`);
    check(!!d.art && (d.art.w >= d.scene.w * 0.6 || d.art.h >= d.scene.h * 0.6), `${tag}: picture grows with the band (${d.art.w}x${d.art.h} in ${d.scene.w}x${d.scene.h})`);
    check(d.art.w * d.art.h >= d.scene.w * d.scene.h * 0.2, `${tag}: picture fills a clear part of the scene band`);
    check(!!d.tagText && !!d.titleText && /of 3|\d of \d/.test(d.countText) && d.lineCount >= 2, `${tag}: tag, title, count and sentences are present`);
    check(d.titleFont >= 22 && d.lineFont >= 16, `${tag}: title and sentences stay readable`);
    check(d.readCount === 1 && d.oldSpeakers === 0, `${tag}: exactly one read-aloud control and no old speakers`);
    check(d.read.y >= d.lastLineBottom - 1 && d.read.b <= d.next.y + 0.5, `${tag}: read-aloud sits between the lines and Next`);
    check(d.readText.includes('Read it to me') && d.read.h >= 46 && d.read.w >= 190, `${tag}: read-aloud is one clear big button`);
    check(d.next.b <= d.card.b + 0.5 && d.next.b >= d.card.b - 24, `${tag}: Next sits near the bottom of the card (${(d.card.b - d.next.b).toFixed(1)}px up)`);
    check(d.next.h >= 50 && d.next.w >= 200, `${tag}: Next is big and easy to hit`);
    check(Object.values(d.insideCard).every(Boolean), `${tag}: scene, tag, title, lines, read button and Next stay inside the card`);
    check(d.ordered, `${tag}: blocks keep picture band, tag, title, sentences, Read it to me, Next order`);
    check(!intersects(d.card, d.topbar) && !intersects(d.next, d.topbar), `${tag}: nothing overlaps the top bar`);
    if (d.buddyVisible) {
      check(!intersects(d.card, d.buddy) && !intersects(d.read, d.buddy) && !intersects(d.next, d.buddy), `${tag}: card, read button and Next do not overlap Pip`);
    } else {
      check(true, `${tag}: Pip is hidden on this teach step, so nothing overlaps Pip`);
    }

    if (sz.shot && !c.fallback) {
      await page.screenshot({ path: `${shots}${prefix}-${sz.tag}-${c.subject}.png` });
    }
  }
  await ctx.close();
}

for (const e of errors) console.log('ERROR ' + e);
check(errors.length === 0, `no console or page errors (${errors.length})`);
console.log('\nGap under the card (px, by size):');
for (const sz of SIZES) {
  const list = gaps[sz.tag];
  console.log(`  ${sz.tag}: ${list.join(', ')} | max ${Math.max(...list)}px (${((Math.max(...list) / sz.height) * 100).toFixed(1)}%)`);
}
console.log(`\nRound 27 verification: ${failed === 0 ? 'PASS' : `${failed} FAILED`}`);
await browser.close();
process.exit(failed === 0 ? 0 : 1);
