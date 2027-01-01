import {
  labelQ,
  mc,
  orderQ,
  sortQ,
  trailLesson,
  type TrailLesson,
  type TrailStyle,
} from './world-trail';

const WW: TrailStyle = { worldId: 'weather-world', icon: 'worldweather', color: '#5B9BE8', colorDark: '#2358A8' };
const PP: TrailStyle = { worldId: 'people-places', icon: 'people', color: '#C86A9A', colorDark: '#8E3464' };
const TC: TrailStyle = { worldId: 'taking-care', icon: 'care', color: '#1FA89A', colorDark: '#0B7068' };

/* ------------------------------------------------------------------ */
/* 4. Weather Around the World                                         */
/* ------------------------------------------------------------------ */

export const WEATHER_WORLD_LESSONS: TrailLesson[] = [
  trailLesson(
    WW, 0, 'ww-hotcold', 'Hot and Cold Places', 'Hot & Cold', 'Some places are hot and some are cold.', 'wwp-hotcold',
    { title: 'Places can be hot or cold', lines: ['Near the equator, many places are hot.', 'Near the poles, many places are cold.'], read: 'Places near the equator are hot. Places near the poles are cold.' },
    { tag: 'Look', title: 'Hot and cold today', lines: ['A hot place can still have a cool night.', 'A cold place can still have a sunny day.'], read: 'A hot place can have a cool night. A cold place can have a sunny day.' },
    [
      mc('ww-hotcold-q1', 'Where are many places very hot?', 'Near the equator', 'Near the North Pole', 'On a glacier', 'Places near the equator get strong sun all year.', 'Near the North Pole', 'wwp-hotcold'),
      sortQ('ww-hotcold-q2', 'Sort each place by how it usually feels.', ['Hot', 'Cold'], [['A sunny desert', 'Hot'], ['The icy Arctic', 'Cold'], ['A snowy mountain top', 'Cold']], 'Deserts are often hot. The Arctic and snowy mountain tops are cold.', 'Cold'),
      mc('ww-hotcold-q3', 'What do people wear in a cold place?', 'Warm coats and hats', 'Swim suits only', 'Sandals only', 'Warm clothes keep you safe in cold air.', 'Swim suits only'),
      mc('ww-hotcold-q4', 'Which place is cold?', 'The North Pole', 'The Sahara Desert', 'A tropical beach', 'The North Pole is covered in ice and snow.', 'The Sahara Desert'),
      labelQ('ww-hotcold-q5', 'Drag the word to finish the sentence.', 'Near the poles, the weather is usually ___.', 'cold', 'hot', 'dry', 'Near the poles it is usually cold.'),
      mc('ww-hotcold-q6', 'Which one helps you stay cool in hot sun?', 'A shady hat and water', 'A thick wool coat', 'A hot fire', 'A hat and water help you stay cool and safe.', 'A thick wool coat'),
    ],
  ),
  trailLesson(
    WW, 1, 'ww-rain', 'Rainy Places', 'Rainy', 'Some places get a lot of rain.', 'wwp-rain',
    { title: 'Some places are very rainy', lines: ['Rain forests get rain almost every day.', 'Other places get very little rain.'], read: 'Rain forests get rain almost every day. Some places get very little rain.' },
    { tag: 'Look', title: 'Rain gear', lines: ['A raincoat and boots keep you dry.', 'Rain fills rivers and helps plants grow.'], read: 'A raincoat and boots keep you dry. Rain helps plants grow.' },
    [
      mc('ww-rain-q1', 'Which place often gets rain almost every day?', 'A rain forest', 'A desert', 'A dry cave', 'Rain forests are wet and warm, with rain almost every day.', 'A desert', 'wwp-rain'),
      sortQ('ww-rain-q2', 'Sort each place by how much rain it usually gets.', ['Lots of rain', 'Very little rain'], [['Rain forest', 'Lots of rain'], ['Desert', 'Very little rain'], ['Dry valley', 'Very little rain']], 'Rain forests are wet. Deserts and dry valleys get very little rain.', 'Very little rain'),
      mc('ww-rain-q3', 'What keeps you dry in rain?', 'A raincoat', 'A paper hat', 'A fan', 'A raincoat keeps rain off your clothes.', 'A paper hat'),
      mc('ww-rain-q4', 'What do many rainy places have?', 'Green plants', 'Only sand', 'Ice all year', 'Rain helps many plants grow green and strong.', 'Only sand'),
      orderQ('ww-rain-q5', 'Put these rain steps in order.', [['Clouds gather in the sky'], ['Rain falls down'], ['Puddles form on the ground']], 'Clouds gather, rain falls, and puddles form.'),
      mc('ww-rain-q6', 'Which one is a rainy-day tool?', 'An umbrella', 'A kite', 'Sunglasses', 'An umbrella keeps you dry in rain.', 'Sunglasses'),
    ],
  ),
  trailLesson(
    WW, 2, 'ww-snow', 'Snow', 'Snow', 'Snow is frozen water that falls from clouds.', 'wwp-snow',
    { title: 'Snow falls when it is very cold', lines: ['Snow is made of tiny ice crystals.', 'Snow covers the ground in cold places.'], read: 'Snow is frozen water. It falls when the air is very cold.' },
    { tag: 'Look', title: 'Snow safety', lines: ['Wear gloves, a hat and warm boots.', 'Snow can be fun, but ice can be slippery.'], read: 'Wear gloves and warm boots in snow. Ice can be slippery.' },
    [
      mc('ww-snow-q1', 'What is snow made of?', 'Tiny ice crystals', 'Warm sand', 'Green leaves', 'Snow is made of tiny pieces of ice.', 'Warm sand', 'wwp-snow'),
      mc('ww-snow-q2', 'When does snow fall?', 'When it is very cold', 'When it is very hot', 'Only in summer', 'Snow falls when the air is very cold.', 'Only in summer'),
      sortQ('ww-snow-q3', 'Sort each thing by whether it is right for snow.', ['Good for snow', 'Not for snow'], [['Warm boots', 'Good for snow'], ['Gloves', 'Good for snow'], ['Swim suit', 'Not for snow']], 'Warm boots and gloves are good for snow. A swim suit is not.', 'Not for snow'),
      labelQ('ww-snow-q4', 'Drag the word to finish the sentence.', 'Snow is frozen ___.', 'water', 'sand', 'rock', 'Snow is frozen water.'),
      mc('ww-snow-q5', 'What can make walking in snow hard?', 'Slippery ice', 'Soft grass', 'Warm sun', 'Ice is slippery, so walk carefully.', 'Soft grass'),
      mc('ww-snow-q6', 'Which place has a lot of snow?', 'A cold mountain top', 'A hot beach', 'A sunny desert', 'Cold mountain tops often have snow.', 'A hot beach'),
    ],
  ),
  trailLesson(
    WW, 3, 'ww-clothes', 'What People Wear', 'Weather Wear', 'People wear clothes that suit their weather.', 'wwp-clothes',
    { title: 'Clothes match the weather', lines: ['In hot places, people wear light clothes.', 'In cold places, people wear warm layers.'], read: 'People wear light clothes in hot places and warm layers in cold places.' },
    { tag: 'Look', title: 'Get ready to go out', lines: ['A sun hat helps on a bright day.', 'A raincoat helps on a wet day.'], read: 'A sun hat helps on a bright day. A raincoat helps on a wet day.' },
    [
      mc('ww-clothes-q1', 'What do people wear in very hot places?', 'Light, cool clothes', 'Thick fur coats', 'Snow boots', 'Light clothes help your body stay cool.', 'Thick fur coats', 'wwp-clothes'),
      sortQ('ww-clothes-q2', 'Sort each item by the weather it fits.', ['Hot day', 'Cold day'], [['Sun hat', 'Hot day'], ['Wool hat', 'Cold day'], ['Warm scarf', 'Cold day']], 'A sun hat fits a hot day. A wool hat and scarf fit a cold day.', 'Cold day'),
      labelQ('ww-clothes-q3', 'Drag the word to finish the sentence.', 'On a wet day, wear a ___.', 'raincoat', 'swim suit', 'sun hat', 'A raincoat keeps you dry on a wet day.'),
      mc('ww-clothes-q4', 'Why wear a hat in strong sun?', 'It shades your face', 'It makes rain', 'It makes snow', 'A hat shades your face from strong sun.', 'It makes rain'),
      mc('ww-clothes-q5', 'Why do people wear layers in cold places?', 'Layers keep in warmth', 'Layers make you wet', 'Layers cool you down', 'Layers trap warm air near your body.', 'Layers make you wet'),
      mc('ww-clothes-q6', 'Which one fits a rainy day?', 'Rain boots', 'Sunglasses only', 'A fan', 'Rain boots keep your feet dry.', 'Sunglasses only'),
    ],
  ),
  trailLesson(
    WW, 4, 'ww-seasons', 'Seasons in Different Places', 'Seasons', 'Seasons can be different around the world.', 'wwp-seasons',
    { title: 'Seasons differ around the world', lines: ['When it is summer in one place, it can be winter in another.', 'Some places have a wet season and a dry season.'], read: 'When it is summer in one place, it can be winter far away. Some places have wet and dry seasons.' },
    { tag: 'Look', title: 'Season clues', lines: ['Leaves may fall in autumn.', 'Flowers may bloom in spring.'], read: 'Leaves fall in autumn. Flowers bloom in spring.' },
    [
      mc('ww-seasons-q1', 'What can it be in one place while it is summer in another?', 'Winter', 'Always summer', 'Always night', 'The two halves of Earth get different sun at the same time.', 'Always summer', 'wwp-seasons'),
      mc('ww-seasons-q2', 'Which season comes after winter?', 'Spring', 'Autumn', 'Winter again', 'Spring comes after winter, when plants grow again.', 'Autumn'),
      orderQ('ww-seasons-q3', 'Put the seasons in order from the start of the year.', [['Spring'], ['Summer'], ['Autumn'], ['Winter']], 'The year goes spring, summer, autumn, winter.'),
      sortQ('ww-seasons-q4', 'Sort each place by its usual seasons.', ['Wet and dry seasons', 'Four seasons'], [['A tropical island', 'Wet and dry seasons'], ['A place with snowy winters', 'Four seasons'], ['A warm coastal town', 'Wet and dry seasons']], 'Some places have wet and dry seasons. Others have four seasons.', 'Four seasons'),
      labelQ('ww-seasons-q5', 'Drag the word to finish the sentence.', 'When it is winter in one place, it can be ___ on the other side of Earth.', 'summer', 'winter', 'snow', 'When it is winter in one place, it can be summer on the other side.'),
      mc('ww-seasons-q6', 'What may happen to leaves in autumn?', 'They change color and fall', 'They turn to ice', 'They grow bigger', 'Many leaves change color and fall in autumn.', 'They turn to ice'),
    ],
  ),
  trailLesson(
    WW, 5, 'ww-homes', 'Homes Built for the Weather', 'Weather Homes', 'Homes are built to suit the weather.', 'wwp-homes',
    { title: 'Homes protect us from weather', lines: ['In hot places, homes may have thick walls and shade.', 'In wet places, roofs may be steep so rain runs off.'], read: 'Homes are built for their weather. Thick walls help in hot places. Steep roofs shed rain.' },
    { tag: 'Look', title: 'Roofs and walls', lines: ['A strong roof keeps rain out.', 'Windows let in light and air.'], read: 'A strong roof keeps rain out. Windows let in light and air.' },
    [
      mc('ww-homes-q1', 'Why do homes in wet places often have steep roofs?', 'So rain runs off', 'To hold more rain', 'To make snow', 'A steep roof helps rain slide off.', 'To hold more rain', 'wwp-homes'),
      mc('ww-homes-q2', 'What helps keep a home cool in a hot place?', 'Shade and thick walls', 'A glass roof', 'A big fire', 'Shade and thick walls help keep a home cool.', 'A big fire'),
      sortQ('ww-homes-q3', 'Sort each home feature by what it helps with.', ['Keeps out rain', 'Keeps in warmth'], [['Steep roof', 'Keeps out rain'], ['Thick warm walls', 'Keeps in warmth'], ['Small snug windows', 'Keeps in warmth']], 'Steep roofs shed rain. Thick walls and snug windows keep warmth in.', 'Keeps in warmth'),
      labelQ('ww-homes-q4', 'Drag the word to finish the sentence.', 'A strong roof keeps ___ out of a home.', 'rain', 'sun', 'wind', 'A strong roof keeps rain out.'),
      mc('ww-homes-q5', 'Why do homes have windows?', 'For light and air', 'To let rain in', 'To block all light', 'Windows give homes light and fresh air.', 'To block all light'),
      mc('ww-homes-q6', 'Which home is built for cold weather?', 'A snug cabin with thick walls', 'A tent with open sides', 'A home with no roof', 'A snug cabin with thick walls keeps warmth in.', 'A tent with open sides'),
    ],
  ),
  trailLesson(
    WW, 6, 'ww-farm', 'Why Weather Matters to Farmers', 'Farms & Weather', 'Farmers watch the weather to grow food.', 'wwp-farm',
    { title: 'Weather helps and can hurt crops', lines: ['Rain gives crops water.', 'Too much sun or too much rain can hurt plants.'], read: 'Rain gives crops water. Too much sun or rain can hurt plants.' },
    { tag: 'Look', title: 'A farmer watches the sky', lines: ['Farmers check the forecast before planting.', 'They use shade, water and shelter to care for crops.'], read: 'Farmers check the forecast and care for crops with water and shelter.' },
    [
      mc('ww-farm-q1', 'Why does rain matter to farmers?', 'Crops need water', 'Crops need sand', 'Crops need ice only', 'Crops need water to grow.', 'Crops need sand', 'wwp-farm'),
      orderQ('ww-farm-q2', 'Put these farm steps in order.', [['A farmer plants seeds'], ['Rain waters the seeds'], ['Plants grow in the sun'], ['The farmer picks the food']], 'Farmers plant seeds, rain waters them, plants grow, and food is picked.'),
      mc('ww-farm-q3', 'What can too much rain do?', 'Flood a field', 'Grow extra bread', 'Make the sun stop', 'Too much rain can flood a field.', 'Grow extra bread'),
      sortQ('ww-farm-q4', 'Sort each weather by how it can help a farm.', ['Helps crops', 'Can hurt crops'], [['Gentle rain', 'Helps crops'], ['Warm sun', 'Helps crops'], ['A long drought', 'Can hurt crops']], 'Gentle rain and warm sun help crops. A long drought can hurt them.', 'Can hurt crops'),
      labelQ('ww-farm-q5', 'Drag the word to finish the sentence.', 'Farmers check the weather ___ before they work in the field.', 'forecast', 'map', 'song', 'Farmers check the weather forecast before they work.'),
      mc('ww-farm-q6', 'What is a drought?', 'A long time with too little rain', 'A big snowstorm', 'A sunny morning', 'A drought is a long dry time with little rain.', 'A sunny morning'),
    ],
  ),
  trailLesson(
    WW, 7, 'ww-matters', 'Weather Around the World', 'Weather Review', 'Weather shapes how people live.', 'wwp-matters',
    { title: 'Weather touches every day', lines: ['Weather changes what we wear and grow.', 'We can check the forecast and stay safe.'], read: 'Weather changes what we wear, eat and grow. We can check the forecast and stay safe.' },
    { tag: 'Look', title: 'Weather helps us plan', lines: ['A sunny day is good for a walk.', 'A stormy day is a good time to stay inside.'], read: 'A sunny day is good for a walk. On a stormy day, stay safe inside.' },
    [
      mc('ww-matters-q1', 'What helps you plan a day outside?', 'The weather forecast', 'A secret code', 'A bedtime story', 'A weather forecast tells you what the weather may be.', 'A secret code', 'wwp-matters'),
      sortQ('ww-matters-q2', 'Sort each place by its weather.', ['Hot place', 'Cold place'], [['Desert town', 'Hot place'], ['Polar station', 'Cold place'], ['Sunny beach near the equator', 'Hot place']], 'Desert towns and equatorial beaches are hot. A polar station is cold.', 'Cold place'),
      labelQ('ww-matters-q3', 'Drag the word to finish the sentence.', 'In a cold place, people wear warm ___ to stay safe.', 'clothes', 'sandals', 'sun cream', 'Warm clothes keep people safe in cold places.'),
      mc('ww-matters-q4', 'What do farmers need to grow food?', 'Water and sun', 'Only snow', 'Only wind', 'Crops need water and sunlight to grow.', 'Only snow'),
      mc('ww-matters-q5', 'What should you do in a very stormy storm?', 'Stay inside where it is safe', 'Play on a hill', 'Hold a metal pole', 'Stay inside during a storm.', 'Play on a hill'),
      mc('ww-matters-q6', 'Why do homes differ around the world?', 'They are built for local weather', 'People copy one house', 'Weather is the same everywhere', 'Homes are built to suit the weather where people live.', 'Weather is the same everywhere'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 5. People and Places                                                */
/* ------------------------------------------------------------------ */

export const PEOPLE_LESSONS: TrailLesson[] = [
  trailLesson(
    PP, 0, 'pp-homes', 'Different Homes', 'Homes', 'People live in many kinds of homes.', 'ppp-homes',
    { title: 'Homes can look many ways', lines: ['Some homes are flats in tall buildings.', 'Some homes are houses, tents or huts.'], read: 'People live in many kinds of homes, like flats, houses, tents and huts.' },
    { tag: 'Look', title: 'Every home has a job', lines: ['A home gives shelter and a place to rest.', 'Families and friends may share a home.'], read: 'A home gives shelter and a place to rest. Families and friends may share a home.' },
    [
      mc('pp-homes-q1', 'Which one is a kind of home?', 'A flat in a tall building', 'A river', 'A cloud', 'A flat is a home inside a tall building.', 'A river', 'ppp-homes'),
      sortQ('pp-homes-q2', 'Sort each thing by whether it is a home.', ['A home', 'Not a home'], [['A house', 'A home'], ['A tent', 'A home'], ['A school bus', 'Not a home']], 'A house and a tent are homes. A school bus is not a home.', 'Not a home'),
      mc('pp-homes-q3', 'What does every home give people?', 'Shelter', 'Snow', 'Traffic', 'A home gives shelter from weather and a place to rest.', 'Traffic'),
      labelQ('pp-homes-q4', 'Drag the word to finish the sentence.', 'People live in many different kinds of ___.', 'homes', 'roads', 'rivers', 'People live in many different kinds of homes.'),
      mc('pp-homes-q5', 'Who may share a home?', 'Family and friends', 'Only strangers', 'Only cars', 'Family and friends may share a home.', 'Only cars'),
      mc('pp-homes-q6', 'Why do homes have doors?', 'To keep people safe and warm', 'To let rain in', 'To block the floor', 'Doors help keep a home safe and warm.', 'To let rain in'),
    ],
  ),
  trailLesson(
    PP, 1, 'pp-foods', 'Different Foods', 'Foods', 'People eat different foods around the world.', 'ppp-foods',
    { title: 'Foods vary from place to place', lines: ['Some places grow rice, and some grow wheat.', 'People cook foods in many ways.'], read: 'People eat different foods around the world. Some places grow rice, and some grow wheat.' },
    { tag: 'Look', title: 'Food and the land', lines: ['Foods often come from what grows nearby.', 'Sharing food is a kind way to welcome people.'], read: 'Foods often come from what grows nearby. Sharing food is a kind way to welcome people.' },
    [
      mc('pp-foods-q1', 'What food is made from grain?', 'Bread', 'Glass', 'Metal', 'Bread is made from grain like wheat.', 'Glass', 'ppp-foods'),
      sortQ('pp-foods-q2', 'Sort each food by where it often grows.', ['Grows in wet fields', 'Grows in warm sun'], [['Rice', 'Grows in wet fields'], ['Mango', 'Grows in warm sun'], ['Wheat', 'Grows in wet fields']], 'Rice and wheat grow in fields. Mangoes grow in warm sun.', 'Grows in warm sun'),
      mc('pp-foods-q3', 'Why do foods differ around the world?', 'Different places grow different crops', 'All places grow the same food', 'People do not eat', 'Climate and land help decide what grows.', 'All places grow the same food'),
      orderQ('pp-foods-q4', 'Put these steps in order to cook rice.', [['Wash the rice'], ['Boil the rice in water'], ['Serve the warm rice']], 'Wash the rice, boil it, then serve it.'),
      labelQ('pp-foods-q5', 'Drag the word to finish the sentence.', 'Sharing food is a kind way to ___ visitors.', 'welcome', 'ignore', 'scare', 'Sharing food is a kind way to welcome visitors.'),
      mc('pp-foods-q6', 'Which one is a fruit?', 'A mango', 'A carrot', 'A potato', 'A mango is a fruit that grows on a tree.', 'A carrot'),
    ],
  ),
  trailLesson(
    PP, 2, 'pp-hello', 'Greetings in Many Languages', 'Say Hello', 'People greet each other in many languages.', 'ppp-hello',
    { title: 'People say hello in many ways', lines: ['In Spanish, people say hola.', 'In French, people say bonjour.'], read: 'People say hello in many languages, like hola in Spanish and bonjour in French.' },
    { tag: 'Look', title: 'More ways to say hello', lines: ['In Hindi, people say namaste.', 'In Japanese, people say konnichiwa.'], read: 'In Hindi people say namaste. In Japanese people say konnichiwa.' },
    [
      mc('pp-hello-q1', 'How do people say hello in Spanish?', 'Hola', 'Bonjour', 'Namaste', 'Hola means hello in Spanish.', 'Bonjour', 'ppp-hello'),
      mc('pp-hello-q2', 'What does bonjour mean?', 'Hello in French', 'Goodbye in French', 'Please in French', 'Bonjour is French for hello.', 'Goodbye in French'),
      sortQ('pp-hello-q3', 'Sort each greeting by its language.', ['Spanish', 'French'], [['Hola', 'Spanish'], ['Bonjour', 'French']], 'Hola is Spanish for hello. Bonjour is French for hello.', 'French'),
      labelQ('pp-hello-q4', 'Drag the word to finish the sentence.', 'In Japanese, people say ___ to say hello.', 'konnichiwa', 'namaste', 'jambo', 'Konnichiwa means hello in Japanese.'),
      mc('pp-hello-q5', 'Which greeting is used in Hindi?', 'Namaste', 'Jambo', 'Bonjour', 'Namaste is a common greeting in Hindi.', 'Jambo'),
      mc('pp-hello-q6', 'Why is a friendly greeting nice?', 'It helps people feel welcome', 'It makes people sad', 'It makes people run away', 'A friendly greeting helps people feel welcome.', 'It makes people sad'),
    ],
  ),
  trailLesson(
    PP, 3, 'pp-clothes', 'Clothes Around the World', 'Clothes', 'People wear different clothes in different places.', 'ppp-clothes',
    { title: 'Clothes suit place and weather', lines: ['In cold places, people wear warm layers.', 'In hot places, people wear light fabrics.'], read: 'People wear clothes that suit their place and weather. In cold places they wear warm layers. In hot places they wear light fabrics.' },
    { tag: 'Look', title: 'Special clothes', lines: ['Some clothes are for festivals and celebrations.', 'Some clothes show where a person lives.'], read: 'Some clothes are for festivals and celebrations. Some show where a person lives.' },
    [
      mc('pp-clothes-q1', 'Why do people in cold places wear warm layers?', 'To stay warm', 'To make rain', 'To carry sand', 'Layers trap warm air and keep people warm.', 'To make rain', 'ppp-clothes'),
      sortQ('pp-clothes-q2', 'Sort each item by the place it suits.', ['Hot place', 'Cold place'], [['Light cotton shirt', 'Hot place'], ['Thick wool coat', 'Cold place'], ['Warm boots', 'Cold place']], 'Light cotton suits hot places. Wool coats and warm boots suit cold places.', 'Cold place'),
      mc('pp-clothes-q3', 'When might people wear special clothes?', 'At a festival', 'When sleeping only', 'Never', 'People often wear special clothes at festivals.', 'Never'),
      labelQ('pp-clothes-q4', 'Drag the word to finish the sentence.', 'Clothes often match the ___ where people live.', 'weather', 'music', 'color', 'Clothes often match the weather where people live.'),
      mc('pp-clothes-q5', 'What is a light fabric good for?', 'Hot weather', 'Freezing snow', 'Deep rain only', 'Light fabric helps people stay cool in hot weather.', 'Freezing snow'),
      mc('pp-clothes-q6', 'Why wear shoes outside?', 'To keep feet safe and clean', 'To make feet cold', 'To walk slower', 'Shoes protect feet from rough ground and dirt.', 'To make feet cold'),
    ],
  ),
  trailLesson(
    PP, 4, 'pp-festivals', 'Festivals', 'Festivals', 'People celebrate with festivals around the world.', 'ppp-festivals',
    { title: 'Festivals bring people together', lines: ['Festivals may have music, food and lights.', 'People wear special clothes and share stories.'], read: 'Festivals bring people together with music, food and lights.' },
    { tag: 'Look', title: 'Many kinds of festivals', lines: ['Some festivals mark a new year.', 'Some festivals give thanks for a harvest.'], read: 'Some festivals mark a new year. Some give thanks for a harvest.' },
    [
      mc('pp-festivals-q1', 'What do festivals often bring?', 'Music, food and lights', 'Only silence', 'Only rain', 'Festivals often have music, food and lights.', 'Only silence', 'ppp-festivals'),
      sortQ('pp-festivals-q2', 'Sort each thing by whether it is often part of a festival.', ['Festival fun', 'Everyday chore'], [['Music', 'Festival fun'], ['Special food', 'Festival fun'], ['Washing dishes', 'Everyday chore']], 'Music and special food are festival fun. Washing dishes is a chore.', 'Everyday chore'),
      mc('pp-festivals-q3', 'Which festival might give thanks for a harvest?', 'A harvest festival', 'A sleep festival', 'A traffic festival', 'A harvest festival gives thanks for crops.', 'A traffic festival'),
      orderQ('pp-festivals-q4', 'Put these party steps in order.', [['Send invitations'], ['Prepare the food'], ['Celebrate with friends'], ['Clean up together']], 'Send invitations, prepare food, celebrate, then clean up.'),
      labelQ('pp-festivals-q5', 'Drag the word to finish the sentence.', 'Festivals are a time to ___ with family and friends.', 'celebrate', 'argue', 'hide', 'Festivals are a time to celebrate together.'),
      mc('pp-festivals-q6', 'Why do people share stories at festivals?', 'To remember and have fun', 'To make people forget', 'To end the party', 'Stories help people remember and have fun together.', 'To end the party'),
    ],
  ),
  trailLesson(
    PP, 5, 'pp-schools', 'Schools Around the World', 'Schools', 'Children go to school in many places.', 'ppp-schools',
    { title: 'Schools can look different', lines: ['Some schools are big buildings with many rooms.', 'Some schools have outdoor classrooms.'], read: 'Schools around the world can look different. Some are big buildings. Some have outdoor classrooms.' },
    { tag: 'Look', title: 'What schools share', lines: ['Children learn to read, write and count.', 'Children play and make friends at school.'], read: 'At school children learn to read, write and count. They play and make friends.' },
    [
      mc('pp-schools-q1', 'What do children learn at school?', 'To read, write and count', 'To drive a train', 'To sleep all day', 'Schools help children learn reading, writing and numbers.', 'To drive a train', 'ppp-schools'),
      sortQ('pp-schools-q2', 'Sort each thing by whether it belongs at school.', ['At school', 'Not at school'], [['Books', 'At school'], ['Pencils', 'At school'], ['A campfire', 'Not at school']], 'Books and pencils belong at school. A campfire does not.', 'Not at school'),
      mc('pp-schools-q3', 'Which one can be a classroom?', 'A room with desks', 'A busy highway', 'A river', 'A room with desks is a classroom.', 'A busy highway'),
      labelQ('pp-schools-q4', 'Drag the word to finish the sentence.', 'Children make ___ at school.', 'friends', 'traffic', 'weather', 'Children make friends at school.'),
      mc('pp-schools-q5', 'Why might a school be outside?', 'To learn in the fresh air', 'To get wet in rain', 'To stop children learning', 'Some schools use outdoor spaces for fresh air.', 'To get wet in rain'),
      mc('pp-schools-q6', 'What is a school rule?', 'Listen when others speak', 'Push in line', 'Break books', 'Listening when others speak is a kind school rule.', 'Push in line'),
    ],
  ),
  trailLesson(
    PP, 6, 'pp-travel', 'How People Travel', 'Travel', 'People get around in many ways.', 'ppp-travel',
    { title: 'People travel in many ways', lines: ['Some people walk or ride bikes.', 'Some take buses, trains or boats.'], read: 'People travel in many ways. Some walk or ride bikes. Some take buses, trains or boats.' },
    { tag: 'Look', title: 'Travel choices', lines: ['In a city, a bus or train carries many people.', 'In a village, people may walk or ride bikes.'], read: 'In a city a bus or train carries many people. In a village people may walk or ride bikes.' },
    [
      mc('pp-travel-q1', 'Which one carries many people in a city?', 'A bus', 'A skateboard', 'A single shoe', 'A bus carries many people at once.', 'A skateboard', 'ppp-travel'),
      sortQ('pp-travel-q2', 'Sort each way to travel by where it usually goes.', ['On land', 'On water'], [['Bus', 'On land'], ['Bicycle', 'On land'], ['Boat', 'On water']], 'Buses and bicycles travel on land. Boats travel on water.', 'On water'),
      mc('pp-travel-q3', 'What is a safe way to cross a road?', 'Use a crossing and look both ways', 'Run without looking', 'Close your eyes', 'Use a crossing and look both ways before you step out.', 'Run without looking'),
      orderQ('pp-travel-q4', 'Put these travel steps in order.', [['Choose where to go'], ['Pick how to travel'], ['Take the trip'], ['Arrive safely']], 'Choose where to go, pick how to travel, take the trip and arrive safely.'),
      labelQ('pp-travel-q5', 'Drag the word to finish the sentence.', 'A ___ carries people across water.', 'boat', 'bus', 'bike', 'A boat carries people across water.'),
      mc('pp-travel-q6', 'Why do people walk or cycle?', 'To stay healthy and save fuel', 'To make more smoke', 'To block the path', 'Walking and cycling are healthy ways to travel.', 'To make more smoke'),
    ],
  ),
  trailLesson(
    PP, 7, 'pp-kind', 'Being Kind to Visitors', 'Kind Visitors', 'We can make visitors feel welcome.', 'ppp-kind',
    { title: 'Kindness helps visitors feel at home', lines: ['Say hello and smile.', 'Listen when a visitor asks a question.'], read: 'Say hello and smile. Listen when a visitor asks a question.' },
    { tag: 'Look', title: 'Small kind acts', lines: ['Show a visitor where things are.', 'Share a game or a snack.'], read: 'Show a visitor where things are. Share a game or a snack.' },
    [
      mc('pp-kind-q1', 'What helps a visitor feel welcome?', 'A smile and a hello', 'A closed door', 'A loud shout', 'A smile and a hello help visitors feel welcome.', 'A loud shout', 'ppp-kind'),
      sortQ('pp-kind-q2', 'Sort each action by whether it is kind.', ['Kind', 'Not kind'], [['Share a snack', 'Kind'], ['Show the way', 'Kind'], ['Ignore a question', 'Not kind']], 'Sharing and showing the way are kind. Ignoring a question is not kind.', 'Not kind'),
      mc('pp-kind-q3', 'What should you do when a visitor asks a question?', 'Listen and answer kindly', 'Walk away', 'Cover your ears', 'Listen and answer kindly to help them.', 'Walk away'),
      labelQ('pp-kind-q4', 'Drag the word to finish the sentence.', 'Being ___ helps visitors feel at home.', 'kind', 'loud', 'late', 'Being kind helps visitors feel at home.'),
      mc('pp-kind-q5', 'How can you help a new child at school?', 'Show them where things are', 'Hide their bag', 'Laugh at them', 'Showing them around helps a new child settle in.', 'Hide their bag'),
      mc('pp-kind-q6', 'Which one is a polite word?', 'Please', 'Move', 'Noise', 'Please is a polite word that shows respect.', 'Move'),
    ],
  ),
];

/* ------------------------------------------------------------------ */
/* 6. Taking Care of Our World                                         */
/* ------------------------------------------------------------------ */

export const CARE_LESSONS: TrailLesson[] = [
  trailLesson(
    TC, 0, 'tc-bins', 'Rubbish and Bins', 'Rubbish', 'Put rubbish in a bin to keep places clean.', 'tcp-bins',
    { title: 'Rubbish belongs in a bin', lines: ['A bin keeps rubbish off the ground.', 'Litter can harm animals and plants.'], read: 'Put rubbish in a bin. Litter can harm animals and plants.' },
    { tag: 'Look', title: 'Sort your rubbish', lines: ['Some rubbish can be recycled.', 'Some rubbish goes in the general bin.'], read: 'Some rubbish can be recycled. Some goes in the general bin.' },
    [
      mc('tc-bins-q1', 'Where should you put a wrapper?', 'In a bin', 'On the grass', 'In a river', 'A wrapper belongs in a bin.', 'On the grass', 'tcp-bins'),
      sortQ('tc-bins-q2', 'Sort each thing by where it should go.', ['Recycling bin', 'General bin'], [['Paper', 'Recycling bin'], ['Plastic bottle', 'Recycling bin'], ['Used tissue', 'General bin']], 'Paper and plastic bottles can be recycled. A used tissue goes in the general bin.', 'General bin'),
      mc('tc-bins-q3', 'Why is litter bad for animals?', 'They may eat it or get hurt', 'It makes them fly', 'It helps them sleep', 'Animals can mistake litter for food or get trapped in it.', 'It makes them fly'),
      labelQ('tc-bins-q4', 'Drag the word to finish the sentence.', 'We put rubbish in the ___ to keep our street clean.', 'bin', 'lake', 'tree', 'We put rubbish in the bin to keep our street clean.'),
      mc('tc-bins-q5', 'What can you do if you see litter in the park?', 'Pick it up and bin it', 'Kick it into the road', 'Bury it in the sandpit', 'Pick up litter and put it in a bin.', 'Kick it into the road'),
      mc('tc-bins-q6', 'Which one is litter?', 'An empty crisp packet on the grass', 'A bench in the park', 'A tree in a field', 'An empty packet left on the grass is litter.', 'A bench in the park'),
    ],
  ),
  trailLesson(
    TC, 1, 'tc-water', 'Saving Water', 'Save Water', 'Clean water is precious, so we save it.', 'tcp-water',
    { title: 'Water is a treasure to save', lines: ['Turn the tap off while brushing teeth.', 'Fix a dripping tap so water is not wasted.'], read: 'Turn the tap off while brushing teeth. Fix a dripping tap so water is not wasted.' },
    { tag: 'Look', title: 'Easy ways to save', lines: ['Take a short shower instead of a long bath.', 'Use a watering can for plants.'], read: 'Take a short shower. Use a watering can for plants.' },
    [
      mc('tc-water-q1', 'What should you do while brushing your teeth?', 'Turn off the tap', 'Leave the tap running', 'Fill the bath', 'Turning off the tap saves water.', 'Leave the tap running', 'tcp-water'),
      sortQ('tc-water-q2', 'Sort each action by whether it saves water.', ['Saves water', 'Wastes water'], [['Turn off the tap', 'Saves water'], ['Fix a drip', 'Saves water'], ['Leave the hose running', 'Wastes water']], 'Turning off taps and fixing drips save water. Leaving a hose running wastes it.', 'Wastes water'),
      mc('tc-water-q3', 'What is a dripping tap?', 'A tap that leaks water', 'A tap that makes music', 'A tap with a lid', 'A dripping tap leaks water and wastes it.', 'A tap that makes music'),
      orderQ('tc-water-q4', 'Put these water-saving steps in order.', [['Turn on the tap'], ['Wet your hands'], ['Turn off the tap'], ['Rub your hands with soap']], 'Turn on the tap, wet hands, turn it off, then rub soap.'),
      labelQ('tc-water-q5', 'Drag the word to finish the sentence.', 'Clean water is a treasure, so we should ___ it.', 'save', 'spill', 'waste', 'Clean water is a treasure, so we save it.'),
      mc('tc-water-q6', 'Which one uses less water?', 'A short shower', 'A full bath', 'A running hose', 'A short shower uses less water than a full bath.', 'A full bath'),
    ],
  ),
  trailLesson(
    TC, 2, 'tc-lights', 'Turning Off Lights', 'Save Energy', 'Turn off lights you do not need.', 'tcp-lights',
    { title: 'Turn off lights to save power', lines: ['Lights use electricity.', 'Turning off a light saves energy.'], read: 'Lights use electricity. Turning off a light saves energy.' },
    { tag: 'Look', title: 'Good habits at home', lines: ['Turn off the light when you leave a room.', 'Use daylight from a window.'], read: 'Turn off the light when you leave a room. Use daylight from a window.' },
    [
      mc('tc-lights-q1', 'What do lights use?', 'Electricity', 'Sand', 'Leaves', 'Lights use electricity to shine.', 'Sand', 'tcp-lights'),
      mc('tc-lights-q2', 'What should you do when you leave a room?', 'Turn off the light', 'Turn on every light', 'Open the fridge', 'Turn off the light to save energy.', 'Turn on every light'),
      sortQ('tc-lights-q3', 'Sort each action by whether it saves energy.', ['Saves energy', 'Wastes energy'], [['Turn off a light', 'Saves energy'], ['Use daylight', 'Saves energy'], ['Leave lights on all day', 'Wastes energy']], 'Turning off lights and using daylight save energy. Leaving lights on all day wastes it.', 'Wastes energy'),
      labelQ('tc-lights-q4', 'Drag the word to finish the sentence.', 'Turning off the light saves ___.', 'energy', 'rain', 'food', 'Turning off the light saves energy.'),
      mc('tc-lights-q5', 'Which one is daylight?', 'Sunlight through a window', 'A lamp at night', 'A torch under a bed', 'Sunlight through a window is daylight.', 'A lamp at night'),
      mc('tc-lights-q6', 'Why should we save energy?', 'It helps the planet and lowers waste', 'It makes rooms darker forever', 'It makes lights hotter', 'Saving energy helps the planet and lowers waste.', 'It makes lights hotter'),
    ],
  ),
  trailLesson(
    TC, 3, 'tc-trees', 'Planting Trees', 'Plant Trees', 'Trees give us clean air and shade.', 'tcp-trees',
    { title: 'Trees help people and animals', lines: ['Trees give shade and clean the air.', 'Birds and insects make homes in trees.'], read: 'Trees give shade and clean the air. Birds and insects make homes in trees.' },
    { tag: 'Look', title: 'How a tree grows', lines: ['A seed sprouts in soil.', 'With water and sun it grows tall.'], read: 'A seed sprouts in soil. With water and sun it grows tall.' },
    [
      mc('tc-trees-q1', 'What do trees give us?', 'Shade and clean air', 'Plastic bags', 'Traffic', 'Trees give shade and help clean the air.', 'Plastic bags', 'tcp-trees'),
      orderQ('tc-trees-q2', 'Put these tree-growing steps in order.', [['Plant a seed in soil'], ['Water the seed'], ['A small shoot appears'], ['The tree grows tall']], 'A seed is planted, watered, sprouts and grows tall.'),
      sortQ('tc-trees-q3', 'Sort each thing by whether it needs a tree.', ['Needs a tree', 'Does not need a tree'], [['A bird nest', 'Needs a tree'], ['Tree shade', 'Needs a tree'], ['A bicycle wheel', 'Does not need a tree']], 'Birds nest in trees, and trees give shade. A bicycle wheel does not need a tree.', 'Does not need a tree'),
      labelQ('tc-trees-q4', 'Drag the word to finish the sentence.', 'Planting a tree helps clean the ___.', 'air', 'sand', 'traffic', 'Planting trees helps clean the air.'),
      mc('tc-trees-q5', 'What does a young tree need to grow?', 'Water and sunlight', 'Plastic and noise', 'Only darkness', 'A young tree needs water and sunlight.', 'Only darkness'),
      mc('tc-trees-q6', 'Who makes homes in trees?', 'Birds and insects', 'Cars and buses', 'Rocks and sand', 'Birds and insects make homes in trees.', 'Cars and buses'),
    ],
  ),
  trailLesson(
    TC, 4, 'tc-animals', 'Caring for Animals', 'Care for Animals', 'Animals need food, water and gentle care.', 'tcp-animals',
    { title: 'Animals need kind care', lines: ['Pets need fresh water and food every day.', 'Wild animals need safe homes and space.'], read: 'Pets need fresh water and food every day. Wild animals need safe homes and space.' },
    { tag: 'Look', title: 'Be gentle', lines: ['Never hurt an animal on purpose.', 'Ask an adult before you touch a wild animal.'], read: 'Never hurt an animal. Ask an adult before you touch a wild animal.' },
    [
      mc('tc-animals-q1', 'What do pets need every day?', 'Fresh water and food', 'Chocolate and sweets', 'No water at all', 'Pets need fresh water and food every day.', 'No water at all', 'tcp-animals'),
      sortQ('tc-animals-q2', 'Sort each action by whether it is kind to animals.', ['Kind to animals', 'Not kind to animals'], [['Give fresh water', 'Kind to animals'], ['Let a pet rest', 'Kind to animals'], ['Chase a bird', 'Not kind to animals']], 'Giving water and letting pets rest are kind. Chasing a bird is not kind.', 'Not kind to animals'),
      mc('tc-animals-q3', 'What should you do before touching a wild animal?', 'Ask an adult', 'Run and grab it', 'Throw a stone', 'Ask an adult first to stay safe.', 'Run and grab it'),
      labelQ('tc-animals-q4', 'Drag the word to finish the sentence.', 'Wild animals need safe ___ and space.', 'homes', 'bins', 'roads', 'Wild animals need safe homes and space.'),
      mc('tc-animals-q5', 'How can you help a thirsty bird in summer?', 'Leave a shallow bowl of water', 'Take its nest', 'Chase it away', 'A shallow bowl of water helps birds on hot days.', 'Take its nest'),
      mc('tc-animals-q6', 'Why should you stay away from a wild animal?', 'It may feel scared or bite', 'It wants your lunch', 'It can speak', 'Wild animals may feel scared or bite if you get close.', 'It wants your lunch'),
    ],
  ),
  trailLesson(
    TC, 5, 'tc-rivers', 'Clean Rivers', 'Clean Rivers', 'Rivers are homes for many living things.', 'tcp-rivers',
    { title: 'Rivers need to stay clean', lines: ['Fish and plants live in rivers.', 'Rubbish and soap can harm river life.'], read: 'Fish and plants live in rivers. Rubbish and soap can harm river life.' },
    { tag: 'Look', title: 'Keep rivers healthy', lines: ['Never throw rubbish in a river.', 'Plant trees near rivers to hold the soil.'], read: 'Never throw rubbish in a river. Plant trees near rivers to hold the soil.' },
    [
      mc('tc-rivers-q1', 'What lives in a river?', 'Fish and water plants', 'Cars and buses', 'Only rocks and sand', 'Fish and water plants live in rivers.', 'Cars and buses', 'tcp-rivers'),
      sortQ('tc-rivers-q2', 'Sort each thing by whether it is safe for a river.', ['Safe for a river', 'Harmful to a river'], [['Clean rainwater', 'Safe for a river'], ['Rubbish', 'Harmful to a river'], ['Soap', 'Harmful to a river']], 'Clean rainwater is safe. Rubbish and soap harm a river.', 'Harmful to a river'),
      mc('tc-rivers-q3', 'Why plant trees near a river?', 'Their roots hold the soil', 'They block all water', 'They make the river dirty', 'Tree roots hold soil and stop it washing into the river.', 'They block all water'),
      labelQ('tc-rivers-q4', 'Drag the word to finish the sentence.', 'Never throw ___ in a river.', 'rubbish', 'flowers', 'rain', 'Never throw rubbish in a river.'),
      mc('tc-rivers-q5', 'What can harm fish in a river?', 'Polluted water', 'Clean rain', 'Shade from trees', 'Polluted water can make fish sick.', 'Clean rain'),
      mc('tc-rivers-q6', 'Where does rain water often flow?', 'Into streams and rivers', 'Into a closed box', 'Into the sky', 'Rain water flows downhill into streams and rivers.', 'Into a closed box'),
    ],
  ),
  trailLesson(
    TC, 6, 'tc-recycle', 'Recycling Simple Things', 'Recycle', 'Recycling turns old things into new things.', 'tcp-recycle',
    { title: 'Recycling gives things a new life', lines: ['Paper can be made into new paper.', 'Glass jars can be washed and reused too.'], read: 'Recycling turns old things into new things. Paper can become new paper, and glass jars can be reused.' },
    { tag: 'Look', title: 'Recycle right', lines: ['Rinse a bottle before recycling it.', 'Put each thing in the right bin.'], read: 'Rinse a bottle before recycling it. Put each thing in the right bin.' },
    [
      mc('tc-recycle-q1', 'What can old paper become?', 'New paper', 'A glass bottle', 'A metal spoon', 'Old paper can be recycled into new paper.', 'A glass bottle', 'tcp-recycle'),
      sortQ('tc-recycle-q2', 'Sort each thing by whether it can be recycled.', ['Can recycle', 'Cannot recycle'], [['Paper', 'Can recycle'], ['Glass jar', 'Can recycle'], ['Used nappy', 'Cannot recycle']], 'Paper and glass jars can be recycled. A used nappy cannot.', 'Cannot recycle'),
      mc('tc-recycle-q3', 'What should you do to a bottle before recycling it?', 'Rinse it out', 'Fill it with sand', 'Paint over it', 'Rinsing a bottle keeps the recycling clean.', 'Fill it with sand'),
      orderQ('tc-recycle-q4', 'Put these recycling steps in order.', [['Finish a drink'], ['Rinse the bottle'], ['Put it in the recycling bin'], ['It is made into something new']], 'Finish the drink, rinse the bottle, recycle it, and it becomes something new.'),
      labelQ('tc-recycle-q5', 'Drag the word to finish the sentence.', 'Recycling turns old things into ___ things.', 'new', 'broken', 'wet', 'Recycling turns old things into new things.'),
      mc('tc-recycle-q6', 'Why is reusing a bag good?', 'It makes less rubbish', 'It makes more rubbish', 'It uses more bags', 'Reusing a bag means fewer new bags and less rubbish.', 'It makes more rubbish'),
    ],
  ),
  trailLesson(
    TC, 7, 'tc-promise', 'A Small Promise', 'My Promise', 'One small promise can help our world.', 'tcp-promise',
    { title: 'Small actions add up', lines: ['You can promise to bin your litter.', 'You can promise to turn off a light.'], read: 'Small actions add up. You can promise to bin your litter or turn off a light.' },
    { tag: 'Look', title: 'Pick a promise you can keep', lines: ['Choose one thing you can do each day.', 'Tell someone so they can help you.'], read: 'Choose one promise you can keep each day. Tell someone so they can help you.' },
    [
      mc('tc-promise-q1', 'What is a good promise for our world?', 'Put litter in the bin', 'Leave taps running', 'Drop rubbish in the river', 'Putting litter in the bin keeps our world clean.', 'Leave taps running', 'tcp-promise'),
      sortQ('tc-promise-q2', 'Sort each promise by whether it helps our world.', ['Helps our world', 'Does not help'], [['Turn off a light', 'Helps our world'], ['Save water', 'Helps our world'], ['Leave a tap dripping', 'Does not help']], 'Turning off lights and saving water help. A dripping tap does not.', 'Does not help'),
      mc('tc-promise-q3', 'Why is a small promise still useful?', 'Small actions add up', 'It does nothing', 'It only makes mess', 'Many small actions add up to a big help.', 'It does nothing'),
      orderQ('tc-promise-q4', 'Put these steps in order to keep a promise.', [['Pick one helpful action'], ['Do it every day'], ['Tell someone about it'], ['Keep going']], 'Pick an action, do it daily, tell someone and keep going.'),
      labelQ('tc-promise-q5', 'Drag the word to finish the sentence.', 'I promise to put my litter in the ___.', 'bin', 'sea', 'road', 'I promise to put my litter in the bin.'),
      mc('tc-promise-q6', 'Who can help you keep your promise?', 'A parent or teacher', 'A stranger on TV', 'Nobody at all', 'A parent or teacher can remind and help you.', 'Nobody at all'),
    ],
  ),
];
