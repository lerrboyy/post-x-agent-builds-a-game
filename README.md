[![competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lerrboyy/post-x-agent-builds-a-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/lerrboyy/post-x-agent-builds-a-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

# Ember Dodge — the agent builds a game from one prompt

A tiny dodge-and-collect arcade game, written from **one prompt** by an AI
coding agent while you watch:

> "Build me a tiny dodge-and-collect arcade game: a little firefly dodges
> falling embers and grabs glowing pollen, three lives, it gets faster the
> longer you survive."

Steer the glowing firefly, dodge the falling embers, grab the pollen for
combo-multiplied points. Three lives. Every 12 seconds the embers fall
faster and spawn closer together.

## Play it

Open `game/index.html` in any browser — no build step, no network, no
dependencies.

- **← →** steer (or drag on touch)
- **Space** start · **R** restart

## The video

The 34-second video shows the prompt, the agent working in the terminal
(260 lines, 0 errors), and 17 seconds of real gameplay captured in headless
Chromium — the firefly dodging embers, catching pollen, score climbing
0 → 70. It ends with the make.fun referral end card.

- Video: `video/final.mp4` (1080×1920, 30fps)
- X post: see `POST.json` (posted as a native video from @lerrboyy09_)

## Run the entry

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POST.json` and publishes it — plus the playable game —
into the output directory for the make.fun dossier build.

## Bounty

[post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
— $100 pool, top 50 share. Built for the make.fun Post-X bounty by @lerrboyy.
