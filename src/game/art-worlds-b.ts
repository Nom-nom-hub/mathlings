import {
  labelQ,
  mc,
  orderQ,
  sortQ,
  artLesson,
  type ArtLesson,
  type ArtStyle,
} from './art';

const BR: ArtStyle = { worldId: 'beat-rhythm', icon: 'rhythm', color: '#7A5CD6', colorDark: '#4830A0' };
const SP: ArtStyle = { worldId: 'sing-play', icon: 'sing', color: '#3E9FE8', colorDark: '#1A66B5' };
const LT: ArtStyle = { worldId: 'look-talk-art', icon: 'gallery', color: '#B56A8A', colorDark: '#7E3C5A' };

/* ------------------------------------------------------------------ */
/* 4. Beat and Rhythm                                                  */
/* ------------------------------------------------------------------ */

export const BEAT_LESSONS: ArtLesson[] = [
  artLesson(
    BR, 0, 'br-fastslow', 'Fast and Slow', 'Fast & Slow', 'Music can go fast or slow.', 'brp-fastslow',
    { title: 'Music can be fast or slow', lines: ['Fast music has quick beats.', 'Slow music has long, calm beats.'], read: 'Fast music has quick beats. Slow music has long, calm beats.' },
    { tag: 'Look', title: 'Fast and slow in real life', lines: ['A rabbit hops fast.', 'A turtle walks slow.'], read: 'A rabbit hops fast. A turtle walks slow.' },
    [
      mc('br-fastslow-q1', 'What does fast music have?', 'Quick beats', 'No beats', 'Only silence', 'Fast music has quick beats.', 'No beats', 'brp-fastslow'),
      orderQ('br-fastslow-q2', 'Tap these beats in order: slow, slow, fast.', [['Slow beat'], ['Slow beat'], ['Fast beat']], 'Slow, slow, then fast.'),
      sortQ('br-fastslow-q3', 'Sort each animal by how it moves.', ['Fast', 'Slow'], [['Rabbit', 'Fast'], ['Cheetah', 'Fast'], ['Turtle', 'Slow']], 'Rabbits and cheetahs move fast. Turtles move slow.'),
      mc('br-fastslow-q4', 'How does slow music feel?', 'Calm', 'Jumpy', 'Angry', 'Slow music often feels calm.', 'Jumpy'),
      labelQ('br-fastslow-q5', 'Drag the word to finish the sentence.', 'Fast music has ___ beats.', 'quick', 'sleepy', 'empty', 'Fast music has quick beats.'),
      mc('br-fastslow-q6', 'Which one is slow?', 'A turtle walking', 'A rabbit hopping', 'A bird darting', 'A turtle walks slow.', 'A rabbit hopping'),
    ],
  ),
  artLesson(
    BR, 1, 'br-clap', 'Clap a Pattern', 'Clap a Pattern', 'A pattern is a beat that repeats.', 'brp-clap',
    { title: 'Clap a repeating pattern', lines: ['Clap, clap, rest. Then do it again.', 'A pattern repeats the same way.'], read: 'Clap, clap, rest. Then do it again. A pattern repeats the same way.' },
    { tag: 'Look', title: 'Use your hands and feet', lines: ['You can clap a beat.', 'You can tap your feet too.'], read: 'You can clap a beat or tap your feet.' },
    [
      mc('br-clap-q1', 'What is a beat pattern?', 'A beat that repeats', 'A song that stops forever', 'A picture of a drum', 'A pattern repeats the same beat.', 'A song that stops forever', 'brp-clap'),
      orderQ('br-clap-q2', 'Tap this pattern in order: clap, clap, rest.', [['Clap'], ['Clap'], ['Rest']], 'Clap, clap, then rest.'),
      mc('br-clap-q3', 'What does rest mean in a rhythm?', 'A quiet moment', 'A loud clap', 'A fast run', 'A rest is a quiet moment in the beat.', 'A loud clap'),
      sortQ('br-clap-q4', 'Sort each action by whether it makes a beat.', ['Makes a beat', 'No beat'], [['Clap hands', 'Makes a beat'], ['Tap foot', 'Makes a beat'], ['Stand still', 'No beat']], 'Clapping and tapping make a beat. Standing still does not.'),
      labelQ('br-clap-q5', 'Drag the word to finish the sentence.', 'A pattern repeats the same ___.', 'way', 'colour', 'face', 'A pattern repeats the same way.'),
      mc('br-clap-q6', 'Which pattern repeats?', 'Clap, clap, rest, clap, clap, rest', 'Clap once and stop', 'Clap and walk away', 'Clap, clap, rest repeats twice.', 'Clap once and stop'),
    ],
  ),
  artLesson(
    BR, 2, 'br-loudquiet', 'Loud and Quiet', 'Loud & Quiet', 'Music can be loud or quiet.', 'brp-loudquiet',
    { title: 'Loud and quiet sounds', lines: ['A drum can make a loud sound.', 'A soft hum is quiet.'], read: 'A drum can make a loud sound. A soft hum is quiet.' },
    { tag: 'Look', title: 'When to be quiet', lines: ['Quiet music helps you rest.', 'Loud music can be fun at a party.'], read: 'Quiet music helps you rest. Loud music can be fun at a party.' },
    [
      mc('br-loudquiet-q1', 'Which one is a quiet sound?', 'A soft hum', 'A big drum bang', 'A loud shout', 'A soft hum is quiet.', 'A big drum bang', 'brp-loudquiet'),
      sortQ('br-loudquiet-q2', 'Sort each sound by loud or quiet.', ['Loud', 'Quiet'], [['Drum bang', 'Loud'], ['Soft hum', 'Quiet'], ['Whisper', 'Quiet']], 'A drum bang is loud. A soft hum and whisper are quiet.'),
      mc('br-loudquiet-q3', 'Where can loud music be fun?', 'At a party', 'In a library', 'At bedtime', 'Loud music can be fun at a party.', 'In a library'),
      orderQ('br-loudquiet-q4', 'Tap the sounds in order: quiet, loud, quiet.', [['Quiet tap'], ['Loud clap'], ['Quiet tap']], 'Quiet, loud, then quiet again.'),
      labelQ('br-loudquiet-q5', 'Drag the word to finish the sentence.', 'A drum can make a ___ sound.', 'loud', 'quiet', 'silent', 'A drum can make a loud sound.'),
      mc('br-loudquiet-q6', 'When should you use a quiet voice?', 'In a library', 'At a football match', 'On a stage with music', 'A quiet voice helps people read in a library.', 'At a football match'),
    ],
  ),
  artLesson(
    BR, 3, 'br-longshort', 'Long and Short Sounds', 'Long & Short', 'Sounds can be long or short.', 'brp-longshort',
    { title: 'Long and short sounds', lines: ['A long sound lasts a while.', 'A short sound ends quickly.'], read: 'A long sound lasts a while. A short sound ends quickly.' },
    { tag: 'Look', title: 'Listen for length', lines: ['A bell can ring for a long time.', 'A tick of a clock is short.'], read: 'A bell can ring for a long time. A clock tick is short.' },
    [
      mc('br-longshort-q1', 'What is a short sound?', 'A sound that ends quickly', 'A sound that lasts all day', 'A very loud sound only', 'A short sound ends quickly.', 'A sound that lasts all day', 'brp-longshort'),
      sortQ('br-longshort-q2', 'Sort each sound by whether it is long or short.', ['Long sound', 'Short sound'], [['A bell ring', 'Long sound'], ['A clock tick', 'Short sound'], ['A quick clap', 'Short sound']], 'A bell ring is long. A clock tick and a quick clap are short.'),
      orderQ('br-longshort-q3', 'Tap these in order: short, short, long.', [['Short clap'], ['Short clap'], ['Long hum']], 'Short, short, then long.'),
      mc('br-longshort-q4', 'Which sound can last a long time?', 'A bell ringing', 'A blink', 'A quick tap', 'A bell can ring for a long time.', 'A blink'),
      labelQ('br-longshort-q5', 'Drag the word to finish the sentence.', 'A long sound lasts a ___.', 'while', 'second', 'night', 'A long sound lasts a while.'),
      mc('br-longshort-q6', 'Which one is short?', 'A quick tap', 'A long hum', 'A slow bell', 'A quick tap ends fast.', 'A long hum'),
    ],
  ),
  artLesson(
    BR, 4, 'br-steady', 'Keeping a Steady Beat', 'Steady Beat', 'A steady beat stays even.', 'brp-steady',
    { title: 'A steady beat does not rush', lines: ['A steady beat keeps the same speed.', 'You can clap along with it.'], read: 'A steady beat keeps the same speed. You can clap along with it.' },
    { tag: 'Look', title: 'A heartbeat and a clock', lines: ['A clock ticks at a steady beat.', 'You can march to a steady beat.'], read: 'A clock ticks at a steady beat. You can march to it.' },
    [
      mc('br-steady-q1', 'What is a steady beat?', 'A beat that stays even', 'A beat that stops and starts', 'A beat that gets faster and faster', 'A steady beat keeps the same speed.', 'A beat that stops and starts', 'brp-steady'),
      orderQ('br-steady-q2', 'Tap four steady beats in order.', [['Beat 1'], ['Beat 2'], ['Beat 3'], ['Beat 4']], 'One, two, three, four, all even.'),
      mc('br-steady-q3', 'What keeps a steady beat?', 'A ticking clock', 'A jumping frog', 'A sleepy cat', 'A ticking clock keeps a steady beat.', 'A jumping frog'),
      sortQ('br-steady-q4', 'Sort each beat by whether it stays steady.', ['Steady', 'Not steady'], [['Clock tick', 'Steady'], ['March step', 'Steady'], ['Stop and start', 'Not steady']], 'A clock and a march stay steady. Stop and start is not steady.'),
      labelQ('br-steady-q5', 'Drag the word to finish the sentence.', 'A steady beat keeps the same ___.', 'speed', 'colour', 'size', 'A steady beat keeps the same speed.'),
      mc('br-steady-q6', 'How do you clap a steady beat?', 'Even claps at the same speed', 'One loud clap then stop', 'Clap faster and faster', 'Even claps at the same speed keep a steady beat.', 'Clap faster and faster'),
    ],
  ),
  artLesson(
    BR, 5, 'br-copy', 'Copying a Rhythm', 'Copy a Rhythm', 'You can listen and copy a rhythm.', 'brp-copy',
    { title: 'Listen, then copy', lines: ['Listen to the pattern first.', 'Then tap it back the same way.'], read: 'Listen to the pattern first. Then tap it back the same way.' },
    { tag: 'Look', title: 'Echo your beat', lines: ['A teacher claps a pattern.', 'You clap it back.'], read: 'A teacher claps a pattern. You clap it back.' },
    [
      mc('br-copy-q1', 'What do you do first to copy a rhythm?', 'Listen carefully', 'Shout loudly', 'Close your ears', 'Listen carefully, then tap the rhythm back.', 'Close your ears', 'brp-copy'),
      orderQ('br-copy-q2', 'Tap this rhythm in order: clap, tap, clap.', [['Clap'], ['Tap'], ['Clap']], 'Clap, tap, clap.'),
      mc('br-copy-q3', 'What does it mean to copy a rhythm?', 'Do the same rhythm back', 'Make up a new rhythm', 'Stop the music', 'Copying means doing the same rhythm back.', 'Stop the music'),
      sortQ('br-copy-q4', 'Sort each action by whether it helps you copy a rhythm.', ['Helps copying', 'Does not help'], [['Listen first', 'Helps copying'], ['Watch the beat', 'Helps copying'], ['Talk over it', 'Does not help']], 'Listening and watching help. Talking over it makes it hard.'),
      labelQ('br-copy-q5', 'Drag the word to finish the sentence.', 'Listen first, then tap it ___.', 'back', 'away', 'up', 'Listen first, then tap it back.'),
      mc('br-copy-q6', 'Teacher claps: clap, clap, rest. What do you clap?', 'Clap, clap, rest', 'Rest, rest, clap', 'Clap, rest, clap', 'You copy the same pattern: clap, clap, rest.', 'Rest, rest, clap'),
    ],
  ),
  artLesson(
    BR, 6, 'br-drum', 'A Drum from a Tin', 'Make a Drum', 'You can make a drum from a tin.', 'brp-drum',
    { title: 'Make a simple drum', lines: ['Ask an adult for a clean tin.', 'Stretch paper or cloth over the top.'], read: 'Ask an adult for a clean tin. Stretch paper or cloth over the top.' },
    { tag: 'Look', title: 'Tap your drum gently', lines: ['Use your hands to tap it.', 'Tap gently so it stays safe.'], read: 'Use your hands to tap it gently so it stays safe.' },
    [
      mc('br-drum-q1', 'What can you make a drum from?', 'A clean tin', 'A glass cup', 'A paper clip', 'A clean tin can become a drum.', 'A glass cup', 'brp-drum'),
      orderQ('br-drum-q2', 'Put these drum-making steps in order.', [['Ask an adult for a clean tin'], ['Stretch paper over the top'], ['Tap the drum gently']], 'Get a clean tin, cover it, then tap it gently.'),
      sortQ('br-drum-q3', 'Sort each thing by whether it is safe to use for a drum.', ['Safe', 'Not safe'], [['Clean tin with adult help', 'Safe'], ['Paper cover', 'Safe'], ['Broken glass', 'Not safe']], 'A clean tin with adult help and a paper cover are safe. Broken glass is not.'),
      labelQ('br-drum-q4', 'Drag the word to finish the sentence.', 'Tap the drum ___, so it stays safe.', 'gently', 'hard', 'fast', 'Tap the drum gently so it stays safe.'),
      mc('br-drum-q5', 'What can you use to cover the tin?', 'Paper or cloth', 'Broken glass', 'Wet sand', 'Paper or cloth makes a drum top.', 'Broken glass'),
      mc('br-drum-q6', 'Who should help you with a tin?', 'An adult', 'A baby', 'Nobody', 'Ask an adult to help with a tin.', 'Nobody'),
    ],
  ),
  artLesson(
    BR, 7, 'br-together', 'Playing Together', 'Play Together', 'Music is fun when you play together.', 'brp-together',
    { title: 'Play music as a team', lines: ['One person keeps the beat.', 'Others clap or sing along.'], read: 'One person keeps the beat. Others clap or sing along.' },
    { tag: 'Look', title: 'Listen to each other', lines: ['Listen so you stay together.', 'Start and stop as a group.'], read: 'Listen so you stay together. Start and stop as a group.' },
    [
      mc('br-together-q1', 'What helps a group play music together?', 'Listening to each other', 'Everyone shouting', 'Covering your ears', 'Listening keeps a group together.', 'Covering your ears', 'brp-together'),
      sortQ('br-together-q2', 'Sort each action by whether it helps a group play together.', ['Helps the group', 'Does not help'], [['Listen to the beat', 'Helps the group'], ['Start together', 'Helps the group'], ['Play over everyone', 'Does not help']], 'Listening and starting together help. Playing over everyone does not.'),
      orderQ('br-together-q3', 'Tap this group rhythm in order: clap, rest, clap.', [['Clap'], ['Rest'], ['Clap']], 'Clap, rest, clap.'),
      mc('br-together-q4', 'Who keeps the beat in a group?', 'One person can lead', 'Nobody', 'Only a robot', 'One person can keep the beat for the group.', 'Nobody'),
      labelQ('br-together-q5', 'Drag the word to finish the sentence.', 'Play music as a ___.', 'team', 'race', 'game', 'Play music as a team.'),
      mc('br-together-q6', 'What should everyone do at the end?', 'Stop together', 'Keep playing alone', 'Walk away', 'Stop together at the end.', 'Keep playing alone'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 5. Sing and Play                                                    */
/* ------------------------------------------------------------------ */

export const SINGING_LESSONS: ArtLesson[] = [
  artLesson(
    SP, 0, 'sp-highlow', 'High and Low Voices', 'High & Low', 'Your voice can go high or low.', 'spp-highlow',
    { title: 'Voices can go high and low', lines: ['A high voice sounds like a small bird.', 'A low voice sounds like a big drum.'], read: 'A high voice sounds like a small bird. A low voice sounds like a big drum.' },
    { tag: 'Look', title: 'Try both safely', lines: ['Sing high softly.', 'Sing low softly.'], read: 'Sing high softly. Sing low softly.' },
    [
      mc('sp-highlow-q1', 'Which voice sounds high?', 'A small bird chirping', 'A big drum beating', 'A deep cow mooing', 'A small bird chirps high.', 'A big drum beating', 'spp-highlow'),
      sortQ('sp-highlow-q2', 'Sort each sound by high or low.', ['High sound', 'Low sound'], [['Bird chirp', 'High sound'], ['Big drum', 'Low sound'], ['Tiny bell', 'High sound']], 'A bird chirp and a tiny bell are high. A big drum is low.'),
      mc('sp-highlow-q3', 'Can your voice go high and low?', 'Yes, it can do both', 'No, only high', 'No, only low', 'Your voice can move between high and low.', 'No, only high'),
      orderQ('sp-highlow-q4', 'Move your voice in order: low, high, low.', [['Low voice'], ['High voice'], ['Low voice']], 'Low, high, low.'),
      labelQ('sp-highlow-q5', 'Drag the word to finish the sentence.', 'A high voice sounds like a small ___.', 'bird', 'drum', 'bear', 'A high voice sounds like a small bird.'),
      mc('sp-highlow-q6', 'How should you sing a high note?', 'Softly', 'As loud as you can', 'By shouting', 'Sing high notes softly to keep your voice safe.', 'By shouting'),
    ],
  ),
  artLesson(
    SP, 1, 'sp-together', 'Singing Together', 'Sing Together', 'People can sing together as a group.', 'spp-together',
    { title: 'Sing as one group', lines: ['Everyone sings the same song.', 'Listen and keep the same speed.'], read: 'Everyone sings the same song. Listen and keep the same speed.' },
    { tag: 'Look', title: 'A choir sings together', lines: ['A choir is a group of singers.', 'They watch the leader to stay together.'], read: 'A choir is a group of singers. They watch the leader to stay together.' },
    [
      mc('sp-together-q1', 'What is a choir?', 'A group of singers', 'A kind of drum', 'A painting tool', 'A choir is a group of people who sing together.', 'A kind of drum', 'spp-together'),
      mc('sp-together-q2', 'What helps a group sing together?', 'Listening and watching the leader', 'Singing different songs', 'Closing your ears', 'Listening and watching the leader keeps everyone together.', 'Singing different songs'),
      sortQ('sp-together-q3', 'Sort each action by whether it helps a group sing.', ['Helps the group', 'Does not help'], [['Listen to others', 'Helps the group'], ['Start together', 'Helps the group'], ['Shout over everyone', 'Does not help']], 'Listening and starting together help. Shouting over everyone does not.'),
      orderQ('sp-together-q4', 'Put these singing steps in order.', [['Take a breath'], ['Start the song together'], ['Finish together']], 'Take a breath, start together, finish together.'),
      labelQ('sp-together-q5', 'Drag the word to finish the sentence.', 'A choir is a group of people who ___ together.', 'sing', 'run', 'sleep', 'A choir is a group of people who sing together.'),
      mc('sp-together-q6', 'Why watch the leader?', 'To start and stop together', 'To copy their clothes', 'To sing louder', 'The leader shows when to start and stop.', 'To copy their clothes'),
    ],
  ),
  artLesson(
    SP, 2, 'sp-echo', 'Echo Songs', 'Echo Songs', 'An echo song repeats the line back.', 'spp-echo',
    { title: 'Sing it back like an echo', lines: ['One person sings a line.', 'The group sings it back.'], read: 'One person sings a line. The group sings it back.' },
    { tag: 'Look', title: 'Echo in real life', lines: ['An echo repeats a sound.', 'In an echo song, you repeat the words.'], read: 'An echo repeats a sound. In an echo song you repeat the words.' },
    [
      mc('sp-echo-q1', 'What is an echo song?', 'A song where you repeat a line', 'A song with no words', 'A song played on a drum', 'An echo song repeats a line back.', 'A song with no words', 'spp-echo'),
      orderQ('sp-echo-q2', 'Sing this echo in order: call, echo, call, echo.', [['Leader sings'], ['Group sings back'], ['Leader sings'], ['Group sings back']], 'Leader, group, leader, group.'),
      mc('sp-echo-q3', 'What does an echo do?', 'Repeats a sound', 'Makes a new sound', 'Stops all sound', 'An echo repeats a sound.', 'Makes a new sound'),
      sortQ('sp-echo-q4', 'Sort each action by whether it fits an echo song.', ['Fits an echo song', 'Does not fit'], [['Repeat the line', 'Fits an echo song'], ['Listen to the leader', 'Fits an echo song'], ['Sing a different song', 'Does not fit']], 'Repeating and listening fit an echo song. Singing a different song does not.'),
      labelQ('sp-echo-q5', 'Drag the word to finish the sentence.', 'In an echo song, the group sings the line ___.', 'back', 'quiet', 'once', 'In an echo song, the group sings the line back.'),
      mc('sp-echo-q6', 'Leader sings: hello, hello. What do you sing?', 'Hello, hello', 'Goodbye', 'Nothing', 'You repeat the line: hello, hello.', 'Goodbye'),
    ],
  ),
  artLesson(
    SP, 3, 'sp-breath', 'Breathing to Sing', 'Breathing', 'Good breathing helps you sing.', 'spp-breath',
    { title: 'Breathe from your tummy', lines: ['Take a quiet breath in.', 'Let it out slowly as you sing.'], read: 'Take a quiet breath in. Let it out slowly as you sing.' },
    { tag: 'Look', title: 'Stand tall and relax', lines: ['Stand or sit up tall.', 'Relax your shoulders.'], read: 'Stand or sit up tall. Relax your shoulders.' },
    [
      mc('sp-breath-q1', 'What helps you sing a long note?', 'A slow breath out', 'Holding your breath', 'Shouting first', 'A slow breath out helps you sing a long note.', 'Holding your breath', 'spp-breath'),
      orderQ('sp-breath-q2', 'Put these breathing steps in order.', [['Stand up tall'], ['Breathe in quietly'], ['Sing out slowly']], 'Stand tall, breathe in, then sing out slowly.'),
      sortQ('sp-breath-q3', 'Sort each action by whether it helps singing.', ['Helps singing', 'Does not help'], [['Stand tall', 'Helps singing'], ['Relax shoulders', 'Helps singing'], ['Shout loudly', 'Does not help']], 'Standing tall and relaxing help. Shouting does not.'),
      mc('sp-breath-q4', 'When should you breathe in?', 'Before you start to sing', 'Only after the song', 'Never', 'Breathe in before you start to sing.', 'Only after the song'),
      labelQ('sp-breath-q5', 'Drag the word to finish the sentence.', 'Take a quiet breath ___.', 'in', 'out', 'up', 'Take a quiet breath in.'),
      mc('sp-breath-q6', 'How should you sit to sing?', 'Sit up tall', 'Slouch down', 'Lie upside down', 'Sitting up tall helps you breathe well.', 'Slouch down'),
    ],
  ),
  artLesson(
    SP, 4, 'sp-instruments', 'Naming Instruments', 'Instruments', 'Many instruments make music.', 'spp-instruments',
    { title: 'Meet some instruments', lines: ['A drum is hit to make a beat.', 'A guitar has strings you pluck.'], read: 'A drum is hit to make a beat. A guitar has strings you pluck.' },
    { tag: 'Look', title: 'More instruments', lines: ['A flute is blown to make sound.', 'A piano has black and white keys.'], read: 'A flute is blown to make sound. A piano has black and white keys.' },
    [
      mc('sp-instruments-q1', 'Which instrument is hit to make a beat?', 'A drum', 'A flute', 'A guitar', 'A drum is hit to make a beat.', 'A flute', 'spp-instruments'),
      sortQ('sp-instruments-q2', 'Sort each instrument by how it is played.', ['Hit', 'Blown'], [['Drum', 'Hit'], ['Flute', 'Blown'], ['Trumpet', 'Blown']], 'A drum is hit. A flute and trumpet are blown.'),
      mc('sp-instruments-q3', 'Which instrument has strings you pluck?', 'A guitar', 'A drum', 'A flute', 'A guitar has strings you pluck.', 'A drum'),
      mc('sp-instruments-q4', 'What does a piano have?', 'Black and white keys', 'Strings you blow', 'Only a mouthpiece', 'A piano has black and white keys.', 'Only a mouthpiece'),
      labelQ('sp-instruments-q5', 'Drag the word to finish the sentence.', 'A flute is ___ to make sound.', 'blown', 'hit', 'pulled', 'A flute is blown to make sound.'),
      mc('sp-instruments-q6', 'Which one is an instrument?', 'A tambourine', 'A pillow', 'A spoon', 'A tambourine is an instrument you shake or tap.', 'A pillow'),
    ],
  ),
  artLesson(
    SP, 5, 'sp-families', 'String, Wind and Drum', 'Instrument Families', 'Instruments belong to families.', 'spp-families',
    { title: 'Three instrument families', lines: ['String instruments have strings.', 'Wind instruments use air.', 'Drum instruments are hit.'], read: 'String instruments have strings. Wind instruments use air. Drum instruments are hit.' },
    { tag: 'Look', title: 'Family clues', lines: ['A violin is a string instrument.', 'A flute is a wind instrument.', 'A drum is a drum instrument.'], read: 'A violin is a string instrument. A flute is wind. A drum is a drum.' },
    [
      mc('sp-families-q1', 'Which family uses strings?', 'String family', 'Wind family', 'Drum family', 'String instruments have strings that vibrate.', 'Wind family', 'spp-families'),
      sortQ('sp-families-q2', 'Sort each instrument into its family.', ['String', 'Wind', 'Drum'], [['Violin', 'String'], ['Flute', 'Wind'], ['Drum', 'Drum']], 'Violin is string. Flute is wind. Drum is drum.'),
      mc('sp-families-q3', 'Which family uses air to make sound?', 'Wind family', 'String family', 'Drum family', 'Wind instruments use moving air.', 'String family'),
      labelQ('sp-families-q4', 'Drag the word to finish the sentence.', 'A violin belongs to the ___ family.', 'string', 'wind', 'drum', 'A violin is a string instrument.'),
      orderQ('sp-families-q5', 'Tap these family names in order: string, wind, drum.', [['String'], ['Wind'], ['Drum']], 'String, wind, drum.'),
      mc('sp-families-q6', 'Which one is a drum instrument?', 'A bongo', 'A flute', 'A guitar', 'A bongo is a drum instrument.', 'A flute'),
    ],
  ),
  artLesson(
    SP, 6, 'sp-shaker', 'Making a Shaker', 'Make a Shaker', 'You can make a shaker from a jar.', 'spp-shaker',
    { title: 'Make a simple shaker', lines: ['Ask an adult for a clean jar with a lid.', 'Put in a small spoon of dry rice.', 'Close the lid and shake gently.'], read: 'Ask an adult for a clean jar with a lid. Put in a little dry rice, close the lid and shake gently.' },
    { tag: 'Look', title: 'Shake to the beat', lines: ['Shake slowly for a slow beat.', 'Shake faster for a fast beat.'], read: 'Shake slowly for a slow beat. Shake faster for a fast beat.' },
    [
      mc('sp-shaker-q1', 'What can you put inside a shaker?', 'Dry rice', 'Water', 'Sand with no lid', 'Dry rice makes a soft shaking sound.', 'Water', 'spp-shaker'),
      orderQ('sp-shaker-q2', 'Put these shaker steps in order.', [['Ask an adult for a jar'], ['Put in dry rice'], ['Close the lid'], ['Shake gently']], 'Get a jar, add rice, close the lid, then shake.'),
      sortQ('sp-shaker-q3', 'Sort each thing by whether it is safe for a shaker.', ['Safe', 'Not safe'], [['Clean jar with lid', 'Safe'], ['Dry rice', 'Safe'], ['Broken glass', 'Not safe']], 'A clean jar with a lid and dry rice are safe. Broken glass is not.'),
      mc('sp-shaker-q4', 'How do you make a fast beat with a shaker?', 'Shake faster', 'Shake once', 'Stop shaking', 'Shake faster for a fast beat.', 'Shake once'),
      labelQ('sp-shaker-q5', 'Drag the word to finish the sentence.', 'Close the ___ before you shake.', 'lid', 'door', 'book', 'Close the lid before you shake.'),
      mc('sp-shaker-q6', 'Who should help with the jar?', 'An adult', 'A pet', 'Nobody', 'Ask an adult to help with a jar.', 'Nobody'),
    ],
  ),
  artLesson(
    SP, 7, 'sp-song', 'A Short Song at Home', 'Sing at Home', 'You can sing a short song at home.', 'spp-song',
    { title: 'Sing a short song', lines: ['Pick a song you know well.', 'Sing it slow and clear.', 'Clap along with the beat.'], read: 'Pick a song you know well. Sing it slow and clear, and clap along with the beat.' },
    { tag: 'Look', title: 'Share a song', lines: ['Sing for your family.', 'Ask them to sing along.'], read: 'Sing for your family. Ask them to sing along.' },
    [
      mc('sp-song-q1', 'Which song is easy to sing at home?', 'A short song you know well', 'A song with no sound', 'A song you have never heard', 'Pick a short song you know well.', 'A song you have never heard', 'spp-song'),
      orderQ('sp-song-q2', 'Put these singing steps in order.', [['Pick a short song'], ['Take a breath'], ['Sing the song'], ['Clap at the end']], 'Pick a song, breathe, sing, then clap.'),
      sortQ('sp-song-q3', 'Sort each action by whether it helps a home song.', ['Helps the song', 'Does not help'], [['Sing clear and slow', 'Helps the song'], ['Clap with the beat', 'Helps the song'], ['Shout the words', 'Does not help']], 'Singing clear and clapping help. Shouting does not.'),
      mc('sp-song-q4', 'Who can you sing for at home?', 'Your family', 'A stranger outside', 'Nobody', 'You can sing for your family at home.', 'A stranger outside'),
      labelQ('sp-song-q5', 'Drag the word to finish the sentence.', 'Sing the song slow and ___.', 'clear', 'loud', 'fast', 'Sing the song slow and clear.'),
      mc('sp-song-q6', 'What can you do at the end?', 'Clap for the song', 'Walk away angry', 'Start a different song', 'Clap at the end to celebrate.', 'Walk away angry'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 6. Look and Talk About Art                                          */
/* ------------------------------------------------------------------ */

export const LOOKING_LESSONS: ArtLesson[] = [
  artLesson(
    LT, 0, 'lt-see', 'What Do You See?', 'What Do You See?', 'You can look closely at a picture.', 'ltp-see',
    { title: 'Look closely at art', lines: ['Look at the whole picture first.', 'Then name what you see.'], read: 'Look at the whole picture first. Then name what you see.' },
    { tag: 'Look', title: 'Look for details', lines: ['Look for people, places and things.', 'Look for shapes and colours.'], read: 'Look for people, places and things. Look for shapes and colours.' },
    [
      mc('lt-see-q1', 'What should you do first with a picture?', 'Look at the whole picture', 'Turn it upside down', 'Close your eyes', 'Look at the whole picture first.', 'Close your eyes', 'ltp-see'),
      sortQ('lt-see-q2', 'Sort each thing by whether you can see it in a picture.', ['Can see it', 'Cannot see it'], [['Colours', 'Can see it'], ['Shapes', 'Can see it'], ['A smell', 'Cannot see it']], 'You can see colours and shapes. You cannot see a smell.'),
      mc('lt-see-q3', 'What can you name in a picture?', 'People and places', 'Only numbers', 'Only sounds', 'You can name people and places in a picture.', 'Only sounds'),
      orderQ('lt-see-q4', 'Put these looking steps in order.', [['Look at the whole picture'], ['Look for details'], ['Say what you see']], 'Look at the whole picture, find details, then say what you see.'),
      labelQ('lt-see-q5', 'Drag the word to finish the sentence.', 'Look closely and name what you ___.', 'see', 'hear', 'smell', 'Look closely and name what you see.'),
      mc('lt-see-q6', 'What is a detail in a picture?', 'A small part of the picture', 'The whole page', 'The frame only', 'A detail is a small part you notice when you look closely.', 'The frame only'),
    ],
  ),
  artLesson(
    LT, 1, 'lt-colours', 'Colours in a Painting', 'Colours in Art', 'Artists use colours to show mood and light.', 'ltp-colours',
    { title: 'Colours tell us about a painting', lines: ['Bright colours can feel cheerful.', 'Dark colours can feel calm or quiet.'], read: 'Bright colours can feel cheerful. Dark colours can feel calm or quiet.' },
    { tag: 'Look', title: 'Find the colours', lines: ['Name the colours you see.', 'Look for warm and cool colours.'], read: 'Name the colours you see. Look for warm and cool colours.' },
    [
      mc('lt-colours-q1', 'What can bright colours make a painting feel?', 'Cheerful', 'Sleepy and dark', 'Empty', 'Bright colours often feel cheerful.', 'Sleepy and dark', 'ltp-colours'),
      sortQ('lt-colours-q2', 'Sort each colour by warm or cool.', ['Warm colour', 'Cool colour'], [['Red', 'Warm colour'], ['Orange', 'Warm colour'], ['Blue', 'Cool colour']], 'Red and orange are warm. Blue is cool.'),
      mc('lt-colours-q3', 'Which colour is cool?', 'Blue', 'Red', 'Orange', 'Blue is a cool colour.', 'Red'),
      labelQ('lt-colours-q4', 'Drag the word to finish the sentence.', 'Bright colours can feel ___.', 'cheerful', 'heavy', 'silent', 'Bright colours can feel cheerful.'),
      mc('lt-colours-q5', 'Why do artists choose colours carefully?', 'To show a mood or place', 'To make paint heavy', 'To hide the picture', 'Artists choose colours to show how a place or mood feels.', 'To hide the picture'),
      mc('lt-colours-q6', 'How many colours can a painting use?', 'Many colours', 'Only one', 'None', 'A painting can use many colours.', 'Only one'),
    ],
  ),
  artLesson(
    LT, 2, 'lt-feel', 'How a Picture Makes You Feel', 'Feelings in Art', 'Pictures can make us feel things.', 'ltp-feel',
    { title: 'Art can make us feel', lines: ['A picture can feel happy.', 'A picture can feel calm or sad.'], read: 'Art can make us feel happy, calm or sad.' },
    { tag: 'Look', title: 'Everyone can feel differently', lines: ['Two people may feel different things.', 'Both answers are okay.'], read: 'Two people may feel different things about the same picture. Both answers are okay.' },
    [
      mc('lt-feel-q1', 'Can a picture make you feel happy?', 'Yes, art can bring feelings', 'No, pictures have no feeling', 'Only if it has words', 'Art can make us feel happy, calm or sad.', 'No, pictures have no feeling', 'ltp-feel'),
      sortQ('lt-feel-q2', 'Sort each picture by a feeling it may give.', ['Calm feeling', 'Excited feeling'], [['A quiet lake', 'Calm feeling'], ['A bright party', 'Excited feeling'], ['A soft sunset', 'Calm feeling']], 'A quiet lake and soft sunset feel calm. A bright party feels exciting.'),
      mc('lt-feel-q3', 'If two people feel different things, what should you do?', 'Listen to both', 'Say one is wrong', 'Stop looking', 'Both feelings are okay, so listen to both.', 'Say one is wrong'),
      labelQ('lt-feel-q4', 'Drag the word to finish the sentence.', 'A quiet lake may make you feel ___.', 'calm', 'angry', 'noisy', 'A quiet lake may make you feel calm.'),
      mc('lt-feel-q5', 'What can show a feeling in a picture?', 'Faces and colours', 'Only words', 'Nothing', 'Faces, colours and shapes can show a feeling.', 'Only words'),
      mc('lt-feel-q6', 'Which question is good to ask about art?', 'How does this make me feel?', 'What is the answer key?', 'Who is tallest?', 'Asking how it makes you feel is a good art question.', 'What is the answer key?'),
    ],
  ),
  artLesson(
    LT, 3, 'lt-oldnew', 'Old and New Art', 'Old & New Art', 'Art can be old or new.', 'ltp-oldnew',
    { title: 'Art can be very old or very new', lines: ['Old art may be in a museum.', 'New art can be made today.'], read: 'Art can be very old or very new. Old art may be in a museum. New art can be made today.' },
    { tag: 'Look', title: 'How to tell', lines: ['Look at the materials and the story.', 'Old art can still feel new to us.'], read: 'Look at the materials and the story. Old art can still feel new to us.' },
    [
      mc('lt-oldnew-q1', 'Where can you see very old art?', 'In a museum', 'In a bin', 'Under a car', 'Museums keep old art safe for people to see.', 'In a bin', 'ltp-oldnew'),
      sortQ('lt-oldnew-q2', 'Sort each thing by old or new.', ['Old art', 'New art'], [['A cave painting', 'Old art'], ['A painting made today', 'New art'], ['An ancient vase', 'Old art']], 'Cave paintings and ancient vases are old. A painting made today is new.'),
      mc('lt-oldnew-q3', 'Can new art be made today?', 'Yes, people still make art', 'No, art is finished', 'Only robots make art', 'People still make new art today.', 'No, art is finished'),
      labelQ('lt-oldnew-q4', 'Drag the word to finish the sentence.', 'A museum keeps old art ___.', 'safe', 'wet', 'hidden', 'A museum keeps old art safe.'),
      mc('lt-oldnew-q5', 'What can old art teach us?', 'How people lived long ago', 'Only math facts', 'The weather tomorrow', 'Old art shows how people lived and what they valued.', 'The weather tomorrow'),
      mc('lt-oldnew-q6', 'Which one is old art?', 'A cave painting', 'A photo taken today', 'A new drawing', 'A cave painting is very old art.', 'A photo taken today'),
    ],
  ),
  artLesson(
    LT, 4, 'lt-places', 'Art from Different Places', 'Art Around the World', 'People make art all around the world.', 'ltp-places',
    { title: 'Art travels across the world', lines: ['Different places have their own styles.', 'Art can show local stories and colours.'], read: 'People make art all around the world. Different places have their own styles and stories.' },
    { tag: 'Look', title: 'Share and learn', lines: ['Look at patterns from other places.', 'Ask what a picture means to its maker.'], read: 'Look at patterns from other places. Ask what a picture means to its maker.' },
    [
      mc('lt-places-q1', 'Do people make art in many places?', 'Yes, all around the world', 'No, only in one town', 'No, art is not made now', 'People make art all around the world.', 'No, only in one town', 'ltp-places'),
      sortQ('lt-places-q2', 'Sort each thing by whether it can show where art is from.', ['Shows a place', 'Does not show a place'], [['Local patterns', 'Shows a place'], ['Local colours', 'Shows a place'], ['A maths sum', 'Does not show a place']], 'Patterns and colours can show where art is from. A sum does not.'),
      mc('lt-places-q3', 'What can art show about a place?', 'Its stories and colours', 'Only its buses', 'Only its weather', 'Art can show local stories and colours.', 'Only its weather'),
      labelQ('lt-places-q4', 'Drag the word to finish the sentence.', 'Different places have their own art ___.', 'styles', 'engines', 'prices', 'Different places have their own art styles.'),
      mc('lt-places-q5', 'What should you ask about art from another place?', 'What does it mean to its maker?', 'How much does it weigh?', 'Can it fly?', 'Ask what it means to its maker to understand it better.', 'Can it fly?'),
      mc('lt-places-q6', 'Why look at art from other places?', 'To learn about people and places', 'To copy it exactly', 'To make it feel small', 'Looking at art from other places helps us learn.', 'To copy it exactly'),
    ],
  ),
  artLesson(
    LT, 5, 'lt-person', 'A Picture of a Person', 'Portraits', 'A picture of a person is called a portrait.', 'ltp-person',
    { title: 'A portrait shows a person', lines: ['A portrait can show a face and shoulders.', 'It can show how a person feels.'], read: 'A portrait is a picture of a person. It can show a face, shoulders and how they feel.' },
    { tag: 'Look', title: 'Look at the face', lines: ['Look at the eyes and mouth.', 'Look at what the person wears.'], read: 'Look at the eyes and mouth. Look at what the person wears.' },
    [
      mc('lt-person-q1', 'What is a portrait?', 'A picture of a person', 'A picture of a river only', 'A kind of drum', 'A portrait is a picture of a person.', 'A kind of drum', 'ltp-person'),
      sortQ('lt-person-q2', 'Sort each thing by whether it can be in a portrait.', ['In a portrait', 'Not in a portrait'], [['A face', 'In a portrait'], ['A hat', 'In a portrait'], ['A whole mountain range', 'Not in a portrait']], 'A face and a hat can be in a portrait. A whole mountain range is not a portrait.'),
      mc('lt-person-q3', 'What can a portrait show about a person?', 'Their feelings', 'Their car speed', 'Their shoe size only', 'A portrait can show how a person feels.', 'Their car speed'),
      labelQ('lt-person-q4', 'Drag the word to finish the sentence.', 'A portrait is a picture of a ___.', 'person', 'place', 'basket', 'A portrait is a picture of a person.'),
      mc('lt-person-q5', 'What part of the face do you look at first?', 'Eyes and mouth', 'Only ears', 'Only hair', 'The eyes and mouth show a lot of feeling.', 'Only ears'),
      mc('lt-person-q6', 'Why do people make portraits?', 'To remember someone', 'To measure a road', 'To cook food', 'Portraits help us remember people.', 'To measure a road'),
    ],
  ),
  artLesson(
    LT, 6, 'lt-outdoors', 'A Picture of the Outdoors', 'Landscape Art', 'A picture of the outdoors is a landscape.', 'ltp-outdoors',
    { title: 'A landscape shows the outdoors', lines: ['A landscape can show hills, trees and sky.', 'It can show a park, a river or the sea.'], read: 'A landscape is a picture of the outdoors. It can show hills, trees, sky, a park, a river or the sea.' },
    { tag: 'Look', title: 'Near and far', lines: ['Things near look bigger.', 'Things far away look smaller.'], read: 'Things near look bigger. Things far away look smaller.' },
    [
      mc('lt-outdoors-q1', 'What is a landscape?', 'A picture of the outdoors', 'A picture of a face only', 'A kind of song', 'A landscape is a picture of the outdoors.', 'A kind of song', 'ltp-outdoors'),
      sortQ('lt-outdoors-q2', 'Sort each thing by whether it can be in a landscape.', ['In a landscape', 'Not in a landscape'], [['Hills', 'In a landscape'], ['Trees', 'In a landscape'], ['A bedroom pillow', 'Not in a landscape']], 'Hills and trees are outdoors. A bedroom pillow is not.'),
      mc('lt-outdoors-q3', 'Why do far things look small in a picture?', 'They are far away', 'They are tiny in real life', 'Artists always draw small', 'Distance makes far things look smaller.', 'They are tiny in real life'),
      labelQ('lt-outdoors-q4', 'Drag the word to finish the sentence.', 'A picture of the outdoors is called a ___.', 'landscape', 'portrait', 'drum', 'A picture of the outdoors is a landscape.'),
      mc('lt-outdoors-q5', 'Which one can be in a landscape?', 'A river', 'A pillow', 'A phone screen', 'A river is part of the outdoors.', 'A pillow'),
      mc('lt-outdoors-q6', 'What is the top part of a landscape often?', 'The sky', 'A shoe', 'A lamp', 'The sky is often at the top of a landscape.', 'A shoe'),
    ],
  ),
  artLesson(
    LT, 7, 'lt-gallery', 'My Small Gallery', 'My Gallery', 'You can make a small gallery at home.', 'ltp-gallery',
    { title: 'Make a small gallery', lines: ['Pick a few pictures you like.', 'Put them side by side on a wall.', 'Give each picture a label.'], read: 'Pick a few pictures you like. Put them side by side on a wall and give each a label.' },
    { tag: 'Look', title: 'Visit your gallery', lines: ['Walk slowly and look at each picture.', 'Tell someone why you chose it.'], read: 'Walk slowly and look at each picture. Tell someone why you chose it.' },
    [
      mc('lt-gallery-q1', 'What can you put in a home gallery?', 'Pictures you like', 'Old rubbish', 'Dirty dishes', 'A gallery shows pictures you like.', 'Old rubbish', 'ltp-gallery'),
      orderQ('lt-gallery-q2', 'Put these gallery steps in order.', [['Pick a few pictures'], ['Put them on a wall'], ['Add a label'], ['Show a friend']], 'Pick pictures, hang them, label them, then show a friend.'),
      sortQ('lt-gallery-q3', 'Sort each thing by whether it belongs in a small gallery.', ['In the gallery', 'Not in the gallery'], [['A favourite drawing', 'In the gallery'], ['A picture label', 'In the gallery'], ['A muddy boot', 'Not in the gallery']], 'A favourite drawing and a label belong in a gallery. A muddy boot does not.'),
      mc('lt-gallery-q4', 'Why give a picture a label?', 'To tell people about it', 'To make it heavy', 'To hide it', 'A label tells people the title or story of a picture.', 'To hide it'),
      labelQ('lt-gallery-q5', 'Drag the word to finish the sentence.', 'In a gallery, people look at art ___.', 'slowly', 'loudly', 'quickly', 'In a gallery, people look at art slowly.'),
      mc('lt-gallery-q6', 'Who can you invite to your gallery?', 'Family and friends', 'Only strangers', 'Nobody', 'Invite family and friends to see your gallery.', 'Nobody'),
    ],
  ),
];

