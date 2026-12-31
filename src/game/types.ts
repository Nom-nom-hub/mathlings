export type LessonId = 'count-on' | 'make-ten' | 'add-within-20' | 'count-back' | 'mix';

export type Step = 1 | 2 | 3;

export type ProblemKind = 'add' | 'sub' | 'addsub' | 'subadd';

export type Problem = {
  id: string;
  lessonId: LessonId;
  kind: ProblemKind;
  a: number;
  b: number;
  c: number;
  step: Step;
  /** The display sentence, for example "8 + 3". */
  prompt: string;
  /** Always produced by calcAnswer at generation time. */
  answer: number;
  /** True for the hand-made tiny follow-up asked after a slip on a step 1 problem. */
  tiny?: boolean;
};

export type HelpStep = {
  text: string;
  /** How much of the picture to show. */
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

export type LessonIcon = 'count-on' | 'ten' | 'plus' | 'back' | 'mix';

export type Lesson = {
  id: LessonId;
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
};
