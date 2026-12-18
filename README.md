# MOONMARK ECLIPSE — every card stamps the moon: match three moonmarks to eclipse your rival · 84 illustrated cards, 7 suits, 5 rivals, 24 charms

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/dekakz/moonmark-eclipse/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/dekakz/moonmark-eclipse/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**The one mechanic:** a moon dial of 8 phases advances with *every* card played — yours or
your rival's. Each of the 84 cards carries a moonmark; play a card whose mark matches the
dial and it **stamps** the moon. Three stamps trigger an **ECLIPSE strike**. Your rival's
hand is face-up and their next stamp is announced in an intent banner, so every turn is a
readable decision: stamp now, chain a suit-pair combo, or spoil the rival's mark.

## What's inside

- **84 illustrated cards** — 7 suits (Ember Fox ▲, Tide Serpent ≈, Thorn Stag ♣, Star Owl ★,
  Bone Moth ◆, Bloom Cat ✿, Storm Bat ϟ) × 12 ranks, each with hand-drawn SVG creature art,
  giant power numeral, energy cost orb and moonmark badge. Suits differ by colour *and* shape.
- **5 campaign rivals** — Pippa, Bramble, Velvet, Morrow and Umbra the Eclipse Saint, each
  with a portrait, life total and a readable AI style.
- **24 charms** — draft 1 of 3 after every rival; they bend stamps, eclipses, energy and suits.
- Suit-pair combos (Steam Burst, Skyfall, Grave Thunder…), score, life totals, turn counter,
  WebAudio bleeps, card snap/stamp-glow/eclipse-flash animation, win and loss screens.

## How to play

Click a card (or press **1–6**) to play it if you can pay its energy cost. **Space** or the
END TURN button hands over to the rival. Beat all 5 rivals to become Eclipse Champion.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Plain static files under `game/`, no build step, no network requests, MIT licensed.
