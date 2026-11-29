# Nine seconds before the deadline

[![competition](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Khanhduy203/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Khanhduy203/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 24-second video about the final seconds before a contest closes: a $100
bounty, top 50 share it. Five entries land one by one as the countdown ticks
from 10 to 0, the scoreboard settles into its final order, and then the
spotlight falls on the last entry — a 24-second video posted 9 seconds before
the lock — before the board freezes with a LOCKED stamp. The video closes on
make.fun's referral end card with referral code `5fadr1xa`.

The video (`video.mp4`, 1920x1080, H.264 + AAC) was rendered with ffmpeg from
frames generated in-session — animated countdown, landing entry cards, a
settling leaderboard, and the official make.fun referral end card laid over
the last 2.5 seconds with the referral code typed into its field.

Verified by an independent frame-by-frame check: 24.0 s, 1920x1080,
H.264 + AAC with a real audio track; the countdown runs 10 to 0 while five
fictional entries land; the board settles in score order (401, 377, 355, 312,
288) under a LOCKED stamp; the last entry is named plainly as a 24-second
video posted 9 seconds before the lock, with $100 at stake for the top 50;
the referral end card closes the video with code `5fadr1xa` legible.

## The post

The video is posted on X as a native video from a public account, with the
exact text in [POST_TEXT.md](POST_TEXT.md) — it carries the @makefunai tag,
the bounty link, and the play code `makefun-oak-yak-freckle`. The post's
address goes in [POST.json](POST.json).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node standard library only) copies `POST.json` — and `video.mp4`
when present — from the bot directory into the output directory.

---

Built for the $100 bounty on [make.fun](https://make.fun/?ref=5fadr1xa).
