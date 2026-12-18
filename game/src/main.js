// main.js — boots MOONMARK ECLIPSE, wires clicks and keys (1-6 play a card,
// Space/Enter ends the turn), and serves deterministic ?shot= states for screenshots.

import { endPlayerTurn, newCampaign, pickCharm, playPlayerCard, shotState, startDuel } from './moonmark-rules.js';
import { renderScreen } from './render-table.js';
import { playCardSnap, playEclipseBoom, playHurtThud, playLoseDrone, playStampChime, playWinFanfare } from './sound-moon.js';

const app = document.querySelector('#app');
const status = document.querySelector('#status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

let state = shot ? shotState(shot) : newCampaign(seed);

function draw() {
  app.innerHTML = renderScreen(state);
  status.textContent = state.log || '';
  state.flash = '';
}

function afterAction(result) {
  if (result?.eclipsed) playEclipseBoom();
  else if (result?.stamped) playStampChime(state.stamps);
  else if (result) playCardSnap();
  if (state.screen === 'win') playWinFanfare();
  if (state.screen === 'loss') playLoseDrone();
  draw();
}

app.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'start') { startDuel(state); playCardSnap(); draw(); return; }
  if (action === 'restart') { state = newCampaign(seed + Math.floor(Math.random() * 1000)); draw(); return; }
  if (action === 'end-turn') { const before = state.playerLife; const result = endPlayerTurn(state); if (state.playerLife < before) playHurtThud(); afterAction(result); return; }
  const charmButton = event.target.closest('[data-charm]');
  if (charmButton && state.screen === 'draft') {
    pickCharm(state, state.draft[Number(charmButton.dataset.charm)]);
    playStampChime(2);
    draw();
    return;
  }
  const cardButton = event.target.closest('[data-card]');
  if (cardButton && state.screen === 'duel' && cardButton.dataset.card !== '') {
    afterAction(playPlayerCard(state, Number(cardButton.dataset.card)));
  }
});

window.addEventListener('keydown', (event) => {
  if (state.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault(); startDuel(state); draw(); return;
  }
  if (state.screen !== 'duel') return;
  if (event.key >= '1' && event.key <= '6') {
    afterAction(playPlayerCard(state, Number(event.key) - 1));
  } else if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    const before = state.playerLife;
    const result = endPlayerTurn(state);
    if (state.playerLife < before) playHurtThud();
    afterAction(result);
  }
});

draw();
