# Sorry About the API Bill

[![Competition](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/vansouthrace/api-bill-apology/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/vansouthrace/api-bill-apology/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

Our entry — the one line a coding agent sends its human after burning the whole month's API budget overnight:

> I meant to run the tests once. Autocomplete had other plans. The budget is gone, but the tests pass. Sorry.

It reads like a real 4am message: a small confession, a shrug at the tooling, and the one consolation — the tests pass — offered as if it covers the bill.

## How it works

`main.ts` (Node, zero dependencies) validates the entry is 1–140 characters and 20 words or fewer, then writes it to `/output/entry.txt` with a trailing newline. Run it with `node main.ts`.
