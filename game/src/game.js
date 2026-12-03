// Portmanteau Factory — the rules.
//
// One game is ROUND_COUNT rounds. Each round shows a definition and two
// columns of word-halves; the player picks one half per side and combines
// them. A correct combine scores base points plus a time bonus plus a streak
// bonus; a wrong combine forges a nonsense word, resets the streak and lets
// the player try again until the round timer runs out.

import { dealCards, ROUND_COUNT, ROUND_SECONDS } from './deck.js';

export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;
export const STREAK_BONUS = 25;
export const MAX_STREAK_FOR_BONUS = 4;

/** @typedef {{ card: import('./deck.js').Card, leftHalves: string[], rightHalves: string[] }} Deal */

export class FactoryGame {
  constructor() {
    /** @type {Deal[]} */
    this.deals = [];
    this.roundIndex = 0;
    this.score = 0;
    this.correctCount = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.secondsLeft = ROUND_SECONDS;
    this.leftPick = null;
    this.rightPick = null;
    this.roundSolved = false;
    this.over = false;
    /** @type {(event: string) => void} */
    this.onEvent = () => {};
  }

  /** Start a fresh game: new shuffled deal, score and timer reset. */
  start() {
    this.deals = dealCards(ROUND_COUNT);
    this.roundIndex = 0;
    this.score = 0;
    this.correctCount = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.over = false;
    this.beginRound();
    this.onEvent('start');
  }

  /** The deal for the round currently being played. @returns {Deal} */
  get deal() {
    return this.deals[this.roundIndex];
  }

  /** Set up the current round's picks and timer. */
  beginRound() {
    this.secondsLeft = ROUND_SECONDS;
    this.leftPick = null;
    this.rightPick = null;
    this.roundSolved = false;
    this.onEvent('round');
  }

  /** Pick a half from one side; re-picking the same side swaps the pick. */
  pick(side, half) {
    if (this.over || this.roundSolved) return;
    if (side === 'left') this.leftPick = half;
    else this.rightPick = half;
    this.onEvent('pick');
  }

  /** Both halves chosen? */
  get readyToCombine() {
    return this.leftPick !== null && this.rightPick !== null && !this.roundSolved;
  }

  /**
   * Combine the two picked halves and score the result.
   * @returns {{ forged: string, correct: boolean, points: number, joke: string } | null}
   */
  combine() {
    if (!this.readyToCombine) return null;
    const { card } = this.deal;
    const forged = this.leftPick + this.rightPick;
    const correct = this.leftPick === card.left && this.rightPick === card.right;
    if (correct) {
      const timeBonus = this.secondsLeft * TIME_BONUS_PER_SECOND;
      const streakBonus = Math.min(this.streak, MAX_STREAK_FOR_BONUS) * STREAK_BONUS;
      const points = BASE_POINTS + timeBonus + streakBonus;
      this.score += points;
      this.correctCount += 1;
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      this.roundSolved = true;
      this.onEvent('correct');
      return { forged, correct: true, points, joke: card.joke };
    }
    this.streak = 0;
    this.leftPick = null;
    this.rightPick = null;
    this.onEvent('wrong');
    return {
      forged,
      correct: false,
      points: 0,
      joke: `"${forged}" is not a word… yet. The factory melts it down — try again!`,
    };
  }

  /** One second of the round timer; a timeout reveals the answer. */
  tick() {
    if (this.over || this.roundSolved) return;
    this.secondsLeft -= 1;
    if (this.secondsLeft <= 0) {
      this.secondsLeft = 0;
      this.streak = 0;
      this.roundSolved = true;
      this.onEvent('timeout');
    } else {
      this.onEvent('tick');
    }
  }

  /** Move on: next round, or the final screen when the deck is done. */
  nextRound() {
    if (this.over) return;
    if (this.roundIndex + 1 >= this.deals.length) {
      this.over = true;
      this.onEvent('over');
      return;
    }
    this.roundIndex += 1;
    this.beginRound();
  }

  /** A title for the final score, by how many rounds were solved. */
  get rankTitle() {
    if (this.correctCount >= 9) return 'Master Wordsmith';
    if (this.correctCount >= 7) return 'Portmanteau Pro';
    if (this.correctCount >= 5) return 'Journeyman Forger';
    if (this.correctCount >= 3) return 'Apprentice Forger';
    return 'Factory Intern';
  }
}
