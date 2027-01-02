import type { ReadingLesson, ReadingWorldMeta } from './reading';
import { LETTER_LESSONS, RHYME_LESSONS, SIGHT_LESSONS } from './reading-worlds-a';
import { BUILD_LESSONS, MEANING_LESSONS, STORY_LESSONS } from './reading-worlds-b';
import { withSubjectTeach } from './subject-teach';

const teach = (lessons: ReadingLesson[]) => lessons.map((l) => withSubjectTeach(l, 'reading'));
const LETTER = teach(LETTER_LESSONS);
const RHYME = teach(RHYME_LESSONS);
const SIGHT = teach(SIGHT_LESSONS);
const BUILD = teach(BUILD_LESSONS);
const MEANING = teach(MEANING_LESSONS);
const STORY = teach(STORY_LESSONS);

/** The six reading worlds of the Word Woods, in trail order. */
export const READING_WORLDS: ReadingWorldMeta[] = [
  { id: 'letter-sounds', name: 'Letter Sounds', subtitle: 'Sounds and Blending', blurb: 'Hear first sounds and blend sounds into words.', color: '#E86A4A', colorDark: '#A63A1E', accent: '#FFE066', icon: 'letters', lessons: LETTER },
  { id: 'rhyme-time', name: 'Rhyme Time', subtitle: 'Word Families and Endings', blurb: 'Listen for endings and pick the word that rhymes.', color: '#E0558F', colorDark: '#9C2A5E', accent: '#FFD447', icon: 'rhyme', lessons: RHYME },
  { id: 'sight-words', name: 'Sight Words', subtitle: 'Words to Know on Sight', blurb: 'Read common words and pick them in sentences.', color: '#3E9FE8', colorDark: '#1A66B5', accent: '#FFE066', icon: 'sight', lessons: SIGHT },
  { id: 'build-a-word', name: 'Build a Word', subtitle: 'Short Vowels, Blends and Digraphs', blurb: 'Drag letter tiles to build words with sh, ch, th and blends.', color: '#22A778', colorDark: '#0E6B52', accent: '#FFE066', icon: 'buildword', lessons: BUILD },
  { id: 'word-meanings', name: 'Word Meanings', subtitle: 'Opposites, Same Meaning and Sorting', blurb: 'Match meanings with pictures and sort words into groups.', color: '#D99A1F', colorDark: '#8F5E00', accent: '#7ADDBD', icon: 'meanings', lessons: MEANING },
  { id: 'story-time', name: 'Story Time', subtitle: 'Short Stories and Questions', blurb: 'Read short stories with pictures and answer what happened.', color: '#7C8FF0', colorDark: '#3A4BB5', accent: '#FFD447', icon: 'book', lessons: STORY },
];

export const READING_LESSONS: ReadingLesson[] = READING_WORLDS.flatMap((w) => w.lessons);

const BY_ID: Record<string, ReadingLesson> = READING_LESSONS.reduce<Record<string, ReadingLesson>>((map, lesson) => {
  map[lesson.id] = lesson;
  return map;
}, {});

export function isReadingLesson(lessonId: string): boolean {
  return !!BY_ID[lessonId];
}

export function getReadingLesson(lessonId: string): ReadingLesson | undefined {
  return BY_ID[lessonId];
}

export function getReadingWorld(worldId: string): ReadingWorldMeta | undefined {
  return READING_WORLDS.find((w) => w.id === worldId);
}
