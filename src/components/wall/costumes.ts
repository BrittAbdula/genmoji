/**
 * What people come as, and where they stand. The API has the same lists
 * (genmoji-api: config/wall-costumes.ts and services/crowd-picture.ts). Change both together.
 */
export const COSTUMES = [
  'fire', 'crown', 'unicorn', 'cactus', 'cool', 'frog', 'money', 'dino', 'party', 'poop',
  'shark', 'space', 'hotdog', 'ghost', 'avocado', 'clown', 'banana', 'bee', 'pirate', 'wizard',
] as const;

export type CostumeKey = (typeof COSTUMES)[number];

export const CREW_SIZE = 10;

/** Every other crew gets the second ten. */
export const costumesOf = (crew: number) => {
  const from = (crew * CREW_SIZE) % COSTUMES.length;
  return COSTUMES.slice(from, from + CREW_SIZE);
};

/** Size of the wall that the places are measured on. */
export const WALL = { width: 390, height: 410 };
export const PERSON_HEIGHT = 186;

/** The middle of everybody's feet: three at the back, four in the middle, three in front. */
export const PLACES: readonly (readonly [number, number])[] = [
  [100, 196], [196, 196], [292, 195],
  [54, 300], [148, 300], [242, 300], [336, 299],
  [100, 403], [196, 403], [292, 404],
];

/** Everybody in this costume as a dark shape, and one sample person for our own pages. */
export const outlineUrl = (key: CostumeKey) => `/wall/${key}.webp`;
export const sampleUrl = (key: CostumeKey) => `/wall/as-${key}.webp`;
