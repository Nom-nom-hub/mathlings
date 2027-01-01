/** Life Skills trail types and small builders. Shared by the life worlds and LifeScreen. */

export type LifeWorldId =
  | 'all-about-me'
  | 'keeping-clean'
  | 'dressed-ready'
  | 'food-kitchen'
  | 'money-shops'
  | 'getting-along';

export type LifeIcon = 'me' | 'clean' | 'dress' | 'food' | 'coins' | 'friends';

export type LifePicId =
  // All About Me
  | 'mep-name' | 'mep-family' | 'mep-feelings' | 'mep-calm' | 'mep-help' | 'mep-kind' | 'mep-things' | 'mep-special'
  // Keeping Clean and Healthy
  | 'clp-hands' | 'clp-teeth' | 'clp-bath' | 'clp-clothes' | 'clp-sleep' | 'clp-food' | 'clp-water' | 'clp-sneeze'
  // Getting Dressed and Ready
  | 'drp-weather' | 'drp-fasteners' | 'drp-shoes' | 'drp-bag' | 'drp-hair' | 'drp-tidy' | 'drp-morning' | 'drp-time'
  // Food and the Kitchen
  | 'fkp-wash' | 'fkp-safe' | 'fkp-veg' | 'fkp-snack' | 'fkp-table' | 'fkp-clear' | 'fkp-chew' | 'fkp-manners'
  // Money and Shops
  | 'msp-what' | 'msp-coins' | 'msp-cheap' | 'msp-needs' | 'msp-save' | 'msp-pay' | 'msp-change' | 'msp-wait'
  // Getting Along
  | 'gap-turns' | 'gap-share' | 'gap-sorry' | 'gap-listen' | 'gap-words' | 'gap-help' | 'gap-rule' | 'gap-friend';

export type LifeOption = {
  id: string;
  label: string;
  picture?: LifePicId;
  say?: string;
};

export type LifeSmall = {
  prompt: string;
  readAloud: string;
  options: LifeOption[];
  answer: string;
  explain: string;
};

type QuestionBase = {
  id: string;
  prompt: string;
  readAloud: string;
  picture?: LifePicId;
  explain: string;
  small: LifeSmall;
};

export type LifeChoiceQ = QuestionBase & {
  type: 'choice';
  options: LifeOption[];
  /** Correct option id. */
  answer: string;
};

export type LifeSortItem = { id: string; label: string; picture?: LifePicId };
export type LifeSortGroup = { id: string; label: string };

export type LifeSortQ = QuestionBase & {
  type: 'sort';
  items: LifeSortItem[];
  groups: LifeSortGroup[];
  /** Item id -> group id for every item. */
  answer: Record<string, string>;
};

export type LifeOrderStep = { id: string; label: string; picture?: LifePicId };

export type LifeOrderQ = QuestionBase & {
  type: 'order';
  /** Steps are stored in the correct order. The screen shows them mixed up. */
  steps: LifeOrderStep[];
  answer: string[];
};

export type LifeLabelQ = QuestionBase & {
  type: 'label';
  /** Sentence with one blank written as ___. */
  sentence: string;
  labels: LifeOption[];
  answer: string;
};

export type LifeQuestion = LifeChoiceQ | LifeSortQ | LifeOrderQ | LifeLabelQ;

export type LifeSlide = {
  tag: string;
  title: string;
  lines: string[];
  readAloud: string;
  picture: LifePicId;
};

export type LifeLesson = {
  id: string;
  worldId: LifeWorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: LifeIcon;
  color: string;
  colorDark: string;
  slides: LifeSlide[];
  questions: LifeQuestion[];
};

export type LifeWorldMeta = {
  id: LifeWorldId;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: LifeIcon;
  lessons: LifeLesson[];
};

export type LifeStyle = {
  worldId: LifeWorldId;
  icon: LifeIcon;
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

export function sOpt(label: string, picture?: LifePicId, say?: string): LifeOption {
  return { id: slug(label), label, ...(picture ? { picture } : {}), ...(say ? { say } : {}) };
}

function optionsFor(labels: string[]): LifeOption[] {
  const seen = new Set<string>();
  return labels.map((label) => {
    let id = slug(label);
    let n = 2;
    while (seen.has(id)) id = `${slug(label)}-${n++}`;
    seen.add(id);
    return { id, label };
  });
}

function smallQ(prompt: string, correct: string, wrong: string, explain: string, readAloud?: string): LifeSmall {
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
  picture?: LifePicId,
): LifeChoiceQ {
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
  items: [label: string, group: string, picture?: LifePicId][],
  explain: string,
  smallWrong?: string,
): LifeSortQ {
  const groupObjs: LifeSortGroup[] = groups.map((label) => ({ id: slug(label), label }));
  const seenItems = new Set<string>();
  const itemObjs: LifeSortItem[] = items.map(([label, , picture]) => {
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
  steps: [label: string, picture?: LifePicId][],
  explain: string,
): LifeOrderQ {
  const stepObjs: LifeOrderStep[] = steps.map(([label, picture], i) => ({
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
): LifeLabelQ {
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

/** Build one Life Skills lesson with three slides: big idea, look closer, your turn. */
export function lifeLesson(
  style: LifeStyle,
  index: number,
  id: string,
  title: string,
  short: string,
  blurb: string,
  picture: LifePicId,
  big: BigIdea,
  look: LookIdea,
  questions: LifeQuestion[],
): LifeLesson {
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
