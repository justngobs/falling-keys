'use strict';
// Quizzes. Each question: [what to ask, right answer, wrong answers...]. The first answer is the right one.
const quiz = (id, list, n = 8) => game(id, (k) => {
  const qs = k.sample(list, Math.min(n, list.length));
  return k.rounds(qs.length, (i) => {
    const [q, ...a] = qs[i];
    return k.choose({ say: q, text: q, options: k.shuffle(a.map((x, j) => ({ html: k.card(x), ok: j === 0 }))) });
  });
}, list.map((q) => q[0]));

quiz('animal-quiz', [
  ['Who says moo?', '🐮 cow', '🐱 cat', '🐸 frog', '🦆 duck'], ['Who says woof?', '🐶 dog', '🐷 pig', '🐔 hen', '🐝 bee'],
  ['Who has black and white stripes?', '🦓 zebra', '🦁 lion', '🐘 elephant', '🐻 bear'], ['Who has a very long neck?', '🦒 giraffe', '🐢 tortoise', '🐭 mouse', '🐷 pig'],
  ['Who has a long trunk?', '🐘 elephant', '🐱 cat', '🐟 fish', '🐧 penguin'], ['Who hops and has a pouch?', '🦘 kangaroo', '🐴 horse', '🐍 snake', '🐄 cow'],
  ['Who makes honey?', '🐝 bee', '🦋 butterfly', '🐌 snail', '🐞 ladybird'], ['Who lives in a shell?', '🐌 snail', '🐇 rabbit', '🐒 monkey', '🐕 dog'],
  ['Who swims and cannot walk?', '🐟 fish', '🐐 goat', '🐓 rooster', '🐅 tiger'], ['Who has no legs?', '🐍 snake', '🐎 horse', '🦆 duck', '🐁 mouse'],
  ['Who is awake at night and says hoot?', '🦉 owl', '🐑 sheep', '🐖 pig', '🐿️ squirrel'], ['Who gives us wool?', '🐑 sheep', '🐸 frog', '🐘 elephant', '🐠 fish'],
  ['Who loves bananas and swings in trees?', '🐒 monkey', '🐧 penguin', '🐄 cow', '🐳 whale'], ['Who lives where it is icy and cannot fly?', '🐧 penguin', '🦅 eagle', '🦜 parrot', '🐝 bee'],
]);
quiz('colour-quiz', [
  ['Find something red.', '🍓', '🍌', '🥦', '🫐'], ['Find something yellow.', '🍌', '🍓', '🥒', '🍇'], ['Find something green.', '🐸', '🐷', '🍊', '🦊'],
  ['Find something blue.', '🐳', '🐥', '🍅', '🥕'], ['Find something orange.', '🥕', '🥦', '🍇', '🍓'], ['Find something purple.', '🍇', '🍋', '🍎', '🥝'],
  ['Find something pink.', '🐷', '🐸', '🐻', '🐥'], ['Find something brown.', '🐻', '🐥', '🐳', '🍓'], ['Find something white.', '🐑', '🍅', '🥒', '🍊'], ['Find something black.', '🎩', '🍋', '🍓', '🐸'],
]);
quiz('space-quiz', [
  ['What do we live on?', '🌍 Earth', '🌙 Moon', '☀️ Sun', '⭐ star'], ['What gives us light in the day?', '☀️ Sun', '🌙 Moon', '🌍 Earth', '☁️ cloud'],
  ['What do we see at night?', '🌙 Moon', '🌈 rainbow', '☀️ Sun', '🌻 flower'], ['What takes people to space?', '🚀 rocket', '🚌 bus', '⛵ boat', '🚲 bike'],
  ['Which planet has big rings?', '🪐 Saturn', '🌍 Earth', '🌙 Moon', '☀️ Sun'], ['Who goes to space?', '👩‍🚀 astronaut', '👨‍🌾 farmer', '👩‍🍳 cook', '👮 police'],
  ['What do we use to look at the stars?', '🔭 telescope', '🥄 spoon', '☎️ phone', '🔨 hammer'], ['What has a bright tail and flies past in space?', '☄️ comet', '✈️ plane', '🎈 balloon', '🐦 bird'],
  ['Which one is the hottest?', '☀️ Sun', '🌙 Moon', '🌍 Earth', '🍦 ice cream'], ['What goes around and around the Earth?', '🌙 Moon', '☀️ Sun', '🚗 car', '⭐ star'],
]);
quiz('dinosaur-quiz', [
  ['Which one is a dinosaur?', '🦕', '🐘', '🐢', '🦒'], ['Which dinosaur has big sharp teeth?', '🦖 T rex', '🦕 long neck', '🐇 rabbit', '🐑 sheep'],
  ['Which dinosaur has a very long neck?', '🦕 long neck', '🦖 T rex', '🐖 pig', '🐁 mouse'], ['How were baby dinosaurs born?', '🥚 from eggs', '🌱 from seeds', '🎁 from a box', '🌳 from trees'],
  ['What did the long neck dinosaur eat?', '🌿 leaves', '🍕 pizza', '🍦 ice cream', '🍬 sweets'], ['What do we find under the ground from dinosaurs?', '🦴 bones', '🧦 socks', '🚗 cars', '🎩 hats'],
  ['Who digs up dinosaur bones?', '🧑‍🔬 scientist', '👩‍🚒 fire fighter', '👨‍🍳 cook', '👮 police'], ['Which animal today is family of the dinosaurs?', '🐔 bird', '🐶 dog', '🐱 cat', '🐄 cow'],
]);
quiz('body-quiz', [
  ['What do we see with?', '👀 eyes', '👂 ear', '🦶 foot', '✋ hand'], ['What do we hear with?', '👂 ear', '👃 nose', '👀 eyes', '🦵 leg'], ['What do we smell with?', '👃 nose', '👂 ear', '🦶 foot', '💪 arm'],
  ['What do we taste with?', '👅 tongue', '👂 ear', '✋ hand', '👀 eyes'], ['What do we clap with?', '👏 hands', '🦶 foot', '👃 nose', '👂 ear'], ['What goes inside a shoe?', '🦶 foot', '✋ hand', '👂 ear', '👅 tongue'],
  ['What do we bite food with?', '🦷 teeth', '👀 eyes', '🦵 leg', '👂 ear'], ['What helps us think?', '🧠 brain', '🦶 foot', '👃 nose', '💪 arm'], ['What pumps blood around our body?', '❤️ heart', '🦷 teeth', '👂 ear', '👅 tongue'],
  ['What do we kick a ball with?', '🦵 leg', '👃 nose', '👂 ear', '👅 tongue'],
]);
quiz('food-quiz', [
  ['Which one grows on a tree?', '🍎 apple', '🥕 carrot', '🥔 potato', '🧅 onion'], ['Which one grows under the ground?', '🥕 carrot', '🍌 banana', '🍒 cherry', '🍋 lemon'],
  ['Where does milk come from?', '🐄 cow', '🐟 fish', '🌳 tree', '🐝 bee'], ['Where do eggs come from?', '🐔 hen', '🐄 cow', '🐑 sheep', '🌻 flower'], ['Where does honey come from?', '🐝 bee', '🐖 pig', '🐔 hen', '🐟 fish'],
  ['What is bread made from?', '🌾 wheat', '🧀 cheese', '🍇 grapes', '🐟 fish'], ['What is cheese made from?', '🥛 milk', '🍎 apple', '🌾 wheat', '🍅 tomato'], ['Which one is a vegetable?', '🥦 broccoli', '🍰 cake', '🍓 strawberry', '🧀 cheese'],
  ['Which one is a fruit?', '🍉 watermelon', '🥔 potato', '🍞 bread', '🥚 egg'], ['What are chips made from?', '🥔 potato', '🍌 banana', '🥛 milk', '🍓 strawberry'],
]);
quiz('ocean-quiz', [
  ['Who has eight arms?', '🐙 octopus', '🐟 fish', '🐬 dolphin', '🐢 turtle'], ['Who is the biggest?', '🐋 whale', '🦀 crab', '🦐 shrimp', '🐠 fish'], ['Who walks sideways?', '🦀 crab', '🐬 dolphin', '🦈 shark', '🐋 whale'],
  ['Who has a hard shell and swims slowly?', '🐢 turtle', '🐙 octopus', '🐬 dolphin', '🐟 fish'], ['Who has lots of sharp teeth?', '🦈 shark', '🐚 shell', '🦐 shrimp', '🐠 fish'], ['Who jumps out of the water and clicks?', '🐬 dolphin', '🦀 crab', '🐚 shell', '🐙 octopus'],
  ['What can we find on the beach?', '🐚 shell', '🐄 cow', '🌲 tree', '⛄ snowman'], ['What floats on the sea?', '⛵ boat', '🚗 car', '🚂 train', '🚲 bike'], ['Who has clapping flippers and likes fish?', '🦭 seal', '🐘 elephant', '🐒 monkey', '🐔 hen'], ['What does the sea taste like?', '🧂 salty', '🍯 sweet', '🍋 sour', '🌶️ hot'],
]);
quiz('road-safety', [
  ['Which light means stop?', '🔴 red', '🟢 green', '🔵 blue', '🟣 purple'], ['Which light means go?', '🟢 green', '🔴 red', '🟤 brown', '⚫ black'], ['What do we do before we cross the road?', '👀 look both ways', '🏃 run', '🎮 play', '😴 sleep'],
  ['What do we hold when we cross the road?', '🤝 a grown-up\'s hand', '🎈 a balloon', '🍦 ice cream', '⚽ a ball'], ['What keeps your head safe on a bike?', '⛑️ helmet', '🎩 hat', '👑 crown', '🎀 bow'],
  ['Where do we play with a ball?', '🏞️ in the park', '🛣️ on the road', '🚗 behind a car', '🚂 on train tracks'], ['What do we wear in a car?', '💺 seat belt', '🩱 swimsuit', '🎭 mask', '🦺 cape'], ['Which one comes with a siren?', '🚑 ambulance', '🚲 bike', '🛴 scooter', '🛹 skateboard'],
]);
quiz('weather-quiz', [
  ['It is raining. What do you need?', '☂️ umbrella', '🕶️ sunglasses', '🩳 shorts', '🍦 ice cream'], ['It is very sunny. What do you need?', '🧢 sun hat', '🧣 scarf', '🧤 gloves', '☂️ umbrella'], ['It is cold. What do you need?', '🧥 coat', '🩱 swimsuit', '🩴 sandals', '🕶️ sunglasses'],
  ['What can you build in the snow?', '⛄ snowman', '🏖️ sandcastle', '🌻 flower', '🛶 boat'], ['What comes after rain when the sun shines?', '🌈 rainbow', '⛄ snowman', '🌙 Moon', '🔥 fire'], ['What makes a kite fly?', '💨 wind', '☔ rain', '❄️ snow', '🌙 Moon'],
  ['Your hands are cold. What do you need?', '🧤 gloves', '🧦 socks', '👓 glasses', '🎩 hat'], ['It is hot. What is good to drink?', '💧 water', '🍲 soup', '☕ hot coffee', '🧂 salt'], ['What flashes in a storm?', '⚡ lightning', '🌻 flower', '🌈 rainbow', '🍃 leaf'],
]);
quiz('baby-animals', [
  ['Who is the mummy of the chick?', '🐔 hen', '🐄 cow', '🐟 fish', '🐘 elephant'], ['Who is the mummy of the calf?', '🐄 cow', '🐔 hen', '🐱 cat', '🐸 frog'], ['Who is the mummy of the lamb?', '🐑 sheep', '🐖 pig', '🐶 dog', '🦆 duck'],
  ['Who is the mummy of the puppy?', '🐕 dog', '🐈 cat', '🐎 horse', '🐇 rabbit'], ['Who is the mummy of the kitten?', '🐈 cat', '🐕 dog', '🐄 cow', '🐻 bear'], ['Who is the mummy of the piglet?', '🐖 pig', '🐑 sheep', '🐔 hen', '🦁 lion'],
  ['Who is the mummy of the duckling?', '🦆 duck', '🦉 owl', '🐸 frog', '🐟 fish'], ['Who is the mummy of the foal?', '🐎 horse', '🐐 goat', '🐇 rabbit', '🐖 pig'], ['Who was a tadpole when it was little?', '🐸 frog', '🐟 fish', '🐍 snake', '🐦 bird'], ['Who was a caterpillar when it was little?', '🦋 butterfly', '🐝 bee', '🐌 snail', '🕷️ spider'],
]);
quiz('jobs-quiz', [
  ['Who puts out fires?', '👩‍🚒 fire fighter', '👨‍🍳 cook', '👩‍🏫 teacher', '👨‍🌾 farmer'], ['Who helps us when we are ill?', '👩‍⚕️ doctor', '👨‍🚀 astronaut', '👷 builder', '👨‍🎤 singer'], ['Who teaches us at school?', '👩‍🏫 teacher', '👨‍✈️ pilot', '👩‍🌾 farmer', '👨‍🍳 cook'],
  ['Who flies a plane?', '👨‍✈️ pilot', '👩‍🍳 cook', '👷 builder', '👩‍⚕️ doctor'], ['Who grows our food?', '👨‍🌾 farmer', '👩‍🚀 astronaut', '👮 police', '👩‍🎤 singer'], ['Who cooks in a restaurant?', '👩‍🍳 cook', '👨‍🏫 teacher', '👨‍✈️ pilot', '👩‍🚒 fire fighter'],
  ['Who builds houses?', '👷 builder', '👩‍⚕️ doctor', '👨‍🎤 singer', '👩‍🌾 farmer'], ['Who paints pictures?', '👩‍🎨 artist', '👮 police', '👨‍✈️ pilot', '👷 builder'], ['Who sings songs on a stage?', '👩‍🎤 singer', '👨‍🚒 fire fighter', '👨‍🏫 teacher', '👷 builder'], ['Who fixes cars?', '👨‍🔧 mechanic', '👩‍🎨 artist', '👨‍🌾 farmer', '👩‍⚕️ doctor'],
]);

{
  const FACTS = [
    ['Fish live in water.', 1, 'Yes. Fish breathe under water.'], ['Cows can fly.', 0, 'No! Cows stay on the ground.'], ['The sun is hot.', 1, 'Yes. The sun is very, very hot.'], ['Ice is hot.', 0, 'No. Ice is cold.'],
    ['Spiders have eight legs.', 1, 'Yes. Count them, eight!'], ['Elephants are smaller than mice.', 0, 'No. Elephants are huge.'], ['Penguins are birds.', 1, 'Yes. They are birds that swim.'], ['Bananas grow under the ground.', 0, 'No. Bananas grow up high.'],
    ['We sleep to rest our bodies.', 1, 'Yes. Sleep helps us grow.'], ['A triangle has four sides.', 0, 'No. A triangle has three sides.'], ['Bees help flowers.', 1, 'Yes. Bees help plants make seeds.'], ['The moon is made of cheese.', 0, 'No. The moon is made of rock.'],
    ['Snails are very fast.', 0, 'No. Snails are very slow.'], ['Trees give us clean air.', 1, 'Yes. Thank you, trees!'], ['Whales are bigger than cars.', 1, 'Yes. Much bigger!'], ['Dogs say meow.', 0, 'No. Dogs say woof.'],
  ];
  game('true-or-false', (k) => {
    const qs = k.sample(FACTS, 8);
    return k.rounds(8, (i) => k.choose({ say: [qs[i][0], 'True or false?'], text: qs[i][0], options: [{ html: k.card('✅ true'), ok: !!qs[i][1] }, { html: k.card('❌ false'), ok: !qs[i][1] }], tell: qs[i][2] }));
  }, ['True or false?', ...FACTS.flatMap((f) => [f[0], f[2]])]);
}
{
  const NOISES = [
    ['🔔 bell', (k) => [0, .5].forEach((d) => { k.tone(1200, 1.2, { vol: .3, delay: d }); k.tone(2410, .7, { vol: .12, delay: d }); })],
    ['🥁 drum', (k) => [0, .3, .6, .75].forEach((d) => k.tone(170, .25, { to: 55, vol: .7, delay: d }))],
    ['🐦 bird', (k) => [0, .18, .36, .7, .88].forEach((d) => k.tone(2300, .12, { to: 3600, vol: .2, delay: d }))],
    ['🚑 ambulance', (k) => [0, .4, .8, 1.2].forEach((d, i) => k.tone(i % 2 ? 660 : 880, .4, { vol: .22, type: 'triangle', delay: d }))],
    ['⏰ clock', (k) => [0, .5, 1, 1.5].forEach((d, i) => k.noise(.04, { freq: i % 2 ? 2200 : 3000, q: 6, vol: .9, delay: d }))],
    ['🌧️ rain', (k) => { k.noise(2, { freq: 3800, q: .4, vol: .22 }); for (let i = 0; i < 14; i++) k.tone(1300 + Math.random() * 900, .04, { vol: .1, delay: Math.random() * 1.7 }); }],
    ['🚗 car horn', (k) => [0, .5].forEach((d) => [392, 494].forEach((f) => k.tone(f, .4, { type: 'square', vol: .1, delay: d })))],
    ['🎹 piano', (k) => [60, 64, 67, 72].forEach((m, i) => k.note(m, .8, i * .22))],
    ['👏 clapping', (k) => [0, .22, .44, .66, .88, 1.1].forEach((d) => k.noise(.09, { freq: 1500, q: 1.2, vol: 1, delay: d }))],
    ['🐝 bee', (k) => k.tone(190, 1.6, { type: 'sawtooth', to: 230, vol: .16 })],
  ];
  game('guess-the-sound', (k) => {
    const list = k.sample(NOISES, 8);
    return k.rounds(8, async (i) => {
      const [name, play] = list[i], ear = k.el('btn', '👂 🔊', null, () => play(k));
      const wrong = k.sample(NOISES.filter((n) => n[0] !== name), 3);
      k.ask('What made that sound?').then(() => play(k));
      return k.choose({ pic: ear, small: false, options: k.shuffle([name, ...wrong.map((w) => w[0])]).map((x) => ({ html: k.card(x), ok: x === name })) });
    });
  }, ['What made that sound?']);
}
{
  const bars = (dir, ...c) => c.map((x, i) => dir === 'v' ? `<rect x="${i * 900 / c.length}" width="${900 / c.length + 1}" height="600" fill="${x}"/>` : `<rect y="${i * 600 / c.length}" width="900" height="${600 / c.length + 1}" fill="${x}"/>`).join('');
  const FLAGS = {
    'South Africa': '<rect width="900" height="300" fill="#e03c31"/><rect y="300" width="900" height="300" fill="#001489"/><path d="M0 0 450 300 0 600M400 300H900" stroke="#fff" stroke-width="200" fill="none"/><path d="M0 0 450 300 0 600M400 300H900" stroke="#007749" stroke-width="120" fill="none"/><path d="M0 60 360 300 0 540Z" fill="#ffb81c"/><path d="M0 120 270 300 0 480Z" fill="#000"/>',
    France: bars('v', '#002395', '#fff', '#ed2939'), Italy: bars('v', '#009246', '#fff', '#ce2b37'), Germany: bars('h', '#000', '#dd0000', '#ffce00'), Ireland: bars('v', '#169b62', '#fff', '#ff883e'),
    Nigeria: bars('v', '#008751', '#fff', '#008751'), Japan: '<rect width="900" height="600" fill="#fff"/><circle cx="450" cy="300" r="180" fill="#bc002d"/>', Ukraine: bars('h', '#0057b7', '#ffd700'), Belgium: bars('v', '#000', '#fdda24', '#ef3340'),
    Sweden: '<rect width="900" height="600" fill="#006aa7"/><path d="M330 0V600M0 300H900" stroke="#fecc02" stroke-width="110"/>', Switzerland: '<rect width="900" height="600" fill="#d52b1e"/><path d="M450 110V490M260 300H640" stroke="#fff" stroke-width="120"/>',
    Botswana: '<rect width="900" height="600" fill="#75aadb"/><rect y="225" width="900" height="150" fill="#fff"/><rect y="250" width="900" height="100" fill="#000"/>', Bangladesh: '<rect width="900" height="600" fill="#006a4e"/><circle cx="410" cy="300" r="190" fill="#f42a41"/>',
    Poland: bars('h', '#fff', '#dc143c'), Austria: bars('h', '#ed2939', '#fff', '#ed2939'),
  };
  const names = Object.keys(FLAGS), flag = (n) => `<svg viewBox="0 0 900 600" style="width:min(80%,30cqw);max-height:80%;border-radius:6px;box-shadow:0 0 0 2px #1d2b5333">${FLAGS[n]}</svg>`;
  game('flags-quiz', (k) => {
    const list = k.sample(names, 8);
    return k.rounds(8, (i) => {
      const n = list[i], q = `Which flag is ${n}?`;
      return k.choose({ say: q, text: q, options: k.shuffle([n, ...k.sample(names.filter((x) => x !== n), 3)]).map((x) => ({ html: flag(x), ok: x === n })) });
    });
  }, names.map((n) => `Which flag is ${n}?`));
}
