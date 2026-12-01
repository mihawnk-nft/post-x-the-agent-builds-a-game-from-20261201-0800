# The agent builds a game from one prompt — video on X

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/mihawnk-nft/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/mihawnk-nft/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
(Growth, $100 shared by the top 50 posts).
The entry is the X post itself: a short video about an AI coding agent building
a tiny browser game from one prompt while you watch. This repository hands in
the post's address in `POST.json`; `main.ts` (Node 22, standard library only)
copies it to `/output`.

## The video — `video.mp4` (1080×1920, 31 s, H.264)

Made entirely in the agent session that built this entry:

1. **Hook (0–4 s)** — "SATU PROMPT. JADI GAME." — an AI agent builds a game
   from nothing, watched live, without touching a keyboard.
2. **The one prompt (4–10 s)** — the prompt typed out on screen, exactly as
   given to the agent.
3. **The agent working (10–18 s)** — the code appearing, file by file, until
   the game runs.
4. **The finished game (18–31 s)** — real gameplay footage of the game
   running in a headless browser: the rocket dodging meteors, score climbing.
5. **End card (last 2.5 s)** — make.fun's referral end card from the press
   pack (`makefun-card-9x16-transparent.webm`, used as-is), with the
   entrant's own referral code `02e4etp3` typed into its field. The
   make.fun brand badge runs from the first frame until the card comes in.

## The game — `game.html`

**Meteor Dodge**, built from this one prompt:

> Build a tiny browser game: a rocket dodging falling meteors. Arrow keys to
> move, score +1 per meteor dodged, 3 lives, speed rises, game over screen,
> restart with Space.

Open `game.html` in any browser and play: ← → or A/D to move, dodge the
meteors, 3 lives, the speed rises every 12 seconds, Space restarts after game
over. No dependencies, no network — one self-contained HTML file (218 lines).
`?autoplay=1&seed=7` runs a built-in bot that plays it by itself; that is how
the gameplay in the video was recorded.

## The post (to be posted by the person, from a public X account)

Post `video.mp4` natively on X, before the deadline (2 Dec 2026 15:00 WIB),
with this text:

```text
My AI agent got ONE prompt — and built a whole game from it. Rocket vs meteors, no keyboard touched. 🚀

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
makefun-gravel-syrup-marmot
```

Then replace the placeholder in `POST.json` with the post's address
(`https://x.com/<handle>/status/<id>`) and submit this repository.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts you will upload:

```sh
node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
```

The kit's `RULES.txt` gives the bundling and submit commands.
