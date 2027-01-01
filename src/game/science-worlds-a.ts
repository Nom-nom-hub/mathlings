import {
  labelQ,
  mc,
  orderQ,
  sciLesson,
  sortQ,
  type SciStyle,
  type ScienceLesson,
} from './science';

const WX: SciStyle = { worldId: 'weather-watch', icon: 'weather', color: '#3E9FE8', colorDark: '#1A66B5' };
const PL: SciStyle = { worldId: 'plant-patch', icon: 'plant', color: '#4FB35A', colorDark: '#257A32' };
const BD: SciStyle = { worldId: 'my-body', icon: 'body', color: '#E8607A', colorDark: '#A82A48' };

/* ------------------------------------------------------------------ */
/* 1. Weather Watch                                                    */
/* ------------------------------------------------------------------ */

export const WEATHER_LESSONS: ScienceLesson[] = [
  sciLesson(
    WX, 0, 'wx-sun', 'Sun in the Sky', 'The Sun', 'The sun gives us light and warmth.', 'w-sun',
    {
      title: 'The sun lights our day',
      lines: ['The sun is a big star.', 'It gives Earth light and heat.'],
      read: 'The sun is a big star. It gives Earth light and heat.',
    },
    {
      tag: 'Look',
      title: 'Feel the sunshine',
      lines: ['Sunlight makes the day bright.', 'Sunshine can make you feel warm.'],
      read: 'Sunlight makes the day bright. It can make you feel warm.',
    },
    [
      mc('wx-sun-q1', 'What does the sun give us?', 'Light and heat', 'Snow and ice', 'Only darkness', 'The sun gives Earth light and heat.', 'Only darkness', 'w-sun'),
      labelQ('wx-sun-q2', 'Drag the word to finish the sentence.', 'The sun gives us light and ___.', 'heat', 'snow', 'night', 'The sun gives us light and heat.'),
      mc('wx-sun-q3', 'When is the sun up in the sky?', 'Daytime', 'Nighttime', 'Only at midnight', 'We see the sun during the day.', 'Nighttime'),
      mc('wx-sun-q4', 'Why wear a hat in strong sun?', 'It shades your face', 'It makes rain', 'It makes night dark', 'A hat shades your face from strong sun.', 'It makes rain'),
      mc('wx-sun-q5', 'Which is true about the sun?', 'It is a star', 'It is a small moon', 'It is a cloud', 'The sun is a star.', 'It is a cloud'),
      mc('wx-sun-q6', 'What does the sun look like?', 'A bright yellow ball', 'A green leaf', 'A dark cave', 'The sun looks like a bright yellow ball in the sky.', 'A dark cave'),
    ],
  ),
  sciLesson(
    WX, 1, 'wx-clouds', 'Clouds', 'Clouds', 'Clouds are water drops floating in the sky.', 'w-clouds',
    {
      title: 'Clouds float in the sky',
      lines: ['Clouds are made of tiny water drops.', 'They can be white or gray.'],
      read: 'Clouds are made of tiny water drops. They can be white or gray.',
    },
    {
      tag: 'Look',
      title: 'Cloud shapes',
      lines: ['Clouds can look fluffy or heavy.', 'Gray clouds often bring rain.'],
      read: 'Clouds can look fluffy or heavy. Gray clouds often bring rain.',
    },
    [
      mc('wx-clouds-q1', 'What are clouds made of?', 'Tiny water drops', 'Soft rocks', 'Green leaves', 'Clouds are made of tiny water drops.', 'Soft rocks'),
      sortQ('wx-clouds-q2', 'Sort each cloud by what it often brings.', ['Sunny sky', 'Rainy sky'], [
        ['White fluffy cloud', 'Sunny sky'],
        ['Gray heavy cloud', 'Rainy sky'],
        ['Small wispy cloud', 'Sunny sky'],
      ], 'White fluffy clouds often mean fair weather. Gray clouds often bring rain.', 'Rainy sky'),
      mc('wx-clouds-q3', 'What color are many rain clouds?', 'Gray', 'Bright green', 'Purple dots', 'Rain clouds often look gray.', 'Bright green'),
      mc('wx-clouds-q4', 'Where do clouds float?', 'In the sky', 'Under the ground', 'Inside a rock', 'Clouds float high in the sky.', 'Under the ground'),
      mc('wx-clouds-q5', 'Which cloud often brings rain?', 'A gray cloud', 'A tiny white cloud', 'A cloud of dust', 'A gray cloud often brings rain.', 'A tiny white cloud'),
      labelQ('wx-clouds-q6', 'Drag the label to finish the sentence.', 'Clouds are made of tiny water ___.', 'drops', 'rocks', 'seeds', 'Clouds are made of tiny water drops.'),
    ],
  ),
  sciLesson(
    WX, 2, 'wx-rain', 'Rain', 'Rain', 'Rain is water that falls from clouds.', 'w-rain',
    {
      title: 'Rain falls from clouds',
      lines: ['Rain is water that falls from clouds.', 'Plants and people need water.'],
      read: 'Rain is water that falls from clouds. Plants and people need water.',
    },
    {
      tag: 'Look',
      title: 'Rain outside',
      lines: ['Rain makes puddles on the ground.', 'A raincoat keeps you dry.'],
      read: 'Rain makes puddles on the ground. A raincoat keeps you dry.',
    },
    [
      mc('wx-rain-q1', 'What falls from clouds as rain?', 'Water drops', 'Leaves', 'Socks', 'Rain is made of falling water drops.', 'Leaves'),
      mc('wx-rain-q2', 'What keeps you dry in rain?', 'An umbrella or raincoat', 'Sunglasses only', 'A book', 'An umbrella or raincoat keeps rain off you.', 'Sunglasses only'),
      orderQ('wx-rain-q3', 'Put the rain steps in order from sky to ground.', [
        ['Cloud forms in the sky'],
        ['Water drops fall'],
        ['Puddles form on the ground'],
      ], 'Water falls from clouds and makes puddles on the ground.'),
      mc('wx-rain-q4', 'What makes a puddle?', 'Rain collecting on the ground', 'A rock melting', 'Sunlight freezing', 'Rain collects in low spots and makes puddles.', 'A rock melting'),
      labelQ('wx-rain-q5', 'Drag the word to finish the sentence.', 'Rain helps plants ___.', 'grow', 'sleep', 'freeze', 'Rain helps plants grow.'),
      mc('wx-rain-q6', 'Which is safe on wet ground?', 'Walk slowly', 'Run fast on wet tiles', 'Stand in the road', 'Walk slowly on wet ground so you do not slip.', 'Run fast on wet tiles'),
    ],
  ),
  sciLesson(
    WX, 3, 'wx-wind', 'Wind', 'Wind', 'Wind is air that is moving.', 'w-wind',
    {
      title: 'Wind is moving air',
      lines: ['You cannot see wind, but you can feel it.', 'Wind moves leaves and clouds.'],
      read: 'You cannot see wind, but you can feel it. Wind moves leaves and clouds.',
    },
    {
      tag: 'Look',
      title: 'Wind at work',
      lines: ['A kite needs wind to fly.', 'Strong wind bends trees.'],
      read: 'A kite needs wind to fly. Strong wind bends trees.',
    },
    [
      mc('wx-wind-q1', 'What is wind?', 'Moving air', 'Frozen water', 'A kind of cloud', 'Wind is air that is moving.', 'Frozen water'),
      sortQ('wx-wind-q2', 'Sort each thing by how it moves in wind.', ['Moves in wind', 'Does not move in wind'], [
        ['A kite', 'Moves in wind'],
        ['A big rock', 'Does not move in wind'],
        ['A leaf', 'Moves in wind'],
      ], 'Light things like kites and leaves move in wind. Heavy rocks stay put.', 'Does not move in wind'),
      labelQ('wx-wind-q3', 'Drag the word to finish the sentence.', 'Wind is moving ___.', 'air', 'sand', 'wood', 'Wind is moving air.'),
      mc('wx-wind-q4', 'How can you tell the wind is blowing?', 'Leaves move', 'Rocks grow', 'Stars fall', 'You can see leaves move when wind blows.', 'Stars fall'),
      mc('wx-wind-q5', 'Which toy flies in the wind?', 'A kite', 'A heavy rock', 'A spoon', 'A kite catches the wind and flies.', 'A heavy rock'),
      mc('wx-wind-q6', 'What should you do in very strong wind?', 'Go inside safely', 'Climb a tree', 'Stand under a weak branch', 'Go inside when the wind is very strong.', 'Climb a tree'),
    ],
  ),
  sciLesson(
    WX, 4, 'wx-seasons', 'The Four Seasons', 'Seasons', 'The year has four seasons with different weather.', 'w-seasons',
    {
      title: 'There are four seasons',
      lines: ['Spring, summer, autumn and winter.', 'Each season has its own weather.'],
      read: 'Spring, summer, autumn and winter. Each season has its own weather.',
    },
    {
      tag: 'Look',
      title: 'Look at the year',
      lines: ['Spring brings new flowers.', 'Winter can bring cold and snow.'],
      read: 'Spring brings new flowers. Winter can bring cold and snow.',
    },
    [
      mc('wx-seasons-q1', 'How many seasons are there?', 'Four', 'Two', 'Ten', 'There are four seasons in a year.', 'Two'),
      orderQ('wx-seasons-q2', 'Put the seasons in order from the start of the year.', [
        ['Spring'],
        ['Summer'],
        ['Autumn'],
        ['Winter'],
      ], 'The seasons go spring, summer, autumn, winter.'),
      sortQ('wx-seasons-q3', 'Sort each season by its usual weather.', ['Warm', 'Cold'], [
        ['Summer', 'Warm'],
        ['Winter', 'Cold'],
        ['Spring', 'Warm'],
      ], 'Summer and spring are usually warm. Winter is usually cold.', 'Cold'),
      mc('wx-seasons-q4', 'Which season often has new flowers?', 'Spring', 'Winter', 'Late autumn', 'New flowers often bloom in spring.', 'Winter'),
      labelQ('wx-seasons-q5', 'Drag the word to finish the sentence.', 'Winter is often very ___.', 'cold', 'hot', 'muddy', 'Winter is often very cold.'),
      mc('wx-seasons-q6', 'Which season comes after summer?', 'Autumn', 'Spring', 'Winter', 'Autumn comes after summer.', 'Spring'),
    ],
  ),
  sciLesson(
    WX, 5, 'wx-hot-cold', 'Hot and Cold', 'Hot & Cold', 'Hot and cold tell us how something feels.', 'w-hot-cold',
    {
      title: 'Hot and cold are opposites',
      lines: ['Temperature tells how hot or cold things are.', 'Your body can feel warm or cool.'],
      read: 'Temperature tells how hot or cold things are. Your body can feel warm or cool.',
    },
    {
      tag: 'Look',
      title: 'Look and feel',
      lines: ['Ice feels cold.', 'A warm cup feels hot.'],
      read: 'Ice feels cold. A warm cup feels hot.',
    },
    [
      mc('wx-hot-cold-q1', 'What does ice feel like?', 'Cold', 'Hot', 'Dry', 'Ice is cold.', 'Hot'),
      sortQ('wx-hot-cold-q2', 'Sort each thing by how it usually feels.', ['Hot', 'Cold'], [
        ['Ice cube', 'Cold'],
        ['Sunny pavement', 'Hot'],
        ['Snow', 'Cold'],
      ], 'Ice and snow are cold. Sunny pavement feels hot.', 'Hot'),
      labelQ('wx-hot-cold-q3', 'Drag the word to finish the sentence.', 'Ice is ___.', 'cold', 'hot', 'warm', 'Ice is cold.'),
      mc('wx-hot-cold-q4', 'Which is the opposite of hot?', 'Cold', 'Warm', 'Dry', 'Cold is the opposite of hot.', 'Warm'),
      mc('wx-hot-cold-q5', 'What helps you cool down on a hot day?', 'Drink water in the shade', 'Wear a thick coat', 'Sit in the sun', 'Water and shade help you cool down.', 'Wear a thick coat'),
      mc('wx-hot-cold-q6', 'What helps you warm up on a cold day?', 'Wear a warm coat', 'Eat ice', 'Open a window', 'A warm coat helps you stay warm.', 'Eat ice'),
    ],
  ),
  sciLesson(
    WX, 6, 'wx-clothes', 'What to Wear', 'What to Wear', 'Clothes help you stay comfortable in each kind of weather.', 'w-clothes',
    {
      title: 'Clothes match the weather',
      lines: ['Wear a coat when it is cold.', 'Wear a hat and sunscreen in strong sun.'],
      read: 'Wear a coat when it is cold. Wear a hat and sunscreen in strong sun.',
    },
    {
      tag: 'Look',
      title: 'Look at the weather',
      lines: ['Rain boots keep feet dry.', 'Scarves keep your neck warm.'],
      read: 'Rain boots keep feet dry. Scarves keep your neck warm.',
    },
    [
      mc('wx-clothes-q1', 'What should you wear on a cold day?', 'A warm coat', 'Shorts and sandals', 'A swimsuit', 'A warm coat keeps you cozy on a cold day.', 'Shorts and sandals'),
      sortQ('wx-clothes-q2', 'Sort each item by the weather it is best for.', ['Rainy day', 'Sunny day'], [
        ['Raincoat', 'Rainy day'],
        ['Sunglasses', 'Sunny day'],
        ['Rain boots', 'Rainy day'],
      ], 'Raincoats and rain boots are for rainy days. Sunglasses are for sunny days.', 'Sunny day'),
      labelQ('wx-clothes-q3', 'Drag the word to finish the sentence.', 'Rain boots keep your feet ___.', 'dry', 'hot', 'lost', 'Rain boots keep your feet dry.'),
      mc('wx-clothes-q4', 'What protects your head from strong sun?', 'A sun hat', 'A rain scarf', 'Thick wool gloves', 'A sun hat shades your head and face.', 'Thick wool gloves'),
      mc('wx-clothes-q5', 'What should you wear in rain?', 'A raincoat', 'A cotton dress', 'A winter scarf only', 'A raincoat keeps rain off your clothes.', 'A winter scarf only'),
      mc('wx-clothes-q6', 'Why wear a coat in winter?', 'It keeps you warm', 'It makes it rain', 'It makes the sun shine', 'A coat keeps your body warm in winter.', 'It makes it rain'),
    ],
  ),
  sciLesson(
    WX, 7, 'wx-words', 'Weather Words', 'Weather Words', 'Weather words tell us what the sky is like.', 'w-words',
    {
      title: 'Weather words tell the sky',
      lines: ['Sunny means the sun is shining.', 'Rainy means rain is falling.'],
      read: 'Sunny means the sun is shining. Rainy means rain is falling.',
    },
    {
      tag: 'Look',
      title: 'Look and name',
      lines: ['Windy means the air is moving.', 'Cloudy means many clouds are in the sky.'],
      read: 'Windy means the air is moving. Cloudy means many clouds are in the sky.',
    },
    [
      mc('wx-words-q1', 'Which word means rain is falling?', 'Rainy', 'Sunny', 'Windy', 'Rainy means rain is falling.', 'Sunny'),
      mc('wx-words-q2', 'Which word means the sun is shining?', 'Sunny', 'Snowy', 'Cloudy', 'Sunny means the sun is shining.', 'Snowy'),
      sortQ('wx-words-q3', 'Sort each weather word by what it tells us.', ['Sun or clouds', 'Rain or snow'], [
        ['Sunny', 'Sun or clouds'],
        ['Rainy', 'Rain or snow'],
        ['Cloudy', 'Sun or clouds'],
      ], 'Sunny and cloudy describe the sky. Rainy and snowy mean water falls.', 'Rain or snow'),
      labelQ('wx-words-q4', 'Drag the word to finish the sentence.', 'When the air moves a lot, it is ___.', 'windy', 'sunny', 'sleepy', 'When the air moves a lot, it is windy.'),
      mc('wx-words-q5', 'Which word tells you to take an umbrella?', 'Rainy', 'Sunny', 'Windy', 'You need an umbrella when it is rainy.', 'Sunny'),
      mc('wx-words-q6', 'Which word means the sky is full of clouds?', 'Cloudy', 'Sunny', 'Snowy', 'Cloudy means the sky is full of clouds.', 'Sunny'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 2. Plant Patch                                                      */
/* ------------------------------------------------------------------ */

export const PLANT_LESSONS: ScienceLesson[] = [
  sciLesson(
    PL, 0, 'pl-seed', 'Seeds', 'Seeds', 'A seed can grow into a new plant.', 'p-seed',
    {
      title: 'A seed starts a plant',
      lines: ['A seed is a little package of life.', 'It needs soil, water and warmth to sprout.'],
      read: 'A seed is a little package of life. It needs soil, water and warmth to sprout.',
    },
    {
      tag: 'Look',
      title: 'Look at a seed',
      lines: ['Some seeds are inside fruit.', 'A bean is a seed you can hold.'],
      read: 'Some seeds are inside fruit. A bean is a seed you can hold.',
    },
    [
      mc('pl-seed-q1', 'What can a seed grow into?', 'A plant', 'A rock', 'A cloud', 'A seed can grow into a new plant.', 'A rock'),
      orderQ('pl-seed-q2', 'Put the steps in order.', [
        ['Plant the seed in soil'],
        ['Water the seed'],
        ['A small sprout appears'],
      ], 'First plant the seed, then water it, and a sprout appears.'),
      labelQ('pl-seed-q3', 'Drag the word to finish the sentence.', 'A seed can grow into a ___.', 'plant', 'stone', 'shoe', 'A seed can grow into a plant.'),
      mc('pl-seed-q4', 'Where do we often plant seeds?', 'In soil', 'In a cloud', 'In a glass of milk', 'Seeds are often planted in soil.', 'In a cloud'),
      mc('pl-seed-q5', 'Which is a seed you can hold?', 'A bean', 'A cloud', 'A window', 'A bean is a seed.', 'A window'),
      mc('pl-seed-q6', 'What does a seed need to start growing?', 'Water and warmth', 'Only darkness', 'Loud music', 'A seed needs water and warmth to sprout.', 'Loud music'),
    ],
  ),
  sciLesson(
    PL, 1, 'pl-needs', 'What Plants Need', 'Plant Needs', 'Plants need light, water and air to live and grow.', 'p-needs',
    {
      title: 'Plants need sun, water and air',
      lines: ['Plants need light to make food.', 'They also need water and air.'],
      read: 'Plants need light to make food. They also need water and air.',
    },
    {
      tag: 'Look',
      title: 'Look at a plant',
      lines: ['Soil holds the plant and gives it nutrients.', 'Too little water makes a plant droop.'],
      read: 'Soil holds the plant and gives it nutrients. Too little water makes a plant droop.',
    },
    [
      mc('pl-needs-q1', 'What do plants need to make food?', 'Light', 'Darkness', 'Plastic', 'Plants use light to make food.', 'Darkness'),
      sortQ('pl-needs-q2', 'Sort each thing by whether a plant needs it.', ['Plants need it', 'Plants do not need it'], [
        ['Water', 'Plants need it'],
        ['Sunlight', 'Plants need it'],
        ['A toy car', 'Plants do not need it'],
      ], 'Plants need water and sunlight. A toy car does not help a plant.', 'Plants do not need it'),
      labelQ('pl-needs-q3', 'Drag the word to finish the sentence.', 'Plants need water and ___.', 'sunlight', 'sandwiches', 'socks', 'Plants need water and sunlight.'),
      mc('pl-needs-q4', 'What happens when a plant gets too little water?', 'It droops', 'It turns into a rock', 'It flies away', 'A thirsty plant droops.', 'It turns into a rock'),
      mc('pl-needs-q5', 'What holds a plant in the ground?', 'Soil', 'Wind', 'Moonlight', 'Soil holds the plant in the ground.', 'Moonlight'),
      mc('pl-needs-q6', 'What do plants take in from the air?', 'Air', 'Sand', 'Glass', 'Plants take in air through their leaves.', 'Sand'),
    ],
  ),
  sciLesson(
    PL, 2, 'pl-roots', 'Roots and Leaves', 'Roots & Leaves', 'Roots and leaves each have a job for the plant.', 'p-roots',
    {
      title: 'Roots and leaves each have a job',
      lines: ['Roots take in water from the soil.', 'Leaves catch sunlight for the plant.'],
      read: 'Roots take in water from the soil. Leaves catch sunlight for the plant.',
    },
    {
      tag: 'Look',
      title: 'Look at a plant',
      lines: ['Roots hold the plant steady.', 'Leaves can be big or small.'],
      read: 'Roots hold the plant steady. Leaves can be big or small.',
    },
    [
      mc('pl-roots-q1', 'Which part takes in water from the soil?', 'Roots', 'Flowers', 'Fruit', 'Roots take in water from the soil.', 'Flowers'),
      sortQ('pl-roots-q2', 'Sort each plant part by its job.', ['Roots', 'Leaves'], [
        ['Take in water', 'Roots'],
        ['Catch sunlight', 'Leaves'],
        ['Hold the plant in soil', 'Roots'],
      ], 'Roots take in water and hold the plant. Leaves catch sunlight.', 'Leaves'),
      labelQ('pl-roots-q3', 'Drag the word to finish the sentence.', '___ catch sunlight for the plant.', 'Leaves', 'Roots', 'Rocks', 'Leaves catch sunlight for the plant.'),
      mc('pl-roots-q4', 'What do roots do for a plant?', 'Hold it in the soil', 'Make it rain', 'Give it wings', 'Roots hold the plant in the soil.', 'Give it wings'),
      mc('pl-roots-q5', 'What color are most leaves?', 'Green', 'Black', 'Colorless', 'Most leaves are green.', 'Black'),
      mc('pl-roots-q6', 'Which part is usually under the ground?', 'Roots', 'Leaves', 'Petals', 'Roots grow under the ground.', 'Petals'),
    ],
  ),
  sciLesson(
    PL, 3, 'pl-grow', 'How Plants Grow', 'Growing', 'Plants grow in a clear order from seed to flower.', 'p-grow',
    {
      title: 'Plants grow step by step',
      lines: ['A seed sprouts, then grows leaves.', 'Later it may make flowers and fruit.'],
      read: 'A seed sprouts, then grows leaves. Later it may make flowers and fruit.',
    },
    {
      tag: 'Look',
      title: 'Look at the steps',
      lines: ['First a root grows down.', 'Then a shoot grows up toward the light.'],
      read: 'First a root grows down. Then a shoot grows up toward the light.',
    },
    [
      orderQ('pl-grow-q1', 'Put the plant growth steps in order.', [
        ['Seed sprouts'],
        ['Seedling grows leaves'],
        ['Plant makes flowers'],
      ], 'A seed sprouts, the seedling grows leaves, and later the plant makes flowers.'),
      mc('pl-grow-q2', 'What grows up toward the light?', 'The shoot', 'The seed coat', 'The soil', 'The shoot grows up toward the light.', 'The seed coat'),
      mc('pl-grow-q3', 'What grows down into the soil first?', 'The root', 'The flower', 'The fruit', 'The root grows down into the soil first.', 'The fruit'),
      labelQ('pl-grow-q4', 'Drag the word to finish the sentence.', 'A seed sprouts into a small ___.', 'seedling', 'stone', 'cloud', 'A seed sprouts into a small seedling.'),
      mc('pl-grow-q5', 'What can a flower make that holds new seeds?', 'Fruit', 'Soil', 'Wind', 'Fruit holds new seeds.', 'Wind'),
      mc('pl-grow-q6', 'How do you know a plant is growing?', 'It gets taller and has new leaves', 'It turns into plastic', 'It stays exactly the same', 'A growing plant gets taller and makes new leaves.', 'It stays exactly the same'),
    ],
  ),
  sciLesson(
    PL, 4, 'pl-trees', 'Trees', 'Trees', 'A tree is a tall plant with a woody trunk.', 'p-trees',
    {
      title: 'A tree is a tall plant',
      lines: ['Trees have woody trunks and branches.', 'Many trees have green leaves.'],
      read: 'Trees have woody trunks and branches. Many trees have green leaves.',
    },
    {
      tag: 'Look',
      title: 'Look at a tree',
      lines: ['Tree roots spread under the ground.', 'People and birds find homes in trees.'],
      read: 'Tree roots spread under the ground. People and birds find homes in trees.',
    },
    [
      mc('pl-trees-q1', 'What is the tall woody part of a tree called?', 'The trunk', 'The petal', 'The seed', 'The tall woody part is the trunk.', 'The petal'),
      labelQ('pl-trees-q2', 'Drag the word to finish the sentence.', 'A tree has a tall ___ that holds its branches.', 'trunk', 'puddle', 'flower', 'A tree has a tall trunk that holds its branches.'),
      sortQ('pl-trees-q3', 'Sort each part by where it is on a tree.', ['Above ground', 'Under ground'], [
        ['Leaves', 'Above ground'],
        ['Roots', 'Under ground'],
        ['Branches', 'Above ground'],
      ], 'Leaves and branches are above ground. Roots are under ground.', 'Under ground'),
      mc('pl-trees-q4', 'What do tree roots do?', 'Hold the tree and take in water', 'Make the tree fly', 'Turn leaves blue', 'Roots hold the tree and take in water.', 'Make the tree fly'),
      mc('pl-trees-q5', 'Which animal may live in a tree?', 'A bird', 'A whale', 'A fish', 'Birds build nests in trees.', 'A whale'),
      mc('pl-trees-q6', 'What do many trees have on their branches?', 'Leaves', 'Tires', 'Windows', 'Many trees have leaves on their branches.', 'Tires'),
    ],
  ),
  sciLesson(
    PL, 5, 'pl-flowers', 'Flowers', 'Flowers', 'Flowers help plants make seeds and attract bees.', 'p-flowers',
    {
      title: 'Flowers help plants make seeds',
      lines: ['Flowers are the colorful parts of many plants.', 'They attract bees and other insects.'],
      read: 'Flowers are the colorful parts of many plants. They attract bees and other insects.',
    },
    {
      tag: 'Look',
      title: 'Look at a flower',
      lines: ['Petals are the colorful parts of a flower.', 'Bees carry pollen from flower to flower.'],
      read: 'Petals are the colorful parts of a flower. Bees carry pollen from flower to flower.',
    },
    [
      mc('pl-flowers-q1', 'Which part of a flower is often colorful?', 'Petals', 'Roots', 'Trunk', 'Petals are often colorful.', 'Roots'),
      labelQ('pl-flowers-q2', 'Drag the word to finish the sentence.', 'Bees carry ___ from flower to flower.', 'pollen', 'rocks', 'water', 'Bees carry pollen from flower to flower.'),
      sortQ('pl-flowers-q3', 'Sort each thing by whether it is a flower part or not.', ['Flower part', 'Not a flower part'], [
        ['Petals', 'Flower part'],
        ['Stem', 'Flower part'],
        ['Car tire', 'Not a flower part'],
      ], 'Petals and stems are flower parts. A car tire is not.', 'Not a flower part'),
      mc('pl-flowers-q4', 'Why do flowers attract bees?', 'Bees help move pollen', 'Bees eat rocks', 'Bees make rain', 'Bees move pollen as they visit flowers.', 'Bees make rain'),
      mc('pl-flowers-q5', 'What do flowers need to grow?', 'Water and sunlight', 'Only darkness', 'Plastic and glue', 'Flowers need water and sunlight to grow.', 'Only darkness'),
      mc('pl-flowers-q6', 'Which comes from a flower after it is pollinated?', 'Seeds', 'Rocks', 'Shoes', 'After pollination a flower can make seeds.', 'Rocks'),
    ],
  ),
  sciLesson(
    PL, 6, 'pl-fruit', 'Fruit', 'Fruit', 'Fruit holds the seeds of a plant.', 'p-fruit',
    {
      title: 'Fruit holds the seeds',
      lines: ['Fruit grows from a flower.', 'Animals eat fruit and spread its seeds.'],
      read: 'Fruit grows from a flower. Animals eat fruit and spread its seeds.',
    },
    {
      tag: 'Look',
      title: 'Look at fruit',
      lines: ['An apple is a fruit with seeds inside.', 'Fruit can be sweet and juicy.'],
      read: 'An apple is a fruit with seeds inside. Fruit can be sweet and juicy.',
    },
    [
      mc('pl-fruit-q1', 'What does fruit hold inside?', 'Seeds', 'Rocks', 'Coins', 'Fruit holds seeds inside.', 'Rocks'),
      mc('pl-fruit-q2', 'What do we call the sweet food that grows from a flower?', 'Fruit', 'Metal', 'Cloud', 'Fruit is the sweet food that grows from a flower.', 'Metal'),
      sortQ('pl-fruit-q3', 'Sort each item by whether it is a fruit or not.', ['Fruit', 'Not a fruit'], [
        ['Apple', 'Fruit'],
        ['Banana', 'Fruit'],
        ['Pencil', 'Not a fruit'],
      ], 'Apples and bananas are fruit. A pencil is not.', 'Not a fruit'),
      labelQ('pl-fruit-q4', 'Drag the word to finish the sentence.', 'An apple is a fruit with ___ inside.', 'seeds', 'pebbles', 'buttons', 'An apple is a fruit with seeds inside.'),
      mc('pl-fruit-q5', 'How do animals help fruit plants?', 'They eat fruit and spread seeds', 'They paint the fruit', 'They turn fruit into stone', 'Animals eat fruit and spread the seeds.', 'They paint the fruit'),
      mc('pl-fruit-q6', 'Which drink comes from fruit?', 'Orange juice', 'Window glass', 'Sand', 'Orange juice is made from oranges.', 'Window glass'),
    ],
  ),
  sciLesson(
    PL, 7, 'pl-living', 'Living and Non-Living', 'Living or Not', 'Living things grow and need food, water and air.', 'p-living',
    {
      title: 'Living or non-living?',
      lines: ['Plants and animals are living things.', 'Rocks and toys are non-living things.'],
      read: 'Plants and animals are living things. Rocks and toys are non-living things.',
    },
    {
      tag: 'Look',
      title: 'Look and compare',
      lines: ['Living things grow and change.', 'Non-living things do not grow on their own.'],
      read: 'Living things grow and change. Non-living things do not grow on their own.',
    },
    [
      sortQ('pl-living-q1', 'Sort each thing into its group.', ['Living', 'Non-living'], [
        ['A tree', 'Living'],
        ['A rock', 'Non-living'],
        ['A kitten', 'Living'],
      ], 'A tree and a kitten are living. A rock is non-living.', 'Non-living'),
      mc('pl-living-q2', 'Which is a living thing?', 'A plant', 'A rock', 'A toy car', 'A plant is a living thing.', 'A toy car'),
      mc('pl-living-q3', 'Which is a non-living thing?', 'A stone', 'A dog', 'A flower', 'A stone is non-living.', 'A flower'),
      labelQ('pl-living-q4', 'Drag the word to finish the sentence.', 'Living things need food and ___.', 'water', 'plastic', 'wheels', 'Living things need food and water.'),
      mc('pl-living-q5', 'What do all living things do?', 'Grow and change', 'Stay exactly the same forever', 'Turn into metal', 'All living things grow and change.', 'Turn into metal'),
      mc('pl-living-q6', 'Is a seed a living thing?', 'Yes, it can grow', 'No, it is a rock', 'No, it is a toy', 'A seed is living because it can grow into a plant.', 'No, it is a rock'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 3. My Body                                                          */
/* ------------------------------------------------------------------ */

export const BODY_LESSONS: ScienceLesson[] = [
  sciLesson(
    BD, 0, 'bd-senses', 'Five Senses', 'Five Senses', 'You learn about the world with five senses.', 'b-senses',
    {
      title: 'You have five senses',
      lines: ['You see with your eyes and hear with your ears.', 'You smell, taste and touch too.'],
      read: 'You see with your eyes and hear with your ears. You smell, taste and touch too.',
    },
    {
      tag: 'Look',
      title: 'Look and name',
      lines: ['Your nose smells flowers.', 'Your skin feels soft and rough.'],
      read: 'Your nose smells flowers. Your skin feels soft and rough.',
    },
    [
      mc('bd-senses-q1', 'Which sense do you use with your eyes?', 'Sight', 'Hearing', 'Smell', 'You see with your eyes, so that is sight.', 'Hearing'),
      sortQ('bd-senses-q2', 'Sort each body part by the sense it helps.', ['Sight or hearing', 'Smell or taste'], [
        ['Eyes', 'Sight or hearing'],
        ['Ears', 'Sight or hearing'],
        ['Nose', 'Smell or taste'],
      ], 'Eyes help you see and ears help you hear. Your nose helps you smell.', 'Smell or taste'),
      labelQ('bd-senses-q3', 'Drag the word to finish the sentence.', 'You ___ with your ears.', 'hear', 'see', 'smell', 'You hear with your ears.'),
      mc('bd-senses-q4', 'Which body part helps you taste food?', 'Tongue', 'Elbow', 'Knee', 'Your tongue helps you taste food.', 'Elbow'),
      mc('bd-senses-q5', 'Which sense tells you a towel is soft?', 'Touch', 'Sight', 'Hearing', 'Touch tells you how soft or rough something feels.', 'Sight'),
      mc('bd-senses-q6', 'How many senses do people have?', 'Five', 'Two', 'Ten', 'People have five senses.', 'Two'),
    ],
  ),
  sciLesson(
    BD, 1, 'bd-parts', 'Body Parts', 'Body Parts', 'Your body has many parts, and each one has a job.', 'b-parts',
    {
      title: 'Your body has many parts',
      lines: ['Your head, arms, legs and hands help you move and act.', 'Each part has a job.'],
      read: 'Your head, arms, legs and hands help you move and act. Each part has a job.',
    },
    {
      tag: 'Look',
      title: 'Look and point',
      lines: ['Your hands can hold and wave.', 'Your legs help you walk and run.'],
      read: 'Your hands can hold and wave. Your legs help you walk and run.',
    },
    [
      mc('bd-parts-q1', 'Which part helps you hold a cup?', 'Hand', 'Foot', 'Ear', 'You hold a cup with your hand.', 'Foot'),
      labelQ('bd-parts-q2', 'Drag the word to finish the sentence.', 'You walk and run with your ___.', 'legs', 'ears', 'fingers', 'You walk and run with your legs.'),
      sortQ('bd-parts-q3', 'Sort each body part by what it helps you do.', ['Move or hold', 'See or hear'], [
        ['Hands', 'Move or hold'],
        ['Legs', 'Move or hold'],
        ['Eyes', 'See or hear'],
      ], 'Hands and legs help you move and hold. Eyes help you see.', 'See or hear'),
      mc('bd-parts-q4', 'Which part is on top of your neck?', 'Head', 'Knee', 'Ankle', 'Your head sits on top of your neck.', 'Knee'),
      mc('bd-parts-q5', 'What do your elbows help you do?', 'Bend your arms', 'Hear sounds', 'Smell food', 'Elbows help your arms bend.', 'Hear sounds'),
      mc('bd-parts-q6', 'How many hands do most people have?', 'Two', 'Four', 'None', 'Most people have two hands.', 'Four'),
    ],
  ),
  sciLesson(
    BD, 2, 'bd-food', 'Healthy Food', 'Healthy Food', 'Healthy food and water give your body energy.', 'b-food',
    {
      title: 'Healthy food gives you energy',
      lines: ['Fruit, vegetables and grains help you grow.', 'Water helps your body work well.'],
      read: 'Fruit, vegetables and grains help you grow. Water helps your body work well.',
    },
    {
      tag: 'Look',
      title: 'Look at your plate',
      lines: ['Try to eat many colors of food.', 'Sweets are fine sometimes, not all day.'],
      read: 'Try to eat many colors of food. Sweets are fine sometimes, not all day.',
    },
    [
      mc('bd-food-q1', 'Which snack helps your body grow?', 'An apple', 'A candy bar every hour', 'A bottle of soda', 'An apple is a healthy snack that helps you grow.', 'A bottle of soda'),
      sortQ('bd-food-q2', 'Sort each food into its group.', ['Everyday food', 'Sometimes treat'], [
        ['Carrot', 'Everyday food'],
        ['Apple', 'Everyday food'],
        ['Cake', 'Sometimes treat'],
      ], 'Carrots and apples are everyday foods. Cake is a sometimes treat.', 'Sometimes treat'),
      labelQ('bd-food-q3', 'Drag the word to finish the sentence.', '___ helps your body work and keeps you cool.', 'Water', 'Candy', 'Paint', 'Water helps your body work and keeps you cool.'),
      mc('bd-food-q4', 'Which drink is best for your body every day?', 'Water', 'Soda', 'Ice cream', 'Water is the best everyday drink.', 'Soda'),
      mc('bd-food-q5', 'What do fruit and vegetables give your body?', 'Vitamins and energy', 'Plastic', 'Germs', 'Fruit and vegetables give your body vitamins and energy.', 'Plastic'),
      mc('bd-food-q6', 'Why eat breakfast?', 'It gives you energy for the day', 'It makes you sleepy all day', 'It stops you growing', 'Breakfast gives you energy for the day.', 'It makes you sleepy all day'),
    ],
  ),
  sciLesson(
    BD, 3, 'bd-sleep', 'Sleep and Move', 'Sleep & Move', 'Sleep and movement keep your body healthy and strong.', 'b-sleep',
    {
      title: 'Sleep and move every day',
      lines: ['Sleep helps your body and brain rest.', 'Moving your body makes it strong.'],
      read: 'Sleep helps your body and brain rest. Moving your body makes it strong.',
    },
    {
      tag: 'Look',
      title: 'Look at your day',
      lines: ['Most kids need 9 to 12 hours of sleep.', 'Playing outside is good exercise.'],
      read: 'Most kids need 9 to 12 hours of sleep. Playing outside is good exercise.',
    },
    [
      mc('bd-sleep-q1', 'What does sleep help your body do?', 'Rest and grow', 'Turn blue', 'Stay awake forever', 'Sleep helps your body rest and grow.', 'Stay awake forever'),
      sortQ('bd-sleep-q2', 'Sort each choice by whether it helps your body.', ['Helps your body', 'Does not help your body'], [
        ['Playing outside', 'Helps your body'],
        ['Going to bed on time', 'Helps your body'],
        ['Sitting all day', 'Does not help your body'],
      ], 'Playing outside and sleeping on time help your body. Sitting all day does not.', 'Does not help your body'),
      labelQ('bd-sleep-q3', 'Drag the word to finish the sentence.', 'Running and playing is good ___.', 'exercise', 'sleep', 'candy', 'Running and playing is good exercise.'),
      mc('bd-sleep-q4', 'How much sleep do most kids need each night?', '9 to 12 hours', '1 hour', '24 hours', 'Most kids need 9 to 12 hours of sleep.', '1 hour'),
      mc('bd-sleep-q5', 'Which activity moves your whole body?', 'Riding a bike', 'Watching a screen all day', 'Lying still for hours', 'Riding a bike moves your whole body.', 'Lying still for hours'),
      mc('bd-sleep-q6', 'What happens if you do not get enough sleep?', 'You feel tired', 'You turn into a rock', 'You never grow', 'Without enough sleep you feel tired.', 'You turn into a rock'),
    ],
  ),
  sciLesson(
    BD, 4, 'bd-germs', 'Germs and Hand-Washing', 'Hand-Washing', 'Washing hands with soap and water removes germs.', 'b-germs',
    {
      title: 'Wash germs away',
      lines: ['Germs are tiny living things that can make you sick.', 'You cannot see germs without a microscope.'],
      read: 'Germs are tiny living things that can make you sick. You cannot see germs without a microscope.',
    },
    {
      tag: 'Look',
      title: 'Look at your hands',
      lines: ['Wash before you eat and after you use the toilet.', 'Scrub with soap for about 20 seconds.'],
      read: 'Wash before you eat and after you use the toilet. Scrub with soap for about 20 seconds.',
    },
    [
      mc('bd-germs-q1', 'What removes germs from your hands?', 'Soap and water', 'Dry sand', 'A pencil', 'Soap and water remove germs from your hands.', 'Dry sand'),
      orderQ('bd-germs-q2', 'Put the hand-washing steps in order.', [
        ['Wet your hands'],
        ['Rub with soap'],
        ['Rinse and dry'],
      ], 'Wet your hands, rub with soap, then rinse and dry.'),
      labelQ('bd-germs-q3', 'Drag the word to finish the sentence.', 'Wash your hands with soap and ___.', 'water', 'glue', 'sand', 'Wash your hands with soap and water.'),
      mc('bd-germs-q4', 'When should you wash your hands?', 'Before eating', 'Only once a year', 'Never', 'Wash your hands before eating.', 'Never'),
      mc('bd-germs-q5', 'Why does soap help wash hands?', 'It lifts germs off your skin', 'It paints your hands green', 'It makes your hands wet forever', 'Soap lifts germs off your skin so water can rinse them away.', 'It paints your hands green'),
      mc('bd-germs-q6', 'How long should you scrub your hands?', 'About 20 seconds', 'About 1 second', 'About 20 minutes', 'Scrub your hands for about 20 seconds.', 'About 1 second'),
    ],
  ),
  sciLesson(
    BD, 5, 'bd-teeth', 'Teeth', 'Teeth', 'Teeth help you bite and chew, so keep them clean.', 'b-teeth',
    {
      title: 'Teeth help you bite and chew',
      lines: ['Biting and chewing food starts with your teeth.', 'Brush your teeth two times a day.'],
      read: 'Biting and chewing food starts with your teeth. Brush your teeth two times a day.',
    },
    {
      tag: 'Look',
      title: 'Look at your smile',
      lines: ['A toothbrush reaches the front and back of teeth.', 'Sugary food can cause cavities.'],
      read: 'A toothbrush reaches the front and back of teeth. Sugary food can cause cavities.',
    },
    [
      mc('bd-teeth-q1', 'What do teeth help you do?', 'Bite and chew food', 'Hear music', 'Smell flowers', 'Teeth help you bite and chew food.', 'Hear music'),
      orderQ('bd-teeth-q2', 'Put the tooth-care steps in order.', [
        ['Put toothpaste on the brush'],
        ['Brush all your teeth'],
        ['Spit out the foam'],
      ], 'Put toothpaste on the brush, brush all your teeth, then spit out the foam.'),
      labelQ('bd-teeth-q3', 'Drag the word to finish the sentence.', 'Brush your teeth two times a ___.', 'day', 'year', 'month', 'Brush your teeth two times a day.'),
      mc('bd-teeth-q4', 'What can happen if you do not brush your teeth?', 'Cavities can form', 'Teeth turn into gold', 'Nothing at all', 'Cavities can form if you do not brush your teeth.', 'Teeth turn into gold'),
      mc('bd-teeth-q5', 'Which drink helps protect your teeth?', 'Water', 'Soda', 'Syrup', 'Water helps protect your teeth.', 'Soda'),
      mc('bd-teeth-q6', 'What is a cavity?', 'A hole in a tooth', 'A kind of toothbrush', 'A type of smile', 'A cavity is a hole in a tooth.', 'A kind of toothbrush'),
    ],
  ),
  sciLesson(
    BD, 6, 'bd-bones', 'Bones', 'Bones', 'Bones support your body and protect important parts.', 'b-bones',
    {
      title: 'Bones support your body',
      lines: ['Bones are hard and strong.', 'They help you stand and move.'],
      read: 'Bones are hard and strong. They help you stand and move.',
    },
    {
      tag: 'Look',
      title: 'Look at your body',
      lines: ['Your skull protects your brain.', 'Your ribs protect your heart and lungs.'],
      read: 'Your skull protects your brain. Your ribs protect your heart and lungs.',
    },
    [
      mc('bd-bones-q1', 'What do bones do for your body?', 'Support and protect it', 'Help you smell', 'Turn food into water', 'Bones support your body and protect important parts.', 'Help you smell'),
      labelQ('bd-bones-q2', 'Drag the word to finish the sentence.', 'Your ___ protects your brain.', 'skull', 'hand', 'knee', 'Your skull protects your brain.'),
      sortQ('bd-bones-q3', 'Sort each bone by what it does.', ['Protects', 'Helps you move'], [
        ['Skull', 'Protects'],
        ['Ribs', 'Protects'],
        ['Leg bones', 'Helps you move'],
      ], 'The skull and ribs protect parts inside you. Leg bones help you move.', 'Helps you move'),
      mc('bd-bones-q4', 'What is the hard part of your body that gives it shape?', 'Bones', 'Hair', 'Skin', 'Bones give your body its shape.', 'Hair'),
      mc('bd-bones-q5', 'What protects your heart and lungs?', 'Ribs', 'Fingers', 'Ears', 'Your ribs protect your heart and lungs.', 'Fingers'),
      mc('bd-bones-q6', 'What helps bones stay strong?', 'Exercise and healthy food', 'Sitting still forever', 'Eating only candy', 'Exercise and healthy food help bones stay strong.', 'Eating only candy'),
    ],
  ),
  sciLesson(
    BD, 7, 'bd-feelings', 'Feelings in My Body', 'Body Feelings', 'Feelings can show up in your body, and you can help yourself calm down.', 'b-feelings',
    {
      title: 'Feelings show up in your body',
      lines: ['When you are happy, your body may feel light.', 'When you are scared, your heart may beat fast.'],
      read: 'When you are happy, your body may feel light. When you are scared, your heart may beat fast.',
    },
    {
      tag: 'Look',
      title: 'Look inside',
      lines: ['Taking slow breaths can help you calm down.', 'Telling someone how you feel helps too.'],
      read: 'Taking slow breaths can help you calm down. Telling someone how you feel helps too.',
    },
    [
      mc('bd-feelings-q1', 'What may happen when you feel scared?', 'Your heart beats faster', 'Your hair turns blue', 'Your bones disappear', 'When you are scared, your heart may beat faster.', 'Your hair turns blue'),
      sortQ('bd-feelings-q2', 'Sort each sign by what your body may do.', ['Calm', 'Excited or scared'], [
        ['Slow breathing', 'Calm'],
        ['Fast heartbeat', 'Excited or scared'],
        ['Relaxed shoulders', 'Calm'],
      ], 'Slow breathing and relaxed shoulders are calm signs. A fast heartbeat can mean excited or scared.', 'Excited or scared'),
      labelQ('bd-feelings-q3', 'Drag the word to finish the sentence.', 'Taking slow ___ can help you calm down.', 'breaths', 'candies', 'loud steps', 'Taking slow breaths can help you calm down.'),
      mc('bd-feelings-q4', 'What can you do when you feel upset?', 'Tell a grown-up how you feel', 'Keep it inside forever', 'Run into the road', 'Telling a grown-up how you feel can help.', 'Run into the road'),
      mc('bd-feelings-q5', 'When you are happy, you may ___.', 'Smile', 'Cry sadly', 'Shake with fear', 'A happy person may smile.', 'Cry sadly'),
      mc('bd-feelings-q6', 'Where do you feel your feelings?', 'In your body and mind', 'Only in your shoes', 'Only in the sky', 'You feel feelings in your body and mind.', 'Only in your shoes'),
    ],
  ),
];
