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
  ...Array.from({ length: 11 }, (_, i) => ({ n: i + 2, title: 'Coming soon', sections: [] })),
];
