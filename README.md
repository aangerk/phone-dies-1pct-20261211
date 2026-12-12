# Phone Dies at 1%: One-Line Joke Contest

[![make.fun · u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/aangerk/phone-dies-1pct-20261211/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/aangerk/phone-dies-1pct-20261211/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

A program that writes one funny line about the moment a phone hits 1% and
dies, to `/output/entry.txt`. The joke is about the hurried goodbye text
typed as the battery gives out — the panic is genuine, the cliffhanger is
entirely accidental.
See the bounty: https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29

## The joke

> At 1%, my phone died mid-text, so my last words to my mum are 'tell dad I' — the most dramatic cliffhanger I've ever written.

## How it runs

`main.ts` (Node 22, standard library only) writes the line above to
`/output/entry.txt`. It is fully deterministic: no network, no randomness,
no clock. The entry is a single line, well within the 1–140 character gate.

## License

MIT — see [LICENSE](LICENSE).
