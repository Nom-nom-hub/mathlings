import {
  choiceQ,
  makeTiles,
  opt,
  slide,
  smallQ,
  tilesQ,
  type PicId,
  type ReadingLesson,
  type ReadingOption,
  type ReadingQuestion,
  type ReadingStory,
} from './reading';

const B = { color: '#22A778', colorDark: '#0E6B52' };
const M = { color: '#D99A1F', colorDark: '#8F5E00' };
const T = { color: '#7C8FF0', colorDark: '#3A4BB5' };

/* ------------------------------------------------------------------ */
/* 4. Build a Word                                                     */
/* ------------------------------------------------------------------ */

function maskOf(word: string, hide: number[]): string {
  return word.split('').map((ch, i) => (hide.includes(i) ? '_' : ch)).join('');
}

function buildQ(id: string, word: string, hide: number[], pic: PicId, focus: string): ReadingQuestion {
  const mask = maskOf(word, hide);
  const missing = hide.map((i) => word[i]).join('');
  const tiles = makeTiles(word, hide, id);
  const wrongTile = tiles.find((t) => !missing.includes(t)) ?? 'x';
  const wrong = hide.map(() => wrongTile).join('');
  return tilesQ(id, word, hide, {
    picture: pic,
    prompt: `Drag the letter tile${hide.length > 1 ? 's' : ''} to finish the word.`,
    explain: `The word is "${word}". ${focus} Listen: ${word.split('').join(' - ')}. ${word}.`,
    small: smallQ(`Which letters are missing in ${mask}: ${missing} or ${wrong}?`, missing, wrong, missing, `Yes! ${mask.replace(/_/g, missing.split('').join(''))} spells ${word}.`, word),
  });
}

function buildLesson(
  id: string, index: number, title: string, short: string, blurb: string,
  focus: string, items: [string, PicId, number[]][],
): ReadingLesson {
  const [w0, p0, h0] = items[0];
  const mask0 = maskOf(w0, h0);
  return {
    id, worldId: 'build-a-word', index, title, short, blurb, icon: 'buildword', ...B,
    slides: [
      slide('Sound', focus, [`Say the word: ${w0}.`, `Listen: ${w0.split('').join(' - ')}.`], `${w0}. ${w0.split('').join(' - ')}. ${w0}.`, w0, p0),
      slide('Build', `Build ${w0}`, [`The letters are ${w0.split('').join(', ')}.`, `One letter is missing: ${mask0}.`], `${w0.split('').join(', ')}. ${mask0}.`, mask0, p0),
      slide('Your turn', 'Drag and build', ['Drag each letter tile into a blank.', 'Say the word when it is complete.'], 'Drag each letter tile into a blank. Say the word when it is complete.', undefined, p0),
    ],
    questions: items.map(([word, pic, hide], i) => buildQ(`${id}-q${i + 1}`, word, hide, pic, focus)),
  };
}

const B1 = buildLesson('bw-short-a', 0, 'Short a', 'Short a', 'Build words with the short a sound.', 'The short a sound is in the middle: a as in cat.', [
  ['cat', 'cat', [1]], ['hat', 'hat', [1]], ['bat', 'bat', [1]], ['map', 'map', [1]], ['mat', 'mat', [1]], ['rat', 'rat', [1]],
]);
const B2 = buildLesson('bw-short-e', 1, 'Short e', 'Short e', 'Build words with the short e sound.', 'The short e sound is in the middle: e as in bed.', [
  ['bed', 'bed', [1]], ['hen', 'hen', [1]], ['pen', 'pen', [1]], ['ten', 'ten', [1]], ['web', 'web', [1]], ['nest', 'nest', [1]],
]);
const B3 = buildLesson('bw-short-i', 2, 'Short i', 'Short i', 'Build words with the short i sound.', 'The short i sound is in the middle: i as in pig.', [
  ['pig', 'pig', [1]], ['wig', 'wig', [1]], ['pin', 'pin', [1]], ['fin', 'fin', [1]], ['bin', 'bin', [1]], ['fish', 'fish', [1]],
]);
const B4 = buildLesson('bw-short-o', 3, 'Short o', 'Short o', 'Build words with the short o sound.', 'The short o sound is in the middle: o as in dog.', [
  ['dog', 'dog', [1]], ['log', 'log', [1]], ['box', 'box', [1]], ['fox', 'fox', [1]], ['pot', 'pot', [1]], ['sock', 'sock', [1]],
]);
const B5 = buildLesson('bw-short-u', 4, 'Short u', 'Short u', 'Build words with the short u sound.', 'The short u sound is in the middle: u as in bug.', [
  ['bug', 'bug', [1]], ['cup', 'cup', [1]], ['bus', 'bus', [1]], ['sun', 'sun', [1]], ['duck', 'duck', [1]], ['drum', 'drum', [1]],
]);
const B6 = buildLesson('bw-sh-ch', 5, 'sh and ch', 'sh & ch', 'Build words with sh and ch.', 'Two letters can make one sound: sh as in ship, ch as in chair.', [
  ['ship', 'ship', [0, 1]], ['fish', 'fish', [2, 3]], ['shoe', 'shoe', [0, 1]], ['chair', 'chair', [0, 1]], ['dish', 'dish', [2, 3]], ['shop', 'shop', [0, 1]],
]);
const B7 = buildLesson('bw-th-ck', 6, 'th, ck and More', 'th & ck', 'Build words with th and ck, plus a review.', 'Two letters can make one sound: th as in three, ck as in duck.', [
  ['three', 'three', [0, 1]], ['duck', 'duck', [2, 3]], ['sock', 'sock', [2, 3]], ['truck', 'truck', [3, 4]], ['ship', 'ship', [0, 1]], ['chair', 'chair', [0, 1]],
]);
const B8 = buildLesson('bw-blend-it', 7, 'Blend It', 'Blend It', 'Build words with blends at the start.', 'Blend two sounds together: fr as in frog, cr as in crab.', [
  ['frog', 'frog', [1, 2]], ['crab', 'crab', [1, 2]], ['stop', 'stop', [1, 2]], ['nest', 'nest', [1, 2]], ['drum', 'drum', [1, 2]], ['tree', 'tree', [1, 2]],
]);

export const BUILD_LESSONS: ReadingLesson[] = [B1, B2, B3, B4, B5, B6, B7, B8];

/* ------------------------------------------------------------------ */
/* 5. Word Meanings                                                    */
/* ------------------------------------------------------------------ */

function makePick(id: string, prompt: string, readAloud: string, pic: PicId | undefined, options: ReadingOption[], answerLabel: string, explain: string, smallWrong: string): ReadingQuestion {
  const answer = opt(answerLabel).id;
  const opts = options;
  return choiceQ(id, {
    prompt,
    readAloud,
    target: readAloud,
    ...(pic ? { picture: pic } : {}),
    options: opts,
    answer,
    explain,
    small: smallQ(`Pick again: ${answerLabel} or ${smallWrong}?`, answerLabel, smallWrong, answerLabel, explain, readAloud),
  });
}

type PickSpec = [prompt: string, readAloud: string, pic: PicId, correct: string, wrong1: string, wrong2: string];

function pickLesson(
  id: string, index: number, title: string, short: string, blurb: string, _icon: 'meanings' | 'book',
  slideInfo: { title: string; lines: string[]; readAloud: string; target: string; picture: PicId }[],
  items: PickSpec[], explainTpl: (readAloud: string, correct: string) => string,
): ReadingLesson {
  return {
    id, worldId: 'word-meanings', index, title, short, blurb, icon: 'meanings', ...M,
    slides: slideInfo.map((s) => slide('Learn', s.title, s.lines, s.readAloud, s.target, s.picture)),
    questions: items.map(([prompt, readAloud, pic, correct, w1, w2], i) =>
      makePick(`${id}-q${i + 1}`, prompt, readAloud, pic, [opt(correct), opt(w1), opt(w2)], correct, explainTpl(readAloud, correct), w1),
    ),
  };
}

const M1 = pickLesson('wm-opposites-1', 0, 'Opposites 1', 'Opposites 1', 'Find the word that means the opposite.', 'meanings', [
  { title: 'What is an opposite?', lines: ['Opposites are across from each other.', 'Hot and cold are opposites.'], readAloud: 'Hot and cold are opposites.', target: 'hot - cold', picture: 'sun' },
  { title: 'More opposites', lines: ['Up and down are opposites.', 'Happy and sad are opposites.'], readAloud: 'Up and down are opposites. Happy and sad are opposites.', target: 'up - down', picture: 'balloon' },
  { title: 'Your turn', lines: ['Look at the picture.', 'Pick the opposite word.'], readAloud: 'Look at the picture. Pick the opposite word.', target: 'opposite', picture: 'smile' },
], [
  ['Which word is the opposite of hot?', 'hot', 'sun', 'cold', 'wet', 'slow'],
  ['Which word is the opposite of up?', 'up', 'balloon', 'down', 'fast', 'open'],
  ['Which word is the opposite of day?', 'day', 'sun', 'night', 'moon', 'tree'],
  ['Which word is the opposite of big?', 'big', 'house', 'small', 'fast', 'loud'],
  ['Which word is the opposite of happy?', 'happy', 'smile', 'sad', 'tall', 'wet'],
  ['Which word is the opposite of open?', 'open', 'door', 'closed', 'fast', 'full'],
], (word, correct) => `"${word}" and "${correct}" are opposites.`);

const M2 = pickLesson('wm-opposites-2', 1, 'Opposites 2', 'Opposites 2', 'More opposite pairs to spot.', 'meanings', [
  { title: 'Wet and dry', lines: ['A wet sock is full of water.', 'A dry sock is not wet.'], readAloud: 'Wet and dry are opposites.', target: 'wet - dry', picture: 'sock' },
  { title: 'Fast and slow', lines: ['A rabbit is fast.', 'A snail is slow.'], readAloud: 'Fast and slow are opposites.', target: 'fast - slow', picture: 'rabbit' },
  { title: 'Your turn', lines: ['Look at the picture.', 'Pick the opposite word.'], readAloud: 'Look at the picture. Pick the opposite word.', target: 'opposite', picture: 'drop' },
], [
  ['Which word is the opposite of wet?', 'wet', 'drop', 'dry', 'cold', 'fast'],
  ['Which word is the opposite of fast?', 'fast', 'rabbit', 'slow', 'small', 'open'],
  ['Which word is the opposite of full?', 'full', 'cup', 'empty', 'hot', 'tall'],
  ['Which word is the opposite of loud?', 'loud', 'bell', 'quiet', 'sad', 'dry'],
  ['Which word is the opposite of above?', 'above', 'kite', 'below', 'big', 'open'],
  ['Which word is the opposite of old?', 'old', 'book', 'new', 'slow', 'wet'],
], (word, correct) => `"${word}" and "${correct}" are opposites.`);

const M3 = pickLesson('wm-same-meaning', 2, 'Same Meaning', 'Same Meaning', 'Pick the word that means the same.', 'meanings', [
  { title: 'Words that mean the same', lines: ['Happy and glad mean the same thing.', 'Big and large mean almost the same.'], readAloud: 'Happy and glad mean the same thing. Big and large mean almost the same.', target: 'happy = glad', picture: 'smile' },
  { title: 'More word pairs', lines: ['Small and little mean the same.', 'Fast and quick mean the same.'], readAloud: 'Small and little mean the same. Fast and quick mean the same.', target: 'small = little', picture: 'mouse' },
  { title: 'Your turn', lines: ['Read the word.', 'Pick the word that means the same.'], readAloud: 'Read the word. Pick the word that means the same.', target: 'same meaning', picture: 'book' },
], [
  ['Which word means the same as happy?', 'happy', 'smile', 'glad', 'sad', 'slow'],
  ['Which word means the same as big?', 'big', 'house', 'large', 'little', 'wet'],
  ['Which word means the same as small?', 'small', 'mouse', 'little', 'huge', 'loud'],
  ['Which word means the same as fast?', 'fast', 'rabbit', 'quick', 'slow', 'cold'],
  ['Which word means the same as look?', 'look', 'book', 'see', 'run', 'talk'],
  ['Which word means the same as talk?', 'talk', 'bird', 'speak', 'jump', 'sleep'],
], (word, correct) => `"${word}" and "${correct}" mean the same thing.`);

const SORT_GROUPS = ['Fruit', 'Animal', 'Toy'];

function sortQ(id: string, item: string, pic: PicId, group: string, explain: string): ReadingQuestion {
  const wrong = SORT_GROUPS.filter((g) => g !== group);
  return choiceQ(id, {
    prompt: `Which group does "${item}" belong in?`,
    readAloud: item,
    target: item,
    picture: pic,
    options: [opt(group), opt(wrong[0]), opt(wrong[1])],
    answer: opt(group).id,
    explain,
    small: smallQ(`Is "${item}" a ${group} or a ${wrong[0]}?`, group, wrong[0], group, explain, item),
  });
}

const M4: ReadingLesson = {
  id: 'wm-sort-it', worldId: 'word-meanings', index: 3, title: 'Sort It Out', short: 'Sort It Out', blurb: 'Sort words into groups.', icon: 'meanings', ...M,
  slides: [
    slide('Learn', 'Words have groups', ['An apple is a fruit.', 'A cat is an animal.'], 'An apple is a fruit. A cat is an animal.', 'apple - cat', 'apple'),
    slide('Learn', 'Find the group', ['Socks are things you wear.', 'A drum is a toy.'], 'Socks are things you wear. A drum is a toy.', 'sock - drum', 'drum'),
    slide('Your turn', 'Which group?', ['Look at the picture.', 'Pick the group it belongs in.'], 'Look at the picture. Pick the group it belongs in.', undefined, 'banana'),
  ],
  questions: [
    sortQ('wm-sort-it-q1', 'apple', 'apple', 'Fruit', 'An apple is a fruit. You can eat it.'),
    sortQ('wm-sort-it-q2', 'banana', 'banana', 'Fruit', 'A banana is a fruit. It is yellow and sweet.'),
    sortQ('wm-sort-it-q3', 'cat', 'cat', 'Animal', 'A cat is an animal. It says meow.'),
    sortQ('wm-sort-it-q4', 'dog', 'dog', 'Animal', 'A dog is an animal. It says woof.'),
    sortQ('wm-sort-it-q5', 'ball', 'ball', 'Toy', 'A ball is a toy. You can bounce it.'),
    sortQ('wm-sort-it-q6', 'drum', 'drum', 'Toy', 'A drum is a toy. You can tap it.'),
  ],
};

const PLACES = ['Park', 'Pond', 'Home'];
function placeQ(id: string, item: string, pic: PicId, place: string, explain: string): ReadingQuestion {
  const wrong = PLACES.filter((p) => p !== place);
  return choiceQ(id, {
    prompt: `Where do you see a ${item}?`,
    readAloud: item,
    target: item,
    picture: pic,
    options: [opt(place), opt(wrong[0]), opt(wrong[1])],
    answer: opt(place).id,
    explain,
    small: smallQ(`Do you see a ${item} at the ${place} or the ${wrong[0]}?`, place, wrong[0], place, explain, item),
  });
}

const M5: ReadingLesson = {
  id: 'wm-where', worldId: 'word-meanings', index: 4, title: 'Where Does It Go?', short: 'Where?', blurb: 'Sort words by where you see them.', icon: 'meanings', ...M,
  slides: [
    slide('Learn', 'Places', ['You see a tree in the park.', 'You see a duck at the pond.'], 'You see a tree in the park. You see a duck at the pond.', 'park - pond', 'tree'),
    slide('Learn', 'At home', ['You see a bed at home.', 'You see a cake at home.'], 'You see a bed at home. You see a cake at home.', 'home', 'bed'),
    slide('Your turn', 'Where is it?', ['Look at the picture.', 'Pick the place.'], 'Look at the picture. Pick the place.', undefined, 'duck'),
  ],
  questions: [
    placeQ('wm-where-q1', 'tree', 'tree', 'Park', 'You see a tree in the park.'),
    placeQ('wm-where-q2', 'ball', 'ball', 'Park', 'You play with a ball in the park.'),
    placeQ('wm-where-q3', 'fish', 'fish', 'Pond', 'A fish lives in the pond.'),
    placeQ('wm-where-q4', 'duck', 'duck', 'Pond', 'A duck swims in the pond.'),
    placeQ('wm-where-q5', 'bed', 'bed', 'Home', 'You sleep in a bed at home.'),
    placeQ('wm-where-q6', 'cake', 'cake', 'Home', 'You eat cake at home.'),
  ],
};

const M6: ReadingLesson = {
  id: 'wm-action-words', worldId: 'word-meanings', index: 5, title: 'Action Words', short: 'Action Words', blurb: 'Pick the word that tells what you do.', icon: 'meanings', ...M,
  slides: [
    slide('Learn', 'Doing words', ['Read a book. Eat a cake.', 'These words tell what you do.'], 'Read a book. Eat a cake. These words tell what you do.', 'read - eat', 'book'),
    slide('Learn', 'More doing words', ['Sleep in a bed.', 'Run with a ball.'], 'Sleep in a bed. Run with a ball.', 'sleep - run', 'bed'),
    slide('Your turn', 'Pick the action', ['Look at the picture.', 'Pick the word that tells what you do.'], 'Look at the picture. Pick the word that tells what you do.', undefined, 'ball'),
  ],
  questions: [
    ['What do you do with a book?', 'book', 'book', 'read', 'sleep', 'eat'],
    ['What do you do with a cake?', 'cake', 'cake', 'eat', 'swim', 'run'],
    ['What do you do in a bed?', 'bed', 'bed', 'sleep', 'read', 'jump'],
    ['What do you do with a ball?', 'ball', 'ball', 'run', 'sleep', 'eat'],
    ['What does a fish do?', 'fish', 'fish', 'swim', 'fly', 'read'],
    ['What do you do with a cup?', 'cup', 'cup', 'drink', 'sleep', 'run'],
  ].map(([prompt, readAloud, pic, correct, w1, w2], i) =>
    makePick(`wm-action-words-q${i + 1}`, prompt, readAloud, pic as PicId, [opt(correct), opt(w1), opt(w2)], correct, `You ${correct} with a ${readAloud}.`, w1),
  ),
};

const M7: ReadingLesson = {
  id: 'wm-describing-words', worldId: 'word-meanings', index: 6, title: 'Describing Words', short: 'Describing', blurb: 'Pick the word that describes the picture.', icon: 'meanings', ...M,
  slides: [
    slide('Learn', 'Describing words', ['A smile shows a happy face.', 'A frown shows a sad face.'], 'A smile shows a happy face. A frown shows a sad face.', 'happy - sad', 'smile'),
    slide('Learn', 'How is it?', ['A rabbit is fast.', 'A snail is slow.'], 'A rabbit is fast. A snail is slow.', 'fast - slow', 'snail'),
    slide('Your turn', 'Describe it', ['Look at the picture.', 'Pick the word that describes it.'], 'Look at the picture. Pick the word that describes it.', undefined, 'snow'),
  ],
  questions: [
    ['Which word describes this face?', 'smile', 'smile', 'happy', 'cold', 'slow'],
    ['Which word describes this face?', 'frown', 'frown', 'sad', 'fast', 'hot'],
    ['Which word describes a snail?', 'snail', 'snail', 'slow', 'fast', 'loud'],
    ['Which word describes a rabbit?', 'rabbit', 'rabbit', 'fast', 'slow', 'wet'],
    ['Which word describes snow?', 'snow', 'snow', 'cold', 'hot', 'full'],
    ['Which word describes the sun?', 'sun', 'sun', 'hot', 'cold', 'empty'],
  ].map(([prompt, readAloud, pic, correct, w1, w2], i) =>
    makePick(`wm-describing-words-q${i + 1}`, prompt, readAloud, pic as PicId, [opt(correct), opt(w1), opt(w2)], correct, `The ${readAloud} is ${correct}.`, w1),
  ),
};

const M8: ReadingLesson = {
  id: 'wm-meaning-mix', worldId: 'word-meanings', index: 7, title: 'Word Meaning Mix', short: 'Meaning Mix', blurb: 'Opposites, same meaning and groups together.', icon: 'meanings', ...M,
  slides: [
    slide('Review', 'Words and meanings', ['Opposites are across from each other.', 'Some words mean the same thing.'], 'Opposites are across from each other. Some words mean the same thing.', 'big - small', 'house'),
    slide('Review', 'Groups', ['An apple is a fruit.', 'A cat is an animal.'], 'An apple is a fruit. A cat is an animal.', 'apple - cat', 'apple'),
    slide('Your turn', 'Use what you know', ['Read each clue.', 'Pick the best word.'], 'Read each clue. Pick the best word.', undefined, 'apple'),
  ],
  questions: [
    makePick('wm-meaning-mix-q1', 'Which word is the opposite of hot?', 'hot', 'sun', [opt('cold'), opt('fast'), opt('big')], 'cold', '"Hot" and "cold" are opposites.', 'fast'),
    makePick('wm-meaning-mix-q2', 'Which word means the same as happy?', 'happy', 'smile', [opt('glad'), opt('sad'), opt('slow')], 'glad', '"Happy" and "glad" mean the same.', 'sad'),
    sortQ('wm-meaning-mix-q3', 'apple', 'apple', 'Fruit', 'An apple is a fruit.'),
    makePick('wm-meaning-mix-q4', 'What do you do with a book?', 'book', 'book', [opt('read'), opt('eat'), opt('swim')], 'read', 'You read a book.', 'eat'),
    makePick('wm-meaning-mix-q5', 'Which word describes a snail?', 'snail', 'snail', [opt('slow'), opt('fast'), opt('loud')], 'slow', 'A snail is slow.', 'fast'),
    makePick('wm-meaning-mix-q6', 'Which word means the same as big?', 'big', 'house', [opt('large'), opt('little'), opt('wet')], 'large', '"Big" and "large" mean the same.', 'little'),
  ],
};

export const MEANING_LESSONS: ReadingLesson[] = [M1, M2, M3, M4, M5, M6, M7, M8];

/* ------------------------------------------------------------------ */
/* 6. Story Time                                                       */
/* ------------------------------------------------------------------ */

type StoryQSpec = [prompt: string, correct: string, wrong1: string, wrong2: string];
type StorySpec = { title: string; text: string; picture: PicId; questions: StoryQSpec[] };

const SIMPLE_EXPLAIN = 'Look back at the story. It tells you the answer.';

function storyQuestion(id: string, story: ReadingStory, spec: StoryQSpec): ReadingQuestion {
  const [prompt, correct, wrong1, wrong2] = spec;
  return choiceQ(id, {
    prompt,
    readAloud: story.text,
    story,
    target: story.title,
    options: [opt(correct), opt(wrong1), opt(wrong2)],
    answer: opt(correct).id,
    explain: `"${correct}" is right. ${SIMPLE_EXPLAIN}`,
    small: smallQ(prompt, correct, wrong1, opt(correct).id, `"${correct}" is right. ${SIMPLE_EXPLAIN}`, story.text),
  });
}

function storyLesson(id: string, index: number, title: string, short: string, blurb: string, stories: StorySpec[]): ReadingLesson {
  const s0 = stories[0];
  const s1 = stories[1];
  const questions: ReadingQuestion[] = [];
  stories.forEach((spec, si) => {
    const story: ReadingStory = { title: spec.title, text: spec.text, picture: spec.picture };
    spec.questions.forEach((q, qi) => {
      questions.push(storyQuestion(`${id}-q${si + 1}-${qi + 1}`, story, q));
    });
  });
  return {
    id, worldId: 'story-time', index, title, short, blurb, icon: 'book', ...T,
    slides: [
      slide('Read', 'Listen and read', [s0.title, s0.text.split(/(?<=[.!?])\s+/)[0]], `${s0.title}. ${s0.text}`, s0.title, s0.picture),
      slide('Look', 'Look at the picture', ['Who is in the story?', 'What is happening?'], `${s0.title}. Look at the picture. Who is in the story? What is happening?`, s1.title, s0.picture),
      slide('Your turn', 'Answer the questions', ['Read or listen to the story.', 'Then pick the best answer.'], 'Read or listen to the story. Then pick the best answer.', undefined, s1.picture),
    ],
    questions,
  };
}

const T1 = storyLesson('st-pips-red-ball', 0, "Pip's Red Ball", "Pip's Ball", 'Read a short story about Pip and a ball.', [
  {
    title: "Pip's Red Ball", picture: 'ball',
    text: 'Pip has a red ball. Pip kicks the ball. The ball rolls to the dog. The dog runs with the ball. Pip and the dog play!',
    questions: [
      ['What does Pip have?', 'A red ball', 'A blue hat', 'A green kite'],
      ['Who runs with the ball?', 'The dog', 'The cat', 'The duck'],
      ['What do Pip and the dog do at the end?', 'They play', 'They sleep', 'They eat cake'],
    ],
  },
  {
    title: 'The Lost Cat', picture: 'cat',
    text: 'Mia has a cat named Tom. Tom is not in the house. Mia looks in the box. Tom is in the box! Tom takes a nap.',
    questions: [
      ['Who is Tom?', 'A cat', 'A dog', 'A duck'],
      ['Where is Tom?', 'In the box', 'On the bed', 'In the tree'],
      ['What does Tom do in the box?', 'He takes a nap', 'He eats cake', 'He runs away'],
    ],
  },
]);

const T2 = storyLesson('st-trip-to-pond', 1, 'A Trip to the Pond', 'Trip to the Pond', 'Read a story about ducks at a pond.', [
  {
    title: 'A Trip to the Pond', picture: 'duck',
    text: 'Ben and Dad go to the pond. They see a duck on the water. The duck has three small ducklings. The ducklings swim to the reeds. Ben smiles at the ducks.',
    questions: [
      ['Where do Ben and Dad go?', 'To the pond', 'To the shop', 'To the park'],
      ['How many ducklings does the duck have?', 'Three', 'Two', 'Five'],
      ['What do the ducklings do?', 'They swim', 'They fly', 'They sleep'],
    ],
  },
  {
    title: 'The Big Box', picture: 'box',
    text: 'Sam gets a big box. What is in the box? Sam sees a small dog. The dog licks Sam on the hand. Sam hugs the dog.',
    questions: [
      ['What does Sam get?', 'A big box', 'A red kite', 'A small cat'],
      ['What is in the box?', 'A small dog', 'A big cake', 'A blue hat'],
      ['What does the dog do to Sam?', 'Licks Sam on the hand', 'Runs up a tree', 'Eats Sam lunch'],
    ],
  },
]);

const T3 = storyLesson('st-bens-kite', 2, "Ben's New Kite", "Ben's Kite", 'Read a story about a kite and the wind.', [
  {
    title: "Ben's New Kite", picture: 'kite',
    text: 'Ben has a new kite. The kite is blue and red. Ben runs up the hill. The wind lifts the kite. The kite flies high!',
    questions: [
      ['What is new?', 'A kite', 'A bike', 'A hat'],
      ['What colors is the kite?', 'Blue and red', 'Green and yellow', 'Black and white'],
      ['Where does Ben run?', 'Up the hill', 'To the pond', 'Into the house'],
    ],
  },
  {
    title: 'The Little Seed', picture: 'flower',
    text: 'Ana plants a seed in the soil. The sun shines on the seed. Ana waters it with a jug. A small green shoot comes up. The seed is a plant now!',
    questions: [
      ['What does Ana plant?', 'A seed', 'A cake', 'A sock'],
      ['What comes up from the soil?', 'A green shoot', 'A red ball', 'A blue kite'],
      ['What does Ana use to water the seed?', 'A jug', 'A box', 'A hat'],
    ],
  },
]);

const T4 = storyLesson('st-milk-and-cake', 3, 'Milk and Cake', 'Milk & Cake', 'Read a story about a sweet treat.', [
  {
    title: 'Milk and Cake', picture: 'cake',
    text: 'Grandma makes a cake. It is a sweet cake with jam. Kim eats cake and drinks milk. Kim says, "Thank you, Grandma!" Grandma smiles.',
    questions: [
      ['Who makes a cake?', 'Grandma', 'Kim', 'Pip'],
      ['What is in the cake?', 'Jam', 'Fish', 'Corn'],
      ['What does Kim say?', 'Thank you, Grandma!', 'Good night, Grandma!', 'Look at the cake!'],
    ],
  },
  {
    title: 'The Rainy Day', picture: 'rain',
    text: 'It is a rainy day. Max puts on his boots. He jumps in the puddles. A small frog hops by. Max says, "Hello, frog!"',
    questions: [
      ['What is the weather like?', 'Rainy', 'Sunny', 'Snowy'],
      ['What does Max jump in?', 'Puddles', 'Boxes', 'Beds'],
      ['What hops by?', 'A frog', 'A duck', 'A dog'],
    ],
  },
]);

const T5 = storyLesson('st-pip-shop', 4, 'Pip Goes to the Shop', 'Pip at the Shop', 'Read a story about shopping and lunch.', [
  {
    title: 'Pip Goes to the Shop', picture: 'apple',
    text: 'Pip and Mum go to the shop. Pip sees a bag of apples. Mum buys the apples and some bread. At home, Pip makes a sandwich. It is a good lunch!',
    questions: [
      ['Where do Pip and Mum go?', 'To the shop', 'To the pond', 'To the park'],
      ['What does Mum buy?', 'Apples and bread', 'Milk and cake', 'Fish and corn'],
      ['What does Pip make at home?', 'A sandwich', 'A kite', 'A sock'],
    ],
  },
  {
    title: 'The Lost Sock', picture: 'sock',
    text: 'Jill cannot find her red sock. She looks under the bed. She looks in the bag. Her dog has the sock! Jill laughs.',
    questions: [
      ['What is missing?', 'A red sock', 'A blue hat', 'A small dog'],
      ['Where does Jill look first?', 'Under the bed', 'In the tree', 'On the moon'],
      ['Why does Jill laugh?', 'Her dog has the sock', 'She finds a cake', 'The sock is on her foot'],
    ],
  },
]);

const T6 = storyLesson('st-new-friend', 5, 'A New Friend', 'A New Friend', 'Read a story about making a friend.', [
  {
    title: 'A New Friend', picture: 'ball',
    text: 'Leo sees a new boy at school. The boy is called Sam. Leo says, "Come and play with me!" They play with a ball. Now they are friends.',
    questions: [
      ['Where is Leo?', 'At school', 'At the pond', 'In the shop'],
      ['What is the new boy called?', 'Sam', 'Ben', 'Max'],
      ['What do they play with?', 'A ball', 'A kite', 'A drum'],
    ],
  },
  {
    title: 'The Bird and the Nest', picture: 'nest',
    text: 'A little bird sits on a branch. She has twigs and grass. She builds a nest. Three eggs are in the nest. The bird sings a happy song.',
    questions: [
      ['What does the bird build?', 'A nest', 'A box', 'A cake'],
      ['How many eggs are in the nest?', 'Three', 'One', 'Six'],
      ['What does the bird do at the end?', 'She sings', 'She swims', 'She sleeps'],
    ],
  },
]);

const T7 = storyLesson('st-kite-tree', 6, 'The Kite in the Tree', 'Kite in a Tree', 'Read a story about a kite that gets stuck.', [
  {
    title: 'The Kite in the Tree', picture: 'tree',
    text: 'Tom and Ana fly a kite. The wind blows hard. The kite goes up into a tree. Ana climbs up to get it. Now the kite is safe.',
    questions: [
      ['What do Tom and Ana fly?', 'A kite', 'A ball', 'A bird'],
      ['Where does the kite go?', 'Into a tree', 'Into the pond', 'Into a box'],
      ['Who climbs the tree?', 'Ana', 'Tom', 'A dog'],
    ],
  },
  {
    title: 'Fish for Supper', picture: 'dish',
    text: 'Dad cooks fish for supper. Mia sets the plates on the table. They eat fish with peas and bread. Mia says, "This is yummy!"',
    questions: [
      ['What does Dad cook?', 'Fish', 'Cake', 'Eggs'],
      ['What does Mia set on the table?', 'Plates', 'Toys', 'Socks'],
      ['What does Mia say?', 'This is yummy!', 'I am sleepy!', 'Look at the fish!'],
    ],
  },
]);

const T8 = storyLesson('st-snow-dog', 7, 'The Snow Dog', 'Snow Dog', 'Read two stories about the night and the snow.', [
  {
    title: 'The Snow Dog', picture: 'snow',
    text: 'It snows all night. In the morning, Rex runs into the snow. He digs a big hole. Rex finds his ball in the snow! He barks and runs back.',
    questions: [
      ['What falls all night?', 'Snow', 'Rain', 'Leaves'],
      ['Who digs a hole?', 'Rex', 'Pip', 'Mia'],
      ['What does Rex find?', 'His ball', 'A sock', 'A bone'],
    ],
  },
  {
    title: 'Pip and the Moon', picture: 'moon',
    text: 'Pip looks up at the night sky. The moon is big and bright. Pip sees many stars. Pip says, "Good night, moon!" Then Pip goes to sleep.',
    questions: [
      ['What does Pip look at?', 'The night sky', 'The pond', 'A book'],
      ['What does Pip say?', 'Good night, moon!', 'Hello, sun!', 'Come and play!'],
      ['What does Pip do then?', 'Goes to sleep', 'Eats cake', 'Runs to the shop'],
    ],
  },
]);

export const STORY_LESSONS: ReadingLesson[] = [T1, T2, T3, T4, T5, T6, T7, T8];
