// render-table.js — draws every screen: title, the duel table (rival hand face-up,
// huge moon dial, stamp row, your hand), charm draft, champion win and loss screens.
// Cards are built for thumbnail legibility: giant power numerals, cost orbs, suit
// colour + shape glyph, moonmark badge, illustrated creature art.

import { MOON_PHASES, SUITS, suitOf } from './cards-84.js';
import { FIVE_RIVALS } from './rivals-five.js';
import { moonDialArt, rivalPortraitArt, suitCreatureArt } from './art-suits.js';
import { effectiveCost, effectivePower } from './moonmark-rules.js';

export const GAME_TITLE = 'MOONMARK ECLIPSE';
export const GAME_TWIST = 'every card stamps the moon: match three moonmarks to eclipse your rival';
export const GAME_SCALE = '84 illustrated cards · 7 suits · 5 rivals · 24 charms';

export function cardHtml(state, card, options = {}) {
  const suit = suitOf(card);
  const phase = MOON_PHASES[card.moonmark];
  const matches = state.screen === 'duel' && card.moonmark === state.phase;
  const cost = options.rival ? card.cost : effectiveCost(state, card);
  const power = options.rival ? card.power : effectivePower(state, card);
  const affordable = options.rival || options.played || state.screen !== 'duel' || cost <= state.energy;
  const classes = [
    'card', options.small ? 'card-small' : '', matches ? 'card-matches' : '',
    affordable ? '' : 'card-dim', options.played ? 'card-played' : '',
  ].join(' ');
  const keyHint = options.keyHint ? `<span class="key-hint">${options.keyHint}</span>` : '';
  return `<button class="${classes}" data-card="${options.index ?? ''}" ${options.rival || options.played ? 'disabled' : ''}
      style="--suit:${suit.colour};--deep:${suit.deep}" aria-label="${card.name}, power ${power}, cost ${cost}, moonmark ${phase.name}">
    <span class="card-top"><span class="power">${power}</span><span class="suit-glyph">${suit.glyph}</span><span class="cost">${cost}</span></span>
    ${suitCreatureArt(suit, card.rank)}
    <span class="card-name">${card.name.toUpperCase()}</span>
    <span class="card-suit">${suit.name}</span>
    <span class="moonmark ${matches ? 'moonmark-hot' : ''}">${phase.glyph} ${phase.name}${matches ? ' — STAMPS!' : ''}</span>
    ${keyHint}
  </button>`;
}

function campaignStripHtml(state) {
  const rivals = FIVE_RIVALS.map((rival, index) => {
    const mark = index < state.rivalIndex || state.screen === 'win' ? '✓' : index === state.rivalIndex ? '☾' : '·';
    return `<span class="campaign-rival ${index === state.rivalIndex ? 'campaign-now' : ''}" style="--suit:${rival.colour}">
      ${rivalPortraitArt(rival, 'portrait-mini')}<b>${rival.name}</b><i>${mark}</i></span>`;
  }).join('');
  const charms = state.charms.length
    ? state.charms.map((charm) => `<span class="charm-chip" title="${charm.name}: ${charm.text}">${charm.glyph} ${charm.name}</span>`).join('')
    : '<span class="charm-chip">no charms yet — win a duel to draft</span>';
  return `<div class="campaign-strip"><span class="campaign-label">CAMPAIGN</span>${rivals}<span class="campaign-charms">${charms}</span></div>`;
}

function stampRowHtml(state) {
  const mine = [0, 1, 2].map((i) => `<span class="stamp ${i < state.stamps ? 'stamp-lit' : ''}">☾</span>`).join('');
  const theirs = [0, 1, 2].map((i) => `<span class="stamp stamp-rival ${i < state.rivalStamps ? 'stamp-lit' : ''}">☽</span>`).join('');
  const banner = state.stamps === 2
    ? '<div class="eclipse-next">● ECLIPSE NEXT — match the mark!</div>'
    : `<div class="stamp-caption">match ${MOON_PHASES[state.phase].glyph} ${MOON_PHASES[state.phase].name} to stamp</div>`;
  return `<div class="stamp-row"><div class="stamps">${mine}</div>${banner}<div class="stamps">${theirs}</div></div>`;
}

export function duelHtml(state) {
  const rival = FIVE_RIVALS[state.rivalIndex];
  const rivalCards = state.rivalHand.map((card, index) =>
    cardHtml(state, card, { small: true, rival: true, index })).join('');
  const tableCards = state.table.length
    ? state.table.map((entry) =>
      `<div class="table-slot ${entry.who}">${cardHtml(state, entry.card, { small: true, played: true })}<span class="table-who">${entry.who === 'you' ? 'YOU' : rival.name}${entry.stamped ? ' ☾' : ''}</span></div>`).join('')
    : '<div class="table-empty">played cards land here</div>';
  const handCards = state.hand.map((card, index) =>
    cardHtml(state, card, { index, keyHint: index + 1 })).join('');
  const lifeBar = (life, max) => `<span class="life-bar"><span style="width:${Math.max(0, (life / max) * 100)}%"></span></span>`;
  return `<section class="duel ${state.flash ? `flash-${state.flash}` : ''}">
    ${campaignStripHtml(state)}
    <div class="rival-row">
      <div class="rival-card">
        ${rivalPortraitArt(rival)}
        <div class="rival-meta">
          <div class="rival-name">${rival.name}</div>
          <div class="rival-title">${rival.title} · rival ${state.rivalIndex + 1}/5</div>
          <div class="life-line"><b class="life-num rival-life">♥ ${state.rivalLife}</b>${lifeBar(state.rivalLife, state.rivalMaxLife)}</div>
          <div class="rival-style">${rival.style}</div>
        </div>
      </div>
      <div class="rival-hand"><div class="hand-label">RIVAL HAND — FACE-UP, READ IT</div><div class="cards-row">${rivalCards}</div></div>
      <div class="intent-banner">⚠ ${state.intent}</div>
    </div>
    <div class="table-row">
      <div class="moon-box">
        ${moonDialArt(state.phase, state.stamps)}
        <div class="phase-name">${MOON_PHASES[state.phase].glyph} ${MOON_PHASES[state.phase].name}</div>
      </div>
      <div class="table-centre">
        ${stampRowHtml(state)}
        <div class="table-cards">${tableCards}</div>
        <div class="log-line">${state.log}</div>
      </div>
      <div class="score-box">
        <div class="score-label">SCORE</div><div class="score-num">${state.score}</div>
        <div class="score-sub">● eclipses ${state.eclipses} · turn ${state.turn}</div>
        <div class="score-sub">deck ${state.deck.length} cards</div>
      </div>
    </div>
    <div class="player-row">
      <div class="player-meta">
        <div class="life-line"><b class="life-num">♥ ${state.playerLife}</b>${lifeBar(state.playerLife, state.playerMaxLife)}</div>
        <div class="energy-line">◆ ENERGY <b>${state.energy}</b></div>
        <button class="end-turn" data-action="end-turn">END TURN ⏎</button>
        <div class="keys-hint">click a card or press 1–6 · Space ends turn</div>
      </div>
      <div class="player-hand">${handCards}</div>
    </div>
  </section>`;
}

export function titleHtml(state) {
  const fan = [0, 3, 5, 9, 11].map((rankIndex, i) => {
    const suit = SUITS[i % SUITS.length];
    const card = { suit: suit.id, suitIndex: i % SUITS.length, rank: rankIndex + 1, name: `${suit.creature} ${['Cub', 'Keeper', 'Singer', 'Warlord', 'ECLIPSE SAINT'][i]}`, power: 4 + rankIndex, cost: 1 + i, moonmark: i * 2 % 8 };
    return `<div class="fan-card" style="--tilt:${(i - 2) * 9}deg">${cardHtml(state, card, { played: true })}</div>`;
  }).join('');
  const rivals = FIVE_RIVALS.map((rival, index) => `<div class="title-rival">
    ${rivalPortraitArt(rival)}<b>${index + 1}. ${rival.name}</b><span>${rival.title}</span><span>♥ ${rival.life} · ${rival.style}</span></div>`).join('');
  return `<section class="title-screen">
    <div class="title-moon">☾ ● ☽</div>
    <h1>${GAME_TITLE}</h1>
    <p class="title-twist">${GAME_TWIST}</p>
    <p class="title-scale"><b>84</b> illustrated cards &nbsp;·&nbsp; <b>7</b> suits &nbsp;·&nbsp; <b>5</b> rivals &nbsp;·&nbsp; <b>24</b> charms</p>
    <div class="title-fan">${fan}</div>
    <div class="title-rivals">${rivals}</div>
    <button class="big-button" data-action="start">▶ START THE CAMPAIGN</button>
    <p class="title-how">The moon dial advances with every card. Play a card whose moonmark matches the dial to STAMP it — three stamps and you ECLIPSE your rival. Their hand is face-up and their intent is announced: read it, counter it, stamp first. Suit pairs combine for bonus bursts.</p>
  </section>`;
}

export function draftHtml(state) {
  const rival = FIVE_RIVALS[state.rivalIndex];
  const choices = state.draft.map((charm, index) => `<button class="draft-charm" data-charm="${index}">
    <span class="draft-glyph">${charm.glyph}</span><b>${charm.name}</b><span>${charm.text}</span></button>`).join('');
  return `<section class="draft-screen">
    <h2>☾ ${rival.name} ECLIPSED!</h2>
    <p class="draft-sub">Score ${state.score} · ♥ ${state.playerLife} · draft 1 of 3 charms before ${FIVE_RIVALS[state.rivalIndex + 1].name}</p>
    <div class="draft-row">${choices}</div>
    ${campaignStripHtml(state)}
  </section>`;
}

export function winHtml(state) {
  const charms = state.charms.map((charm) => `<span class="charm-chip big">${charm.glyph} ${charm.name}</span>`).join('');
  const rivals = FIVE_RIVALS.map((rival) => `<div class="title-rival beaten">${rivalPortraitArt(rival)}<b>${rival.name} ✓</b><span>${rival.title}</span></div>`).join('');
  return `<section class="end-screen win-screen">
    <div class="title-moon">●</div>
    <h1>ECLIPSE CHAMPION!</h1>
    <p class="title-twist">All 5 rivals eclipsed — the moon is yours.</p>
    <div class="final-score">FINAL SCORE <b>${state.score}</b></div>
    <p class="end-stats">● ${state.eclipses} eclipse strikes · ${state.cardsPlayed} cards played · ♥ ${state.playerLife} life left</p>
    <div class="title-rivals">${rivals}</div>
    <div class="end-charms">${charms}</div>
    <button class="big-button" data-action="restart">↻ PLAY AGAIN</button>
  </section>`;
}

export function lossHtml(state) {
  const rival = FIVE_RIVALS[state.rivalIndex];
  return `<section class="end-screen loss-screen">
    <div class="title-moon dim">☽</div>
    <h1>${rival.name} KEEPS THE MOON</h1>
    <p class="title-twist">“${rival.taunt}” — you fell at rival ${state.rivalIndex + 1} of 5.</p>
    ${rivalPortraitArt(rival, 'portrait-huge')}
    <div class="final-score">SCORE <b>${state.score}</b></div>
    <p class="end-stats">● ${state.eclipses} eclipse strikes · ${state.cardsPlayed} cards played · ${rival.name} had ♥ ${state.rivalLife} left</p>
    ${campaignStripHtml(state)}
    <button class="big-button" data-action="restart">↻ RETRY THE CAMPAIGN</button>
  </section>`;
}

export function renderScreen(state) {
  if (state.screen === 'title') return titleHtml(state);
  if (state.screen === 'draft') return draftHtml(state);
  if (state.screen === 'win') return winHtml(state);
  if (state.screen === 'loss') return lossHtml(state);
  return duelHtml(state);
}
