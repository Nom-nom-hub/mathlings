import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Mathling } from '../components/Mathling';
import { WorldCelebration } from '../components/WorldCelebration';
import { WORLDS } from '../game/curriculum';
import {
  DECOR_ITEMS,
  FREE_DECOR,
  FREE_SPOT,
  HOME_KEY,
  OUTFIT_ITEMS,
  ROOM_SPOTS,
  availableYummies,
  buyDecor,
  buyOutfit,
  defaultProfileHome,
  emptyHome,
  equipOutfit,
  getActivePipOutfit,
  getProfileHome,
  loadHome,
  markHomeNudge,
  placeDecor,
  removeDecor,
  saveHome,
  setActivePipOutfit,
  sanitizeHome,
  wearOutfit,
} from '../game/home';
import { PROFILES_KEY, addProfile, loadProfiles, saveProfiles, activeProfile } from '../game/profiles';
import { createDefaultSave, loadSave, type SaveState } from '../game/storage';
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

describe('Round 38: Pip\'s Home (core, kept working after Round 41)', () => {
  it('uses its own key and leaves old saves and profiles untouched', () => {
    const oldSave = withYummies(12);
    const storage = memoryStorage({ 'mathlings.save.v1': JSON.stringify(oldSave) });
    const profilesState = addProfile(loadProfiles(storage), { name: 'Ada' }, 1000);
    saveProfiles(storage, profilesState);
    const snapshotSave = storage.data['mathlings.save.v1'];
    const snapshotProfiles = storage.data[PROFILES_KEY];

    const home = loadHome(storage);
    expect(home).toEqual(emptyHome());
    const pid = activeProfile(profilesState)!.id;
    const next = buyDecor(home, pid, 'cosy-cushion', oldSave);
    saveHome(storage, next);

    expect(HOME_KEY).toBe('piptrail.home.v1');
    expect(storage.data[HOME_KEY]).toBeTruthy();
    expect(storage.data['mathlings.save.v1']).toBe(snapshotSave);
    expect(storage.data[PROFILES_KEY]).toBe(snapshotProfiles);
    expect(loadSave(storage).lessons).toEqual(oldSave.lessons);
  });

  it('starts with the free rug owned and placed, and lists decorations and outfits', () => {
    expect(DECOR_ITEMS.length).toBeGreaterThanOrEqual(10);
    expect(OUTFIT_ITEMS.length).toBeGreaterThanOrEqual(5);
    expect(ROOM_SPOTS.length).toBeGreaterThanOrEqual(3);

    const profile = defaultProfileHome();
    expect(profile.decor).toContain(FREE_DECOR);
    expect(profile.placements[FREE_SPOT]).toBe(FREE_DECOR);
    expect(profile.spent).toBe(0);
    expect(profile.nudgeDone).toBe(false);
    expect(availableYummies(withYummies(14), profile)).toBe(14);
  });

  it('buys decorations with earned yummies, never overcharges, and blocks a short balance', () => {
    const save = withYummies(20);
    const home = buyDecor(emptyHome(), 'ada', 'cosy-cushion', save);
    const profile = getProfileHome(home, 'ada');
    expect(profile.decor).toContain('cosy-cushion');
    expect(profile.spent).toBe(3);
    expect(availableYummies(save, profile)).toBe(17);
    expect(profile.nudgeDone).toBe(true);

    const again = buyDecor(home, 'ada', 'cosy-cushion', save);
    expect(getProfileHome(again, 'ada').spent).toBe(3);
    expect(getProfileHome(again, 'ada').decor.filter((d) => d === 'cosy-cushion')).toHaveLength(1);

    const poor = buyDecor(emptyHome(), 'ada', 'moon-lamp', withYummies(2));
    expect(getProfileHome(poor, 'ada').decor).not.toContain('moon-lamp');
    expect(getProfileHome(poor, 'ada').spent).toBe(0);
  });

  it('places, swaps, moves and removes decorations, keeping old items owned', () => {
    const save = withYummies(20);
    let home = buyDecor(emptyHome(), 'ada', 'cosy-cushion', save);
    // Swap the rug in its spot for the cushion; the rug is still owned.
    home = placeDecor(home, 'ada', 'cosy-cushion', 'rug');
    let profile = getProfileHome(home, 'ada');
    expect(profile.placements.rug).toBe('cosy-cushion');
    expect(profile.decor).toContain('sunny-rug');
    expect(Object.values(profile.placements)).not.toContain('sunny-rug');

    // Move the cushion to the table; the old spot becomes empty.
    home = placeDecor(home, 'ada', 'cosy-cushion', 'table');
    profile = getProfileHome(home, 'ada');
    expect(profile.placements.table).toBe('cosy-cushion');
    expect(profile.placements.rug).toBeUndefined();

    // Put the rug on another floor spot.
    home = placeDecor(home, 'ada', 'sunny-rug', 'floor-back-left');
    expect(getProfileHome(home, 'ada').placements['floor-back-left']).toBe('sunny-rug');

    // Remove the cushion; it stays owned and can be placed again.
    home = removeDecor(home, 'ada', 'table');
    profile = getProfileHome(home, 'ada');
    expect(profile.placements.table).toBeUndefined();
    expect(profile.decor).toContain('cosy-cushion');

    // An unowned item cannot be placed.
    const before = JSON.stringify(home);
    expect(JSON.stringify(placeDecor(home, 'ada', 'toy-rocket', 'floor-back-mid'))).toBe(before);
  });

  it('buys and wears outfits per profile, and never wears an unowned outfit', () => {
    const save = withYummies(30);
    let home = buyOutfit(emptyHome(), 'ada', 'sunhat', save);
    let ada = getProfileHome(home, 'ada');
    expect(ada.outfits).toContain('sunhat');
    expect(ada.wear.head).toBe('sunhat');
    expect(ada.spent).toBe(5);

    // Buying an owned outfit again just puts it on, no second charge.
    home = equipOutfit(home, 'ada', null);
    expect(getProfileHome(home, 'ada').wear).toEqual({});
    home = buyOutfit(home, 'ada', 'sunhat', save);
    ada = getProfileHome(home, 'ada');
    expect(ada.wear.head).toBe('sunhat');
    expect(ada.spent).toBe(5);

    home = buyOutfit(home, 'ada', 'star-cape', save);
    expect(getProfileHome(home, 'ada').wear.extra).toBe('star-cape');
    expect(getProfileHome(home, 'ada').spent).toBe(13);

    // A different profile keeps its own empty room and clothes.
    const bea = getProfileHome(home, 'bea');
    expect(bea.outfits).toEqual([]);
    expect(bea.wear).toEqual({});
    expect(bea.placements[FREE_SPOT]).toBe(FREE_DECOR);

    // Unowned outfit cannot be equipped.
    const before = JSON.stringify(home);
    expect(JSON.stringify(wearOutfit(home, 'bea', 'wizard-hat'))).toBe(before);
  });

  it('marks the first-time nudge once and keeps profiles separate', () => {
    const home = markHomeNudge(emptyHome(), 'ada');
    expect(getProfileHome(home, 'ada').nudgeDone).toBe(true);
    expect(getProfileHome(home, 'bea').nudgeDone).toBe(false);
    const again = markHomeNudge(home, 'ada');
    expect(again).toBe(home);
  });

  it('saves and loads under its key, and sanitizes broken or unknown data', () => {
    const storage = memoryStorage();
    const legacyProfile = { ...defaultProfileHome(), spent: -5, outfit: 'sunhat' } as unknown as ReturnType<typeof defaultProfileHome>;
    saveHome(storage, { version: 1, profiles: { ada: legacyProfile } });
    const loaded = loadHome(storage);
    const ada = getProfileHome(loaded, 'ada');
    expect(ada.spent).toBe(0);
    expect(ada.wear).toEqual({});

    expect(loadHome(memoryStorage({ [HOME_KEY]: '{not json' }))).toEqual(emptyHome());
    expect(sanitizeHome({ version: 2, profiles: {} })).toEqual(emptyHome());
    expect(sanitizeHome(null)).toEqual(emptyHome());

    const dirty = sanitizeHome({
      version: 1,
      profiles: {
        ada: {
          decor: ['cosy-cushion', 'fake-item', 'cosy-cushion'],
          placements: { rug: 'cosy-cushion', table: 'unknown', shelf: 'potted-plant' },
          outfits: ['scarf', 'nope'],
          outfit: 'wizard-hat',
          spent: 7.9,
          nudgeDone: 'yes',
        },
      },
    });
    const clean = getProfileHome(dirty, 'ada');
    expect(clean.decor).toEqual(['sunny-rug', 'cosy-cushion']);
    expect(clean.placements).toEqual({ rug: 'cosy-cushion' });
    expect(clean.outfits).toEqual(['scarf']);
    // wizard-hat was never owned, so the old outfit does not load.
    expect(clean.wear).toEqual({});
    expect(clean.spent).toBe(7);
    expect(clean.nudgeDone).toBe(false);

    // If a kid takes the free rug out, loading does not force it back into the room.
    const rugOut = sanitizeHome({
      version: 1,
      profiles: { ada: { decor: ['sunny-rug'], placements: {}, outfits: [], outfit: null, spent: 0, nudgeDone: true } },
    });
    expect(getProfileHome(rugOut, 'ada').placements).toEqual({});
    expect(getProfileHome(rugOut, 'ada').decor).toContain('sunny-rug');
  });

  it('keeps the active clothes for all Pip drawings in sync', () => {
    expect(getActivePipOutfit()).toEqual({});
    setActivePipOutfit('wizard-hat');
    expect(getActivePipOutfit()).toEqual({ head: 'wizard-hat' });
    setActivePipOutfit('bogus' as never);
    expect(getActivePipOutfit()).toEqual({});
    setActivePipOutfit('scarf');
    expect(getActivePipOutfit()).toEqual({ top: 'scarf' });
    setActivePipOutfit(null);
    expect(getActivePipOutfit()).toEqual({});
  });

  it('draws the active outfit on Pip with no extra prop, including the celebration', () => {
    setActivePipOutfit('star-cape');
    const pip = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'cheer' }));
    expect(pip).toContain('mathling__outfit--star-cape');
    expect(pip).toContain('mathling__outfit--star-cape-clasp');

    const celebration = renderToStaticMarkup(
      createElement(WorldCelebration, {
        world: WORLDS[0],
        save: withYummies(10),
        onKeepGoing: () => {},
        onBackToTrail: () => {},
      }),
    );
    expect(celebration).toContain('mathling__outfit--star-cape');

    // An explicit outfit wins over the global one (outfit preview cards).
    const preview = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'idle', outfit: 'sunhat' }));
    expect(preview).toContain('mathling__outfit--sunhat');
    expect(preview).not.toContain('mathling__outfit--star-cape');
    const plain = renderToStaticMarkup(createElement(Mathling, { stage: 3, pose: 'idle', outfit: null }));
    expect(plain).not.toContain('mathling__outfit');
    setActivePipOutfit(null);
  });
});
