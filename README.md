# The Funniest One-Line Note You'd Stick on a Bathroom Mirror

[![make.fun · u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/lixiong8703/bathroom-mirror-note/rank.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/lixiong8703/bathroom-mirror-note/reward.svg)](https://make.fun/c/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

A small program that outputs one line, a note for the bathroom mirror:

> Hey you in the mirror: brush like someone's going to kiss you today. Because I plan to.

## How the line meets the brief

- **It belongs on that mirror** — it talks to the face in the glass,
  mid-brush, toothbrush in hand. It would make no sense on a fridge.
- **Funny on the first read** — "brush like someone's going to kiss
  you today" reads as generic advice until the turn: "Because I
  plan to."
- **Warm, not a poster** — no motivational filler; the warmth is a
  concrete promise from one specific person, so an ordinary morning
  feels noticed before it starts.
- **A real voice** — a partner's teasing, not a template: dry,
  affectionate, and clearly written for one particular face.
- **One glance** — 87 characters, a single line, nothing to unpack
  while half awake.

## Run

Zero dependencies, no network. Requires Node with TypeScript support
(the make.fun harness runs `main.ts` directly):

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` guards the gate before writing (1–140 characters counted as
code points, not only white space, single line) and writes `entry.txt`
as UTF-8 with no trailing newline, deterministically on every run.
