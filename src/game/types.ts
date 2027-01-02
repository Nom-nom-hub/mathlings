export type WorldId =
  | 'candy'
  | 'garden'
  | 'orchard'
  | 'picnic'
  | 'bakery'
  | 'money'
  | 'time'
  | 'shapes'
  | 'measure'
  | 'story'
  | 'decimal'
  | 'negative'
  | 'ratio'
  | 'mountain'
  | 'powers'
  | 'missing'
  | 'grid'
  | 'lagoon'
  | 'riddle'
  | 'charts'
  | 'letter-sounds'
  | 'rhyme-time'
  | 'sight-words'
  | 'build-a-word'
  | 'word-meanings'
  | 'story-time'
  | 'weather-watch'
  | 'plant-patch'
  | 'my-body'
  | 'light-sound'
  | 'materials-mixing'
  | 'sky-space'
  | 'our-street'
  | 'maps-compass'
  | 'land-water'
  | 'weather-world'
  | 'people-places'
  | 'taking-care'
  | 'colours-shapes'
  | 'drawing-painting'
  | 'cut-fold-build'
  | 'beat-rhythm'
  | 'sing-play'
  | 'look-talk-art'
  | 'all-about-me'
  | 'keeping-clean'
  | 'dressed-ready'
  | 'food-kitchen'
  | 'money-shops'
  | 'getting-along'
  | 'unknown-garden'
  | 'step-by-step'
  | 'chance-and-data'
  | 'big-numbers-patterns'
  | 'fraction-forest'
  | 'decimal-dunes'
  | 'minus-meadow'
  | 'pattern-peak'
  | 'chance-cove';

export type WorldIcon =
  | 'candy'
  | 'garden'
  | 'orchard'
  | 'picnic'
  | 'bakery'
  | 'money'
  | 'time'
  | 'shapes'
  | 'measure'
  | 'story'
  | 'decimal'
  | 'negative'
  | 'ratio'
  | 'mountain'
  | 'powers'
  | 'missing'
  | 'grid'
  | 'lagoon'
  | 'riddle'
  | 'charts'
  | 'letters'
  | 'rhyme'
  | 'sight'
  | 'buildword'
  | 'meanings'
  | 'book'
  | 'weather'
  | 'plant'
  | 'body'
  | 'light'
  | 'materials'
  | 'space'
  | 'street'
  | 'maps'
  | 'land'
  | 'worldweather'
  | 'people'
  | 'care'
  | 'colours'
  | 'drawing'
  | 'build'
  | 'rhythm'
  | 'sing'
  | 'gallery'
  | 'me'
  | 'clean'
  | 'dress'
  | 'food'
  | 'coins'
  | 'friends'
  | 'unknown'
  | 'steps'
  | 'chance'
  | 'bignum';

/** The five regions of the long journey map: four math regions, then the reading woods. */
export type RegionId = 'candy' | 'garden' | 'mountain' | 'shores' | 'summit' | 'woods' | 'science' | 'world' | 'art' | 'life';

/** 30 lesson ids. World 1 keeps the round 1 ids. */
export type LessonId = string;

export type Step = 1 | 2 | 3;

export type ProblemKind =
  // round 1
  | 'add'
  | 'sub'
  | 'addsub'
  | 'subadd'
  // world 2: numbers to 100
  | 'seq'
  | 'place'
  | 'compare'
  // world 3: multiplication
  | 'mul'
  // world 4: division
  | 'div'
  | 'divgroup'
  | 'mulmissing'
  // world 5: fractions
  | 'frac'
  | 'fraccompare'
  // world 6: big numbers
  | 'add100'
  | 'sub100'
  | 'hundreds'
  // round 4 worlds
  | 'money'
  | 'clock'
  | 'shape'
  | 'pattern'
  | 'symmetry'
  | 'measure'
  | 'story'
  | 'decimal'
  | 'negative'
  | 'ratio'
  // round 5 worlds
  | 'power'
  | 'missing'
  | 'grid'
  // round 7 worlds
  | 'chance'
  | 'logic'
  | 'data'
  // round 21
  | 'summit'
  // round 33
  | 'deep';

export type Problem = {
  id: string;
  lessonId: LessonId;
  kind: ProblemKind;
  a: number;
  b: number;
  c: number;
  step: Step;
  /** The display sentence, for example "8 + 3" or "Half of 8". */
  prompt: string;
  /** Always produced by calcAnswer at generation time. */
  answer: number;
  /** Which flavour of the kind, for example 'rods', 'half', 'times'. */
  variant?: string;
  /** True for the hand-made tiny follow-up asked after a slip on a step 1 problem. */
  tiny?: boolean;
  /** True for the two extra stretch questions at the end of a maths lesson. */
  stretch?: boolean;
};

export type HelpStep = {
  text: string;
  /** How much of the picture to show. 0 plain, 1 first step, 2 second step, 3 full answer. */
  reveal: number;
};

export type Help = {
  problem: Problem;
  given: number | null;
  sentence: string;
  steps: HelpStep[];
  followUp: Problem;
};

export type TeachSlide = {
  title: string;
  /** Short label for the slide, for example "Big idea". */
  tag?: string;
  lines: string[];
  problem: Problem;
  /** How much of the picture to show. */
  reveal: number;
  hint?: string;
};

export type LessonIcon =
  | 'count-on'
  | 'ten'
  | 'plus'
  | 'back'
  | 'mix'
  | 'skip'
  | 'compare'
  | 'groups'
  | 'times'
  | 'share'
  | 'groups-of'
  | 'frac'
  | 'hundreds'
  | 'plus100'
  | 'coin'
  | 'clock'
  | 'shape'
  | 'ruler'
  | 'story'
  | 'percent'
  | 'below'
  | 'ratio'
  | 'power'
  | 'box'
  | 'map'
  | 'dice'
  | 'puzzle'
  | 'chart'
  | 'letters'
  | 'rhyme'
  | 'sight'
  | 'buildword'
  | 'meanings'
  | 'book'
  | 'weather'
  | 'plant'
  | 'body'
  | 'light'
  | 'materials'
  | 'space'
  | 'street'
  | 'maps'
  | 'land'
  | 'worldweather'
  | 'people'
  | 'care'
  | 'colours'
  | 'drawing'
  | 'build'
  | 'rhythm'
  | 'sing'
  | 'gallery'
  | 'me'
  | 'clean'
  | 'dress'
  | 'food'
  | 'coins'
  | 'friends'
  | 'unknown'
  | 'steps'
  | 'chance'
  | 'bignum';

export type Lesson = {
  id: LessonId;
  worldId: WorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: LessonIcon;
  color: string;
  colorDark: string;
  teach: TeachSlide[];
  guidedCount: number;
  challengeCount: number;
  /** Optional hand-painted picture for a lesson (Summit lessons use this). */
  picture?: string;
};

export type World = {
  id: WorldId;
  index: number;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: WorldIcon;
  /** Which part of the long journey map this world sits in. */
  region: RegionId;
  /** Reading and science worlds use their own lesson screen instead of the math one. */
  subject?: 'reading' | 'science' | 'world' | 'art' | 'life';
  lessons: Lesson[];
};
