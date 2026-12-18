// cards-84.js — the full deck: 84 distinct illustrated cards, 7 suits x 12 ranks.
// Every card carries a power value, an energy cost and a moonmark (one of 8 moon phases).
// Suits differ by colour AND by shape glyph, never by text alone.

export const MOON_PHASES = [
  { glyph: '○', name: 'NEW' },
  { glyph: '☾', name: 'CRESCENT' },
  { glyph: '◐', name: 'HALF' },
  { glyph: '◑', name: 'GIBBOUS' },
  { glyph: '●', name: 'FULL' },
  { glyph: '◒', name: 'WANING' },
  { glyph: '◓', name: 'LAST HALF' },
  { glyph: '☽', name: 'DARK CRESCENT' },
];

export const SUITS = [
  { id: 'ember', name: 'EMBER FOX', glyph: '▲', colour: '#ff7a1a', deep: '#7a2400', creature: 'Fox' },
  { id: 'tide', name: 'TIDE SERPENT', glyph: '≈', colour: '#19b6ff', deep: '#063a66', creature: 'Serpent' },
  { id: 'thorn', name: 'THORN STAG', glyph: '♣', colour: '#39d353', deep: '#0d4d1e', creature: 'Stag' },
  { id: 'star', name: 'STAR OWL', glyph: '★', colour: '#ffd21f', deep: '#6b4d00', creature: 'Owl' },
  { id: 'bone', name: 'BONE MOTH', glyph: '◆', colour: '#f2ead8', deep: '#4a4234', creature: 'Moth' },
  { id: 'bloom', name: 'BLOOM CAT', glyph: '✿', colour: '#ff4fa3', deep: '#6e0f3d', creature: 'Cat' },
  { id: 'storm', name: 'STORM BAT', glyph: 'ϟ', colour: '#b06bff', deep: '#35105e', creature: 'Bat' },
];

const RANK_TITLES = [
  'Cub', 'Scout', 'Dancer', 'Keeper', 'Hunter', 'Singer',
  'Warden', 'Champion', 'Oracle', 'Warlord', 'Sovereign', 'ECLIPSE SAINT',
];
const RANK_FLAVOUR = [
  'first paw on cold stone', 'smells the turning moon', 'spins in silver dust',
  'guards the quiet gate', 'strikes before the bell', 'sings the tide backwards',
  'holds the broken bridge', 'has never blinked first', 'reads tomorrow in ash',
  'commands the night parade', 'wears a crown of phases', 'the moon kneels to it',
];

function buildEightyFourCards() {
  const cards = [];
  SUITS.forEach((suit, suitIndex) => {
    RANK_TITLES.forEach((title, rankIndex) => {
      const rank = rankIndex + 1;
      cards.push({
        id: `${suit.id}-${rank}`,
        suit: suit.id,
        suitIndex,
        rank,
        name: `${suit.creature} ${title}`,
        flavour: RANK_FLAVOUR[rankIndex],
        power: 2 + rank + (rank >= 10 ? 3 : 0),
        cost: Math.max(1, Math.ceil(rank / 3)),
        moonmark: (suitIndex * 3 + rankIndex * 5) % 8,
      });
    });
  });
  return cards;
}

export const ALL_84_CARDS = buildEightyFourCards();
export const cardById = (id) => ALL_84_CARDS.find((card) => card.id === id);
export const suitOf = (card) => SUITS[card.suitIndex];

// Suit pairs that combine: play one suit straight after its partner for a combo burst.
export const SUIT_PAIR_COMBOS = {
  'ember+tide': { label: 'STEAM BURST', bonus: 4 },
  'tide+ember': { label: 'STEAM BURST', bonus: 4 },
  'thorn+bloom': { label: 'GARDEN WRATH', bonus: 4 },
  'bloom+thorn': { label: 'GARDEN WRATH', bonus: 4 },
  'star+storm': { label: 'SKYFALL', bonus: 5 },
  'storm+star': { label: 'SKYFALL', bonus: 5 },
  'bone+ember': { label: 'ASH REQUIEM', bonus: 5 },
  'ember+bone': { label: 'ASH REQUIEM', bonus: 5 },
  'tide+thorn': { label: 'FLOODROOT', bonus: 4 },
  'thorn+tide': { label: 'FLOODROOT', bonus: 4 },
  'bloom+star': { label: 'POLLEN COMET', bonus: 4 },
  'star+bloom': { label: 'POLLEN COMET', bonus: 4 },
  'storm+bone': { label: 'GRAVE THUNDER', bonus: 5 },
  'bone+storm': { label: 'GRAVE THUNDER', bonus: 5 },
};
