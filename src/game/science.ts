/** Science Trail types and small builders. Shared by the science worlds and ScienceScreen. */

export type ScienceWorldId =
  | 'weather-watch'
  | 'plant-patch'
  | 'my-body'
  | 'light-sound'
  | 'materials-mixing'
  | 'sky-space';

export type ScienceIcon = 'weather' | 'plant' | 'body' | 'light' | 'materials' | 'space';

export type SciencePicId =
  // Weather Watch
  | 'w-sun' | 'w-clouds' | 'w-rain' | 'w-wind' | 'w-seasons' | 'w-hot-cold' | 'w-clothes' | 'w-words'
  // Plant Patch
  | 'p-seed' | 'p-needs' | 'p-roots' | 'p-grow' | 'p-trees' | 'p-flowers' | 'p-fruit' | 'p-living'
  // My Body
  | 'b-senses' | 'b-parts' | 'b-food' | 'b-sleep' | 'b-germs' | 'b-teeth' | 'b-bones' | 'b-feelings'
  // Light and Sound
  | 'l-sources' | 'l-shadows' | 'l-dark' | 'l-mirrors' | 'l-loud' | 'l-sound' | 'l-safety' | 'l-vibrations'
  // Materials and Mixing
  | 'm-states' | 'm-float' | 'm-hardsoft' | 'm-made' | 'm-colours' | 'm-melt' | 'm-freeze' | 'm-mix'
  // Sky and Space
  | 's-daynight' | 's-sun' | 's-moon' | 's-stars' | 's-earth' | 's-planets' | 's-astronaut' | 's-clean';

export type ScienceOption = {
  id: string;
  label: string;
  picture?: SciencePicId;
  say?: string;
};

export type ScienceSmall = {
  prompt: string;
  readAloud: string;
  options: ScienceOption[];
  answer: string;
  explain: string;
};

type QuestionBase = {
  id: string;
  prompt: string;
  readAloud: string;
  picture?: SciencePicId;
  explain: string;
  small: ScienceSmall;
};

export type ScienceChoiceQ = QuestionBase & {
  type: 'choice';
  options: ScienceOption[];
  /** Correct option id. */
  answer: string;
};

export type ScienceSortItem = { id: string; label: string; picture?: SciencePicId };
export type ScienceSortGroup = { id: string; label: string };

export type ScienceSortQ = QuestionBase & {
  type: 'sort';
  items: ScienceSortItem[];
  groups: ScienceSortGroup[];
  /** Item id -> group id for every item. */
  answer: Record<string, string>;
};

export type ScienceOrderStep = { id: string; label: string; picture?: SciencePicId };

export type ScienceOrderQ = QuestionBase & {
  type: 'order';
  /** Steps are stored in the correct order. The screen shows them mixed up. */
  steps: ScienceOrderStep[];
  answer: string[];
};

export type ScienceLabelQ = QuestionBase & {
  type: 'label';
  /** Sentence with one blank written as ___. */
  sentence: string;
  labels: ScienceOption[];
  answer: string;
};

export type ScienceQuestion = ScienceChoiceQ | ScienceSortQ | ScienceOrderQ | ScienceLabelQ;

export type ScienceSlide = {
  tag: string;
  title: string;
  lines: string[];
  readAloud: string;
  picture: SciencePicId;
};

export type ScienceLesson = {
  id: string;
  worldId: ScienceWorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: ScienceIcon;
  color: string;
  colorDark: string;
  slides: ScienceSlide[];
  questions: ScienceQuestion[];
};

export type ScienceWorldMeta = {
  id: ScienceWorldId;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: ScienceIcon;
  lessons: ScienceLesson[];
};

export type SciStyle = {
  worldId: ScienceWorldId;
  icon: ScienceIcon;
  color: string;
  colorDark: string;
};

/* ------------------------------------------------------------------ */
/* Builders                                                            */
/* ------------------------------------------------------------------ */

export function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';
}

export function sOpt(label: string, picture?: SciencePicId, say?: string): ScienceOption {
  return { id: slug(label), label, ...(picture ? { picture } : {}), ...(say ? { say } : {}) };
}

function optionsFor(labels: string[]): ScienceOption[] {
  const seen = new Set<string>();
  return labels.map((label) => {
    let id = slug(label);
    let n = 2;
    while (seen.has(id)) id = `${slug(label)}-${n++}`;
    seen.add(id);
    return { id, label };
  });
}

function smallQ(prompt: string, correct: string, wrong: string, explain: string, readAloud?: string): ScienceSmall {
  const options = optionsFor([correct, wrong]);
  const answer = options[0].id;
  return {
    prompt,
    readAloud: readAloud ?? prompt,
    options,
    answer,
    explain,
  };
}

/** Tap the right answer. Options are shown mixed up by the screen. */
export function mc(
  id: string,
  prompt: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  explain: string,
  smallWrong: string,
  picture?: SciencePicId,
): ScienceChoiceQ {
  const labels = [correct, wrong1, wrong2];
  const options = optionsFor(labels);
  return {
    id,
    type: 'choice',
    prompt,
    readAloud: prompt,
    ...(picture ? { picture } : {}),
    options,
    answer: options[0].id,
    explain,
    small: smallQ(`Pick again: ${correct} or ${smallWrong}?`, correct, smallWrong, explain, prompt),
  };
}

/** Sort two or three things into two or three groups by tapping an item, then its group. */
export function sortQ(
  id: string,
  prompt: string,
  groups: string[],
  items: [label: string, group: string, picture?: SciencePicId][],
  explain: string,
  smallWrong?: string,
): ScienceSortQ {
  const groupObjs: ScienceSortGroup[] = groups.map((label) => ({ id: slug(label), label }));
  const seenItems = new Set<string>();
  const itemObjs: ScienceSortItem[] = items.map(([label, , picture]) => {
    const base = slug(label);
    let itemId = base;
    let n = 2;
    while (seenItems.has(itemId)) itemId = `${base}-${n++}`;
    seenItems.add(itemId);
    return { id: itemId, label, ...(picture ? { picture } : {}) };
  });
  const answer: Record<string, string> = {};
  items.forEach(([, group], i) => {
    const g = groupObjs.find((x) => x.label === group) ?? groupObjs[0];
    answer[itemObjs[i].id] = g.id;
  });
  const first = itemObjs[0];
  const firstGroup = items[0][1];
  const otherGroup = groups.find((g) => g !== firstGroup) ?? groups[0];
  const wrong = smallWrong && smallWrong !== firstGroup ? smallWrong : otherGroup;
  return {
    id,
    type: 'sort',
    prompt,
    readAloud: prompt,
    items: itemObjs,
    groups: groupObjs,
    answer,
    explain,
    small: smallQ(`Is "${first.label}" a ${firstGroup} or a ${wrong}?`, firstGroup, wrong, explain, prompt),
  };
}

/** Put a short sequence of three steps in order by tapping them in the right order. */
export function orderQ(
  id: string,
  prompt: string,
  steps: [label: string, picture?: SciencePicId][],
  explain: string,
): ScienceOrderQ {
  const stepObjs: ScienceOrderStep[] = steps.map(([label, picture], i) => ({
    id: `${slug(label)}-${i + 1}`,
    label,
    ...(picture ? { picture } : {}),
  }));
  const first = stepObjs[0];
  const second = stepObjs[1] ?? stepObjs[0];
  return {
    id,
    type: 'order',
    prompt,
    readAloud: prompt,
    steps: stepObjs,
    answer: stepObjs.map((s) => s.id),
    explain,
    small: smallQ(`Which step comes first: ${first.label} or ${second.label}?`, first.label, second.label, explain, prompt),
  };
}

/** Drag a word label into the blank in a sentence. */
export function labelQ(
  id: string,
  prompt: string,
  sentence: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  explain: string,
): ScienceLabelQ {
  const labels = optionsFor([correct, wrong1, wrong2]);
  return {
    id,
    type: 'label',
    prompt,
    readAloud: prompt,
    sentence,
    labels,
    answer: labels[0].id,
    explain,
    small: smallQ(`Which label fits: ${correct} or ${wrong1}?`, correct, wrong1, explain, prompt),
  };
}

export type BigIdea = { title: string; lines: string[]; read: string };
export type LookIdea = { tag: string; title: string; lines: string[]; read: string };

/** Build one science lesson with three slides: big idea, look closer, your turn. */
export function sciLesson(
  style: SciStyle,
  index: number,
  id: string,
  title: string,
  short: string,
  blurb: string,
  picture: SciencePicId,
  big: BigIdea,
  look: LookIdea,
  questions: ScienceQuestion[],
): ScienceLesson {
  return {
    id,
    worldId: style.worldId,
    index,
    title,
    short,
    blurb,
    icon: style.icon,
    color: style.color,
    colorDark: style.colorDark,
    slides: [
      { tag: 'Big idea', title: big.title, lines: big.lines, readAloud: big.read, picture },
      { tag: look.tag, title: look.title, lines: look.lines, readAloud: look.read, picture },
      {
        tag: 'Your turn',
        title: 'Show what you know',
        lines: ['Look at the picture.', 'Tap or drag the right answer.'],
        readAloud: 'Your turn. Look at the picture and show what you know.',
        picture,
      },
    ],
    questions,
  };
}
