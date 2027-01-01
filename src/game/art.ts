/** Art and Music trail types and small builders. Shared by the art worlds and ArtScreen. */

export type ArtWorldId =
  | 'colours-shapes'
  | 'drawing-painting'
  | 'cut-fold-build'
  | 'beat-rhythm'
  | 'sing-play'
  | 'look-talk-art';

export type ArtIcon = 'colours' | 'drawing' | 'build' | 'rhythm' | 'sing' | 'gallery';

export type ArtPicId =
  // Colours and Shapes
  | 'csp-colours' | 'csp-mix' | 'csp-warmcool' | 'csp-bigsmall' | 'csp-circles' | 'csp-patterns' | 'csp-drawshapes' | 'csp-around'
  // Drawing and Painting
  | 'dpp-lines' | 'dpp-face' | 'dpp-house' | 'dpp-animal' | 'dpp-brush' | 'dpp-fill' | 'dpp-story' | 'dpp-sign'
  // Cut, Fold and Build
  | 'cfp-scissors' | 'cfp-fold' | 'cfp-boat' | 'cfp-hat' | 'cfp-collage' | 'cfp-join' | 'cfp-boxes' | 'cfp-clean'
  // Beat and Rhythm
  | 'brp-fastslow' | 'brp-clap' | 'brp-loudquiet' | 'brp-longshort' | 'brp-steady' | 'brp-copy' | 'brp-drum' | 'brp-together'
  // Sing and Play
  | 'spp-highlow' | 'spp-together' | 'spp-echo' | 'spp-breath' | 'spp-instruments' | 'spp-families' | 'spp-shaker' | 'spp-song'
  // Look and Talk About Art
  | 'ltp-see' | 'ltp-colours' | 'ltp-feel' | 'ltp-oldnew' | 'ltp-places' | 'ltp-person' | 'ltp-outdoors' | 'ltp-gallery';

export type ArtOption = {
  id: string;
  label: string;
  picture?: ArtPicId;
  say?: string;
};

export type ArtSmall = {
  prompt: string;
  readAloud: string;
  options: ArtOption[];
  answer: string;
  explain: string;
};

type QuestionBase = {
  id: string;
  prompt: string;
  readAloud: string;
  picture?: ArtPicId;
  explain: string;
  small: ArtSmall;
};

export type ArtChoiceQ = QuestionBase & {
  type: 'choice';
  options: ArtOption[];
  /** Correct option id. */
  answer: string;
};

export type ArtSortItem = { id: string; label: string; picture?: ArtPicId };
export type ArtSortGroup = { id: string; label: string };

export type ArtSortQ = QuestionBase & {
  type: 'sort';
  items: ArtSortItem[];
  groups: ArtSortGroup[];
  /** Item id -> group id for every item. */
  answer: Record<string, string>;
};

export type ArtOrderStep = { id: string; label: string; picture?: ArtPicId };

export type ArtOrderQ = QuestionBase & {
  type: 'order';
  /** Steps are stored in the correct order. The screen shows them mixed up. */
  steps: ArtOrderStep[];
  answer: string[];
};

export type ArtLabelQ = QuestionBase & {
  type: 'label';
  /** Sentence with one blank written as ___. */
  sentence: string;
  labels: ArtOption[];
  answer: string;
};

export type ArtQuestion = ArtChoiceQ | ArtSortQ | ArtOrderQ | ArtLabelQ;

export type ArtSlide = {
  tag: string;
  title: string;
  lines: string[];
  readAloud: string;
  picture: ArtPicId;
};

export type ArtLesson = {
  id: string;
  worldId: ArtWorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: ArtIcon;
  color: string;
  colorDark: string;
  slides: ArtSlide[];
  questions: ArtQuestion[];
};

export type ArtWorldMeta = {
  id: ArtWorldId;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: ArtIcon;
  lessons: ArtLesson[];
};

export type ArtStyle = {
  worldId: ArtWorldId;
  icon: ArtIcon;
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

export function sOpt(label: string, picture?: ArtPicId, say?: string): ArtOption {
  return { id: slug(label), label, ...(picture ? { picture } : {}), ...(say ? { say } : {}) };
}

function optionsFor(labels: string[]): ArtOption[] {
  const seen = new Set<string>();
  return labels.map((label) => {
    let id = slug(label);
    let n = 2;
    while (seen.has(id)) id = `${slug(label)}-${n++}`;
    seen.add(id);
    return { id, label };
  });
}

function smallQ(prompt: string, correct: string, wrong: string, explain: string, readAloud?: string): ArtSmall {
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
  picture?: ArtPicId,
): ArtChoiceQ {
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
  items: [label: string, group: string, picture?: ArtPicId][],
  explain: string,
  smallWrong?: string,
): ArtSortQ {
  const groupObjs: ArtSortGroup[] = groups.map((label) => ({ id: slug(label), label }));
  const seenItems = new Set<string>();
  const itemObjs: ArtSortItem[] = items.map(([label, , picture]) => {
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
  steps: [label: string, picture?: ArtPicId][],
  explain: string,
): ArtOrderQ {
  const stepObjs: ArtOrderStep[] = steps.map(([label, picture], i) => ({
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
): ArtLabelQ {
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

/** Build one Art and Music lesson with three slides: big idea, look closer, your turn. */
export function artLesson(
  style: ArtStyle,
  index: number,
  id: string,
  title: string,
  short: string,
  blurb: string,
  picture: ArtPicId,
  big: BigIdea,
  look: LookIdea,
  questions: ArtQuestion[],
): ArtLesson {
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
