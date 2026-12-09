# boost-x-20261208

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/zhr-ai/boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/zhr-ai/boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for make.fun's **Boost make.fun's newest posts on X**
(https://make.fun/bounty/boost-x-daily-20261208-2000).

Four quotes by [@lqrszz](https://x.com/lqrszz), each answering a different
one of [@makefunai](https://x.com/makefunai)'s newest posts in the bounty
window, each in its own words with make.fun and the play code, and each
make.fun post liked from the same account:

1. Cloud Media Shrinker — a $9.99 app that shrinks iCloud videos, built
   with AI agents, $4,630 in its first 29 days:
   https://x.com/lqrszz/status/2130522111664173519
2. Amy — an iOS calorie tracker that works like Apple Notes, built with
   Claude Code, ~$3.4K MRR:
   https://x.com/lqrszz/status/2130522498076966940
3. Token launch radar — a DeFi dashboard bounty, $1,325 in rewards:
   https://x.com/lqrszz/status/2130522773110083864
4. CountryTaxCalc — a free tax calculator built with Claude, ~$1,000/mo
   in ad revenue:
   https://x.com/lqrszz/status/2130523052874313891

## The program

`main.ts` (Node 22+, standard library only) reads `POSTS.json` from the
bot directory, checks it names a list of x.com post addresses, and writes
the same bytes to `/output/POSTS.json` — or `$MAKEFUN_OUTPUT_DIR/POSTS.json`
outside the grader's container. No network, no clock, deterministic: two
runs write identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and
the command exits 0.
