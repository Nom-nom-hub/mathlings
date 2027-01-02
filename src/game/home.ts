/**
 * Round 38: Pip's Home.
 * Decorations for Pip's room and outfits for Pip, bought with the yummies the
 * kid already earns. All of this lives under its own key, per kid profile,
 * so old saves and the daily quest are never touched.
 *
 * Round 41: a bigger room with wall and floor slots, 22 new decorations, and
 * clothing slots so Pip can wear one piece from each slot at the same time.
 */
import { totalYummies } from './growth';
import type { SaveState, StorageLike } from './storage';

export const HOME_KEY = 'piptrail.home.v1';

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

export type DecorZone = 'wall' | 'floor' | 'special';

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
  | 'book-stack'
  // Round 41: wall decorations
  | 'cloud-mobile'
  | 'rainbow-poster'
  | 'cuckoo-clock'
  | 'star-lights'
  | 'dino-poster'
  | 'oval-mirror'
  | 'family-frame'
  | 'moon-poster'
  // Round 41: floor decorations
  | 'bean-bag'
  | 'toy-train'
  | 'little-drum'
  | 'sleepy-puppy'
  | 'block-castle'
  | 'big-plant'
  | 'cushion-pile'
  | 'paint-easel'
  | 'desk-globe'
  | 'tiny-piano'
  // Round 41: special decorations (fit on the wall or the floor)
  | 'balloon-bunch'
  | 'happy-kite'
  | 'beep-robot'
  | 'star-tent';

export type OutfitSlot = 'head' | 'face' | 'top' | 'bottoms' | 'shoes' | 'extra';

export type OutfitId =
  // head
  | 'sunhat'
  | 'flower-crown'
  | 'wizard-hat'
  | 'party-crown'
  | 'explorer-hat'
  | 'space-helmet'
  // face
  | 'round-glasses'
  | 'star-shades'
  | 'fox-mask'
  | 'hero-mask'
  // top
  | 'scarf'
  | 'striped-tee'
  | 'painter-overalls'
  | 'raincoat'
  | 'cozy-hoodie'
  // bottoms
  | 'denim-shorts'
  | 'rainbow-skirt'
  | 'star-trousers'
  // shoes
  | 'red-boots'
  | 'sunny-sneakers'
  | 'bunny-slippers'
  // extra
  | 'star-cape'
  | 'fairy-wings'
  | 'explorer-pack'
  | 'balloon-string'
  | 'magic-wand';

export type SpotId =
  // wall
  | 'window'
  | 'shelf'
  | 'hook'
  | 'wall-top-left'
  | 'wall-top-mid'
  | 'wall-mid-left'
  | 'wall-gap'
  | 'wall-high'
  // floor
  | 'rug'
  | 'table'
  | 'floor-back-left'
  | 'floor-back-mid'
  | 'floor-back-center'
  | 'floor-back-right'
  | 'floor-front-right'
  | 'floor-mid-left';

export type DecorItem = {
  id: DecorId;
  name: string;
  price: number;
  zone: DecorZone;
};


export type OutfitItem = {
  id: OutfitId;
  name: string;
  price: number;
  /** Short line for the outfit card. */
  note: string;
  slot: OutfitSlot;
};

export type OutfitSlotInfo = {
  id: OutfitSlot;
  name: string;
  hint: string;
};

export type RoomSpot = {
  id: SpotId;
  name: string;
  zone: 'wall' | 'floor';
};

export type DecorGroup = {
  zone: DecorZone;
  name: string;
  note: string;
};

/** Low prices, so a kid can buy a few quickly from normal lesson yummies. */
export const DECOR_ITEMS: DecorItem[] = [
  // Existing 10 from Round 38.
  { id: 'sunny-rug', name: 'Sunny Rug', price: 0, zone: 'floor' },
  { id: 'cosy-cushion', name: 'Cosy Cushion', price: 3, zone: 'floor' },
  { id: 'book-stack', name: 'Book Stack', price: 3, zone: 'floor' },
  { id: 'star-frame', name: 'Star Frame', price: 4, zone: 'wall' },
  { id: 'teddy-bear', name: 'Teddy Bear', price: 4, zone: 'floor' },
  { id: 'potted-plant', name: 'Potted Plant', price: 5, zone: 'floor' },
  { id: 'bunting', name: 'Party Bunting', price: 5, zone: 'wall' },
  { id: 'toy-rocket', name: 'Toy Rocket', price: 5, zone: 'floor' },
  { id: 'fish-bowl', name: 'Fish Bowl', price: 6, zone: 'floor' },
  { id: 'moon-lamp', name: 'Moon Lamp', price: 6, zone: 'floor' },
  // Round 41 wall decorations.
  { id: 'cloud-mobile', name: 'Cloud Mobile', price: 4, zone: 'wall' },
  { id: 'rainbow-poster', name: 'Rainbow Poster', price: 5, zone: 'wall' },
  { id: 'cuckoo-clock', name: 'Cuckoo Clock', price: 6, zone: 'wall' },
  { id: 'star-lights', name: 'Star Lights', price: 7, zone: 'wall' },
  { id: 'dino-poster', name: 'Dino Poster', price: 8, zone: 'wall' },
  { id: 'oval-mirror', name: 'Oval Mirror', price: 9, zone: 'wall' },
  { id: 'family-frame', name: 'Family Frame', price: 10, zone: 'wall' },
  { id: 'moon-poster', name: 'Moon Poster', price: 12, zone: 'wall' },
  // Round 41 floor decorations.
  { id: 'bean-bag', name: 'Bean Bag', price: 5, zone: 'floor' },
  { id: 'toy-train', name: 'Toy Train', price: 6, zone: 'floor' },
  { id: 'little-drum', name: 'Little Drum', price: 6, zone: 'floor' },
  { id: 'sleepy-puppy', name: 'Sleepy Puppy', price: 7, zone: 'floor' },
  { id: 'block-castle', name: 'Block Castle', price: 8, zone: 'floor' },
  { id: 'big-plant', name: 'Big Bean Plant', price: 9, zone: 'floor' },
  { id: 'cushion-pile', name: 'Cushion Pile', price: 10, zone: 'floor' },
  { id: 'paint-easel', name: 'Paint Easel', price: 12, zone: 'floor' },
  { id: 'desk-globe', name: 'Desk Globe', price: 14, zone: 'floor' },
  { id: 'tiny-piano', name: 'Tiny Piano', price: 16, zone: 'floor' },
  // Round 41 special decorations.
  { id: 'balloon-bunch', name: 'Balloon Bunch', price: 6, zone: 'special' },
  { id: 'happy-kite', name: 'Happy Kite', price: 8, zone: 'special' },
  { id: 'beep-robot', name: 'Beep Robot', price: 14, zone: 'special' },
  { id: 'star-tent', name: 'Star Tent', price: 18, zone: 'special' },
];

export const DECOR_GROUPS: DecorGroup[] = [
  { zone: 'wall', name: 'Wall things', note: 'These go on the wall.' },
  { zone: 'floor', name: 'Floor things', note: 'These go on the floor.' },
  { zone: 'special', name: 'Special things', note: 'These go on the wall or the floor.' },
];

export const OUTFIT_SLOTS: OutfitSlotInfo[] = [
  { id: 'head', name: 'Hat or head', hint: 'On top of Pip' },
  { id: 'face', name: 'Face', hint: 'Glasses and masks' },
  { id: 'top', name: 'Top', hint: 'On the body' },
  { id: 'bottoms', name: 'Bottoms', hint: 'Shorts, skirts and trousers' },
  { id: 'shoes', name: 'Shoes', hint: 'On the feet' },
  { id: 'extra', name: 'Wings, cape or held', hint: 'A special extra' },
];

export const OUTFIT_ITEMS: OutfitItem[] = [
  // Head
  { id: 'sunhat', name: 'Sun Hat', price: 5, note: 'A wide straw hat for sunny days.', slot: 'head' },
  { id: 'flower-crown', name: 'Flower Crown', price: 6, note: 'A ring of happy flowers.', slot: 'head' },
  { id: 'wizard-hat', name: 'Wizard Hat', price: 7, note: 'A tall hat full of stars.', slot: 'head' },
  { id: 'party-crown', name: 'Party Crown', price: 6, note: 'A gold crown for party time.', slot: 'head' },
  { id: 'explorer-hat', name: 'Explorer Hat', price: 8, note: 'A smart hat for big adventures.', slot: 'head' },
  { id: 'space-helmet', name: 'Space Helmet', price: 12, note: 'A shiny helmet for moon trips.', slot: 'head' },
  // Face
  { id: 'round-glasses', name: 'Round Glasses', price: 6, note: 'Clever round glasses.', slot: 'face' },
  { id: 'star-shades', name: 'Star Shades', price: 8, note: 'Cool shades with star shine.', slot: 'face' },
  { id: 'fox-mask', name: 'Fox Mask', price: 9, note: 'A pointy fox face mask.', slot: 'face' },
  { id: 'hero-mask', name: 'Hero Mask', price: 10, note: 'A bright mask for little heroes.', slot: 'face' },
  // Top
  { id: 'scarf', name: 'Cosy Scarf', price: 6, note: 'A warm striped scarf.', slot: 'top' },
  { id: 'striped-tee', name: 'Striped Tee', price: 6, note: 'A happy striped T-shirt.', slot: 'top' },
  { id: 'painter-overalls', name: 'Painter Overalls', price: 9, note: 'Overalls with a paint pocket.', slot: 'top' },
  { id: 'cozy-hoodie', name: 'Cozy Hoodie', price: 10, note: 'A soft hoodie with a big pocket.', slot: 'top' },
  { id: 'raincoat', name: 'Raincoat', price: 11, note: 'A bright raincoat for puddle days.', slot: 'top' },
  // Bottoms
  { id: 'denim-shorts', name: 'Denim Shorts', price: 6, note: 'Comfy shorts for playing outside.', slot: 'bottoms' },
  { id: 'rainbow-skirt', name: 'Rainbow Skirt', price: 7, note: 'A twirly rainbow skirt.', slot: 'bottoms' },
  { id: 'star-trousers', name: 'Star Trousers', price: 9, note: 'Trousers with star patches.', slot: 'bottoms' },
  // Shoes
  { id: 'red-boots', name: 'Red Boots', price: 6, note: 'Sturdy boots for jumping in leaves.', slot: 'shoes' },
  { id: 'sunny-sneakers', name: 'Sunny Sneakers', price: 7, note: 'Bouncy sneakers with yellow laces.', slot: 'shoes' },
  { id: 'bunny-slippers', name: 'Bunny Slippers', price: 8, note: 'Fluffy slippers with bunny ears.', slot: 'shoes' },
  // Extra
  { id: 'star-cape', name: 'Star Cape', price: 8, note: 'A cape that flaps in the wind.', slot: 'extra' },
  { id: 'fairy-wings', name: 'Fairy Wings', price: 10, note: 'Shimmery wings for tiny flights.', slot: 'extra' },
  { id: 'explorer-pack', name: 'Explorer Pack', price: 9, note: 'A little backpack for snacks and maps.', slot: 'extra' },
  { id: 'balloon-string', name: 'Balloon String', price: 7, note: 'A bright balloon to hold.', slot: 'extra' },
  { id: 'magic-wand', name: 'Magic Wand', price: 8, note: 'A wand with a twinkly star.', slot: 'extra' },
];

export const ROOM_SPOTS: RoomSpot[] = [
  // Wall slots: old three first, then five new ones.
  { id: 'window', name: 'Window sill', zone: 'wall' },
  { id: 'shelf', name: 'Wall shelf', zone: 'wall' },
  { id: 'hook', name: 'Wall hook', zone: 'wall' },
  { id: 'wall-top-left', name: 'Top left wall', zone: 'wall' },
  { id: 'wall-top-mid', name: 'Top middle wall', zone: 'wall' },
  { id: 'wall-mid-left', name: 'Middle left wall', zone: 'wall' },
  { id: 'wall-gap', name: 'Wall spot by the window', zone: 'wall' },
  { id: 'wall-high', name: 'High wall spot', zone: 'wall' },
  // Floor slots: old two first, then six new ones.
  { id: 'rug', name: 'Floor', zone: 'floor' },
  { id: 'table', name: 'Side table', zone: 'floor' },
  { id: 'floor-back-left', name: 'Left floor', zone: 'floor' },
  { id: 'floor-back-mid', name: 'Back floor', zone: 'floor' },
  { id: 'floor-back-center', name: 'Middle floor', zone: 'floor' },
  { id: 'floor-back-right', name: 'Right floor', zone: 'floor' },
  { id: 'floor-front-right', name: 'Front right floor', zone: 'floor' },
  { id: 'floor-mid-left', name: 'Front left floor', zone: 'floor' },
];

export const FREE_DECOR: DecorId = 'sunny-rug';
export const FREE_SPOT: SpotId = 'rug';
/** The room can hold one thing in every slot at the same time. */
export const MAX_PLACED = ROOM_SPOTS.length;

const DECOR_IDS = DECOR_ITEMS.map((d) => d.id);
const OUTFIT_IDS = OUTFIT_ITEMS.map((o) => o.id);
const SPOT_IDS = ROOM_SPOTS.map((s) => s.id);
const SLOT_IDS = OUTFIT_SLOTS.map((s) => s.id);

export function decorItem(id: DecorId): DecorItem {
  return DECOR_ITEMS.find((d) => d.id === id) ?? DECOR_ITEMS[0];
}

export function outfitItem(id: OutfitId): OutfitItem {
  return OUTFIT_ITEMS.find((o) => o.id === id) ?? OUTFIT_ITEMS[0];
}

export function outfitSlotInfo(id: OutfitSlot): OutfitSlotInfo {
  return OUTFIT_SLOTS.find((s) => s.id === id) ?? OUTFIT_SLOTS[0];
}

export function decorInZone(zone: DecorZone): DecorItem[] {
  return DECOR_ITEMS.filter((d) => d.zone === zone);
}

export function outfitsInSlot(slot: OutfitSlot): OutfitItem[] {
  return OUTFIT_ITEMS.filter((o) => o.slot === slot);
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

export function isOutfitSlot(value: unknown): value is OutfitSlot {
  return typeof value === 'string' && SLOT_IDS.includes(value as OutfitSlot);
}

/** True when this kind of decoration fits in this kind of slot. */
export function canPlaceInZone(itemZone: DecorZone, spotZone: 'wall' | 'floor'): boolean {
  return itemZone === 'special' || itemZone === spotZone;
}

export function canPlaceDecorAt(itemId: DecorId, spotId: SpotId): boolean {
  const item = DECOR_ITEMS.find((d) => d.id === itemId);
  const spot = ROOM_SPOTS.find((s) => s.id === spotId);
  if (!item || !spot) return false;
  return canPlaceInZone(item.zone, spot.zone);
}

/* ------------------------------------------------------------------ */
/* Per-profile state                                                   */
/* ------------------------------------------------------------------ */

/** One worn piece per clothing slot. */
export type WornOutfits = Partial<Record<OutfitSlot, OutfitId>>;

export type ProfileHome = {
  decor: DecorId[];
  placements: Partial<Record<SpotId, DecorId>>;
  outfits: OutfitId[];
  /** Round 41: what Pip wears now, one piece per slot. */
  wear: WornOutfits;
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

export function emptyWear(): WornOutfits {
  return {};
}

export function defaultProfileHome(): ProfileHome {
  return {
    decor: [FREE_DECOR],
    placements: { [FREE_SPOT]: FREE_DECOR },
    outfits: [],
    wear: {},
    spent: 0,
    nudgeDone: false,
  };
}

export function getProfileHome(state: HomeState, profileId: string): ProfileHome {
  return state.profiles[profileId] ?? defaultProfileHome();
}

/** Clean a wear map so each slot holds at most one owned piece of that slot. */
function cleanWear(raw: unknown, outfits: OutfitId[]): WornOutfits {
  const wear: WornOutfits = {};
  if (!raw || typeof raw !== 'object') return wear;
  for (const slot of OUTFIT_SLOTS) {
    const id = (raw as Record<string, unknown>)[slot.id];
    if (!isOutfitId(id) || !outfits.includes(id)) continue;
    if (outfitItem(id).slot !== slot.id) continue;
    wear[slot.id] = id;
  }
  return wear;
}

function cleanProfileHome(raw: unknown): ProfileHome {
  if (!raw || typeof raw !== 'object') return defaultProfileHome();
  const item = raw as Partial<ProfileHome> & { outfit?: unknown };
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
      if (!canPlaceDecorAt(placed, spot.id)) continue;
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

  let wear = cleanWear(item.wear, outfits);
  // Round 38 saves held one outfit string. Move it into its proper slot.
  if (Object.keys(wear).length === 0 && isOutfitId(item.outfit) && outfits.includes(item.outfit)) {
    const legacy = item.outfit;
    wear = { [outfitItem(legacy).slot]: legacy };
  }

  const spent = typeof item.spent === 'number' && Number.isFinite(item.spent) && item.spent > 0 ? Math.floor(item.spent) : 0;
  return {
    decor,
    placements,
    outfits,
    wear,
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

/** Buy a clothing piece if needed, then put it in its slot. */
export function buyOutfit(state: HomeState, profileId: string, outfitId: OutfitId, save: SaveState): HomeState {
  const outfit = OUTFIT_ITEMS.find((o) => o.id === outfitId);
  if (!outfit) return state;
  return updateProfile(state, profileId, (profile) => {
    if (profile.outfits.includes(outfitId)) {
      return { ...profile, wear: { ...profile.wear, [outfit.slot]: outfitId }, nudgeDone: true };
    }
    if (availableYummies(save, profile) < outfit.price) return profile;
    return {
      ...profile,
      outfits: [...profile.outfits, outfitId],
      wear: { ...profile.wear, [outfit.slot]: outfitId },
      spent: profile.spent + outfit.price,
      nudgeDone: true,
    };
  });
}

/** Put an owned piece in its slot. Replaces only that slot. */
export function wearOutfit(state: HomeState, profileId: string, outfitId: OutfitId): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (!profile.outfits.includes(outfitId)) return profile;
    const slot = outfitItem(outfitId).slot;
    if (profile.wear[slot] === outfitId) return profile;
    return { ...profile, wear: { ...profile.wear, [slot]: outfitId }, nudgeDone: true };
  });
}

/** Take off one slot. The piece stays owned. */
export function takeOffSlot(state: HomeState, profileId: string, slot: OutfitSlot): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (!profile.wear[slot]) return profile;
    const wear = { ...profile.wear };
    delete wear[slot];
    return { ...profile, wear, nudgeDone: true };
  });
}

/**
 * Old Round 38 action: put an owned outfit on Pip, or take all clothes off
 * with null. Each piece now goes in its own slot.
 */
export function equipOutfit(state: HomeState, profileId: string, outfitId: OutfitId | null): HomeState {
  if (outfitId === null) {
    return updateProfile(state, profileId, (profile) => {
      if (Object.keys(profile.wear).length === 0) return profile;
      return { ...profile, wear: {} };
    });
  }
  return wearOutfit(state, profileId, outfitId);
}

/** Put an owned item in a spot that matches its zone. */
export function placeDecor(state: HomeState, profileId: string, itemId: DecorId, spotId: SpotId): HomeState {
  return updateProfile(state, profileId, (profile) => {
    if (!profile.decor.includes(itemId)) return profile;
    if (!canPlaceDecorAt(itemId, spotId)) return profile;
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

export function placedCount(profile: ProfileHome): number {
  return ROOM_SPOTS.reduce((n, s) => n + (profile.placements[s.id] ? 1 : 0), 0);
}

/** Mark the first-time nudge as seen. */
export function markHomeNudge(state: HomeState, profileId: string): HomeState {
  return updateProfile(state, profileId, (profile) => (profile.nudgeDone ? profile : { ...profile, nudgeDone: true }));
}

/* ------------------------------------------------------------------ */
/* Outfits shown on Pip everywhere                                     */
/* ------------------------------------------------------------------ */

let activeWear: WornOutfits = {};

/** Accept a wear map, a single old outfit id, or null. */
export function normalizeWear(value: WornOutfits | OutfitId | null | undefined): WornOutfits {
  if (!value) return {};
  if (typeof value === 'string') {
    if (!isOutfitId(value)) return {};
    return { [outfitItem(value).slot]: value };
  }
  const wear: WornOutfits = {};
  if (typeof value !== 'object') return wear;
  for (const slot of OUTFIT_SLOTS) {
    const id = (value as Record<string, unknown>)[slot.id];
    if (isOutfitId(id) && outfitItem(id).slot === slot.id) wear[slot.id] = id;
  }
  return wear;
}

/** App calls this each render with the active profile's worn clothes. */
export function setActivePipOutfit(value: WornOutfits | OutfitId | null): void {
  activeWear = normalizeWear(value);
}

export function getActivePipOutfit(): WornOutfits {
  return { ...activeWear };
}

export function wornCount(wear: WornOutfits): number {
  return OUTFIT_SLOTS.reduce((n, s) => n + (wear[s.id] ? 1 : 0), 0);
}
