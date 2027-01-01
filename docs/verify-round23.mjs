// Round 23: world-finish celebration, Pip's lesson poses and world tile progress.
// Run local: BASE=http://localhost:3000/ node docs/verify-round23.mjs
// Run live:  BASE=https://nom-nom-hub.github.io/piptrail/ node docs/verify-round23.mjs
import { chromium } from '/workspace/chats/fc5d371993c516dc91b4ba59/node_modules/playwright/index.mjs';

const base = process.env.BASE || 'http://localhost:3000/';
const local = base.includes('localhost');
const shots = '/workspace/chats/fc5d371993c516dc91b4ba59/docs/screenshots/';
const prefix = local ? 'round23' : 'round23-live';
const SIZES = [
  { tag: '390x844', width: 390, height: 844, phone: true },
  { tag: '768x1024', width: 768, height: 1024, phone: false },
];
const CANDY_IDS = ['count-on', 'make-ten', 'add-within-20', 'count-back', 'mix', 'candy-doubles', 'candy-make-ten-more', 'candy-sub-teen'];
const GARDEN_IDS = ['skip-twos', 'skip-fives', 'tens-ones', 'tens-ones-more', 'compare', 'garden-count-3', 'garden-big-compare', 'garden-place-mix'];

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
  const state = { spoken: [], cancels: 0, listeners: new Set() };
  const synth = {
    getVoices() { return [{ name: 'Google UK English Female', lang: 'en-GB', voiceURI: 'google.uk.female', default: true, localService: false }]; },
    speak(u) { state.spoken.push({ text: u.text, t: Date.now() }); },
    cancel() { state.cancels++; },
    pause() {}, resume() {},
    addEventListener(type, fn) { if (type === 'voiceschanged') state.listeners.add(fn); },
    removeEventListener(type, fn) { state.listeners.delete(fn); },
    dispatchEvent() { return true; },
    get speaking() { return false; },
    get pending() { return false; },
    get paused() { return false; },
  };
  class FakeUtterance {
    constructor(text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; }
  }
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: FakeUtterance, configurable: true, writable: true });
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.__speech = state;
};

const FAKE_AUDIO = () => {
  window.__tones = [];
  class Param {
    setValueAtTime() {}
    exponentialRampToValueAtTime() {}
  }
  class Node {
    constructor() { this.frequency = new Param(); this.gain = new Param(); this.type = 'sine'; }
    connect() {}
    start() { window.__tones.push(Date.now()); }
    stop() {}
  }
  class FakeAudioContext {
    constructor() { this.currentTime = 0; this.state = 'running'; this.destination = {}; }
    createOscillator() { return new Node(); }
    createGain() { return new Node(); }
    resume() { return Promise.resolve(); }
  }
  Object.defineProperty(window, 'AudioContext', { value: FakeAudioContext, configurable: true });
  Object.defineProperty(window, 'webkitAudioContext', { value: FakeAudioContext, configurable: true });
};

function saveDoc(doneIds) {
  const lessons = {};
  for (const id of doneIds) lessons[id] = { completed: true, yummies: 6 };
  return {
    version: 1,
    activeId: 'p1',
    profiles: [{
      id: 'p1',
      name: 'Mia',
      avatar: 'taffy',
      save: { version: 1, name: 'Mia', muted: false, createdAt: 1, lessons, pets: [], activePet: null, voice: null, legacyDone: [] },
    }],
  };
}

async function seed(page, doneIds) {
  await page.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d));
  }, saveDoc(doneIds));
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('.r14-home', { timeout: 15000 });
  await page.waitForTimeout(180);
}

function solve(raw) {
  const p = raw.replace(/−/g, '-').replace(/\s+/g, ' ').trim();
  let m;
  if ((m = p.match(/^First: (\d+) - (\d+) Then: (\d+) - (\d+) Add the two answers\.$/))) {
    return Number(m[1]) - Number(m[2]) + Number(m[3]) - Number(m[4]);
  }
  if ((m = p.match(/^First: (\d+) \+ (\d+) Then: (\d+) \+ (\d+) Add the two answers\.$/))) {
    return Number(m[1]) + Number(m[2]) + Number(m[3]) + Number(m[4]);
  }
  if ((m = p.match(/^(\d+) - (\d+)(?: = \?)?$/))) return Number(m[1]) - Number(m[2]);
  if ((m = p.match(/^(\d+) \+ (\d+)(?: = \?)?$/))) return Number(m[1]) + Number(m[2]);
  throw new Error('cannot solve: ' + p);
}

async function typeNum(page, v) {
  for (const ch of String(v)) await page.locator(`.pad__key[aria-label="Digit ${ch}"]`).click();
}

async function openCandyLastLesson(page) {
  await page.locator('.r14-door[data-subject="math"]').click();
  await page.waitForSelector('.r14-grid');
  await page.waitForTimeout(180);
  await page.locator('.r14-world[data-world="candy"]').click();
  await page.waitForSelector('.r14-lessons');
  await page.waitForTimeout(160);
  await page.locator('.r14-lesson[data-done="no"]').click();
  await page.waitForSelector('.teach-card', { timeout: 8000 });
  await page.waitForTimeout(200);
  for (let i = 0; i < 6 && (await page.locator('[data-action="teach-next"]').count()); i++) {
    await page.locator('[data-action="teach-next"]').click();
    await page.waitForTimeout(160);
  }
  await page.waitForSelector('.problem-card');
  await page.waitForTimeout(300);
}

async function answerNext(page, waitMs = 1500) {
  const prompt = (await page.locator('.equation__prompt').innerText()).trim();
  const ans = solve(prompt);
  await typeNum(page, ans);
  await page.locator('[data-action="check"]').click();
  await page.waitForTimeout(waitMs);
}

async function runSize(sz) {
  const tag = sz.tag;
  const ctx = await browser.newContext({ viewport: { width: sz.width, height: sz.height }, hasTouch: sz.phone, isMobile: sz.phone });
  await ctx.addInitScript(FAKE_SPEECH);
  await ctx.addInitScript(FAKE_AUDIO);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag} console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${tag} pageerror: ${e.message}`));
  await page.goto(base, { waitUntil: 'networkidle' });

  // 1. Subject grid: each tile shows its own 8-step progress bar at 390 wide and on tablet.
  await seed(page, [...GARDEN_IDS, ...CANDY_IDS.slice(0, 3)]);
  await page.locator('.r14-door[data-subject="math"]').click();
  await page.waitForSelector('.r14-grid');
  await page.waitForTimeout(260);
  const bars = await page.evaluate(() => {
    const out = {};
    for (const tile of document.querySelectorAll('.r14-world')) {
      const id = tile.getAttribute('data-world');
      const bar = tile.querySelector('.r23-worldbar');
      const segs = bar ? bar.querySelectorAll('.r23-worldbar__seg') : [];
      const on = bar ? bar.querySelectorAll('.r23-worldbar__seg.is-on') : [];
      const r = bar?.getBoundingClientRect();
      out[id] = { segs: segs.length, on: on.length, done: bar?.getAttribute('data-lessons-done'), w: r?.width || 0, h: r?.height || 0, visible: !!r && r.width > 40 && r.height >= 6 };
    }
    return out;
  });
  check(bars.candy && bars.candy.segs === 8 && bars.candy.on === 3 && bars.candy.done === '3' && bars.candy.visible, `${tag}: candy tile bar shows 3 of 8 lessons (${JSON.stringify(bars.candy)})`);
  check(bars.garden && bars.garden.segs === 8 && bars.garden.on === 8 && bars.garden.done === '8' && bars.garden.visible, `${tag}: garden tile bar shows 8 of 8 lessons`);
  check(bars.orchard && bars.orchard.segs === 8 && bars.orchard.on === 0 && bars.orchard.visible, `${tag}: untouched orchard tile has 8 empty steps`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-subject-bars.png` });

  // Reading grid also keeps its six tiles with bars (subject mapping check).
  await page.locator('.r14-subject .topbar .round-btn--back').first().click();
  await page.waitForSelector('.r14-home');
  await page.locator('.r14-door[data-subject="reading"]').click();
  await page.waitForSelector('.r14-grid');
  await page.waitForTimeout(220);
  const readingCount = await page.locator('.r14-world').count();
  const readingBars = await page.locator('.r14-world .r23-worldbar').count();
  check(readingCount === 6 && readingBars === 6, `${tag}: reading grid shows 6 worlds, each with a progress bar (${readingCount}/${readingBars})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-reading-bars.png` });

  // 2. Pip poses during a lesson: think, sleepy, hop, shrug.
  await seed(page, []);
  await openCandyLastLesson(page).catch(async () => {
    await page.locator('.r14-lesson[data-lesson="candy-sub-teen"]').click();
    await page.waitForSelector('.teach-card', { timeout: 8000 });
    for (let i = 0; i < 6 && (await page.locator('[data-action="teach-next"]').count()); i++) {
      await page.locator('[data-action="teach-next"]').click();
      await page.waitForTimeout(160);
    }
    await page.waitForSelector('.problem-card');
  });
  const thinkClass = await page.locator('.buddy .mathling').getAttribute('class');
  check(thinkClass.includes('mathling--think'), `${tag}: Pip thinks while the kid works (${thinkClass})`);
  const buddyOverlap = await page.evaluate(() => {
    const b = document.querySelector('.buddy')?.getBoundingClientRect();
    const c = document.querySelector('.play')?.getBoundingClientRect();
    if (!b || !c) return true;
    return b.bottom > c.top + 1;
  });
  check(!buddyOverlap, `${tag}: Pip sits clear of the answer card and pad`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-pip-think.png` });

  // Idle: wait for the sleepy blink.
  await page.waitForTimeout(6300);
  const sleepyClass = await page.locator('.buddy .mathling').getAttribute('class');
  check(sleepyClass.includes('mathling--sleepy'), `${tag}: Pip gets sleepy after a quiet spell (${sleepyClass})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-pip-sleepy.png` });

  // Right answer: small hop.
  const prompt1 = (await page.locator('.equation__prompt').innerText()).trim();
  const ans1 = solve(prompt1);
  await typeNum(page, ans1);
  await page.locator('[data-action="check"]').click();
  await page.waitForTimeout(180);
  const hopClass = await page.locator('.buddy .mathling').getAttribute('class');
  check(hopClass.includes('mathling--hop'), `${tag}: Pip does a small hop on a right answer (${hopClass})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-pip-hop.png` });
  await page.waitForTimeout(1150);

  // Wrong answer: gentle shrug, then go to easier follow-up.
  const prompt2 = (await page.locator('.equation__prompt').innerText()).trim();
  const ans2 = solve(prompt2);
  await typeNum(page, ans2 + 1);
  await page.locator('[data-action="check"]').click();
  await page.waitForTimeout(300);
  const shrugClass = await page.locator('.buddy .mathling').getAttribute('class');
  check(shrugClass.includes('mathling--shrug'), `${tag}: Pip gives a gentle shrug on a wrong answer (${shrugClass})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-pip-shrug.png` });

  // 3. Finish the last lesson of Candy Cove by its own questions and get the full-screen celebration.
  await seed(page, [...GARDEN_IDS, ...CANDY_IDS.slice(0, 7)]);
  await openCandyLastLesson(page);
  const tonesBefore = await page.evaluate(() => window.__tones.length);
  let solved = 0;
  for (let i = 0; i < 20; i++) {
    if (await page.locator('.r23-celebration').count()) break;
    if (await page.locator('.help-card').count()) {
      while ((await page.locator('[data-action="help-next"]').innerText()).trim() !== 'Try an easier one') {
        await page.locator('[data-action="help-next"]').click();
        await page.waitForTimeout(100);
      }
      await page.locator('[data-action="help-next"]').click();
      await page.waitForTimeout(250);
    }
    const prompt = (await page.locator('.equation__prompt').innerText()).trim();
    const ans = solve(prompt);
    await typeNum(page, ans);
    await page.locator('[data-action="check"]').click();
    solved += 1;
    await page.waitForFunction(
      () => !!document.querySelector('.r23-celebration') || (!!document.querySelector('.equation__slot--empty') && !document.querySelector('.pad--wait')),
      null,
      { timeout: 12000 },
    );
    await page.waitForTimeout(120);
  }
  await page.waitForSelector('.r23-celebration', { timeout: 8000 });
  await page.waitForTimeout(700); // mid-flight: stars are flying and Pip has jumped in
  const mid = await page.evaluate(() => {
    const el = document.querySelector('.r23-celebration');
    const r = el.getBoundingClientRect();
    const sign = document.querySelector('.r23-sign')?.getBoundingClientRect();
    const pip = document.querySelector('.r23-pip')?.getBoundingClientRect();
    const keep = document.querySelector('[data-action="world-keep-going"]')?.getBoundingClientRect();
    const back = document.querySelector('[data-action="world-back-trail"]')?.getBoundingClientRect();
    const counter = document.querySelector('[data-counter="world-stars"]')?.getBoundingClientRect();
    const stars = [...document.querySelectorAll('.r23-star')];
    const hit = (a, b) => !!a && !!b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const keepEl = document.querySelector('[data-action="world-keep-going"]');
    const kr = keepEl?.getBoundingClientRect();
    const topEl = kr ? document.elementFromPoint(kr.left + kr.width / 2, kr.top + kr.height / 2) : null;
    return {
      full: r.left <= 0.5 && r.top <= 0.5 && r.right >= innerWidth - 0.5 && r.bottom >= innerHeight - 0.5,
      world: el.getAttribute('data-celebration'),
      text: el.innerText,
      stars: stars.length,
      lit: stars.filter((s) => s.classList.contains('is-lit')).length,
      flyStars: document.querySelectorAll('.r23-fly__star').length,
      pipCheer: !!document.querySelector('.r23-pip .mathling--cheer'),
      growthCheer: !!document.querySelector('.growth .mathling--cheer'),
      keepVisible: !!keep && keep.left >= -0.5 && keep.right <= innerWidth + 0.5 && keep.top >= 0 && keep.bottom <= innerHeight + 0.5,
      backVisible: !!back && back.left >= -0.5 && back.right <= innerWidth + 0.5 && back.top >= 0 && back.bottom <= innerHeight + 0.5,
      pipInside: !!pip && pip.left >= 0 && pip.right <= innerWidth && pip.top >= 0 && pip.bottom <= innerHeight,
      pipOverKeep: hit(pip, keep),
      pipOverBack: hit(pip, back),
      signInside: !!sign && sign.left >= 0 && sign.right <= innerWidth && sign.top >= 0 && sign.bottom <= innerHeight,
      counterInside: !!counter && counter.right <= innerWidth && counter.top >= 0,
      keepClickable: !!topEl && (topEl === keepEl || keepEl.contains(topEl)),
      docH: document.documentElement.scrollHeight,
      vh: innerHeight,
      scrollOverflow: el.clientHeight < innerHeight - 1 || getComputedStyle(el).overflow !== 'hidden',
      pipRect: pip ? { w: Math.round(pip.width), h: Math.round(pip.height), b: Math.round(pip.bottom) } : null,
      keepTop: keep ? Math.round(keep.top) : 0,
    };
  });
  check(mid.full && mid.world === 'candy', `${tag}: candy world finish opens a full-screen celebration`);
  check(mid.text.includes('World done!') && mid.text.includes('Candy Cove') && mid.text.includes('All 8 lessons done!'), `${tag}: big sign says World done! with Candy Cove's name`);
  check(mid.stars === 8 && mid.lit === 8, `${tag}: all 8 Candy Cove stars light up (${mid.lit}/${mid.stars})`);
  check(mid.flyStars === 8, `${tag}: the world's stars fly into the star counter (${mid.flyStars})`);
  check(mid.text.includes('/ 54') && mid.text.includes('2'), `${tag}: star counter shows worlds done after the win`);
  check(mid.pipCheer && mid.growthCheer, `${tag}: Pip cheers with a jump-in (celebration and growth screen)`);
  check(mid.keepVisible && mid.backVisible && mid.keepClickable, `${tag}: Keep going is big and clickable, Back to trail is shown`);
  check(!mid.pipOverKeep && !mid.pipOverBack && mid.pipInside && mid.signInside && mid.counterInside, `${tag}: Pip and the sign stay in view and never cover a button (${JSON.stringify(mid.pipRect)})`);
  check(mid.docH <= mid.vh + 1 && !mid.scrollOverflow, `${tag}: celebration fits one screen with no scroll (${mid.docH}/${mid.vh}, clipped ${!mid.scrollOverflow})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-celebration-flight.png` });

  // Let it settle: every star is home, sign and buttons stay put.
  await page.waitForTimeout(1900);
  const settled = await page.evaluate(() => {
    const el = document.querySelector('.r23-celebration');
    const stars = [...document.querySelectorAll('.r23-star.is-lit')];
    const sign = document.querySelector('.r23-sign')?.getBoundingClientRect();
    const pip = document.querySelector('.r23-pip')?.getBoundingClientRect();
    const keep = document.querySelector('[data-action="world-keep-going"]')?.getBoundingClientRect();
    const back = document.querySelector('[data-action="world-back-trail"]')?.getBoundingClientRect();
    const hit = (a, b) => !!a && !!b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    return {
      lit: stars.length,
      fly: document.querySelectorAll('.r23-fly__star').length,
      fits: el.clientHeight >= innerHeight - 1 && getComputedStyle(el).overflow === 'hidden' && document.documentElement.scrollHeight <= innerHeight + 1,
      sign: !!sign && sign.left >= 0 && sign.right <= innerWidth && sign.top >= 0 && sign.bottom <= innerHeight,
      pip: !!pip && pip.left >= 0 && pip.right <= innerWidth && pip.top >= 0 && pip.bottom <= innerHeight,
      noOverlap: !hit(pip, keep) && !hit(pip, back),
      keep: keep ? { w: Math.round(keep.width), h: Math.round(keep.height) } : null,
      back: back ? { w: Math.round(back.width), h: Math.round(back.height) } : null,
    };
  });
  const tonesAfter = await page.evaluate(() => window.__tones.length);
  check(settled.lit === 8 && settled.fits && settled.sign && settled.pip && settled.noOverlap, `${tag}: settled celebration keeps sign, Pip and both buttons in one screen`);
  check(!!settled.keep && !!settled.back && settled.keep.w >= 250 && settled.keep.h >= 56 && settled.back.w < settled.keep.w && settled.back.h <= 50, `${tag}: Keep going is the big button and Back to trail is small (${JSON.stringify(settled.keep)}/${JSON.stringify(settled.back)})`);
  check(tonesAfter - tonesBefore > 8, `${tag}: the world finish plays its fanfare sound (${tonesAfter - tonesBefore} tones)`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-celebration.png` });

  // 4. Buttons work at once and go to the right place.
  if (sz.phone) {
    await page.locator('[data-action="world-back-trail"]').click();
    await page.waitForSelector('.r14-subject--math', { timeout: 4000 });
    check((await page.locator('.r23-celebration').count()) === 0, `${tag}: Back to trail closes the scene and opens the Math trail`);
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => ({
      candyDone: document.querySelector('.r14-world[data-world="candy"] .r23-worldbar')?.getAttribute('data-lessons-done'),
      candyOn: document.querySelectorAll('.r14-world[data-world="candy"] .r23-worldbar__seg.is-on').length,
    }));
    check(after.candyDone === '8' && after.candyOn === 8, `${tag}: after the win, Candy Cove's tile bar is full at 8 of 8`);
    await page.screenshot({ path: `${shots}${prefix}-${tag}-subject-after-win.png` });
  } else {
    await page.locator('[data-action="world-keep-going"]').click();
    await page.waitForSelector('.r2-world .r14-world__title', { timeout: 4000 });
    const nextWorld = (await page.locator('.r14-world__title').innerText()).trim();
    check(nextWorld === 'Array Orchard', `${tag}: Keep going opens the next unfinished world (${nextWorld})`);
  }
  await ctx.close();
}

for (const sz of SIZES) {
  console.log(`\n=== ${sz.tag} ===`);
  await runSize(sz);
}

// Reduced motion check at phone size: no flying stars, everything still shown and usable.
console.log('\n=== reduced motion 390x844 ===');
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  await ctx.addInitScript(FAKE_SPEECH);
  await ctx.addInitScript(FAKE_AUDIO);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`reduced pageerror: ${e.message}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await seed(page, [...GARDEN_IDS, ...CANDY_IDS.slice(0, 7)]);
  await openCandyLastLesson(page);
  for (let i = 0; i < 20; i++) {
    if (await page.locator('.r23-celebration').count()) break;
    await answerNext(page, 160);
    await page.waitForFunction(
      () => !!document.querySelector('.r23-celebration') || (!!document.querySelector('.equation__slot--empty') && !document.querySelector('.pad--wait')),
      null,
      { timeout: 12000 },
    );
  }
  await page.waitForSelector('.r23-celebration', { timeout: 8000 });
  await page.waitForTimeout(600);
  const rm = await page.evaluate(() => {
    const el = document.querySelector('.r23-celebration');
    const keep = document.querySelector('[data-action="world-keep-going"]')?.getBoundingClientRect();
    const back = document.querySelector('[data-action="world-back-trail"]')?.getBoundingClientRect();
    return {
      flyDisplay: document.querySelector('.r23-fly') ? getComputedStyle(document.querySelector('.r23-fly')).display : 'none',
      flyCount: document.querySelectorAll('.r23-fly__star').length,
      lit: document.querySelectorAll('.r23-star.is-lit').length,
      keepVisible: !!keep && keep.bottom <= innerHeight && keep.width > 200,
      backVisible: !!back && back.bottom <= innerHeight,
      fits: el.scrollHeight <= el.clientHeight + 2,
    };
  });
  check(rm.flyCount === 0 || rm.flyDisplay === 'none', `reduced motion: flying stars are off (${rm.flyCount}, ${rm.flyDisplay})`);
  check(rm.lit === 8 && rm.keepVisible && rm.backVisible && rm.fits, `reduced motion: all stars, the big Keep going and Back to trail are shown`);
  await page.screenshot({ path: `${shots}${prefix}-390x844-celebration-reduced.png` });
  await ctx.close();
}

check(errors.length === 0, `no browser errors${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
console.log(`\n${failed === 0 ? 'ALL CHECKS PASSED' : failed + ' CHECK(S) FAILED'}`);
await browser.close();
process.exit(failed === 0 ? 0 : 1);
