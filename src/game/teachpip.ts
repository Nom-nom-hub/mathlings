/**
 * Round 39: Teach Pip topics, local fallback questions, and the per-profile
 * "right today" counter. Saved under its own key so old saves stay untouched.
 */
import type { StorageLike } from './storage';

export const TEACH_PIP_KEY = 'piptrail.teachpip.v1';

export type TeachTopicId = 'animals' | 'space' | 'numbers' | 'words' | 'body' | 'weather' | 'nature' | 'world';

export type TeachTopic = {
  id: TeachTopicId;
  label: string;
};

export type PipQuiz = {
  question: string;
  choices: string[];
  answer: number;
  hint: string;
};

export const TEACH_TOPICS: TeachTopic[] = [
  { id: 'animals', label: 'Animals' },
  { id: 'space', label: 'Space' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'words', label: 'Words' },
  { id: 'body', label: 'Body' },
  { id: 'weather', label: 'Weather' },
  { id: 'nature', label: 'Nature' },
  { id: 'world', label: 'Around the World' },
];

export function topicById(id: TeachTopicId): TeachTopic {
  return TEACH_TOPICS.find((t) => t.id === id) ?? TEACH_TOPICS[0];
}

export function isTeachTopicId(value: unknown): value is TeachTopicId {
  return typeof value === 'string' && TEACH_TOPICS.some((t) => t.id === value);
}

/** At least three hand-written, kid-safe questions for every topic. */
export const LOCAL_QUIZ_BANK: Record<TeachTopicId, PipQuiz[]> = {
  animals: [
    { question: 'Which animal lays eggs?', choices: ['Hen', 'Cow', 'Dog'], answer: 0, hint: 'Think about farm animals that sit on nests.' },
    { question: 'Which animal has a long trunk?', choices: ['Rabbit', 'Elephant', 'Penguin'], answer: 1, hint: 'This big animal uses its nose to pick things up.' },
    { question: 'Which animal sleeps hanging upside down?', choices: ['Horse', 'Frog', 'Bat'], answer: 2, hint: 'This flying animal rests in caves.' },
    { question: 'What do bees make?', choices: ['Milk', 'Honey', 'Bread'], answer: 1, hint: 'It is sweet and sticky.' },
  ],
  space: [
    { question: 'Which planet do we live on?', choices: ['Mars', 'Venus', 'Earth'], answer: 2, hint: 'It is the blue and green planet.' },
    { question: 'What is the bright star closest to Earth?', choices: ['The Sun', 'The Moon', 'Mars'], answer: 0, hint: 'It lights up our daytime sky.' },
    { question: 'What do astronauts ride to go to space?', choices: ['Train', 'Rocket', 'Boat'], answer: 1, hint: 'It blasts off with fire and smoke.' },
    { question: 'Which object orbits Earth at night?', choices: ['The Sun', 'A comet', 'The Moon'], answer: 2, hint: 'You can see it glowing in the night sky.' },
  ],
  numbers: [
    { question: 'What is 2 + 3?', choices: ['4', '5', '6'], answer: 1, hint: 'Start at 2 and count on 3 more.' },
    { question: 'Which number comes after 9?', choices: ['8', '11', '10'], answer: 2, hint: 'Count one more than nine.' },
    { question: 'What is 10 - 4?', choices: ['6', '5', '7'], answer: 0, hint: 'Start at 10 and count back 4.' },
    { question: 'How many sides does a triangle have?', choices: ['4', '3', '2'], answer: 1, hint: 'It is one more than two.' },
  ],
  words: [
    { question: 'Which word rhymes with cat?', choices: ['Cup', 'Dog', 'Hat'], answer: 2, hint: 'Think of something you wear on your head.' },
    { question: 'Which letter comes after A?', choices: ['C', 'B', 'D'], answer: 1, hint: 'It is the second letter of the alphabet.' },
    { question: 'Which word is the opposite of hot?', choices: ['Cold', 'Warm', 'Soft'], answer: 0, hint: 'Think about ice and snow.' },
    { question: 'Which word means more than one dog?', choices: ['Doges', 'Dogs', 'Dog'], answer: 1, hint: 'Add an s to the end of dog.' },
  ],
  body: [
    { question: 'What do you use to smell?', choices: ['Your ears', 'Your toes', 'Your nose'], answer: 2, hint: 'It is in the middle of your face.' },
    { question: 'What do you use to see?', choices: ['Your eyes', 'Your hands', 'Your feet'], answer: 0, hint: 'They are above your nose.' },
    { question: 'How many fingers are on one hand?', choices: ['4', '5', '6'], answer: 1, hint: 'Count your thumb and four fingers.' },
    { question: 'Which part of your body pumps blood?', choices: ['Your lungs', 'Your stomach', 'Your heart'], answer: 2, hint: 'It beats in your chest.' },
  ],
  weather: [
    { question: 'What falls from clouds as rain?', choices: ['Water drops', 'Sand', 'Leaves'], answer: 0, hint: 'It makes puddles on the ground.' },
    { question: 'What do you see after rain when the sun shines?', choices: ['A snowman', 'A storm', 'A rainbow'], answer: 2, hint: 'It has many colors in an arc.' },
    { question: 'What helps you stay cool in hot sun?', choices: ['Wool scarf', 'Sun hat', 'Thick gloves'], answer: 1, hint: 'It keeps the sun off your head.' },
    { question: 'What blows gently through the trees?', choices: ['Wind', 'Rocks', 'Clouds'], answer: 0, hint: 'You can feel it on your face.' },
  ],
  nature: [
    { question: 'What do plants need to grow besides water?', choices: ['Darkness', 'Plastic', 'Sunlight'], answer: 2, hint: 'It comes from the sky in the day.' },
    { question: 'Which part of a plant is underground?', choices: ['Roots', 'Leaves', 'Petals'], answer: 0, hint: 'They soak up water from the soil.' },
    { question: 'What do caterpillars turn into?', choices: ['Frogs', 'Butterflies', 'Birds'], answer: 1, hint: 'They grow colorful wings.' },
    { question: 'Which season is the coldest?', choices: ['Winter', 'Summer', 'Spring'], answer: 0, hint: 'You may see snow then.' },
  ],
  world: [
    { question: 'What is the largest ocean on Earth?', choices: ['The Atlas', 'The Pacific', 'The Nile'], answer: 1, hint: 'It lies between Asia and America.' },
    { question: 'Which country is shaped like a boot?', choices: ['Brazil', 'Japan', 'Italy'], answer: 2, hint: 'It is in Europe and looks like footwear.' },
    { question: 'What is the tallest mountain in the world?', choices: ['Mount Everest', 'Mount Fuji', 'Snowdon'], answer: 0, hint: 'It sits in the Himalayas.' },
    { question: 'Which animal is famous in Australia?', choices: ['Tiger', 'Kangaroo', 'Polar bear'], answer: 1, hint: 'It hops and has a pouch.' },
  ],
};

/** Pick a local question, avoiding the last question when possible. */
export function localQuiz(topic: TeachTopicId, avoidQuestion?: string): PipQuiz {
  const bank = LOCAL_QUIZ_BANK[topic] ?? LOCAL_QUIZ_BANK.animals;
  const fresh = bank.filter((q) => q.question !== avoidQuestion);
  const pool = fresh.length > 0 ? fresh : bank;
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? bank[0];
  return { ...pick, choices: [...pick.choices] };
}

/** A gentle local line when the worker is not available. */
export function localHint(subject: string, _text: string): string {
  const clean = subject.replace(/[^a-zA-Z ]/g, '').trim().toLowerCase() || 'this';
  const line = `Pip says: let's look at ${clean} one step at a time.`;
  return line.length > 160 ? line.slice(0, 160) : line;
}

export function cheerLine(count: number): string {
  const lines = [
    'Wow! You taught me something new!',
    'Yes! I learned that from you!',
    'Thank you! My brain is bigger now!',
    'Yay! You are a great teacher!',
  ];
  return lines[Math.max(0, count - 1) % lines.length];
}

/* ------------------------------------------------------------------ */
/* Answer flow (pure, so it is easy to test)                           */
/* ------------------------------------------------------------------ */

export type QuizState = {
  quiz: PipQuiz;
  wrong: number[];
  solved: boolean;
};

export function createQuizState(quiz: PipQuiz): QuizState {
  return { quiz, wrong: [], solved: false };
}

export function answerQuiz(state: QuizState, choiceIndex: number): { state: QuizState; correct: boolean; hint: string | null } {
  if (state.solved) return { state, correct: false, hint: null };
  if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= state.quiz.choices.length) {
    return { state, correct: false, hint: state.quiz.hint };
  }
  if (choiceIndex === state.quiz.answer) {
    return { state: { ...state, solved: true }, correct: true, hint: null };
  }
  if (state.wrong.includes(choiceIndex)) {
    return { state, correct: false, hint: state.quiz.hint };
  }
  return { state: { ...state, wrong: [...state.wrong, choiceIndex] }, correct: false, hint: state.quiz.hint };
}

/* ------------------------------------------------------------------ */
/* Per-profile "right today" counter                                   */
/* ------------------------------------------------------------------ */

export type TeachPipProfile = {
  date: string;
  rightToday: number;
};

export type TeachPipState = {
  version: 1;
  profiles: Record<string, TeachPipProfile>;
};

export function localDayKey(now: number = Date.now()): string {
  const d = new Date(now);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function emptyTeachPip(): TeachPipState {
  return { version: 1, profiles: {} };
}

export function sanitizeTeachPip(input: unknown): TeachPipState {
  try {
    const parsed = input as { version?: unknown; profiles?: unknown } | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !parsed.profiles || typeof parsed.profiles !== 'object') {
      return emptyTeachPip();
    }
    const profiles: Record<string, TeachPipProfile> = {};
    for (const [id, raw] of Object.entries(parsed.profiles as Record<string, unknown>)) {
      if (!id || !raw || typeof raw !== 'object') continue;
      const item = raw as { date?: unknown; rightToday?: unknown };
      const date = typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date) ? item.date : '';
      const rightToday =
        typeof item.rightToday === 'number' && Number.isFinite(item.rightToday) && item.rightToday > 0
          ? Math.min(100000, Math.floor(item.rightToday))
          : 0;
      profiles[id] = { date, rightToday };
    }
    return { version: 1, profiles };
  } catch {
    return emptyTeachPip();
  }
}

export function loadTeachPip(storage: StorageLike | null): TeachPipState {
  if (!storage) return emptyTeachPip();
  let raw: string | null = null;
  try {
    raw = storage.getItem(TEACH_PIP_KEY);
  } catch {
    return emptyTeachPip();
  }
  if (!raw) return emptyTeachPip();
  try {
    return sanitizeTeachPip(JSON.parse(raw));
  } catch {
    return emptyTeachPip();
  }
}

export function saveTeachPip(storage: StorageLike | null, state: TeachPipState): void {
  if (!storage) return;
  try {
    storage.setItem(TEACH_PIP_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The counter keeps working in memory.
  }
}

export function rightToday(state: TeachPipState, profileId: string, now: number = Date.now()): number {
  const profile = state.profiles[profileId];
  return profile && profile.date === localDayKey(now) ? profile.rightToday : 0;
}

export function recordRight(state: TeachPipState, profileId: string, now: number = Date.now()): TeachPipState {
  const date = localDayKey(now);
  const current = state.profiles[profileId];
  const count = current && current.date === date ? current.rightToday : 0;
  return {
    ...state,
    profiles: {
      ...state.profiles,
      [profileId]: { date, rightToday: count + 1 },
    },
  };
}
