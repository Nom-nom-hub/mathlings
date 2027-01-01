/** Reading Trail types and small builders. Shared by the reading worlds and the reading screen. */

export type ReadingWorldId =
  | 'letter-sounds'
  | 'rhyme-time'
  | 'sight-words'
  | 'build-a-word'
  | 'word-meanings'
  | 'story-time';

export type ReadingIcon = 'letters' | 'rhyme' | 'sight' | 'buildword' | 'meanings' | 'book';

export type PicId =
  | 'cat' | 'hat' | 'bat' | 'rat' | 'mat' | 'sun' | 'bug' | 'cup' | 'bus' | 'fox'
  | 'box' | 'hen' | 'pen' | 'pig' | 'wig' | 'dog' | 'log' | 'frog' | 'map' | 'cap'
  | 'star' | 'car' | 'fish' | 'dish' | 'cake' | 'snake' | 'tree' | 'bee' | 'key' | 'book'
  | 'sock' | 'ship' | 'apple' | 'banana' | 'bed' | 'milk' | 'moon' | 'rain' | 'leaf' | 'nest'
  | 'hand' | 'bell' | 'ball' | 'chair' | 'duck' | 'shoe' | 'egg' | 'kite' | 'pot' | 'jam'
  | 'bag' | 'web' | 'bird' | 'flower' | 'house' | 'boat' | 'drum' | 'crab' | 'truck' | 'bread'
  | 'cheese' | 'carrot' | 'corn' | 'rabbit' | 'snail' | 'mouse' | 'snow' | 'smile' | 'frown'
  | 'balloon' | 'door' | 'drop' | 'fan' | 'pan' | 'can' | 'van' | 'mop' | 'top' | 'shop'
  | 'ring' | 'king' | 'wing' | 'pin' | 'fin' | 'bin' | 'red' | 'ten' | 'lake' | 'three'
  | 'stop';

export type ReadingOption = {
  id: string;
  label: string;
  picture?: PicId;
  /** What the speaker says for this option. Defaults to label. */
  say?: string;
};

export type ReadingStory = {
  title: string;
  text: string;
  picture: PicId;
};

export type ReadingQuestion = {
  id: string;
  type: 'choice' | 'tiles';
  /** The instruction or question the child answers. */
  prompt: string;
  /** The word, sentence or story the speaker reads aloud. */
  readAloud: string;
  /** A word or sentence shown big for the child to read. */
  target?: string;
  picture?: PicId;
  story?: ReadingStory;
  options?: ReadingOption[];
  /** Correct option id, or the whole word for a tile question. */
  answer: string;
  word?: string;
  /** Indices of letters hidden in a tile question. */
  hide?: number[];
  tiles?: string[];
  explain: string;
  small?: ReadingQuestion;
};

export type ReadingSlide = {
  tag?: string;
  title: string;
  lines: string[];
  readAloud: string;
  target?: string;
  picture?: PicId;
};

export type ReadingLesson = {
  id: string;
  worldId: ReadingWorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: ReadingIcon;
  color: string;
  colorDark: string;
  slides: ReadingSlide[];
  questions: ReadingQuestion[];
};

export type ReadingWorldMeta = {
  id: ReadingWorldId;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: ReadingIcon;
  lessons: ReadingLesson[];
};

/* ------------------------------------------------------------------ */
/* Builders                                                            */
/* ------------------------------------------------------------------ */

export const opt = (label: string, picture?: PicId, say?: string, id?: string): ReadingOption => ({
  id: id ?? label.toLowerCase(),
  label,
  ...(picture ? { picture } : {}),
  ...(say ? { say } : {}),
});

function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A simple 2-option smaller question after a slip. */
export function smallQ(prompt: string, a: string, b: string, answer: string, explain: string, readAloud = prompt): ReadingQuestion {
  return {
    id: 'small',
    type: 'choice',
    prompt,
    readAloud,
    options: [opt(a), opt(b)],
    answer: answer.toLowerCase(),
    explain,
  };
}

type ChoiceCfg = {
  prompt: string;
  readAloud: string;
  target?: string;
  picture?: PicId;
  story?: ReadingStory;
  options: ReadingOption[];
  answer: string;
  explain: string;
  small: ReadingQuestion;
};

export function choiceQ(id: string, cfg: ChoiceCfg): ReadingQuestion {
  return { id, type: 'choice', ...cfg };
}

/** Make a letter-tile bank: the missing letters plus two wrong letters. */
export function makeTiles(word: string, hide: number[], seed: string): string[] {
  const missing = hide.map((i) => word[i]);
  const pool = 'abcdefghijklmnopqrstuvwxyz'.split('').filter((ch) => !missing.includes(ch) && !word.includes(ch));
  const distractors: string[] = [];
  let h = 7;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  while (distractors.length < 2 && pool.length > 0) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const pick = pool.splice(h % pool.length, 1)[0];
    if (!distractors.includes(pick)) distractors.push(pick);
  }
  return shuffle([...missing, ...distractors], seed + word);
}

type TileCfg = {
  picture?: PicId;
  prompt?: string;
  explain: string;
  small: ReadingQuestion;
};

/** A drag-the-letter tile question. The speaker says the word to build. */
export function tilesQ(id: string, word: string, hide: number[], cfg: TileCfg): ReadingQuestion {
  return {
    id,
    type: 'tiles',
    prompt: cfg.prompt ?? 'Drag the letter tiles to finish the word.',
    readAloud: word,
    target: word,
    ...(cfg.picture ? { picture: cfg.picture } : {}),
    word,
    hide,
    tiles: makeTiles(word, hide, id),
    answer: word,
    explain: cfg.explain,
    small: cfg.small,
  };
}

export function slide(tag: string, title: string, lines: string[], readAloud: string, target?: string, picture?: PicId): ReadingSlide {
  return { tag, title, lines, readAloud, ...(target ? { target } : {}), ...(picture ? { picture } : {}) };
}
