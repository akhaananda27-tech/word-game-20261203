# Portmanteau Factory 🏭

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=jfeejy4f)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akhaananda27-tech/word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=jfeejy4f)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akhaananda27-tech/word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=jfeejy4f)

**Portmanteau Factory** is a small, complete word game for the
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=jfeejy4f)
bounty on make.fun.

## The game

You run a factory that invents new words. Each round shows a funny
definition — for example *"a holiday spent entirely at home, in pyjamas"* —
and two columns of word-halves. Pick one half from the left column and one
from the right, then hit **COMBINE**. Get the pair right and the factory
stamps out a brand-new portmanteau (*stay + cation = staycation*); get it
wrong and you forge a nonsense word instead.

- **10 rounds**, one definition each, drawn from a deck of 12
- **30-second timer** per round — fast answers earn a time bonus
- **Score + streak**: correct answers build a streak multiplier
- **Readable feedback on every combine**: the full invented word plus a
  one-line joke, right or wrong
- **How-to-play panel** built into the game, with the rules, controls and
  the twist

## Play it

No install, no network. Serve `game/` with any static server and open
`game/index.html` in desktop Chrome:

```sh
node serve.ts   # or: python3 -m http.server --directory game 8080
```

- **Mouse:** click a left half, click a right half, click COMBINE
- **Keyboard:** `1–4` pick a left half, `5–8` pick a right half,
  `Enter` combines, `N` moves to the next round

## Files

- `game/index.html` — the page, layout and screens
- `game/style.css` — all of the factory's look
- `game/src/deck.js` — the 12 definitions and their word-halves
- `game/src/game.js` — rounds, timer, score and streak rules
- `game/src/ui.js` — screens, feedback and keyboard/mouse input
- `main.ts` — the make.fun hand-in program (copies `game/` and
  `screenshots/` to the output and writes `dossier.json`)
- `screenshots/` — real staged renders of the game

Built with make.fun — [enter the bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?ref=jfeejy4f).
