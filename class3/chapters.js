/* Chapters of Santoor (Class 3). Add games to a chapter to switch its tab on.
   Links are relative to the main index.html, so they start with class3/. */
const CHAPTERS3 = [
  {
    n: 1, unit: 'Unit 1 · Fun with Friends', title: 'Colours',
    sections: [
      { key: 'speak', name: '🖼️ Picture reading', games: [
        { href: 'class3/ch1/picture-story.html', ic: '🐥', t: 'The Hen and the Duck', d: 'Read the picture story and talk about it' },
        { href: 'class3/ch1/young-ones.html', ic: '🐄', t: 'Mothers and Babies', d: 'cow – calf · cat – kitten · hen – chick' },
      ]},
      { key: 'recite', name: '🎤 Let us recite', games: [
        { href: 'class3/ch1/poem.html', ic: '🖍️', t: 'Poem Time', d: 'Listen, read and say "Colours"' },
        { href: 'class3/ch1/poem-quiz.html', ic: '🧩', t: 'Poem Quiz', d: 'How many children? Why share?' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch1/share-draw.html', ic: '🎨', t: 'Share and Draw', d: 'Draw with only a few crayons' },
        { href: 'class3/ch1/hidden-colours.html', ic: '🔀', t: 'Hidden Colours', d: 'LEBU → BLUE' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch1/blends.html', ic: '🦀', t: 'gr · cr · dr · pr', d: 'green · crab · drum · prince' },
        { href: 'class3/ch1/colour-trick.html', ic: '🌈', t: 'Colour Trick', d: 'Say the COLOUR, not the word!' },
      ]},
      { key: 'read', name: '🏃 Action words', games: [
        { href: 'class3/ch1/action-words.html', ic: '💃', t: 'Find the Action Words', d: 'dance · eat · swim · jump …' },
        { href: 'class3/ch1/word-grid.html', ic: '🔍', t: 'Action Word Grid', d: 'walk · yawn · pour · help …' },
      ]},
      { key: 'listen', name: '🔤 The alphabet', games: [
        { href: 'class3/ch1/alphabet.html', ic: '🅰️', t: 'A to Z Fun Lines', d: 'Anu eats an apple.' },
        { href: 'class3/ch1/abc-order.html', ic: '🔢', t: 'Alphabetical Order', d: 'APPLE · BANANA · CHERRY …' },
      ]},
      { key: 'write', name: '🔗 Let us do', games: [
        { href: 'class3/ch1/friend-words.html', ic: '🌈', t: 'Friend Words', d: 'rain + bow = rainbow' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch1/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch1/crayon-race.html', ic: '🏆', t: 'Crayon Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 2, unit: 'Unit 1 · Fun with Friends', title: 'Badal and Moti',
    sections: [
      { key: 'recite', name: '📖 Let us read', games: [
        { href: 'class3/ch2/story.html', ic: '🐕', t: 'Story Time', d: 'Read and listen: Badal and Moti' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch2/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'What did Badal fall into?' },
        { href: 'class3/ch2/true-false.html', ic: '✅', t: 'True or False', d: 'Moti caught Badal’s photo. T or F?' },
        { href: 'class3/ch2/pet-talk.html', ic: '🐾', t: 'Talk in Pairs', d: 'Which pet would you choose? Why?' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch2/ed-words.html', ic: '➕', t: 'Add "ed"', d: 'walk + ed = walked' },
        { href: 'class3/ch2/word-pairs.html', ic: '🔒', t: 'Word Pairs', d: 'lock and key · idli and sambar' },
      ]},
      { key: 'listen', name: '👂 Let us listen', games: [
        { href: 'class3/ch2/story-order.html', ic: '🔢', t: 'Story Order', d: 'Number the sentences in order' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch2/my-day.html', ic: '🌅', t: 'My Day', d: 'Every day I wake up at …' },
        { href: 'class3/ch2/meet-anandi.html', ic: '👧🏽', t: 'Meet Anandi', d: 'Namaste! What is your name?' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch2/story-order.html#dove', ic: '🕊️', t: 'Dove and Ant: Order', d: 'Put the picture story in order' },
        { href: 'class3/ch2/dove-ant.html', ic: '🐜', t: 'Dove and Ant: Fill In', d: 'leaf · branch · stream · hunter …' },
        { href: 'class3/ch2/punctuation.html', ic: '❔', t: '? or .', d: 'Question or statement?' },
      ]},
      { key: 'think', name: '🎨 Let us do', games: [
        { href: 'class3/ch2/add-picture.html', ic: '🖍️', t: 'Add to the Picture', d: 'Three children are playing – what will you add?' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch2/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch2/moti-race.html', ic: '🏆', t: 'Moti Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 3, unit: 'Unit 1 · Fun with Friends', title: 'Best Friends',
    sections: [
      { key: 'recite', name: '📖 Let us read', games: [
        { href: 'class3/ch3/story.html', ic: '🟠', t: 'Story Time', d: 'Circle, Square, Triangle and Rectangle' },
        { href: 'class3/ch3/who-am-i.html', ic: '💬', t: 'Who Am I?', d: 'I am round. I have no sharp edges.' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch3/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'Why were they fighting?' },
        { href: 'class3/ch3/true-false.html', ic: '✅', t: 'True or False', d: 'The triangle has two sides. T or F?' },
        { href: 'class3/ch3/friend-talk.html', ic: '💛', t: 'My Good Friend', d: 'What can you do together?' },
        { href: 'class3/ch3/shape-hunt.html', ic: '🔎', t: 'Shape Hunt', d: 'door · clock · samosa · window' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch3/act-story.html', ic: '🎭', t: 'Act the Story', d: 'Five friends, five actors!' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch3/a-an.html', ic: '🐜', t: 'A or An?', d: 'a pigeon and an ant' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch3/my-friend.html', ic: '👫', t: 'My Friend', d: 'My friend’s name is …' },
      ]},
      { key: 'think', name: '🖍️ Let us do', games: [
        { href: 'class3/ch3/draw-friends.html', ic: '✏️', t: 'Draw the Four Friends', d: 'Trace, add a face and colour' },
      ]},
      { key: 'recite', name: '🏠 Let us explore', games: [
        { href: 'class3/ch3/shape-pictures.html', ic: '🏠', t: 'Shape Pictures', d: 'Make a house, a boy, mountains …' },
      ]},
      { key: 'listen', name: '🐒 Fun with Words', games: [
        { href: 'class3/ch3/animal-actions.html', ic: '🦁', t: 'What Do They Do?', d: 'chirp · swing · bark · roar' },
      ]},
      { key: 'speak', name: '🪁 Unit 2 · Picture reading', games: [
        { href: 'class3/ch3/playground.html', ic: '🪁', t: 'Let Us Play!', d: 'Look, point out, count and answer' },
        { href: 'class3/ch3/playthings.html', ic: '🎯', t: 'Playthings', d: 'marbles · top · skipping rope' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch3/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch3/shape-race.html', ic: '🏆', t: 'Shape Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 4, unit: 'Unit 2 · Toys and Games', title: 'Out in the Garden',
    sections: [
      { key: 'recite', name: '🎤 Let us recite', games: [
        { href: 'class3/ch4/poem.html', ic: '🪁', t: 'Poem Time', d: 'Read, see and do the actions' },
        { href: 'class3/ch4/new-words.html', ic: '🤸', t: 'New Words', d: 'bounce · throw · slide · sway' },
        { href: 'class3/ch4/action-sort.html', ic: '⚽', t: 'Ball, Kite or Friends?', d: 'tug · catch · swing … where do they go?' },
        { href: 'class3/ch4/make-poem.html', ic: '📝', t: 'Make Your Own Poem', d: 'Choose a place, a toy and actions' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch4/poem-quiz.html', ic: '❓', t: 'Poem Quiz', d: 'What are they doing with the ball?' },
        { href: 'class3/ch4/where-play.html', ic: '🌳', t: 'Where Do You Play?', d: 'I play kho-kho in the park …' },
        { href: 'class3/ch4/play-safe.html', ic: '🚦', t: 'Play Safe', d: 'What happens if we are not careful?' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch4/more-games.html', ic: '🤾', t: 'More Games', d: 'tug of war · hopscotch · seven stones' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch4/and-words.html', ic: '🔗', t: 'Join with “and”', d: 'sing + dance = sing and dance' },
        { href: 'class3/ch4/word-pairs.html', ic: '🧩', t: 'More Word Pairs', d: 'day and night · read and write' },
      ]},
      { key: 'write', name: '✂️ Let us do', games: [
        { href: 'class3/ch4/puppet-steps.html', ic: '🛍️', t: 'Paper Bag Puppet: Steps', d: 'What do we need? What comes next?' },
        { href: 'class3/ch4/puppet-show.html', ic: '🎭', t: 'Puppet Show', d: 'Make a puppet and hear it talk!' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch4/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch4/garden-race.html', ic: '🏆', t: 'Garden Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 5, unit: 'Unit 2 · Toys and Games', title: 'Talking Toys',
    sections: [
      { key: 'read', name: '📖 Let us read', games: [
        { href: 'class3/ch5/story.html', ic: '🧸', t: 'Story Time', d: 'Read and listen to the talking toys' },
        { href: 'class3/ch5/words.html', ic: '🔤', t: 'New Words and Toys', d: 'displayed · excitement · eagerly' },
        { href: 'class3/ch5/who-bought.html', ic: '🛍️', t: 'Who Bought It?', d: 'Give each toy to its buyer' },
        { href: 'class3/ch5/who-said.html', ic: '💬', t: 'Who Said It?', d: 'Trin, trin! Who is talking?' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch5/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'Which toy did the little boy want?' },
        { href: 'class3/ch5/toy-talk.html', ic: '🎁', t: 'A Toy for Me', d: 'How do you feel when you get a toy?' },
        { href: 'class3/ch5/shop-play.html', ic: '🎭', t: 'At the Toy Shop', d: 'Act as the shopkeeper and the customer' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch5/describe.html', ic: '🌈', t: 'Describing Words', d: 'happy boy · red cap · cold water' },
        { href: 'class3/ch5/one-many.html', ic: '🥭', t: 'One and Many', d: 'box → boxes · doll → dolls' },
      ]},
      { key: 'listen', name: '👂 Let us listen', games: [
        { href: 'class3/ch5/my-top.html', ic: '🌀', t: 'My Top', d: 'Listen, say, spin and find the colours' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch5/making-kite.html', ic: '🪁', t: 'Making a Kite', d: 'A mother bird makes a kite for her chick' },
        { href: 'class3/ch5/letter-bird.html', ic: '🐦', t: 'Draw with Letters', d: 'Turn the letter B into a bird' },
      ]},
      { key: 'write', name: '✂️ Let us do', games: [
        { href: 'class3/ch5/puppet-steps.html', ic: '🎭', t: 'Jute Puppet: Steps', d: 'What do we need? What comes next?' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch5/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch5/toy-race.html', ic: '🏆', t: 'Toy Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 6, unit: 'Unit 2 · Toys and Games', title: 'Paper Boats',
    sections: [
      { key: 'read', name: '📖 Let us read', games: [
        { href: 'class3/ch6/story.html', ic: '⛵', t: 'Story Time', d: 'Read and listen to Meena’s story' },
        { href: 'class3/ch6/words.html', ic: '🔤', t: 'New Words', d: 'delighted · several · overturning' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch6/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'Why was Meena angry?' },
        { href: 'class3/ch6/true-false.html', ic: '✅', t: 'True or False', d: 'Did Meena have only white paper?' },
        { href: 'class3/ch6/make-boat.html', ic: '📄', t: 'Make a Paper Boat', d: 'Fold it step by step' },
        { href: 'class3/ch6/my-games.html', ic: '🏆', t: 'My Favourite Game', d: 'Which game do you like? Why?' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch6/manish-ant.html', ic: '🐜', t: 'Manish Saves the Ant', d: 'Tell the story from the pictures' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch6/he-she.html', ic: '🧒🏽', t: 'He or She?', d: 'Meena → she · the boy → he' },
        { href: 'class3/ch6/where-is-it.html', ic: '🛏️', t: 'In, On or Under?', d: 'Where is the ball?' },
      ]},
      { key: 'write', name: '🏵️ Let us do', games: [
        { href: 'class3/ch6/rangoli.html', ic: '🏵️', t: 'Make a Rangoli', d: 'Dots, curves and colours' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch6/park.html', ic: '🎡', t: 'In the Park', d: 'Look, talk and write' },
        { href: 'class3/ch6/crossword.html', ic: '🔠', t: 'Toy Crossword', d: 'Six toys and games are hiding!' },
      ]},
      { key: 'speak', name: '🔎 Let us explore', games: [
        { href: 'class3/ch6/elders.html', ic: '👵🏽', t: 'Games of Long Ago', d: 'What did your elders play?' },
      ]},
      { key: 'think', name: '🌟 Self assessment', games: [
        { href: 'class3/ch6/self-check.html', ic: '🌟', t: 'I Can Do It!', d: 'Unit 2 – tick what you can do' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch6/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch6/boat-race.html', ic: '🚤', t: 'Boat Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 7, unit: 'Unit 3 · Good Food', title: 'The Big Laddoo',
    sections: [
      { key: 'read', name: '🖼️ Picture reading', games: [
        { href: 'class3/ch7/wheat-story.html', ic: '🌾', t: 'From Field to Plate', d: 'How do we get a chapatti?' },
        { href: 'class3/ch7/picture-quiz.html', ic: '🔎', t: 'Look and Answer', d: 'What can you see in Picture 1?' },
      ]},
      { key: 'recite', name: '🎵 Let us recite', games: [
        { href: 'class3/ch7/big-laddoo.html', ic: '🟠', t: 'The Big Laddoo', d: 'Make it BIG … splish-splash!' },
        { href: 'class3/ch7/sound-words.html', ic: '💦', t: 'Sound Words', d: 'sea · splish-splash · ding-dong' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch7/story-quiz.html', ic: '❓', t: 'Poem Quiz', d: 'What did the big child pick up?' },
        { href: 'class3/ch7/laddoo-talk.html', ic: '😋', t: 'Laddoo Talk', d: 'Which laddoos have you eaten?' },
        { href: 'class3/ch7/round-things.html', ic: '⭕', t: 'Round Things', d: 'Can we eat them?' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch7/meena-gift.html', ic: '🎁', t: 'Meena’s Birthday Gift', d: 'How did she know it was a laddoo?' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch7/laddoo-words.html', ic: '👑', t: 'Laddoo the King', d: 'round · sweet · tasty' },
        { href: 'class3/ch7/khichdi.html', ic: '🍲', t: 'Khichdi and Sankranti', d: 'Read about a harvest festival' },
        { href: 'class3/ch7/khichdi-names.html', ic: '🗺️', t: 'Khichdi Across India', d: 'Pongal → Tamil Nadu' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch7/blends.html', ic: '⏰', t: 'cl, pl and bl', d: 'clock · plum · blue' },
        { href: 'class3/ch7/pairs.html', ic: '🦁', t: 'Happy Families', d: 'lion → lioness' },
        { href: 'class3/ch7/my-festival.html', ic: '🎉', t: 'My Favourite Festival', d: 'What do you eat on that day?' },
      ]},
      { key: 'think', name: '🔎 Let us explore', games: [
        { href: 'class3/ch7/float-sink.html', ic: '🛁', t: 'Float or Sink?', d: 'Drop things into the tub' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch7/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch7/laddoo-race.html', ic: '🐘', t: 'Laddoo Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  ...Array.from({ length: 1 }, (_, i) => ({ n: i + 8, title: 'Coming soon', sections: [] })),
  {
    n: 9, unit: 'Unit 3 · Good Food', title: 'Madhu’s Wish',
    sections: [
      { key: 'recite', name: '📖 Let us read', games: [
        { href: 'class3/ch9/story.html', ic: '🌳', t: 'Story Time', d: 'Read and listen: Madhu’s Wish' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch9/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'Why did the tree say “Think it over”?' },
        { href: 'class3/ch9/think-say.html', ic: '💧', t: 'Think and Say', d: 'Hiccups, water, and your own wish' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch9/food-baskets.html', ic: '🧺', t: 'Food Baskets', d: 'Fruits · Sweets · Salty snacks' },
        { href: 'class3/ch9/describe.html', ic: '😊', t: 'Describing Words', d: 'kind · greedy · brave · polite …' },
        { href: 'class3/ch9/and-but.html', ic: '🔗', t: 'Join with "and" or "but"', d: 'Anita and Anju play volleyball.' },
      ]},
      { key: 'listen', name: '👂 Let us listen', games: [
        { href: 'class3/ch9/what-next.html', ic: '🎧', t: 'What Happened Next?', d: 'Listen to a part, tell what came after' },
      ]},
      { key: 'write', name: '✏️ Let us write', games: [
        { href: 'class3/ch9/vijaya-story.html', ic: '👧🏽', t: 'Complete the Story', d: 'Vijaya is a young girl …' },
        { href: 'class3/ch9/same-letter.html', ic: '🥕', t: 'Fun with Words', d: 'Chandu Cut Carrots · Anu Ate Apples' },
        { href: 'class3/ch9/because.html', ic: '💡', t: 'Because …', d: 'Madhu asked for water because …' },
      ]},
      { key: 'think', name: '🎨 Let us do', games: [
        { href: 'class3/ch9/table-mat.html', ic: '🍎', t: 'Make a Table Mat', d: 'Draw fruits and stick torn paper bits' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch9/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch9/wish-race.html', ic: '🏆', t: 'Wish Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 10, unit: 'Unit 4 · The Sky', title: 'Night',
    sections: [
      { key: 'listen', name: '🖼️ Picture reading', games: [
        { href: 'class3/ch10/street.html', ic: '🏘️', t: 'On the Street', d: 'Look, tap, and answer the questions' },
      ]},
      { key: 'recite', name: '🎵 Let us recite', games: [
        { href: 'class3/ch10/poem.html', ic: '🌙', t: 'Poem Time', d: 'Read “Night” and watch the sky change' },
        { href: 'class3/ch10/rhyme.html', ic: '🎶', t: 'Finish the Poem', d: 'bright – night · hill – still' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch10/poem-quiz.html', ic: '❓', t: 'Poem Quiz', d: 'Where does the Sun go?' },
        { href: 'class3/ch10/needs-sun.html', ic: '🌻', t: 'Who Needs the Sun?', d: 'sunflower · toys · plants · table' },
        { href: 'class3/ch10/sky-talk.html', ic: '🌅', t: 'Look at the Sky', d: 'Sunrise, day, sunset, night – let us talk' },
      ]},
      { key: 'play', name: '🕵️ Let us do', games: [
        { href: 'class3/ch10/i-spy.html', ic: '🔎', t: 'I Spy!', d: 'I spy something that is blue!' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch10/blends.html', ic: '⭐', t: 'sp · st · sk', d: 'I spy a few stars in the sky' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch10/sky-words.html', ic: '☁️', t: 'In the Sky', d: 'Circle the words found in the sky' },
        { href: 'class3/ch10/sun-words.html', ic: '🌞', t: 'Sun Words', d: 'sun + light = sunlight' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch10/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch10/sun-moon-race.html', ic: '🏆', t: 'Sun and Moon Race', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 11, unit: 'Unit 4 · The Sky', title: 'Chanda Mama Counts the Stars',
    sections: [
      { key: 'read', name: '📖 Let us read', games: [
        { href: 'class3/ch11/story.html', ic: '🌙', t: 'Story Time', d: 'Read and listen to Chanda Mama’s story' },
        { href: 'class3/ch11/order.html', ic: '🔢', t: 'Story in Order', d: 'What happened first?' },
        { href: 'class3/ch11/new-words.html', ic: '🔤', t: 'New Words', d: 'round · count · tears' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch11/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'Who helped Chanda Mama?' },
        { href: 'class3/ch11/moon-shapes.html', ic: '🌓', t: 'The Moon Changes', d: 'Crescent, half and full moon' },
        { href: 'class3/ch11/think-say.html', ic: '💬', t: 'Think and Say', d: 'What do you call the Moon?' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch11/here-there.html', ic: '👉', t: 'Here and There!', d: 'near = here · far = there' },
      ]},
      { key: 'listen', name: '👂 Let us listen', games: [
        { href: 'class3/ch11/can-count.html', ic: '✋', t: 'Can We Count Them?', d: 'Listen and put in the right column' },
      ]},
      { key: 'write', name: '✍️ Let us write', games: [
        { href: 'class3/ch11/moon-talk.html', ic: '🌕', t: 'Full Moon Night', d: 'Complete the conversation' },
      ]},
      { key: 'play', name: '🎐 Let us do', games: [
        { href: 'class3/ch11/wind-chimes.html', ic: '🎐', t: 'Wind Chimes', d: 'Materials, steps, and make your own' },
        { href: 'class3/ch11/count-stars.html', ic: '⭐', t: 'Count the Stars', d: 'Help Chanda Mama count' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch11/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch11/star-race.html', ic: '🚀', t: 'Race to the Stars', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
  {
    n: 12, unit: 'Unit 4 · The Sky', title: 'Chandrayaan',
    sections: [
      { key: 'read', name: '📖 Let us read', games: [
        { href: 'class3/ch12/story.html', ic: '🚀', t: 'Story Time', d: 'Rani learns about Chandrayaan' },
        { href: 'class3/ch12/who-said.html', ic: '💬', t: 'Who Said It?', d: 'Rani, Pratik, Amma or Nandini Aunty?' },
        { href: 'class3/ch12/new-words.html', ic: '🔤', t: 'New Words', d: 'curious · excitement · scientist' },
      ]},
      { key: 'think', name: '💭 Let us think', games: [
        { href: 'class3/ch12/story-quiz.html', ic: '❓', t: 'Story Quiz', d: 'What do Chandra and Yaan mean?' },
        { href: 'class3/ch12/moon-bag.html', ic: '🎒', t: 'My Moon Bag', d: 'Pack 10 things for the Moon' },
      ]},
      { key: 'speak', name: '🗣️ Let us speak', games: [
        { href: 'class3/ch12/travel-talk.html', ic: '🧳', t: 'Travel Talk', d: 'Tell us about a far-off place' },
      ]},
      { key: 'read', name: '📚 Let us learn', games: [
        { href: 'class3/ch12/a-an.html', ic: '🐘', t: 'A or An?', d: 'a mouse · an elephant' },
      ]},
      { key: 'write', name: '✍️ Let us write', games: [
        { href: 'class3/ch12/blends.html', ic: '🥄', t: 'sk · sw · sp · st', d: 'swings · stones · spoon · skirt' },
        { href: 'class3/ch12/draw-moon.html', ic: '🎨', t: 'Describe the Moon', d: 'Draw it and make five lines' },
      ]},
      { key: 'listen', name: '📅 Fun with Words', games: [
        { href: 'class3/ch12/days.html', ic: '📅', t: 'Days of the Week', d: 'Sunday is the first day' },
      ]},
      { key: 'play', name: '🛰️ Let us do', games: [
        { href: 'class3/ch12/mission.html', ic: '🛰️', t: 'Chandrayaan-3 Chart', d: 'Fly to the Moon, then make the chart' },
      ]},
      { key: 'recite', name: '🔎 Let us explore', games: [
        { href: 'class3/ch12/moon-stage.html', ic: '🎤', t: 'Moon Songs and Stories', d: 'Share in your mother tongue' },
      ]},
      { key: 'think', name: '🌟 Self Assessment', games: [
        { href: 'class3/ch12/self-check.html', ic: '✅', t: 'I Can Do It!', d: 'What can you do now?' },
      ]},
      { key: 'tug', name: '🪢 Tug of War', games: [
        { href: 'class3/ch12/tug-of-war.html', ic: '🪢', t: 'Tug of War', d: 'Two players – each right answer pulls the rope!' },
      ]},
      { key: 'play', name: '🏁 Class challenge', games: [
        { href: 'class3/ch12/moon-race.html', ic: '🌕', t: 'Race to the Moon', d: 'Team A vs Team B – whole chapter quiz' },
      ]},
    ],
  },
];
