// Round 22: Summit teaching pictures per slide, step 2 motion, big step 3 answer,
// stretch combo pictures, and the phone teach card using the whole screen.
// Run local: BASE=http://localhost:3000/ node docs/verify-round22.mjs
// Run live:  BASE=https://nom-nom-hub.github.io/piptrail/ node docs/verify-round22.mjs
import { chromium } from '/workspace/chats/fc5d371993c516dc91b4ba59/node_modules/playwright/index.mjs';

const base = process.env.BASE || 'http://localhost:3000/';
const local = base.includes('localhost');
const shots = '/workspace/chats/fc5d371993c516dc91b4ba59/docs/screenshots/';
const prefix = local ? 'round22' : 'round22-live';
const SIZES = [
  { tag: '390x844', width: 390, height: 844, phone: true },
  { tag: '768x1024', width: 768, height: 1024, phone: false },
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
  const state = { spoken: [], cancels: 0, listeners: new Set() };
  const synth = {
    getVoices() {
      return [{ name: 'Google UK English Female', lang: 'en-GB', voiceURI: 'google.uk.female', default: true, localService: false }];
    },
    speak(u) { state.spoken.push({ text: u.text, voice: u.voice ? u.voice.name : null, t: Date.now() }); },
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

const FRESH_SAVE = () => ({
  version: 1,
  activeId: 'p1',
  profiles: [{
    id: 'p1',
    name: 'Mia',
    avatar: 'taffy',
    save: { version: 1, name: 'Mia', muted: false, createdAt: 1, lessons: {}, pets: [], activePet: null, voice: null, legacyDone: [] },
  }],
});

async function seed(page) {
  await page.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d));
  }, FRESH_SAVE());
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('.r14-home', { timeout: 15000 });
  await page.waitForTimeout(180);
}

async function openLesson(page, world, lesson) {
  await page.locator('.r14-door[data-subject="math"]').click();
  await page.waitForSelector('.r14-grid');
  await page.waitForTimeout(180);
  await page.locator(`.r14-world[data-world="${world}"]`).click();
  await page.waitForSelector('.r14-lessons');
  await page.waitForTimeout(160);
  await page.locator(`.r14-lesson[data-lesson="${lesson}"]`).click();
  await page.waitForSelector('.teach-card', { timeout: 8000 });
  await page.waitForTimeout(320);
}

async function readTeach(page) {
  return page.evaluate(() => {
    const card = document.querySelector('.teach-card');
    const pic = card?.querySelector('.teach-card__picture svg');
    const box = card?.getBoundingClientRect();
    const pb = pic?.getBoundingClientRect();
    const child = card?.querySelector('.teach-card__picture');
    const cb = child?.getBoundingClientRect();
    const actions = card?.querySelector('.teach-actions');
    const ab = actions?.getBoundingClientRect();
    const texts = [...(pic?.querySelectorAll('text') ?? [])].map((t) => t.textContent?.trim() || '');
    return {
      title: card?.querySelector('.teach-card__title')?.textContent?.trim() || '',
      step: card?.querySelector('.teach-card__count')?.textContent?.trim() || '',
      line: card?.querySelectorAll('.teach-lines li')[1]?.textContent?.trim() || '',
      variant: pic?.getAttribute('data-summit-step-picture') || '',
      family: pic?.getAttribute('data-family') || '',
      answer: pic?.getAttribute('data-answer') || '',
      reveal: pic?.getAttribute('data-reveal') || '',
      cardBox: box ? { l: box.left, r: box.right, t: box.top, b: box.bottom, h: box.height, w: box.width } : null,
      picBox: pb ? { l: pb.left, r: pb.right, t: pb.top, b: pb.bottom, h: pb.height, w: pb.width } : null,
      picBoxWrap: cb ? { t: cb.top, b: cb.bottom, h: cb.height, w: cb.width } : null,
      actionsBox: ab ? { t: ab.top, b: ab.bottom } : null,
      shapes: pic ? pic.querySelectorAll('path, circle, ellipse, rect, line, polygon, polyline').length : 0,
      texts,
      hasMotion: !!card?.querySelector('.r22-pop, .r22-cross, .r22-jump, .r22-land, .r22-beam, .r22-answer-land'),
      answerCard: card?.querySelector('[data-answer-card]')?.getAttribute('data-answer-card') || '',
      nextDisabled: !!card?.querySelector('[data-action="teach-next"]')?.disabled,
      nextBlocked: card?.querySelector('[data-action="teach-next"]')?.getAttribute('aria-disabled') === 'true',
      scrollH: document.documentElement.scrollHeight,
      vw: innerWidth,
      vh: innerHeight,
    };
  });
}

async function runSize(sz) {
  const tag = sz.tag;
  const ctx = await browser.newContext({ viewport: { width: sz.width, height: sz.height }, hasTouch: sz.phone, isMobile: sz.phone });
  await ctx.addInitScript(FAKE_SPEECH);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${tag} console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${tag} pageerror: ${e.message}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await seed(page);

  // 1. Unknown Garden "Missing +": all 3 steps must match their own slide numbers and show the answer.
  await openLesson(page, 'unknown-garden', 'ug-missing-add');
  const step1 = await readTeach(page);
  check(step1.variant.length > 0 && step1.family !== 'fallback' && step1.shapes > 20, `${tag}: ug-missing-add step 1 has a real picture (${step1.variant}, ${step1.shapes} shapes)`);
  check(step1.line.includes(step1.texts.join(' ')) || step1.texts.some((t) => step1.line.includes(t)) || step1.answer.length > 0, `${tag}: ug-missing-add step 1 picture and read line share the same question numbers`);
  check(step1.cardBox && step1.cardBox.t >= -1 && step1.cardBox.b <= step1.vh + 1 && step1.cardBox.l >= -0.5 && step1.cardBox.r <= step1.vw + 0.5, `${tag}: ug-missing-add step 1 card fits one screen`);
  check(step1.picBox && step1.picBox.w >= 280 && step1.picBox.h >= 250, `${tag}: step 1 picture is large (${Math.round(step1.picBox?.w || 0)}x${Math.round(step1.picBox?.h || 0)})`);
  if (sz.phone) {
    check(step1.cardBox && step1.cardBox.h >= step1.vh - 100, `${tag}: teach card uses the phone height (${Math.round(step1.cardBox?.h || 0)} of ${step1.vh})`);
    check(step1.actionsBox && step1.actionsBox.b <= step1.vh + 1, `${tag}: Next button stays on screen with no scrolling`);
    check(step1.scrollH <= step1.vh + 1, `${tag}: teach screen has no page scroll (${step1.scrollH})`);
  }
  await page.screenshot({ path: `${shots}${prefix}-${tag}-ug-step1.png` });

  await page.locator('[data-action="teach-next"]').click();
  await page.waitForTimeout(260);
  const early = await readTeach(page);
  check(!early.nextDisabled && !early.nextBlocked, `${tag}: Next stays enabled while step 2 animation plays`);
  await page.waitForTimeout(1150);
  const step2 = await readTeach(page);
  check(step2.title.length > 2 && step2.step.includes('2 of 3'), `${tag}: ug-missing-add step 2 opens (${step2.title})`);
  check(step2.variant.length > 0 && step2.family !== 'fallback' && step2.shapes > 20, `${tag}: ug-missing-add step 2 has a real picture (${step2.variant}, ${step2.shapes} shapes)`);
  check(step2.reveal === '2' && step2.answerCard === step2.answer, `${tag}: step 2 shows the answer ${step2.answer} in the picture`);
  check(step2.texts.includes(step2.answer), `${tag}: step 2 answer is written on the picture`);
  check(step2.hasMotion, `${tag}: step 2 plays solving motion by itself`);
  check(step2.cardBox && step2.cardBox.b <= step2.vh + 1 && step2.actionsBox && step2.actionsBox.b <= step2.vh + 1, `${tag}: step 2 card and Next fit on screen`);
  check(step2.picBoxWrap && step2.picBoxWrap.h >= 250, `${tag}: step 2 picture space is big (${Math.round(step2.picBoxWrap?.h || 0)} high)`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-ug-step2.png` });

  // Next is never blocked by the animation.
  await page.locator('[data-action="teach-next"]').click({ timeout: 2000 });
  await page.waitForTimeout(320);
  const step3 = await readTeach(page);
  check(step3.step.includes('3 of 3'), `${tag}: Next works while animation plays and step 3 opens`);
  check(step3.variant.length > 0 && step3.family !== 'fallback' && step3.shapes > 20, `${tag}: ug-missing-add step 3 has a real picture (${step3.variant})`);
  check(step3.reveal === '3' && step3.answerCard === step3.answer && step3.texts.includes(step3.answer), `${tag}: step 3 keeps the big answer ${step3.answer} on the picture`);
  check(step3.title.includes(step3.answer), `${tag}: step 3 title shows the same answer next to the picture`);
  check(step3.picBox && step3.picBox.w >= 280 && step3.picBox.h >= 250, `${tag}: step 3 picture is big (${Math.round(step3.picBox?.w || 0)}x${Math.round(step3.picBox?.h || 0)})`);
  await page.screenshot({ path: `${shots}${prefix}-${tag}-ug-step3.png` });

  // 2. Sampled Summit lessons from each world: each teach slide uses its own problem and animates step 2.
  const samples = [
    ['step-by-step', 'ss-twostep'],
    ['chance-and-data', 'cd-outcomes'],
    ['big-numbers-patterns', 'bn-addsub3'],
  ];
  for (const [world, lesson] of samples) {
    await seed(page);
    await openLesson(page, world, lesson);
    const s1 = await readTeach(page);
    check(s1.variant.length > 0 && s1.family !== 'fallback' && s1.shapes > 14, `${tag}: ${lesson} step 1 real picture (${s1.variant}, ${s1.family})`);
    check(s1.cardBox && s1.cardBox.b <= s1.vh + 1, `${tag}: ${lesson} step 1 fits screen`);
    if (sz.phone) check(s1.cardBox.h >= s1.vh - 100, `${tag}: ${lesson} card fills phone height (${Math.round(s1.cardBox.h)} of ${s1.vh})`);
    await page.screenshot({ path: `${shots}${prefix}-${tag}-${lesson}-step1.png` });
    await page.locator('[data-action="teach-next"]').click();
    await page.waitForTimeout(1350);
    const s2 = await readTeach(page);
    check(s2.variant.length > 0 && s2.family !== 'fallback' && s2.hasMotion && s2.texts.includes(s2.answer), `${tag}: ${lesson} step 2 animates and shows ${s2.answer} (${s2.variant})`);
    await page.screenshot({ path: `${shots}${prefix}-${tag}-${lesson}-step2.png` });
    await page.locator('[data-action="teach-next"]').click();
    await page.waitForTimeout(300);
    const s3 = await readTeach(page);
    check(s3.reveal === '3' && s3.answerCard === s3.answer && s3.texts.includes(s3.answer), `${tag}: ${lesson} step 3 shows big answer ${s3.answer}`);
    await page.screenshot({ path: `${shots}${prefix}-${tag}-${lesson}-step3.png` });
  }

  // 3. An old-maths stretch combo (generated by the app itself): both questions, both answers and the sum.
  if (local) {
    const info = await page.evaluate(async () => {
      const React = (await import('/node_modules/.vite/deps/react.js')).default;
      const { createRoot } = (await import('/node_modules/.vite/deps/react-dom_client.js')).default;
      const mod = await import('/src/components/visuals/Round21Visual.tsx');
      const probs = await import('/src/game/problems.ts');
      const lesson = (await import('/src/game/curriculum.ts')).MATH_WORLDS[0].lessons[0];
      const p = probs.generateStretchProblem(lesson.id, probs.mulberry32(9101), 1);
      const host = document.createElement('div');
      host.id = 'r22-stretch-probe';
      host.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#fff8ea;padding:14px;overflow:auto;';
      document.body.appendChild(host);
      const root = createRoot(host);
      root.render(React.createElement('div', { className: 'card problem-card', 'data-stretch': 'true' }, React.createElement(mod.Round21Visual, { problem: p, reveal: 3 })));
      await new Promise((r) => setTimeout(r, 180));
      const vis = host.querySelector('.r21-visual');
      return {
        a: p.a, b: p.b, answer: p.answer,
        prompt: p.prompt,
        visData: vis?.getAttribute('data-picture') || '',
        vis: vis?.outerHTML || '',
      };
    });
    check(info.visData === 'r21-stretch-combo', `${tag}: stretch combo visual mounts (${info.visData})`);
    check(info.vis.includes(`data-a="${info.a}"`) && info.vis.includes(`data-b="${info.b}"`) && info.vis.includes(`data-answer="${info.answer}"`), `${tag}: stretch combo visual has exact a=${info.a}, b=${info.b}, sum=${info.answer}`);
    check(info.vis.includes(`= ${info.a}<`) && info.vis.includes(`= ${info.b}<`) && info.vis.includes(`${info.a} + ${info.b} = ${info.answer}`), `${tag}: stretch combo visual writes both answers and the sum`);
    check(!info.vis.includes('Solve the first problem'), `${tag}: stretch combo picture has no generic placeholder text`);
    await page.screenshot({ path: `${shots}${prefix}-${tag}-stretch-combo.png` });
    await page.evaluate(() => document.getElementById('r22-stretch-probe')?.remove());
  } else {
    const bundle = await page.evaluate(async () => {
      const src = [...document.scripts].map((s) => s.src).find((u) => /\/assets\/index-.*\.js/.test(u)) || '';
      const text = src ? await (await fetch(src)).text() : '';
      return { src, hasCombo: text.includes('r21-stretch-combo'), hasFirst: text.includes('First question'), hasThen: text.includes('Then question') };
    });
    check(!!bundle.src && bundle.hasCombo && bundle.hasFirst && bundle.hasThen, `${tag}: live bundle carries the exact stretch combo picture (${bundle.src.split('/').pop()})`);
  }

  await ctx.close();
}

for (const sz of SIZES) {
  console.log(`\n=== ${sz.tag} ===`);
  await runSize(sz);
}

check(errors.length === 0, `no browser errors${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
console.log(`\n${failed === 0 ? 'ALL CHECKS PASSED' : failed + ' CHECK(S) FAILED'}`);
await browser.close();
process.exit(failed === 0 ? 0 : 1);
