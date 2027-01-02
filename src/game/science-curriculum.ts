import type { ScienceLesson, ScienceWorldMeta } from './science';
import { BODY_LESSONS, PLANT_LESSONS, WEATHER_LESSONS } from './science-worlds-a';
import { LIGHT_LESSONS, MATERIALS_LESSONS, SPACE_LESSONS } from './science-worlds-b';
import { withSubjectTeach } from './subject-teach';

const teach = (lessons: ScienceLesson[]) => lessons.map((l) => withSubjectTeach(l, 'science'));
const WEATHER = teach(WEATHER_LESSONS);
const PLANT = teach(PLANT_LESSONS);
const BODY = teach(BODY_LESSONS);
const LIGHT = teach(LIGHT_LESSONS);
const MATERIALS = teach(MATERIALS_LESSONS);
const SPACE = teach(SPACE_LESSONS);

/** The six science worlds of the Science Trail, in trail order. */
export const SCIENCE_WORLDS: ScienceWorldMeta[] = [
  { id: 'weather-watch', name: 'Weather Watch', subtitle: 'Sun, clouds, rain and seasons', blurb: 'Look at the sky and name the weather.', color: '#3E9FE8', colorDark: '#1A66B5', accent: '#FFE066', icon: 'weather', lessons: WEATHER },
  { id: 'plant-patch', name: 'Plant Patch', subtitle: 'Seeds, plants and living things', blurb: 'See what plants need to grow.', color: '#4FB35A', colorDark: '#257A32', accent: '#FFE066', icon: 'plant', lessons: PLANT },
  { id: 'my-body', name: 'My Body', subtitle: 'Senses, health and feelings', blurb: 'Explore your senses and keep your body well.', color: '#E8607A', colorDark: '#A82A48', accent: '#FFE066', icon: 'body', lessons: BODY },
  { id: 'light-sound', name: 'Light and Sound', subtitle: 'Shadows, mirrors and noise', blurb: 'See how light and sound move around you.', color: '#E8A020', colorDark: '#9A6200', accent: '#FFF1A8', icon: 'light', lessons: LIGHT },
  { id: 'materials-mixing', name: 'Materials and Mixing', subtitle: 'Solids, liquids and changes', blurb: 'Sort materials and watch them change.', color: '#18A8A0', colorDark: '#0B6E6A', accent: '#FFD447', icon: 'materials', lessons: MATERIALS },
  { id: 'sky-space', name: 'Sky and Space', subtitle: 'Day, night and the stars', blurb: 'Look up at the moon, stars and planets.', color: '#5B5FD6', colorDark: '#2E319E', accent: '#FFE066', icon: 'space', lessons: SPACE },
];

export const SCIENCE_LESSONS: ScienceLesson[] = SCIENCE_WORLDS.flatMap((w) => w.lessons);

const BY_ID: Record<string, ScienceLesson> = SCIENCE_LESSONS.reduce<Record<string, ScienceLesson>>((map, lesson) => {
  map[lesson.id] = lesson;
  return map;
}, {});

export function isScienceLesson(lessonId: string): boolean {
  return !!BY_ID[lessonId];
}

export function getScienceLesson(lessonId: string): ScienceLesson | undefined {
  return BY_ID[lessonId];
}

export function getScienceWorld(worldId: string): ScienceWorldMeta | undefined {
  return SCIENCE_WORLDS.find((w) => w.id === worldId);
}
