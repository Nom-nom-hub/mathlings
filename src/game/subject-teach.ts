/**
 * Round 36: real worked teaching text for the 240 non-maths lessons
 * (Reading, Science, World, Art and Music, Life Skills).
 * Every list uses words, letters, sounds, numbers or steps from that lesson.
 */

export type SubjectKind = 'reading' | 'science' | 'world' | 'art' | 'life';

type SourceSlide = {
  tag?: string;
  title: string;
  lines: string[];
  readAloud: string;
  target?: string;
  picture?: string;
};

type SourceQuestion = {
  type: string;
  prompt: string;
  explain: string;
  answer?: unknown;
  options?: { id: string; label: string }[];
  steps?: { id: string; label: string }[];
};

type SourceLesson = {
  id: string;
  worldId: string;
  title: string;
  slides: SourceSlide[];
  questions: SourceQuestion[];
};

const TITLES = ['What we see', 'How we do it', 'Why'] as const;
const TAGS = ['Big idea', 'Watch', 'Got it!'] as const;

function sentence(label: string): string {
  const text = label.trim();
  if (!text) return '';
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function lowerFirst(text: string): string {
  if (!text) return text;
  return text[0].toLowerCase() + text.slice(1);
}

function stepLines(steps: { label: string }[]): string[] {
  const lines = steps.map((s) => sentence(s.label)).filter(Boolean);
  if (lines.length <= 3) return lines;
  const last = lowerFirst(lines[lines.length - 1]);
  return [lines[0], lines[1], `${lines.slice(2, -1).join(' ').replace(/\.$/, '')}, then ${last}`];
}

function trimLines(lines: string[], max: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || seen.has(line)) continue;
    seen.add(line);
    out.push(line);
    if (out.length >= max) break;
  }
  return out;
}

function storyLines(story: { text: string } | undefined): string[] {
  const sentences = (story?.text ?? '').split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length <= 3) return sentences;
  const perLine = Math.ceil(sentences.length / 3);
  const lines: string[] = [];
  for (let i = 0; i < sentences.length; i += perLine) lines.push(sentences.slice(i, i + perLine).join(' '));
  return lines.slice(0, 3);
}

function storyWhy(lesson: SourceLesson, story: { title: string; text: string } | undefined, fallback: string): string {
  const q0 = lesson.questions[0];
  const label = q0?.options?.find((o) => o.id === q0.answer)?.label ?? '';
  if (!label || !story) return fallback;
  const key = label.toLowerCase().replace(/^(a|an|the)\s+/, '');
  const sentence = story.text
    .split(/(?<=[.!?])\s+/)
    .find((s) => s.toLowerCase().includes(key));
  return sentence ? `"${label}" is right. ${sentence}` : fallback;
}

function makeLines(lesson: SourceLesson, subject: SubjectKind): [string, string[], string] {
  const old = lesson.slides;
  const s0 = old[0]?.lines ?? [];
  const s1 = old[1]?.lines ?? [];
  const q0 = lesson.questions[0];
  const why = (q0?.explain ?? s0[s0.length - 1] ?? lesson.title).trim();

  if (subject === 'reading' && lesson.worldId === 'story-time') {
    const story = (lesson.questions[0] as unknown as { story?: { title: string; text: string } }).story;
    const title = story?.title ?? s0[0] ?? lesson.title;
    const see = `The story is "${title}".`;
    const how = storyLines(story);
    return [see, how.length >= 2 ? how : trimLines([...how, ...s1], 3), storyWhy(lesson, story, why)];
  }

  if (subject === 'reading' && lesson.worldId === 'sight-words') {
    const firstReads = (s0[0] ?? '').startsWith('Read it:');
    const secondReads = (s1[0] ?? '').startsWith('Read it:');
    if (firstReads && secondReads) {
      return [`${s0[0]} ${s1[0]}`, trimLines([s0[1], s1[1]], 3), why];
    }
    return [s0[0] ?? lesson.title, trimLines([s0[1], ...s1], 3), why];
  }

  if (subject === 'reading' && lesson.worldId === 'build-a-word') {
    return [s0[0] ?? lesson.title, trimLines([s0[1], ...s1], 3), why];
  }

  const see = (s0[0] ?? lesson.title).trim();
  let how: string[];
  if (subject === 'life') {
    const order = lesson.questions.find((q) => q.type === 'order' && q.steps && q.steps.length >= 2);
    const ordered = order && order.steps!.some((s) => s.label.trim().includes(' '));
    how = ordered ? stepLines(order!.steps!) : trimLines(s1, 3);
  } else {
    how = trimLines(s1, 3);
  }
  if (how.length < 2) how = trimLines([...how, ...s0.slice(1), ...s1], 3);
  return [see, how, why];
}

/** Build the three worked teach slides for one non-maths lesson. */
export function withSubjectTeach<T extends SourceLesson>(lesson: T, subject: SubjectKind): T {
  const old = lesson.slides;
  if (!old || old.length < 2) return lesson;
  const [see, how, why] = makeLines(lesson, subject);
  const pick = (step: number) => old[Math.min(step, old.length - 1)] ?? old[0];
  const slides: SourceSlide[] = [
    {
      tag: TAGS[0],
      title: TITLES[0],
      lines: [see],
      readAloud: see,
      ...(pick(0).target ? { target: pick(0).target } : {}),
      ...(pick(0).picture ? { picture: pick(0).picture } : {}),
    },
    {
      tag: TAGS[1],
      title: TITLES[1],
      lines: how,
      readAloud: how.join(' '),
      ...(pick(1).target ? { target: pick(1).target } : {}),
      ...(pick(1).picture ? { picture: pick(1).picture } : {}),
    },
    {
      tag: TAGS[2],
      title: TITLES[2],
      lines: [why],
      readAloud: why,
      ...(pick(0).picture ? { picture: pick(0).picture } : {}),
    },
  ];
  return { ...lesson, slides };
}
