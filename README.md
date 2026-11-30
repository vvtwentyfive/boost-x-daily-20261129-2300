# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/vvtwentyfive/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/vvtwentyfive/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

Entry for the make.fun bounty "Boost make.fun's newest posts on X": four quote posts from @itsmeflava, each quoting a different @makefunai post and carrying the bounty play code in its own words. The score is the sum of engagement across the four posts (reposts and quotes count double, likes count single), read from the post addresses listed in POSTS.json.

## How it works

POSTS.json at the repo root holds the list of the four post addresses. main.ts is a small Node 22 program (standard library only) that copies POSTS.json from the repository into the output directory, using MAKEFUN_BOT_DIR for the source and MAKEFUN_OUTPUT_DIR for the destination. It prints nothing on success and produces byte-identical output on every run.
