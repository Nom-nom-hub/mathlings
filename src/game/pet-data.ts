import type { WorldId } from './types';

/** The 12 collectible Mathlings. Pip stays the guide; these are the pets a kid wins. */
export type PetId =
  | 'taffy'
  | 'gumdrop'
  | 'clover'
  | 'pebble'
  | 'maple'
  | 'kernel'
  | 'muffin'
  | 'splash'
  | 'crust'
  | 'cherry'
  | 'summit'
  | 'nimbus'
  | 'biscuit'
  | 'tock'
  | 'thimble'
  | 'bramble'
  | 'frost'
  | 'nova'
  | 'pogo'
  | 'sly'
  | 'tally'
  | 'mango'
  | 'jigsaw'
  | 'cliff'
  | 'wren'
  | 'quill'
  | 'echo'
  | 'rune'
  | 'poppy'
  | 'fable'
  | 'drizzle'
  | 'basil'
  | 'pulse'
  | 'spark'
  | 'cork'
  | 'orbit'
  | 'puddle'
  | 'atlas'
  | 'river'
  | 'sunny'
  | 'momo'
  | 'fern'
  | 'crayon'
  | 'sketch'
  | 'foldy'
  | 'tempo'
  | 'melody'
  | 'frame'
  | 'dot'
  | 'bubbles'
  | 'zippy'
  | 'pepper'
  | 'penny'
  | 'huggy'
  | 'ridge'
  | 'trek'
  | 'odds'
  | 'digit'
  | 'mimo'
  | 'tango'
  | 'scoop'
  | 'willow'
  | 'nori'
  | 'gizmo'
  | 'dune'
  | 'comet'
  | 'kiko'
  | 'zephyr'
  | 'tuk'
  | 'terra'
  | 'doodle'
  | 'easel'
  | 'bongo'
  | 'aria'
  | 'mitten'
  | 'muffet'
  | 'button'
  | 'gusto'
  | 'patch'
  | 'dash'
  | 'luna'
  | 'king';

export type PetSubject = 'math' | 'reading' | 'science' | 'world' | 'art' | 'life';
export type PetGroupId = PetSubject | 'all';

export type PetGroup = {
  id: PetGroupId;
  name: string;
  note: string;
  color: string;
  colorDark: string;
};

export const PET_SUBJECTS: PetSubject[] = ['math', 'reading', 'science', 'world', 'art', 'life'];

export const PET_GROUPS: PetGroup[] = [
  { id: 'math', name: 'Math', note: 'Numbers and puzzles', color: '#FF8FB0', colorDark: '#C24E78' },
  { id: 'reading', name: 'Reading', note: 'Word Woods', color: '#5B8FE8', colorDark: '#2A55A8' },
  { id: 'science', name: 'Science', note: 'Science Trail', color: '#73C97B', colorDark: '#2F7F45' },
  { id: 'world', name: 'World', note: 'World Trail', color: '#35A7C2', colorDark: '#116A80' },
  { id: 'art', name: 'Art and Music', note: 'Art and Music Trail', color: '#F26D5B', colorDark: '#B03028' },
  { id: 'life', name: 'Life Skills', note: 'Life Skills Trail', color: '#5FBF6A', colorDark: '#237A36' },
  { id: 'all', name: 'All Subjects', note: 'Whole-game milestones', color: '#FFD447', colorDark: '#C98A00' },
];

export type PetMilestone =
  | { kind: 'world'; worldId: WorldId; hint: string }
  | { kind: 'lessons'; count: number; hint: string }
  | { kind: 'subjectLessons'; subject: PetSubject; count: number; hint: string }
  | { kind: 'subjectWorlds'; subject: PetSubject; count: number; hint: string }
  | { kind: 'allSubjects'; hint: string }
  | { kind: 'stars'; count: number; hint: string }
  | { kind: 'everySubjectPet'; hint: string };

export type Pet = {
  id: PetId;
  /** Her name, for example "Taffy". */
  name: string;
  /** What kind of Mathling she is, for example "Candy Bunny". */
  species: string;
  /** Main body colour. */
  color: string;
  colorDark: string;
  accent: string;
  /** One word that describes her. */
  personality: string;
  /** The one line she says when she hatches and in the Pet Book. */
  line: string;
  /** Her own talking blip pattern: notes in Hz, low to high. */
  talk: number[];
  /** The real milestone that earns her egg. */
  milestone: PetMilestone;
  /** Round 32: the Pet Book group for newer pets. Older pets use petGroupId(). */
  group?: PetGroupId;
};

/** Pip the guide's own talking pattern. */
export const PIP_TALK = [330, 392, 440, 392];

export const PETS: Pet[] = [
  {
    id: 'taffy',
    name: 'Taffy',
    species: 'Candy Bunny',
    color: '#FF8FB0',
    colorDark: '#C24E78',
    accent: '#FFE066',
    personality: 'bouncy',
    line: 'Boing boing! I love sweet sums!',
    talk: [660, 880, 1100, 1320],
    milestone: { kind: 'lessons', count: 5, hint: 'Finish 5 lessons' },
  },
  {
    id: 'gumdrop',
    name: 'Gumdrop',
    species: 'Gumdrop Turtle',
    color: '#58C9A5',
    colorDark: '#1E8F78',
    accent: '#FFB0C8',
    personality: 'steady',
    line: 'Slow and steady, we got this.',
    talk: [262, 294, 330, 294],
    milestone: { kind: 'world', worldId: 'candy', hint: 'Finish Candy Cove' },
  },
  {
    id: 'clover',
    name: 'Clover',
    species: 'Garden Cat',
    color: '#6FD08C',
    colorDark: '#2E8B57',
    accent: '#FFD447',
    personality: 'curious',
    line: 'Meow! Let us grow big numbers!',
    talk: [494, 587, 659, 784, 659],
    milestone: { kind: 'lessons', count: 10, hint: 'Finish 10 lessons' },
  },
  {
    id: 'pebble',
    name: 'Pebble',
    species: 'Seed Hedgehog',
    color: '#E8A85C',
    colorDark: '#A86A1E',
    accent: '#7ADDBD',
    personality: 'proud',
    line: 'I counted every one of my spikes!',
    talk: [370, 415, 370, 494],
    milestone: { kind: 'world', worldId: 'garden', hint: 'Finish Tens & Ones Garden' },
  },
  {
    id: 'maple',
    name: 'Maple',
    species: 'Orchard Fox',
    color: '#F2843A',
    colorDark: '#B54E12',
    accent: '#FFF1C4',
    personality: 'clever',
    line: 'Rows of apples, rows of fun!',
    talk: [523, 659, 587, 784],
    milestone: { kind: 'lessons', count: 15, hint: 'Finish 15 lessons' },
  },
  {
    id: 'kernel',
    name: 'Kernel',
    species: 'Popcorn Chick',
    color: '#FFD447',
    colorDark: '#C98A00',
    accent: '#FF7A59',
    personality: 'chirpy',
    line: 'Peep peep! Times tables are easy!',
    talk: [1046, 1175, 1318, 1568],
    milestone: { kind: 'world', worldId: 'orchard', hint: 'Finish Array Orchard' },
  },
  {
    id: 'muffin',
    name: 'Muffin',
    species: 'Picnic Penguin',
    color: '#4C86E8',
    colorDark: '#1A4FA8',
    accent: '#FFB0C8',
    personality: 'fair',
    line: 'Sharing is caring. Let us split it!',
    talk: [392, 440, 523, 440],
    milestone: { kind: 'lessons', count: 20, hint: 'Finish 20 lessons' },
  },
  {
    id: 'splash',
    name: 'Splash',
    species: 'Berry Seal',
    color: '#4CC9F0',
    colorDark: '#1479A8',
    accent: '#FF5C7A',
    personality: 'giggly',
    line: 'Splash! Every plate gets the same!',
    talk: [587, 698, 784, 880, 1046],
    milestone: { kind: 'world', worldId: 'picnic', hint: 'Finish Sharing Picnic' },
  },
  {
    id: 'crust',
    name: 'Crust',
    species: 'Pie Hamster',
    color: '#F2C879',
    colorDark: '#B8842E',
    accent: '#FF8FB0',
    personality: 'sweet',
    line: 'Mmm, I love a big slice!',
    talk: [330, 370, 440, 370, 330],
    milestone: { kind: 'lessons', count: 25, hint: 'Finish 25 lessons' },
  },
  {
    id: 'cherry',
    name: 'Cherry',
    species: 'Berry Ladybug',
    color: '#E8508A',
    colorDark: '#9C2A5E',
    accent: '#FFE066',
    personality: 'kind',
    line: 'Half for you and half for me!',
    talk: [659, 784, 880, 784, 659],
    milestone: { kind: 'world', worldId: 'bakery', hint: 'Finish Fraction Pie Bakery' },
  },
  {
    id: 'summit',
    name: 'Summit',
    species: 'Mountain Owl',
    color: '#7C8FF0',
    colorDark: '#3A4BB5',
    accent: '#FFE066',
    personality: 'wise',
    line: 'Whoo! We climbed to one hundred!',
    talk: [220, 262, 330, 392],
    milestone: { kind: 'lessons', count: 30, hint: 'Finish 30 lessons' },
  },
  {
    id: 'nimbus',
    name: 'Nimbus',
    species: 'Cloud Dragon',
    color: '#B48CF2',
    colorDark: '#6B43B8',
    accent: '#FFD447',
    personality: 'brave',
    line: 'Roar! I can count to one thousand!',
    talk: [294, 392, 494, 659, 784],
    milestone: { kind: 'world', worldId: 'mountain', hint: 'Finish Big Number Mountain' },
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    species: 'Coin Puppy',
    color: '#D99A5B',
    colorDark: '#9A5E22',
    accent: '#FFE066',
    personality: 'eager',
    line: 'Woof! I found a shiny coin!',
    talk: [392, 523, 659, 523],
    milestone: { kind: 'lessons', count: 38, hint: 'Finish 38 lessons' },
  },
  {
    id: 'tock',
    name: 'Tock',
    species: 'Clock Mouse',
    color: '#7A8FA8',
    colorDark: '#3E4E66',
    accent: '#FFD447',
    personality: 'punctual',
    line: 'Tick tock! It is always a good time!',
    talk: [880, 784, 880, 988],
    milestone: { kind: 'lessons', count: 47, hint: 'Finish 47 lessons' },
  },
  {
    id: 'thimble',
    name: 'Thimble',
    species: 'Measure Bee',
    color: '#FFB000',
    colorDark: '#A87400',
    accent: '#4A2A22',
    personality: 'busy',
    line: 'Buzz! Let us measure it together!',
    talk: [523, 587, 659, 784, 659],
    milestone: { kind: 'lessons', count: 56, hint: 'Finish 56 lessons' },
  },
  {
    id: 'bramble',
    name: 'Bramble',
    species: 'Story Frog',
    color: '#4FB06A',
    colorDark: '#1E7A3A',
    accent: '#FFE066',
    personality: 'dreamy',
    line: 'Ribbit! Every story has a sum!',
    talk: [330, 392, 440, 392, 440],
    milestone: { kind: 'lessons', count: 65, hint: 'Finish 65 lessons' },
  },
  {
    id: 'frost',
    name: 'Frost',
    species: 'Below-Zero Yeti',
    color: '#B8DCF2',
    colorDark: '#4A86B0',
    accent: '#FFFFFF',
    personality: 'bold',
    line: 'Brrr! Below zero is cool!',
    talk: [220, 196, 262, 196],
    milestone: { kind: 'lessons', count: 74, hint: 'Finish 74 lessons' },
  },
  {
    id: 'nova',
    name: 'Nova',
    species: 'Ratio Rocket',
    color: '#FF5C7A',
    colorDark: '#B02A48',
    accent: '#FFE066',
    personality: 'daring',
    line: 'Zoom! Two for you and three for me!',
    talk: [784, 880, 1047, 1175],
    milestone: { kind: 'lessons', count: 83, hint: 'Finish 83 lessons' },
  },
  {
    id: 'sly',
    name: 'Sly',
    species: 'Riddle Cat',
    color: '#E8A04A',
    colorDark: '#9A5E16',
    accent: '#FFE066',
    personality: 'sly',
    line: 'The clue gives it away!',
    talk: [294, 330, 392, 330],
    milestone: { kind: 'lessons', count: 96, hint: 'Finish 96 lessons' },
  },
  {
    id: 'tally',
    name: 'Tally',
    species: 'Data Squirrel',
    color: '#7A9EF0',
    colorDark: '#3652B0',
    accent: '#FFD447',
    personality: 'tidy',
    line: 'I count every nut in my chart!',
    talk: [523, 587, 659, 880],
    milestone: { kind: 'lessons', count: 110, hint: 'Finish 110 lessons' },
  },
  {
    id: 'mango',
    name: 'Mango',
    species: 'Chance Parrot',
    color: '#FFB030',
    colorDark: '#B06A00',
    accent: '#33B7A0',
    personality: 'bright',
    line: 'Red is the most likely!',
    talk: [784, 659, 880, 1046],
    milestone: { kind: 'lessons', count: 124, hint: 'Finish 124 lessons' },
  },
  {
    id: 'pogo',
    name: 'Pogo',
    species: 'Lagoon Frog',
    color: '#4FC978',
    colorDark: '#1E8A4A',
    accent: '#FFE066',
    personality: 'lucky',
    line: 'Let us give it a spin!',
    talk: [392, 494, 587, 494],
    milestone: { kind: 'world', worldId: 'lagoon', hint: 'Finish Lucky Lagoon' },
  },
  {
    id: 'jigsaw',
    name: 'Jigsaw',
    species: 'Puzzle Raccoon',
    color: '#9A7AD8',
    colorDark: '#5A3EA0',
    accent: '#FFE066',
    personality: 'sharp',
    line: 'Every piece has its place!',
    talk: [440, 523, 659, 523],
    milestone: { kind: 'lessons', count: 140, hint: 'Finish 140 lessons' },
  },
  {
    id: 'cliff',
    name: 'Cliff',
    species: 'Chart Goat',
    color: '#6A8FD8',
    colorDark: '#2E52A0',
    accent: '#FFFFFF',
    personality: 'sturdy',
    line: 'The tallest bar is the most!',
    talk: [330, 392, 494, 392],
    milestone: { kind: 'lessons', count: 152, hint: 'Finish 152 lessons' },
  },
  // Round 12: reading pets, one for each Word Woods world.
  {
    id: 'wren',
    name: 'Wren',
    species: 'Letter Wren',
    color: '#5B8FE8',
    colorDark: '#2A55A8',
    accent: '#FFE066',
    personality: 'chatty',
    line: 'Every letter has a sound!',
    talk: [740, 880, 988, 880, 740],
    milestone: { kind: 'world', worldId: 'letter-sounds', hint: 'Finish Letter Sounds' },
  },
  {
    id: 'quill',
    name: 'Quill',
    species: 'Rhyme Porcupine',
    color: '#E07A5F',
    colorDark: '#9C4428',
    accent: '#FFD447',
    personality: 'poetic',
    line: 'Listen: cat, hat, bat! They rhyme!',
    talk: [440, 523, 440, 587, 523],
    milestone: { kind: 'world', worldId: 'rhyme-time', hint: 'Finish Rhyme Time' },
  },
  {
    id: 'echo',
    name: 'Echo',
    species: 'Sight Bat',
    color: '#8A74D8',
    colorDark: '#4F3AA8',
    accent: '#FFE066',
    personality: 'sharp-eyed',
    line: 'I know that word by sight!',
    talk: [1175, 988, 1175, 1318],
    milestone: { kind: 'world', worldId: 'sight-words', hint: 'Finish Sight Words' },
  },
  {
    id: 'rune',
    name: 'Rune',
    species: 'Word Builder Beaver',
    color: '#C98A4A',
    colorDark: '#85521E',
    accent: '#7ADDBD',
    personality: 'handy',
    line: 'Drag a letter and make a word!',
    talk: [349, 415, 494, 415, 349],
    milestone: { kind: 'world', worldId: 'build-a-word', hint: 'Finish Build a Word' },
  },
  {
    id: 'poppy',
    name: 'Poppy',
    species: 'Meaning Mouse',
    color: '#F2A65A',
    colorDark: '#B86A1E',
    accent: '#FF8FB0',
    personality: 'thoughtful',
    line: 'Words have meanings. Let us sort them!',
    talk: [622, 740, 831, 740, 622],
    milestone: { kind: 'world', worldId: 'word-meanings', hint: 'Finish Word Meanings' },
  },
  {
    id: 'fable',
    name: 'Fable',
    species: 'Story Deer',
    color: '#4FAE8A',
    colorDark: '#1E7A58',
    accent: '#FFE066',
    personality: 'imaginative',
    line: 'Once upon a time...',
    talk: [262, 311, 370, 440, 370],
    milestone: { kind: 'world', worldId: 'story-time', hint: 'Finish Story Time' },
  },
  // Round 17: science pets, one for each Science Trail world.
  {
    id: 'drizzle',
    name: 'Drizzle',
    species: 'Raindrop Duck',
    color: '#5BB6F2',
    colorDark: '#2570B0',
    accent: '#FFE066',
    personality: 'cheerful',
    line: 'Pitter-patter! I love rainy days!',
    talk: [700, 820, 920, 820],
    milestone: { kind: 'world', worldId: 'weather-watch', hint: 'Finish Weather Watch' },
  },
  {
    id: 'basil',
    name: 'Basil',
    species: 'Sprout Mouse',
    color: '#73C97B',
    colorDark: '#2F7F45',
    accent: '#FFD447',
    personality: 'patient',
    line: 'Grow little seed, grow!',
    talk: [330, 440, 554, 440],
    milestone: { kind: 'world', worldId: 'plant-patch', hint: 'Finish Plant Patch' },
  },
  {
    id: 'pulse',
    name: 'Pulse',
    species: 'Heart Bunny',
    color: '#F4728F',
    colorDark: '#A82E52',
    accent: '#FFE066',
    personality: 'caring',
    line: 'Put your hand here. Feel the beat!',
    talk: [587, 698, 880, 698],
    milestone: { kind: 'world', worldId: 'my-body', hint: 'Finish My Body' },
  },
  {
    id: 'spark',
    name: 'Spark',
    species: 'Light Firefly',
    color: '#F7C948',
    colorDark: '#B98200',
    accent: '#FFF1A8',
    personality: 'glowing',
    line: 'Look! My tail makes light!',
    talk: [988, 1175, 1397, 1175],
    milestone: { kind: 'world', worldId: 'light-sound', hint: 'Finish Light and Sound' },
  },
  {
    id: 'cork',
    name: 'Cork',
    species: 'Floating Otter',
    color: '#2BB8AE',
    colorDark: '#0E7772',
    accent: '#FFE066',
    personality: 'splashy',
    line: 'Does it float? Let us test it!',
    talk: [294, 440, 554, 440],
    milestone: { kind: 'world', worldId: 'materials-mixing', hint: 'Finish Materials and Mixing' },
  },
  {
    id: 'orbit',
    name: 'Orbit',
    species: 'Star Owl',
    color: '#6B6FE8',
    colorDark: '#3538A8',
    accent: '#FFE066',
    personality: 'starry',
    line: 'Look up! The sky is full of stars!',
    talk: [392, 587, 740, 988, 740],
    milestone: { kind: 'world', worldId: 'sky-space', hint: 'Finish Sky and Space' },
  },
  // Round 18: world pets, one for each World Trail world.
  {
    id: 'puddle',
    name: 'Puddle',
    species: 'Street Puppy',
    color: '#E8834A',
    colorDark: '#A04E1A',
    accent: '#FFE066',
    personality: 'friendly',
    line: 'Let us walk down the street together!',
    talk: [620, 760, 1040, 760],
    milestone: { kind: 'world', worldId: 'our-street', hint: 'Finish Our Street' },
  },
  {
    id: 'atlas',
    name: 'Atlas',
    species: 'Map Cat',
    color: '#4A9ED8',
    colorDark: '#1E6498',
    accent: '#FFD447',
    personality: 'map-wise',
    line: 'North is this way! Follow the map.',
    talk: [480, 610, 860, 610],
    milestone: { kind: 'world', worldId: 'maps-compass', hint: 'Finish Maps and Compass' },
  },
  {
    id: 'river',
    name: 'River',
    species: 'River Otter',
    color: '#35A7C2',
    colorDark: '#116A80',
    accent: '#FFE066',
    personality: 'flowy',
    line: 'Follow me along the river!',
    talk: [540, 680, 1010, 680],
    milestone: { kind: 'world', worldId: 'land-water', hint: 'Finish Land and Water' },
  },
  {
    id: 'sunny',
    name: 'Sunny',
    species: 'Sunny Camel',
    color: '#FFC857',
    colorDark: '#B88414',
    accent: '#FFF1A8',
    personality: 'sunny',
    line: 'Warm days are great for a walk!',
    talk: [720, 880, 1190, 880],
    milestone: { kind: 'world', worldId: 'weather-world', hint: 'Finish Weather Around the World' },
  },
  {
    id: 'momo',
    name: 'Momo',
    species: 'Festival Panda',
    color: '#E86A8A',
    colorDark: '#9E2E54',
    accent: '#FFD447',
    personality: 'festive',
    line: 'Let us share food and say hello!',
    talk: [660, 800, 1080, 800],
    milestone: { kind: 'world', worldId: 'people-places', hint: 'Finish People and Places' },
  },
  {
    id: 'fern',
    name: 'Fern',
    species: 'Care Koala',
    color: '#5FBF6A',
    colorDark: '#237A36',
    accent: '#FFE066',
    personality: 'gentle',
    line: 'Small hands can care for our world.',
    talk: [420, 560, 800, 560],
    milestone: { kind: 'world', worldId: 'taking-care', hint: 'Finish Taking Care of Our World' },
  },
  // Round 19: art and music pets, one for each Art and Music Trail world.
  {
    id: 'crayon',
    name: 'Crayon',
    species: 'Crayon Kitten',
    color: '#F26D5B',
    colorDark: '#B03028',
    accent: '#FFE066',
    personality: 'artsy',
    line: 'Let us draw something bright!',
    talk: [560, 720, 980, 720],
    milestone: { kind: 'world', worldId: 'colours-shapes', hint: 'Finish Colours and Shapes' },
  },
  {
    id: 'sketch',
    name: 'Sketch',
    species: 'Sketch Squirrel',
    color: '#8A7BD8',
    colorDark: '#4A3CA8',
    accent: '#FFD447',
    personality: 'doodly',
    line: 'I love to draw and paint!',
    talk: [600, 760, 1020, 760],
    milestone: { kind: 'world', worldId: 'drawing-painting', hint: 'Finish Drawing and Painting' },
  },
  {
    id: 'foldy',
    name: 'Foldy',
    species: 'Paper Crane',
    color: '#F2B84B',
    colorDark: '#B07A14',
    accent: '#FF8FB0',
    personality: 'crafty',
    line: 'Fold, cut and make something new!',
    talk: [500, 640, 920, 640],
    milestone: { kind: 'world', worldId: 'cut-fold-build', hint: 'Finish Cut, Fold and Build' },
  },
  {
    id: 'tempo',
    name: 'Tempo',
    species: 'Drum Badger',
    color: '#D9647A',
    colorDark: '#9C3450',
    accent: '#FFE066',
    personality: 'rhythmic',
    line: 'Tap, tap, keep the beat!',
    talk: [740, 900, 1240, 900],
    milestone: { kind: 'world', worldId: 'beat-rhythm', hint: 'Finish Beat and Rhythm' },
  },
  {
    id: 'melody',
    name: 'Melody',
    species: 'Song Sparrow',
    color: '#57B8E8',
    colorDark: '#1E78A8',
    accent: '#FFF1A8',
    personality: 'melodic',
    line: 'La la la! Sing with me!',
    talk: [680, 840, 1140, 840],
    milestone: { kind: 'world', worldId: 'sing-play', hint: 'Finish Sing and Play' },
  },
  {
    id: 'frame',
    name: 'Frame',
    species: 'Gallery Turtle',
    color: '#6BC98A',
    colorDark: '#2A8A4A',
    accent: '#FFD447',
    personality: 'observant',
    line: 'Look closely at this picture!',
    talk: [460, 600, 860, 600],
    milestone: { kind: 'world', worldId: 'look-talk-art', hint: 'Finish Look and Talk About Art' },
  },
  // Round 20: life skills pets, one for each Life Skills Trail world.
  {
    id: 'dot',
    name: 'Dot',
    species: 'Dot Ladybird',
    color: '#F0705E',
    colorDark: '#A83A28',
    accent: '#FFE066',
    personality: 'self-assured',
    line: 'I like who I am!',
    talk: [520, 660, 900, 660],
    milestone: { kind: 'world', worldId: 'all-about-me', hint: 'Finish All About Me' },
  },
  {
    id: 'bubbles',
    name: 'Bubbles',
    species: 'Bubble Duck',
    color: '#5BC8E8',
    colorDark: '#1E7FA8',
    accent: '#FFF1A8',
    personality: 'clean',
    line: 'Wash, rinse, all clean!',
    talk: [640, 780, 1040, 780],
    milestone: { kind: 'world', worldId: 'keeping-clean', hint: 'Finish Keeping Clean and Healthy' },
  },
  {
    id: 'zippy',
    name: 'Zippy',
    species: 'Zip Fox',
    color: '#F0AE5E',
    colorDark: '#A7662A',
    accent: '#FFE066',
    personality: 'speedy',
    line: 'Shoes on, bag packed, ready!',
    talk: [720, 860, 1180, 860],
    milestone: { kind: 'world', worldId: 'dressed-ready', hint: 'Finish Getting Dressed and Ready' },
  },
  {
    id: 'pepper',
    name: 'Pepper',
    species: 'Pepper Bunny',
    color: '#7ACB6A',
    colorDark: '#348A2A',
    accent: '#FFE066',
    personality: 'fresh',
    line: 'Wash the fruit, then crunch!',
    talk: [600, 740, 980, 740],
    milestone: { kind: 'world', worldId: 'food-kitchen', hint: 'Finish Food and the Kitchen' },
  },
  {
    id: 'penny',
    name: 'Penny',
    species: 'Penny Pig',
    color: '#E8B85A',
    colorDark: '#A87A18',
    accent: '#FFD447',
    personality: 'saving',
    line: 'One coin, two coins, into the jar!',
    talk: [560, 700, 940, 700],
    milestone: { kind: 'world', worldId: 'money-shops', hint: 'Finish Money and Shops' },
  },
  {
    id: 'huggy',
    name: 'Huggy',
    species: 'Helper Bear',
    color: '#D58A6A',
    colorDark: '#8E4A2E',
    accent: '#FFE066',
    personality: 'helpful',
    line: 'Let us take turns and share!',
    talk: [500, 640, 880, 640],
    milestone: { kind: 'world', worldId: 'getting-along', hint: 'Finish Getting Along' },
  },
  // Round 21: Summit pets, one for each Summit world.
  {
    id: 'ridge',
    name: 'Ridge',
    species: 'Summit Ram',
    color: '#B87856',
    colorDark: '#7A4428',
    accent: '#FFE066',
    personality: 'determined',
    line: 'One more step to the top!',
    talk: [500, 620, 760, 620],
    milestone: { kind: 'world', worldId: 'unknown-garden', hint: 'Finish Unknown Garden' },
  },
  {
    id: 'trek',
    name: 'Trek',
    species: 'Trail Tortoise',
    color: '#6FA86A',
    colorDark: '#3E6A3A',
    accent: '#FFD447',
    personality: 'methodical',
    line: 'First this, then that!',
    talk: [440, 540, 680, 540, 440],
    milestone: { kind: 'world', worldId: 'step-by-step', hint: 'Finish Step by Step' },
  },
  {
    id: 'odds',
    name: 'Odds',
    species: 'Chance Corgi',
    color: '#D98A3A',
    colorDark: '#965414',
    accent: '#FFE066',
    personality: 'playful',
    line: 'Heads or tails, let us find out!',
    talk: [600, 760, 1140, 760],
    milestone: { kind: 'world', worldId: 'chance-and-data', hint: 'Finish Chance and Data' },
  },
  {
    id: 'digit',
    name: 'Digit',
    species: 'Number Newt',
    color: '#5A9E8E',
    colorDark: '#2C6A5A',
    accent: '#FFE066',
    personality: 'precise',
    line: 'Thousands and patterns, here I come!',
    talk: [360, 480, 720, 480],
    milestone: { kind: 'world', worldId: 'big-numbers-patterns', hint: 'Finish Big Numbers and Patterns' },
  },
  // Round 32: more pets so every subject pays out, plus whole-game milestones.
  // Reading: 4 new pets.
  {
    id: 'mimo',
    name: 'Mimo',
    species: 'Bookmark Lemur',
    color: '#B88CE0',
    colorDark: '#6A3E9E',
    accent: '#FFE066',
    personality: 'cozy',
    line: 'A bookmark keeps my place!',
    talk: [392, 523, 698, 523],
    milestone: { kind: 'subjectLessons', subject: 'reading', count: 5, hint: 'Finish 5 reading lessons' },
    group: 'reading',
  },
  {
    id: 'tango',
    name: 'Tango',
    species: 'Alphabet Flamingo',
    color: '#FF7FA8',
    colorDark: '#B63C6E',
    accent: '#FFF1A8',
    personality: 'graceful',
    line: 'A, B, C! Look at my long pink legs!',
    talk: [440, 554, 659, 880, 659],
    milestone: { kind: 'subjectLessons', subject: 'reading', count: 15, hint: 'Finish 15 reading lessons' },
    group: 'reading',
  },
  {
    id: 'scoop',
    name: 'Scoop',
    species: 'Headline Pelican',
    color: '#F4A261',
    colorDark: '#A85A1C',
    accent: '#5BB6F2',
    personality: 'newsy',
    line: 'Extra, extra! I read the news!',
    talk: [349, 440, 523, 698],
    milestone: { kind: 'subjectWorlds', subject: 'reading', count: 3, hint: 'Finish 3 Reading worlds' },
    group: 'reading',
  },
  {
    id: 'willow',
    name: 'Willow',
    species: 'Poetry Sloth',
    color: '#7BC8A4',
    colorDark: '#2E7A5E',
    accent: '#FFD447',
    personality: 'unhurried',
    line: 'Slow down and let the words sing.',
    talk: [294, 370, 466, 370, 294],
    milestone: { kind: 'subjectWorlds', subject: 'reading', count: 6, hint: 'Finish Word Woods' },
    group: 'reading',
  },
  // Science: 4 new pets.
  {
    id: 'nori',
    name: 'Nori',
    species: 'Tidepool Axolotl',
    color: '#FF9E7A',
    colorDark: '#B04A2A',
    accent: '#7ADDBD',
    personality: 'bubbly',
    line: 'My frilly gills wave hello!',
    talk: [415, 523, 622, 784],
    milestone: { kind: 'subjectLessons', subject: 'science', count: 5, hint: 'Finish 5 science lessons' },
    group: 'science',
  },
  {
    id: 'gizmo',
    name: 'Gizmo',
    species: 'Circuit Gecko',
    color: '#8FD14F',
    colorDark: '#4A7A18',
    accent: '#FFE066',
    personality: 'inventive',
    line: 'Let us test and try again!',
    talk: [466, 587, 740, 932],
    milestone: { kind: 'subjectLessons', subject: 'science', count: 15, hint: 'Finish 15 science lessons' },
    group: 'science',
  },
  {
    id: 'dune',
    name: 'Dune',
    species: 'Desert Armadillo',
    color: '#D9A84E',
    colorDark: '#8E6218',
    accent: '#FF8FB0',
    personality: 'tough',
    line: 'My shell keeps me safe and cool.',
    talk: [330, 415, 523, 415],
    milestone: { kind: 'subjectWorlds', subject: 'science', count: 3, hint: 'Finish 3 Science worlds' },
    group: 'science',
  },
  {
    id: 'comet',
    name: 'Comet',
    species: 'Magma Pangolin',
    color: '#FF7043',
    colorDark: '#A83212',
    accent: '#FFD447',
    personality: 'wondering',
    line: 'Why does a volcano glow?',
    talk: [349, 523, 698, 1046, 698],
    milestone: { kind: 'subjectWorlds', subject: 'science', count: 6, hint: 'Finish Science Trail' },
    group: 'science',
  },
  // World: 4 new pets.
  {
    id: 'kiko',
    name: 'Kiko',
    species: 'Postcard Toucan',
    color: '#FF9F1C',
    colorDark: '#A85E00',
    accent: '#33B7A0',
    personality: 'roaming',
    line: 'Greetings from far away!',
    talk: [523, 659, 784, 1046],
    milestone: { kind: 'subjectLessons', subject: 'world', count: 5, hint: 'Finish 5 World lessons' },
    group: 'world',
  },
  {
    id: 'zephyr',
    name: 'Zephyr',
    species: 'Compass Narwhal',
    color: '#6EC6E8',
    colorDark: '#1E6E98',
    accent: '#FFE066',
    personality: 'adventurous',
    line: 'My horn points to new places!',
    talk: [587, 740, 932, 1175],
    milestone: { kind: 'subjectLessons', subject: 'world', count: 15, hint: 'Finish 15 World lessons' },
    group: 'world',
  },
  {
    id: 'tuk',
    name: 'Tuk',
    species: 'Market Tapir',
    color: '#C97B84',
    colorDark: '#7A3A48',
    accent: '#FFD447',
    personality: 'welcoming',
    line: 'Come and taste the world!',
    talk: [370, 466, 587, 466],
    milestone: { kind: 'subjectWorlds', subject: 'world', count: 3, hint: 'Finish 3 World worlds' },
    group: 'world',
  },
  {
    id: 'terra',
    name: 'Terra',
    species: 'Mountain Yak',
    color: '#A8734A',
    colorDark: '#5E3A1E',
    accent: '#FF8FB0',
    personality: 'hardy',
    line: 'Together we can cross any hill!',
    talk: [277, 349, 440, 554],
    milestone: { kind: 'subjectWorlds', subject: 'world', count: 6, hint: 'Finish World Trail' },
    group: 'world',
  },
  // Art and Music: 4 new pets.
  {
    id: 'doodle',
    name: 'Doodle',
    species: 'Paintbrush Chameleon',
    color: '#4FD1C5',
    colorDark: '#167A72',
    accent: '#FFE066',
    personality: 'colorful',
    line: 'I can be any colour I like!',
    talk: [622, 784, 932, 1244],
    milestone: { kind: 'subjectLessons', subject: 'art', count: 5, hint: 'Finish 5 Art and Music lessons' },
    group: 'art',
  },
  {
    id: 'easel',
    name: 'Easel',
    species: 'Easel Llama',
    color: '#F4D35E',
    colorDark: '#9A7A1E',
    accent: '#F4728F',
    personality: 'showy',
    line: 'Ta-da! Look at my painting!',
    talk: [699, 880, 1046, 1397],
    milestone: { kind: 'subjectLessons', subject: 'art', count: 15, hint: 'Finish 15 Art and Music lessons' },
    group: 'art',
  },
  {
    id: 'bongo',
    name: 'Bongo',
    species: 'Bongo Mole',
    color: '#B565A7',
    colorDark: '#6E2E64',
    accent: '#FFD447',
    personality: 'groovy',
    line: 'Feel the beat in your paws!',
    talk: [294, 440, 294, 587, 440],
    milestone: { kind: 'subjectWorlds', subject: 'art', count: 3, hint: 'Finish 3 Art and Music worlds' },
    group: 'art',
  },
  {
    id: 'aria',
    name: 'Aria',
    species: 'Opera Walrus',
    color: '#7FB3D5',
    colorDark: '#345E86',
    accent: '#FF8FB0',
    personality: 'dramatic',
    line: 'La, la, la! Listen to my song!',
    talk: [523, 784, 1046, 1397, 1046],
    milestone: { kind: 'subjectWorlds', subject: 'art', count: 6, hint: 'Finish Art and Music Trail' },
    group: 'art',
  },
  // Life Skills: 4 new pets.
  {
    id: 'mitten',
    name: 'Mitten',
    species: 'Pocket Platypus',
    color: '#3D9E8C',
    colorDark: '#1A5E52',
    accent: '#FFD447',
    personality: 'prepared',
    line: 'I packed my bag. Let us go!',
    talk: [440, 659, 880, 659, 554],
    milestone: { kind: 'subjectLessons', subject: 'life', count: 5, hint: 'Finish 5 Life Skills lessons' },
    group: 'life',
  },
  {
    id: 'muffet',
    name: 'Muffet',
    species: 'Apron Goose',
    color: '#F6C6D0',
    colorDark: '#A85A6E',
    accent: '#5BB6F2',
    personality: 'neat',
    line: 'A tidy room feels so good!',
    talk: [500, 630, 840, 630],
    milestone: { kind: 'subjectLessons', subject: 'life', count: 15, hint: 'Finish 15 Life Skills lessons' },
    group: 'life',
  },
  {
    id: 'button',
    name: 'Button',
    species: 'Button Elephant',
    color: '#8FA6C9',
    colorDark: '#485A82',
    accent: '#FFE066',
    personality: 'mindful',
    line: 'I breathe in slowly, one, two, three.',
    talk: [330, 494, 659, 494, 330],
    milestone: { kind: 'subjectWorlds', subject: 'life', count: 3, hint: 'Finish 3 Life Skills worlds' },
    group: 'life',
  },
  {
    id: 'gusto',
    name: 'Gusto',
    species: 'Helper Hippo',
    color: '#FF8A65',
    colorDark: '#A8401E',
    accent: '#FFE066',
    personality: 'generous',
    line: 'Sharing makes the day brighter!',
    talk: [392, 523, 659, 784, 659],
    milestone: { kind: 'subjectWorlds', subject: 'life', count: 6, hint: 'Finish Life Skills Trail' },
    group: 'life',
  },
  // Whole game: 4 milestone pets.
  {
    id: 'patch',
    name: 'Patch',
    species: 'Patchwork Pony',
    color: '#FFB4A2',
    colorDark: '#B05E4A',
    accent: '#5BB6F2',
    personality: 'social',
    line: 'Every subject is a new adventure!',
    talk: [523, 698, 880, 1046, 880],
    milestone: { kind: 'allSubjects', hint: 'Try one lesson in every subject' },
    group: 'all',
  },
  {
    id: 'dash',
    name: 'Dash',
    species: 'Marathon Ostrich',
    color: '#FFC145',
    colorDark: '#A86E12',
    accent: '#F4728F',
    personality: 'energetic',
    line: 'One more lesson, here I come!',
    talk: [659, 880, 1175, 1568],
    milestone: { kind: 'lessons', count: 25, hint: 'Finish 25 lessons' },
    group: 'all',
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'Constellation Sheep',
    color: '#5D6BC4',
    colorDark: '#2E3A82',
    accent: '#FFE066',
    personality: 'shimmering',
    line: 'I count the stars with you!',
    talk: [466, 587, 698, 880, 1175],
    milestone: { kind: 'stars', count: 100, hint: 'Earn 100 stars' },
    group: 'all',
  },
  {
    id: 'king',
    name: 'King',
    species: 'Crown Lion',
    color: '#E9A23B',
    colorDark: '#9A5E0E',
    accent: '#FF8FB0',
    personality: 'royal',
    line: 'A friend from every trail. Hooray!',
    talk: [196, 262, 330, 392, 523],
    milestone: { kind: 'everySubjectPet', hint: 'Collect a pet from every subject' },
    group: 'all',
  },
];

export const PET_IDS: PetId[] = PETS.map((p) => p.id);

export const PET_BY_ID: Record<PetId, Pet> = PETS.reduce(
  (map, pet) => {
    map[pet.id] = pet;
    return map;
  },
  {} as Record<PetId, Pet>,
);

export function getPet(id: PetId): Pet {
  return PET_BY_ID[id];
}

export function isPetId(value: unknown): value is PetId {
  return typeof value === 'string' && (PET_IDS as string[]).includes(value);
}

/** Round 12-21 pets do not carry a group field, so map their ids to their trail. */
const OLD_GROUP_IDS: Record<Exclude<PetGroupId, 'all' | 'math'>, PetId[]> = {
  reading: ['wren', 'quill', 'echo', 'rune', 'poppy', 'fable'],
  science: ['drizzle', 'basil', 'pulse', 'spark', 'cork', 'orbit'],
  world: ['puddle', 'atlas', 'river', 'sunny', 'momo', 'fern'],
  art: ['crayon', 'sketch', 'foldy', 'tempo', 'melody', 'frame'],
  life: ['dot', 'bubbles', 'zippy', 'pepper', 'penny', 'huggy'],
};

/** Which Pet Book group a pet belongs to. */
export function petGroupId(id: PetId): PetGroupId {
  const pet = PET_BY_ID[id];
  if (pet?.group) return pet.group;
  for (const group of ['reading', 'science', 'world', 'art', 'life'] as const) {
    if (OLD_GROUP_IDS[group].includes(id)) return group;
  }
  return 'math';
}

/** All pets in one group, in book order. */
export function petsInGroup(group: PetGroupId): Pet[] {
  return PETS.filter((p) => petGroupId(p.id) === group);
}
