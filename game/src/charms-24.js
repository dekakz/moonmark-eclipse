// charms-24.js — 24 charms; after each rival you draft 1 of 3 and it bends the rules
// for the rest of the campaign, so no two runs eclipse the same way.

export const TWENTY_FOUR_CHARMS = [
  { id: 'c01', glyph: '☾', name: 'Crescent Fang', text: '+2 damage on every stamp', kind: 'stampDamage', value: 2 },
  { id: 'c02', glyph: '●', name: 'Full-Moon Heart', text: 'Heal 14 life now', kind: 'heal', value: 14 },
  { id: 'c03', glyph: 'ϟ', name: 'Storm Battery', text: '+1 energy every turn', kind: 'energy', value: 1 },
  { id: 'c04', glyph: '★', name: 'Lucky Star', text: '+150 score at once', kind: 'score', value: 150 },
  { id: 'c05', glyph: '▲', name: 'Ember Gloves', text: 'Ember Fox cards +3 power', kind: 'suitPower:ember', value: 3 },
  { id: 'c06', glyph: '≈', name: 'Tide Boots', text: 'Tide Serpent cards +3 power', kind: 'suitPower:tide', value: 3 },
  { id: 'c07', glyph: '♣', name: 'Thorn Crown', text: 'Thorn Stag cards +3 power', kind: 'suitPower:thorn', value: 3 },
  { id: 'c08', glyph: '✿', name: 'Bloom Perfume', text: 'Bloom Cat cards +3 power', kind: 'suitPower:bloom', value: 3 },
  { id: 'c09', glyph: '◆', name: 'Bone Dice', text: 'Bone Moth cards +3 power', kind: 'suitPower:bone', value: 3 },
  { id: 'c10', glyph: 'ϟ', name: 'Storm Kite', text: 'Storm Bat cards +3 power', kind: 'suitPower:storm', value: 3 },
  { id: 'c11', glyph: '★', name: 'Star Map', text: 'Star Owl cards +3 power', kind: 'suitPower:star', value: 3 },
  { id: 'c12', glyph: '○', name: 'New-Moon Veil', text: 'Rival hits you for 2 less', kind: 'armour', value: 2 },
  { id: 'c13', glyph: '◐', name: 'Half-Light Lens', text: 'Suit-pair combos +3', kind: 'combo', value: 3 },
  { id: 'c14', glyph: '◑', name: 'Gibbous Drum', text: 'Eclipse strike +6 damage', kind: 'eclipse', value: 6 },
  { id: 'c15', glyph: '☽', name: 'Dark Mirror', text: 'Start each duel with 1 stamp', kind: 'startStamp', value: 1 },
  { id: 'c16', glyph: '♥', name: 'Second Heart', text: '+12 max life, heal 12', kind: 'maxLife', value: 12 },
  { id: 'c17', glyph: '♠', name: 'Gambler Moon', text: 'Draw 1 extra card each turn', kind: 'draw', value: 1 },
  { id: 'c18', glyph: '✦', name: 'Silver Thread', text: 'Cards cost 1 less (min 1)', kind: 'discount', value: 1 },
  { id: 'c19', glyph: '☀', name: 'Dawn Bell', text: 'Heal 4 after every eclipse', kind: 'eclipseHeal', value: 4 },
  { id: 'c20', glyph: '♜', name: 'Tower Seal', text: 'Rival hits you for 3 less', kind: 'armour', value: 3 },
  { id: 'c21', glyph: '⚑', name: 'Parade Banner', text: '+10 score per card played', kind: 'playScore', value: 10 },
  { id: 'c22', glyph: '✚', name: 'Moonlit Bandage', text: 'Heal 22 life now', kind: 'heal', value: 22 },
  { id: 'c23', glyph: '♞', name: 'Knight of Phases', text: '+4 damage on every stamp', kind: 'stampDamage', value: 4 },
  { id: 'c24', glyph: '♛', name: 'Eclipse Diadem', text: 'Eclipse strike +10, +200 score', kind: 'eclipse', value: 10 },
];
