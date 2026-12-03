// Portmanteau Factory — the deck.
//
// Every card is one round: a funny definition, the two halves that forge the
// real portmanteau, and three decoy halves per side drawn from other cards'
// words, so every wrong combine still spells a (nonsense) word.
//
// A half is written exactly as it appears in the finished word: the left half
// is the start of the first source word, the right half is the tail of the
// second source word.

/** @typedef {{ definition: string, left: string, right: string, word: string, joke: string, leftDecoys: string[], rightDecoys: string[] }} Card */

export const ROUND_COUNT = 10;
export const ROUND_SECONDS = 30;

/** The full deck of 12 cards; a game shuffles and plays ROUND_COUNT of them. */
export const DECK = [
  {
    definition: 'a holiday spent entirely at home, in pyjamas, with zero regrets',
    left: 'stay',
    right: 'cation',
    word: 'staycation',
    joke: 'Five-star hotel? Never heard of her. The sofa is the resort.',
    leftDecoys: ['hung', 'break', 'glam'],
    rightDecoys: ['gry', 'fast', 'ping'],
  },
  {
    definition: 'furious, but only because you skipped lunch',
    left: 'hung',
    right: 'ry',
    word: 'hangry',
    joke: 'Warning: do not operate heavy friendships while hangry.',
    leftDecoys: ['stay', 'chill', 'mock'],
    rightDecoys: ['cation', 'ax', 'tail'],
  },
  {
    definition: 'the first meal of the day — literally the one that breaks your fast',
    left: 'break',
    right: 'fast',
    word: 'breakfast',
    joke: 'Wait — that one already existed. The factory just re-stamped it.',
    leftDecoys: ['smoke', 'web', 'friend'],
    rightDecoys: ['cation', 'inar', 'emy'],
  },
  {
    definition: 'city air you can practically chew',
    left: 'smoke',
    right: 'fog',
    word: 'smog',
    joke: 'Breathe in… actually, on second thoughts, do not.',
    leftDecoys: ['glam', 'spoon', 'gigan'],
    rightDecoys: ['cation', 'ork', 'tic'],
  },
  {
    definition: 'sleeping outdoors, but with a chandelier',
    left: 'glam',
    right: 'ping',
    word: 'glamping',
    joke: 'Nature, but make it thread count.',
    leftDecoys: ['web', 'mock', 'chill'],
    rightDecoys: ['cation', 'tail', 'fog'],
  },
  {
    definition: 'two best mates, emotionally inseparable, zero romance',
    left: 'bro',
    right: 'mance',
    word: 'bromance',
    joke: 'They finish each other’s… sandwiches. Strictly sandwiches.',
    leftDecoys: ['stay', 'spoon', 'hung'],
    rightDecoys: ['cation', 'ork', 'ry'],
  },
  {
    definition: 'one utensil, zero commitment',
    left: 'spoon',
    right: 'ork',
    word: 'spork',
    joke: 'Neither spoon nor fork. Both. The factory respects the hustle.',
    leftDecoys: ['chill', 'friend', 'web'],
    rightDecoys: ['cation', 'ping', 'fog'],
  },
  {
    definition: 'what your boss tells you to do right before the deadline',
    left: 'chill',
    right: 'ax',
    word: 'chillax',
    joke: 'Relax twice as hard. It is scientifically proven* (*not proven).',
    leftDecoys: ['mock', 'bro', 'glam'],
    rightDecoys: ['cation', 'tail', 'mance'],
  },
  {
    definition: 'a meeting you attend in slippers, camera off',
    left: 'web',
    right: 'inar',
    word: 'webinar',
    joke: 'Business on top, pyjamas below. The factory sees all.',
    leftDecoys: ['smoke', 'gigan', 'stay'],
    rightDecoys: ['cation', 'fog', 'ork'],
  },
  {
    definition: 'a fancy drink with all of the fun, none of the headache',
    left: 'mock',
    right: 'tail',
    word: 'mocktail',
    joke: 'Shaken, not stirred. Judged, never.',
    leftDecoys: ['bro', 'break', 'chill'],
    rightDecoys: ['cation', 'ax', 'ping'],
  },
  {
    definition: 'someone you hug and side-eye at the exact same time',
    left: 'friend',
    right: 'emy',
    word: 'frenemy',
    joke: 'Keep your friends close and your frenemies… also close. Awkward.',
    leftDecoys: ['web', 'spoon', 'hung'],
    rightDecoys: ['cation', 'inar', 'ork'],
  },
  {
    definition: 'so big it needs two words just to describe it',
    left: 'gigan',
    right: 'tic',
    word: 'ginormous',
    joke: 'The factory had to widen the door to ship this one out.',
    leftDecoys: ['mock', 'glam', 'break'],
    rightDecoys: ['cation', 'fog', 'ry'],
  },
];

/**
 * Shuffle a copy of the deck and deal the first `count` cards, each with its
 * left and right halves shuffled into their columns.
 * @returns {{ card: Card, leftHalves: string[], rightHalves: string[] }[]}
 */
export function dealCards(count = ROUND_COUNT) {
  const shuffled = [...DECK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((card) => ({
    card,
    leftHalves: shuffle([card.left, ...card.leftDecoys]),
    rightHalves: shuffle([card.right, ...card.rightDecoys]),
  }));
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
