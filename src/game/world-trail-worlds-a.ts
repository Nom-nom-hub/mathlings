import {
  labelQ,
  mc,
  orderQ,
  sortQ,
  trailLesson,
  type TrailStyle,
  type TrailLesson,
} from './world-trail';

const ST: TrailStyle = { worldId: 'our-street', icon: 'street', color: '#E87A3E', colorDark: '#A84A12' };
const MP: TrailStyle = { worldId: 'maps-compass', icon: 'maps', color: '#3E8FB8', colorDark: '#1A5A78' };
const LW: TrailStyle = { worldId: 'land-water', icon: 'land', color: '#2FA56A', colorDark: '#136B42' };

/* ------------------------------------------------------------------ */
/* 1. Our Street                                                       */
/* ------------------------------------------------------------------ */

export const STREET_LESSONS: TrailLesson[] = [
  trailLesson(
    ST, 0, 'st-home', 'Home', 'Home', 'A home is a place where people live.', 'stp-home',
    { title: 'A home is where we live', lines: ['A home is a safe place to live.', 'Families rest and eat at home.'], read: 'A home is a safe place to live. Families rest and eat at home.' },
    { tag: 'Look', title: 'Homes on our street', lines: ['Homes can be houses or flats.', 'They have doors and windows.'], read: 'Homes can be houses or flats. They have doors and windows.' },
    [
      mc('st-home-q1', 'What is a home?', 'A place where you live', 'A shop to buy food', 'A road for cars', 'A home is a place where people live.', 'A road for cars', 'stp-home'),
      labelQ('st-home-q2', 'Tap or drag the word to finish the sentence.', 'People live in a ___.', 'home', 'shop', 'park', 'People live in a home.'),
      mc('st-home-q3', 'Which room is for sleeping?', 'The bedroom', 'The kitchen', 'The garden', 'We sleep in a bedroom.', 'The garden'),
      sortQ('st-home-q4', 'Sort each place by home or not home.', ['Home', 'Not home'], [['Your house', 'Home'], ['Your flat', 'Home'], ['The park', 'Not home']], 'A house and a flat are homes. A park is not a home.'),
      mc('st-home-q5', 'Who lives in a home?', 'A family', 'Only trees', 'Only cars', 'A family lives in a home.', 'Only cars'),
      mc('st-home-q6', 'What do people do at home?', 'Rest and eat', 'Drive buses', 'Sell shoes', 'People rest and eat at home.', 'Sell shoes'),
    ],
  ),
  trailLesson(
    ST, 1, 'st-school', 'School', 'School', 'School is a place where children learn.', 'stp-school',
    { title: 'We learn at school', lines: ['Children go to school to learn.', 'Teachers help us read and write.'], read: 'Children go to school to learn. Teachers help us read and write.' },
    { tag: 'Look', title: 'A school day', lines: ['We learn in a classroom.', 'We play outside at break time.'], read: 'We learn in a classroom. We play outside at break time.' },
    [
      mc('st-school-q1', 'What do we do at school?', 'Learn and make friends', 'Sleep all day', 'Sell cars', 'At school we learn and make friends.', 'Sell cars', 'stp-school'),
      orderQ('st-school-q2', 'Put a school day in order.', [['Arrive at school'], ['Learn in class'], ['Go home']], 'We arrive, learn in class, then go home.'),
      mc('st-school-q3', 'Who helps us learn at school?', 'A teacher', 'A baker', 'A bus driver', 'A teacher helps us learn.', 'A baker'),
      labelQ('st-school-q4', 'Tap or drag the word to finish the sentence.', 'We learn to read and ___ at school.', 'write', 'cook', 'drive', 'We learn to read and write at school.'),
      mc('st-school-q5', 'Where do children play at school?', 'The playground', 'The kitchen', 'The car park', 'Children play on the playground.', 'The kitchen'),
      sortQ('st-school-q6', 'Sort each thing by where it happens at school.', ['Classroom', 'Playground'], [['Read a book', 'Classroom'], ['Do sums', 'Classroom'], ['Kick a ball', 'Playground']], 'We read and do sums in the classroom. We kick a ball on the playground.'),
    ],
  ),
  trailLesson(
    ST, 2, 'st-shops', 'Shops', 'Shops', 'Shops sell things that people need.', 'stp-shops',
    { title: 'We buy things at shops', lines: ['Shops sell food and other things.', 'People pay money for what they buy.'], read: 'Shops sell food and other things. People pay money for what they buy.' },
    { tag: 'Look', title: 'On the high street', lines: ['A bakery sells bread.', 'A bookshop sells books.'], read: 'A bakery sells bread. A bookshop sells books.' },
    [
      mc('st-shops-q1', 'Why do we go to a shop?', 'To buy things', 'To sleep', 'To swim', 'We go to a shop to buy things.', 'To swim', 'stp-shops'),
      sortQ('st-shops-q2', 'Sort each shop by what it sells.', ['Food', 'Books'], [['Bakery', 'Food'], ['Market', 'Food'], ['Bookshop', 'Books']], 'A bakery and a market sell food. A bookshop sells books.'),
      mc('st-shops-q3', 'What do we use to pay in a shop?', 'Money', 'A pillow', 'A shoe', 'We use money to pay in a shop.', 'A pillow'),
      labelQ('st-shops-q4', 'Tap or drag the word to finish the sentence.', 'We pay for things at the ___.', 'shop', 'park', 'river', 'We pay for things at the shop.'),
      orderQ('st-shops-q5', 'Put a shopping trip in order.', [['Make a list'], ['Pick the things'], ['Pay at the till']], 'We make a list, pick the things, then pay at the till.'),
      mc('st-shops-q6', 'Which shop sells bread?', 'The bakery', 'The library', 'The park', 'The bakery sells bread.', 'The library'),
    ],
  ),
  trailLesson(
    ST, 3, 'st-park', 'Park', 'Park', 'A park is a place to play and rest.', 'stp-park',
    { title: 'A park is for everyone', lines: ['A park has grass and trees.', 'People play and rest there.'], read: 'A park has grass and trees. People play and rest there.' },
    { tag: 'Look', title: 'In the park', lines: ['Swings and slides are for play.', 'Bins help keep the park clean.'], read: 'Swings and slides are for play. Bins help keep the park clean.' },
    [
      mc('st-park-q1', 'What is a park?', 'A place to play and rest', 'A place to buy shoes', 'A place to sleep', 'A park is a place to play and rest.', 'A place to sleep', 'stp-park'),
      labelQ('st-park-q2', 'Tap or drag the word to finish the sentence.', 'We play on the ___ in the park.', 'swings', 'oven', 'desk', 'We play on the swings in the park.'),
      sortQ('st-park-q3', 'Sort each thing by park or not park.', ['In the park', 'Not in a park'], [['Swings', 'In the park'], ['Trees', 'In the park'], ['A shop till', 'Not in a park']], 'Swings and trees are in a park. A shop till is not in a park.'),
      mc('st-park-q4', 'What should we do with litter in the park?', 'Put it in the bin', 'Leave it on the grass', 'Throw it in the pond', 'Put litter in the bin to keep the park clean.', 'Throw it in the pond'),
      mc('st-park-q5', 'What can you see in a park?', 'Trees and flowers', 'Cars inside shops', 'Snow all year', 'A park has trees and flowers.', 'Cars inside shops'),
      orderQ('st-park-q6', 'Put a park visit in order.', [['Walk to the park'], ['Play on the swings'], ['Walk home']], 'We walk to the park, play, then walk home.'),
    ],
  ),
  trailLesson(
    ST, 4, 'st-find', 'Finding Your Way', 'Find Your Way', 'Maps and signs help you find your way.', 'stp-find',
    { title: 'Know the way', lines: ['A map shows where places are.', 'Street signs help you find your way.'], read: 'A map shows where places are. Street signs help you find your way.' },
    { tag: 'Look', title: 'Ask for help safely', lines: ['If you are lost, ask a trusted adult.', 'Stay in a safe, well-lit place.'], read: 'If you are lost, ask a trusted adult. Stay in a safe, well-lit place.' },
    [
      mc('st-find-q1', 'What helps you find your way?', 'A map', 'A pillow', 'A sock', 'A map helps you find your way.', 'A pillow', 'stp-find'),
      orderQ('st-find-q2', 'Put directions in order to find a shop.', [['Start at home'], ['Walk to the corner'], ['Look for the shop sign']], 'Start at home, walk to the corner, then look for the shop sign.'),
      mc('st-find-q3', 'What should you know before you walk somewhere?', 'The way', 'A song', 'A game', 'Know the way before you walk somewhere.', 'A game'),
      labelQ('st-find-q4', 'Tap or drag the word to finish the sentence.', 'A ___ helps you find your way.', 'map', 'cake', 'shoe', 'A map helps you find your way.'),
      mc('st-find-q5', 'What should you do if you are lost?', 'Ask a trusted adult', 'Run into the road', 'Hide quietly', 'Ask a trusted adult if you are lost.', 'Run into the road'),
      sortQ('st-find-q6', 'Sort each thing by whether it helps you find your way.', ['Helps', 'Does not help'], [['Street signs', 'Helps'], ['A map', 'Helps'], ['A pillow', 'Does not help']], 'Street signs and a map help you find your way. A pillow does not.'),
    ],
  ),
  trailLesson(
    ST, 5, 'st-lr', 'Left and Right', 'Left and Right', 'Left and right help us give directions.', 'stp-lr',
    { title: 'Left and right', lines: ['Your left hand is on your left side.', 'Your right hand is on your right side.'], read: 'Your left hand is on your left side. Your right hand is on your right side.' },
    { tag: 'Look', title: 'Turn left or right', lines: ['Turn left to go one way.', 'Turn right to go the other way.'], read: 'Turn left to go one way. Turn right to go the other way.' },
    [
      mc('st-lr-q1', 'Where is your left hand?', 'On your left side', 'On your right side', 'On your head', 'Your left hand is on your left side.', 'On your right side', 'stp-lr'),
      labelQ('st-lr-q2', 'Tap or drag the word to finish the sentence.', 'Your left hand is on your ___ side.', 'left', 'right', 'back', 'Your left hand is on your left side.'),
      mc('st-lr-q3', 'Which one is a direction?', 'Left', 'Banana', 'Blue', 'Left is a direction.', 'Banana'),
      orderQ('st-lr-q4', 'Put the walk steps in order.', [['Turn left at the corner'], ['Walk ten steps'], ['Turn right at the tree']], 'Turn left at the corner, walk ten steps, then turn right at the tree.'),
      mc('st-lr-q5', 'What is the opposite of left?', 'Right', 'Up', 'Green', 'Right is the opposite of left.', 'Up'),
      sortQ('st-lr-q6', 'Sort by left and right.', ['Left', 'Right'], [['Left hand', 'Left'], ['Right foot', 'Right'], ['Right hand', 'Right']], 'A left hand is on the left. A right foot and right hand are on the right.'),
    ],
  ),
  trailLesson(
    ST, 6, 'st-near', 'Near and Far', 'Near and Far', 'Near means close and far means a long way away.', 'stp-near',
    { title: 'Near and far', lines: ['Near means close to you.', 'Far means a long way away.'], read: 'Near means close to you. Far means a long way away.' },
    { tag: 'Look', title: 'Close or far?', lines: ['Your nose is near your face.', 'The moon is far from Earth.'], read: 'Your nose is near your face. The moon is far from Earth.' },
    [
      mc('st-near-q1', 'What does near mean?', 'Close to you', 'Far away', 'Under water', 'Near means close to you.', 'Far away', 'stp-near'),
      labelQ('st-near-q2', 'Tap or drag the word to finish the sentence.', 'The school is ___ to my home, so I walk there.', 'near', 'far', 'over', 'The school is near to my home.'),
      mc('st-near-q3', 'Which one is far from Earth?', 'The moon', 'Your hand', 'Your shoe', 'The moon is far from Earth.', 'Your hand'),
      sortQ('st-near-q4', 'Sort each thing by near or far.', ['Near', 'Far'], [['Your nose', 'Near'], ['Your chair', 'Near'], ['The moon', 'Far']], 'Your nose and chair are near. The moon is far.'),
      mc('st-near-q5', 'Which word means the opposite of near?', 'Far', 'Big', 'Wet', 'Far means the opposite of near.', 'Big'),
      mc('st-near-q6', 'What can you say about two places that are close?', 'They are near each other', 'They are far apart', 'They are under the sea', 'Two places that are close are near each other.', 'They are far apart'),
    ],
  ),
  trailLesson(
    ST, 7, 'st-road', 'Road Safety', 'Road Safety', 'Road safety keeps us safe when we walk near cars.', 'stp-road',
    { title: 'Stay safe by the road', lines: ['Hold a grown-up hand near the road.', 'Look and listen before you cross.'], read: 'Hold a grown-up hand near the road. Look and listen before you cross.' },
    { tag: 'Look', title: 'Cross safely', lines: ['Use a zebra crossing or a crossing light.', 'Stop, look both ways and listen.'], read: 'Use a zebra crossing or a crossing light. Stop, look both ways and listen.' },
    [
      mc('st-road-q1', 'What must you do before you cross the road?', 'Stop and look both ways', 'Run straight out', 'Close your eyes', 'Stop and look both ways before you cross.', 'Close your eyes', 'stp-road'),
      orderQ('st-road-q2', 'Put crossing the road in order.', [['Stop at the kerb'], ['Look and listen both ways'], ['Walk across safely']], 'Stop at the kerb, look and listen both ways, then walk across safely.'),
      mc('st-road-q3', 'Who should you hold hands with near a road?', 'A grown-up', 'A stranger', 'Nobody', 'Hold a grown-up hand near a road.', 'A stranger'),
      labelQ('st-road-q4', 'Tap or drag the word to finish the sentence.', 'A ___ lets people cross the road safely.', 'crossing', 'shop', 'bed', 'A crossing lets people cross the road safely.'),
      mc('st-road-q5', 'What should you do while crossing the road?', 'Walk and keep looking', 'Play a game', 'Stop in the middle', 'Walk and keep looking while you cross.', 'Play a game'),
      sortQ('st-road-q6', 'Sort by safe or unsafe near the road.', ['Safe', 'Unsafe'], [['Holding a grown-up hand', 'Safe'], ['Running into the road', 'Unsafe'], ['Stopping at the kerb', 'Safe']], 'Hold a hand and stop at the kerb. Never run into the road.'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 2. Maps and Compass                                                 */
/* ------------------------------------------------------------------ */

export const MAPS_LESSONS: TrailLesson[] = [
  trailLesson(
    MP, 0, 'mp-map', 'What Is a Map?', 'What Is a Map?', 'A map is a drawing of a place from above.', 'mpp-map',
    { title: 'A map shows a place', lines: ['A map is a drawing of a place.', 'It shows the place from above.'], read: 'A map is a drawing of a place. It shows the place from above.' },
    { tag: 'Look', title: 'What maps show', lines: ['Maps show roads, rivers and buildings.', 'They help us see where things are.'], read: 'Maps show roads, rivers and buildings. They help us see where things are.' },
    [
      mc('mp-map-q1', 'What is a map?', 'A drawing of a place from above', 'A list of foods', 'A kind of song', 'A map is a drawing of a place from above.', 'A kind of song', 'mpp-map'),
      labelQ('mp-map-q2', 'Tap or drag the word to finish the sentence.', 'A map shows a place from ___.', 'above', 'below', 'under', 'A map shows a place from above.'),
      mc('mp-map-q3', 'What can a map show?', 'Roads and rivers', 'Only food', 'Only faces', 'A map can show roads and rivers.', 'Only faces'),
      sortQ('mp-map-q4', 'Sort by what a map can show.', ['Map can show', 'Map cannot show'], [['Roads', 'Map can show'], ['Rivers', 'Map can show'], ['A smell', 'Map cannot show']], 'A map can show roads and rivers. It cannot show a smell.'),
      mc('mp-map-q5', 'Why do people use maps?', 'To find places', 'To cook soup', 'To wash hands', 'People use maps to find places.', 'To cook soup'),
      orderQ('mp-map-q6', 'Put the map steps in order.', [['Look at the map'], ['Find your start'], ['Follow the path']], 'Look at the map, find your start, then follow the path.'),
    ],
  ),
  trailLesson(
    MP, 1, 'mp-key', 'A Simple Key', 'A Map Key', 'A map key explains what the symbols mean.', 'mpp-key',
    { title: 'A key explains symbols', lines: ['A map key is a small list.', 'It tells you what each symbol means.'], read: 'A map key is a small list. It tells you what each symbol means.' },
    { tag: 'Look', title: 'Symbols on a map', lines: ['A blue line may show a river.', 'A grey path may show a road.'], read: 'A blue line may show a river. A grey path may show a road.' },
    [
      mc('mp-key-q1', 'What is a key on a map?', 'A small list that explains symbols', 'A metal key for a door', 'A kind of song', 'A map key explains what symbols mean.', 'A metal key for a door', 'mpp-key'),
      labelQ('mp-key-q2', 'Tap or drag the word to finish the sentence.', 'A map key tells what each ___ means.', 'symbol', 'window', 'sound', 'A map key tells what each symbol means.'),
      mc('mp-key-q3', 'What might a blue area on a map show?', 'Water', 'Sand', 'Fire', 'A blue area on a map may show water.', 'Fire'),
      sortQ('mp-key-q4', 'Sort each symbol by what it may show.', ['Water', 'Path'], [['Blue lake', 'Water'], ['Blue river', 'Water'], ['Grey road', 'Path']], 'Blue lakes and rivers show water. A grey road shows a path.'),
      mc('mp-key-q5', 'Why use symbols on a map?', 'To show places simply', 'To make it heavier', 'To hide the roads', 'Symbols show places simply.', 'To make it heavier'),
      mc('mp-key-q6', 'On a map key, a tree symbol may mean...', 'A park or a tree', 'A shop', 'A river', 'A tree symbol may mean a park or a tree.', 'A shop'),
    ],
  ),
  trailLesson(
    MP, 2, 'mp-compass', 'North South East West', 'Compass Directions', 'A compass shows the four main directions.', 'mpp-compass',
    { title: 'A compass shows directions', lines: ['A compass has a needle that points north.', 'The four main directions are north, south, east and west.'], read: 'A compass has a needle that points north. The four main directions are north, south, east and west.' },
    { tag: 'Look', title: 'Four directions', lines: ['North is opposite south.', 'East is opposite west.'], read: 'North is opposite south. East is opposite west.' },
    [
      mc('mp-compass-q1', 'Which tool shows directions?', 'A compass', 'A spoon', 'A lamp', 'A compass shows directions.', 'A spoon', 'mpp-compass'),
      labelQ('mp-compass-q2', 'Tap or drag the word to finish the sentence.', 'A compass helps you find ___.', 'directions', 'colours', 'dinner', 'A compass helps you find directions.'),
      mc('mp-compass-q3', 'Which are the four main directions?', 'North, south, east, west', 'Red, blue, green, yellow', 'One, two, three, four', 'The four main directions are north, south, east and west.', 'Red, blue, green, yellow'),
      sortQ('mp-compass-q4', 'Sort the directions.', ['North or south', 'East or west'], [['North', 'North or south'], ['South', 'North or south'], ['East', 'East or west']], 'North and south are one pair. East and west are the other pair.'),
      orderQ('mp-compass-q5', 'Put the compass directions in order clockwise from north.', [['North'], ['East'], ['South'], ['West']], 'Clockwise from north: north, east, south, west.'),
      mc('mp-compass-q6', 'Which direction is opposite north?', 'South', 'East', 'West', 'South is opposite north.', 'East'),
    ],
  ),
  trailLesson(
    MP, 3, 'mp-treasure', 'Treasure-Map Hunt', 'Treasure Hunt', 'A treasure map shows a path to a hidden spot.', 'mpp-treasure',
    { title: 'Follow the treasure map', lines: ['A treasure map shows a path.', 'Clues help you find the hidden spot.'], read: 'A treasure map shows a path. Clues help you find the hidden spot.' },
    { tag: 'Look', title: 'X marks the spot', lines: ['A big X shows where to dig.', 'Follow the path step by step.'], read: 'A big X shows where to dig. Follow the path step by step.' },
    [
      mc('mp-treasure-q1', 'What does a treasure map show?', 'A path to a hidden spot', 'A shopping list', 'A bedtime story', 'A treasure map shows a path to a hidden spot.', 'A shopping list', 'mpp-treasure'),
      orderQ('mp-treasure-q2', 'Follow the treasure map in order.', [['Start at the big tree'], ['Walk past the pond'], ['Dig by the red rock']], 'Start at the big tree, walk past the pond, then dig by the red rock.'),
      labelQ('mp-treasure-q3', 'Tap or drag the word to finish the sentence.', 'X marks the ___ on a treasure map.', 'spot', 'shop', 'river', 'X marks the spot on a treasure map.'),
      mc('mp-treasure-q4', 'What do you need to follow a treasure map?', 'The map and clues', 'A blanket', 'A guitar', 'You need the map and clues to follow a treasure map.', 'A guitar'),
      sortQ('mp-treasure-q5', 'Sort by what helps on a treasure hunt.', ['Helps', 'Does not help'], [['A map', 'Helps'], ['A compass', 'Helps'], ['A pillow', 'Does not help']], 'A map and a compass help on a treasure hunt. A pillow does not.'),
      mc('mp-treasure-q6', 'What should you do at the X?', 'Look for the treasure', 'Go to sleep', 'Jump in the sea', 'At the X, look for the treasure.', 'Go to sleep'),
    ],
  ),
  trailLesson(
    MP, 4, 'mp-landmark', 'Landmarks', 'Landmarks', 'A landmark is a well-known place that helps you find your way.', 'mpp-landmark',
    { title: 'Landmarks help us', lines: ['A landmark is a well-known place.', 'People use landmarks to find their way.'], read: 'A landmark is a well-known place. People use landmarks to find their way.' },
    { tag: 'Look', title: 'Spot the landmark', lines: ['A tall tower is a landmark.', 'A famous bridge is a landmark too.'], read: 'A tall tower is a landmark. A famous bridge is a landmark too.' },
    [
      mc('mp-landmark-q1', 'What is a landmark?', 'A well-known place people use to find their way', 'A small stone in your shoe', 'A kind of soup', 'A landmark is a well-known place that helps you find your way.', 'A kind of soup', 'mpp-landmark'),
      labelQ('mp-landmark-q2', 'Tap or drag the word to finish the sentence.', 'A big tower can be a ___.', 'landmark', 'snack', 'pillow', 'A big tower can be a landmark.'),
      mc('mp-landmark-q3', 'Which one is a landmark in a town?', 'A clock tower', 'A spoon', 'A cloud', 'A clock tower can be a landmark in a town.', 'A spoon'),
      sortQ('mp-landmark-q4', 'Sort by landmark or not a landmark.', ['Landmark', 'Not a landmark'], [['A tall statue', 'Landmark'], ['A famous bridge', 'Landmark'], ['A pencil', 'Not a landmark']], 'A tall statue and a famous bridge are landmarks. A pencil is not.'),
      mc('mp-landmark-q5', 'Why are landmarks useful?', 'They help you know where you are', 'They taste good', 'They keep you warm', 'Landmarks help you know where you are.', 'They taste good'),
      mc('mp-landmark-q6', 'Which question can a landmark help answer?', 'Where am I?', 'What is 2 + 2?', 'What is for lunch?', 'A landmark can help answer: Where am I?', 'What is for lunch?'),
    ],
  ),
  trailLesson(
    MP, 5, 'mp-room', 'Drawing Your Room', 'Your Room Map', 'You can draw a map of your room from above.', 'mpp-room',
    { title: 'A map of your room', lines: ['A room map shows where things are.', 'It shows the room from above.'], read: 'A room map shows where things are. It shows the room from above.' },
    { tag: 'Look', title: 'Draw the walls', lines: ['Start with the walls of the room.', 'Then add the door and furniture.'], read: 'Start with the walls of the room. Then add the door and furniture.' },
    [
      mc('mp-room-q1', 'When you draw a map of your room, what do you draw?', 'Where things are from above', 'Your favourite food', 'A story', 'A room map shows where things are from above.', 'Your favourite food', 'mpp-room'),
      sortQ('mp-room-q2', 'Sort by where it is in a bedroom.', ['Bed', 'Door'], [['Pillow', 'Bed'], ['Blanket', 'Bed'], ['Front door', 'Door']], 'A pillow and blanket are on the bed. The front door is on the wall.'),
      labelQ('mp-room-q3', 'Tap or drag the word to finish the sentence.', 'A room map shows where the ___ is.', 'furniture', 'weather', 'river', 'A room map shows where the furniture is.'),
      mc('mp-room-q4', 'What helps people read your room map?', 'A title and labels', 'A secret code', 'No labels at all', 'A title and labels help people read your room map.', 'No labels at all'),
      orderQ('mp-room-q5', 'Put the steps to draw a room map in order.', [['Draw the walls'], ['Add the door'], ['Draw the bed and table']], 'Draw the walls, add the door, then draw the bed and table.'),
      mc('mp-room-q6', 'What does a dot on your room map show?', 'A thing in the room', 'The sky', 'The sea', 'A dot shows a thing in the room.', 'The sky'),
    ],
  ),
  trailLesson(
    MP, 6, 'mp-school', 'A Map of the School', 'School Map', 'A school map shows where rooms and paths are.', 'mpp-school',
    { title: 'Find your way at school', lines: ['A school map shows rooms and paths.', 'It helps you find your classroom.'], read: 'A school map shows rooms and paths. It helps you find your classroom.' },
    { tag: 'Look', title: 'Inside and outside', lines: ['The library is inside the school.', 'The playground is outside.'], read: 'The library is inside the school. The playground is outside.' },
    [
      mc('mp-school-q1', 'What does a school map show?', 'Where rooms and paths are', 'What is for dinner', 'The weather', 'A school map shows where rooms and paths are.', 'The weather', 'mpp-school'),
      labelQ('mp-school-q2', 'Tap or drag the word to finish the sentence.', 'A school map helps you find your ___.', 'classroom', 'garden', 'river', 'A school map helps you find your classroom.'),
      sortQ('mp-school-q3', 'Sort by where it is at school.', ['Inside', 'Outside'], [['Library', 'Inside'], ['Classroom', 'Inside'], ['Playground', 'Outside']], 'The library and classroom are inside. The playground is outside.'),
      mc('mp-school-q4', 'Where would you find the school office on a map?', 'Near the entrance', 'In the sky', 'Under the sea', 'The school office is near the entrance.', 'Under the sea'),
      orderQ('mp-school-q5', 'Put the steps to find a room in school in order.', [['Look at the school map'], ['Find your room'], ['Walk along the path']], 'Look at the school map, find your room, then walk along the path.'),
      mc('mp-school-q6', 'Why is a school map useful on the first day?', 'It helps you find your room', 'It makes lunch', 'It stops rain', 'A school map helps you find your room on the first day.', 'It stops rain'),
    ],
  ),
  trailLesson(
    MP, 7, 'mp-help', 'How Maps Help', 'How Maps Help', 'Maps help us find places and plan trips.', 'mpp-help',
    { title: 'Maps help us every day', lines: ['Maps help us find new places.', 'Maps help us plan a safe way to go.'], read: 'Maps help us find new places. Maps help us plan a safe way to go.' },
    { tag: 'Look', title: 'Before a trip', lines: ['Check the map before you go.', 'Ask an adult if the map is hard to read.'], read: 'Check the map before you go. Ask an adult if the map is hard to read.' },
    [
      mc('mp-help-q1', 'How can a map help you?', 'It helps you plan a way to go', 'It makes you taller', 'It cooks food', 'A map helps you plan a way to go.', 'It makes you taller', 'mpp-help'),
      labelQ('mp-help-q2', 'Tap or drag the word to finish the sentence.', 'Maps help us ___ places.', 'find', 'lose', 'hide', 'Maps help us find places.'),
      mc('mp-help-q3', 'What should you do if a map is hard to read?', 'Ask an adult or read the key', 'Throw it away', 'Guess wildly', 'Ask an adult or read the key if a map is hard to read.', 'Throw it away'),
      sortQ('mp-help-q4', 'Sort by what maps help us do.', ['Find places', 'Plan a trip'], [['See where the library is', 'Find places'], ['See where the park is', 'Find places'], ['Plan a walk to town', 'Plan a trip']], 'Maps help us find places and plan a trip.'),
      orderQ('mp-help-q5', 'Put the trip planning steps in order.', [['Pick where to go'], ['Look at the map'], ['Follow the path']], 'Pick where to go, look at the map, then follow the path.'),
      mc('mp-help-q6', 'Why check a map before a trip?', 'To know the way', 'To pack a pillow', 'To make it rain', 'Check a map before a trip to know the way.', 'To pack a pillow'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 3. Land and Water                                                   */
/* ------------------------------------------------------------------ */

export const LAND_LESSONS: TrailLesson[] = [
  trailLesson(
    LW, 0, 'lw-hills', 'Hills', 'Hills', 'A hill is raised land, higher than the ground around it.', 'lwp-hills',
    { title: 'A hill is high land', lines: ['A hill is higher than flat ground.', 'You can walk or climb up a hill.'], read: 'A hill is higher than flat ground. You can walk or climb up a hill.' },
    { tag: 'Look', title: 'On the hilltop', lines: ['From a hilltop you can see far away.', 'Grass and small plants grow on hills.'], read: 'From a hilltop you can see far away. Grass and small plants grow on hills.' },
    [
      mc('lw-hills-q1', 'What is a hill?', 'A raised piece of land', 'A deep hole', 'A type of cloud', 'A hill is a raised piece of land.', 'A deep hole', 'lwp-hills'),
      labelQ('lw-hills-q2', 'Tap or drag the word to finish the sentence.', 'A hill is ___ land than the flat ground.', 'higher', 'lower', 'wetter', 'A hill is higher land than the flat ground.'),
      mc('lw-hills-q3', 'How do you go up a hill?', 'You climb or walk up', 'You dig down', 'You swim', 'You climb or walk up a hill.', 'You dig down'),
      orderQ('lw-hills-q4', 'Put these from low to high.', [['Valley floor'], ['Flat field'], ['Hilltop']], 'The valley floor is low. The flat field is higher. The hilltop is highest.'),
      mc('lw-hills-q5', 'What can you see from a hilltop?', 'Faraway places', 'The inside of a rock', 'The bottom of the sea', 'From a hilltop you can see faraway places.', 'The inside of a rock'),
      mc('lw-hills-q6', 'Which one is a hill?', 'A small rise of land', 'A river', 'A shop', 'A hill is a small rise of land.', 'A river'),
    ],
  ),
  trailLesson(
    LW, 1, 'lw-valleys', 'Valleys', 'Valleys', 'A valley is low land between hills.', 'lwp-valleys',
    { title: 'A valley sits between hills', lines: ['A valley is low land between hills.', 'A river often runs through a valley.'], read: 'A valley is low land between hills. A river often runs through a valley.' },
    { tag: 'Look', title: 'Good land for farms', lines: ['Valleys often have good soil.', 'Plants grow well with water and soil.'], read: 'Valleys often have good soil. Plants grow well with water and soil.' },
    [
      mc('lw-valleys-q1', 'What is a valley?', 'Low land between hills', 'A tall tower', 'A kind of fish', 'A valley is low land between hills.', 'A tall tower', 'lwp-valleys'),
      labelQ('lw-valleys-q2', 'Tap or drag the word to finish the sentence.', 'A valley sits ___ hills.', 'between', 'above', 'under', 'A valley sits between hills.'),
      mc('lw-valleys-q3', 'What often runs through a valley?', 'A river', 'A cloud', 'A bus stop', 'A river often runs through a valley.', 'A bus stop'),
      orderQ('lw-valleys-q4', 'Put these from high to low.', [['Hilltop'], ['Hillside'], ['Valley floor']], 'The hilltop is high. The hillside is lower. The valley floor is lowest.'),
      mc('lw-valleys-q5', 'Why is a valley good for a farm?', 'It often has water and good soil', 'It has no plants', 'It is always dark', 'A valley often has water and good soil for a farm.', 'It is always dark'),
      sortQ('lw-valleys-q6', 'Sort each thing by low or high.', ['Low', 'High'], [['Valley floor', 'Low'], ['River in a valley', 'Low'], ['Hilltop', 'High']], 'The valley floor and its river are low. The hilltop is high.'),
    ],
  ),
  trailLesson(
    LW, 2, 'lw-rivers', 'Rivers', 'Rivers', 'A river is water that flows across the land.', 'lwp-rivers',
    { title: 'Rivers flow downhill', lines: ['A river is flowing water.', 'It flows from higher land to lower land.'], read: 'A river is flowing water. It flows from higher land to lower land.' },
    { tag: 'Look', title: 'From stream to sea', lines: ['Small streams join to make a river.', 'The river flows to the sea or a lake.'], read: 'Small streams join to make a river. The river flows to the sea or a lake.' },
    [
      mc('lw-rivers-q1', 'Where do rivers flow?', 'From higher land to the sea', 'From the sea to the moon', 'From a tree to a shop', 'Rivers flow from higher land to the sea.', 'From the sea to the moon', 'lwp-rivers'),
      labelQ('lw-rivers-q2', 'Tap or drag the word to finish the sentence.', 'A river is water that ___ across the land.', 'flows', 'sleeps', 'burns', 'A river is water that flows across the land.'),
      mc('lw-rivers-q3', 'Which way do rivers flow?', 'Downhill', 'Uphill', 'Up into the clouds', 'Rivers flow downhill.', 'Uphill'),
      orderQ('lw-rivers-q4', 'Put river water in order from land to sea.', [['Rain on a hill'], ['A stream'], ['A river'], ['The sea']], 'Rain runs into a stream, then a river, then the sea.'),
      mc('lw-rivers-q5', 'What can people do on a river?', 'Boat and fish', 'Drive cars under water', 'Grow cacti', 'People can boat and fish on a river.', 'Drive cars under water'),
      mc('lw-rivers-q6', 'What should you do near a fast river?', 'Stay back with an adult', 'Jump in alone', 'Run on the bank', 'Stay back with an adult near a fast river.', 'Jump in alone'),
    ],
  ),
  trailLesson(
    LW, 3, 'lw-lakes', 'Lakes', 'Lakes', 'A lake is water with land all around it.', 'lwp-lakes',
    { title: 'A lake is still water', lines: ['A lake is water with land around it.', 'Most lakes hold fresh water.'], read: 'A lake is water with land around it. Most lakes hold fresh water.' },
    { tag: 'Look', title: 'Life in a lake', lines: ['Fish and water plants live in lakes.', 'People swim and boat in some lakes.'], read: 'Fish and water plants live in lakes. People swim and boat in some lakes.' },
    [
      mc('lw-lakes-q1', 'What is a lake?', 'Water with land all around it', 'A tall tree', 'A road', 'A lake is water with land all around it.', 'A tall tree', 'lwp-lakes'),
      labelQ('lw-lakes-q2', 'Tap or drag the word to finish the sentence.', 'A lake is water with ___ all around it.', 'land', 'clouds', 'roofs', 'A lake is water with land all around it.'),
      mc('lw-lakes-q3', 'How is a lake different from a river?', 'A lake does not flow steadily', 'A lake is dry', 'A lake is a hill', 'A lake does not flow steadily like a river.', 'A lake is dry'),
      sortQ('lw-lakes-q4', 'Sort by lake or desert.', ['Lake', 'Desert'], [['Water with land around', 'Lake'], ['Still blue water', 'Lake'], ['Dry sand', 'Desert']], 'A lake has water with land around it. A desert has dry sand.'),
      mc('lw-lakes-q5', 'What can live in a lake?', 'Fish and water plants', 'Camels and cacti', 'Only penguins', 'Fish and water plants can live in a lake.', 'Camels and cacti'),
      mc('lw-lakes-q6', 'What should you do before swimming in a lake?', 'Have an adult with you', 'Swim alone', 'Jump from a rock', 'Have an adult with you before swimming in a lake.', 'Swim alone'),
    ],
  ),
  trailLesson(
    LW, 4, 'lw-sea', 'The Sea', 'The Sea', 'The sea is a large body of salt water.', 'lwp-sea',
    { title: 'The sea is salty', lines: ['The sea is very large and deep.', 'Its water is salty.'], read: 'The sea is very large and deep. Its water is salty.' },
    { tag: 'Look', title: 'At the seashore', lines: ['Waves roll onto the beach.', 'Fish and whales live in the sea.'], read: 'Waves roll onto the beach. Fish and whales live in the sea.' },
    [
      mc('lw-sea-q1', 'What is the sea?', 'A large body of salt water', 'A small cup of water', 'A hill of sand', 'The sea is a large body of salt water.', 'A small cup of water', 'lwp-sea'),
      labelQ('lw-sea-q2', 'Tap or drag the word to finish the sentence.', 'The sea is a large body of ___ water.', 'salt', 'sweet', 'sand', 'The sea is a large body of salt water.'),
      mc('lw-sea-q3', 'What lives in the sea?', 'Fish and whales', 'Camels and snakes', 'Monkeys and owls', 'Fish and whales live in the sea.', 'Camels and snakes'),
      sortQ('lw-sea-q4', 'Sort by sea or land.', ['Sea', 'Land'], [['Whale', 'Sea'], ['Dolphin', 'Sea'], ['Camel', 'Land']], 'A whale and a dolphin live in the sea. A camel lives on land.'),
      mc('lw-sea-q5', 'What can you see at the seashore?', 'Waves and sand', 'Cacti and dunes', 'Pine trees only', 'At the seashore you can see waves and sand.', 'Cacti and dunes'),
      mc('lw-sea-q6', 'What is a beach?', 'Sandy or pebbly land by the sea', 'A kind of fish', 'A mountain', 'A beach is sandy or pebbly land by the sea.', 'A kind of fish'),
    ],
  ),
  trailLesson(
    LW, 5, 'lw-desert', 'Deserts', 'Deserts', 'A desert is a dry place with very little rain.', 'lwp-desert',
    { title: 'Deserts are very dry', lines: ['A desert gets very little rain.', 'Days can be hot and nights can be cold.'], read: 'A desert gets very little rain. Days can be hot and nights can be cold.' },
    { tag: 'Look', title: 'Life in the desert', lines: ['Cacti store water in their stems.', 'Camels carry people across the sand.'], read: 'Cacti store water in their stems. Camels carry people across the sand.' },
    [
      mc('lw-desert-q1', 'What is a desert?', 'A dry place with little rain', 'A very wet forest', 'A cold sea', 'A desert is a dry place with little rain.', 'A very wet forest', 'lwp-desert'),
      labelQ('lw-desert-q2', 'Tap or drag the word to finish the sentence.', 'A desert gets very little ___.', 'rain', 'ships', 'lakes', 'A desert gets very little rain.'),
      mc('lw-desert-q3', 'Which plant often grows in a desert?', 'A cactus', 'A fern', 'A lily', 'A cactus often grows in a desert.', 'A fern'),
      sortQ('lw-desert-q4', 'Sort by desert or forest.', ['Desert', 'Forest'], [['Cactus', 'Desert'], ['Sand dune', 'Desert'], ['Tall green trees', 'Forest']], 'A cactus and a sand dune are in a desert. Tall green trees are in a forest.'),
      mc('lw-desert-q5', 'How do camels help people in the desert?', 'They carry things across the sand', 'They swim under water', 'They make snow', 'Camels carry things across the sand.', 'They swim under water'),
      mc('lw-desert-q6', 'When is a desert usually hottest?', 'In the daytime', 'Never', 'Only at midnight', 'A desert is usually hottest in the daytime.', 'Only at midnight'),
    ],
  ),
  trailLesson(
    LW, 6, 'lw-forest', 'Forests', 'Forests', 'A forest is a large area with many trees.', 'lwp-forest',
    { title: 'Forests are full of trees', lines: ['A forest has many trees and plants.', 'Birds and deer make homes there.'], read: 'A forest has many trees and plants. Birds and deer make homes there.' },
    { tag: 'Look', title: 'On the forest floor', lines: ['Mushrooms and ferns grow on the floor.', 'Trees give shade and clean air.'], read: 'Mushrooms and ferns grow on the floor. Trees give shade and clean air.' },
    [
      mc('lw-forest-q1', 'What is a forest?', 'A large area with many trees', 'A dry sandy place', 'A building with shops', 'A forest is a large area with many trees.', 'A dry sandy place', 'lwp-forest'),
      labelQ('lw-forest-q2', 'Tap or drag the word to finish the sentence.', 'A forest is full of ___.', 'trees', 'cars', 'boats', 'A forest is full of trees.'),
      mc('lw-forest-q3', 'What lives in a forest?', 'Birds and deer', 'Whales and dolphins', 'Camels', 'Birds and deer live in a forest.', 'Whales and dolphins'),
      sortQ('lw-forest-q4', 'Sort by forest or sea.', ['Forest', 'Sea'], [['Deer', 'Forest'], ['Owl', 'Forest'], ['Dolphin', 'Sea']], 'A deer and an owl live in a forest. A dolphin lives in the sea.'),
      mc('lw-forest-q5', 'What grows on the forest floor?', 'Mushrooms and ferns', 'Coral reefs', 'Icebergs', 'Mushrooms and ferns grow on the forest floor.', 'Coral reefs'),
      orderQ('lw-forest-q6', 'Put a tree life in order.', [['Seed'], ['Small sprout'], ['Tall tree']], 'A seed grows into a small sprout, then a tall tree.'),
    ],
  ),
  trailLesson(
    LW, 7, 'lw-where', 'What Lives Where', 'What Lives Where', 'Different places give animals and plants what they need.', 'lwp-where',
    { title: 'Home for every living thing', lines: ['Fish live in water.', 'Camels live in dry places.'], read: 'Fish live in water. Camels live in dry places.' },
    { tag: 'Look', title: 'Match the place', lines: ['Forests have trees and owls.', 'Deserts have sand and cacti.'], read: 'Forests have trees and owls. Deserts have sand and cacti.' },
    [
      mc('lw-where-q1', 'Which place is very dry?', 'A desert', 'A river', 'A lake', 'A desert is very dry.', 'A lake', 'lwp-where'),
      sortQ('lw-where-q2', 'Sort each animal by where it lives.', ['In water', 'On land'], [['Fish', 'In water'], ['Dolphin', 'In water'], ['Camel', 'On land']], 'A fish and a dolphin live in water. A camel lives on land.'),
      labelQ('lw-where-q3', 'Tap or drag the word to finish the sentence.', 'A camel lives in a ___.', 'desert', 'sea', 'forest', 'A camel lives in a desert.'),
      mc('lw-where-q4', 'Where do fish live?', 'In water', 'In trees', 'In sand', 'Fish live in water.', 'In trees'),
      mc('lw-where-q5', 'Which place has many trees?', 'A forest', 'A desert', 'A beach', 'A forest has many trees.', 'A desert'),
      mc('lw-where-q6', 'Why do animals live in different places?', 'Different places give them what they need', 'They all like shops', 'They cannot move', 'Animals live where they can find what they need.', 'They all like shops'),
    ],
  ),
];
