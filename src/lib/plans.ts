/** What the plans are, in one place. Prices are charged by Stripe; these are the ones we show. */
export const FREE = {
  /** Pictures on one board before it asks for Pro. Same as ROOM_COOK_LIMIT in the API. */
  boardPictures: 40,
  typedPerDay: 3,
};

export const PRO = {
  monthly: 5.99,
  yearly: 45.99,
  credits: 1000,
  /** Credits for one picture. Same as in the API. */
  cost: { gif: 20, still: 10, typed: 1, sticker: 2 },
};
