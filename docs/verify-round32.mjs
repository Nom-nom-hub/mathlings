// Round 32: 24 new pets (82 total), subject and whole-game unlocks, grouped Pet Book.
// Run local: BASE=http://localhost:3000/ node docs/verify-round32.mjs
// Run live:  BASE=https://nom-nom-hub.github.io/piptrail/ node docs/verify-round32.mjs
import { chromium } from '/workspace/chats/fc5d371993c516dc91b4ba59/node_modules/playwright/index.mjs';

const base = process.env.BASE || 'http://localhost:3000/';
const local = base.includes('localhost');
const shots = '/workspace/chats/fc5d371993c516dc91b4ba59/docs/screenshots/';
const prefix = local ? 'round32' : 'round32-live';
const TAG = '390x844';

const OLD_PETS = ['taffy', 'wren', 'quill'];
// Five finished reading lessons in Letter Sounds: Mimo's egg is ready, the world is not finished.
const READING_IDS = ['ls-first-sounds', 'ls-hear-start', 'ls-blend-three', 'ls-sound-it-out', 'ls-last-sounds'];

const browser = await chromium.launch({
  executablePath: '/workspace/homes/fc5d371993c516dc91b4ba59/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--disable-gpu'],
});
const errors = [];
const requests = [];
let failed = 0;
const check = (ok, label) => {
  if (!ok) failed++;
  console.log((ok ? '  ok   ' : '  FAIL ') + label);
};

const SEED_SAVE = () => {
  const lessons = {};
  for (const id of READING_IDS) lessons[id] = { completed: true, stars: 3, best: 100, plays: 1 };
  const save = {
    version: 1,
    name: 'Mia',
    muted: false,
    createdAt: 1,
    lessons,
    pets: OLD_PETS.slice(),
    activePet: 'wren',
    voice: null,
    legacyDone: [],
  };
  return { version: 1, activeId: 'p1', profiles: [{ id: 'p1', name: 'Mia', avatar: 'wren', save }] };
};

async function seed(page) {
  const doc = SEED_SAVE();
  await page.evaluate((d) => {
    localStorage.clear();
    localStorage.setItem('piptrail.profiles.v1', JSON.stringify(d));
  }, doc);
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('.r14-home', { timeout: 15000 });
  await page.waitForTimeout(250);
}

async function saveOf(page) {
  return page.evaluate(() => {
    const doc = JSON.parse(localStorage.getItem('piptrail.profiles.v1') || '{}');
    const p = doc.profiles?.find((x) => x.id === doc.activeId) || doc.profiles?.[0];
    return p?.save || null;
  });
}

async function petBookState(page) {
  return page.evaluate(() => {
    const rect = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height };
    };
    const groups = [...document.querySelectorAll('.r32-group')].map((g) => ({
      id: g.getAttribute('data-pet-group'),
      title: g.querySelector('.r32-group__title')?.textContent?.trim() || '',
      note: g.querySelector('.r32-group__note')?.textContent?.trim() || '',
      count: g.querySelector('.r32-group__count')?.textContent?.trim() || '',
      countAttr: g.querySelector('.r32-group__count')?.getAttribute('data-group-count') || '',
      cards: g.querySelectorAll('[data-pet]').length,
      box: rect(g),
    }));
    const cards = [...document.querySelectorAll('.r3-petcard[data-pet]')].map((c) => ({
      id: c.getAttribute('data-pet'),
      owned: c.getAttribute('data-owned') === 'yes',
      locked: c.classList.contains('r3-petcard--locked'),
      name: c.querySelector('.r3-petcard__name')?.textContent?.trim() || '',
      species: c.querySelector('.r3-petcard__species')?.textContent?.trim() || '',
      line: c.querySelector('.r3-petcard__line')?.textContent?.trim() || '',
      hint: c.querySelector('.r3-petcard__hint')?.textContent?.trim() || '',
      pick: c.querySelector('.r3-petcard__pick')?.textContent?.trim() || '',
      box: rect(c),
    }));
    const grid = document.querySelector('.r3-book__grid');
    const voice = document.querySelector('.r16-voice');
    const main = document.querySelector('.r3-book__main');
    return {
      viewport: { w: innerWidth, h: innerHeight },
      doc: {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        scrollHeight: document.documentElement.scrollHeight,
      },
      main: main ? { scrollWidth: main.scrollWidth, clientWidth: main.clientWidth, box: rect(main) } : null,
      grid: grid ? { scrollWidth: grid.scrollWidth, clientWidth: grid.clientWidth, box: rect(grid) } : null,
      head: document.querySelector('.r3-book__head')?.textContent?.replace(/\s+/g, ' ').trim() || '',
      countLabel: document.querySelector('.r3-book__count')?.textContent?.replace(/\s+/g, ' ').trim() || '',
      countAria: document.querySelector('.r3-book__count')?.getAttribute('aria-label') || '',
      title: document.querySelector('.r3-book__title')?.textContent?.trim() || '',
      groups,
      cards,
      voice: voice ? { box: rect(voice), hasPipVoices: document.querySelectorAll('.r31-pipvoice').length, hasVoiceRows: document.querySelectorAll('.r16-voice__row').length } : null,
    };
  });
}

const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('request', (r) => requests.push(r.url()));
await page.goto(base, { waitUntil: 'networkidle' });
await seed(page);

console.log(`\n=== ${TAG} Round 32 pets ===`);
let save = await saveOf(page);
check(save.pets.join(',') === OLD_PETS.join(','), `old save pets survived loading (${save.pets.join(', ')})`);
check(await page.locator('.r16-egg[data-pet="mimo"]').count() === 1, 'home waits with Mimo egg after 5 reading lessons');
check(await page.locator('.r16-egg').count() === 1, `only Mimo egg is waiting (${await page.locator('.r16-egg').count()})`);
const homeOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
check(homeOverflow, 'home screen has no horizontal scroll at 390px');

// 1. Pet Book top with groups.
await page.locator('.r14-home .r4-petbook').click();
await page.waitForSelector('.r32-groups', { timeout: 8000 });
await page.waitForSelector('.r16-voice', { timeout: 8000 });
await page.waitForTimeout(350);
let st = await petBookState(page);
console.log(`    groups: ${st.groups.map((g) => `${g.title} ${g.count}`).join(' | ')}`);
check(st.title === 'My Pets', `Pet Book title is My Pets (${st.title})`);
check(st.countLabel.includes('3 of 82 pets'), `Pet Book header shows 3 of 82 pets (${st.countLabel})`);
check(st.groups.map((g) => g.id).join(',') === 'math,reading,science,world,art,life,all', `7 source groups in order (${st.groups.map((g) => g.id).join(',')})`);
check(st.groups.map((g) => g.title).join('|') === 'Math|Reading|Science|World|Art and Music|Life Skills|All Subjects', `group headings are clear (${st.groups.map((g) => g.title).join(' | ')})`);
check(st.groups.map((g) => g.cards).join(',') === '28,10,10,10,10,10,4', `group sizes are 28/10/10/10/10/10/4 (${st.groups.map((g) => g.cards).join('/')})`);
check(st.groups.map((g) => g.count).join('|') === '1 of 28|2 of 10|0 of 10|0 of 10|0 of 10|0 of 10|0 of 4', `group counts start correct (${st.groups.map((g) => g.count).join(' | ')})`);
check(st.cards.length === 82, `Pet Book renders all 82 pet cards (${st.cards.length})`);
check(new Set(st.cards.map((c) => c.id)).size === 82, 'all 82 pet cards are unique');
check(st.cards.filter((c) => c.owned).map((c) => c.id).join(',') === 'taffy,wren,quill', `old saved pets are still owned (${st.cards.filter((c) => c.owned).map((c) => c.id).join(',')})`);
const locked = st.cards.filter((c) => c.locked);
check(locked.length === 79, `79 locked pets stay hidden (${locked.length})`);
check(locked.every((c) => c.name === '? ? ?' && c.hint.length > 0), 'every locked pet shows ? ? ? and its unlock line');
const newIds = ['mimo', 'tango', 'scoop', 'willow', 'nori', 'gizmo', 'dune', 'comet', 'kiko', 'zephyr', 'tuk', 'terra', 'doodle', 'easel', 'bongo', 'aria', 'mitten', 'muffet', 'button', 'gusto', 'patch', 'dash', 'luna', 'king'];
const newCards = st.cards.filter((c) => newIds.includes(c.id));
check(newCards.length === 24, `all 24 new pets are in the book (${newCards.length})`);
check(st.cards.find((c) => c.id === 'willow')?.hint === 'Finish Word Woods', `Willow unlock line is Finish Word Woods (${st.cards.find((c) => c.id === 'willow')?.hint})`);
check(st.cards.find((c) => c.id === 'king')?.hint === 'Collect a pet from every subject', `King unlock line is Collect a pet from every subject (${st.cards.find((c) => c.id === 'king')?.hint})`);
check(st.voice && st.voice.hasPipVoices === 2 && st.voice.hasVoiceRows >= 0, `voice panel is still in the Pet Book with 2 Pip choices (${st.voice?.hasPipVoices})`);
check(st.groups[0].box.top < st.voice.box.top, `pet groups come before the parent voice panel (${Math.round(st.groups[0].box.top)} < ${Math.round(st.voice.box.top)})`);
check(st.groups[0].box.top < st.viewport.h - 100, `first group heading is visible at the top of the Pet Book (y ${Math.round(st.groups[0].box.top)})`);
check(st.countAria === '3 of 82 pets', `Pet Book count aria label is 3 of 82 pets (${st.countAria})`);
check(st.doc.scrollWidth <= st.doc.clientWidth + 1, `Pet Book has no horizontal scroll at 390px (${st.doc.scrollWidth} <= ${st.doc.clientWidth})`);
check(st.groups.every((g) => g.box.right <= st.viewport.w + 0.5 && g.box.left >= -0.5), 'every group stays inside the 390px screen');
check(st.cards.every((c) => c.box.right <= st.viewport.w + 0.5 && c.box.left >= -0.5), 'every pet card stays inside the 390px screen');
await page.screenshot({ path: `${shots}${prefix}-${TAG}-petbook-top.png` });

// 2. New Reading group heading with new pets (scroll the Pet Book main panel, not the page).
const scrollMainTo = async (selector, offset = 6) => {
  await page.evaluate(({ selector, offset }) => {
    const main = document.querySelector('.r3-book__main');
    const el = document.querySelector(selector);
    if (!main || !el) return;
    const mr = main.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    main.scrollTop += r.top - mr.top - offset;
  }, { selector, offset });
  await page.waitForTimeout(220);
};
await scrollMainTo('[data-pet-group="reading"]', 6);
const readingHead = await page.evaluate(() => {
  const g = document.querySelector('[data-pet-group="reading"]');
  const main = document.querySelector('.r3-book__main');
  const r = g.getBoundingClientRect();
  const mr = main.getBoundingClientRect();
  return { top: Math.round(r.top), mainTop: Math.round(mr.top), scrollTop: Math.round(main.scrollTop) };
});
check(readingHead.scrollTop > 0 && readingHead.top >= readingHead.mainTop - 1 && readingHead.top < 180, `Reading group scrolls to the top of the Pet Book view (scrollTop ${readingHead.scrollTop}, y ${readingHead.top})`);
await page.screenshot({ path: `${shots}${prefix}-${TAG}-petbook-groups.png` });
await scrollMainTo('[data-pet="mimo"]', 70);
await page.screenshot({ path: `${shots}${prefix}-${TAG}-petbook-reading-new.png` });

// 3. Hatch Mimo from the home egg row: this is the current collection celebration.
await page.locator('[aria-label="Back to home"]').first().click();
await page.waitForSelector('.r14-home', { timeout: 8000 });
await page.waitForTimeout(250);
const egg = page.locator('.r16-egg[data-pet="mimo"]');
check(await egg.count() === 1, 'Mimo egg is on the home row before tapping');
for (let i = 0; i < 3; i++) {
  await egg.click();
  await page.waitForTimeout(100);
}
await egg.click();
await page.waitForTimeout(180);
const pop = await page.evaluate(() => {
  const el = document.querySelector('.r16-egg-pop');
  return el ? {
    pet: el.getAttribute('data-pet'),
    label: el.getAttribute('aria-label') || '',
    svg: el.querySelectorAll('svg').length,
    paths: el.querySelectorAll('svg path').length,
  } : null;
});
const afterHatch = await saveOf(page);
console.log(`    hatch pop: ${pop ? `${pop.pet} / ${pop.label}` : 'missing'}`);
check(!!pop && pop.pet === 'mimo', `Mimo pops out of the egg on the fourth tap (${pop?.pet})`);
check(pop?.label === 'Mimo hatched!', `hatch celebration announces Mimo hatched (${pop?.label})`);
check(!!pop && pop.svg >= 1 && pop.paths > 5, `hatch celebration draws Mimo with inline SVG (${pop?.svg} svg, ${pop?.paths} paths)`);
const homeChipAfter = await page.locator('.r14-home .r4-petbook').innerText().catch(() => '');
check(/4 of 82 pets/.test(homeChipAfter.replace(/\s+/g, ' ')), `home Pet Book chip updates to 4 of 82 pets (${homeChipAfter.replace(/\s+/g, ' ')})`);
check(afterHatch.pets.includes('mimo') && afterHatch.activePet === 'mimo', `Mimo is saved as owned and active (${afterHatch.pets.join(',')} / ${afterHatch.activePet})`);
await page.screenshot({ path: `${shots}${prefix}-${TAG}-new-pet-collected.png` });
await page.waitForTimeout(2200);
check(await page.locator('.r16-egg-pop').count() === 0, 'hatch celebration closes on its own');
check(await page.locator('.r16-egg').count() === 0, 'egg row is empty after hatching Mimo');

// 4. Pet Book with Mimo collected, Mimo card, and a locked new pet card example.
await page.locator('.r14-home .r4-petbook').click();
await page.waitForSelector('.r32-groups', { timeout: 8000 });
await page.waitForTimeout(350);
st = await petBookState(page);
check(st.countLabel.includes('4 of 82 pets'), `Pet Book count is now 4 of 82 pets (${st.countLabel})`);
check(st.groups.find((g) => g.id === 'reading').count === '3 of 10', `Reading group count is 3 of 10 (${st.groups.find((g) => g.id === 'reading').count})`);
const mimo = st.cards.find((c) => c.id === 'mimo');
console.log(`    Mimo card: ${JSON.stringify({ name: mimo?.name, species: mimo?.species, line: mimo?.line, pick: mimo?.pick })}`);
check(mimo?.owned && mimo.name === 'Mimo', `Mimo card is owned and named Mimo (${mimo?.name})`);
check(mimo?.species === 'Bookmark Lemur · cozy', `Mimo card shows kind and mood (${mimo?.species})`);
check(mimo?.line === '“A bookmark keeps my place!”', `Mimo card shows the friendly line (${mimo?.line})`);
check(mimo?.pick === 'Walking with me!', `Mimo is the walking pet (${mimo?.pick})`);
check(st.cards.find((c) => c.id === 'willow')?.locked && st.cards.find((c) => c.id === 'willow')?.name === '? ? ?', 'Willow is still a hidden locked card');
check(st.groups.find((g) => g.id === 'all').count === '0 of 4', 'whole-game group still shows 0 of 4');
await page.evaluate(() => {
  const main = document.querySelector('.r3-book__main');
  const card = document.querySelector('[data-pet="mimo"]');
  const mr = main.getBoundingClientRect();
  const r = card.getBoundingClientRect();
  main.scrollTop += r.top - mr.top - Math.max(20, (mr.height - r.height) / 2 - 30);
});
await page.waitForTimeout(220);
await page.screenshot({ path: `${shots}${prefix}-${TAG}-new-pet-card.png` });
await page.evaluate(() => {
  const main = document.querySelector('.r3-book__main');
  const card = document.querySelector('[data-pet="willow"]');
  const mr = main.getBoundingClientRect();
  const r = card.getBoundingClientRect();
  main.scrollTop += r.top - mr.top - Math.max(20, (mr.height - r.height) / 2 - 30);
});
await page.waitForTimeout(220);
await page.screenshot({ path: `${shots}${prefix}-${TAG}-locked-new-pet-card.png` });

// 5. Old save stays: reload keeps old pets and Mimo.
await page.reload({ waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForSelector('.r14-home', { timeout: 15000 });
const reloaded = await saveOf(page);
check(reloaded.pets.join(',') === 'taffy,wren,quill,mimo', `old pets and Mimo survive reload (${reloaded.pets.join(',')})`);
check(reloaded.activePet === 'mimo', 'active pet survives reload');

const imageRequests = requests.filter((u) => /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(u));
check(imageRequests.length === 0, `no pet image files are fetched; art is inline SVG (${imageRequests.length} image request(s))`);
check(errors.length === 0, `no browser errors${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
console.log(`\n${failed === 0 ? 'ALL CHECKS PASSED' : failed + ' CHECK(S) FAILED'}`);
await ctx.close();
await browser.close();
process.exit(failed === 0 ? 0 : 1);
