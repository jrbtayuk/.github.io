/** Themed decks: ten scenarios each, four answers per scenario. The words live in the language files under `deck`. Never reorder or edit a published deck: add a new one. */
export const DECKS: Record<string, string[]> = {
  couples: ['🏔️🌊🌳🏘️', '🎬🍲🎲🏛️', '🥐🛏️🥾📰', '🍳🧺🛋️🎶', '✈️🏠💼🎁', '🌅🌃🔥❄️', '🐕🐈🪴🚫', '🎢🎨🛶🍷', '📞✉️🎙️🚪', '🧭🗺️🙋🍀'],
  friends: ['🕺🍕🎮🏞️', '🚗🎵🍿🗺️', '🍟🥡🌮🍜', '⏰🏃🚕🛌', '🎤🎲🎯📺', '🏝️🏙️⛺🎿', '💸🍽️🎟️🏦', '📸🤫📣😂', '☔🎳🛍️☕', '🦸🧠🃏🛡️'],
  firstdate: ['☕🌳🖼️🍜', '🪑🛋️🍸🌿', '🎳🛶🎡📚', '⏳📱🚶🎁', '🍝🍣🍕🥗', '🎵🎬📖✈️', '🌧️☂️🏛️🍫', '🌆🌟🏡🚇', '🤝👋🤗🙂', '📅💬🕰️🎲'],
  siblings: ['🚗🪟📻💤', '🍰🍟🥔🍗', '📺🎮🏆📖', '🧹🍽️🐶🗑️', '🏖️🏕️🎢👵', '🎁🧸🍬🎨', '🤐🙃📢🕵️', '🛏️🪜🏠🛋️', '🏁🧩🎤🏊', '📷🎞️🍪🎄'],
  family: ['🍲🥞🍕🥪', '🎲🃏🎬🚶', '🏖️🏞️🏰🏙️', '🪑🔥🪟🍽️', '🎂🎈🧺🍽️', '🚆🚗⛴️🚲', '🌱🍅🌻🌳', '🧳🧸🍎📚', '📖🎶🌙🥛', '🐠🐢🐇🦜'],
  colleagues: ['🪟🚪🌿☕', '🕘🕛🕒📨', '🍱🥪🏃🍽️', '📝🗣️📊🎨', '🍩🍎🍫🥜', '🎳🍜🧩🌳', '🎧🔇📻🗨️', '🛗🪜🚶⏳', '📅✂️☕🧍', '🧊🎒🧥☂️'],
  distance: ['📞🎥✉️🎁', '🌅🌙🕛🎉', '🎬🎮🍳🎶', '🚉✈️🏠☕', '📮🖼️🍬🧦', '🗺️🏝️🏙️🏔️', '🌦️🍲😂📅', '📷🎤✍️😶', '🌉🗼🛕🏟️', '🥳🧭🛋️🥾'],
};
export const DECK_IDS = Object.keys(DECKS);
export const deckScene = (d: string, n: number) => `${d}${n + 1}`;
export const deckOf = (scene: string) => { const m = /^([a-z]+)(\d+)$/.exec(scene); return m && DECKS[m[1]] && +m[2] >= 1 && +m[2] <= 10 ? { deck: m[1], n: +m[2] - 1 } : null; };
/** Splits a row of emoji into its four icons, keeping multi-part emoji whole. */
export const icons = (row: string): string[] => { const S = (Intl as any).Segmenter; return S ? [...new S('en', { granularity: 'grapheme' }).segment(row)].map((x: any) => x.segment) : Array.from(row); };
