import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Mathling } from '../components/Mathling';
import { HomeRoomScreen } from '../components/HomeRoomScreen';
import { WorldCelebration } from '../components/WorldCelebration';
import { WORLDS } from '../game/curriculum';
import { DecorArt } from '../components/art/HomeArt';
import {
  DECOR_GROUPS,
  DECOR_ITEMS,
  FREE_DECOR,
  FREE_SPOT,
  MAX_PLACED,
  OUTFIT_ITEMS,
  OUTFIT_SLOTS,
  ROOM_SPOTS,
  buyDecor,
  buyOutfit,
  canPlaceDecorAt,
  canPlaceInZone,
  decorInZone,
  defaultProfileHome,
  emptyHome,
  equipOutfit,
  getProfileHome,
  loadHome,
  outfitsInSlot,
  placeDecor,
  placeOf,
  placedCount,
  sanitizeHome,
  saveHome,
  setActivePipOutfit,
  takeOffSlot,
  wearOutfit,
  wornCount,
  type DecorId,
  type OutfitId,
  type OutfitSlot,
} from '../game/home';
import { createDefaultSave, type SaveState } from '../game/storage';
import { LESSONS } from '../game/curriculum';

function memoryStorage(seed: Record<string, string> = {}) {
  const data: Record<string, string> = { ...seed };
  return {
    data,
    getItem(key: string) {
      return key in data ? data[key] : null;
    },
    setItem(key: string, value: string) {
      data[key] = value;
    },
  };
}

function withYummies(n: number): SaveState {
  const save = createDefaultSave(1000);
  save.lessons[LESSONS[0].id] = { completed: true, yummies: n };
  return save;
}

const OLD_DECOR: DecorId[] = ['sunny-rug', 'cosy-cushion', 'star-frame', 'potted-plant', 'moon-lamp', 'toy-rocket', 'teddy-bear', 'fish-bowl', 'bunting', 'book-stack'];
const OLD_OUTFITS: OutfitId[] = ['sunhat', 'flower-crown', 'wizard-hat', 'scarf', 'star-cape'];

describe('Round 41: bigger room, more decorations, clothes in slots', () => {
  it('has a bigger room with wall and floor spots and room for 16 things', () => {
    expect(ROOM_SPOTS).toHaveLength(16);
    expect(MAX_PLACED).toBe(16);
    expect(ROOM_SPOTS.filter((s) => s.zone === 'wall')).toHaveLength(8);
    expect(ROOM_SPOTS.filter((s) => s.zone === 'floor')).toHaveLength(8);
    expect(new Set(ROOM_SPOTS.map((s) => s.id)).size).toBe(16);
    // Old spots are still there.
    for (const id of ['window', 'shelf', 'hook', 'rug', 'table']) {
      expect(ROOM_SPOTS.some((s) => s.id === id)).toBe(true);
    }
  });

  it('puts wall things on the wall, floor things on the floor, and special things anywhere', () => {
    expect(canPlaceInZone('wall', 'wall')).toBe(true);
    expect(canPlaceInZone('wall', 'floor')).toBe(false);
    expect(canPlaceInZone('floor', 'floor')).toBe(true);
    expect(canPlaceInZone('floor', 'wall')).toBe(false);
    expect(canPlaceInZone('special', 'wall')).toBe(true);
    expect(canPlaceInZone('special', 'floor')).toBe(true);

    expect(canPlaceDecorAt('star-frame', 'shelf')).toBe(true);
    expect(canPlaceDecorAt('star-frame', 'rug')).toBe(false);
    expect(canPlaceDecorAt('sunny-rug', 'rug')).toBe(true);
    expect(canPlaceDecorAt('sunny-rug', 'window')).toBe(false);
    expect(canPlaceDecorAt('star-tent', 'floor-back-mid')).toBe(true);
    expect(canPlaceDecorAt('star-tent', 'wall-high')).toBe(true);

    // Wrong-zone placements are refused, and cleaned on load.
    const save = withYummies(200);
    let home = buyDecor(emptyHome(), 'ada', 'star-frame', save);
    home = buyDecor(home, 'ada', 'cosy-cushion', save);
    const before = JSON.stringify(home);
    expect(JSON.stringify(placeDecor(home, 'ada', 'star-frame', 'rug'))).toBe(before);
    expect(JSON.stringify(placeDecor(home, 'ada', 'cosy-cushion', 'shelf'))).toBe(before);

    const dirty = sanitizeHome({
      version: 1,
      profiles: {
        ada: {
          decor: ['cosy-cushion', 'star-frame', 'star-tent'],
          placements: { rug: 'star-frame', shelf: 'cosy-cushion', hook: 'star-tent', window: 'sunny-rug' },
          outfits: [],
          spent: 0,
          nudgeDone: true,
        },
      },
    });
    const clean = getProfileHome(dirty, 'ada');
    expect(clean.placements).toEqual({ hook: 'star-tent' });
    expect(placedCount(clean)).toBe(1);
  });

  it('holds 12+ things at once and saves every place per kid across a reload', () => {
    const save = withYummies(500);
    let home = buyDecor(emptyHome(), 'ada', 'star-frame', save);
    // Buy 11 more decorations across wall, floor and special.
    const toBuy: DecorId[] = ['cosy-cushion', 'bunting', 'potted-plant', 'rainbow-poster', 'cuckoo-clock', 'toy-train', 'bean-bag', 'sleepy-puppy', 'happy-kite', 'oval-mirror', 'little-drum'];
    for (const id of toBuy) home = buyDecor(home, 'ada', id, save);

    const plan: Array<[DecorId, Parameters<typeof placeDecor>[3]]> = [
      ['sunny-rug', 'rug'],
      ['cosy-cushion', 'table'],
      ['star-frame', 'shelf'],
      ['bunting', 'wall-top-left'],
      ['rainbow-poster', 'wall-top-mid'],
      ['cuckoo-clock', 'wall-mid-left'],
      ['oval-mirror', 'wall-high'],
      ['potted-plant', 'floor-back-left'],
      ['toy-train', 'floor-back-mid'],
      ['bean-bag', 'floor-back-center'],
      ['sleepy-puppy', 'floor-back-right'],
      ['happy-kite', 'hook'],
      ['little-drum', 'floor-front-right'],
    ];
    for (const [item, spot] of plan) home = placeDecor(home, 'ada', item, spot);

    const ada = getProfileHome(home, 'ada');
    expect(placedCount(ada)).toBe(13);
    expect(placedCount(ada)).toBeGreaterThanOrEqual(12);

    // Reload from storage: every place is still there.
    const storage = memoryStorage();
    saveHome(storage, home);
    const reloaded = getProfileHome(loadHome(storage), 'ada');
    expect(reloaded.placements).toEqual(ada.placements);
    expect(placedCount(reloaded)).toBe(13);
    expect(placeOf(reloaded, 'happy-kite')).toBe('hook');

    // Another kid keeps their own room.
    const bea = getProfileHome(loadHome(storage), 'bea');
    expect(placedCount(bea)).toBe(1);
    expect(bea.placements[FREE_SPOT]).toBe(FREE_DECOR);
  });

  it('offers 20+ new decorations with a spread of prices, grouped clearly', () => {
    const newDecor = DECOR_ITEMS.filter((d) => !OLD_DECOR.includes(d.id));
    expect(newDecor.length).toBeGreaterThanOrEqual(20);
    expect(new Set(DECOR_ITEMS.map((d) => d.id)).size).toBe(DECOR_ITEMS.length);

    // Spread of prices so kids save up.
    const prices = DECOR_ITEMS.map((d) => d.price);
    expect(Math.min(...prices)).toBe(0);
    expect(Math.max(...prices)).toBeGreaterThanOrEqual(12);
    expect(new Set(prices).size).toBeGreaterThanOrEqual(8);
    for (const p of prices) {
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThanOrEqual(20);
    }

    // The shop groups cover every decoration exactly once.
    expect(DECOR_GROUPS.map((g) => g.zone)).toEqual(['wall', 'floor', 'special']);
    const grouped = DECOR_GROUPS.flatMap((g) => decorInZone(g.zone).map((d) => d.id));
    expect(grouped).toHaveLength(DECOR_ITEMS.length);
    expect(new Set(grouped)).toEqual(new Set(DECOR_ITEMS.map((d) => d.id)));
    expect(decorInZone('wall').length).toBeGreaterThanOrEqual(10);
    expect(decorInZone('floor').length).toBeGreaterThanOrEqual(14);
    expect(decorInZone('special').length).toBeGreaterThanOrEqual(4);

    // Locked-but-visible: an item that costs more than the balance stays listed but cannot be bought.
    const save = withYummies(2);
    const home = buyDecor(emptyHome(), 'ada', 'star-tent', save);
    expect(getProfileHome(home, 'ada').decor).not.toContain('star-tent');
    expect(getProfileHome(home, 'ada').spent).toBe(0);
    const rich = buyDecor(emptyHome(), 'ada', 'star-tent', withYummies(100));
    expect(getProfileHome(rich, 'ada').decor).toContain('star-tent');
  });

  it('offers 15+ new clothes across all six slots', () => {
    const newOutfits = OUTFIT_ITEMS.filter((o) => !OLD_OUTFITS.includes(o.id));
    expect(newOutfits.length).toBeGreaterThanOrEqual(15);
    expect(OUTFIT_SLOTS.map((s) => s.id)).toEqual(['head', 'face', 'top', 'bottoms', 'shoes', 'extra']);
    for (const slot of OUTFIT_SLOTS) {
      const items = outfitsInSlot(slot.id);
      expect(items.length).toBeGreaterThanOrEqual(3);
      for (const item of items) {
        expect(item.slot).toBe(slot.id);
        expect(item.price).toBeGreaterThan(0);
        expect(item.price).toBeLessThanOrEqual(20);
      }
    }
    const all = OUTFIT_SLOTS.flatMap((s) => outfitsInSlot(s.id).map((o) => o.id));
    expect(all).toHaveLength(OUTFIT_ITEMS.length);
    expect(new Set(all)).toEqual(new Set(OUTFIT_ITEMS.map((o) => o.id)));
    expect(Math.max(...OUTFIT_ITEMS.map((o) => o.price))).toBeGreaterThanOrEqual(10);
  });

  it('wears one piece from each slot at once, replaces only that slot, and takes off one slot', () => {
    const save = withYummies(200);
    const picks: OutfitId[] = ['wizard-hat', 'round-glasses', 'striped-tee', 'rainbow-skirt', 'red-boots', 'fairy-wings'];
    let home = emptyHome();
    for (const id of picks) home = buyOutfit(home, 'ada', id, save);
    let ada = getProfileHome(home, 'ada');
    expect(wornCount(ada.wear)).toBe(6);
    expect(ada.wear).toEqual({
      head: 'wizard-hat',
      face: 'round-glasses',
      top: 'striped-tee',
      bottoms: 'rainbow-skirt',
      shoes: 'red-boots',
      extra: 'fairy-wings',
    });

    // A different head piece replaces only the head slot.
    home = buyOutfit(home, 'ada', 'party-crown', save);
    ada = getProfileHome(home, 'ada');
    expect(ada.wear.head).toBe('party-crown');
    expect(ada.wear.face).toBe('round-glasses');
    expect(ada.wear.extra).toBe('fairy-wings');
    expect(wornCount(ada.wear)).toBe(6);

    // Take off one slot; the rest stay on and the piece stays owned.
    home = takeOffSlot(home, 'ada', 'face');
    ada = getProfileHome(home, 'ada');
    expect(ada.wear.face).toBeUndefined();
    expect(ada.wear.top).toBe('striped-tee');
    expect(ada.outfits).toContain('round-glasses');
    expect(wornCount(ada.wear)).toBe(5);

    // Unowned pieces cannot be worn.
    const before = JSON.stringify(home);
    expect(JSON.stringify(wearOutfit(home, 'bea', 'red-boots'))).toBe(before);

    // Taking everything off keeps all clothes owned.
    home = equipOutfit(home, 'ada', null);
    ada = getProfileHome(home, 'ada');
    expect(ada.wear).toEqual({});
    expect(ada.outfits.length).toBeGreaterThanOrEqual(7);
  });

  it('puts a bought piece straight into its slot, and spends yummies only once', () => {
    const save = withYummies(40);
    let home = buyOutfit(emptyHome(), 'ada', 'red-boots', save);
    home = buyOutfit(home, 'ada', 'sunny-sneakers', save);
    const ada = getProfileHome(home, 'ada');
    expect(ada.wear.shoes).toBe('sunny-sneakers');
    expect(ada.outfits).toEqual(['red-boots', 'sunny-sneakers']);
    expect(ada.spent).toBe(6 + 7);
  });

  it('moves old single-outfit saves into the right slot, and reloads the full look', () => {
    const legacy = sanitizeHome({
      version: 1,
      profiles: {
        ada: {
          decor: ['sunny-rug', 'cosy-cushion'],
          placements: { rug: 'sunny-rug' },
          outfits: ['star-cape', 'scarf', 'sunhat'],
          outfit: 'star-cape',
          spent: 17,
          nudgeDone: true,
        },
      },
    });
    const ada = getProfileHome(legacy, 'ada');
    expect(ada.wear).toEqual({ extra: 'star-cape' });

    const hatOnly = getProfileHome(sanitizeHome({
      version: 1,
      profiles: { ben: { decor: ['sunny-rug'], placements: {}, outfits: ['wizard-hat'], outfit: 'wizard-hat', spent: 7, nudgeDone: true } },
    }), 'ben');
    expect(hatOnly.wear).toEqual({ head: 'wizard-hat' });
    expect(hatOnly.outfits).toEqual(['wizard-hat']);

    const scarfOnly = getProfileHome(sanitizeHome({
      version: 1,
      profiles: { cal: { decor: ['sunny-rug'], placements: {}, outfits: ['scarf'], outfit: 'scarf', spent: 6, nudgeDone: true } },
    }), 'cal');
    expect(scarfOnly.wear).toEqual({ top: 'scarf' });

    // A broken wear map is cleaned: wrong slot, unowned and unknown pieces are dropped.
    const messy = getProfileHome(sanitizeHome({
      version: 1,
      profiles: {
        ada: {
          decor: ['sunny-rug'],
          placements: {},
          outfits: ['sunhat', 'striped-tee'],
          wear: { head: 'striped-tee', top: 'striped-tee', face: 'fox-mask', extra: 'nope' },
          spent: 0,
          nudgeDone: true,
        },
      },
    }), 'ada');
    expect(messy.wear).toEqual({ top: 'striped-tee' });

    // A 4-slot look saved to storage reloads the same way.
    const save = withYummies(200);
    let home = emptyHome();
    for (const id of ['space-helmet', 'star-shades', 'cozy-hoodie', 'bunny-slippers'] as OutfitId[]) home = buyOutfit(home, 'ada', id, save);
    const storage = memoryStorage();
    saveHome(storage, home);
    const back = getProfileHome(loadHome(storage), 'ada');
    expect(back.wear).toEqual({ head: 'space-helmet', face: 'star-shades', top: 'cozy-hoodie', shoes: 'bunny-slippers' });
    expect(wornCount(back.wear)).toBe(4);
  });

  it('shows the combined look on Pip, teach cards, lessons and the celebration', () => {
    const wear = {
      head: 'wizard-hat',
      face: 'round-glasses',
      top: 'striped-tee',
      bottoms: 'rainbow-skirt',
      shoes: 'red-boots',
      extra: 'fairy-wings',
    } as const;
    setActivePipOutfit(wear);

    const pip = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'cheer' }));
    for (const id of Object.values(wear)) expect(pip).toContain(`mathling__outfit--${id}`);

    // Math teach card uses the active look too (idle pose).
    const teach = renderToStaticMarkup(createElement(Mathling, { stage: 2, pose: 'idle' }));
    for (const id of Object.values(wear)) expect(teach).toContain(`mathling__outfit--${id}`);

    const celebration = renderToStaticMarkup(
      createElement(WorldCelebration, {
        world: WORLDS[0],
        save: withYummies(30),
        onKeepGoing: () => {},
        onBackToTrail: () => {},
      }),
    );
    for (const id of Object.values(wear)) expect(celebration).toContain(`mathling__outfit--${id}`);

    // Explicit wear map wins over the active one (outfit cards).
    const preview = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'idle', outfit: { head: 'party-crown', extra: 'magic-wand' } }));
    expect(preview).toContain('mathling__outfit--party-crown');
    expect(preview).toContain('mathling__outfit--magic-wand');
    expect(preview).not.toContain('mathling__outfit--fairy-wings');

    const plain = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'idle', outfit: null }));
    expect(plain).not.toContain('mathling__outfit');
    setActivePipOutfit(null);
  });

  it('draws every decoration and every clothing piece', () => {
    for (const item of DECOR_ITEMS) {
      const html = renderToStaticMarkup(createElement('svg', null, createElement(DecorArt, { id: item.id })));
      expect(html).toContain('<svg');
      expect(html.length).toBeGreaterThan(80);
    }
    for (const outfit of OUTFIT_ITEMS) {
      const html = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'idle', outfit: outfit.id }));
      expect(html).toContain(`mathling__outfit--${outfit.id}`);
    }
    // All six slots at once render cleanly.
    const full: Partial<Record<OutfitSlot, OutfitId>> = {};
    for (const slot of OUTFIT_SLOTS) full[slot.id] = outfitsInSlot(slot.id)[0].id;
    const html = renderToStaticMarkup(createElement(Mathling, { stage: 4, pose: 'idle', outfit: full }));
    for (const id of Object.values(full)) expect(html).toContain(`mathling__outfit--${id}`);
  });

  it('renders the room with 16 spots, the grouped shop and all items listed', () => {
    const html = renderToStaticMarkup(
      createElement(HomeRoomScreen, {
        save: withYummies(0),
        profileName: 'Ada',
        home: defaultProfileHome(),
        onBack: () => {},
        onBuyDecor: () => {},
        onPlaceDecor: () => {},
        onRemoveDecor: () => {},
        onBuyOutfit: () => {},
        onEquipOutfit: () => {},
        onWearOutfit: () => {},
        onTakeOffSlot: () => {},
        onNudgeDone: () => {},
        onToggleMute: () => {},
      }),
    );
    for (const spot of ROOM_SPOTS) expect(html).toContain(`data-spot="${spot.id}"`);
    for (const group of DECOR_GROUPS) expect(html).toContain(`data-group="${group.zone}"`);
    for (const item of DECOR_ITEMS) expect(html).toContain(`data-item="${item.id}"`);
    expect(html).toContain('Wall things');
    expect(html).toContain('Floor things');
    expect(html).toContain('Special things');
    expect(html).toContain('Save up');
    expect(html).toContain('Clothes for Pip');
  });
});
