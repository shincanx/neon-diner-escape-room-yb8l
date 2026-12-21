# Neon Diner: After Hours

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/shincanx/neon-diner-escape-room-yb8l/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/shincanx/neon-diner-escape-room-yb8l/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

A complete, original escape room game in one neon frame: it is midnight in the
Starlight Diner, the door has clicked shut behind you, and **three locks**
stand between you and the rainy street. Built for the make.fun bounty
[Make the best escape room game](https://make.fun/bounty/best-escape-room-game-20261221-1600).

![The Starlight Diner at midnight](screenshots/01-room.jpg)

## Play

Open `game/index.html` in a desktop browser — it is a single self-contained
static file, no network, no build step. Or serve it:

```sh
node serve.ts   # then open http://localhost:8080
```

Mouse clicks the room (hover any hotspot for its label); the keyboard works
too — digits for the keypad, arrow keys for the safe dial, `H` for a tiered
hint, `Esc` to close a panel. Sound is a tiny WebAudio synth, no audio files.

## The three locks (puzzle outline)

1. **Keypad** — something lost under a booth cushion wakes the jukebox, which
   plays four numbered songs. The menu board on the wall knows the order of
   a proper meal: starter, main, dessert, drink. That order is the code.
2. **Safe dial** — the keypad guards a recipe card. Its bake / chill / serve
   times are the combination of the safe behind the counter.
3. **Deadbolt** — the safe holds a brass exit key. Select it in the
   inventory, turn it in the door, and the neon flips to OPEN.

Every clue is hidden in plain sight in the single room: booth, jukebox, menu
board, counter safe, exit door — with an inventory bar, lock tracker, timer,
click counter, tiered hints and a win screen.

![Exit keypad](screenshots/02-keypad.jpg)
![Counter safe dial](screenshots/03-safe-dial.jpg)
![Escaped](screenshots/04-escaped.jpg)

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` via `buildDossier` from
`vendor/makefun-game.ts` (vendored from the make.fun kit, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
