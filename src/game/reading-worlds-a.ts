import {
  choiceQ,
  opt,
  slide,
  smallQ,
  tilesQ,
  type PicId,
  type ReadingLesson,
  type ReadingQuestion,
} from './reading';

const C = { color: '#E86A4A', colorDark: '#A63A1E' };
const R = { color: '#E0558F', colorDark: '#9C2A5E' };
const S = { color: '#3E9FE8', colorDark: '#1A66B5' };

/* ------------------------------------------------------------------ */
/* 1. Letter Sounds                                                    */
/* ------------------------------------------------------------------ */

function firstQ(id: string, word: string, pic: PicId, letter: string, w1: string, w2: string, sw: string): ReadingQuestion {
  const L = letter.toLowerCase();
  return choiceQ(id, {
    prompt: 'Which sound starts the word?',
    readAloud: word,
    target: word,
    picture: pic,
    options: [opt(L), opt(w1), opt(w2)],
    answer: L,
    explain: `"${word}" starts with /${L}/. The letter ${L} says /${L}/.`,
    small: smallQ(`Which letter starts "${word}": ${L} or ${sw}?`, L, sw, L, `Yes! "${word}" starts with ${L}.`, word),
  });
}

function firstSoundLesson(id: string, index: number, title: string, short: string, blurb: string, items: [string, PicId, string, string, string, string][]): ReadingLesson {
  const [w0, p0, l0] = items[0];
  const questions: ReadingQuestion[] = items.map(([word, pic, letter, w1, w2, sw], i) => firstQ(`${id}-q${i + 1}`, word, pic, letter, w1, w2, sw));
  return {
    id, worldId: 'letter-sounds', index, title, short, blurb, icon: 'letters', ...C,
    slides: [
      slide('Learn', 'Listen for the first sound', [`Look at the ${w0}. The first sound is /${l0.toLowerCase()}/.`, `The letter ${l0.toLowerCase()} says /${l0.toLowerCase()}/.`], `${w0}. ${l0.toLowerCase()}. ${w0}.`, w0, p0),
      slide('Say it', 'Say it slowly', [`Stretch the word: ${w0.split('').join(' - ')}.`, `Blend it back: ${w0}!`], `${w0.split('').join(' - ')}. ${w0}.`, w0.split('').join(' - '), p0),
      slide('Your turn', 'Hear the first sound', ['Listen to the word.', 'Pick the letter for the first sound.'], 'Listen to the word. Pick the letter for the first sound.', undefined, p0),
    ],
    questions,
  };
}

const LS1 = firstSoundLesson('ls-first-sounds', 0, 'First Sounds', 'First Sounds', 'Hear the first sound in a word and find its letter.', [
  ['cat', 'cat', 'c', 's', 'm', 's'],
  ['sun', 'sun', 's', 'm', 't', 'm'],
  ['map', 'map', 'm', 'p', 's', 'p'],
  ['pig', 'pig', 'p', 'b', 'm', 'b'],
]);
// Lesson 1 also blends c-a-t and drags a letter tile.
LS1.questions[4] = tilesQ('ls-first-sounds-q5', 'cat', [1], {
  picture: 'cat',
  prompt: 'Drag the letter that finishes the word.',
  explain: 'The word is cat. Listen: c - a - t. Cat.',
  small: smallQ('Which letter is missing in c_t?', 'a', 'o', 'a', 'c-a-t spells cat.', 'cat'),
});
LS1.questions[5] = choiceQ('ls-first-sounds-q6', {
  prompt: 'Which word do these sounds make?',
  readAloud: 'c - a - t',
  target: 'c - a - t',
  picture: 'cat',
  options: [opt('cat'), opt('cap'), opt('cup')],
  answer: 'cat',
  explain: 'c - a - t blend into cat.',
  small: smallQ('Which word is c - a - t: cat or cap?', 'cat', 'cap', 'cat', 'c - a - t says cat.', 'c - a - t'),
});

const LS2 = firstSoundLesson('ls-hear-start', 1, 'Hear the Start', 'Hear the Start', 'More first sounds to listen for.', [
  ['hat', 'hat', 'h', 'c', 'b', 'c'],
  ['dog', 'dog', 'd', 'b', 'p', 'b'],
  ['bed', 'bed', 'b', 'd', 'h', 'd'],
  ['fish', 'fish', 'f', 's', 'h', 's'],
  ['nest', 'nest', 'n', 'm', 'l', 'm'],
  ['leaf', 'leaf', 'l', 'n', 'f', 'n'],
]);

function blendLesson(id: string, index: number, title: string, short: string, blurb: string, items: [string, PicId][]): ReadingLesson {
  const [w0, p0] = items[0];
  const split = (w: string) => w.split('').join(' - ');
  const questions: ReadingQuestion[] = items.map(([word, pic], i) =>
    tilesQ(`${id}-q${i + 1}`, word, [0], {
      picture: pic,
      prompt: 'Drag the first letter, then blend the sounds.',
      explain: `The word is ${word}. Listen: ${split(word)}. ${word}.`,
      small: smallQ(`Which letter starts "${word}": ${word[0]} or ${word[0] === 'b' ? 'd' : 'b'}?`, word[0], word[0] === 'b' ? 'd' : 'b', word[0], `Yes! ${word} starts with ${word[0]}.`, word),
    }),
  );
  return {
    id, worldId: 'letter-sounds', index, title, short, blurb, icon: 'letters', ...C,
    slides: [
      slide('Blend', 'Put three sounds together', ['Say each sound: c - a - t.', 'Blend them: cat!'], 'c - a - t. cat.', 'c - a - t', 'cat'),
      slide('Blend', `Try ${w0}`, [`Stretch it: ${split(w0)}.`, `Blend it: ${w0}!`], `${split(w0)}. ${w0}.`, split(w0), p0),
      slide('Your turn', 'Build and blend', ['Drag the first letter.', 'Say all three sounds.'], 'Drag the first letter. Say all three sounds.', undefined, p0),
    ],
    questions,
  };
}

const LS3 = blendLesson('ls-blend-three', 2, 'Blend Three Sounds', 'Blend Three', 'Blend three sounds into a word.', [
  ['cat', 'cat'], ['sun', 'sun'], ['pig', 'pig'], ['map', 'map'], ['hat', 'hat'], ['bed', 'bed'],
]);

function soundOutLesson(id: string, index: number, title: string, short: string, blurb: string, items: [string, PicId, string, string][]): ReadingLesson {
  const [w0, p0] = items[0];
  const questions: ReadingQuestion[] = items.map(([word, pic, w1, w2], i) =>
    choiceQ(`${id}-q${i + 1}`, {
      prompt: 'Which word do these sounds make?',
      readAloud: word.split('').join(' - '),
      target: word.split('').join(' - '),
      picture: pic,
      options: [opt(word), opt(w1), opt(w2)],
      answer: word,
      explain: `${word.split('').join(' - ')} blend into ${word}.`,
      small: smallQ(`Which word is ${word.split('').join(' - ')}: ${word} or ${w1}?`, word, w1, word, `Yes! It is ${word}.`, word.split('').join(' - ')),
    }),
  );
  return {
    id, worldId: 'letter-sounds', index, title, short, blurb, icon: 'letters', ...C,
    slides: [
      slide('Blend', 'Sound it out', ['Say each sound: c - a - t.', 'Blend them into one word.'], 'c - a - t. cat.', 'c - a - t', 'cat'),
      slide('Blend', `Try ${w0}`, [`Say the sounds: ${w0.split('').join(' - ')}.`, `Blend it: ${w0}!`], `${w0.split('').join(' - ')}. ${w0}.`, w0.split('').join(' - '), p0),
      slide('Your turn', 'Which word is it?', ['Read the sounds.', 'Pick the word that matches.'], 'Read the sounds. Pick the word that matches.', undefined, p0),
    ],
    questions,
  };
}

const LS4 = soundOutLesson('ls-sound-it-out', 3, 'Sound It Out', 'Sound It Out', 'Blend sounds and pick the matching word.', [
  ['cat', 'cat', 'cap', 'cup'], ['dog', 'dog', 'log', 'dig'], ['sun', 'sun', 'son', 'bug'], ['pig', 'pig', 'pen', 'pin'], ['hen', 'hen', 'pen', 'hand'], ['map', 'map', 'mop', 'cap'],
]);

function endSoundQ(id: string, word: string, pic: PicId, letter: string, w1: string, w2: string, sw: string): ReadingQuestion {
  const L = letter.toLowerCase();
  return choiceQ(id, {
    prompt: 'Which sound is at the end of the word?',
    readAloud: word,
    target: word,
    picture: pic,
    options: [opt(L), opt(w1), opt(w2)],
    answer: L,
    explain: `"${word}" ends with /${L}/. Listen: ${word.split('').join(' - ')}.`,
    small: smallQ(`Which letter ends "${word}": ${L} or ${sw}?`, L, sw, L, `Yes! "${word}" ends with ${L}.`, word),
  });
}

const LS5: ReadingLesson = {
  id: 'ls-last-sounds', worldId: 'letter-sounds', index: 4, title: 'Last Sounds', short: 'Last Sounds', blurb: 'Hear the sound at the end of a word.', icon: 'letters', ...C,
  slides: [
    slide('Learn', 'Listen to the end', ['Say the word slowly: ca - t.', 'The last sound is /t/.'], 'cat. The last sound is t.', 'cat', 'cat'),
    slide('Learn', 'Find the last letter', ['Dog ends with /g/.', 'The letter g says /g/.'], 'dog. g. dog.', 'dog', 'dog'),
    slide('Your turn', 'What is the last sound?', ['Listen to the whole word.', 'Pick the letter at the end.'], 'Listen to the whole word. Pick the letter at the end.', undefined, 'sun'),
  ],
  questions: [
    endSoundQ('ls-last-sounds-q1', 'cat', 'cat', 't', 'p', 's', 'p'),
    endSoundQ('ls-last-sounds-q2', 'dog', 'dog', 'g', 'd', 't', 'd'),
    endSoundQ('ls-last-sounds-q3', 'sun', 'sun', 'n', 's', 'm', 's'),
    endSoundQ('ls-last-sounds-q4', 'cup', 'cup', 'p', 't', 'c', 't'),
    endSoundQ('ls-last-sounds-q5', 'bed', 'bed', 'd', 'b', 'p', 'b'),
    endSoundQ('ls-last-sounds-q6', 'map', 'map', 'p', 'm', 't', 'm'),
  ],
};

function vowelQ(id: string, word: string, pic: PicId, vowel: string): ReadingQuestion {
  const v = vowel.toLowerCase();
  const other = v === 'a' ? 'o' : 'a';
  return choiceQ(id, {
    prompt: 'Which vowel sound is in the middle?',
    readAloud: word,
    target: word,
    picture: pic,
    options: ['a', 'e', 'i', 'o', 'u'].map((x) => opt(x)),
    answer: v,
    explain: `"${word}" has the short ${v} sound in the middle: ${word.split('').join('-')}.`,
    small: smallQ(`Which vowel is in the middle of "${word}": ${v} or ${other}?`, v, other, v, `Yes! ${word} has the short ${v} sound.`, word),
  });
}

const LS6: ReadingLesson = {
  id: 'ls-middle-sounds', worldId: 'letter-sounds', index: 5, title: 'Middle Sounds', short: 'Middle Sounds', blurb: 'Listen for the short vowel in the middle.', icon: 'letters', ...C,
  slides: [
    slide('Learn', 'Listen to the middle', ['Say it slowly: c - a - t.', 'The middle sound is /a/.'], 'cat. The middle sound is a.', 'c - a - t', 'cat'),
    slide('Learn', 'Short vowels', ['a, e, i, o, u are vowels.', 'Pig has the short i sound.'], 'a, e, i, o, u. Pig has the short i sound.', 'a e i o u', 'pig'),
    slide('Your turn', 'Which vowel is hiding?', ['Say the word slowly.', 'Pick the vowel in the middle.'], 'Say the word slowly. Pick the vowel in the middle.', undefined, 'sun'),
  ],
  questions: [
    vowelQ('ls-middle-sounds-q1', 'cat', 'cat', 'a'),
    vowelQ('ls-middle-sounds-q2', 'pig', 'pig', 'i'),
    vowelQ('ls-middle-sounds-q3', 'bed', 'bed', 'e'),
    vowelQ('ls-middle-sounds-q4', 'dog', 'dog', 'o'),
    vowelQ('ls-middle-sounds-q5', 'sun', 'sun', 'u'),
    vowelQ('ls-middle-sounds-q6', 'hat', 'hat', 'a'),
  ],
};

const LS7 = blendLesson('ls-blend-four', 6, 'Blend Four Sounds', 'Blend Four', 'Stretch four sounds and blend them into a word.', [
  ['frog', 'frog'], ['fish', 'fish'], ['nest', 'nest'], ['hand', 'hand'], ['tree', 'tree'], ['crab', 'crab'],
]);

const LS8: ReadingLesson = {
  id: 'ls-sound-detective', worldId: 'letter-sounds', index: 7, title: 'Sound Detective', short: 'Sound Detective', blurb: 'Find first, middle, last and blended sounds.', icon: 'letters', ...C,
  slides: [
    slide('Review', 'Be a sound detective', ['Look at the start of the word.', 'Listen for the middle and the end.'], 'Look at the start. Listen for the middle and the end.', 'dog', 'dog'),
    slide('Review', 'Blend it', ['Stretch the sounds: f - r - o - g.', 'Blend them: frog!'], 'f - r - o - g. frog.', 'f - r - o - g', 'frog'),
    slide('Your turn', 'Solve the clues', ['Listen to each word.', 'Use what you know about sounds.'], 'Listen to each word. Use what you know about sounds.', undefined, 'frog'),
  ],
  questions: [
    firstQ('ls-sound-detective-q1', 'dog', 'dog', 'd', 'b', 'g', 'b'),
    vowelQ('ls-sound-detective-q2', 'sun', 'sun', 'u'),
    endSoundQ('ls-sound-detective-q3', 'cup', 'cup', 'p', 't', 'c', 't'),
    choiceQ('ls-sound-detective-q4', {
      prompt: 'Which word do these sounds make?', readAloud: 'f - r - o - g', target: 'f - r - o - g', picture: 'frog',
      options: [opt('frog'), opt('fox'), opt('log')], answer: 'frog', explain: 'f - r - o - g blend into frog.',
      small: smallQ('Which word is f - r - o - g: frog or fox?', 'frog', 'fox', 'frog', 'f - r - o - g says frog.', 'f - r - o - g'),
    }),
    tilesQ('ls-sound-detective-q5', 'stop', [0], {
      picture: 'bus',
      prompt: 'Drag the first letter of the word stop.',
      explain: 'Stop starts with s. Listen: s - t - o - p. Stop.',
      small: smallQ('Which letter starts "stop": s or t?', 's', 't', 's', 'Stop starts with s.', 'stop'),
    }),
    vowelQ('ls-sound-detective-q6', 'bed', 'bed', 'e'),
  ],
};

export const LETTER_LESSONS: ReadingLesson[] = [LS1, LS2, LS3, LS4, LS5, LS6, LS7, LS8];

/* ------------------------------------------------------------------ */
/* 2. Rhyme Time                                                       */
/* ------------------------------------------------------------------ */

function rhymeQ(id: string, target: string, ending: string, pic: PicId | undefined, correct: string, wrong1: string, wrong2: string): ReadingQuestion {
  return choiceQ(id, {
    prompt: `Which word rhymes with "${target}"?`,
    readAloud: target,
    target,
    picture: pic,
    options: [opt(correct), opt(wrong1), opt(wrong2)],
    answer: correct.toLowerCase(),
    explain: `"${target}" and "${correct}" both end in -${ending}. They rhyme!`,
    small: smallQ(`Which word ends like "${target}": ${correct} or ${wrong1}?`, correct, wrong1, correct, `Yes! ${target} and ${correct} rhyme.`, target),
  });
}

function rhymeLesson(
  id: string, index: number, title: string, short: string, blurb: string, ending: string, familyWords: string[], items: [string, string, string, string, string, string, string, PicId?][],
): ReadingLesson {
  const [t0, , , , , , , p0] = items[0];
  const questions = items.map(([target, end, _p, correct, wrong1, wrong2, _x, pic], i) => rhymeQ(`${id}-q${i + 1}`, target, end, pic, correct, wrong1, wrong2));
  return {
    id, worldId: 'rhyme-time', index, title, short, blurb, icon: 'rhyme', ...R,
    slides: [
      slide('Learn', `The -${ending} family`, [`Words that end the same way rhyme.`, ...familyWords.slice(0, 3).map((w) => `Say them: ${w}.`)], `${familyWords.join(', ')}. They rhyme.`, familyWords.join('  '), p0),
      slide('Listen', 'Listen for the end', [`Listen to the end of each word.`, `${familyWords[0]} and ${familyWords[1]} sound alike at the end.`], `${familyWords[0]} and ${familyWords[1]} rhyme.`, `${familyWords[0]} - ${familyWords[1]}`, p0),
      slide('Your turn', 'Pick the rhyme', [`Which word rhymes with ${t0}?`, 'Say both words and listen to the end.'], `Which word rhymes with ${t0}?`, t0, p0),
    ],
    questions,
  };
}

const R1 = rhymeLesson('rt-at-family', 0, '-at Family', '-at Family', 'Rhyme with cat, hat, bat and mat.', 'at', ['cat', 'hat', 'bat', 'mat'], [
  ['cat', 'at', '', 'hat', 'dog', 'sun', '', 'cat'],
  ['bat', 'at', '', 'mat', 'tree', 'cup', '', 'bat'],
  ['rat', 'at', '', 'cat', 'box', 'bee', '', 'rat'],
  ['hat', 'at', '', 'bat', 'fish', 'key', '', 'hat'],
  ['mat', 'at', '', 'rat', 'cake', 'moon', '', 'mat'],
  ['that', 'at', '', 'cat', 'milk', 'ring', '', undefined],
]);
const R2 = rhymeLesson('rt-an-ap', 1, '-an and -ap', '-an & -ap', 'Rhyme with fan, pan, map and cap.', 'an', ['fan', 'pan', 'man', 'map', 'cap', 'nap'], [
  ['fan', 'an', '', 'pan', 'dog', 'sun', '', 'fan'],
  ['pan', 'an', '', 'fan', 'cup', 'tree', '', 'pan'],
  ['van', 'an', '', 'can', 'pig', 'hat', '', 'van'],
  ['can', 'an', '', 'van', 'bed', 'moon', '', 'can'],
  ['map', 'ap', '', 'cap', 'hen', 'star', '', 'map'],
  ['cap', 'ap', '', 'map', 'fish', 'key', '', 'cap'],
]);
const R3 = rhymeLesson('rt-op', 2, '-op Family', '-op Family', 'Rhyme with mop, top, hop and pop.', 'op', ['mop', 'top', 'hop', 'pop', 'stop', 'shop'], [
  ['mop', 'op', '', 'top', 'cat', 'bee', '', 'mop'],
  ['top', 'op', '', 'mop', 'sun', 'bed', '', 'top'],
  ['hop', 'op', '', 'pop', 'fish', 'cake', '', undefined],
  ['pop', 'op', '', 'hop', 'tree', 'hat', '', undefined],
  ['stop', 'op', '', 'shop', 'milk', 'bird', '', undefined],
  ['shop', 'op', '', 'stop', 'boat', 'ring', '', 'shop'],
]);
const R4 = rhymeLesson('rt-ig-in', 3, '-ig and -in', '-ig & -in', 'Rhyme with pig, wig, pin and fin.', 'ig', ['pig', 'wig', 'big', 'dig', 'pin', 'win', 'fin', 'bin'], [
  ['pig', 'ig', '', 'wig', 'sun', 'cup', '', 'pig'],
  ['wig', 'ig', '', 'big', 'dog', 'map', '', 'wig'],
  ['big', 'ig', '', 'dig', 'hen', 'key', '', undefined],
  ['pin', 'in', '', 'fin', 'cat', 'star', '', 'pin'],
  ['fin', 'in', '', 'bin', 'tree', 'bell', '', 'fin'],
  ['bin', 'in', '', 'pin', 'cake', 'bus', '', 'bin'],
]);
const R5 = rhymeLesson('rt-ed-en', 4, '-ed and -en', '-ed & -en', 'Rhyme with bed, red, hen and ten.', 'ed', ['bed', 'red', 'led', 'hen', 'ten', 'pen', 'men'], [
  ['bed', 'ed', '', 'red', 'cat', 'sun', '', 'bed'],
  ['red', 'ed', '', 'bed', 'fish', 'kite', '', 'red'],
  ['hen', 'en', '', 'ten', 'map', 'bus', '', 'hen'],
  ['ten', 'en', '', 'pen', 'dog', 'apple', '', 'ten'],
  ['pen', 'en', '', 'men', 'tree', 'star', '', 'pen'],
  ['men', 'en', '', 'hen', 'boat', 'cake', '', undefined],
]);
const R6 = rhymeLesson('rt-ing', 5, '-ing Endings', '-ing Endings', 'Rhyme with sing, ring, king and wing.', 'ing', ['sing', 'ring', 'king', 'wing', 'swing', 'bring'], [
  ['sing', 'ing', '', 'ring', 'cat', 'bed', '', undefined],
  ['ring', 'ing', '', 'king', 'sun', 'map', '', 'ring'],
  ['king', 'ing', '', 'wing', 'fish', 'cup', '', 'king'],
  ['wing', 'ing', '', 'sing', 'cake', 'tree', '', 'wing'],
  ['swing', 'ing', '', 'bring', 'milk', 'star', '', undefined],
  ['thing', 'ing', '', 'sing', 'bus', 'leaf', '', undefined],
]);
const R7 = rhymeLesson('rt-ake-ee', 6, '-ake and -ee', '-ake & -ee', 'Rhyme with cake, lake, bee and tree.', 'ake', ['cake', 'lake', 'make', 'take', 'bee', 'tree', 'three'], [
  ['cake', 'ake', '', 'lake', 'dog', 'sun', '', 'cake'],
  ['lake', 'ake', '', 'cake', 'pig', 'hen', '', 'lake'],
  ['make', 'ake', '', 'take', 'cup', 'bell', '', undefined],
  ['take', 'ake', '', 'make', 'bird', 'boat', '', undefined],
  ['bee', 'ee', '', 'tree', 'hat', 'bus', '', 'bee'],
  ['tree', 'ee', '', 'bee', 'book', 'star', '', 'tree'],
]);
const R8 = rhymeLesson('rt-rhyme-mix', 7, 'Rhyme Mix', 'Rhyme Mix', 'Listen for rhymes from all the families.', 'at', ['cat', 'hat', 'dog', 'log', 'pig', 'wig'], [
  ['cat', 'at', '', 'hat', 'dog', 'sun', '', 'cat'],
  ['dog', 'og', '', 'log', 'bee', 'map', '', 'dog'],
  ['pig', 'ig', '', 'wig', 'cup', 'tree', '', 'pig'],
  ['bed', 'ed', '', 'red', 'fish', 'star', '', 'bed'],
  ['cake', 'ake', '', 'lake', 'hen', 'ring', '', 'cake'],
  ['sing', 'ing', '', 'ring', 'boat', 'hat', '', undefined],
]);

export const RHYME_LESSONS: ReadingLesson[] = [R1, R2, R3, R4, R5, R6, R7, R8];

/* ------------------------------------------------------------------ */
/* 3. Sight Words                                                      */
/* ------------------------------------------------------------------ */

function fillQ(id: string, word: string, blanked: string, full: string, readAloud: string, pic: PicId | undefined, wrong1: string, wrong2: string): ReadingQuestion {
  const w = word.toLowerCase();
  return choiceQ(id, {
    prompt: 'Pick the word that fits.',
    readAloud,
    target: blanked,
    picture: pic,
    options: [opt(w), opt(wrong1), opt(wrong2)],
    answer: w,
    explain: `"${w}" fits best: "${full}"`,
    small: smallQ(`Pick the word: ${w} or ${wrong1}.`, w, wrong1, w, `"${w}" fits: "${full}"`, readAloud),
  });
}

function hearQ(id: string, word: string, wrong1: string, wrong2: string, sw: string): ReadingQuestion {
  return choiceQ(id, {
    prompt: 'Tap the speaker. Which word did you hear?',
    readAloud: word,
    options: [opt(word.toLowerCase()), opt(wrong1), opt(wrong2)],
    answer: word.toLowerCase(),
    explain: `You heard "${word.toLowerCase()}". Find it in the sentence: ${word.toLowerCase()}.`,
    small: smallQ(`Which word did you hear: ${word.toLowerCase()} or ${sw}?`, word.toLowerCase(), sw, word.toLowerCase(), `Yes, "${word.toLowerCase()}".`, word),
  });
}

type FillItem = [word: string, blanked: string, full: string, readAloud: string, pic: PicId | undefined, wrong1: string, wrong2: string];

function sightLesson(
  id: string, index: number, title: string, short: string, blurb: string,
  words: [string, string], sentences: FillItem[], sounds: [string, string, string, string][],
): ReadingLesson {
  const [w1, w2] = words;
  const first = sentences.find((s) => s[0].toLowerCase() === w1.toLowerCase())!;
  const second = sentences.find((s) => s[0].toLowerCase() === w2.toLowerCase())!;
  const questions: ReadingQuestion[] = [
    ...sentences.map(([word, blanked, full, readAloud, pic, w1, w2], i) => fillQ(`${id}-q${i + 1}`, word, blanked, full, readAloud, pic, w1, w2)),
    ...sounds.map(([word, a, b, c], i) => hearQ(`${id}-q${sentences.length + i + 1}`, word, a, b, c)),
  ];
  return {
    id, worldId: 'sight-words', index, title, short, blurb, icon: 'sight', ...S,
    slides: [
      slide('Read', `Word 1: ${w1}`, [`Read it: ${w1}.`, first[2]], `${w1}. ${first[2]}`, w1, first[4]),
      slide('Read', `Word 2: ${w2}`, [`Read it: ${w2}.`, second[2]], `${w2}. ${second[2]}`, w2, second[4]),
      slide('Your turn', 'Read and pick', ['Read the sentence.', 'Pick the word that fits.'], 'Read the sentence. Pick the word that fits.', undefined, first[4]),
    ],
    questions,
  };
}

const S1 = sightLesson('sw-the-and', 0, 'the and and', 'the & and', 'Read the sight words "the" and "and".', ['the', 'and'], [
  ['the', 'I see ___ cat.', 'I see the cat.', 'I see ... cat.', 'cat', 'and', 'you'],
  ['the', '___ sun is up.', 'The sun is up.', '... sun is up.', 'sun', 'and', 'was'],
  ['the', 'Look at ___ tree.', 'Look at the tree.', 'Look at ... tree.', 'tree', 'and', 'they'],
  ['and', 'Mia ___ Ben play.', 'Mia and Ben play.', 'Mia ... Ben play.', 'ball', 'the', 'you'],
  ['and', 'I like milk ___ cake.', 'I like milk and cake.', 'I like milk ... cake.', 'cake', 'the', 'was'],
], [['the', 'and', 'you', 'and'], ['and', 'the', 'you', 'the']]);

const S2 = sightLesson('sw-you-was', 1, 'you and was', 'you & was', 'Read the sight words "you" and "was".', ['you', 'was'], [
  ['you', '___ are my friend.', 'You are my friend.', '... are my friend.', 'smile', 'was', 'the'],
  ['you', 'Can ___ help me?', 'Can you help me?', 'Can ... help me?', 'hand', 'was', 'and'],
  ['you', 'I like ___.', 'I like you.', 'I like ...', 'ball', 'was', 'the'],
  ['was', 'The cat ___ in the box.', 'The cat was in the box.', 'The cat ... in the box.', 'box', 'you', 'and'],
  ['was', 'It ___ a big dog.', 'It was a big dog.', 'It ... a big dog.', 'dog', 'you', 'the'],
], [['you', 'was', 'the', 'was'], ['was', 'you', 'and', 'you']]);

const S3 = sightLesson('sw-they-are', 2, 'they and are', 'they & are', 'Read the sight words "they" and "are".', ['they', 'are'], [
  ['they', '___ are my pets.', 'They are my pets.', '... are my pets.', 'cat', 'are', 'was'],
  ['they', '___ play in the park.', 'They play in the park.', '... play in the park.', 'ball', 'are', 'you'],
  ['they', '___ eat the cake.', 'They eat the cake.', '... eat the cake.', 'cake', 'are', 'the'],
  ['are', 'We ___ happy.', 'We are happy.', 'We ... happy.', 'smile', 'they', 'was'],
  ['are', 'The bees ___ busy.', 'The bees are busy.', 'The bees ... busy.', 'bee', 'they', 'and'],
], [['they', 'are', 'the', 'are'], ['are', 'they', 'you', 'they']]);

const S4 = sightLesson('sw-with-for', 3, 'with and for', 'with & for', 'Read the sight words "with" and "for".', ['with', 'for'], [
  ['with', 'I play ___ my dog.', 'I play with my dog.', 'I play ... my dog.', 'dog', 'for', 'the'],
  ['with', 'Pip is ___ me.', 'Pip is with me.', 'Pip is ... me.', 'cat', 'for', 'and'],
  ['with', 'She sings ___ a smile.', 'She sings with a smile.', 'She sings ... a smile.', 'smile', 'for', 'was'],
  ['for', 'This gift is ___ you.', 'This gift is for you.', 'This gift is ... you.', 'balloon', 'with', 'the'],
  ['for', 'I got a cake ___ Ben.', 'I got a cake for Ben.', 'I got a cake ... Ben.', 'cake', 'with', 'and'],
], [['with', 'for', 'the', 'for'], ['for', 'with', 'you', 'with']]);

const S5 = sightLesson('sw-have-said', 4, 'have and said', 'have & said', 'Read the sight words "have" and "said".', ['have', 'said'], [
  ['have', 'I ___ a red hat.', 'I have a red hat.', 'I ... a red hat.', 'hat', 'said', 'was'],
  ['have', 'We ___ two cats.', 'We have two cats.', 'We ... two cats.', 'cat', 'said', 'the'],
  ['have', 'They ___ a big box.', 'They have a big box.', 'They ... a big box.', 'box', 'said', 'and'],
  ['said', 'Pip ___ hello.', 'Pip said hello.', 'Pip ... hello.', 'bird', 'have', 'was'],
  ['said', 'Sam ___ thank you.', 'Sam said thank you.', 'Sam ... thank you.', 'smile', 'have', 'the'],
], [['have', 'said', 'the', 'said'], ['said', 'have', 'and', 'have']]);

const S6 = sightLesson('sw-what-come', 5, 'what and come', 'what & come', 'Read the sight words "what" and "come".', ['what', 'come'], [
  ['what', '___ is in the box?', 'What is in the box?', '... is in the box?', 'box', 'come', 'the'],
  ['what', '___ do you see?', 'What do you see?', '... do you see?', 'star', 'come', 'was'],
  ['what', '___ is your name?', 'What is your name?', '... is your name?', 'book', 'come', 'and'],
  ['come', '___ and play!', 'Come and play!', '... and play!', 'ball', 'what', 'the'],
  ['come', 'Please ___ here.', 'Please come here.', 'Please ... here.', 'house', 'what', 'was'],
], [['what', 'come', 'the', 'come'], ['come', 'what', 'you', 'what']]);

const S7 = sightLesson('sw-look-like', 6, 'look and like', 'look & like', 'Read the sight words "look" and "like".', ['look', 'like'], [
  ['look', '___ at the moon.', 'Look at the moon.', '... at the moon.', 'moon', 'like', 'and'],
  ['look', 'I ___ at the fish.', 'I look at the fish.', 'I ... at the fish.', 'fish', 'like', 'was'],
  ['look', '___ under the bed.', 'Look under the bed.', '... under the bed.', 'bed', 'like', 'the'],
  ['like', 'I ___ cake.', 'I like cake.', 'I ... cake.', 'cake', 'look', 'and'],
  ['like', 'We ___ to run.', 'We like to run.', 'We ... to run.', 'ball', 'look', 'was'],
], [['look', 'like', 'the', 'like'], ['like', 'look', 'you', 'look']]);

const S8: ReadingLesson = {
  id: 'sw-sight-mix', worldId: 'sight-words', index: 7, title: 'Sight Word Mix', short: 'Sight Mix', blurb: 'Read all your sight words in sentences.', icon: 'sight', ...S,
  slides: [
    slide('Review', 'Read them fast', ['the, and, you, was', 'they, are, with, for'], 'the, and, you, was, they, are, with, for.', 'the and you was', 'cat'),
    slide('Review', 'Read them in a sentence', ['I see the cat.', 'Mia and Ben play.'], 'I see the cat. Mia and Ben play.', 'I see the cat.', 'cat'),
    slide('Your turn', 'Read and pick', ['Read the sentence.', 'Pick the word that makes sense.'], 'Read the sentence. Pick the word that makes sense.', undefined, 'box'),
  ],
  questions: [
    fillQ('sw-sight-mix-q1', 'the', 'I see ___ sun.', 'I see the sun.', 'I see ... sun.', 'sun', 'and', 'you'),
    fillQ('sw-sight-mix-q2', 'and', 'Mia ___ Ben play.', 'Mia and Ben play.', 'Mia ... Ben play.', 'ball', 'the', 'was'),
    fillQ('sw-sight-mix-q3', 'you', '___ are my friend.', 'You are my friend.', '... are my friend.', 'smile', 'was', 'the'),
    fillQ('sw-sight-mix-q4', 'was', 'The cat ___ in the box.', 'The cat was in the box.', 'The cat ... in the box.', 'box', 'you', 'and'),
    fillQ('sw-sight-mix-q5', 'they', '___ are my pets.', 'They are my pets.', '... are my pets.', 'dog', 'are', 'was'),
    fillQ('sw-sight-mix-q6', 'are', 'We ___ happy.', 'We are happy.', 'We ... happy.', 'smile', 'they', 'the'),
  ],
};

export const SIGHT_LESSONS: ReadingLesson[] = [S1, S2, S3, S4, S5, S6, S7, S8];
