'use strict';
// Quizzes. Each question: [what to ask, right answer, wrong answers...]. The first answer is the right one.
// The questions go from easy to hard: a level asks the next few, with more answers to choose from. After the last one all are mixed.
const quiz = (id, list) => game(id, (k) => {
  const qs = k.reach(list, k.up(5, 12, 4)), n = k.up(2, 4, 2);
  return k.rounds(qs.length, (i) => {
    const [q, right, ...wrong] = qs[i];
    return k.choose({ say: q, text: q, options: k.shuffle([right, ...k.sample(wrong, n - 1)]).map((x) => ({ html: k.card(x), ok: x === right })) });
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
  ['Who has a mane and roars?', '🦁 lion', '🐑 sheep', '🐰 rabbit', '🐸 frog'], ['Who carries food in its cheeks?', '🐹 hamster', '🐍 snake', '🐟 fish', '🦋 butterfly'],
  ['Who spins a web?', '🕷️ spider', '🐌 snail', '🐞 ladybird', '🐁 mouse'], ['Who has humps on its back?', '🐪 camel', '🐎 horse', '🐖 pig', '🦓 zebra'],
  ['Who runs the fastest?', '🐆 cheetah', '🐘 elephant', '🐢 tortoise', '🐖 pig'], ['Who hangs upside down to sleep?', '🦇 bat', '🐔 hen', '🐖 pig', '🐢 tortoise'],
  ['Who is black and white and eats bamboo?', '🐼 panda', '🦓 zebra', '🐧 penguin', '🐄 cow'], ['Who has sharp spikes all over?', '🦔 hedgehog', '🐇 rabbit', '🐑 sheep', '🦆 duck'],
  ['Who can copy our words?', '🦜 parrot', '🦆 duck', '🐟 fish', '🐢 tortoise'], ['Who is the tallest animal?', '🦒 giraffe', '🐘 elephant', '🦁 lion', '🐎 horse'],
  ['Who has a horn on its nose?', '🦏 rhino', '🦛 hippo', '🦓 zebra', '🐪 camel'], ['Who eats gum leaves and sleeps nearly all day?', '🐨 koala', '🐼 panda', '🦘 kangaroo', '🐿️ squirrel'],
  ['Who builds dams in rivers?', '🦫 beaver', '🐈 cat', '🐓 rooster', '🦒 giraffe'], ['Who sprays a very bad smell?', '🦨 skunk', '🦌 deer', '🐿️ squirrel', '🐇 rabbit'],
  ['Which one is a reptile?', '🦎 lizard', '🐸 frog', '🐁 mouse', '🦆 duck'], ['Which one lays eggs?', '🐊 crocodile', '🐕 dog', '🐘 elephant', '🐈 cat'],
  ['Which one is not a mammal?', '🦅 eagle', '🐬 dolphin', '🦇 bat', '🐘 elephant'],
]);
quiz('colour-quiz', [
  ['Find something red.', '🍓', '🍌', '🥦', '🫐'], ['Find something yellow.', '🍌', '🍓', '🥒', '🍇'], ['Find something green.', '🐸', '🐷', '🍊', '🦊'],
  ['Find something blue.', '🐳', '🐥', '🍅', '🥕'], ['Find something orange.', '🥕', '🥦', '🍇', '🍓'], ['Find something purple.', '🍇', '🍋', '🍎', '🥝'],
  ['Find something pink.', '🐷', '🐸', '🐻', '🐥'], ['Find something brown.', '🐻', '🐥', '🐳', '🍓'], ['Find something white.', '🐑', '🍅', '🥒', '🍊'], ['Find something black.', '🎩', '🍋', '🍓', '🐸'],
  ['Find something grey.', '🐘', '🍋', '🐸', '🍓'], ['What colour is grass?', '🟢 green', '🔴 red', '🔵 blue', '🟣 purple'],
  ['What colour is snow?', '⚪ white', '🟢 green', '🔴 red', '🟤 brown'], ['What colour is the sky on a sunny day?', '🔵 blue', '🟢 green', '🔴 red', '🟤 brown'],
  ['What colour is a ripe banana?', '🟡 yellow', '🔵 blue', '🔴 red', '⚫ black'], ['What colour is milk chocolate?', '🟤 brown', '🟢 green', '🔵 blue', '🟡 yellow'],
  ['Which one is not red?', '🍋', '🍎', '🍓', '🍒'], ['Which one is not green?', '🍊', '🥦', '🥒', '🐸'],
  ['Which one is not yellow?', '🍇', '🍌', '🍋', '🐥'], ['What colours are on a zebra?', '⚫⚪ black and white', '🔴🔵 red and blue', '🟢🟡 green and yellow', '🟣🟠 purple and orange'],
  ['What do blue and yellow make?', '🟢 green', '🔴 red', '🟤 brown', '⚫ black'], ['What do red and yellow make?', '🟠 orange', '🔵 blue', '🟢 green', '⚪ white'],
  ['What do red and blue make?', '🟣 purple', '🟡 yellow', '🟢 green', '🟠 orange'], ['Which colour is at the top of a rainbow?', '🔴 red', '🟢 green', '🟡 yellow', '🟣 purple'],
  ['What colour is a ruby?', '🔴 red', '🟢 green', '🔵 blue', '🟡 yellow'], ['What colour is an emerald?', '🟢 green', '🔴 red', '⚫ black', '🟠 orange'],
  ['Which colour comes after red in the rainbow?', '🟠 orange', '🔵 blue', '🟢 green', '🟣 purple'],
]);
quiz('space-quiz', [
  ['What do we live on?', '🌍 Earth', '🌙 Moon', '☀️ Sun', '⭐ star'], ['What gives us light in the day?', '☀️ Sun', '🌙 Moon', '🌍 Earth', '☁️ cloud'],
  ['What do we see at night?', '🌙 Moon', '🌈 rainbow', '☀️ Sun', '🌻 flower'], ['What takes people to space?', '🚀 rocket', '🚌 bus', '⛵ boat', '🚲 bike'],
  ['Which planet has big rings?', '🪐 Saturn', '🌍 Earth', '🌙 Moon', '☀️ Sun'], ['Who goes to space?', '👩‍🚀 astronaut', '👨‍🌾 farmer', '👩‍🍳 cook', '👮 police'],
  ['What do we use to look at the stars?', '🔭 telescope', '🥄 spoon', '☎️ phone', '🔨 hammer'], ['What has a bright tail and flies past in space?', '☄️ comet', '✈️ plane', '🎈 balloon', '🐦 bird'],
  ['Which one is the hottest?', '☀️ Sun', '🌙 Moon', '🌍 Earth', '🍦 ice cream'], ['What goes around and around the Earth?', '🌙 Moon', '☀️ Sun', '🚗 car', '⭐ star'],
  ['What do astronauts wear outside in space?', '🧑‍🚀 space suit', '👗 dress', '🩱 swimsuit', '🩳 shorts'], ['What happens to people inside a space station?', '🎈 they float', '🌊 they get wet', '🪨 they sink', '🌳 they climb'],
  ['Where do astronauts live in space?', '🛰️ space station', '🏰 castle', '⛺ tent', '🚢 ship'], ['How many moons does the Earth have?', '🌙 one', '🌙🌙 two', '🌙🌙🌙 three', '🎱 eight'],
  ['What is the Sun?', '⭐ a star', '🌍 a planet', '🌙 a moon', '🎈 a balloon'], ['Who has walked on the moon?', '👨‍🚀 people', '🐄 cows', '🐘 elephants', '🐟 fish'],
  ['What made the round holes on the moon?', '☄️ space rocks', '🌧️ rain', '🐇 rabbits', '🚗 cars'], ['Which planet is called the red planet?', '🔴 Mars', '🔵 Neptune', '🌍 Earth', '🪐 Saturn'],
  ['How long does the Earth take to spin around once?', '☀️ one day', '📅 one year', '⏱️ one minute', '🎂 ten years'], ['How long does the Earth take to go around the Sun?', '📅 one year', '☀️ one day', '🕐 one hour', '⏱️ one minute'],
  ['Which planet is the biggest?', '🟠 Jupiter', '🌍 Earth', '🔴 Mars', '🔵 Neptune'], ['What pulls things down to the ground?', '🍎 gravity', '💡 light', '🎵 sound', '💨 wind'],
  ['What is our galaxy called?', '🌌 Milky Way', '🍫 Chocolate Bar', '☁️ Big Cloud', '🌈 Rainbow Road'], ['Which planet is closest to the Sun?', '⚫ Mercury', '🌍 Earth', '🪐 Saturn', '🔵 Neptune'],
  ['Which planet is farthest from the Sun?', '🔵 Neptune', '🌍 Earth', '🔴 Mars', '🟠 Jupiter'], ['How many planets go around our Sun?', '🎱 eight', '🖐️ five', '✌️ two', '👐 ten'],
]);
quiz('dinosaur-quiz', [
  ['Which one is a dinosaur?', '🦕', '🐘', '🐢', '🦒'], ['Which dinosaur has big sharp teeth?', '🦖 T rex', '🦕 long neck', '🐇 rabbit', '🐑 sheep'],
  ['Which dinosaur has a very long neck?', '🦕 long neck', '🦖 T rex', '🐖 pig', '🐁 mouse'], ['How were baby dinosaurs born?', '🥚 from eggs', '🌱 from seeds', '🎁 from a box', '🌳 from trees'],
  ['What did the long neck dinosaur eat?', '🌿 leaves', '🍕 pizza', '🍦 ice cream', '🍬 sweets'], ['What do we find under the ground from dinosaurs?', '🦴 bones', '🧦 socks', '🚗 cars', '🎩 hats'],
  ['Who digs up dinosaur bones?', '🧑‍🔬 scientist', '👩‍🚒 fire fighter', '👨‍🍳 cook', '👮 police'], ['Which animal today is family of the dinosaurs?', '🐔 bird', '🐶 dog', '🐱 cat', '🐄 cow'],
  ['Where can we see dinosaur bones today?', '🏛️ museum', '🏊 swimming pool', '🏦 bank', '🚌 bus'], ['How did T rex walk?', '🦵 on two legs', '🐾 on four legs', '🐍 on its tummy', '🛞 on wheels'],
  ['What were the arms of T rex like?', '🤏 very small', '📏 very long', '🪽 like wings', '🌳 like trees'], ['How long was the longest dinosaur?', '🚌 longer than a bus', '🐈 like a cat', '🐕 like a dog', '🚲 like a bike'],
  ['Which dinosaur has three horns?', '🦏 Triceratops', '🦖 T rex', '🦕 Diplodocus', '🦅 Pterosaur'], ['What do we call bones that turned into stone?', '🦴 fossils', '🧱 bricks', '🍪 cookies', '💎 diamonds'],
  ['What did some small dinosaurs have, just like birds?', '🪶 feathers', '🎩 hats', '👓 glasses', '🧦 socks'], ['Who flew in the sky when dinosaurs lived?', '🦅 Pterosaurs', '🦖 T rex', '🦕 Diplodocus', '🐧 penguins'],
  ['Which dinosaur had big plates along its back?', '🦎 Stegosaurus', '🦖 T rex', '🦕 Diplodocus', '🦏 Triceratops'], ['What do we call an animal that eats only plants?', '🌿 herbivore', '🥩 carnivore', '🤖 robot', '🚀 astronaut'],
  ['What do we call an animal that eats meat?', '🥩 carnivore', '🌿 herbivore', '🤖 robot', '🚀 astronaut'], ['Who was already here when the dinosaurs lived?', '🐢 turtles', '🧑 people', '🐕 dogs', '🤖 robots'],
  ['What hit the Earth when the big dinosaurs died out?', '☄️ a space rock', '⚽ a ball', '🌙 the moon', '🚀 a rocket'], ['What does the word dinosaur mean?', '🦎 terrible lizard', '🐓 funny chicken', '🐘 big elephant', '🐟 old fish'],
  ['Who studies fossils?', '🧑‍🔬 palaeontologist', '🧑‍🍳 chef', '🧑‍✈️ pilot', '🧑‍🏫 teacher'],
]);
quiz('body-quiz', [
  ['What do we see with?', '👀 eyes', '👂 ear', '🦶 foot', '✋ hand'], ['What do we hear with?', '👂 ear', '👃 nose', '👀 eyes', '🦵 leg'], ['What do we smell with?', '👃 nose', '👂 ear', '🦶 foot', '💪 arm'],
  ['What do we taste with?', '👅 tongue', '👂 ear', '✋ hand', '👀 eyes'], ['What do we clap with?', '👏 hands', '🦶 foot', '👃 nose', '👂 ear'], ['What goes inside a shoe?', '🦶 foot', '✋ hand', '👂 ear', '👅 tongue'],
  ['What do we bite food with?', '🦷 teeth', '👀 eyes', '🦵 leg', '👂 ear'], ['What helps us think?', '🧠 brain', '🦶 foot', '👃 nose', '💪 arm'], ['What pumps blood around our body?', '❤️ heart', '🦷 teeth', '👂 ear', '👅 tongue'],
  ['What do we kick a ball with?', '🦵 leg', '👃 nose', '👂 ear', '👅 tongue'],
  ['How many fingers are on one hand?', '🖐️ five', '✌️ two', '🎱 eight', '👐 ten'], ['Which part bends in the middle of your leg?', '🦵 knee', '💪 elbow', '👃 nose', '👂 ear'],
  ['Which part bends in the middle of your arm?', '💪 elbow', '🦵 knee', '👃 nose', '👂 ear'], ['What washes germs off our hands?', '🧼 soap', '🍯 honey', '🎨 paint', '🥛 milk'],
  ['Where does our food go when we swallow it?', '🍽️ tummy', '🧠 brain', '🦶 foot', '👂 ear'], ['What is hard and grows at the end of our fingers?', '💅 nails', '👅 tongue', '👀 eyes', '🦷 teeth'],
  ['What holds our body up on the inside?', '🦴 bones', '🩸 blood', '💇 hair', '👅 tongue'], ['How many times should we brush our teeth each day?', '✌️ two times', '🎱 eight times', '🚫 never', '👐 ten times'],
  ['How many toes do most people have?', '👐 ten', '🖐️ five', '🎱 eight', '✌️ two'], ['What makes our muscles strong?', '🏃 exercise', '📺 watching TV', '🍬 sweets', '🛋️ sitting'],
  ['What do we breathe with?', '🫁 lungs', '🦴 bones', '🦷 teeth', '🦵 leg'], ['Which teeth fall out when you are about six?', '🦷 milk teeth', '🦈 shark teeth', '🪥 brush teeth', '🧛 vampire teeth'],
  ['What carries food and air all around our body?', '🩸 blood', '💧 tears', '💇 hair', '🦴 bones'], ['Which is the hardest part of our body?', '🦷 teeth', '👂 ear', '👅 tongue', '💇 hair'],
  ['What do tears do for us?', '👀 clean our eyes', '👂 clean our ears', '🦷 clean our teeth', '🦶 clean our feet'],
]);
quiz('food-quiz', [
  ['Which one grows on a tree?', '🍎 apple', '🥕 carrot', '🥔 potato', '🧅 onion'], ['Which one grows under the ground?', '🥕 carrot', '🍌 banana', '🍒 cherry', '🍋 lemon'],
  ['Where does milk come from?', '🐄 cow', '🐟 fish', '🌳 tree', '🐝 bee'], ['Where do eggs come from?', '🐔 hen', '🐄 cow', '🐑 sheep', '🌻 flower'], ['Where does honey come from?', '🐝 bee', '🐖 pig', '🐔 hen', '🐟 fish'],
  ['What is bread made from?', '🌾 wheat', '🧀 cheese', '🍇 grapes', '🐟 fish'], ['What is cheese made from?', '🥛 milk', '🍎 apple', '🌾 wheat', '🍅 tomato'], ['Which one is a vegetable?', '🥦 broccoli', '🍰 cake', '🍓 strawberry', '🧀 cheese'],
  ['Which one is a fruit?', '🍉 watermelon', '🥔 potato', '🍞 bread', '🥚 egg'], ['What are chips made from?', '🥔 potato', '🍌 banana', '🥛 milk', '🍓 strawberry'],
  ['What is popcorn made from?', '🌽 corn', '🥔 potato', '🍎 apple', '🥚 egg'], ['What is orange juice made from?', '🍊 oranges', '🥕 carrots', '🧀 cheese', '🍞 bread'],
  ['What is tomato sauce made from?', '🍅 tomatoes', '🍋 lemons', '🍇 grapes', '🥛 milk'], ['Which one makes you cry when you cut it?', '🧅 onion', '🍌 banana', '🍞 bread', '🍓 strawberry'],
  ['Which one is the healthiest snack?', '🍎 apple', '🍭 lollipop', '🍩 doughnut', '🍫 chocolate'], ['Which one comes from the sea?', '🦐 shrimp', '🥚 egg', '🍗 chicken', '🍞 bread'],
  ['Which one grows on a palm tree?', '🥥 coconut', '🍓 strawberry', '🥕 carrot', '🍉 watermelon'], ['Which one makes food salty?', '🧂 salt', '🍯 honey', '🍋 lemon', '🥛 milk'],
  ['Which one has a big stone inside?', '🍑 peach', '🍌 banana', '🍓 strawberry', '🍊 orange'], ['What are raisins made from?', '🍇 grapes', '🍒 cherries', '🍌 bananas', '🥔 potatoes'],
  ['What is butter made from?', '🥛 milk', '🌾 wheat', '🍎 apple', '🐟 fish'], ['What is peanut butter made from?', '🥜 peanuts', '🥛 milk', '🍯 honey', '🧀 cheese'],
  ['What is chocolate made from?', '🫘 cocoa beans', '🥕 carrots', '🧀 cheese', '🐟 fish'], ['What is yoghurt made from?', '🥛 milk', '🥔 potatoes', '🌽 corn', '🍅 tomatoes'],
  ['Where does rice grow?', '🌾 in wet fields', '🌳 on trees', '🌊 in the sea', '🐔 under a hen'], ['Which part of the carrot plant do we eat most?', '🥕 the root', '🌸 the flower', '🌰 the seed', '🪵 the wood'],
  ['Which one is really a fruit, with seeds inside?', '🍅 tomato', '🥕 carrot', '🥔 potato', '🥬 lettuce'],
]);
quiz('ocean-quiz', [
  ['Who has eight arms?', '🐙 octopus', '🐟 fish', '🐬 dolphin', '🐢 turtle'], ['Who is the biggest?', '🐋 whale', '🦀 crab', '🦐 shrimp', '🐠 fish'], ['Who walks sideways?', '🦀 crab', '🐬 dolphin', '🦈 shark', '🐋 whale'],
  ['Who has a hard shell and swims slowly?', '🐢 turtle', '🐙 octopus', '🐬 dolphin', '🐟 fish'], ['Who has lots of sharp teeth?', '🦈 shark', '🐚 shell', '🦐 shrimp', '🐠 fish'], ['Who jumps out of the water and clicks?', '🐬 dolphin', '🦀 crab', '🐚 shell', '🐙 octopus'],
  ['What can we find on the beach?', '🐚 shell', '🐄 cow', '🌲 tree', '⛄ snowman'], ['What floats on the sea?', '⛵ boat', '🚗 car', '🚂 train', '🚲 bike'], ['Who has clapping flippers and likes fish?', '🦭 seal', '🐘 elephant', '🐒 monkey', '🐔 hen'], ['What does the sea taste like?', '🧂 salty', '🍯 sweet', '🍋 sour', '🌶️ hot'],
  ['Who looks like a star?', '⭐ starfish', '🦀 crab', '🐋 whale', '🐢 turtle'], ['Who can puff up like a ball?', '🐡 puffer fish', '🦈 shark', '🐙 octopus', '🐬 dolphin'],
  ['Which bird dives for fish in icy water?', '🐧 penguin', '🦜 parrot', '🦚 peacock', '🐓 rooster'], ['Where do turtles lay their eggs?', '🏖️ on the beach', '🌳 in trees', '🧊 on ice', '🏠 in a house'],
  ['How much of the Earth is covered by water?', '🌊 most of it', '🤏 only a little', '🚫 none', '🥄 one spoon'], ['What is home to many fish?', '🪸 coral reef', '🏜️ desert', '🌳 tree', '🏔️ mountain'],
  ['Who squirts black ink?', '🦑 squid', '🐢 turtle', '🐬 dolphin', '🦀 crab'], ['Who makes pearls?', '🦪 oyster', '🦈 shark', '🦭 seal', '🐧 penguin'],
  ['What do fish breathe with?', '🐟 gills', '👃 nose', '👂 ears', '🪶 feathers'], ['What does a whale come up for?', '💨 air', '🍕 pizza', '🌙 the moon', '🌳 trees'],
  ['Who is not a fish?', '🐬 dolphin', '🦈 shark', '🐠 clown fish', '🐡 puffer fish'], ['Who is the biggest animal that ever lived?', '🐋 blue whale', '🦖 T rex', '🐘 elephant', '🦈 shark'],
  ['Who has three hearts?', '🐙 octopus', '🐬 dolphin', '🦭 seal', '🐢 turtle'], ['What do we call the sea going up and down the beach each day?', '🌊 the tide', '🌈 the rainbow', '🌪️ the tornado', '☁️ the cloud'],
  ['What do we call a giant wave made by an earthquake?', '🌊 tsunami', '🌪️ tornado', '🌈 rainbow', '🌫️ fog'],
]);
quiz('road-safety', [
  ['Which light means stop?', '🔴 red', '🟢 green', '🔵 blue', '🟣 purple'], ['Which light means go?', '🟢 green', '🔴 red', '🟤 brown', '⚫ black'], ['What do we do before we cross the road?', '👀 look both ways', '🏃 run', '🎮 play', '😴 sleep'],
  ['What do we hold when we cross the road?', '🤝 a grown-up\'s hand', '🎈 a balloon', '🍦 ice cream', '⚽ a ball'], ['What keeps your head safe on a bike?', '⛑️ helmet', '🎩 hat', '👑 crown', '🎀 bow'],
  ['Where do we play with a ball?', '🏞️ in the park', '🛣️ on the road', '🚗 behind a car', '🚂 on train tracks'], ['What do we wear in a car?', '💺 seat belt', '🩱 swimsuit', '🎭 mask', '🦺 cape'], ['Which one comes with a siren?', '🚑 ambulance', '🚲 bike', '🛴 scooter', '🛹 skateboard'],
  ['What does the red man tell us?', '🧍 wait', '🏃 run', '🚲 ride', '💃 dance'], ['What does the green man tell us?', '🚶 walk across', '🛌 lie down', '😴 sleep', '🧎 sit down'],
  ['What do we listen for before we cross?', '🚗 cars', '🐟 fish', '🎻 violins', '❄️ snow'], ['Where do we wait for a bus?', '🚏 at the bus stop', '🛣️ in the road', '🌳 up a tree', '🏊 in a pool'],
  ['Where should children sit in a car?', '💺 in the back seat', '🚗 on the roof', '🧳 with the bags', '🛞 on the wheel'], ['Your ball rolls onto the road. What do you do?', '🛑 stop and tell a grown-up', '🏃 run after it', '🙈 close your eyes', '🚲 ride after it'],
  ['Where is the safest place to cross?', '🦓 zebra crossing', '🚗 between cars', '🌙 where it is dark', '🙈 where nobody sees you'], ['What should we do when a train is coming?', '🛑 stop and wait', '🏃 run across', '🧺 have a picnic', '💃 dance on the track'],
  ['Which clothes can drivers see best at night?', '🦺 bright clothes', '🖤 black clothes', '🤎 brown clothes', '🌑 dark clothes'], ['What does a bike need at night?', '🔦 a light', '☂️ an umbrella', '🎈 a balloon', '🍦 an ice cream'],
  ['What does the yellow light tell drivers?', '🟡 get ready to stop', '🏎️ go very fast', '😴 go to sleep', '🎵 sing a song'], ['What must a driver not look at while driving?', '📱 phone', '🛣️ road', '🪞 mirror', '🚦 traffic light'],
  ['You get off a bus. When do you cross?', '🚌 when the bus has gone', '🏃 at once, in front of the bus', '🙈 with your eyes closed', '🎮 while you play a game'], ['How many sides does a stop sign have?', '🛑 eight', '🔺 three', '🟦 four', '✌️ two'],
]);
quiz('weather-quiz', [
  ['It is raining. What do you need?', '☂️ umbrella', '🕶️ sunglasses', '🩳 shorts', '🍦 ice cream'], ['It is very sunny. What do you need?', '🧢 sun hat', '🧣 scarf', '🧤 gloves', '☂️ umbrella'], ['It is cold. What do you need?', '🧥 coat', '🩱 swimsuit', '🩴 sandals', '🕶️ sunglasses'],
  ['What can you build in the snow?', '⛄ snowman', '🏖️ sandcastle', '🌻 flower', '🛶 boat'], ['What comes after rain when the sun shines?', '🌈 rainbow', '⛄ snowman', '🌙 Moon', '🔥 fire'], ['What makes a kite fly?', '💨 wind', '☔ rain', '❄️ snow', '🌙 Moon'],
  ['Your hands are cold. What do you need?', '🧤 gloves', '🧦 socks', '👓 glasses', '🎩 hat'], ['It is hot. What is good to drink?', '💧 water', '🍲 soup', '☕ hot coffee', '🧂 salt'], ['What flashes in a storm?', '⚡ lightning', '🌻 flower', '🌈 rainbow', '🍃 leaf'],
  ['Where does rain come from?', '☁️ clouds', '🌳 trees', '🪨 rocks', '🏠 houses'], ['What do we call frozen water?', '🧊 ice', '🔥 fire', '🍯 honey', '🪵 wood'],
  ['It is muddy. What do you wear?', '🥾 boots', '🩴 sandals', '🩰 ballet shoes', '🧦 socks'], ['What do we put on our skin in the sun?', '🧴 sun cream', '🧈 butter', '🎨 paint', '🍯 honey'],
  ['When do the leaves fall from the trees?', '🍂 autumn', '🌷 spring', '🏖️ summer', '🎂 on your birthday'], ['When do many new flowers open?', '🌷 spring', '⛄ winter', '🍂 autumn', '🌙 at midnight'],
  ['What do we hear after lightning?', '⛈️ thunder', '🎵 music', '🔔 bells', '🐦 birds'], ['What tells us how hot it is?', '🌡️ thermometer', '⏰ clock', '📏 ruler', '🔭 telescope'],
  ['Where is it very hot and very dry?', '🏜️ desert', '🏔️ snowy mountain', '🌊 sea', '🧊 iceberg'], ['Which wind spins around and around?', '🌪️ tornado', '🌈 rainbow', '❄️ snow', '☁️ cloud'],
  ['How many colours do we say a rainbow has?', '🌈 seven', '✌️ two', '🤟 three', '💯 a hundred'], ['What do we call a cloud that sits on the ground?', '🌫️ fog', '🌊 wave', '🔥 fire', '🌋 volcano'],
  ['There is lightning. Where is it safe?', '🏠 inside', '🌳 under a tree', '🏊 in the pool', '⛰️ on a hill'], ['What do we need to see a rainbow?', '🌦️ rain and sun', '🌙 moon and stars', '❄️ snow and ice', '💨 wind and sand'],
  ['What happens to a puddle in the sun?', '💨 it dries up', '🧊 it freezes', '🌊 it gets bigger', '🍓 it turns red'], ['What turns water into steam?', '🔥 heat', '🧊 ice', '🌙 the moon', '🎵 music'],
]);
quiz('baby-animals', [
  ['Who is the mummy of the chick?', '🐔 hen', '🐄 cow', '🐟 fish', '🐘 elephant'], ['Who is the mummy of the calf?', '🐄 cow', '🐔 hen', '🐱 cat', '🐸 frog'], ['Who is the mummy of the lamb?', '🐑 sheep', '🐖 pig', '🐶 dog', '🦆 duck'],
  ['Who is the mummy of the puppy?', '🐕 dog', '🐈 cat', '🐎 horse', '🐇 rabbit'], ['Who is the mummy of the kitten?', '🐈 cat', '🐕 dog', '🐄 cow', '🐻 bear'], ['Who is the mummy of the piglet?', '🐖 pig', '🐑 sheep', '🐔 hen', '🦁 lion'],
  ['Who is the mummy of the duckling?', '🦆 duck', '🦉 owl', '🐸 frog', '🐟 fish'], ['Who is the mummy of the foal?', '🐎 horse', '🐐 goat', '🐇 rabbit', '🐖 pig'], ['Who was a tadpole when it was little?', '🐸 frog', '🐟 fish', '🐍 snake', '🐦 bird'], ['Who was a caterpillar when it was little?', '🦋 butterfly', '🐝 bee', '🐌 snail', '🕷️ spider'],
  ['Which baby comes out of an egg?', '🐣 chick', '🐶 puppy', '🐱 kitten', '🐷 piglet'], ['Where do baby birds live?', '🪺 in a nest', '🏊 in a pool', '🐚 in a shell', '🚗 in a car'],
  ['Where does a baby kangaroo ride?', '🦘 in a pouch', '🪺 in a nest', '🚲 on a bike', '🐚 in a shell'], ['What do baby kittens drink?', '🥛 milk', '🧃 juice', '☕ coffee', '🥤 cola'],
  ['Whose baby is called a kid?', '🐐 goat', '🐄 cow', '🐟 fish', '🦆 duck'], ['Whose baby is called a cub?', '🐻 bear', '🐎 horse', '🐑 sheep', '🐔 hen'],
  ['Whose baby is called a joey?', '🦘 kangaroo', '🐘 elephant', '🐈 cat', '🐸 frog'], ['Whose baby is called a fawn?', '🦌 deer', '🐖 pig', '🐧 penguin', '🐍 snake'],
  ['Whose baby is called an owlet?', '🦉 owl', '🐺 wolf', '🐂 ox', '🦆 duck'], ['Who keeps an egg warm on its feet?', '🐧 penguin', '🦆 duck', '🦅 eagle', '🐢 turtle'],
  ['What is a baby elephant called?', '🐘 calf', '🐶 puppy', '🐱 kitten', '🐑 lamb'], ['Whose baby is called a cygnet?', '🦢 swan', '🐔 hen', '🦜 parrot', '🦇 bat'],
  ['What is a baby seal called?', '🦭 pup', '🐥 duckling', '🐐 kid', '🐴 foal'], ['What grows first when a tadpole changes?', '🦵 back legs', '🪶 feathers', '👂 ears', '🦷 teeth'],
  ['What is a baby fish called?', '🐟 fry', '🐻 cub', '🐑 lamb', '🐴 foal'], ['Which baby is the heaviest?', '🐋 whale calf', '🐘 elephant calf', '🦒 giraffe calf', '🐴 foal'],
]);
quiz('jobs-quiz', [
  ['Who puts out fires?', '👩‍🚒 fire fighter', '👨‍🍳 cook', '👩‍🏫 teacher', '👨‍🌾 farmer'], ['Who helps us when we are ill?', '👩‍⚕️ doctor', '👨‍🚀 astronaut', '👷 builder', '👨‍🎤 singer'], ['Who teaches us at school?', '👩‍🏫 teacher', '👨‍✈️ pilot', '👩‍🌾 farmer', '👨‍🍳 cook'],
  ['Who flies a plane?', '👨‍✈️ pilot', '👩‍🍳 cook', '👷 builder', '👩‍⚕️ doctor'], ['Who grows our food?', '👨‍🌾 farmer', '👩‍🚀 astronaut', '👮 police', '👩‍🎤 singer'], ['Who cooks in a restaurant?', '👩‍🍳 cook', '👨‍🏫 teacher', '👨‍✈️ pilot', '👩‍🚒 fire fighter'],
  ['Who builds houses?', '👷 builder', '👩‍⚕️ doctor', '👨‍🎤 singer', '👩‍🌾 farmer'], ['Who paints pictures?', '👩‍🎨 artist', '👮 police', '👨‍✈️ pilot', '👷 builder'], ['Who sings songs on a stage?', '👩‍🎤 singer', '👨‍🚒 fire fighter', '👨‍🏫 teacher', '👷 builder'], ['Who fixes cars?', '👨‍🔧 mechanic', '👩‍🎨 artist', '👨‍🌾 farmer', '👩‍⚕️ doctor'],
  ['Who looks after our teeth?', '🦷 dentist', '👷 builder', '👨‍🌾 farmer', '👨‍✈️ pilot'], ['Who keeps us safe and catches thieves?', '👮 police', '👩‍🍳 cook', '👩‍🎨 artist', '👨‍🌾 farmer'],
  ['Who bakes our bread?', '🥖 baker', '👮 police', '👨‍✈️ pilot', '👩‍🏫 teacher'], ['Who cuts our hair?', '💇 hairdresser', '👷 builder', '👨‍🌾 farmer', '👨‍🚀 astronaut'],
  ['Who drives the bus?', '🚌 bus driver', '👩‍🍳 cook', '👩‍🎨 artist', '👩‍⚕️ doctor'], ['Who helps sick animals?', '🐾 vet', '👨‍✈️ pilot', '👷 builder', '👩‍🎤 singer'],
  ['Who brings the letters?', '📬 post worker', '👩‍🍳 cook', '👩‍⚕️ doctor', '👩‍🎤 singer'], ['Who takes away the rubbish?', '🚛 rubbish collector', '👩‍🏫 teacher', '👨‍✈️ pilot', '👩‍🎨 artist'],
  ['Who takes photos?', '📷 photographer', '👷 builder', '👨‍🌾 farmer', '🥖 baker'], ['Who helps us find a book?', '📚 librarian', '🎣 fisher', '👨‍🔧 mechanic', '👩‍🚒 fire fighter'],
  ['Who sews our clothes?', '🧵 tailor', '👮 police', '🚌 bus driver', '🦷 dentist'], ['Who mends the water pipes?', '🔧 plumber', '👩‍🎨 artist', '📚 librarian', '💇 hairdresser'],
  ['Who tells a computer what to do?', '👩‍💻 programmer', '🥖 baker', '👨‍🌾 farmer', '💇 hairdresser'], ['Who mends the wires for our lights?', '💡 electrician', '👩‍🍳 cook', '🎣 fisher', '👩‍🎤 singer'],
  ['Who digs for gold under the ground?', '⛏️ miner', '👨‍✈️ pilot', '👩‍⚕️ doctor', '📷 photographer'], ['Who draws the plans for a new building?', '📐 architect', '🥖 baker', '🐾 vet', '📬 post worker'],
  ['Who decides what is fair in a court?', '👩‍⚖️ judge', '👨‍🍳 cook', '👷 builder', '🧵 tailor'], ['Who studies the stars?', '🔭 astronomer', '👨‍🌾 farmer', '🦷 dentist', '🔧 plumber'],
]);

{
  const FACTS = [
    ['Fish live in water.', 1, 'Yes. Fish breathe under water.'], ['Cows can fly.', 0, 'No! Cows stay on the ground.'], ['The sun is hot.', 1, 'Yes. The sun is very, very hot.'], ['Ice is hot.', 0, 'No. Ice is cold.'],
    ['Spiders have eight legs.', 1, 'Yes. Count them, eight!'], ['Elephants are smaller than mice.', 0, 'No. Elephants are huge.'], ['Penguins are birds.', 1, 'Yes. They are birds that swim.'], ['Bananas grow under the ground.', 0, 'No. Bananas grow up high.'],
    ['We sleep to rest our bodies.', 1, 'Yes. Sleep helps us grow.'], ['A triangle has four sides.', 0, 'No. A triangle has three sides.'], ['Bees help flowers.', 1, 'Yes. Bees help plants make seeds.'], ['The moon is made of cheese.', 0, 'No. The moon is made of rock.'],
    ['Snails are very fast.', 0, 'No. Snails are very slow.'], ['Trees give us clean air.', 1, 'Yes. Thank you, trees!'], ['Whales are bigger than cars.', 1, 'Yes. Much bigger!'], ['Dogs say meow.', 0, 'No. Dogs say woof.'],
    ['Fire is hot.', 1, 'Yes. Never touch fire.'],
    ['Cars have legs.', 0, 'No. Cars have wheels.'],
    ['Birds have feathers.', 1, 'Yes. Feathers keep them warm.'],
    ['Rabbits lay eggs.', 0, 'No. Rabbits have baby bunnies.'],
    ['Night comes after day.', 1, 'Yes. Then the day comes again.'],
    ['The sea is made of milk.', 0, 'No. The sea is salty water.'],
    ['Plants need water to grow.', 1, 'Yes. Water and sunshine too.'],
    ['A square has four sides.', 1, 'Yes. And they are all the same.'],
    ['Turtles can take off their shells.', 0, 'No. The shell is part of the turtle.'],
    ['Frogs start life as tadpoles.', 1, 'Yes. They grow legs later.'],
    ['Sharks have bones like us.', 0, 'No. A shark has no bones at all.'],
    ['Bats are birds.', 0, 'No. Bats are mammals that fly.'],
    ['A spider is an insect.', 0, 'No. Insects have six legs.'],
    ['Ice floats on water.', 1, 'Yes. Even giant icebergs float.'],
    ['Snakes smell with their tongues.', 1, 'Yes. That is why they stick them out.'],
    ['The Earth is flat.', 0, 'No. The Earth is round like a ball.'],
    ['Butterflies taste with their feet.', 1, 'Yes. They stand on their food to taste it.'],
    ['All birds can fly.', 0, 'No. Ostriches and penguins cannot fly.'],
    ['Light is faster than sound.', 1, 'Yes. So we see lightning before we hear thunder.'],
    ['An octopus has two hearts.', 0, 'No. An octopus has three hearts.'],
    ['Bananas are berries.', 1, 'Yes. It sounds silly, but it is true!'],
    ['The sun goes around the Earth.', 0, 'No. The Earth goes around the sun.'],
    ['Goldfish can close their eyes.', 0, 'No. Goldfish have no eyelids.'],
    ['Polar bears have black skin.', 1, 'Yes. Their skin is black under the white fur.'],
  ];
  game('true-or-false', (k) => {
    const qs = k.reach(FACTS, k.up(5, 12, 3));
    return k.rounds(qs.length, (i) => k.choose({ say: [qs[i][0], 'True or false?'], text: qs[i][0], options: [{ html: k.card('✅ true'), ok: !!qs[i][1] }, { html: k.card('❌ false'), ok: !qs[i][1] }], tell: qs[i][2] }));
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
    // From level 6 there are two sounds, and the question is which one came first or last.
    const list = k.sample(NOISES, 6), n = k.up(1, 5, 2), two = k.level > 5;
    return k.rounds(6, async (i) => {
      const last = two && k.level > 7 && Math.random() < .5, other = k.pick(NOISES.filter((x) => x !== list[i])), [name, one] = list[i], q = !two ? 'What made that sound?' : last ? 'Which sound came last?' : 'Which sound came first?';
      const play = !two ? one : (z) => { const [a, b] = last ? [other[1], one] : [one, other[1]]; a(z); k.after(2200, () => b(z)); }, ear = k.el('btn', '👂 🔊', null, () => play(k));
      const wrong = [...(two ? [other] : []), ...k.sample(NOISES.filter((x) => x[0] !== name && x !== other), n)].slice(0, n);
      k.ask(q).then(() => play(k));
      return k.choose({ pic: ear, small: false, options: k.shuffle([name, ...wrong.map((w) => w[0])]).map((x) => ({ html: k.card(x), ok: x === name })) });
    });
  }, ['What made that sound?', 'Which sound came first?', 'Which sound came last?']);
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
    Netherlands: bars('h', '#ae1c28', '#fff', '#21468b'), Denmark: '<rect width="900" height="600" fill="#c8102e"/><path d="M330 0V600M0 300H900" stroke="#fff" stroke-width="86"/>', Finland: '<rect width="900" height="600" fill="#fff"/><path d="M320 0V600M0 300H900" stroke="#002f6c" stroke-width="160"/>',
    Norway: '<rect width="900" height="600" fill="#ba0c2f"/><path d="M330 0V600M0 300H900" stroke="#fff" stroke-width="150"/><path d="M330 0V600M0 300H900" stroke="#00205b" stroke-width="75"/>', Thailand: bars('h', '#a51931', '#fff', '#2d2a4a', '#2d2a4a', '#fff', '#a51931'), Mauritius: bars('h', '#ea2839', '#1a206d', '#ffd500', '#00a551'),
    Gabon: bars('h', '#009e60', '#fcd116', '#3a75c4'), Mali: bars('v', '#14b53a', '#fcd116', '#ce1126'), Romania: bars('v', '#002b7f', '#fcd116', '#ce1126'), Lithuania: bars('h', '#fdb913', '#006a44', '#c1272d'), Estonia: bars('h', '#0072ce', '#000', '#fff'),
    Bulgaria: bars('h', '#fff', '#00966e', '#d62612'), Hungary: bars('h', '#ce2939', '#fff', '#477050'), Armenia: bars('h', '#d90012', '#0033a0', '#f2a800'), 'Sierra Leone': bars('h', '#1eb53a', '#fff', '#0072c6'), Guinea: bars('v', '#ce1126', '#fcd116', '#009460'), 'Ivory Coast': bars('v', '#ff8200', '#fff', '#009a44'),
    Madagascar: '<rect width="900" height="600" fill="#fc3d32"/><rect y="300" width="900" height="300" fill="#007e3a"/><rect width="300" height="600" fill="#fff"/>', Colombia: bars('h', '#fcd116', '#fcd116', '#003893', '#ce1126'), Indonesia: bars('h', '#ce1126', '#fff'),
  };
  const names = Object.keys(FLAGS), flag = (n) => `<svg viewBox="0 0 900 600" style="width:min(80%,30cqw);max-height:80%;border-radius:6px;box-shadow:0 0 0 2px #1d2b5333">${FLAGS[n]}</svg>`;
  game('flags-quiz', (k) => {
    const list = k.reach(names, 6, 2, 8), w = k.up(1, 5, 2);
    return k.rounds(6, (i) => {
      const n = list[i], q = `Which flag is ${n}?`;
      return k.choose({ say: q, text: q, options: k.shuffle([n, ...k.sample(names.slice(0, k.up(8, names.length)).filter((x) => x !== n), w)]).map((x) => ({ html: flag(x), ok: x === n })) });
    });
  }, names.map((n) => `Which flag is ${n}?`));
}
