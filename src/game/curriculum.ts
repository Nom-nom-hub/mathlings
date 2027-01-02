import {
  CANDY_LESSONS,
  GARDEN_LESSONS,
} from './curriculum-lessons-a';
import { ORCHARD_LESSONS, PICNIC_LESSONS } from './curriculum-lessons-b';
import { BAKERY_LESSONS, MOUNTAIN_LESSONS } from './curriculum-lessons-c';
import {
  DECIMAL_LESSONS,
  MEASURE_LESSONS,
  MONEY_LESSONS,
  NEGATIVE_LESSONS,
  RATIO_LESSONS,
  SHAPES_LESSONS,
  STORY_LESSONS,
  TIME_LESSONS,
} from './curriculum-lessons-d';
import { GRID_LESSONS, MISSING_LESSONS, POWERS_LESSONS } from './curriculum-lessons-e';
import {
  BAKERY_EXTRA,
  CANDY_EXTRA,
  CHANCE_LESSONS,
  DATA_LESSONS,
  GARDEN_EXTRA,
  LOGIC_LESSONS,
  MOUNTAIN_EXTRA,
  ORCHARD_EXTRA,
  PICNIC_EXTRA,
} from './curriculum-lessons-f';
import { READING_WORLDS } from './reading-curriculum';
import { SCIENCE_WORLDS } from './science-curriculum';
import { WORLD_TRAIL_WORLDS } from './world-trail-curriculum';
import { ART_WORLDS } from './art-curriculum';
import { LIFE_WORLDS } from './life-curriculum';
import { SUMMIT_WORLDS, SUMMIT_WORLD_IDS } from './curriculum-summit';
import { ROUND33_WORLDS } from './curriculum-round33';
import type { Lesson, LessonIcon, LessonId, RegionId, World, WorldId, WorldIcon } from './types';

/* ------------------------------------------------------------------ */
/* Worlds: one long journey in four regions                            */
/* ------------------------------------------------------------------ */

export const WORLDS: World[] = [
  {
    id: 'candy',
    index: 0,
    name: 'Candy Cove',
    subtitle: 'Addition and Subtraction within 20',
    blurb: 'Count on, make ten and hop along the candy path.',
    color: '#FF7A59',
    colorDark: '#B83C20',
    accent: '#FFD447',
    icon: 'candy',
    region: 'candy',
    lessons: [...CANDY_LESSONS, ...CANDY_EXTRA],
  },
  {
    id: 'garden',
    index: 1,
    name: 'Tens & Ones Garden',
    subtitle: 'Numbers to 100',
    blurb: 'Count by 2s, 5s and 10s in the bean rows.',
    color: '#22A778',
    colorDark: '#0E6B52',
    accent: '#FFE066',
    icon: 'garden',
    region: 'candy',
    lessons: [...GARDEN_LESSONS, ...GARDEN_EXTRA],
  },
  {
    id: 'orchard',
    index: 2,
    name: 'Array Orchard',
    subtitle: 'Multiplication',
    blurb: 'Rows of fruit trees show you how to multiply.',
    color: '#E8503A',
    colorDark: '#A82A1C',
    accent: '#FFD447',
    icon: 'orchard',
    region: 'candy',
    lessons: [...ORCHARD_LESSONS, ...ORCHARD_EXTRA],
  },
  {
    id: 'picnic',
    index: 3,
    name: 'Sharing Picnic',
    subtitle: 'Division',
    blurb: 'Share berries fairly and make equal groups.',
    color: '#3E9FE8',
    colorDark: '#1A66B5',
    accent: '#58C9A5',
    icon: 'picnic',
    region: 'candy',
    lessons: [...PICNIC_LESSONS, ...PICNIC_EXTRA],
  },
  {
    id: 'bakery',
    index: 4,
    name: 'Fraction Pie Bakery',
    subtitle: 'Fractions',
    blurb: 'Cut pies into equal parts and name them.',
    color: '#E0558F',
    colorDark: '#9C2A5E',
    accent: '#FFD447',
    icon: 'bakery',
    region: 'candy',
    lessons: [...BAKERY_LESSONS, ...BAKERY_EXTRA],
  },
  {
    id: 'money',
    index: 5,
    name: 'Money Market',
    subtitle: 'Money: coins, notes and change',
    blurb: 'Add coins and notes, pay for things and count change.',
    color: '#D99A1F',
    colorDark: '#8F5E00',
    accent: '#FFE066',
    icon: 'money',
    region: 'garden',
    lessons: MONEY_LESSONS,
  },
  {
    id: 'time',
    index: 6,
    name: 'Clock Tower',
    subtitle: 'Telling Time',
    blurb: 'Read the clock face: o’clock, half past and minutes.',
    color: '#3E9FE8',
    colorDark: '#1A66B5',
    accent: '#FFE066',
    icon: 'time',
    region: 'garden',
    lessons: TIME_LESSONS,
  },
  {
    id: 'shapes',
    index: 7,
    name: 'Shape Patch',
    subtitle: 'Shapes and Patterns',
    blurb: 'Count sides and corners, spot patterns and symmetry.',
    color: '#E0558F',
    colorDark: '#9C2A5E',
    accent: '#FFE066',
    icon: 'shapes',
    region: 'garden',
    lessons: SHAPES_LESSONS,
  },
  {
    id: 'measure',
    index: 8,
    name: 'Measure Meadow',
    subtitle: 'Measurement',
    blurb: 'Longer and shorter, heavier and lighter, cubes and units.',
    color: '#22A778',
    colorDark: '#0E6B52',
    accent: '#FFD447',
    icon: 'measure',
    region: 'garden',
    lessons: MEASURE_LESSONS,
  },
  {
    id: 'story',
    index: 9,
    name: 'Story Grove',
    subtitle: 'Story Problems',
    blurb: 'Read the story, then solve it in one or two steps.',
    color: '#7C8FF0',
    colorDark: '#3A4BB5',
    accent: '#FFE066',
    icon: 'story',
    region: 'garden',
    lessons: STORY_LESSONS,
  },
  {
    id: 'decimal',
    index: 10,
    name: 'Decimal Peak',
    subtitle: 'Decimals and Percents',
    blurb: 'Tenths, hundredths, money with a point and 50%, 25%, 10%.',
    color: '#FF8A5C',
    colorDark: '#B84A20',
    accent: '#FFE066',
    icon: 'decimal',
    region: 'mountain',
    lessons: DECIMAL_LESSONS,
  },
  {
    id: 'negative',
    index: 11,
    name: 'Below-Zero Ridge',
    subtitle: 'Negative Numbers',
    blurb: 'Step below zero on the number line and read cold temperatures.',
    color: '#5B9BE8',
    colorDark: '#2358A8',
    accent: '#FFFFFF',
    icon: 'negative',
    region: 'mountain',
    lessons: NEGATIVE_LESSONS,
  },
  {
    id: 'ratio',
    index: 12,
    name: 'Ratio Rapids',
    subtitle: 'Ratios and Rates',
    blurb: 'For every 2 there are 3: scale recipes, speed and price.',
    color: '#E8405A',
    colorDark: '#A01C34',
    accent: '#FFE066',
    icon: 'ratio',
    region: 'mountain',
    lessons: RATIO_LESSONS,
  },
  {
    id: 'mountain',
    index: 13,
    name: 'Big Number Mountain',
    subtitle: 'Big Numbers and Mixed Challenge',
    blurb: 'Climb big numbers up to 1000 and mix everything you know.',
    color: '#5B6FD6',
    colorDark: '#2E3F9E',
    accent: '#FFC83D',
    icon: 'mountain',
    region: 'mountain',
    lessons: [...MOUNTAIN_LESSONS, ...MOUNTAIN_EXTRA],
  },
  {
    id: 'powers',
    index: 14,
    name: 'Power Peaks',
    subtitle: 'Powers and Doubling',
    blurb: 'Double again and again, find squares and see powers grow.',
    color: '#E86A33',
    colorDark: '#A63E12',
    accent: '#FFE066',
    icon: 'powers',
    region: 'mountain',
    lessons: POWERS_LESSONS,
  },
  {
    id: 'missing',
    index: 15,
    name: 'Mystery Box Canyon',
    subtitle: 'Find the Missing Number',
    blurb: 'Find the hidden number in the box, on the balance and with x.',
    color: '#9A6BFF',
    colorDark: '#5B36B8',
    accent: '#FFE066',
    icon: 'missing',
    region: 'mountain',
    lessons: MISSING_LESSONS,
  },
  {
    id: 'grid',
    index: 16,
    name: 'Treasure Map Bay',
    subtitle: 'Map and Coordinates',
    blurb: 'Read the map: go across, then up, and find the treasure.',
    color: '#1F9FB8',
    colorDark: '#0B6478',
    accent: '#FFE066',
    icon: 'grid',
    region: 'mountain',
    lessons: GRID_LESSONS,
  },
  {
    id: 'lagoon',
    index: 17,
    name: 'Lucky Lagoon',
    subtitle: 'Chance and Probability',
    blurb: 'Always, sometimes or never: bags, dice, coins and spinners.',
    color: '#33B7A0',
    colorDark: '#12786A',
    accent: '#FFE066',
    icon: 'lagoon',
    region: 'shores',
    lessons: CHANCE_LESSONS,
  },
  {
    id: 'riddle',
    index: 18,
    name: 'Riddle Ruins',
    subtitle: 'Logic Puzzles',
    blurb: 'Patterns, odd ones out, clues and if-then rules.',
    color: '#A9743F',
    colorDark: '#6E4520',
    accent: '#FFD447',
    icon: 'riddle',
    region: 'shores',
    lessons: LOGIC_LESSONS,
  },
  {
    id: 'charts',
    index: 19,
    name: 'Chart Cliffs',
    subtitle: 'Data and Graphs',
    blurb: 'Read picture graphs, bar charts, tallies and tables.',
    color: '#5A8FE0',
    colorDark: '#2A5CA8',
    accent: '#FFE066',
    icon: 'charts',
    region: 'shores',
    lessons: DATA_LESSONS,
  },
  // Round 12: the Reading Trail, after the four math regions.
  ...READING_WORLDS.map((rw, wi): World => ({
    id: rw.id,
    index: 20 + wi,
    name: rw.name,
    subtitle: rw.subtitle,
    blurb: rw.blurb,
    color: rw.color,
    colorDark: rw.colorDark,
    accent: rw.accent,
    icon: rw.icon,
    region: 'woods',
    subject: 'reading',
    lessons: rw.lessons.map((rl, li): Lesson => ({
      id: rl.id,
      worldId: rw.id,
      index: li,
      title: rl.title,
      short: rl.short,
      blurb: rl.blurb,
      icon: rl.icon,
      color: rl.color,
      colorDark: rl.colorDark,
      teach: [],
      guidedCount: 4,
      challengeCount: 2,
    })),
  })),
  // Round 17: the Science Trail, after the Reading Trail.
  ...SCIENCE_WORLDS.map((sw, si): World => ({
    id: sw.id,
    index: 26 + si,
    name: sw.name,
    subtitle: sw.subtitle,
    blurb: sw.blurb,
    color: sw.color,
    colorDark: sw.colorDark,
    accent: sw.accent,
    icon: sw.icon,
    region: 'science',
    subject: 'science',
    lessons: sw.lessons.map((sl, li): Lesson => ({
      id: sl.id,
      worldId: sw.id,
      index: li,
      title: sl.title,
      short: sl.short,
      blurb: sl.blurb,
      icon: sl.icon,
      color: sl.color,
      colorDark: sl.colorDark,
      teach: [],
      guidedCount: 4,
      challengeCount: 2,
    })),
  })),
  // Round 18: the World Trail, after the Science Trail.
  ...WORLD_TRAIL_WORLDS.map((ww, wi): World => ({
    id: ww.id,
    index: 32 + wi,
    name: ww.name,
    subtitle: ww.subtitle,
    blurb: ww.blurb,
    color: ww.color,
    colorDark: ww.colorDark,
    accent: ww.accent,
    icon: ww.icon,
    region: 'world',
    subject: 'world',
    lessons: ww.lessons.map((wl, li): Lesson => ({
      id: wl.id,
      worldId: ww.id,
      index: li,
      title: wl.title,
      short: wl.short,
      blurb: wl.blurb,
      icon: wl.icon,
      color: wl.color,
      colorDark: wl.colorDark,
      teach: [],
      guidedCount: 4,
      challengeCount: 2,
    })),
  })),
  // Round 19: the Art and Music trail, after the World Trail.
  ...ART_WORLDS.map((aw, ai): World => ({
    id: aw.id,
    index: 38 + ai,
    name: aw.name,
    subtitle: aw.subtitle,
    blurb: aw.blurb,
    color: aw.color,
    colorDark: aw.colorDark,
    accent: aw.accent,
    icon: aw.icon,
    region: 'art',
    subject: 'art',
    lessons: aw.lessons.map((al, li): Lesson => ({
      id: al.id,
      worldId: aw.id,
      index: li,
      title: al.title,
      short: al.short,
      blurb: al.blurb,
      icon: al.icon,
      color: al.color,
      colorDark: al.colorDark,
      teach: [],
      guidedCount: 4,
      challengeCount: 2,
    })),
  })),
  // Round 20: the Life Skills trail, after Art and Music.
  ...LIFE_WORLDS.map((lw, li): World => ({
    id: lw.id,
    index: 44 + li,
    name: lw.name,
    subtitle: lw.subtitle,
    blurb: lw.blurb,
    color: lw.color,
    colorDark: lw.colorDark,
    accent: lw.accent,
    icon: lw.icon,
    region: 'life',
    subject: 'life',
    lessons: lw.lessons.map((ll, i): Lesson => ({
      id: ll.id,
      worldId: lw.id,
      index: i,
      title: ll.title,
      short: ll.short,
      blurb: ll.blurb,
      icon: ll.icon,
      color: ll.color,
      colorDark: ll.colorDark,
      teach: [],
      guidedCount: 4,
      challengeCount: 2,
    })),
  })),
  // Round 21: Summit, the sixth maths region (top of the maths trail).
  ...SUMMIT_WORLDS.map((sw, si): World => ({
    id: sw.id,
    index: 50 + si,
    name: sw.name,
    subtitle: sw.subtitle,
    blurb: sw.blurb,
    color: sw.color,
    colorDark: sw.colorDark,
    accent: sw.accent,
    icon: sw.icon,
    region: 'summit',
    lessons: sw.lessons,
  })),
  // Round 33: five deeper maths worlds after Summit.
  ...ROUND33_WORLDS.map((rw, ri): World => ({
    id: rw.id,
    index: 54 + ri,
    name: rw.name,
    subtitle: rw.subtitle,
    blurb: rw.blurb,
    color: rw.color,
    colorDark: rw.colorDark,
    accent: rw.accent,
    icon: rw.icon,
    region: 'summit',
    lessons: rw.lessons,
  })),
];

/* ------------------------------------------------------------------ */
/* Regions: Candy Trail, Garden, Mountain, Puzzle Shores, Woods, Science, World, Art and Life Skills */
/* ------------------------------------------------------------------ */

export type Region = {
  id: RegionId;
  name: string;
  tagline: string;
  color: string;
  colorDark: string;
  soft: string;
};

export const REGIONS: Region[] = [
  {
    id: 'candy',
    name: 'Candy Trail',
    tagline: 'Where the journey starts',
    color: '#FFB627',
    colorDark: '#B87800',
    soft: '#FFF3D6',
  },
  {
    id: 'garden',
    name: 'Garden of Numbers',
    tagline: 'Money, time, shapes, measuring and stories',
    color: '#3DB58A',
    colorDark: '#1A7A5C',
    soft: '#E5F8F1',
  },
  {
    id: 'mountain',
    name: 'Mountain Peaks',
    tagline: 'Decimals, negatives, ratios, powers and maps',
    color: '#6A82E8',
    colorDark: '#3448B0',
    soft: '#E9EDFF',
  },
  {
    id: 'shores',
    name: 'Puzzle Shores',
    tagline: 'Chance, logic puzzles and graphs',
    color: '#1FB3A0',
    colorDark: '#0E7A6E',
    soft: '#DFF8F3',
  },
  {
    id: 'woods',
    name: 'Word Woods',
    tagline: 'Reading: letter sounds, words and stories',
    color: '#2F9E6A',
    colorDark: '#1B6B43',
    soft: '#E7F6E8',
  },
  {
    id: 'science',
    name: 'Science Trail',
    tagline: 'Science: weather, plants, body, light, materials and space',
    color: '#7A5CD6',
    colorDark: '#4830A0',
    soft: '#F0EAFF',
  },
  {
    id: 'world',
    name: 'World Trail',
    tagline: 'World: streets, maps, land, weather, people and care',
    color: '#C86A2E',
    colorDark: '#8A4412',
    soft: '#FFF0DF',
  },
  {
    id: 'art',
    name: 'Art and Music Trail',
    tagline: 'Art and Music: colours, drawing, craft, rhythm, singing and looking at art',
    color: '#C25A9E',
    colorDark: '#8A2E6E',
    soft: '#FFE8F4',
  },
  {
    id: 'life',
    name: 'Life Skills Trail',
    tagline: 'Life Skills: me, clean and healthy, getting ready, food, money and getting along',
    color: '#3B9E72',
    colorDark: '#1F6A4A',
    soft: '#E5F7EC',
  },
  {
    id: 'summit',
    name: 'Summit',
    tagline: 'Summit: pre-algebra, two-step problems, chance and data, big numbers and patterns',
    color: '#6E62E0',
    colorDark: '#3E30A4',
    soft: '#EEEAFF',
  },
];

export const REGION_BY_ID: Record<RegionId, Region> = REGIONS.reduce(
  (map, region) => {
    map[region.id] = region;
    return map;
  },
  {} as Record<RegionId, Region>,
);

/** Worlds in journey order for one region. */
export function worldsInRegion(regionId: RegionId): World[] {
  return WORLDS.filter((w) => w.region === regionId);
}

export const LESSONS: Lesson[] = WORLDS.reduce<Lesson[]>((all, world) => all.concat(world.lessons), []);

export const WORLD_BY_ID: Record<WorldId, World> = WORLDS.reduce(
  (map, world) => {
    map[world.id] = world;
    return map;
  },
  {} as Record<WorldId, World>,
);

/** Math worlds only: Quick Play and math problem tests ignore the reading worlds. */
export const MATH_WORLDS: World[] = WORLDS.filter((w) => w.region !== 'woods' && w.region !== 'science' && w.region !== 'world' && w.region !== 'art' && w.region !== 'life');
export const READING_WORLD_IDS = READING_WORLDS.map((w) => w.id);
export const SCIENCE_WORLD_IDS = SCIENCE_WORLDS.map((w) => w.id);
export const WORLD_TRAIL_WORLD_IDS = WORLD_TRAIL_WORLDS.map((w) => w.id);
export const ART_WORLD_IDS = ART_WORLDS.map((w) => w.id);
export const LIFE_WORLD_IDS = LIFE_WORLDS.map((w) => w.id);
export const SUMMIT_WORLD_IDS_LIST = [...SUMMIT_WORLD_IDS];

/** Round 1 compatibility alias. */
export const WORLD = {
  name: 'Candy Cove',
  subtitle: 'Addition and Subtraction within 20',
};

export function getLesson(id: LessonId): Lesson {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error(`Unknown lesson ${id}`);
  return lesson;
}

export function getWorld(id: WorldId): World {
  const world = WORLD_BY_ID[id];
  if (!world) throw new Error(`Unknown world ${id}`);
  return world;
}

/** Kept for convenience: the icon names, typed. */
export type { LessonIcon, WorldIcon };
