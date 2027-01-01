import {
  artLesson,
  labelQ,
  mc,
  orderQ,
  sortQ,
  type ArtLesson,
  type ArtStyle,
} from './art';

const CS: ArtStyle = { worldId: 'colours-shapes', icon: 'colours', color: '#E85A7A', colorDark: '#A82A48' };
const DP: ArtStyle = { worldId: 'drawing-painting', icon: 'drawing', color: '#E8A020', colorDark: '#9A6200' };
const CF: ArtStyle = { worldId: 'cut-fold-build', icon: 'build', color: '#C98A4A', colorDark: '#85521E' };

/* ------------------------------------------------------------------ */
/* 1. Colours and Shapes                                               */
/* ------------------------------------------------------------------ */

export const COLOUR_LESSONS: ArtLesson[] = [
  artLesson(
    CS, 0, 'cs-colours', 'Naming Colours', 'Naming Colours', 'Colours have names like red, blue and yellow.', 'csp-colours',
    { title: 'Colours have names', lines: ['We can name the colours we see.', 'Red, blue and yellow are colours.'], read: 'We can name the colours we see. Red, blue and yellow are colours.' },
    { tag: 'Look', title: 'Colours all around', lines: ['Grass is green and the sky is blue.', 'A banana is yellow.'], read: 'Grass is green and the sky is blue. A banana is yellow.' },
    [
      mc('cs-colours-q1', 'Which colour is the sun in the picture?', 'Yellow', 'Blue', 'Green', 'The sun is yellow.', 'Blue', 'csp-colours'),
      mc('cs-colours-q2', 'What colour is grass usually?', 'Green', 'Purple', 'Pink', 'Grass is usually green.', 'Purple'),
      labelQ('cs-colours-q3', 'Tap or drag the word to finish the sentence.', 'The sky on a clear day is ___.', 'blue', 'red', 'green', 'The sky on a clear day is blue.'),
      sortQ('cs-colours-q4', 'Sort each thing by its usual colour.', ['Red or yellow', 'Blue or green'], [['A ripe tomato', 'Red or yellow'], ['A lemon', 'Red or yellow'], ['The sea', 'Blue or green']], 'A tomato is red and a lemon is yellow. The sea is blue.'),
      mc('cs-colours-q5', 'Which one is a colour name?', 'Orange', 'Chair', 'Window', 'Orange is a colour name.', 'Chair'),
      mc('cs-colours-q6', 'Which colour is a ripe banana?', 'Yellow', 'Black', 'Blue', 'A ripe banana is yellow.', 'Black'),
    ],
  ),
  artLesson(
    CS, 1, 'cs-mix', 'Mixing Two Colours', 'Mixing Colours', 'Mixing some colours makes a new colour.', 'csp-mix',
    { title: 'Two colours make a new one', lines: ['Mix red and yellow to get orange.', 'Mix blue and yellow to get green.'], read: 'Mix red and yellow to get orange. Mix blue and yellow to get green.' },
    { tag: 'Look', title: 'Try it with paint', lines: ['Put a little of each colour on a palette.', 'Stir them together and look at the new colour.'], read: 'Put a little of each colour on a palette. Stir them together and look at the new colour.' },
    [
      mc('cs-mix-q1', 'What colour do red and yellow make?', 'Orange', 'Purple', 'Black', 'Red and yellow make orange.', 'Purple', 'csp-mix'),
      mc('cs-mix-q2', 'What colour do blue and yellow make?', 'Green', 'Red', 'Brown', 'Blue and yellow make green.', 'Red'),
      labelQ('cs-mix-q3', 'Tap or drag the word to finish the sentence.', 'Red and yellow make ___.', 'orange', 'green', 'blue', 'Red and yellow make orange.'),
      sortQ('cs-mix-q4', 'Sort each mix by the new colour.', ['Makes green', 'Makes purple'], [['Blue and yellow', 'Makes green'], ['Red and blue', 'Makes purple']], 'Blue and yellow make green. Red and blue make purple.'),
      mc('cs-mix-q5', 'What colour do red and blue make?', 'Purple', 'Yellow', 'White', 'Red and blue make purple.', 'Yellow'),
      mc('cs-mix-q6', 'What do we need to mix paint?', 'Two colours and a brush', 'A pillow', 'A shoe', 'We need two colours and a brush to mix paint.', 'A pillow'),
    ],
  ),
  artLesson(
    CS, 2, 'cs-warmcool', 'Warm and Cool', 'Warm and Cool', 'Warm colours feel like sun and fire. Cool colours feel like water and ice.', 'csp-warmcool',
    { title: 'Warm and cool colours', lines: ['Red, orange and yellow are warm colours.', 'Blue, green and purple are cool colours.'], read: 'Red, orange and yellow are warm colours. Blue, green and purple are cool colours.' },
    { tag: 'Look', title: 'How they feel', lines: ['A warm painting can feel cosy.', 'A cool painting can feel calm and fresh.'], read: 'A warm painting can feel cosy. A cool painting can feel calm and fresh.' },
    [
      mc('cs-warmcool-q1', 'Which one is a warm colour?', 'Red', 'Blue', 'Green', 'Red is a warm colour.', 'Blue', 'csp-warmcool'),
      mc('cs-warmcool-q2', 'Which one is a cool colour?', 'Blue', 'Orange', 'Yellow', 'Blue is a cool colour.', 'Orange'),
      sortQ('cs-warmcool-q3', 'Sort each colour as warm or cool.', ['Warm', 'Cool'], [['Red', 'Warm'], ['Yellow', 'Warm'], ['Blue', 'Cool']], 'Red and yellow are warm. Blue is cool.'),
      labelQ('cs-warmcool-q4', 'Tap or drag the word to finish the sentence.', 'Blue and green are ___ colours.', 'cool', 'warm', 'loud', 'Blue and green are cool colours.'),
      mc('cs-warmcool-q5', 'Warm colours remind us of what?', 'The sun and fire', 'Ice and snow', 'A cold river', 'Warm colours remind us of the sun and fire.', 'A cold river'),
      mc('cs-warmcool-q6', 'Which group has only cool colours?', 'Blue, green, purple', 'Red, orange, yellow', 'Red, blue, orange', 'Blue, green and purple are all cool colours.', 'Red, orange, yellow'),
    ],
  ),
  artLesson(
    CS, 3, 'cs-bigsmall', 'Big and Small Shapes', 'Big and Small', 'Shapes can be big or small. Size is about how much space a shape takes.', 'csp-bigsmall',
    { title: 'Big and small shapes', lines: ['A big shape takes up more space.', 'A small shape takes up less space.'], read: 'A big shape takes up more space. A small shape takes up less space.' },
    { tag: 'Look', title: 'Compare the sizes', lines: ['Compare two shapes side by side.', 'The one that takes more room is bigger.'], read: 'Compare two shapes side by side. The one that takes more room is bigger.' },
    [
      mc('cs-bigsmall-q1', 'Which shape takes up more space?', 'A big circle', 'A small circle', 'A tiny dot', 'A big circle takes up more space than a small one.', 'A tiny dot', 'csp-bigsmall'),
      labelQ('cs-bigsmall-q2', 'Tap or drag the word to finish the sentence.', 'A small shape takes up ___ space.', 'less', 'more', 'all', 'A small shape takes up less space.'),
      sortQ('cs-bigsmall-q3', 'Sort each shape by size.', ['Big', 'Small'], [['A huge sun', 'Big'], ['A large house', 'Big'], ['A tiny bead', 'Small']], 'A huge sun and a large house are big. A tiny bead is small.'),
      mc('cs-bigsmall-q4', 'What do we compare to tell if a shape is big?', 'How much space it takes', 'Its favourite food', 'Its name', 'We compare how much space a shape takes.', 'Its favourite food'),
      mc('cs-bigsmall-q5', 'Which one is small?', 'A crumb', 'A bus', 'A tree', 'A crumb is small.', 'A bus'),
      mc('cs-bigsmall-q6', 'Can a big shape fit inside a small shape?', 'No, it is too big', 'Yes, always', 'Only at night', 'A big shape cannot fit inside a smaller shape.', 'Yes, always'),
    ],
  ),
  artLesson(
    CS, 4, 'cs-circles', 'Circles, Squares, Triangles', 'Circles, Squares, Triangles', 'A circle is round. A square has four equal sides. A triangle has three sides.', 'csp-circles',
    { title: 'Meet three shapes', lines: ['A circle is round with no corners.', 'A square has four straight sides.', 'A triangle has three straight sides.'], read: 'A circle is round with no corners. A square has four straight sides. A triangle has three straight sides.' },
    { tag: 'Look', title: 'Count the sides', lines: ['A circle has zero straight sides.', 'A square has four sides and four corners.', 'A triangle has three sides and three corners.'], read: 'A circle has zero straight sides. A square has four sides and four corners. A triangle has three sides and three corners.' },
    [
      mc('cs-circles-q1', 'Which shape is round with no corners?', 'A circle', 'A square', 'A triangle', 'A circle is round and has no corners.', 'A square', 'csp-circles'),
      mc('cs-circles-q2', 'How many sides does a triangle have?', 'Three', 'Four', 'Five', 'A triangle has three sides.', 'Four'),
      labelQ('cs-circles-q3', 'Tap or drag the word to finish the sentence.', 'A shape with four equal sides is a ___.', 'square', 'circle', 'triangle', 'A square has four equal sides.'),
      sortQ('cs-circles-q4', 'Sort each shape by its sides.', ['Three sides', 'Four sides'], [['Triangle', 'Three sides'], ['Square', 'Four sides']], 'A triangle has three sides. A square has four sides.'),
      mc('cs-circles-q5', 'How many corners does a square have?', 'Four', 'Three', 'Zero', 'A square has four corners.', 'Zero'),
      mc('cs-circles-q6', 'Which shape has zero straight sides?', 'A circle', 'A square', 'A triangle', 'A circle has zero straight sides.', 'A square'),
    ],
  ),
  artLesson(
    CS, 5, 'cs-patterns', 'Patterns', 'Patterns', 'A pattern repeats in a regular order.', 'csp-patterns',
    { title: 'Patterns repeat', lines: ['A pattern repeats again and again.', 'You can make a pattern with colours or shapes.'], read: 'A pattern repeats again and again. You can make a pattern with colours or shapes.' },
    { tag: 'Look', title: 'Spot the repeat', lines: ['Red, blue, red, blue is a pattern.', 'Circle, square, circle, square is a pattern too.'], read: 'Red, blue, red, blue is a pattern. Circle, square, circle, square is a pattern too.' },
    [
      mc('cs-patterns-q1', 'What does a pattern do?', 'It repeats in order', 'It disappears', 'It only happens once', 'A pattern repeats in a regular order.', 'It only happens once', 'csp-patterns'),
      orderQ('cs-patterns-q2', 'Tap the colours in the right order to finish red, blue, red, ...', [['Red'], ['Blue'], ['Red']], 'The pattern repeats red then blue.'),
      labelQ('cs-patterns-q3', 'Tap or drag the word to finish the sentence.', 'A pattern repeats again and ___.', 'again', 'never', 'once', 'A pattern repeats again and again.'),
      mc('cs-patterns-q4', 'What comes next: circle, square, circle, ...?', 'Square', 'Circle', 'Triangle', 'The pattern is circle then square, so square comes next.', 'Triangle'),
      sortQ('cs-patterns-q5', 'Sort by pattern or not a pattern.', ['Repeats in order', 'Does not repeat'], [['Red, blue, red, blue', 'Repeats in order'], ['Circle, square, circle, square', 'Repeats in order'], ['Red, red, frog, shoe', 'Does not repeat']], 'A pattern repeats in order. A mixed-up line does not.'),
      mc('cs-patterns-q6', 'Which pattern uses shapes?', 'Circle, square, circle, square', 'One red dot', 'A blue sky', 'Circle, square, circle, square is a shape pattern.', 'One red dot'),
    ],
  ),
  artLesson(
    CS, 6, 'cs-drawshapes', 'Drawing with Shapes', 'Drawing with Shapes', 'You can use shapes to draw things.', 'csp-drawshapes',
    { title: 'Shapes build pictures', lines: ['A house can start with a square.', 'A tree can start with a circle.'], read: 'A house can start with a square. A tree can start with a circle.' },
    { tag: 'Look', title: 'Put shapes together', lines: ['A triangle can be a roof.', 'A circle can be a sun or a face.'], read: 'A triangle can be a roof. A circle can be a sun or a face.' },
    [
      mc('cs-drawshapes-q1', 'Which shape can be a roof?', 'A triangle', 'A circle', 'A star', 'A triangle can be a roof.', 'A circle', 'csp-drawshapes'),
      labelQ('cs-drawshapes-q2', 'Tap or drag the word to finish the sentence.', 'A house can start with a ___.', 'square', 'circle', 'triangle', 'A house can start with a square.'),
      mc('cs-drawshapes-q3', 'What can a circle be in a drawing?', 'A sun or a face', 'A roof', 'A door corner', 'A circle can be a sun or a face.', 'A roof'),
      orderQ('cs-drawshapes-q4', 'Put the steps to draw a simple house in order.', [['Draw a square for the house'], ['Draw a triangle on top for the roof'], ['Add a door and windows']], 'Draw a square, add a triangle roof, then add a door and windows.'),
      sortQ('cs-drawshapes-q5', 'Sort each part by the shape it can use.', ['Square', 'Circle'], [['House body', 'Square'], ['Sun', 'Circle']], 'A house body can be a square. A sun can be a circle.'),
      mc('cs-drawshapes-q6', 'Which shape can be a window?', 'A square', 'A triangle', 'A line', 'A square can be a window.', 'A line'),
    ],
  ),
  artLesson(
    CS, 7, 'cs-around', 'Shapes Around Us', 'Shapes Around Us', 'Shapes are all around us in everyday things.', 'csp-around',
    { title: 'Find shapes near you', lines: ['A clock can be a circle.', 'A book can be a rectangle.'], read: 'A clock can be a circle. A book can be a rectangle.' },
    { tag: 'Look', title: 'Look at things', lines: ['A slice of pizza looks like a triangle.', 'A tile can be a square.'], read: 'A slice of pizza looks like a triangle. A tile can be a square.' },
    [
      mc('cs-around-q1', 'Which everyday thing is usually round?', 'A clock', 'A book', 'A door', 'A clock is usually round like a circle.', 'A door', 'csp-around'),
      labelQ('cs-around-q2', 'Tap or drag the word to finish the sentence.', 'A book is often shaped like a ___.', 'rectangle', 'circle', 'triangle', 'A book is often shaped like a rectangle.'),
      sortQ('cs-around-q3', 'Sort each thing by its shape.', ['Circle', 'Triangle or square'], [['A round clock', 'Circle'], ['A wheel', 'Circle'], ['A slice of pizza', 'Triangle or square']], 'A clock and a wheel are round. A slice of pizza is like a triangle.'),
      mc('cs-around-q4', 'What shape is a slice of pizza like?', 'A triangle', 'A circle', 'A square', 'A slice of pizza is like a triangle.', 'A circle'),
      mc('cs-around-q5', 'Where can you find shapes?', 'All around you', 'Only in books', 'Only at night', 'You can find shapes all around you.', 'Only at night'),
      mc('cs-around-q6', 'Which one is a rectangle?', 'A door', 'A ball', 'A wheel', 'A door is often a rectangle.', 'A ball'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 2. Drawing and Painting                                             */
/* ------------------------------------------------------------------ */

export const DRAWING_LESSONS: ArtLesson[] = [
  artLesson(
    DP, 0, 'dp-lines', 'Lines That Make Things', 'Lines That Make Things', 'Lines can be straight, curved or wiggly. Lines help us draw things.', 'dpp-lines',
    { title: 'Lines make shapes', lines: ['A line can be straight or curved.', 'Lines can join to make shapes.'], read: 'A line can be straight or curved. Lines can join to make shapes.' },
    { tag: 'Look', title: 'Different lines', lines: ['A wiggly line looks like a wave.', 'A straight line looks like a road.'], read: 'A wiggly line looks like a wave. A straight line looks like a road.' },
    [
      mc('dp-lines-q1', 'Which line looks like a wave?', 'A wiggly line', 'A straight line', 'A dot', 'A wiggly line looks like a wave.', 'A dot', 'dpp-lines'),
      labelQ('dp-lines-q2', 'Tap or drag the word to finish the sentence.', 'A line can be straight or ___.', 'curved', 'square', 'loud', 'A line can be straight or curved.'),
      mc('dp-lines-q3', 'What can lines do?', 'Make shapes', 'Make food', 'Make rain', 'Lines can join to make shapes.', 'Make food'),
      sortQ('dp-lines-q4', 'Sort each line by its kind.', ['Straight', 'Curved'], [['A road line', 'Straight'], ['A wave line', 'Curved'], ['A round hill line', 'Curved']], 'A road line is straight. A wave and a hill line are curved.'),
      mc('dp-lines-q5', 'Which line is curved?', 'A circle edge', 'A ruler edge', 'A square side', 'The edge of a circle is curved.', 'A ruler edge'),
      mc('dp-lines-q6', 'What do we draw lines with?', 'A pencil or brush', 'A spoon', 'A pillow', 'We draw lines with a pencil or brush.', 'A spoon'),
    ],
  ),
  artLesson(
    DP, 1, 'dp-face', 'Drawing a Face', 'Drawing a Face', 'A face has eyes, a nose and a mouth.', 'dpp-face',
    { title: 'A face has parts', lines: ['A face has two eyes.', 'It has a nose and a mouth.'], read: 'A face has two eyes. It has a nose and a mouth.' },
    { tag: 'Look', title: 'Start with an oval', lines: ['Draw an oval for the head.', 'Add eyes, a nose and a mouth.'], read: 'Draw an oval for the head. Add eyes, a nose and a mouth.' },
    [
      mc('dp-face-q1', 'How many eyes are on a face?', 'Two', 'One', 'Five', 'A face has two eyes.', 'Five', 'dpp-face'),
      labelQ('dp-face-q2', 'Tap or drag the word to finish the sentence.', 'We smell with our ___.', 'nose', 'elbow', 'shoe', 'We smell with our nose.'),
      mc('dp-face-q3', 'What shape can we start a face with?', 'An oval', 'A triangle', 'A straight line', 'We can start a face with an oval.', 'A straight line'),
      orderQ('dp-face-q4', 'Put the steps to draw a face in order.', [['Draw an oval for the head'], ['Add two eyes'], ['Add a nose and a mouth']], 'Draw the head, add the eyes, then add the nose and mouth.'),
      mc('dp-face-q5', 'Which part is for hearing?', 'Ears', 'Eyes', 'Mouth', 'We hear with our ears.', 'Eyes'),
      sortQ('dp-face-q6', 'Sort each face part by what it does.', ['See or hear', 'Smell or eat'], [['Eyes', 'See or hear'], ['Ears', 'See or hear'], ['Mouth', 'Smell or eat']], 'Eyes see and ears hear. The mouth is for eating and talking.'),
    ],
  ),
  artLesson(
    DP, 2, 'dp-house', 'Drawing a House', 'Drawing a House', 'A house is made from simple shapes.', 'dpp-house',
    { title: 'Draw a house with shapes', lines: ['Use a square for the house.', 'Use a triangle for the roof.'], read: 'Use a square for the house. Use a triangle for the roof.' },
    { tag: 'Look', title: 'Add the details', lines: ['Add a door and windows.', 'Add a chimney and some smoke.'], read: 'Add a door and windows. Add a chimney and some smoke.' },
    [
      mc('dp-house-q1', 'Which shape is good for a roof?', 'A triangle', 'A circle', 'A star', 'A triangle is good for a roof.', 'A circle', 'dpp-house'),
      labelQ('dp-house-q2', 'Tap or drag the word to finish the sentence.', 'We draw a ___ on the house so people can go in.', 'door', 'roof', 'sun', 'We draw a door on the house.'),
      mc('dp-house-q3', 'What shape can be the body of a house?', 'A square', 'A circle', 'A line', 'A square can be the body of a house.', 'A circle'),
      orderQ('dp-house-q4', 'Put the steps to draw a house in order.', [['Draw the square body'], ['Draw the triangle roof'], ['Add a door and windows']], 'Draw the body, add the roof, then add a door and windows.'),
      mc('dp-house-q5', 'What goes on top of some houses?', 'A chimney', 'A wheel', 'A handle', 'Some houses have a chimney on top.', 'A wheel'),
      sortQ('dp-house-q6', 'Sort each house part by its shape.', ['Square or rectangle', 'Triangle'], [['Window', 'Square or rectangle'], ['Wall', 'Square or rectangle'], ['Roof', 'Triangle']], 'Windows and walls are square or rectangular. A roof is a triangle.'),
    ],
  ),
  artLesson(
    DP, 3, 'dp-animal', 'Drawing an Animal', 'Drawing an Animal', 'You can draw an animal from simple shapes.', 'dpp-animal',
    { title: 'Animals from shapes', lines: ['Use a circle for the body.', 'Use smaller circles for the head and legs.'], read: 'Use a circle for the body. Use smaller circles for the head and legs.' },
    { tag: 'Look', title: 'Add the details', lines: ['Add eyes and a nose.', 'Add ears and a tail.'], read: 'Add eyes and a nose. Add ears and a tail.' },
    [
      mc('dp-animal-q1', 'Which shape can be an animal body?', 'A circle', 'A straight line', 'A square corner', 'A circle can be an animal body.', 'A straight line', 'dpp-animal'),
      labelQ('dp-animal-q2', 'Tap or drag the word to finish the sentence.', 'A dog has a ___ at the end of its body.', 'tail', 'leaf', 'wheel', 'A dog has a tail at the end of its body.'),
      mc('dp-animal-q3', 'What can we add to make an animal face?', 'Eyes and a nose', 'A roof', 'A door', 'Add eyes and a nose to make an animal face.', 'A roof'),
      orderQ('dp-animal-q4', 'Put the steps to draw a cat in order.', [['Draw a circle for the body'], ['Add a smaller circle for the head'], ['Add ears, eyes and a tail']], 'Draw the body, add the head, then add ears, eyes and a tail.'),
      mc('dp-animal-q5', 'Which animal has long ears?', 'A rabbit', 'A fish', 'A snake', 'A rabbit has long ears.', 'A fish'),
      sortQ('dp-animal-q6', 'Sort each animal by where it lives.', ['Pet at home', 'In water'], [['A cat', 'Pet at home'], ['A dog', 'Pet at home'], ['A fish', 'In water']], 'A cat and a dog are pets at home. A fish lives in water.'),
    ],
  ),
  artLesson(
    DP, 4, 'dp-brush', 'Brush Strokes', 'Brush Strokes', 'A brush can make thick lines and thin lines.', 'dpp-brush',
    { title: 'Thick and thin lines', lines: ['A thin brush makes thin lines.', 'A thick brush makes thick lines.'], read: 'A thin brush makes thin lines. A thick brush makes thick lines.' },
    { tag: 'Look', title: 'Stroke gently', lines: ['Dip the brush in paint.', 'Pull it slowly across the paper.'], read: 'Dip the brush in paint. Pull it slowly across the paper.' },
    [
      mc('dp-brush-q1', 'Which brush makes thick lines?', 'A thick brush', 'A thin brush', 'A pencil', 'A thick brush makes thick lines.', 'A thin brush', 'dpp-brush'),
      labelQ('dp-brush-q2', 'Tap or drag the word to finish the sentence.', 'A thin brush makes ___ lines.', 'thin', 'wide', 'heavy', 'A thin brush makes thin lines.'),
      mc('dp-brush-q3', 'What do we dip the brush in?', 'Paint', 'Sand', 'Rice', 'We dip the brush in paint.', 'Sand'),
      sortQ('dp-brush-q4', 'Sort each line by the brush that makes it.', ['Thin line', 'Thick line'], [['A small dot line', 'Thin line'], ['A wide stripe', 'Thick line']], 'A thin brush makes a small line. A thick brush makes a wide stripe.'),
      mc('dp-brush-q5', 'How do we make a smooth stroke?', 'Pull the brush slowly', 'Shake the brush fast', 'Throw paint at the page', 'Pull the brush slowly to make a smooth stroke.', 'Throw paint at the page'),
      mc('dp-brush-q6', 'What should we do after painting?', 'Wash the brush', 'Put it in our pocket', 'Eat the paint', 'Wash the brush after painting.', 'Eat the paint'),
    ],
  ),
  artLesson(
    DP, 5, 'dp-fill', 'Filling the Page', 'Filling the Page', 'An artist can fill the whole page with a picture.', 'dpp-fill',
    { title: 'Use the whole page', lines: ['Draw big so your picture fills the page.', 'Fill the background with colours or shapes.'], read: 'Draw big so your picture fills the page. Fill the background with colours or shapes.' },
    { tag: 'Look', title: 'Plan the space', lines: ['Put the main thing in the middle.', 'Add smaller things around it.'], read: 'Put the main thing in the middle. Add smaller things around it.' },
    [
      mc('dp-fill-q1', 'What does filling the page mean?', 'Using the whole page for your picture', 'Drawing only in one tiny corner', 'Leaving the page empty', 'Filling the page means using the whole page for your picture.', 'Leaving the page empty', 'dpp-fill'),
      labelQ('dp-fill-q2', 'Tap or drag the word to finish the sentence.', 'Draw big so your picture fills the ___.', 'page', 'cup', 'hand', 'Draw big so your picture fills the page.'),
      mc('dp-fill-q3', 'Where can the main thing go?', 'In the middle', 'Off the page', 'In your shoe', 'Put the main thing in the middle of the page.', 'Off the page'),
      orderQ('dp-fill-q4', 'Put the steps to fill a page in order.', [['Choose the main thing'], ['Draw it big in the middle'], ['Add background and colour']], 'Choose the main thing, draw it big in the middle, then add background and colour.'),
      mc('dp-fill-q5', 'What can fill the background?', 'Colours or shapes', 'Only white space', 'Nothing at all', 'Colours or shapes can fill the background.', 'Nothing at all'),
      mc('dp-fill-q6', 'Why draw big?', 'It makes the picture easy to see', 'It makes the paper smaller', 'It uses less paint', 'Drawing big makes the picture easy to see.', 'It uses less paint'),
    ],
  ),
  artLesson(
    DP, 6, 'dp-story', 'A Picture Tells a Story', 'A Picture Tells a Story', 'A picture can show what is happening in a story.', 'dpp-story',
    { title: 'Pictures tell stories', lines: ['A picture can show people and places.', 'It can show what they are doing.'], read: 'A picture can show people and places. It can show what they are doing.' },
    { tag: 'Look', title: 'Who, where, what', lines: ['Who is in the picture?', 'Where are they? What are they doing?'], read: 'Who is in the picture? Where are they? What are they doing?' },
    [
      mc('dp-story-q1', 'What can a picture show?', 'What is happening', 'Only the weather', 'Only numbers', 'A picture can show what is happening.', 'Only numbers', 'dpp-story'),
      labelQ('dp-story-q2', 'Tap or drag the word to finish the sentence.', 'A picture can tell a ___.', 'story', 'number', 'rule', 'A picture can tell a story.'),
      mc('dp-story-q3', 'What question helps you plan a picture story?', 'Who is in it?', 'How many socks?', 'What is the time?', 'Who is in it helps you plan a picture story.', 'How many socks?'),
      sortQ('dp-story-q4', 'Sort each part by picture story.', ['Who or where', 'What they do'], [['A child', 'Who or where'], ['A park', 'Who or where'], ['Kicking a ball', 'What they do']], 'A child and a park tell who and where. Kicking a ball tells what they do.'),
      orderQ('dp-story-q5', 'Put a picture story in order.', [['Draw who is in the picture'], ['Draw where they are'], ['Draw what they are doing']], 'Draw who, then where, then what they are doing.'),
      mc('dp-story-q6', 'Which picture tells a story?', 'A child flying a kite in the park', 'A plain blue square', 'A single dot', 'A child flying a kite in the park tells a story.', 'A single dot'),
    ],
  ),
  artLesson(
    DP, 7, 'dp-sign', 'Signing Your Work', 'Signing Your Work', 'Artists sign their work with their name.', 'dpp-sign',
    { title: 'Put your name on it', lines: ['Artists sign their pictures.', 'A signature shows who made it.'], read: 'Artists sign their pictures. A signature shows who made it.' },
    { tag: 'Look', title: 'Where to sign', lines: ['Sign in a corner of your picture.', 'Write your name neatly.'], read: 'Sign in a corner of your picture. Write your name neatly.' },
    [
      mc('dp-sign-q1', 'What do artists put on their work?', 'Their name', 'Their lunch', 'A password', 'Artists put their name on their work.', 'A password', 'dpp-sign'),
      labelQ('dp-sign-q2', 'Tap or drag the word to finish the sentence.', 'A ___ shows who made the picture.', 'signature', 'window', 'shadow', 'A signature shows who made the picture.'),
      mc('dp-sign-q3', 'Where is a good place to sign?', 'In a corner', 'Over the whole picture', 'On the back of your hand', 'Sign in a corner of your picture.', 'Over the whole picture'),
      orderQ('dp-sign-q4', 'Put the steps to finish a picture in order.', [['Finish your drawing'], ['Add colour'], ['Sign your name in a corner']], 'Finish your drawing, add colour, then sign your name in a corner.'),
      mc('dp-sign-q5', 'Why is a signature useful?', 'It shows who made the picture', 'It makes the picture wet', 'It hides the picture', 'A signature shows who made the picture.', 'It hides the picture'),
      mc('dp-sign-q6', 'What should you write?', 'Your own name', 'Someone else\'s name', 'A random word', 'Write your own name to sign your work.', 'Someone else\'s name'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 3. Cut, Fold and Build                                              */
/* ------------------------------------------------------------------ */

export const CRAFT_LESSONS: ArtLesson[] = [
  artLesson(
    CF, 0, 'cf-scissors', 'Scissors Safety', 'Scissors Safety', 'Scissors cut paper. We use them safely.', 'cfp-scissors',
    { title: 'Use scissors safely', lines: ['Hold scissors by the handles.', 'Point the blades away from people.'], read: 'Hold scissors by the handles. Point the blades away from people.' },
    { tag: 'Look', title: 'Cut carefully', lines: ['Sit at the table to cut.', 'Ask a grown-up for help.'], read: 'Sit at the table to cut. Ask a grown-up for help.' },
    [
      mc('cf-scissors-q1', 'How do we hold scissors?', 'By the handles', 'By the sharp blades', 'By the tip', 'Hold scissors by the handles.', 'By the sharp blades', 'cfp-scissors'),
      labelQ('cf-scissors-q2', 'Tap or drag the word to finish the sentence.', 'Point scissors away from ___.', 'people', 'paper', 'tables', 'Point scissors away from people.'),
      sortQ('cf-scissors-q3', 'Sort by safe or unsafe with scissors.', ['Safe', 'Unsafe'], [['Sitting at a table', 'Safe'], ['Walking with scissors', 'Unsafe'], ['Pointing blades down at your work', 'Safe']], 'Sit at the table and point blades down. Do not walk with scissors.'),
      mc('cf-scissors-q4', 'Who should you ask for help with scissors?', 'A grown-up', 'A pet', 'Nobody', 'Ask a grown-up for help with scissors.', 'A pet'),
      orderQ('cf-scissors-q5', 'Put cutting paper in order.', [['Pick up the scissors by the handles'], ['Hold the paper with one hand'], ['Cut slowly along the line']], 'Hold the scissors safely, hold the paper, then cut slowly.'),
      mc('cf-scissors-q6', 'What do scissors cut?', 'Paper', 'Water', 'Air', 'Scissors cut paper.', 'Water'),
    ],
  ),
  artLesson(
    CF, 1, 'cf-fold', 'Folding Paper', 'Folding Paper', 'A fold makes a crease in paper.', 'cfp-fold',
    { title: 'Fold along a line', lines: ['Lay the paper flat.', 'Match the corners and press the fold.'], read: 'Lay the paper flat. Match the corners and press the fold.' },
    { tag: 'Look', title: 'Make a neat crease', lines: ['Press the fold with your fingers.', 'A neat crease helps things stand.'], read: 'Press the fold with your fingers. A neat crease helps things stand.' },
    [
      mc('cf-fold-q1', 'What does folding paper make?', 'A crease', 'A hole', 'Paint', 'Folding paper makes a crease.', 'A hole', 'cfp-fold'),
      labelQ('cf-fold-q2', 'Tap or drag the word to finish the sentence.', 'Press the ___ with your fingers.', 'fold', 'paint', 'glue', 'Press the fold with your fingers.'),
      mc('cf-fold-q3', 'What should match before you fold?', 'The corners', 'The colours', 'The shadows', 'Match the corners before you fold.', 'The shadows'),
      orderQ('cf-fold-q4', 'Put the steps to fold paper in order.', [['Lay the paper flat'], ['Bring two corners together'], ['Press the fold']], 'Lay the paper flat, match corners, then press the fold.'),
      mc('cf-fold-q5', 'Why press the fold?', 'To make it stay neat', 'To make it wet', 'To make it loud', 'Press the fold to make it stay neat.', 'To make it wet'),
      sortQ('cf-fold-q6', 'Sort by folded or not folded.', ['Folded', 'Not folded'], [['A paper hat', 'Folded'], ['A paper boat', 'Folded'], ['A flat sheet', 'Not folded']], 'A paper hat and boat are folded. A flat sheet is not folded.'),
    ],
  ),
  artLesson(
    CF, 2, 'cf-boat', 'A Paper Boat', 'A Paper Boat', 'A paper boat is made by folding paper.', 'cfp-boat',
    { title: 'Fold a paper boat', lines: ['Start with a square or rectangle of paper.', 'Fold it in half, then fold the corners.'], read: 'Start with a square or rectangle of paper. Fold it in half, then fold the corners.' },
    { tag: 'Look', title: 'Make the boat shape', lines: ['Open the bottom to make a boat.', 'Press the sides so it stands.'], read: 'Open the bottom to make a boat. Press the sides so it stands.' },
    [
      mc('cf-boat-q1', 'What do we use to make a paper boat?', 'Paper and folds', 'Wood and nails', 'Water and soap', 'A paper boat is made with paper and folds.', 'Wood and nails', 'cfp-boat'),
      labelQ('cf-boat-q2', 'Tap or drag the word to finish the sentence.', 'A paper boat floats on ___.', 'water', 'sand', 'grass', 'A paper boat floats on water.'),
      orderQ('cf-boat-q3', 'Put the steps to make a paper boat in order.', [['Fold the paper in half'], ['Fold the corners down'], ['Open the bottom into a boat']], 'Fold in half, fold the corners, then open the bottom into a boat.'),
      mc('cf-boat-q4', 'What might make a paper boat sink?', 'Water soaking the paper', 'A light breeze', 'A dry table', 'Water can soak the paper and make it sink.', 'A dry table'),
      sortQ('cf-boat-q5', 'Sort by floats or sinks.', ['Floats', 'Sinks'], [['A paper boat', 'Floats'], ['A dry leaf', 'Floats'], ['A metal spoon', 'Sinks']], 'A paper boat and a dry leaf float. A metal spoon sinks.'),
      mc('cf-boat-q6', 'What should you do after making a paper boat?', 'Try it in water with an adult', 'Throw it at someone', 'Eat it', 'Try your boat in water with an adult.', 'Throw it at someone'),
    ],
  ),
  artLesson(
    CF, 3, 'cf-hat', 'A Paper Hat', 'A Paper Hat', 'A paper hat is easy to fold.', 'cfp-hat',
    { title: 'Fold a paper hat', lines: ['Fold a square of paper in half.', 'Fold the top corners to the middle.'], read: 'Fold a square of paper in half. Fold the top corners to the middle.' },
    { tag: 'Look', title: 'Finish the hat', lines: ['Fold the bottom flaps up.', 'Open the hat and wear it.'], read: 'Fold the bottom flaps up. Open the hat and wear it.' },
    [
      mc('cf-hat-q1', 'How do we start a paper hat?', 'Fold the paper in half', 'Cut it into tiny bits', 'Paint it black', 'Start by folding the paper in half.', 'Cut it into tiny bits', 'cfp-hat'),
      labelQ('cf-hat-q2', 'Tap or drag the word to finish the sentence.', 'A paper hat goes on your ___.', 'head', 'foot', 'book', 'A paper hat goes on your head.'),
      orderQ('cf-hat-q3', 'Put the steps to make a paper hat in order.', [['Fold the paper in half'], ['Fold the top corners to the middle'], ['Fold the bottom flaps up']], 'Fold in half, fold the corners, then fold the bottom flaps up.'),
      mc('cf-hat-q4', 'What do we do with the bottom flaps?', 'Fold them up', 'Tear them off', 'Paint them wet', 'Fold the bottom flaps up to finish the brim.', 'Tear them off'),
      sortQ('cf-hat-q5', 'Sort by paper craft or not.', ['Paper craft', 'Not paper craft'], [['Paper hat', 'Paper craft'], ['Paper boat', 'Paper craft'], ['A stone', 'Not paper craft']], 'A paper hat and boat are paper crafts. A stone is not.'),
      mc('cf-hat-q6', 'What paper shape works well for a hat?', 'A square', 'A tiny dot', 'A long rope', 'A square of paper works well for a hat.', 'A tiny dot'),
    ],
  ),
  artLesson(
    CF, 4, 'cf-collage', 'Collage from Scraps', 'Collage from Scraps', 'A collage is a picture made from small pieces of paper and other scraps.', 'cfp-collage',
    { title: 'Make a collage', lines: ['Cut or tear small pieces of paper.', 'Glue them onto a page to make a picture.'], read: 'Cut or tear small pieces of paper. Glue them onto a page to make a picture.' },
    { tag: 'Look', title: 'Use old scraps', lines: ['Use scrap paper, cloth or leaves.', 'Arrange them before you glue.'], read: 'Use scrap paper, cloth or leaves. Arrange them before you glue.' },
    [
      mc('cf-collage-q1', 'What is a collage?', 'A picture made from small pieces', 'A kind of sandwich', 'A single straight line', 'A collage is a picture made from small pieces.', 'A single straight line', 'cfp-collage'),
      labelQ('cf-collage-q2', 'Tap or drag the word to finish the sentence.', 'We ___ the pieces onto the page.', 'glue', 'wash', 'eat', 'We glue the pieces onto the page.'),
      sortQ('cf-collage-q3', 'Sort by collage material or not.', ['Collage material', 'Not collage material'], [['Scrap paper', 'Collage material'], ['Dry leaves', 'Collage material'], ['A glass cup', 'Not collage material']], 'Scrap paper and dry leaves can go in a collage. A glass cup is not safe to glue.'),
      orderQ('cf-collage-q4', 'Put making a collage in order.', [['Choose your scraps'], ['Arrange them on the page'], ['Glue them down']], 'Choose scraps, arrange them, then glue them down.'),
      mc('cf-collage-q5', 'Why arrange pieces before gluing?', 'To plan the picture', 'To make the glue dry', 'To cut the page', 'Arrange pieces first to plan the picture.', 'To cut the page'),
      mc('cf-collage-q6', 'What can we use for a collage?', 'Old paper scraps', 'Only brand new toys', 'Water', 'Old paper scraps are good for a collage.', 'Only brand new toys'),
    ],
  ),
  artLesson(
    CF, 5, 'cf-join', 'Tape and Glue', 'Tape and Glue', 'Tape and glue join things together.', 'cfp-join',
    { title: 'Join things together', lines: ['Glue sticks paper to paper.', 'Tape holds paper or card in place.'], read: 'Glue sticks paper to paper. Tape holds paper or card in place.' },
    { tag: 'Look', title: 'Use a little', lines: ['Use only a little glue.', 'Press the pieces together and wait.'], read: 'Use only a little glue. Press the pieces together and wait.' },
    [
      mc('cf-join-q1', 'What does glue do?', 'Joins things together', 'Cuts paper', 'Makes paper wet forever', 'Glue joins things together.', 'Cuts paper', 'cfp-join'),
      labelQ('cf-join-q2', 'Tap or drag the word to finish the sentence.', 'Use ___ to join two pieces of paper.', 'glue', 'sand', 'water', 'Use glue to join two pieces of paper.'),
      mc('cf-join-q3', 'How much glue should you use?', 'A little', 'The whole bottle', 'None at all', 'Use only a little glue.', 'The whole bottle'),
      sortQ('cf-join-q4', 'Sort by what joins things.', ['Joins things', 'Does not join'], [['Glue', 'Joins things'], ['Tape', 'Joins things'], ['A crayon', 'Does not join']], 'Glue and tape join things. A crayon does not.'),
      mc('cf-join-q5', 'What should you do after gluing?', 'Press and wait for it to dry', 'Pull it apart', 'Wash it in water', 'Press the pieces and wait for the glue to dry.', 'Pull it apart'),
      mc('cf-join-q6', 'Where should you put tape?', 'Over the join between the pieces', 'On your face', 'On the floor', 'Put tape over the join between the pieces.', 'On your face'),
    ],
  ),
  artLesson(
    CF, 6, 'cf-boxes', 'Building with Boxes', 'Building with Boxes', 'Boxes can be stacked and joined to make models.', 'cfp-boxes',
    { title: 'Build with boxes', lines: ['Use empty boxes to build.', 'Stack big boxes on the bottom.'], read: 'Use empty boxes to build. Stack big boxes on the bottom.' },
    { tag: 'Look', title: 'Make it strong', lines: ['Put bigger boxes at the bottom.', 'Tape the boxes so they stay together.'], read: 'Put bigger boxes at the bottom. Tape the boxes so they stay together.' },
    [
      mc('cf-boxes-q1', 'Which boxes should go on the bottom of a tower?', 'Big boxes', 'Tiny boxes', 'No boxes', 'Big boxes go on the bottom to make a tower strong.', 'Tiny boxes', 'cfp-boxes'),
      labelQ('cf-boxes-q2', 'Tap or drag the word to finish the sentence.', 'We can ___ boxes to make a model.', 'stack', 'drink', 'wear', 'We can stack boxes to make a model.'),
      mc('cf-boxes-q3', 'What can hold boxes together?', 'Tape or glue', 'Water', 'Leaves', 'Tape or glue can hold boxes together.', 'Water'),
      orderQ('cf-boxes-q4', 'Put building a box tower in order.', [['Pick the boxes'], ['Put big boxes on the bottom'], ['Stack smaller boxes on top']], 'Pick boxes, put big ones on the bottom, then stack smaller ones on top.'),
      sortQ('cf-boxes-q5', 'Sort by big box or small box.', ['Big box', 'Small box'], [['A shoe box', 'Small box'], ['A moving box', 'Big box']], 'A shoe box is small. A moving box is big.'),
      mc('cf-boxes-q6', 'What should you do before using a box?', 'Ask a grown-up', 'Jump on it', 'Fill it with water', 'Ask a grown-up before using a box for a model.', 'Fill it with water'),
    ],
  ),
  artLesson(
    CF, 7, 'cf-clean', 'Cleaning Up', 'Cleaning Up', 'Clean up your art table when you finish.', 'cfp-clean',
    { title: 'Tidy after art', lines: ['Put lids back on glue and paint.', 'Put scraps in the bin.'], read: 'Put lids back on glue and paint. Put scraps in the bin.' },
    { tag: 'Look', title: 'Leave it ready', lines: ['Wipe the table with a cloth.', 'Wash your hands when you are done.'], read: 'Wipe the table with a cloth. Wash your hands when you are done.' },
    [
      mc('cf-clean-q1', 'Where do paper scraps go?', 'In the bin', 'On the floor', 'In your pocket', 'Paper scraps go in the bin.', 'On the floor', 'cfp-clean'),
      labelQ('cf-clean-q2', 'Tap or drag the word to finish the sentence.', 'Wipe the table with a ___.', 'cloth', 'spoon', 'shoe', 'Wipe the table with a cloth.'),
      orderQ('cf-clean-q3', 'Put cleaning up in order.', [['Put lids on glue and paint'], ['Put scraps in the bin'], ['Wipe the table and wash your hands']], 'Put lids on, bin the scraps, wipe the table and wash your hands.'),
      sortQ('cf-clean-q4', 'Sort by tidy or messy.', ['Tidy', 'Messy'], [['Lids on glue', 'Tidy'], ['Scraps in the bin', 'Tidy'], ['Paint spilled on the floor', 'Messy']], 'Lids on and scraps binned are tidy. Spilled paint is messy.'),
      mc('cf-clean-q5', 'What should you do after using glue?', 'Put the lid back on', 'Leave it open', 'Throw it away', 'Put the lid back on the glue so it does not dry out.', 'Leave it open'),
      mc('cf-clean-q6', 'Why clean up?', 'To keep the table ready for next time', 'To make more mess', 'To hide art', 'Clean up to keep the table ready for next time.', 'To make more mess'),
    ],
  ),
];

