/**
 * Round 38: Pip's Home.
 * Decorations for Pip's room and outfits for Pip, bought with the yummies the
 * kid already earns. All of this lives under its own key, per kid profile,
 * so old saves and the daily quest are never touched.
 */
import { totalYummies } from './growth';
import type { SaveState, StorageLike } from './storage';

export const HOME_KEY = 'piptrail.home.v1';

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

export type DecorId =
  | 'sunny-rug'
  | 'cosy-cushion'
  | 'star-frame'
  | 'potted-plant'
  | 'moon-lamp'
  | 'toy-rocket'
  | 'teddy-bear'
  | 'fish-bowl'
  | 'bunting'
  | 'book-stack';

export type OutfitId = 'sunhat' | 'scarf' | 'star-cape' | 'flower-crown' | 'wizard-hat';

export type SpotId = 'window' | 'shelf' | 'hook' | 'rug' | 'table';

export type DecorItem = {
  id: DecorId;
  name: string;
  price: number;
};

export type OutfitItem = {
  id: OutfitId;
  name: string;
  price: number;
  /** Short line for the outfit card. */
  note: string;
};

export type RoomSpot = {
  id: SpotId;
  name: string;
};

/** Low prices, so a kid can buy a few quickly from normal lesson yummies. */
export const DECOR_ITEMS: DecorItem[] = [
  { id: 'sunny-rug', name: 'Sunny Rug', price: 0 },
  { id: 'cosy-cushion', name: 'Cosy Cushion', price: 3 },
  { id: 'book-stack', name: 'Book Stack', price: 3 },
  { id: 'star-frame', name: 'Star Frame', price: 4 },
  { id: 'teddy-bear', name: 'Teddy Bear', price: 4 },
  { id: 'potted-plant', name: 'Potted Plant', price: 5 },
  { id: 'bunting', name: 'Party Bunting', price: 5 },
  { id: 'toy-rocket', name: 'Toy Rocket', price: 5 },
  { id: 'fish-bowl', name: 'Fish Bowl', price: 6 },
  { id: 'moon-lamp', name: 'Moon Lamp', price: 6 },
];

export const OUTFIT_ITEMS: OutfitItem[] = [
  { id: 'sunhat', name: 'Sun Hat', price: 5, note: 'A wide straw hat for sunny days.' },
  { id: 'scarf', name: 'Cosy Scarf', price: 6, note: 'A warm striped scarf.' },
  { id: 'flower-crown', name: 'Flower Crown', price: 6, note: 'A ring of happy flowers.' },
  { id: 'wizard-hat', name: 'Wizard Hat', price: 7, note: 'A tall hat full of stars.' },
  { id: 'star-cape', name: 'Star Cape', price: 8, note: 'A cape that flaps in the wind.' },
];

export const ROOM_SPOTS: RoomSpot[] = [
  { id: 'window', name: 'Window sill' },
  { id: 'shelf', name: 'Wall shelf' },
  { id: 'hook', name: 'Wall hook' },
  { id: 'rug', name: 'Floor' },
  { id: 'table', name: 'Side table' },
];

export const FREE_DECOR: DecorId = 'sunny-rug';
export const FREE_SPOT: SpotId = 'rug';

const DECOR_IDS = DECOR_ITEMS.map((d) => d.id);
const OUTFIT_IDS = OUTFIT_ITEMS.map((o) => o.id);
const SPOT_IDS = ROOM_SPOTS.map((s) => s.id);

export function decorItem(id: DecorId): DecorItem {
  return DECOR_ITEMS.find((d) => d.id === id) ?? DECOR_ITEMS[0];
}

export function outfitItem(id: OutfitId): OutfitItem {
  return OUTFIT_ITEMS.find((o) => o.id === id) ?? OUTFIT_ITEMS[0];
}

export function isDecorId(value: unknown): value is DecorId {
  return typeof value === 'string' && DECOR_IDS.includes(value as DecorId);
}

export function isOutfitId(value: unknown): value is OutfitId {
  return typeof value === 'string' && OUTFIT_IDS.includes(value as OutfitId);
}

export function isSpotId(value: unknown): value is SpotId {
  return typeof value === 'string' && SPOT_IDS.includes(value as SpotId);
}

/* ------------------------------------------------------------------ */
/* Per-profile state                                                   */
/* ------------------------------------------------------------------ */

export type ProfileHome = {
  decor: DecorId[];
  placements: Partial<Record<SpotId, DecorId>>;
  outfits: OutfitId[];
  outfit: OutfitId | null;
  /** Yummies spent in Pip's Home. Earned yummies stay in the normal save. */
  spent: number;
  /** True after the first pick in the room, so Pip's nudge shows only once. */
  nudgeDone: boolean;
};

export type HomeState = {
  version: 1;
  profiles: Record<string, ProfileHome>;
};

export function emptyHome(): HomeState {
  return { version: 1, profiles: {} };
}

export function defaultProfileHome(): ProfileHome {
  return {
    decor: [FREE_DECOR],
    placements: { [FREE_SPOT]: FREE_DECOR },
    outfits: [],
    outfit: null,
    spent: 0,
    nudgeDone: false,
  };
}

export function getProfileHome(state: HomeState, profileId: string): ProfileHome {
  return state.profiles[profileId] ?? defaultProfileHome();
}

function cleanProfileHome(raw: unknown): ProfileHome {
  if (!raw || typeof raw !== 'object') return defaultProfileHome();
  const item = raw as Partial<ProfileHome>;
  const decor: DecorId[] = [];
  if (Array.isArray(item.decor)) {
    for (const id of item.decor) {
      if (isDecorId(id) && !decor.includes(id)) decor.push(id);
    }
  }
  // The free rug is always owned, so a kid can never be left with nothing to place.
  if (!decor.includes(FREE_DECOR)) decor.unshift(FREE_DECOR);

  const placements: Partial<Record<SpotId, DecorId>> = {};
  const usedItems: DecorId[] = [];
  if (item.placements && typeof item.placements === 'object') {
    for (const spot of ROOM_SPOTS) {
      const placed = (item.placements as Record<string, unknown>)[spot.id];
      if (!isDecorId(placed) || !decor.includes(placed) || usedItems.includes(placed)) continue;
      placements[spot.id] = placed;
      usedItems.push(placed);
    }
  }

  const outfits: OutfitId[] = [];
  if (Array.isArray(item.outfits)) {
    for (const id of item.outfits) {
      if (isOutfitId(id) && !outfits.includes(id)) outfits.push(id);
    }
  }
  const outfit = isOutfitId(item.outfit) && outfits.includes(item.outfit) ? item.outfit : null;
  const spent = typeof item.spent === 'number' && Number.isFinite(item.spent) && item.spent > 0 ? Math.floor(item.spent) : 0;
  return {
    decor,
    placements,
    outfits,
    outfit,
    spent,
    nudgeDone: item.nudgeDone === true,
  };
}

/** Turn unknown JSON into a clean home state. Broken pieces fall back safely. */
export function sanitizeHome(input: unknown): HomeState {
  try {
    const parsed = input as { version?: unknown; profiles?: unknown } | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !parsed.profiles || typeof parsed.profiles !== 'object') {
      return emptyHome();
    }
    const profiles: Record<string, ProfileHome> = {};
    for (const [id, raw] of Object.entries(parsed.profiles as Record<string, unknown>)) {
      if (!id) continue;
      profiles[id] = cleanProfileHome(raw);
    }
    return { version: 1, profiles };
  } catch {
    return emptyHome();
  }
}

export function loadHome(storage: StorageLike | null): HomeState {
  if (!storage) return emptyHome();
  let raw: string | null = null;
  try {
    raw = storage.getItem(HOME_KEY);
  } catch {
    return emptyHome();
  }
  if (!raw) return emptyHome();
  try {
    return sanitizeHome(JSON.parse(raw));
  } catch {
    return emptyHome();
  }
}

export function saveHome(storage: StorageLike | null, state: HomeState): void {
  if (!storage) return;
  try {
    storage.setItem(HOME_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. Decorating keeps working in memory.
  }
}

function updateProfile(state: HomeState, profileId: string, change: (profile: ProfileHome) => ProfileHome): HomeState {
  const current = getProfileHome(state, profileId);
  const next = change(current);
  if (next === current) return state;
  return { ...state, profiles: { ...state.profiles, [profileId]: next } };
}

/* ------------------------------------------------------------------ */
/* Yummies                                                             */
/* ------------------------------------------------------------------ */

/** Spendable yummies = all yummies earned in lessons minus what was spent in the room. */
export function availableYummies(save: SaveState, profile: ProfileHome): number {
  return Math.max(0, totalYummies(save.lessons) - Math.max(0, profile.spent));
}

/* ------------------------------------------------------------------ */
/* Actions                                                             */
/* ------------------------------------------------------------------ */

export function buyDecor(state: HomeState, profileId: string, itemId: DecorId, save: SaveState): HomeState {
  const item = DECOR_ITEMS.find((d) => d.id === itemId);
  if (!item) return state;
  return updateProfile(state, profileId, (profile) => {
    if (profile.decor.includes(itemId)) return profile;
    if (availableYummies(save, profile) < item.price) return profile;
    return { ...profile, decor: [...profile.decor, itemId], spent: profile.spent + item.price, nudgeDone: true };
  });
}

export function buyOutfit(state: HomeState, profileId: string, outfitId: OutfitId, save: SaveState): HomeState {
  const outfit = OUTFIT_ITEMS.find((o) => o.id === outfitId);
  if (!outfit) return state;
  return updateProfile(state, profileId, (profile) => {
    if (profile.outfits.includes(outfitId)) return { ...profile, outfit: outfitId, nudgeDone: true };
    if (availableYummies(save, profile) < outfit.price) return profile;
    return {
      ...profile,
      outfits: [...profile.outfits, outfitId],
      outfit: outfitId,
      spent: profile.spent + outfit.price,
      nudgeDone: true,
    };
  });
}

/** Put an owned outfit on Pip, or take it off with null. */
export function equipOutfit(state: HomeState, profileId: string, outfitId: OutfitId | null): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (outfitId === null) {
      if (profile.outfit === null) return profile;
      return { ...profile, outfit: null };
    }
    if (!profile.outfits.includes(outfitId)) return profile;
    if (profile.outfit === outfitId) return profile;
    return { ...profile, outfit: outfitId, nudgeDone: true };
  });
}

/** Put an owned item in a spot. Any old item in that spot goes back to the tray; a moved item leaves its old spot. */
export function placeDecor(state: HomeState, profileId: string, itemId: DecorId, spotId: SpotId): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (!profile.decor.includes(itemId)) return profile;
    const placements: Partial<Record<SpotId, DecorId>> = {};
    for (const spot of ROOM_SPOTS) {
      const placed = profile.placements[spot.id];
      if (!placed) continue;
      if (placed === itemId) continue; // moving this item clears its old spot
      if (spot.id === spotId) continue; // swapped out by the new item
      placements[spot.id] = placed;
    }
    placements[spotId] = itemId;
    return { ...profile, placements, nudgeDone: true };
  });
}

/** Take the item out of a spot. It goes back to the shelf, still owned. */
export function removeDecor(state: HomeState, profileId: string, spotId: SpotId): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (!profile.placements[spotId]) return profile;
    const placements = { ...profile.placements };
    delete placements[spotId];
    return { ...profile, placements, nudgeDone: true };
  });
}

export function placeOf(profile: ProfileHome, itemId: DecorId): SpotId | null {
  for (const spot of ROOM_SPOTS) {
    if (profile.placements[spot.id] === itemId) return spot.id;
  }
  return null;
}

/** Mark the first-time nudge as seen. */
export function markHomeNudge(state: HomeState, profileId: string): HomeState {
  return updateProfile(state, profileId, (profile) => (profile.nudgeDone ? profile : { ...profile, nudgeDone: true }));
}

/* ------------------------------------------------------------------ */
/* Outfit shown on Pip everywhere                                      */
/* ------------------------------------------------------------------ */

let activeOutfitId: OutfitId | null = null;

/** App calls this each render with the active profile's outfit. */
export function setActivePipOutfit(id: OutfitId | null): void {
  activeOutfitId = isOutfitId(id) ? id : null;
}

export function getActivePipOutfit(): OutfitId | null {
  return activeOutfitId;
}
