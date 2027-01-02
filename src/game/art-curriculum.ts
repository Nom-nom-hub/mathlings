import type { ArtLesson, ArtWorldMeta } from './art';
import { COLOUR_LESSONS, CRAFT_LESSONS, DRAWING_LESSONS } from './art-worlds-a';
import { BEAT_LESSONS, LOOKING_LESSONS, SINGING_LESSONS } from './art-worlds-b';
import { withSubjectTeach } from './subject-teach';

const teach = (lessons: ArtLesson[]) => lessons.map((l) => withSubjectTeach(l, 'art'));
const COLOUR = teach(COLOUR_LESSONS);
const DRAWING = teach(DRAWING_LESSONS);
const CRAFT = teach(CRAFT_LESSONS);
const BEAT = teach(BEAT_LESSONS);
const SINGING = teach(SINGING_LESSONS);
const LOOKING = teach(LOOKING_LESSONS);

/** The six Art and Music worlds, in trail order. */
export const ART_WORLDS: ArtWorldMeta[] = [
  { id: 'colours-shapes', name: 'Colours and Shapes', subtitle: 'Colours, mixing, shapes and patterns', blurb: 'Play with colours and spot shapes all around you.', color: '#E85A7A', colorDark: '#A82A48', accent: '#FFE066', icon: 'colours', lessons: COLOUR },
  { id: 'drawing-painting', name: 'Drawing and Painting', subtitle: 'Lines, faces, houses and brush strokes', blurb: 'Draw and paint with simple lines and shapes.', color: '#E8A020', colorDark: '#9A6200', accent: '#FFF1A8', icon: 'drawing', lessons: DRAWING },
  { id: 'cut-fold-build', name: 'Cut, Fold and Build', subtitle: 'Scissors, folding, collage and boxes', blurb: 'Cut, fold and make new things with your hands.', color: '#C98A4A', colorDark: '#85521E', accent: '#FFE066', icon: 'build', lessons: CRAFT },
  { id: 'beat-rhythm', name: 'Beat and Rhythm', subtitle: 'Fast, slow, loud, quiet and steady beat', blurb: 'Clap, tap and keep a steady beat.', color: '#7A5CD6', colorDark: '#4830A0', accent: '#FFD447', icon: 'rhythm', lessons: BEAT },
  { id: 'sing-play', name: 'Sing and Play', subtitle: 'Voices, echo songs and instruments', blurb: 'Sing, breathe and play with simple instruments.', color: '#3E9FE8', colorDark: '#1A66B5', accent: '#FFE066', icon: 'sing', lessons: SINGING },
  { id: 'look-talk-art', name: 'Look and Talk About Art', subtitle: 'See, feel, share and make a gallery', blurb: 'Look closely at art and talk about what you see.', color: '#B56A8A', colorDark: '#7E3C5A', accent: '#FFD447', icon: 'gallery', lessons: LOOKING },
];

export const ART_LESSONS: ArtLesson[] = ART_WORLDS.flatMap((w) => w.lessons);

const BY_ID: Record<string, ArtLesson> = ART_LESSONS.reduce<Record<string, ArtLesson>>((map, lesson) => {
  map[lesson.id] = lesson;
  return map;
}, {});

export function isArtLesson(lessonId: string): boolean {
  return !!BY_ID[lessonId];
}

export function getArtLesson(lessonId: string): ArtLesson | undefined {
  return BY_ID[lessonId];
}

export function getArtWorld(worldId: string): ArtWorldMeta | undefined {
  return ART_WORLDS.find((w) => w.id === worldId);
}
