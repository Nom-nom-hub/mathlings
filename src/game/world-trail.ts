/** World Trail types and small builders. Shared by the world-trail worlds and WorldTrailScreen. */

export type TrailWorldId =
  | 'our-street'
  | 'maps-compass'
  | 'land-water'
  | 'weather-world'
  | 'people-places'
  | 'taking-care';

export type TrailIcon = 'street' | 'maps' | 'land' | 'worldweather' | 'people' | 'care';

export type TrailPicId =
  // Our Street
  | 'stp-home' | 'stp-school' | 'stp-shops' | 'stp-park' | 'stp-find' | 'stp-lr' | 'stp-near' | 'stp-road'
  // Maps and Compass
  | 'mpp-map' | 'mpp-key' | 'mpp-compass' | 'mpp-treasure' | 'mpp-landmark' | 'mpp-room' | 'mpp-school' | 'mpp-help'
  // Land and Water
  | 'lwp-hills' | 'lwp-valleys' | 'lwp-rivers' | 'lwp-lakes' | 'lwp-sea' | 'lwp-desert' | 'lwp-forest' | 'lwp-where'
  // Weather Around the World
  | 'wwp-hotcold' | 'wwp-rain' | 'wwp-snow' | 'wwp-clothes' | 'wwp-seasons' | 'wwp-homes' | 'wwp-farm' | 'wwp-matters'
  // People and Places
  | 'ppp-homes' | 'ppp-foods' | 'ppp-hello' | 'ppp-clothes' | 'ppp-festivals' | 'ppp-schools' | 'ppp-travel' | 'ppp-kind'
  // Taking Care of Our World
  | 'tcp-bins' | 'tcp-water' | 'tcp-lights' | 'tcp-trees' | 'tcp-animals' | 'tcp-rivers' | 'tcp-recycle' | 'tcp-promise';

export type TrailOption = {
  id: string;
  label: string;
  picture?: TrailPicId;
  say?: string;
};

export type TrailSmall = {
  prompt: string;
  readAloud: string;
  options: TrailOption[];
  answer: string;
  explain: string;
};

type QuestionBase = {
  id: string;
  prompt: string;
  readAloud: string;
  picture?: TrailPicId;
  explain: string;
  small: TrailSmall;
};

export type TrailChoiceQ = QuestionBase & {
  type: 'choice';
  options: TrailOption[];
  /** Correct option id. */
  answer: string;
};

export type TrailSortItem = { id: string; label: string; picture?: TrailPicId };
export type TrailSortGroup = { id: string; label: string };

export type TrailSortQ = QuestionBase & {
  type: 'sort';
  items: TrailSortItem[];
  groups: TrailSortGroup[];
  /** Item id -> group id for every item. */
  answer: Record<string, string>;
};

export type TrailOrderStep = { id: string; label: string; picture?: TrailPicId };

export type TrailOrderQ = QuestionBase & {
  type: 'order';
  /** Steps are stored in the correct order. The screen shows them mixed up. */
  steps: TrailOrderStep[];
  answer: string[];
};

export type TrailLabelQ = QuestionBase & {
  type: 'label';
  /** Sentence with one blank written as ___. */
  sentence: string;
  labels: TrailOption[];
  answer: string;
};

export type TrailQuestion = TrailChoiceQ | TrailSortQ | TrailOrderQ | TrailLabelQ;

export type TrailSlide = {
  tag: string;
  title: string;
  lines: string[];
  readAloud: string;
  picture: TrailPicId;
};

export type TrailLesson = {
  id: string;
  worldId: TrailWorldId;
  index: number;
  title: string;
  short: string;
  blurb: string;
  icon: TrailIcon;
  color: string;
  colorDark: string;
  slides: TrailSlide[];
  questions: TrailQuestion[];
};

export type TrailWorldMeta = {
  id: TrailWorldId;
  name: string;
  subtitle: string;
  blurb: string;
  color: string;
  colorDark: string;
  accent: string;
  icon: TrailIcon;
  lessons: TrailLesson[];
};

export type TrailStyle = {
  worldId: TrailWorldId;
  icon: TrailIcon;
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

export function sOpt(label: string, picture?: TrailPicId, say?: string): TrailOption {
  return { id: slug(label), label, ...(picture ? { picture } : {}), ...(say ? { say } : {}) };
}

function optionsFor(labels: string[]): TrailOption[] {
  const seen = new Set<string>();
  return labels.map((label) => {
    let id = slug(label);
    let n = 2;
    while (seen.has(id)) id = `${slug(label)}-${n++}`;
    seen.add(id);
    return { id, label };
  });
}

function smallQ(prompt: string, correct: string, wrong: string, explain: string, readAloud?: string): TrailSmall {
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
  picture?: TrailPicId,
): TrailChoiceQ {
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
  items: [label: string, group: string, picture?: TrailPicId][],
  explain: string,
  smallWrong?: string,
): TrailSortQ {
  const groupObjs: TrailSortGroup[] = groups.map((label) => ({ id: slug(label), label }));
  const seenItems = new Set<string>();
  const itemObjs: TrailSortItem[] = items.map(([label, , picture]) => {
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
  steps: [label: string, picture?: TrailPicId][],
  explain: string,
): TrailOrderQ {
  const stepObjs: TrailOrderStep[] = steps.map(([label, picture], i) => ({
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
): TrailLabelQ {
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

/** Build one World Trail lesson with three slides: big idea, look closer, your turn. */
export function trailLesson(
  style: TrailStyle,
  index: number,
  id: string,
  title: string,
  short: string,
  blurb: string,
  picture: TrailPicId,
  big: BigIdea,
  look: LookIdea,
  questions: TrailQuestion[],
): TrailLesson {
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
