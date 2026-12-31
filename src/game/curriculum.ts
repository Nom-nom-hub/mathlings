import {
  CANDY_LESSONS,
  GARDEN_LESSONS,
} from './curriculum-lessons-a';
import { ORCHARD_LESSONS, PICNIC_LESSONS } from './curriculum-lessons-b';
import { BAKERY_LESSONS, MOUNTAIN_LESSONS } from './curriculum-lessons-c';
import type { Lesson, LessonIcon, LessonId, World, WorldId, WorldIcon } from './types';

/* ------------------------------------------------------------------ */
/* Worlds                                                              */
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
    lessons: CANDY_LESSONS,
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
    lessons: GARDEN_LESSONS,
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
    lessons: ORCHARD_LESSONS,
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
    lessons: PICNIC_LESSONS,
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
    lessons: BAKERY_LESSONS,
  },
  {
    id: 'mountain',
    index: 5,
    name: 'Big Number Mountain',
    subtitle: 'Big Numbers and Mixed Challenge',
    blurb: 'Climb big numbers up to 1000.',
    color: '#5B6FD6',
    colorDark: '#2E3F9E',
    accent: '#FFC83D',
    icon: 'mountain',
    lessons: MOUNTAIN_LESSONS,
  },
];

export const LESSONS: Lesson[] = WORLDS.reduce<Lesson[]>((all, world) => all.concat(world.lessons), []);

export const WORLD_BY_ID: Record<WorldId, World> = WORLDS.reduce(
  (map, world) => {
    map[world.id] = world;
    return map;
  },
  {} as Record<WorldId, World>,
);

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
