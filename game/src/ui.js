// Portmanteau Factory — the screens.
//
// Three screens: the start screen with the how-to-play panel, the round
// screen (definition, two half-columns, combine button, feedback banner),
// and the final score screen. Mouse and keyboard both play. A `?shot=`
// query stages one screen for screenshots: start, play, correct or end.

import { FactoryGame } from './game.js';
import { ROUND_SECONDS } from './deck.js';

const $ = (id) => document.getElementById(id);

export function boot() {
  const game = new FactoryGame();
  const state = { screen: 'start' };
  let timer = null;

  const screens = {
    start: $('screen-start'),
    round: $('screen-round'),
    end: $('screen-end'),
  };

  function show(name) {
    state.screen = name;
    for (const [key, el] of Object.entries(screens)) {
      el.classList.toggle('hidden', key !== name);
    }
  }

  function renderHud() {
    $('hud-round').textContent = `Round ${game.roundIndex + 1} / ${game.deals.length}`;
    $('hud-score').textContent = `Score ${game.score}`;
    $('hud-streak').textContent = game.streak > 1 ? `🔥 Streak ×${game.streak}` : 'Streak —';
    const bar = $('timer-fill');
    bar.style.width = `${(game.secondsLeft / ROUND_SECONDS) * 100}%`;
    bar.classList.toggle('low', game.secondsLeft <= 10);
    $('timer-text').textContent = `${game.secondsLeft}s`;
  }

  function halfButton(side, half, index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'half';
    btn.textContent = half;
    btn.dataset.side = side;
    btn.dataset.half = half;
    btn.addEventListener('click', () => {
      // A wrong-answer banner clears as soon as the player starts a new try.
      if ($('feedback').classList.contains('bad')) clearFeedback();
      game.pick(side, half);
      renderRound();
    });
    return btn;
  }

  function renderRound() {
    const { card, leftHalves, rightHalves } = game.deal;
    $('definition').textContent = `“${card.definition}”`;
    // Keep the forged word on display while its feedback banner is up.
    if ($('feedback').classList.contains('hidden')) {
      $('round-word').textContent = '???';
    }
    const leftCol = $('left-halves');
    const rightCol = $('right-halves');
    leftCol.replaceChildren();
    rightCol.replaceChildren();
    leftHalves.forEach((half) => {
      const btn = halfButton('left', half);
      btn.classList.toggle('picked', game.leftPick === half);
      leftCol.appendChild(btn);
    });
    rightHalves.forEach((half) => {
      const btn = halfButton('right', half);
      btn.classList.toggle('picked', game.rightPick === half);
      rightCol.appendChild(btn);
    });
    $('combine-btn').disabled = !game.readyToCombine;
    $('combine-btn').classList.toggle('hidden', game.roundSolved);
    $('next-btn').classList.toggle('hidden', !game.roundSolved);
    renderHud();
  }

  function showFeedback(result) {
    const banner = $('feedback');
    banner.classList.remove('hidden', 'good', 'bad');
    banner.classList.add(result.correct ? 'good' : 'bad');
    $('feedback-word').textContent = result.forged;
    $('feedback-line').textContent = result.correct
      ? `✓ That's a word! +${result.points} pts`
      : `✗ Not a word — no points`;
    $('feedback-joke').textContent = result.joke;
    $('round-word').textContent = result.forged;
  }

  function clearFeedback() {
    $('feedback').classList.add('hidden');
    $('feedback').classList.remove('good', 'bad');
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      game.tick();
      renderHud();
      if (game.secondsLeft <= 0) renderRound();
    }, 1000);
  }

  function startGame() {
    game.start();
    clearFeedback();
    show('round');
    renderRound();
    startTimer();
  }

  function endGame() {
    clearInterval(timer);
    $('final-score').textContent = `${game.score} pts`;
    $('final-solved').textContent = `${game.correctCount} / ${game.deals.length} words forged`;
    $('final-streak').textContent = `Best streak: ×${game.bestStreak}`;
    $('final-rank').textContent = game.rankTitle;
    show('end');
  }

  game.onEvent = (event) => {
    if (event === 'correct' || event === 'wrong') {
      // The combine result is rendered by the caller; just refresh the board.
      renderRound();
    } else if (event === 'timeout') {
      const { card } = game.deal;
      showFeedback({
        forged: card.word,
        correct: false,
        points: 0,
        joke: `Time's up! The answer was ${card.word} — ${card.joke}`,
      });
      $('feedback-line').textContent = `⏰ Time's up — the answer was ${card.word}`;
      $('round-word').textContent = card.word;
      renderRound();
    } else if (event === 'over') {
      endGame();
    }
  };

  $('start-btn').addEventListener('click', startGame);
  $('howto-btn').addEventListener('click', () => {
    $('howto-panel').classList.toggle('hidden');
  });
  $('combine-btn').addEventListener('click', () => {
    if (game.roundSolved) {
      clearFeedback();
      game.nextRound();
      if (!game.over) renderRound();
      return;
    }
    const result = game.combine();
    if (result) {
      showFeedback(result);
      renderRound();
    }
  });
  $('next-btn').addEventListener('click', () => {
    clearFeedback();
    game.nextRound();
    if (!game.over) renderRound();
  });
  $('again-btn').addEventListener('click', startGame);

  document.addEventListener('keydown', (event) => {
    if (state.screen === 'start' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startGame();
      return;
    }
    if (state.screen === 'end' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startGame();
      return;
    }
    if (state.screen !== 'round' || game.over) return;
    const leftKeys = ['1', '2', '3', '4'];
    const rightKeys = ['5', '6', '7', '8'];
    if (leftKeys.includes(event.key)) {
      const half = game.deal.leftHalves[leftKeys.indexOf(event.key)];
      if (half !== undefined) {
        game.pick('left', half);
        renderRound();
      }
    } else if (rightKeys.includes(event.key)) {
      const half = game.deal.rightHalves[rightKeys.indexOf(event.key)];
      if (half !== undefined) {
        game.pick('right', half);
        renderRound();
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (game.roundSolved) {
        clearFeedback();
        game.nextRound();
        if (!game.over) renderRound();
      } else {
        const result = game.combine();
        if (result) {
          showFeedback(result);
          renderRound();
        }
      }
    } else if (event.key.toLowerCase() === 'n' && game.roundSolved) {
      clearFeedback();
      game.nextRound();
      if (!game.over) renderRound();
    }
  });

  // Screenshot staging: ?shot=start | play | correct | end renders one screen
  // of a real game, so the dossier's screenshots are true renders of this code.
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === 'play' || shot === 'correct' || shot === 'end') {
    game.start();
    clearFeedback();
    show('round');
    renderRound();
    startTimer();
    if (shot === 'correct') {
      const { card } = game.deal;
      game.pick('left', card.left);
      game.pick('right', card.right);
      const result = game.combine();
      if (result) showFeedback(result);
      renderRound();
      clearInterval(timer);
    } else if (shot === 'end') {
      clearInterval(timer);
      game.score = 1240;
      game.correctCount = 8;
      game.bestStreak = 4;
      endGame();
    } else {
      const { card } = game.deal;
      game.pick('left', card.left);
      renderRound();
    }
  } else {
    show('start');
  }
}

document.addEventListener('DOMContentLoaded', boot);
