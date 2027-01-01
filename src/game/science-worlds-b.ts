import {
  labelQ,
  mc,
  orderQ,
  sciLesson,
  sortQ,
  type ScienceLesson,
  type SciStyle,
} from './science';

const LGT: SciStyle = { worldId: 'light-sound', icon: 'light', color: '#E8A020', colorDark: '#9A6200' };
const MAT: SciStyle = { worldId: 'materials-mixing', icon: 'materials', color: '#18A8A0', colorDark: '#0B6E6A' };
const SPC: SciStyle = { worldId: 'sky-space', icon: 'space', color: '#5B5FD6', colorDark: '#2E319E' };

/* ------------------------------------------------------------------ */
/* 4. Light and Sound                                                  */
/* ------------------------------------------------------------------ */

const LGT1 = sciLesson(
  LGT, 0, 'lgt-sources', 'Light Sources', 'Light', 'Find out what makes light in our world.', 'l-sources',
  { title: 'Light around us', lines: ['The sun gives us light.', 'A lamp gives us light too.'], read: 'The sun gives us light. A lamp gives us light too.' },
  { tag: 'Look', title: 'Where light comes from', lines: ['A torch and a candle make light.', 'The moon reflects sunlight.'], read: 'A torch and a candle make light. The moon reflects sunlight.' },
  [
    mc('lgt-sources-q1', 'Which one is a light source?', 'The sun', 'A shoe', 'A rock', 'The sun makes its own light. You can see it in the day.', 'A shoe'),
    mc('lgt-sources-q2', 'Which one makes its own light?', 'A lamp', 'A cup', 'A book', 'A lamp makes light when you switch it on.', 'A book'),
    sortQ('lgt-sources-q3', 'Sort these into light sources and not light sources.', ['Light source', 'Not a light source'], [['Sun', 'Light source'], ['Lamp', 'Light source'], ['Rock', 'Not a light source']], 'The sun and a lamp make light. A rock does not.', 'Not a light source'),
    labelQ('lgt-sources-q4', 'Drag the word to finish the sentence.', 'The sun gives us light and ___.', 'heat', 'snow', 'darkness', 'The sun gives us light and heat. You can feel the warmth.'),
    mc('lgt-sources-q5', 'Does the moon make its own light?', 'No, it reflects sunlight', 'Yes, it is a lamp', 'Yes, it is on fire', 'The moon reflects light from the sun. It is not a lamp.', 'Yes, it is a lamp'),
    mc('lgt-sources-q6', 'What happens when you turn off a lamp?', 'The room gets dark', 'The room gets loud', 'The room gets cold', 'A lamp gives light. Turn it off and the room gets dark.', 'The room gets loud'),
  ],
);

const LGT2 = sciLesson(
  LGT, 1, 'lgt-shadows', 'Shadows', 'Shadows', 'See how a shadow forms when light is blocked.', 'l-shadows',
  { title: 'A shadow needs light', lines: ['A shadow forms when something blocks light.', 'Stand in front of a lamp to see yours.'], read: 'A shadow forms when something blocks light. Stand in front of a lamp to see yours.' },
  { tag: 'Try it', title: 'Make a hand shadow', lines: ['Hold your hand between a lamp and a wall.', 'Move your hand and watch the shadow move.'], read: 'Hold your hand between a lamp and a wall. Move your hand and watch the shadow move.' },
  [
    mc('lgt-shadows-q1', 'What makes a shadow?', 'An object blocking light', 'A loud sound', 'A cold wind', 'An object blocks light and makes a shadow behind it.', 'A loud sound'),
    mc('lgt-shadows-q2', 'Which weather helps you see your shadow outside?', 'A sunny day', 'A thick fog', 'A dark night', 'On a sunny day the sun shines and makes shadows.', 'A thick fog'),
    orderQ('lgt-shadows-q3', 'Put the steps in order to make a hand shadow.', [['Turn on the lamp'], ['Hold your hand in front of the light'], ['Look at the wall for the shadow']], 'The light shines past your hand and makes a shadow on the wall.'),
    mc('lgt-shadows-q4', 'Can a shadow exist in complete darkness?', 'No, it needs light', 'Yes, shadows glow', 'Yes, darkness makes shadows', 'A shadow is made when light is blocked. With no light there is no shadow.', 'Yes, shadows glow'),
    labelQ('lgt-shadows-q5', 'Drag the word to finish the sentence.', 'A shadow is made when an object ___ the light.', 'blocks', 'makes', 'lifts', 'An object blocks the light and makes a shadow.'),
    mc('lgt-shadows-q6', 'What happens to your shadow when you move?', 'It moves with you', 'It stays in one spot', 'It turns into light', 'Your body blocks the light in a new place, so your shadow moves with you.', 'It stays in one spot'),
  ],
);

const LGT3 = sciLesson(
  LGT, 2, 'lgt-dark', 'Dark and Bright', 'Dark & Bright', 'Compare a bright place with a dark place.', 'l-dark',
  { title: 'Dark and bright', lines: ['Bright places have a lot of light.', 'Dark places have little or no light.'], read: 'Bright places have a lot of light. Dark places have little or no light.' },
  { tag: 'Look', title: 'At night', lines: ['We turn on lamps at night.', 'Outside at noon is very bright.'], read: 'We turn on lamps at night. Outside at noon is very bright.' },
  [
    mc('lgt-dark-q1', 'Which place is usually brightest?', 'Outside at noon', 'A closed closet', 'A cave at night', 'At noon the sun shines and makes the outdoor place bright.', 'A cave at night'),
    mc('lgt-dark-q2', 'What helps you see in a dark room?', 'Turning on a light', 'Closing your eyes', 'Covering the window', 'A light adds light so you can see in a dark room.', 'Covering the window'),
    sortQ('lgt-dark-q3', 'Sort these places into bright and dark.', ['Bright', 'Dark'], [['Sunny beach', 'Bright'], ['Closed box', 'Dark'], ['Bedroom with the lamp off', 'Dark']], 'The sunny beach is bright. The closed box and the dark bedroom are dark.'),
    labelQ('lgt-dark-q4', 'Drag the word to finish the sentence.', 'A dark room has very ___ light.', 'little', 'much', 'many', 'A dark room has very little light.'),
    mc('lgt-dark-q5', 'What is a light source inside your home?', 'A lamp', 'A shadow', 'A window at night', 'A lamp makes its own light. A shadow does not make light.', 'A shadow'),
    mc('lgt-dark-q6', 'Why do we turn on lights at night?', 'So we can see', 'So it gets hotter', 'So it gets darker', 'Lights help us see when it is dark outside.', 'So it gets darker'),
  ],
);

const LGT4 = sciLesson(
  LGT, 3, 'lgt-mirrors', 'Mirrors', 'Mirrors', 'See how a mirror bounces light back to you.', 'l-mirrors',
  { title: 'Mirrors reflect light', lines: ['A mirror bounces light back.', 'You see your face in a mirror.'], read: 'A mirror bounces light back. You see your face in a mirror.' },
  { tag: 'Look', title: 'Shiny things', lines: ['A mirror has a smooth shiny surface.', 'Still water can reflect light too.'], read: 'A mirror has a smooth shiny surface. Still water can reflect light too.' },
  [
    mc('lgt-mirrors-q1', 'What does a mirror do to light?', 'It bounces it back', 'It turns it into sound', 'It stops it forever', 'A mirror reflects light, which means it bounces it back.', 'It turns it into sound'),
    mc('lgt-mirrors-q2', 'What do you see in a mirror?', 'Your reflection', 'A shadow only', 'A sound', 'A mirror shows your reflection.', 'A shadow only'),
    labelQ('lgt-mirrors-q3', 'Drag the word to finish the sentence.', 'A mirror ___ light back to your eyes.', 'bounces', 'cooks', 'breaks', 'A mirror bounces light back to your eyes.'),
    mc('lgt-mirrors-q4', 'Which surface can act like a mirror?', 'Still water', 'A dry sponge', 'A rough rock', 'Still water is smooth and shiny, so it can reflect light like a mirror.', 'A dry sponge'),
    sortQ('lgt-mirrors-q5', 'Sort these into things that reflect light like a mirror and things that do not.', ['Reflects like a mirror', 'Does not reflect like a mirror'], [['Mirror', 'Reflects like a mirror'], ['Still water', 'Reflects like a mirror'], ['Wooden block', 'Does not reflect like a mirror']], 'A mirror and still water reflect light. A wooden block does not reflect like a mirror.'),
    mc('lgt-mirrors-q6', 'Is a mirror a light source?', 'No, it only reflects light', 'Yes, it makes its own light', 'Yes, it is like the sun', 'A mirror does not make light. It only bounces light from somewhere else.', 'Yes, it makes its own light'),
  ],
);

const LGT5 = sciLesson(
  LGT, 4, 'lgt-loud', 'Loud and Quiet', 'Loud & Quiet', 'Tell loud sounds from quiet sounds.', 'l-loud',
  { title: 'Loud and quiet', lines: ['Loud sounds are strong and big.', 'Quiet sounds are soft and small.'], read: 'Loud sounds are strong and big. Quiet sounds are soft and small.' },
  { tag: 'Listen', title: 'Sounds around you', lines: ['A fire alarm is very loud.', 'A whisper is very quiet.'], read: 'A fire alarm is very loud. A whisper is very quiet.' },
  [
    mc('lgt-loud-q1', 'Which sound is loud?', 'A thunder clap', 'A whisper', 'A feather landing', 'A thunder clap is a big, loud sound.', 'A whisper'),
    mc('lgt-loud-q2', 'Which sound is quiet?', 'A whisper', 'A fire alarm', 'A drum bang', 'A whisper is soft and quiet.', 'A fire alarm'),
    sortQ('lgt-loud-q3', 'Sort these sounds into loud and quiet.', ['Loud', 'Quiet'], [['Fire alarm', 'Loud'], ['Whisper', 'Quiet'], ['Feather landing', 'Quiet']], 'The fire alarm is loud. A whisper and a feather landing are quiet.'),
    labelQ('lgt-loud-q4', 'Drag the word to finish the sentence.', 'A whisper is a ___ sound.', 'quiet', 'loud', 'giant', 'A whisper is a quiet sound.'),
    mc('lgt-loud-q5', 'Which can hurt your ears?', 'A very loud noise', 'A soft whisper', 'Quiet birdsong', 'A very loud noise can hurt your ears.', 'A soft whisper'),
    mc('lgt-loud-q6', 'Which is a quiet place?', 'A library', 'A rock concert', 'A busy road with horns', 'People talk softly in a library, so it is a quiet place.', 'A rock concert'),
  ],
);

const LGT6 = sciLesson(
  LGT, 5, 'lgt-sound', 'How Sound Is Made', 'Sound', 'Find out how a tap or a blow makes a sound.', 'l-sound',
  { title: 'Sound starts with a shake', lines: ['Sound is made when something vibrates.', 'Tap a drum and you hear a sound.'], read: 'Sound is made when something vibrates. Tap a drum and you hear a sound.' },
  { tag: 'Try it', title: 'Make a sound', lines: ['Tap a table and listen.', 'Clap your hands and listen.'], read: 'Tap a table and listen. Clap your hands and listen.' },
  [
    mc('lgt-sound-q1', 'How do you make a drum sound?', 'Tap the drum', 'Hold the drum still', 'Put a blanket on it', 'Tapping the drum makes the drum skin shake and sound.', 'Put a blanket on it'),
    mc('lgt-sound-q2', 'What moves to make sound?', 'Something vibrating', 'Something freezing', 'Something dark', 'Sound is made when something vibrates, or shakes quickly.', 'Something freezing'),
    labelQ('lgt-sound-q3', 'Drag the word to finish the sentence.', 'A guitar string makes sound when it ___.', 'vibrates', 'sleeps', 'melts', 'A guitar string makes sound when it vibrates.'),
    orderQ('lgt-sound-q4', 'Put the steps in order to hear a drum.', [['Stretch the drum skin'], ['Tap the drum skin'], ['The skin vibrates and makes sound']], 'A tap makes the drum skin vibrate, and the vibration makes sound.'),
    mc('lgt-sound-q5', 'Can sound travel through air?', 'Yes, sound travels through air', 'No, sound needs a wall', 'No, sound only travels in water', 'Sound travels through air, so you can hear a friend talk.', 'No, sound needs a wall'),
    mc('lgt-sound-q6', 'What happens when you stop a drum from shaking?', 'The sound stops', 'The sound gets louder', 'The drum turns into light', 'When the drum stops vibrating, the sound stops.', 'The sound gets louder'),
  ],
);

const LGT7 = sciLesson(
  LGT, 6, 'lgt-safety', 'Hearing Safety', 'Ear Safety', 'Learn how to keep your ears safe from loud sounds.', 'l-safety',
  { title: 'Keep your ears safe', lines: ['Turn the volume down on devices.', 'Cover your ears near very loud noises.'], read: 'Turn the volume down on devices. Cover your ears near very loud noises.' },
  { tag: 'Remember', title: 'Safe listening', lines: ['Keep music quiet enough to hear people nearby.', 'Move away from loud machines.'], read: 'Keep music quiet enough to hear people nearby. Move away from loud machines.' },
  [
    mc('lgt-safety-q1', 'What should you do at a loud fire alarm?', 'Cover your ears and move away', 'Put your ear next to it', 'Turn it louder', 'Cover your ears and move away from the loud sound to protect your hearing.', 'Put your ear next to it'),
    mc('lgt-safety-q2', 'How loud should music be in headphones?', 'Quiet enough to hear someone nearby', 'As loud as it can go', 'Loud enough to hurt', 'Safe music is quiet enough that you can still hear people around you.', 'As loud as it can go'),
    sortQ('lgt-safety-q3', 'Sort these into safe for ears and not safe for ears.', ['Safe for ears', 'Not safe for ears'], [['Low volume', 'Safe for ears'], ['A whisper', 'Safe for ears'], ['Headphones at full blast', 'Not safe for ears']], 'Low volume and a whisper are safe. Headphones at full blast can hurt your ears.'),
    labelQ('lgt-safety-q4', 'Drag the word to finish the sentence.', 'Keep the ___ low when you use headphones.', 'volume', 'window', 'sun', 'Keep the volume low when you use headphones.'),
    mc('lgt-safety-q5', 'What is a sign a sound is too loud?', 'It hurts your ears', 'It tickles your nose', 'It makes the room bright', 'If a sound hurts your ears, it is too loud. Move away or turn it down.', 'It tickles your nose'),
    mc('lgt-safety-q6', 'Why is hearing safety important?', 'So you can hear all your life', 'So you can see better', 'So the room stays warm', 'Taking care of your ears helps you keep hearing well.', 'So you can see better'),
  ],
);

const LGT8 = sciLesson(
  LGT, 7, 'lgt-vibrations', 'Vibrations', 'Vibrations', 'Feel and see the quick shake that makes sound.', 'l-vibrations',
  { title: 'Vibrations make sound', lines: ['A vibration is a quick back-and-forth shake.', 'Touch a loud speaker to feel it.'], read: 'A vibration is a quick back-and-forth shake. Touch a loud speaker to feel it.' },
  { tag: 'Try it', title: 'See a vibration', lines: ['Pluck a rubber band and watch it shake.', 'Tap a bell and listen to it ring.'], read: 'Pluck a rubber band and watch it shake. Tap a bell and listen to it ring.' },
  [
    mc('lgt-vibrations-q1', 'What is a vibration?', 'A quick back-and-forth shake', 'A long quiet sleep', 'A bright colour', 'A vibration is a fast back-and-forth shake that can make sound.', 'A long quiet sleep'),
    mc('lgt-vibrations-q2', 'How can you feel a vibration?', 'Touch a loud speaker', 'Look at a lamp', 'Smell a flower', 'A loud speaker shakes, so you can feel it with your hand.', 'Smell a flower'),
    orderQ('lgt-vibrations-q3', 'Put the steps in order to see a vibration.', [['Put a rubber band between your fingers'], ['Pluck the rubber band'], ['Watch it shake and hear the sound']], 'When you pluck the rubber band it shakes quickly and makes a sound.'),
    labelQ('lgt-vibrations-q4', 'Drag the word to finish the sentence.', 'A drum makes sound because its skin ___.', 'vibrates', 'freezes', 'shines', 'The drum skin vibrates when you tap it.'),
    mc('lgt-vibrations-q5', 'Which can vibrate to make sound?', 'A guitar string', 'A rock', 'A cup of water', 'A guitar string is stretched and thin, so it can vibrate and make sound.', 'A rock'),
    sortQ('lgt-vibrations-q6', 'Sort these into things that make sound by vibrating and things that do not make sound by themselves.', ['Makes sound by vibrating', 'Does not make sound by itself'], [['Bell', 'Makes sound by vibrating'], ['Guitar string', 'Makes sound by vibrating'], ['Rock', 'Does not make sound by itself']], 'A bell and a guitar string vibrate to make sound. A rock does not make sound by itself.'),
  ],
);

export const LIGHT_LESSONS: ScienceLesson[] = [LGT1, LGT2, LGT3, LGT4, LGT5, LGT6, LGT7, LGT8];

/* ------------------------------------------------------------------ */
/* 5. Materials and Mixing                                             */
/* ------------------------------------------------------------------ */

const MAT1 = sciLesson(
  MAT, 0, 'mat-states', 'Solid, Liquid, Gas', 'States', 'Sort things into solids, liquids and gases.', 'm-states',
  { title: 'Three states of matter', lines: ['Solids keep their shape.', 'Liquids flow and fill a cup.', 'Gases spread out in the air.'], read: 'Solids keep their shape. Liquids flow and fill a cup. Gases spread out in the air.' },
  { tag: 'Look', title: 'Look around', lines: ['An ice cube is a solid.', 'Milk is a liquid. Air is a gas.'], read: 'An ice cube is a solid. Milk is a liquid. Air is a gas.' },
  [
    mc('mat-states-q1', 'Which one is a solid?', 'A wooden block', 'Milk', 'Air', 'A wooden block keeps its shape, so it is a solid.', 'Milk'),
    mc('mat-states-q2', 'Which one is a liquid?', 'Water in a cup', 'A stone', 'Steam', 'Water flows and takes the shape of the cup, so it is a liquid.', 'A stone'),
    sortQ('mat-states-q3', 'Sort these into solid and liquid.', ['Solid', 'Liquid'], [['Ice cube', 'Solid'], ['Milk', 'Liquid'], ['Juice', 'Liquid']], 'An ice cube is a solid. Milk and juice are liquids.'),
    labelQ('mat-states-q4', 'Drag the word to finish the sentence.', 'Air is a ___.', 'gas', 'solid', 'liquid', 'Air is a gas. It spreads out and fills the room.'),
    mc('mat-states-q5', 'Which one is a gas?', 'Air we breathe', 'A pencil', 'A glass of water', 'Air is a gas. You cannot see it, but it is all around you.', 'A pencil'),
    mc('mat-states-q6', 'What does a liquid do?', 'It flows and takes the shape of its container', 'It never moves', 'It always stays a cube', 'A liquid flows and fits the shape of whatever holds it.', 'It never moves'),
  ],
);

const MAT2 = sciLesson(
  MAT, 1, 'mat-float', 'Float and Sink', 'Float & Sink', 'Test things in water to see what floats and sinks.', 'm-float',
  { title: 'Float or sink', lines: ['Light things often float on water.', 'Heavy things often sink.'], read: 'Light things often float on water. Heavy things often sink.' },
  { tag: 'Try it', title: 'Test it in a bowl', lines: ['A cork floats on top.', 'A coin sinks to the bottom.'], read: 'A cork floats on top. A coin sinks to the bottom.' },
  [
    mc('mat-float-q1', 'Which one floats on water?', 'A cork', 'A metal spoon', 'A stone', 'A cork is light for its size, so it floats.', 'A metal spoon'),
    mc('mat-float-q2', 'Which one sinks in water?', 'A coin', 'A cork', 'A leaf', 'A coin is heavy for its size, so it sinks.', 'A cork'),
    sortQ('mat-float-q3', 'Sort these into floats and sinks.', ['Floats', 'Sinks'], [['Cork', 'Floats'], ['Leaf', 'Floats'], ['Coin', 'Sinks']], 'A cork and a leaf float. A coin sinks.'),
    labelQ('mat-float-q4', 'Drag the word to finish the sentence.', 'A heavy stone will ___ in water.', 'sink', 'float', 'fly', 'A heavy stone sinks to the bottom of the water.'),
    mc('mat-float-q5', 'What does a light plastic toy usually do in water?', 'It floats', 'It turns to ice', 'It always sinks', 'A light plastic toy usually floats on top of the water.', 'It turns to ice'),
    mc('mat-float-q6', 'Why does a cork float?', 'It is light for its size', 'It is very cold', 'It is a liquid', 'A cork is light for its size, so water holds it up.', 'It is a liquid'),
  ],
);

const MAT3 = sciLesson(
  MAT, 2, 'mat-hardsoft', 'Hard and Soft', 'Hard & Soft', 'Feel things and tell which are hard and which are soft.', 'm-hardsoft',
  { title: 'Hard and soft', lines: ['Hard things keep their shape.', 'Soft things squish when you press them.'], read: 'Hard things keep their shape. Soft things squish when you press them.' },
  { tag: 'Try it', title: 'Press and feel', lines: ['Press a pillow and it squishes.', 'Tap a rock and it feels hard.'], read: 'Press a pillow and it squishes. Tap a rock and it feels hard.' },
  [
    mc('mat-hardsoft-q1', 'Which one is hard?', 'A rock', 'A cotton ball', 'A pillow', 'A rock keeps its shape when you press it, so it is hard.', 'A cotton ball'),
    mc('mat-hardsoft-q2', 'Which one is soft?', 'A pillow', 'A metal spoon', 'A brick', 'A pillow squishes when you press it, so it is soft.', 'A metal spoon'),
    sortQ('mat-hardsoft-q3', 'Sort these into hard and soft.', ['Hard', 'Soft'], [['Metal spoon', 'Hard'], ['Cotton ball', 'Soft'], ['Pillow', 'Soft']], 'A metal spoon is hard. A cotton ball and a pillow are soft.'),
    labelQ('mat-hardsoft-q4', 'Drag the word to finish the sentence.', 'A cotton ball is ___ when you squeeze it.', 'soft', 'hard', 'sharp', 'A cotton ball squishes when you squeeze it, so it is soft.'),
    mc('mat-hardsoft-q5', 'What happens when you press a soft sponge?', 'It squishes', 'It turns to glass', 'It stays perfectly still', 'A soft sponge squishes when you press it.', 'It turns to glass'),
    mc('mat-hardsoft-q6', 'Which one is soft and good for a pillow?', 'A feather pillow', 'A rock', 'A metal cup', 'A feather pillow is soft and squishes nicely.', 'A rock'),
  ],
);

const MAT4 = sciLesson(
  MAT, 3, 'mat-made', 'What Things Are Made Of', 'Made Of', 'Look at what everyday things are made from.', 'm-made',
  { title: 'Things are made of materials', lines: ['Wood comes from trees.', 'Glass is clear and can break.', 'Cloth is used for clothes.'], read: 'Wood comes from trees. Glass is clear and can break. Cloth is used for clothes.' },
  { tag: 'Look', title: 'Look at your things', lines: ['A wooden chair is made of wood.', 'A window is often made of glass.'], read: 'A wooden chair is made of wood. A window is often made of glass.' },
  [
    mc('mat-made-q1', 'What is a wooden chair mostly made of?', 'Wood', 'Glass', 'Metal', 'A wooden chair is made of wood, which comes from trees.', 'Glass'),
    mc('mat-made-q2', 'What is a window often made of?', 'Glass', 'Paper', 'Cotton', 'Windows are often made of clear glass so light can come in.', 'Paper'),
    sortQ('mat-made-q3', 'Sort these into made of wood and made of glass.', ['Wood', 'Glass'], [['Wooden table', 'Wood'], ['Drinking glass', 'Glass'], ['Window pane', 'Glass']], 'A wooden table is made of wood. A drinking glass and a window pane are made of glass.'),
    labelQ('mat-made-q4', 'Drag the word to finish the sentence.', 'A sweater is made of ___.', 'cloth', 'glass', 'metal', 'A sweater is made of cloth, which keeps you warm.'),
    mc('mat-made-q5', 'Which material is strong and shiny for a spoon?', 'Metal', 'Paper', 'Cotton', 'A metal spoon is strong and shiny.', 'Paper'),
    mc('mat-made-q6', 'Where does wood come from?', 'Trees', 'Rocks', 'Water', 'Wood comes from trees.', 'Rocks'),
  ],
);

const MAT5 = sciLesson(
  MAT, 4, 'mat-colours', 'Mixing Colours', 'Colours', 'Mix paints and see what new colours appear.', 'm-colours',
  { title: 'Mixing colours', lines: ['Red and yellow make orange.', 'Blue and yellow make green.', 'Red and blue make purple.'], read: 'Red and yellow make orange. Blue and yellow make green. Red and blue make purple.' },
  { tag: 'Try it', title: 'Mix with paint', lines: ['Put a dot of red and a dot of yellow on a plate.', 'Mix them and look at the new colour.'], read: 'Put a dot of red and a dot of yellow on a plate. Mix them and look at the new colour.' },
  [
    mc('mat-colours-q1', 'What colour do red and yellow make?', 'Orange', 'Green', 'Purple', 'Mix red and yellow paint and you get orange.', 'Green'),
    mc('mat-colours-q2', 'What colour do blue and yellow make?', 'Green', 'Orange', 'Pink', 'Mix blue and yellow paint and you get green.', 'Orange'),
    mc('mat-colours-q3', 'What colour do red and blue make?', 'Purple', 'Green', 'Yellow', 'Mix red and blue paint and you get purple.', 'Green'),
    labelQ('mat-colours-q4', 'Drag the word to finish the sentence.', 'Blue and yellow paint make ___.', 'green', 'orange', 'purple', 'Blue and yellow paint make green.'),
    sortQ('mat-colours-q5', 'Sort the mixed colours into how they are made.', ['Red and yellow', 'Blue and yellow'], [['Orange', 'Red and yellow'], ['Green', 'Blue and yellow']], 'Red and yellow make orange. Blue and yellow make green.'),
    mc('mat-colours-q6', 'Which two colours make orange?', 'Red and yellow', 'Blue and green', 'Black and white', 'Red and yellow mix to make orange.', 'Blue and green'),
  ],
);

const MAT6 = sciLesson(
  MAT, 5, 'mat-melt', 'Melting', 'Melting', 'See how warmth turns some solids into liquids.', 'm-melt',
  { title: 'Melting', lines: ['Melting turns a solid into a liquid.', 'Ice melts when it gets warm.'], read: 'Melting turns a solid into a liquid. Ice melts when it gets warm.' },
  { tag: 'Look', title: 'Warmth makes it melt', lines: ['Butter melts in a warm pan.', 'An ice pop melts in the sun.'], read: 'Butter melts in a warm pan. An ice pop melts in the sun.' },
  [
    mc('mat-melt-q1', 'What happens to ice when it gets warm?', 'It melts into water', 'It turns into rock', 'It stays ice forever', 'Warmth makes ice melt into liquid water.', 'It turns into rock'),
    mc('mat-melt-q2', 'Which one melts in the sun?', 'An ice pop', 'A wooden block', 'A metal spoon', 'An ice pop is frozen, so warmth from the sun melts it.', 'A wooden block'),
    orderQ('mat-melt-q3', 'Put the steps in order to melt an ice cube.', [['Take an ice cube out of the freezer'], ['Put it in a warm bowl'], ['Watch it melt into water']], 'The ice cube gets warm in the bowl and melts into water.'),
    labelQ('mat-melt-q4', 'Drag the word to finish the sentence.', 'Ice ___ into water when it gets warm.', 'melts', 'freezes', 'grows', 'Ice melts into water when it gets warm.'),
    mc('mat-melt-q5', 'What does melting need?', 'Warmth', 'Cold', 'Darkness', 'Melting needs warmth, like the sun or a warm room.', 'Cold'),
    mc('mat-melt-q6', 'Which is a solid that can melt?', 'Chocolate', 'Water', 'Air', 'Chocolate is a solid that melts when it gets warm.', 'Water'),
  ],
);

const MAT7 = sciLesson(
  MAT, 6, 'mat-freeze', 'Freezing', 'Freezing', 'See how cold turns water into solid ice.', 'm-freeze',
  { title: 'Freezing', lines: ['Freezing turns a liquid into a solid.', 'Water freezes into ice in a freezer.'], read: 'Freezing turns a liquid into a solid. Water freezes into ice in a freezer.' },
  { tag: 'Look', title: 'Cold makes it freeze', lines: ['Put water in an ice tray.', 'The freezer makes it cold and it turns to ice.'], read: 'Put water in an ice tray. The freezer makes it cold and it turns to ice.' },
  [
    mc('mat-freeze-q1', 'What happens to water in a freezer?', 'It freezes into ice', 'It melts into steam', 'It stays liquid forever', 'A freezer is very cold, so water freezes into ice.', 'It melts into steam'),
    mc('mat-freeze-q2', 'Which one is frozen?', 'An ice cube', 'A glass of water', 'A bowl of soup', 'An ice cube is frozen solid water.', 'A glass of water'),
    orderQ('mat-freeze-q3', 'Put the steps in order to freeze water.', [['Pour water into an ice tray'], ['Put the tray in the freezer'], ['Wait for the water to become ice']], 'The cold freezer turns the liquid water into solid ice.'),
    labelQ('mat-freeze-q4', 'Drag the word to finish the sentence.', 'Water ___ when it gets very cold.', 'freezes', 'melts', 'boils', 'Water freezes and becomes ice when it gets very cold.'),
    mc('mat-freeze-q5', 'What does freezing need?', 'Cold', 'Heat', 'Light', 'Freezing needs cold, like inside a freezer.', 'Heat'),
    mc('mat-freeze-q6', 'Which is the solid form of water?', 'Ice', 'Steam', 'Juice', 'Ice is water in its solid form.', 'Steam'),
  ],
);

const MAT8 = sciLesson(
  MAT, 7, 'mat-mix', 'Mix and Review', 'Review', 'Review states, floating, colours and melting.', 'm-mix',
  { title: 'Science in the kitchen', lines: ['Matter can be solid, liquid or gas.', 'Warmth can melt things and cold can freeze them.'], read: 'Matter can be solid, liquid or gas. Warmth can melt things and cold can freeze them.' },
  { tag: 'Look', title: 'Look and think', lines: ['Steam from a hot pot is a gas.', 'An ice cube is a solid.'], read: 'Steam from a hot pot is a gas. An ice cube is a solid.' },
  [
    mc('mat-mix-q1', 'Which is a gas?', 'Steam', 'Ice', 'Water', 'Steam is water as a gas. It spreads out in the air.', 'Ice'),
    mc('mat-mix-q2', 'What happens when you mix red and yellow paint?', 'It turns orange', 'It turns blue', 'It turns green', 'Red and yellow paint mix to make orange.', 'It turns green'),
    sortQ('mat-mix-q3', 'Sort into states of matter.', ['Solid', 'Liquid', 'Gas'], [['Ice', 'Solid'], ['Milk', 'Liquid'], ['Steam', 'Gas']], 'Ice is a solid. Milk is a liquid. Steam is a gas.'),
    labelQ('mat-mix-q4', 'Drag the word to finish the sentence.', 'Water turns into ice when it ___.', 'freezes', 'melts', 'boils', 'Water freezes into ice when it gets very cold.'),
    orderQ('mat-mix-q5', 'Put the steps in order for a melting ice pop.', [['Take the ice pop out of the freezer'], ['Hold it in the warm air'], ['It melts and drips']], 'The warm air melts the frozen ice pop and it drips.'),
    mc('mat-mix-q6', 'Which one floats on water?', 'A cork', 'A coin', 'A stone', 'A cork is light for its size, so it floats on water.', 'A coin'),
  ],
);

export const MATERIALS_LESSONS: ScienceLesson[] = [MAT1, MAT2, MAT3, MAT4, MAT5, MAT6, MAT7, MAT8];

/* ------------------------------------------------------------------ */
/* 6. Sky and Space                                                    */
/* ------------------------------------------------------------------ */

const SPC1 = sciLesson(
  SPC, 0, 'spc-daynight', 'Day and Night', 'Day & Night', 'Find out why we have day and night.', 's-daynight',
  { title: 'Day and night', lines: ['The sun lights our day.', 'At night we see the moon and stars.'], read: 'The sun lights our day. At night we see the moon and stars.' },
  { tag: 'Look', title: 'Why is it dark at night?', lines: ['Earth spins around once a day.', 'When our side faces away from the sun, it is night.'], read: 'Earth spins around once a day. When our side faces away from the sun, it is night.' },
  [
    mc('spc-daynight-q1', 'What gives us light in the day?', 'The sun', 'A lamp', 'The moon', 'The sun lights our day.', 'A lamp'),
    mc('spc-daynight-q2', 'When do we usually see stars?', 'At night', 'At noon', 'Only in a closet', 'Stars are easiest to see in the dark night sky.', 'At noon'),
    sortQ('spc-daynight-q3', 'Sort these into day and night.', ['Day', 'Night'], [['Sun high in the sky', 'Day'], ['Stars twinkling', 'Night'], ['Moon glowing', 'Night']], 'The sun is high in the day. Stars and the moon shine at night.'),
    labelQ('spc-daynight-q4', 'Drag the word to finish the sentence.', 'The sky is dark at ___.', 'night', 'noon', 'summer', 'The sky is dark at night when our side faces away from the sun.'),
    mc('spc-daynight-q5', 'Why is it night?', 'Our side of Earth faces away from the sun', 'The sun goes to sleep', 'The moon covers the sun', 'Earth spins, so at night our side faces away from the sun.', 'The sun goes to sleep'),
    orderQ('spc-daynight-q6', 'Put the steps in order for one day.', [['Morning comes with light'], ['The sun crosses the sky'], ['Night comes with darkness']], 'The day starts with morning light, the sun crosses the sky, and then night comes.'),
  ],
);

const SPC2 = sciLesson(
  SPC, 1, 'spc-sun', 'The Sun', 'Sun', 'Learn what the sun is and what it gives us.', 's-sun',
  { title: 'The sun', lines: ['The sun is a huge star.', 'It gives Earth light and heat.'], read: 'The sun is a huge star. It gives Earth light and heat.' },
  { tag: 'Remember', title: 'Never look straight at the sun', lines: ['The sun looks small because it is far away.', 'It is much bigger than Earth.'], read: 'The sun looks small because it is far away. It is much bigger than Earth.' },
  [
    mc('spc-sun-q1', 'What is the sun?', 'A huge star', 'A planet', 'A moon', 'The sun is a huge star. It makes its own light and heat.', 'A planet'),
    mc('spc-sun-q2', 'What does the sun give Earth?', 'Light and heat', 'Snow and ice', 'Only sound', 'The sun gives Earth light and heat.', 'Snow and ice'),
    labelQ('spc-sun-q3', 'Drag the word to finish the sentence.', 'The sun is a very big ___.', 'star', 'planet', 'rocket', 'The sun is a very big star.'),
    mc('spc-sun-q4', 'Is it safe to look straight at the sun?', 'No, it can hurt your eyes', 'Yes, for a long time', 'Yes, with no problem', 'Never look straight at the sun. It can hurt your eyes.', 'Yes, for a long time'),
    sortQ('spc-sun-q5', 'Sort into things the sun gives us and things it does not.', ['Sun gives us', 'Sun does not give us'], [['Light', 'Sun gives us'], ['Heat', 'Sun gives us'], ['Snow', 'Sun does not give us']], 'The sun gives us light and heat. It does not give us snow.'),
    mc('spc-sun-q6', 'Why does the sun look small?', 'It is very far away', 'It is really tiny', 'It is inside a box', 'The sun is far away in space, so it looks small to us.', 'It is really tiny'),
  ],
);

const SPC3 = sciLesson(
  SPC, 2, 'spc-moon', 'The Moon and Its Shapes', 'Moon', 'Look at how the moon changes shape.', 's-moon',
  { title: 'The moon and its shapes', lines: ['The moon goes around Earth.', 'It can look round, half or like a thin curve.'], read: 'The moon goes around Earth. It can look round, half or like a thin curve.' },
  { tag: 'Look', title: 'Moon shapes', lines: ['A full moon looks like a big circle.', 'A crescent moon looks like a banana.'], read: 'A full moon looks like a big circle. A crescent moon looks like a banana.' },
  [
    mc('spc-moon-q1', 'What goes around Earth?', 'The moon', 'The sun', 'The stars', 'The moon travels around Earth.', 'The sun'),
    mc('spc-moon-q2', 'What shape is a full moon?', 'A big circle', 'A square', 'A triangle', 'A full moon looks like a big round circle.', 'A square'),
    sortQ('spc-moon-q3', 'Sort the moon shapes by their names.', ['Full moon', 'Half moon', 'Crescent moon'], [['Big round circle', 'Full moon'], ['Half circle', 'Half moon'], ['Thin curved shape', 'Crescent moon']], 'A full moon is round, a half moon looks like half a circle, and a crescent moon is a thin curve.'),
    labelQ('spc-moon-q4', 'Drag the word to finish the sentence.', 'A ___ moon looks like a big round circle.', 'full', 'crescent', 'half', 'A full moon looks like a big round circle.'),
    mc('spc-moon-q5', 'Does the moon make its own light?', 'No, it reflects sunlight', 'Yes, it is a lamp', 'Yes, it is on fire', 'The moon reflects light from the sun.', 'Yes, it is a lamp'),
    mc('spc-moon-q6', 'When can you often see the moon?', 'At night', 'Only at noon', 'Only in a cave', 'You can often see the moon in the night sky.', 'Only at noon'),
  ],
);

const SPC4 = sciLesson(
  SPC, 3, 'spc-stars', 'Stars', 'Stars', 'Find out what stars are and why they look small.', 's-stars',
  { title: 'Stars', lines: ['Stars are huge balls of burning gas.', 'They look tiny because they are very far away.'], read: 'Stars are huge balls of burning gas. They look tiny because they are very far away.' },
  { tag: 'Look', title: 'Stars at night', lines: ['Stars make pictures in the sky.', 'The sun is our closest star.'], read: 'Stars make pictures in the sky. The sun is our closest star.' },
  [
    mc('spc-stars-q1', 'What is a star?', 'A huge ball of burning gas', 'A small lamp', 'A rock in the sea', 'A star is a huge, hot ball of burning gas.', 'A small lamp'),
    mc('spc-stars-q2', 'Why do stars look tiny?', 'They are very far away', 'They are tiny fireflies', 'They are painted dots', 'Stars are very far away, so they look tiny from Earth.', 'They are tiny fireflies'),
    labelQ('spc-stars-q3', 'Drag the word to finish the sentence.', 'The sun is our closest ___.', 'star', 'planet', 'moon', 'The sun is the closest star to Earth.'),
    mc('spc-stars-q4', 'When can you see many stars?', 'On a clear night', 'At noon on a sunny day', 'Inside a closed box', 'On a clear night the sky is dark, so you can see many stars.', 'At noon on a sunny day'),
    sortQ('spc-stars-q5', 'Sort these into things in the sky and things not in the sky.', ['In the sky', 'Not in the sky'], [['Stars', 'In the sky'], ['The sun', 'In the sky'], ['A fish', 'Not in the sky']], 'Stars and the sun are in the sky. A fish lives in water.', 'Not in the sky'),
    mc('spc-stars-q6', 'Are stars closer to us than the moon?', 'No, stars are much farther away', 'Yes, stars are very close', 'Yes, stars sit on the moon', 'Stars are much farther away from Earth than the moon.', 'Yes, stars are very close'),
  ],
);

const SPC5 = sciLesson(
  SPC, 4, 'spc-earth', 'Our Planet Earth', 'Earth', 'See what makes our home planet special.', 's-earth',
  { title: 'Our planet Earth', lines: ['Earth is the planet we live on.', 'It has land, water and air.'], read: 'Earth is the planet we live on. It has land, water and air.' },
  { tag: 'Look', title: 'Look at a globe', lines: ['Most of Earth is covered in water.', 'Plants and animals live on Earth.'], read: 'Most of Earth is covered in water. Plants and animals live on Earth.' },
  [
    mc('spc-earth-q1', 'What planet do we live on?', 'Earth', 'Mars', 'The moon', 'We live on planet Earth.', 'Mars'),
    mc('spc-earth-q2', 'What covers most of Earth?', 'Water', 'Sand', 'Ice cream', 'Most of Earth is covered in ocean water.', 'Sand'),
    sortQ('spc-earth-q3', 'Sort these into things on Earth and things not on Earth.', ['On Earth', 'Not on Earth'], [['Oceans', 'On Earth'], ['Trees', 'On Earth'], ['The moon', 'Not on Earth']], 'Oceans and trees are on Earth. The moon is in space.', 'Not on Earth'),
    labelQ('spc-earth-q4', 'Drag the word to finish the sentence.', 'Earth looks blue and ___ from space.', 'green', 'purple', 'black', 'From space Earth looks blue and green, with white clouds.'),
    mc('spc-earth-q5', 'What do plants and animals need on Earth?', 'Air and water', 'Only rocks', 'Only darkness', 'Plants and animals need air and water to live.', 'Only rocks'),
    mc('spc-earth-q6', 'What does Earth have that the moon does not?', 'Liquid water and air', 'Rocks', 'Dust', 'Earth has liquid water and air. The moon does not.', 'Rocks'),
  ],
);

const SPC6 = sciLesson(
  SPC, 5, 'spc-planets', 'A Look at Planets', 'Planets', 'Meet the planets that travel around our sun.', 's-planets',
  { title: 'A look at planets', lines: ['A planet travels around a star.', 'Eight planets go around our sun.', 'Planets do not make their own light.'], read: 'A planet travels around a star. Eight planets go around our sun. Planets do not make their own light.' },
  { tag: 'Look', title: 'Planet neighbours', lines: ['Mercury is closest to the sun.', 'Jupiter is the biggest planet.'], read: 'Mercury is closest to the sun. Jupiter is the biggest planet.' },
  [
    mc('spc-planets-q1', 'How many planets go around our sun?', 'Eight', 'Two', 'One hundred', 'There are eight planets in our solar system.', 'Two'),
    mc('spc-planets-q2', 'Which planet do we live on?', 'Earth', 'Venus', 'Neptune', 'We live on Earth.', 'Venus'),
    mc('spc-planets-q3', 'Which planet is closest to the sun?', 'Mercury', 'Saturn', 'Earth', 'Mercury is the closest planet to the sun.', 'Saturn'),
    labelQ('spc-planets-q4', 'Drag the word to finish the sentence.', 'A planet travels around a ___.', 'star', 'lamp', 'cloud', 'A planet travels around a star. Our planets travel around the sun.'),
    sortQ('spc-planets-q5', 'Sort these into planets and not planets.', ['Planet', 'Not a planet'], [['Earth', 'Planet'], ['Mars', 'Planet'], ['The moon', 'Not a planet']], 'Earth and Mars are planets. The moon is not a planet; it goes around Earth.', 'Not a planet'),
    mc('spc-planets-q6', 'Which is the biggest planet?', 'Jupiter', 'Mercury', 'Earth', 'Jupiter is the biggest planet in our solar system.', 'Mercury'),
  ],
);

const SPC7 = sciLesson(
  SPC, 6, 'spc-astronaut', 'What an Astronaut Does', 'Astronauts', 'Find out what astronauts wear and do in space.', 's-astronaut',
  { title: 'What an astronaut does', lines: ['Astronauts wear special suits in space.', 'They float because there is little gravity.', 'They study space and do science jobs.'], read: 'Astronauts wear special suits in space. They float because there is little gravity. They study space and do science jobs.' },
  { tag: 'Look', title: 'Life in space', lines: ['Astronauts eat special food and sleep strapped in.', 'They train hard before they fly.'], read: 'Astronauts eat special food and sleep strapped in. They train hard before they fly.' },
  [
    mc('spc-astronaut-q1', 'What does an astronaut wear in space?', 'A special space suit', 'A raincoat', 'A swim ring', 'Astronauts wear a special suit that gives them air and keeps them safe.', 'A raincoat'),
    mc('spc-astronaut-q2', 'Why do astronauts float in a spacecraft?', 'There is very little gravity', 'They are full of air', 'The spacecraft has no floor', 'In space there is very little gravity, so astronauts float.', 'They are full of air'),
    sortQ('spc-astronaut-q3', 'Sort these into astronaut jobs and not astronaut jobs.', ['Astronaut job', 'Not an astronaut job'], [['Flying a spacecraft', 'Astronaut job'], ['Studying stars', 'Astronaut job'], ['Baking bread at home', 'Not an astronaut job']], 'Astronauts fly spacecraft and study space. Baking bread at home is not an astronaut job.', 'Not an astronaut job'),
    labelQ('spc-astronaut-q4', 'Drag the word to finish the sentence.', 'Astronauts wear a special ___ in space.', 'suit', 'hat', 'shoe', 'Astronauts wear a special space suit in space.'),
    orderQ('spc-astronaut-q5', 'Put the steps in order for an astronaut trip.', [['Train hard on Earth'], ['Ride a rocket into space'], ['Do science jobs in space']], 'Astronauts train on Earth, ride a rocket into space, then do science jobs there.'),
    mc('spc-astronaut-q6', 'What do astronauts do in space?', 'They do science jobs and study space', 'They play on swings', 'They swim in a lake', 'Astronauts study space and do science jobs.', 'They play on swings'),
  ],
);

const SPC8 = sciLesson(
  SPC, 7, 'spc-clean', 'Keeping the Sky Clean', 'Clean Sky', 'Learn how to keep the air and sky clean.', 's-clean',
  { title: 'Keep the sky clean', lines: ['Smoke and litter make the air dirty.', 'Clean air helps us breathe and see the stars.'], read: 'Smoke and litter make the air dirty. Clean air helps us breathe and see the stars.' },
  { tag: 'Look', title: 'How to help', lines: ['Walk, cycle or share a ride.', 'Do not burn plastic or throw litter.'], read: 'Walk, cycle or share a ride. Do not burn plastic or throw litter.' },
  [
    mc('spc-clean-q1', 'What makes the air dirty?', 'Smoke from burning trash', 'Fresh rain', 'Trees growing', 'Smoke from burning trash makes the air dirty.', 'Fresh rain'),
    mc('spc-clean-q2', 'How can you help keep the air clean?', 'Walk or cycle', 'Burn plastic', 'Use more smoke', 'Walking or cycling makes less smoke, so it helps keep the air clean.', 'Burn plastic'),
    sortQ('spc-clean-q3', 'Sort these into things that help keep the sky clean and things that make it dirty.', ['Helps keep the sky clean', 'Makes the sky dirty'], [['Walking to school', 'Helps keep the sky clean'], ['Planting a tree', 'Helps keep the sky clean'], ['Burning rubbish', 'Makes the sky dirty']], 'Walking and planting trees help. Burning rubbish makes smoke that dirties the air.'),
    labelQ('spc-clean-q4', 'Drag the word to finish the sentence.', 'Smoke makes the air ___.', 'dirty', 'clean', 'cold', 'Smoke makes the air dirty.'),
    mc('spc-clean-q5', 'Where should rubbish go?', 'In a bin', 'On the grass', 'Into the river', 'Rubbish belongs in a bin, not on the ground or in water.', 'On the grass'),
    mc('spc-clean-q6', 'Why is clean air good?', 'It helps us breathe and see the sky', 'It makes stars disappear', 'It makes us need helmets', 'Clean air helps us breathe and lets us see the sky clearly.', 'It makes stars disappear'),
  ],
);

export const SPACE_LESSONS: ScienceLesson[] = [SPC1, SPC2, SPC3, SPC4, SPC5, SPC6, SPC7, SPC8];
