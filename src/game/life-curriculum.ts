import type { LifeLesson, LifeWorldMeta } from './life';
import { CLEAN_LESSONS, DRESS_LESSONS, ME_LESSONS } from './life-worlds-a';
import { ALONG_LESSONS, FOOD_LESSONS, MONEY_LESSONS } from './life-worlds-b';
import { withSubjectTeach } from './subject-teach';

const teach = (lessons: LifeLesson[]) => lessons.map((l) => withSubjectTeach(l, 'life'));
const ME = teach(ME_LESSONS);
const CLEAN = teach(CLEAN_LESSONS);
const DRESS = teach(DRESS_LESSONS);
const FOOD = teach(FOOD_LESSONS);
const MONEY = teach(MONEY_LESSONS);
const ALONG = teach(ALONG_LESSONS);

/** The six Life Skills worlds, in trail order. */
export const LIFE_WORLDS: LifeWorldMeta[] = [
  { id: 'all-about-me', name: 'All About Me', subtitle: 'My name, family, feelings and what makes me special', blurb: 'Learn about you and how to care for yourself.', color: '#F0785A', colorDark: '#B04624', accent: '#FFE066', icon: 'me', lessons: ME },
  { id: 'keeping-clean', name: 'Keeping Clean and Healthy', subtitle: 'Washing, brushing, sleep, food and water', blurb: 'Learn simple ways to keep your body clean and well.', color: '#3EB8C8', colorDark: '#1A7888', accent: '#FFE066', icon: 'clean', lessons: CLEAN },
  { id: 'dressed-ready', name: 'Getting Dressed and Ready', subtitle: 'Clothes, shoes, bag and morning order', blurb: 'Learn to get dressed and ready on your own.', color: '#E8A64A', colorDark: '#A26A14', accent: '#FFF1A8', icon: 'dress', lessons: DRESS },
  { id: 'food-kitchen', name: 'Food and the Kitchen', subtitle: 'Washing fruit, safe food, snacks and table manners', blurb: 'Learn safe and helpful things to do with food.', color: '#6CC24A', colorDark: '#2E7A18', accent: '#FFE066', icon: 'food', lessons: FOOD },
  { id: 'money-shops', name: 'Money and Shops', subtitle: 'Coins, needs, saving and paying at a shop', blurb: 'Learn what money is and how to use it carefully.', color: '#D9A441', colorDark: '#8E620C', accent: '#FFD447', icon: 'coins', lessons: MONEY },
  { id: 'getting-along', name: 'Getting Along', subtitle: 'Taking turns, sharing, sorry, listening and friends', blurb: 'Learn to get along well with other people.', color: '#B57BD8', colorDark: '#703C96', accent: '#FFE066', icon: 'friends', lessons: ALONG },
];

export const LIFE_LESSONS: LifeLesson[] = LIFE_WORLDS.flatMap((w) => w.lessons);

const BY_ID: Record<string, LifeLesson> = LIFE_LESSONS.reduce<Record<string, LifeLesson>>((map, lesson) => {
  map[lesson.id] = lesson;
  return map;
}, {});

export function isLifeLesson(lessonId: string): boolean {
  return !!BY_ID[lessonId];
}

export function getLifeLesson(lessonId: string): LifeLesson | undefined {
  return BY_ID[lessonId];
}

export function getLifeWorld(worldId: string): LifeWorldMeta | undefined {
  return LIFE_WORLDS.find((w) => w.id === worldId);
}
