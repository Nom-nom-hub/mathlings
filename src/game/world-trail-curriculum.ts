import type { TrailLesson, TrailWorldMeta } from './world-trail';
import { LAND_LESSONS, MAPS_LESSONS, STREET_LESSONS } from './world-trail-worlds-a';
import { CARE_LESSONS, PEOPLE_LESSONS, WEATHER_WORLD_LESSONS } from './world-trail-worlds-b';
import { withSubjectTeach } from './subject-teach';

const teach = (lessons: TrailLesson[]) => lessons.map((l) => withSubjectTeach(l, 'world'));
const STREET = teach(STREET_LESSONS);
const MAPS = teach(MAPS_LESSONS);
const LAND = teach(LAND_LESSONS);
const WEATHER_WORLD = teach(WEATHER_WORLD_LESSONS);
const PEOPLE = teach(PEOPLE_LESSONS);
const CARE = teach(CARE_LESSONS);

/** The six world worlds of the World Trail, in trail order. */
export const WORLD_TRAIL_WORLDS: TrailWorldMeta[] = [
  { id: 'our-street', name: 'Our Street', subtitle: 'Home, school, shops and road safety', blurb: 'Look around your street and learn to stay safe.', color: '#E87A3E', colorDark: '#A84A12', accent: '#FFE066', icon: 'street', lessons: STREET },
  { id: 'maps-compass', name: 'Maps and Compass', subtitle: 'Maps, keys and north south east west', blurb: 'Read maps and find your way.', color: '#3E8FB8', colorDark: '#1A5A78', accent: '#FFD447', icon: 'maps', lessons: MAPS },
  { id: 'land-water', name: 'Land and Water', subtitle: 'Hills, rivers, sea and deserts', blurb: 'Explore land and water around the world.', color: '#2FA56A', colorDark: '#136B42', accent: '#FFE066', icon: 'land', lessons: LAND },
  { id: 'weather-world', name: 'Weather Around the World', subtitle: 'Hot, cold, rain, snow and seasons', blurb: 'See how weather shapes how people live.', color: '#5B9BE8', colorDark: '#2358A8', accent: '#FFE066', icon: 'worldweather', lessons: WEATHER_WORLD },
  { id: 'people-places', name: 'People and Places', subtitle: 'Homes, foods, festivals and kindness', blurb: 'Meet people and see how they live.', color: '#C86A9A', colorDark: '#8E3464', accent: '#FFD447', icon: 'people', lessons: PEOPLE },
  { id: 'taking-care', name: 'Taking Care of Our World', subtitle: 'Bins, water, trees and recycling', blurb: 'Learn small ways to care for our world.', color: '#1FA89A', colorDark: '#0B7068', accent: '#FFE066', icon: 'care', lessons: CARE },
];

export const WORLD_TRAIL_LESSONS: TrailLesson[] = WORLD_TRAIL_WORLDS.flatMap((w) => w.lessons);

const BY_ID: Record<string, TrailLesson> = WORLD_TRAIL_LESSONS.reduce<Record<string, TrailLesson>>((map, lesson) => {
  map[lesson.id] = lesson;
  return map;
}, {});

export function isWorldTrailLesson(lessonId: string): boolean {
  return !!BY_ID[lessonId];
}

export function getWorldTrailLesson(lessonId: string): TrailLesson | undefined {
  return BY_ID[lessonId];
}

export function getWorldTrailWorld(worldId: string): TrailWorldMeta | undefined {
  return WORLD_TRAIL_WORLDS.find((w) => w.id === worldId);
}
