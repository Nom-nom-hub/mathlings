import {
  labelQ,
  lifeLesson,
  mc,
  orderQ,
  sortQ,
  type LifeLesson,
  type LifeStyle,
} from './life';

const FK: LifeStyle = { worldId: 'food-kitchen', icon: 'food', color: '#6CC24A', colorDark: '#2E7A18' };
const MS: LifeStyle = { worldId: 'money-shops', icon: 'coins', color: '#D9A441', colorDark: '#8E620C' };
const GA: LifeStyle = { worldId: 'getting-along', icon: 'friends', color: '#B57BD8', colorDark: '#703C96' };

/* ------------------------------------------------------------------ */
/* 4. Food and the Kitchen                                             */
/* ------------------------------------------------------------------ */

export const FOOD_LESSONS: LifeLesson[] = [
  lifeLesson(
    FK, 0, 'fk-wash', 'Washing Fruit', 'Wash Fruit', 'Wash fruit before you eat it.', 'fkp-wash',
    { title: 'Wash fruit before you eat it', lines: ['Fruit can have dust on it.', 'Rinse it under clean water.'], read: 'Fruit can have dust on it. Rinse it under clean water.' },
    { tag: 'Look', title: 'Rinse and rub gently', lines: ['Rub the fruit with your hands.', 'Pat it dry with a clean cloth.'], read: 'Rub the fruit with your hands. Pat it dry with a clean cloth.' },
    [
      mc('fk-wash-q1', 'What should you do before you eat an apple?', 'Wash it', 'Hide it', 'Paint it', 'Wash fruit before you eat it.', 'Hide it', 'fkp-wash'),
      orderQ('fk-wash-q2', 'Put the fruit-washing steps in order.', [['Rinse under clean water'], ['Rub gently'], ['Pat it dry']], 'Rinse, rub gently, then pat it dry.'),
      sortQ('fk-wash-q3', 'Sort each thing by whether you should wash it first.', ['Wash first', 'Do not wash'], [['An apple', 'Wash first'], ['A pear', 'Wash first'], ['Bread', 'Do not wash']], 'Wash apples and pears. Bread does not need washing.'),
      mc('fk-wash-q4', 'What water should you use to wash fruit?', 'Clean water', 'Dirty water', 'Paint water', 'Use clean water to wash fruit.', 'Dirty water'),
      labelQ('fk-wash-q5', 'Drag the word to finish the sentence.', 'Rinse the fruit under clean ___.', 'water', 'sand', 'juice', 'Rinse the fruit under clean water.'),
      mc('fk-wash-q6', 'Who can help you cut fruit?', 'A grown-up', 'A baby', 'Nobody', 'Ask a grown-up to help cut fruit.', 'A baby'),
    ],
  ),
  lifeLesson(
    FK, 1, 'fk-safe', 'Safe and Unsafe to Eat', 'Safe to Eat', 'Some things are safe to eat and some are not.', 'fkp-safe',
    { title: 'Some things are not food', lines: ['Only eat food that a grown-up says is safe.', 'Do not eat buttons, soap or plant berries.'], read: 'Only eat food that a grown-up says is safe. Do not eat buttons, soap or plant berries.' },
    { tag: 'Look', title: 'Ask a grown-up if you are not sure', lines: ['If you are not sure, do not eat it.', 'Ask a grown-up you trust.'], read: 'If you are not sure, do not eat it. Ask a grown-up you trust.' },
    [
      mc('fk-safe-q1', 'What should you do if you are not sure something is food?', 'Ask a grown-up you trust', 'Eat it fast', 'Put it in your pocket', 'Ask a grown-up you trust if you are not sure.', 'Eat it fast', 'fkp-safe'),
      sortQ('fk-safe-q2', 'Sort each thing by whether it is safe to eat.', ['Safe to eat', 'Not safe to eat'], [['A clean apple', 'Safe to eat'], ['A button', 'Not safe to eat'], ['Soap', 'Not safe to eat']], 'A clean apple is food. Buttons and soap are not food.'),
      orderQ('fk-safe-q3', 'Put these steps in order when you find something you do not know.', [['Stop and look'], ['Do not eat it'], ['Ask a grown-up you trust']], 'Stop, do not eat it, then ask a grown-up you trust.'),
      mc('fk-safe-q4', 'Which one is food?', 'A banana', 'A coin', 'A marble', 'A banana is food. Coins and marbles are not.', 'A coin'),
      labelQ('fk-safe-q5', 'Drag the word to finish the sentence.', 'If you are not sure, ask a grown-up you ___.', 'trust', 'fight', 'hide', 'Ask a grown-up you trust.'),
      mc('fk-safe-q6', 'Should you eat berries from a wild bush?', 'No, ask a grown-up first', 'Yes, always', 'Yes, if they look nice', 'Do not eat wild berries. Ask a grown-up first.', 'Yes, always'),
    ],
  ),
  lifeLesson(
    FK, 2, 'fk-veg', 'Fruit and Vegetables', 'Fruit & Veg', 'Fruit and vegetables help your body grow.', 'fkp-veg',
    { title: 'Fruit and vegetables are good food', lines: ['Fruit can be sweet and juicy.', 'Vegetables can be crunchy and many colours.'], read: 'Fruit can be sweet and juicy. Vegetables can be crunchy and many colours.' },
    { tag: 'Look', title: 'Find them in the kitchen', lines: ['An apple is a fruit.', 'A carrot is a vegetable.'], read: 'An apple is a fruit. A carrot is a vegetable.' },
    [
      mc('fk-veg-q1', 'Which one is a fruit?', 'An apple', 'A carrot', 'A potato', 'An apple is a fruit.', 'A carrot', 'fkp-veg'),
      sortQ('fk-veg-q2', 'Sort each food into fruit or vegetable.', ['Fruit', 'Vegetable'], [['Banana', 'Fruit'], ['Carrot', 'Vegetable'], ['Broccoli', 'Vegetable']], 'Bananas are fruit. Carrots and broccoli are vegetables.'),
      mc('fk-veg-q3', 'Why are fruit and vegetables good for you?', 'They help your body grow', 'They make you sleepy all day', 'They are toys', 'Fruit and vegetables help your body grow.', 'They are toys'),
      labelQ('fk-veg-q4', 'Drag the word to finish the sentence.', 'A carrot is a ___.', 'vegetable', 'fruit', 'toy', 'A carrot is a vegetable.'),
      orderQ('fk-veg-q5', 'Put these snack steps in order.', [['Wash the fruit'], ['Peel it with a grown-up'], ['Eat it']], 'Wash, peel with a grown-up, then eat.'),
      mc('fk-veg-q6', 'Which one is a vegetable?', 'A carrot', 'An orange', 'A pear', 'A carrot is a vegetable.', 'An orange'),
    ],
  ),
  lifeLesson(
    FK, 3, 'fk-snack', 'A Simple Snack', 'Simple Snack', 'You can make a simple snack with no heat.', 'fkp-snack',
    { title: 'Make a snack with no heat', lines: ['Wash a piece of fruit and pat it dry.', 'Ask a grown-up to help cut soft fruit.'], read: 'Wash a piece of fruit and pat it dry. Ask a grown-up to help cut soft fruit.' },
    { tag: 'Look', title: 'A safe snack at the table', lines: ['Sit at the table to eat.', 'Put your snack on a clean plate.'], read: 'Sit at the table to eat. Put your snack on a clean plate.' },
    [
      mc('fk-snack-q1', 'Which snack needs no heat?', 'A washed banana', 'Hot soup', 'A cooked egg', 'A washed banana needs no heat.', 'Hot soup', 'fkp-snack'),
      orderQ('fk-snack-q2', 'Put these snack steps in order.', [['Wash your hands'], ['Wash the fruit'], ['Put it on a clean plate']], 'Wash your hands, wash the fruit, then put it on a clean plate.'),
      sortQ('fk-snack-q3', 'Sort each snack by whether it needs heat.', ['No heat', 'Needs heat'], [['A washed apple', 'No heat'], ['Bread with cheese', 'No heat'], ['Hot soup', 'Needs heat']], 'An apple and bread with cheese need no heat. Hot soup needs heat from a grown-up.'),
      mc('fk-snack-q4', 'Which tool should you use to spread cheese?', 'A clean knife with a grown-up', 'Scissors', 'A pencil', 'Use a clean knife with a grown-up to spread cheese.', 'Scissors'),
      labelQ('fk-snack-q5', 'Drag the word to finish the sentence.', 'Put your snack on a clean ___.', 'plate', 'floor', 'shoe', 'Put your snack on a clean plate.'),
      mc('fk-snack-q6', 'What should you do before you make a snack?', 'Wash your hands', 'Play in the mud', 'Touch the stove', 'Wash your hands before you make a snack.', 'Touch the stove'),
    ],
  ),
  lifeLesson(
    FK, 4, 'fk-table', 'Setting the Table', 'Set the Table', 'You can help set the table for a meal.', 'fkp-table',
    { title: 'Put each thing in its place', lines: ['Put a plate for each person.', 'Put a cup beside the plate.'], read: 'Put a plate for each person. Put a cup beside the plate.' },
    { tag: 'Look', title: 'The spoon and fork', lines: ['Put the fork on one side of the plate.', 'Put the spoon on the other side.'], read: 'Put the fork on one side of the plate. Put the spoon on the other side.' },
    [
      mc('fk-table-q1', 'What goes in the middle of each place?', 'A plate', 'A shoe', 'A book', 'A plate goes in the middle of each place.', 'A shoe', 'fkp-table'),
      sortQ('fk-table-q2', 'Sort each thing by where it goes on the table.', ['On the table', 'Not on the table'], [['Plate', 'On the table'], ['Cup', 'On the table'], ['Toy car', 'Not on the table']], 'Plates and cups go on the table. Toys do not.'),
      orderQ('fk-table-q3', 'Put the table-setting steps in order.', [['Wipe the table'], ['Place the plates'], ['Place the cups and spoons']], 'Wipe the table, place the plates, then place cups and spoons.'),
      mc('fk-table-q4', 'Where does a cup go?', 'Beside the plate', 'On the floor', 'Under the chair', 'A cup goes beside the plate.', 'On the floor'),
      labelQ('fk-table-q5', 'Drag the word to finish the sentence.', 'Put a ___ for each person.', 'plate', 'ball', 'coat', 'Put a plate for each person.'),
      mc('fk-table-q6', 'How can you help before a meal?', 'Set the table', 'Leave your things on it', 'Turn on the TV', 'You can set the table before a meal.', 'Leave your things on it'),
    ],
  ),
  lifeLesson(
    FK, 5, 'fk-clear', 'Clearing Up', 'Clear Up', 'Clear your plate and cup after you eat.', 'fkp-clear',
    { title: 'Clear up after a meal', lines: ['Put your cup and plate in the sink.', 'Wipe your spot at the table.'], read: 'Put your cup and plate in the sink. Wipe your spot at the table.' },
    { tag: 'Look', title: 'Ask before you help', lines: ['Ask a grown-up where things go.', 'Carry one thing at a time.'], read: 'Ask a grown-up where things go. Carry one thing at a time.' },
    [
      mc('fk-clear-q1', 'What can you do after you eat?', 'Clear your plate and cup', 'Leave food on the floor', 'Throw your cup', 'Clear your plate and cup after you eat.', 'Throw your cup', 'fkp-clear'),
      orderQ('fk-clear-q2', 'Put the clean-up steps in order.', [['Finish your food'], ['Carry your plate to the sink'], ['Wipe your spot']], 'Finish eating, carry your plate to the sink, then wipe your spot.'),
      sortQ('fk-clear-q3', 'Sort each action by whether it helps clear up.', ['Helps clear up', 'Does not help'], [['Put your cup in the sink', 'Helps clear up'], ['Wipe crumbs', 'Helps clear up'], ['Leave crumbs on the table', 'Does not help']], 'Putting cups away and wiping crumbs help. Leaving crumbs does not.'),
      mc('fk-clear-q4', 'How many things should you carry at once?', 'One thing at a time', 'Ten cups at once', 'All the plates at once', 'Carry one thing at a time so you do not drop it.', 'Ten cups at once'),
      labelQ('fk-clear-q5', 'Drag the word to finish the sentence.', 'Wipe your ___ at the table.', 'spot', 'shoe', 'window', 'Wipe your spot at the table.'),
      mc('fk-clear-q6', 'Who can tell you where dishes go?', 'A grown-up', 'A baby', 'A pet', 'Ask a grown-up where dishes go.', 'A baby'),
    ],
  ),
  lifeLesson(
    FK, 6, 'fk-chew', 'Why We Chew Slowly', 'Chew Slowly', 'Chew your food slowly and carefully.', 'fkp-chew',
    { title: 'Chew slowly and sit down', lines: ['Sit down while you eat.', 'Take small bites and chew well.'], read: 'Sit down while you eat. Take small bites and chew well.' },
    { tag: 'Look', title: 'Slow chewing helps you', lines: ['Chewing slowly helps you swallow safely.', 'It also helps you taste your food.'], read: 'Chewing slowly helps you swallow safely. It also helps you taste your food.' },
    [
      mc('fk-chew-q1', 'How should you chew your food?', 'Slowly and carefully', 'Very fast with a big bite', 'While running', 'Chew slowly and carefully.', 'While running', 'fkp-chew'),
      orderQ('fk-chew-q2', 'Put these steps in order.', [['Sit down'], ['Take a small bite'], ['Chew slowly']], 'Sit down, take a small bite, then chew slowly.'),
      sortQ('fk-chew-q3', 'Sort each action by whether it is safe while eating.', ['Safe', 'Not safe'], [['Sitting while eating', 'Safe'], ['Small bites', 'Safe'], ['Running while eating', 'Not safe']], 'Sitting and small bites are safe. Running while eating is not safe.'),
      mc('fk-chew-q4', 'Why should you take small bites?', 'So you can chew well', 'So you eat faster', 'So you can run', 'Small bites help you chew well.', 'So you eat faster'),
      labelQ('fk-chew-q5', 'Drag the word to finish the sentence.', 'Sit down and chew ___.', 'slowly', 'loudly', 'late', 'Sit down and chew slowly.'),
      mc('fk-chew-q6', 'What should you do if food is too hot?', 'Wait for it to cool', 'Eat it fast', 'Run with it', 'Wait for hot food to cool down.', 'Eat it fast'),
    ],
  ),
  lifeLesson(
    FK, 7, 'fk-manners', 'Please and Thank You', 'Please & Thank You', 'Use kind words at meals.', 'fkp-manners',
    { title: 'Kind words at the table', lines: ['Say please when you ask for something.', 'Say thank you when someone helps you.'], read: 'Say please when you ask for something. Say thank you when someone helps you.' },
    { tag: 'Look', title: 'Ask nicely and wait', lines: ['Wait for your turn to talk.', 'Ask nicely for more food.'], read: 'Wait for your turn to talk. Ask nicely for more food.' },
    [
      mc('fk-manners-q1', 'What do you say when you ask for more water?', 'Please', 'Nothing', 'Give me that now', 'Say please when you ask for something.', 'Nothing', 'fkp-manners'),
      sortQ('fk-manners-q2', 'Sort each sentence by whether it is kind at the table.', ['Kind words', 'Not kind'], [['Please pass the bread', 'Kind words'], ['Thank you for the meal', 'Kind words'], ['Give me that now', 'Not kind']], 'Please and thank you are kind. Giving orders is not kind.'),
      mc('fk-manners-q3', 'What do you say when someone passes you a cup?', 'Thank you', 'Nothing at all', 'Stop talking to me', 'Say thank you when someone helps you.', 'Nothing at all'),
      orderQ('fk-manners-q4', 'Put these steps in order when you want more food.', [['Finish what is on your plate'], ['Ask nicely with please'], ['Say thank you']], 'Finish first, ask nicely, then say thank you.'),
      labelQ('fk-manners-q5', 'Drag the word to finish the sentence.', 'Say ___ when someone helps you.', 'thank you', 'sorry', 'goodbye', 'Say thank you when someone helps you.'),
      mc('fk-manners-q6', 'What should you do while someone else is talking?', 'Wait and listen', 'Talk over them', 'Leave the table', 'Wait and listen while someone else is talking.', 'Talk over them'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 5. Money and Shops                                                  */
/* ------------------------------------------------------------------ */

export const MONEY_LESSONS: LifeLesson[] = [
  lifeLesson(
    MS, 0, 'ms-what', 'What Money Is', 'What Money Is', 'Money helps people buy things they need.', 'msp-what',
    { title: 'Money helps us buy things', lines: ['People use money to pay for food and clothes.', 'We use coins and notes as money.'], read: 'People use money to pay for food and clothes. We use coins and notes as money.' },
    { tag: 'Look', title: 'Money is not a toy', lines: ['Keep money away from your mouth.', 'Keep coins out of your pocket holes.'], read: 'Keep money away from your mouth. Keep coins safe in a purse or jar.' },
    [
      mc('ms-what-q1', 'What do people use money for?', 'To buy things they need', 'To eat for dinner', 'To wear on their feet', 'People use money to buy things they need.', 'To eat for dinner', 'msp-what'),
      sortQ('ms-what-q2', 'Sort each thing by whether it is money.', ['Money', 'Not money'], [['A coin', 'Money'], ['A note', 'Money'], ['A leaf', 'Not money']], 'Coins and notes are money. A leaf is not money.'),
      mc('ms-what-q3', 'Is money a toy?', 'No, keep it safe', 'Yes, always play with it', 'Yes, chew it', 'Money is not a toy. Keep it safe.', 'Yes, always play with it'),
      orderQ('ms-what-q4', 'Put these steps in order when you get money as a gift.', [['Say thank you'], ['Put it in a safe place'], ['Ask a grown-up before you spend it']], 'Say thank you, put it somewhere safe, then ask a grown-up before spending.'),
      labelQ('ms-what-q5', 'Drag the word to finish the sentence.', 'We use money to ___ for things.', 'pay', 'run', 'sleep', 'We use money to pay for things.'),
      mc('ms-what-q6', 'Who can help you keep money safe?', 'A grown-up you trust', 'A baby', 'Nobody', 'Ask a grown-up you trust to help keep money safe.', 'A baby'),
    ],
  ),
  lifeLesson(
    MS, 1, 'ms-coins', 'Coins and Notes', 'Coins & Notes', 'Money comes as coins and notes.', 'msp-coins',
    { title: 'Coins are small, notes are paper', lines: ['Coins are round and hard.', 'Notes are flat and paper-like.'], read: 'Coins are round and hard. Notes are flat and paper-like.' },
    { tag: 'Look', title: 'Look after money', lines: ['Keep coins in a purse or jar.', 'Keep notes flat and dry.'], read: 'Keep coins in a purse or jar. Keep notes flat and dry.' },
    [
      mc('ms-coins-q1', 'Which one is a coin?', 'A small round piece of metal', 'A sheet of paper with writing', 'A plastic toy car', 'A coin is a small round piece of metal.', 'A plastic toy car', 'msp-coins'),
      sortQ('ms-coins-q2', 'Sort each money by whether it is a coin or a note.', ['Coin', 'Note'], [['Round and metal', 'Coin'], ['Flat and paper-like', 'Note'], ['Round and hard', 'Coin']], 'Round metal pieces are coins. Flat paper-like money is a note.'),
      mc('ms-coins-q3', 'How should you keep a note?', 'Flat and dry', 'Wet and folded up', 'In your mouth', 'Keep notes flat and dry.', 'In your mouth'),
      orderQ('ms-coins-q4', 'Put these steps in order to check your money.', [['Lay the coins on the table'], ['Count them one by one'], ['Put them in the jar']], 'Lay them out, count one by one, then put them away.'),
      labelQ('ms-coins-q5', 'Drag the word to finish the sentence.', 'A coin is round and ___.', 'hard', 'soft', 'wet', 'A coin is round and hard.'),
      mc('ms-coins-q6', 'Where can you keep coins so they do not roll away?', 'In a purse or jar', 'On the floor', 'In your shoe', 'Keep coins in a purse or jar.', 'On the floor'),
    ],
  ),
  lifeLesson(
    MS, 2, 'ms-cheap', 'Cheap and Dear', 'Cheap & Dear', 'Some things cost less and some cost more.', 'msp-cheap',
    { title: 'Cheap means less, dear means more', lines: ['A cheap thing needs fewer coins.', 'A dear thing needs more coins.'], read: 'A cheap thing needs fewer coins. A dear thing needs more coins.' },
    { tag: 'Look', title: 'Compare before you buy', lines: ['Look at the price tag with a grown-up.', 'Choose what fits your plan.'], read: 'Look at the price tag with a grown-up. Choose what fits your plan.' },
    [
      mc('ms-cheap-q1', 'Which one is cheap?', 'One that needs fewer coins', 'One that needs many coins', 'One that is very big', 'A cheap thing needs fewer coins.', 'One that needs many coins', 'msp-cheap'),
      sortQ('ms-cheap-q2', 'Sort each choice by whether it is cheap or dear.', ['Cheap', 'Dear'], [['A small pencil for 1 coin', 'Cheap'], ['A big toy for 9 coins', 'Dear'], ['A sticker for 1 coin', 'Cheap']], 'One-coin things are cheap. A nine-coin toy is dear.'),
      orderQ('ms-cheap-q3', 'Put these shopping steps in order.', [['Choose what you want'], ['Look at the price with a grown-up'], ['Pick the one that fits your coins']], 'Choose, look at the price, then pick what fits your coins.'),
      mc('ms-cheap-q4', 'Which costs more coins?', 'A dear thing', 'A cheap thing', 'Both cost the same', 'A dear thing costs more coins.', 'A cheap thing'),
      labelQ('ms-cheap-q5', 'Drag the word to finish the sentence.', 'A cheap thing needs ___ coins.', 'fewer', 'more', 'all', 'A cheap thing needs fewer coins.'),
      mc('ms-cheap-q6', 'Who can help you read a price tag?', 'A grown-up', 'A baby', 'A pet', 'Ask a grown-up to help read a price tag.', 'A baby'),
    ],
  ),
  lifeLesson(
    MS, 3, 'ms-needs', 'Needs and Wants', 'Needs & Wants', 'Needs are things we must have; wants are nice to have.', 'msp-needs',
    { title: 'Needs come first', lines: ['Food, water and clothes are needs.', 'Toys and treats are wants.'], read: 'Food, water and clothes are needs. Toys and treats are wants.' },
    { tag: 'Look', title: 'Plan with a grown-up', lines: ['Buy needs before wants.', 'Ask a grown-up before you spend.'], read: 'Buy needs before wants. Ask a grown-up before you spend.' },
    [
      mc('ms-needs-q1', 'Which one is a need?', 'Food', 'A toy car', 'A sticker', 'Food is a need.', 'A toy car', 'msp-needs'),
      sortQ('ms-needs-q2', 'Sort each thing into need or want.', ['Need', 'Want'], [['Water', 'Need'], ['A warm coat', 'Need'], ['A toy', 'Want']], 'Water and a warm coat are needs. A toy is a want.'),
      mc('ms-needs-q3', 'Which one is a want?', 'A new toy', 'Clean water', 'A coat in winter', 'A new toy is a want.', 'Clean water'),
      orderQ('ms-needs-q4', 'Put these steps in order when you plan to spend.', [['List what you need'], ['List what you want'], ['Buy needs first']], 'List needs, list wants, then buy needs first.'),
      labelQ('ms-needs-q5', 'Drag the word to finish the sentence.', 'Food and water are ___.', 'needs', 'wants', 'toys', 'Food and water are needs.'),
      mc('ms-needs-q6', 'What should you do before you buy a want?', 'Ask a grown-up', 'Spend all your coins fast', 'Hide it', 'Ask a grown-up before you buy a want.', 'Spend all your coins fast'),
    ],
  ),
  lifeLesson(
    MS, 4, 'ms-save', 'Saving in a Jar', 'Saving Jar', 'You can save coins in a jar for later.', 'msp-save',
    { title: 'Save a little at a time', lines: ['Put a coin in the jar when you can.', 'Watch your savings grow.'], read: 'Put a coin in the jar when you can. Watch your savings grow.' },
    { tag: 'Look', title: 'Wait and plan', lines: ['Decide what you are saving for.', 'Do not open the jar for every want.'], read: 'Decide what you are saving for. Do not open the jar for every want.' },
    [
      mc('ms-save-q1', 'Where can you save coins at home?', 'In a jar', 'In the bin', 'In the garden', 'You can save coins in a jar at home.', 'In the bin', 'msp-save'),
      orderQ('ms-save-q2', 'Put these saving steps in order.', [['Choose a goal'], ['Put coins in the jar'], ['Count your savings']], 'Choose a goal, put coins in the jar, then count your savings.'),
      sortQ('ms-save-q3', 'Sort each action by whether it helps you save.', ['Helps save', 'Does not help'], [['Put a coin in the jar', 'Helps save'], ['Wait for your goal', 'Helps save'], ['Spend every coin today', 'Does not help']], 'Putting coins in the jar and waiting help. Spending every coin does not.'),
      mc('ms-save-q4', 'What should you do first when you want to save?', 'Choose what you are saving for', 'Buy candy today', 'Lose your jar', 'Choose a goal first.', 'Lose your jar'),
      labelQ('ms-save-q5', 'Drag the word to finish the sentence.', 'Put a coin in the ___.', 'jar', 'shoe', 'sink', 'Put a coin in the jar.'),
      mc('ms-save-q6', 'If you have 3 coins in the jar and add 2 more, how many coins?', '5 coins', '3 coins', '1 coin', 'Three coins plus two coins makes five coins.', '3 coins'),
    ],
  ),
  lifeLesson(
    MS, 5, 'ms-pay', 'Paying at a Shop', 'Pay at a Shop', 'At a shop you choose, pay and take your things.', 'msp-pay',
    { title: 'Pay at the shop', lines: ['Give the money to the shop helper.', 'Wait for your change and receipt.'], read: 'Give the money to the shop helper. Wait for your change and receipt.' },
    { tag: 'Look', title: 'Stay with your grown-up', lines: ['Hold the basket or trolley.', 'Stay close to your grown-up.'], read: 'Hold the basket or trolley. Stay close to your grown-up.' },
    [
      mc('ms-pay-q1', 'Who do you give your money to at a shop?', 'The shop helper', 'A baby', 'Nobody', 'Give your money to the shop helper.', 'A baby', 'msp-pay'),
      orderQ('ms-pay-q2', 'Put these shop steps in order.', [['Choose what you need'], ['Pay at the till'], ['Take your change and bag']], 'Choose, pay, then take your change and bag.'),
      sortQ('ms-pay-q3', 'Sort each action by whether it is safe at a shop.', ['Safe at a shop', 'Not safe'], [['Stay with your grown-up', 'Safe at a shop'], ['Wait your turn in line', 'Safe at a shop'], ['Run out of the door', 'Not safe']], 'Staying close and waiting your turn are safe. Running out is not safe.'),
      mc('ms-pay-q4', 'What should you do while you wait in line?', 'Wait your turn', 'Push in front', 'Shout', 'Wait your turn in line.', 'Push in front'),
      labelQ('ms-pay-q5', 'Drag the word to finish the sentence.', 'Give the money to the shop ___.', 'helper', 'window', 'floor', 'Give the money to the shop helper.'),
      mc('ms-pay-q6', 'What do you say when the shop helper gives you your things?', 'Thank you', 'Nothing', 'Give me more', 'Say thank you.', 'Nothing'),
    ],
  ),
  lifeLesson(
    MS, 6, 'ms-change', 'Counting Change', 'Counting Change', 'Change is the money you get back.', 'msp-change',
    { title: 'Change comes back to you', lines: ['If you pay more than the price, you get change.', 'Count the coins with a grown-up.'], read: 'If you pay more than the price, you get change. Count the coins with a grown-up.' },
    { tag: 'Look', title: 'Small coin counts', lines: ['A 3-coin snack paid with 5 coins gives 2 coins back.', 'Always count slowly.'], read: 'A 3-coin snack paid with 5 coins gives 2 coins back. Always count slowly.' },
    [
      mc('ms-change-q1', 'What is change?', 'The money you get back', 'A new toy', 'A kind of bag', 'Change is the money you get back.', 'A new toy', 'msp-change'),
      orderQ('ms-change-q2', 'Put these steps in order to count change.', [['Say the price'], ['Count the coins you pay'], ['Count the coins you get back']], 'Say the price, count what you pay, then count your change.'),
      mc('ms-change-q3', 'A snack costs 3 coins. You pay 5 coins. How many coins back?', '2 coins', '8 coins', '3 coins', 'Five take away three leaves two coins.', '8 coins'),
      sortQ('ms-change-q4', 'Sort each action by whether it helps you count change.', ['Helps counting', 'Does not help'], [['Count slowly', 'Helps counting'], ['Use your fingers to count', 'Helps counting'], ['Rush and guess', 'Does not help']], 'Counting slowly and using fingers help. Rushing does not.'),
      labelQ('ms-change-q5', 'Drag the word to finish the sentence.', 'Count your change with a ___.', 'grown-up', 'baby', 'pet', 'Count your change with a grown-up.'),
      mc('ms-change-q6', 'A toy costs 4 coins. You pay 6 coins. How many coins back?', '2 coins', '4 coins', '10 coins', 'Six take away four leaves two coins.', '10 coins'),
    ],
  ),
  lifeLesson(
    MS, 7, 'ms-wait', 'Waiting for What You Want', 'Wait for It', 'Sometimes we wait for the things we want.', 'msp-wait',
    { title: 'Waiting is a grown-up skill', lines: ['You can save or wait for a want.', 'Waiting helps you choose well.'], read: 'You can save or wait for a want. Waiting helps you choose well.' },
    { tag: 'Look', title: 'What to do while you wait', lines: ['Take a deep breath.', 'Think about your plan or play quietly.'], read: 'Take a deep breath. Think about your plan or play quietly.' },
    [
      mc('ms-wait-q1', 'What can you do when you must wait for a want?', 'Save coins and wait', 'Grab it now', 'Cry until you get it', 'Save coins and wait for what you want.', 'Grab it now', 'msp-wait'),
      sortQ('ms-wait-q2', 'Sort each action by whether it helps you wait calmly.', ['Helps waiting', 'Does not help'], [['Take a deep breath', 'Helps waiting'], ['Play quietly', 'Helps waiting'], ['Shout at everyone', 'Does not help']], 'Deep breaths and quiet play help. Shouting does not.'),
      orderQ('ms-wait-q3', 'Put these steps in order when you want something now.', [['Stop and breathe'], ['Ask a grown-up'], ['Wait for your turn or save up']], 'Stop and breathe, ask a grown-up, then wait or save up.'),
      mc('ms-wait-q4', 'What does saving help you do?', 'Buy something later', 'Lose your coins', 'Eat coins', 'Saving helps you buy something later.', 'Eat coins'),
      labelQ('ms-wait-q5', 'Drag the word to finish the sentence.', 'Sometimes we have to ___.', 'wait', 'run', 'shout', 'Sometimes we have to wait.'),
      mc('ms-wait-q6', 'If you wait and save, how do you feel later?', 'Proud', 'Angry', 'Sad', 'Waiting and saving can make you feel proud.', 'Angry'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 6. Getting Along                                                    */
/* ------------------------------------------------------------------ */

export const ALONG_LESSONS: LifeLesson[] = [
  lifeLesson(
    GA, 0, 'ga-turns', 'Taking Turns', 'Take Turns', 'Taking turns is fair for everyone.', 'gap-turns',
    { title: 'Take turns and wait', lines: ['Wait until it is your turn.', 'Then let the next person have a turn.'], read: 'Wait until it is your turn. Then let the next person have a turn.' },
    { tag: 'Look', title: 'Turns at home and at school', lines: ['Take turns with a game.', 'Take turns with the talking stick or toy.'], read: 'Take turns with a game. Take turns with the talking toy.' },
    [
      mc('ga-turns-q1', 'What does taking turns mean?', 'Letting each person have a go', 'Keeping the toy all day', 'Never sharing', 'Taking turns means letting each person have a go.', 'Keeping the toy all day', 'gap-turns'),
      sortQ('ga-turns-q2', 'Sort each action by whether it is taking turns.', ['Taking turns', 'Not taking turns'], [['Wait for your go', 'Taking turns'], ['Pass the toy on', 'Taking turns'], ['Hold the toy all day', 'Not taking turns']], 'Waiting and passing the toy on are taking turns. Holding it all day is not.'),
      orderQ('ga-turns-q3', 'Put the steps in order for a game.', [['Wait for your turn'], ['Have your go'], ['Pass the turn to the next person']], 'Wait, have your go, then pass the turn on.'),
      mc('ga-turns-q4', 'How do you feel when someone lets you have a turn?', 'Happy and included', 'Angry', 'Left out', 'Taking turns helps everyone feel included.', 'Left out'),
      labelQ('ga-turns-q5', 'Drag the word to finish the sentence.', 'We take turns so it is ___.', 'fair', 'loud', 'late', 'We take turns so it is fair.'),
      mc('ga-turns-q6', 'What can you say when you want a turn?', 'Can I have a turn next, please?', 'Give me that now!', 'Nothing, just grab it', 'Ask nicely: can I have a turn next, please?', 'Nothing, just grab it'),
    ],
  ),
  lifeLesson(
    GA, 1, 'ga-share', 'Sharing', 'Sharing', 'Sharing means letting others use something too.', 'gap-share',
    { title: 'Share what you have', lines: ['You can share a snack or a toy.', 'You can share a book with a friend.'], read: 'You can share a snack or a toy. You can share a book with a friend.' },
    { tag: 'Look', title: 'Sharing is caring', lines: ['Take turns with the toy.', 'Ask before you use something that is not yours.'], read: 'Take turns with the toy. Ask before you use something that is not yours.' },
    [
      mc('ga-share-q1', 'What does sharing mean?', 'Letting others use something too', 'Keeping everything for yourself', 'Hiding your toys', 'Sharing means letting others use something too.', 'Keeping everything for yourself', 'gap-share'),
      sortQ('ga-share-q2', 'Sort each action by whether it is sharing.', ['Sharing', 'Not sharing'], [['Split the biscuits', 'Sharing'], ['Take turns with the ball', 'Sharing'], ['Hide all the books', 'Not sharing']], 'Splitting and taking turns are sharing. Hiding books is not.'),
      mc('ga-share-q3', 'What should you do before you use a friend’s toy?', 'Ask first', 'Grab it', 'Hide it', 'Ask first before you use a friend’s toy.', 'Grab it'),
      orderQ('ga-share-q4', 'Put these steps in order when you share a game.', [['Choose a game together'], ['Take turns'], ['Put it away together']], 'Choose together, take turns, then put it away together.'),
      labelQ('ga-share-q5', 'Drag the word to finish the sentence.', 'Sharing means letting others use it ___.', 'too', 'never', 'only', 'Sharing means letting others use it too.'),
      mc('ga-share-q6', 'How does a friend feel when you share?', 'Happy', 'Angry', 'Afraid', 'Sharing makes friends feel happy.', 'Angry'),
    ],
  ),
  lifeLesson(
    GA, 2, 'ga-sorry', 'Saying Sorry', 'Say Sorry', 'Say sorry when you make a mistake or hurt someone.', 'gap-sorry',
    { title: 'A real sorry helps', lines: ['Look at the person and say sorry.', 'Ask what you can do to make it better.'], read: 'Look at the person and say sorry. Ask what you can do to make it better.' },
    { tag: 'Look', title: 'Fix it if you can', lines: ['If you broke something, help tidy it.', 'Try not to do it again.'], read: 'If you broke something, help tidy it. Try not to do it again.' },
    [
      mc('ga-sorry-q1', 'What should you do if you hurt a friend by mistake?', 'Say sorry and help', 'Ignore them', 'Laugh at them', 'Say sorry and help make it better.', 'Ignore them', 'gap-sorry'),
      orderQ('ga-sorry-q2', 'Put these steps in order after a mistake.', [['Say sorry'], ['Ask how to help'], ['Try not to do it again']], 'Say sorry, ask how to help, then try not to do it again.'),
      sortQ('ga-sorry-q3', 'Sort each action by whether it is a real apology.', ['Real sorry', 'Not a real sorry'], [['Look and say sorry', 'Real sorry'], ['Help fix the mess', 'Real sorry'], ['Say sorry and run away', 'Not a real sorry']], 'A real sorry looks at the person and helps. Running away is not a real sorry.'),
      mc('ga-sorry-q4', 'What tone of voice helps when you say sorry?', 'A calm, kind voice', 'A loud shout', 'A silly laugh', 'Use a calm, kind voice when you say sorry.', 'A loud shout'),
      labelQ('ga-sorry-q5', 'Drag the word to finish the sentence.', 'Say sorry and help make it ___.', 'better', 'worse', 'bigger', 'Say sorry and help make it better.'),
      mc('ga-sorry-q6', 'If you broke a cup by mistake, what can you do?', 'Tell a grown-up and help tidy', 'Hide it', 'Blame someone else', 'Tell a grown-up and help tidy up.', 'Hide it'),
    ],
  ),
  lifeLesson(
    GA, 3, 'ga-listen', 'Listening', 'Listening', 'Listening means looking and thinking about what someone says.', 'gap-listen',
    { title: 'Listen with your whole body', lines: ['Look at the speaker.', 'Keep your body calm and quiet.'], read: 'Look at the speaker. Keep your body calm and quiet.' },
    { tag: 'Look', title: 'Show you heard them', lines: ['Nod or say yes.', 'Ask a question if you did not understand.'], read: 'Nod or say yes. Ask a question if you did not understand.' },
    [
      mc('ga-listen-q1', 'What does listening mean?', 'Looking and thinking about what someone says', 'Talking over them', 'Walking away', 'Listening means looking and thinking about what someone says.', 'Talking over them', 'gap-listen'),
      sortQ('ga-listen-q2', 'Sort each action by whether it helps you listen.', ['Helps listening', 'Does not help'], [['Look at the speaker', 'Helps listening'], ['Stay quiet', 'Helps listening'], ['Shout over them', 'Does not help']], 'Looking and staying quiet help. Shouting over someone does not.'),
      orderQ('ga-listen-q3', 'Put these steps in order when someone talks to you.', [['Stop what you are doing'], ['Look and listen'], ['Say what you heard']], 'Stop, look and listen, then say what you heard.'),
      mc('ga-listen-q4', 'What can you do if you did not understand?', 'Ask a question', 'Pretend you heard', 'Walk away', 'Ask a question if you did not understand.', 'Pretend you heard'),
      labelQ('ga-listen-q5', 'Drag the word to finish the sentence.', 'Listen with your whole ___.', 'body', 'sandwich', 'shoe', 'Listen with your whole body.'),
      mc('ga-listen-q6', 'What should you do while a friend is talking?', 'Wait and listen', 'Talk over them', 'Look at your shoes', 'Wait and listen while a friend is talking.', 'Talk over them'),
    ],
  ),
  lifeLesson(
    GA, 4, 'ga-words', 'Using Words When Angry', 'Use Words', 'You can use calm words when you feel angry.', 'gap-words',
    { title: 'Angry feelings are okay', lines: ['Everyone feels angry sometimes.', 'It is not okay to hit or shout at people.'], read: 'Everyone feels angry sometimes. It is not okay to hit or shout at people.' },
    { tag: 'Look', title: 'Use your words', lines: ['Say: I feel angry because...', 'Ask a grown-up for help if you need it.'], read: 'Say: I feel angry because... Ask a grown-up for help if you need it.' },
    [
      mc('ga-words-q1', 'What can you do when you feel angry?', 'Use calm words', 'Hit someone', 'Break a toy', 'Use calm words when you feel angry.', 'Hit someone', 'gap-words'),
      orderQ('ga-words-q2', 'Put these steps in order when you feel angry.', [['Stop and breathe'], ['Say how you feel'], ['Ask for help if you need it']], 'Stop and breathe, say how you feel, then ask for help.'),
      sortQ('ga-words-q3', 'Sort each action by whether it is okay when angry.', ['Okay', 'Not okay'], [['Take a deep breath', 'Okay'], ['Say I feel cross', 'Okay'], ['Hit someone', 'Not okay']], 'Breathing and using words are okay. Hitting is not okay.'),
      mc('ga-words-q4', 'Which sentence uses words well?', 'I feel angry because it is too loud', 'Shut up!', 'I will hit you', 'Say how you feel with calm words.', 'Shut up!'),
      labelQ('ga-words-q5', 'Drag the word to finish the sentence.', 'Feeling angry is ___.', 'okay', 'bad', 'wrong', 'Feeling angry is okay. Hitting is not okay.'),
      mc('ga-words-q6', 'Who can help you when your feelings are too big?', 'A grown-up you trust', 'A baby', 'Nobody', 'Ask a grown-up you trust for help.', 'A baby'),
    ],
  ),
  lifeLesson(
    GA, 5, 'ga-help', 'Helping at Home', 'Help at Home', 'You can help at home with small jobs.', 'gap-help',
    { title: 'Small hands can help', lines: ['You can put your toys away.', 'You can help set the table.'], read: 'You can put your toys away. You can help set the table.' },
    { tag: 'Look', title: 'Ask what needs doing', lines: ['Ask a grown-up what you can do.', 'Do your job with care.'], read: 'Ask a grown-up what you can do. Do your job with care.' },
    [
      mc('ga-help-q1', 'Which job can a kid do at home?', 'Put toys away', 'Fix the roof', 'Cook with hot oil', 'Kids can put toys away.', 'Fix the roof', 'gap-help'),
      sortQ('ga-help-q2', 'Sort each job by whether a kid can do it safely.', ['Kid can help', 'Ask a grown-up'], [['Put toys away', 'Kid can help'], ['Set the table', 'Kid can help'], ['Carry a hot pan', 'Ask a grown-up']], 'Putting toys away and setting the table are safe jobs. A hot pan needs a grown-up.'),
      orderQ('ga-help-q3', 'Put these tidy-up steps in order.', [['Ask what needs doing'], ['Put toys in the box'], ['Say done']], 'Ask, put the toys away, then say done.'),
      mc('ga-help-q4', 'Who should do jobs with heat or sharp tools?', 'A grown-up', 'A kid alone', 'A baby', 'A grown-up does jobs with heat or sharp tools.', 'A kid alone'),
      labelQ('ga-help-q5', 'Drag the word to finish the sentence.', 'You can help ___ the table.', 'set', 'break', 'paint', 'You can help set the table.'),
      mc('ga-help-q6', 'How does helping make a grown-up feel?', 'Grateful', 'Angry', 'Bored', 'Helping makes a grown-up feel grateful.', 'Angry'),
    ],
  ),
  lifeLesson(
    GA, 6, 'ga-rule', 'Following a Simple Rule', 'Follow a Rule', 'Rules help everyone stay safe and kind.', 'gap-rule',
    { title: 'Rules keep us safe', lines: ['Walk inside the house.', 'Wait your turn to talk.'], read: 'Walk inside the house. Wait your turn to talk.' },
    { tag: 'Look', title: 'Ask why a rule is there', lines: ['Rules help us stay safe.', 'Rules help us get along.'], read: 'Rules help us stay safe. Rules help us get along.' },
    [
      mc('ga-rule-q1', 'Why do we have rules?', 'To stay safe and kind', 'To make life hard', 'To stop all fun', 'Rules help everyone stay safe and kind.', 'To make life hard', 'gap-rule'),
      sortQ('ga-rule-q2', 'Sort each action by whether it follows a simple rule.', ['Follows a rule', 'Breaks a rule'], [['Walk inside', 'Follows a rule'], ['Wait your turn', 'Follows a rule'], ['Run near the road', 'Breaks a rule']], 'Walking inside and waiting your turn follow rules. Running near the road breaks a safety rule.'),
      mc('ga-rule-q3', 'Which one is a safe rule inside?', 'Walk', 'Jump on the sofa', 'Throw a ball at a lamp', 'Walk inside the house.', 'Jump on the sofa'),
      orderQ('ga-rule-q4', 'Put these steps in order when you do not understand a rule.', [['Stop and listen'], ['Ask a grown-up what it means'], ['Follow the rule']], 'Stop, ask what it means, then follow the rule.'),
      labelQ('ga-rule-q5', 'Drag the word to finish the sentence.', 'Rules help us stay ___.', 'safe', 'loud', 'late', 'Rules help us stay safe.'),
      mc('ga-rule-q6', 'What should you do if a friend breaks a rule?', 'Remind them kindly', 'Shout at them', 'Break more rules', 'Remind them kindly about the rule.', 'Break more rules'),
    ],
  ),
  lifeLesson(
    GA, 7, 'ga-friend', 'Being a Good Friend', 'Good Friend', 'A good friend is kind, listens and helps.', 'gap-friend',
    { title: 'Be a good friend', lines: ['A good friend shares and takes turns.', 'A good friend listens and says sorry.'], read: 'A good friend shares and takes turns. A good friend listens and says sorry.' },
    { tag: 'Look', title: 'Friends help each other', lines: ['Ask a friend how they feel.', 'Help a friend who is sad.'], read: 'Ask a friend how they feel. Help a friend who is sad.' },
    [
      mc('ga-friend-q1', 'What does a good friend do?', 'Shares and listens', 'Takes all the toys', 'Ignores you', 'A good friend shares and listens.', 'Takes all the toys', 'gap-friend'),
      sortQ('ga-friend-q2', 'Sort each action by whether it makes someone a good friend.', ['Good friend', 'Not a good friend'], [['Take turns', 'Good friend'], ['Listen when you are sad', 'Good friend'], ['Laugh when you fall', 'Not a good friend']], 'Taking turns and listening are friendly. Laughing at someone is not.'),
      orderQ('ga-friend-q3', 'Put these steps in order when a friend is sad.', [['Notice they are sad'], ['Ask how they feel'], ['Stay and help or get a grown-up']], 'Notice, ask how they feel, then help or get a grown-up.'),
      mc('ga-friend-q4', 'What can you do if a friend wants the same toy?', 'Take turns', 'Grab it first', 'Hide it', 'Take turns with the toy.', 'Grab it first'),
      labelQ('ga-friend-q5', 'Drag the word to finish the sentence.', 'A good friend is ___.', 'kind', 'mean', 'loud', 'A good friend is kind.'),
      mc('ga-friend-q6', 'If you do not agree with a friend, what can you do?', 'Talk about it calmly', 'Shout at them', 'Stop being friends forever', 'Talk about it calmly.', 'Shout at them'),
    ],
  ),
];
