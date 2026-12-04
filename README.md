# Boost make.fun's newest posts on X — 2026-12-04

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Node 22](https://img.shields.io/badge/node-%3E%3D22.18-339933)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [boost-x-daily-20261204-0800](https://make.fun/bounty/boost-x-daily-20261204-0800)
bounty on [make.fun](https://make.fun): up to 4 posts of our own on X, each
quoting or replying directly to a different post of
[@makefunai](https://x.com/makefunai) from the floor post
[2127815299768492175](https://x.com/makefunai/status/2127815299768492175) on,
each carrying make.fun or @makefunai plus one of our play codes, with the pool
post liked from the same account (@yugotscr).

## How it works

- `main.ts` (Node 22, standard library only) copies `POSTS.json` to
  `/output/POSTS.json` and exits 0. The posts themselves are the entry; the
  house reads `POSTS.json` from this repository and each post's reposts,
  quotes and likes from X. Score = 2 × reposts + 2 × quotes + likes, summed
  over all posts.
- `POSTS.json` holds the addresses of our posts, `{"posts": [...]}` — at most
  4, all from one X account. Placeholder until the posts are up.
- `DRAFTS.md` holds the 4 post texts (fresh wording, one play code each) and
  which pool post each one answers.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Bounty

- Pool: $100 escrowed, top 50 (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3,
  6th–14th $2, 15th–50th $1)
- Opens: 15:00 WIB 4 Dec 2026 · Entries close: 15:00 WIB 5 Dec 2026
- Results due: 2026-12-19
