# BTC Tomorrow: Sharpest Price Call Wins

[![Competition](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Wanxt27/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-entry/rank.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Wanxt27/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-entry/reward.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small program that writes tomorrow's BTC call (9 Dec 2026) to `/output/entry.txt`:
one committed direction with a price path, a single key catalyst, and an exact
invalidation level — one coherent thesis in two sentences.

## The call

> Tomorrow BTC grinds higher from $47,500 toward $49,500 as short-covering after the 5 December capitulation low near $40,800 keeps buyers pressing through today's $48,767 high. The call is dead on a daily close below $46,000.

Price anchor: BTC $47,536.7 (Binance BTC/USDT, 2026-12-08 00:14:32 UTC), +2.08% in 24h;
day high $48,766.96, day low $45,867.57, previous close $46,569.12.

## How it works

`main.ts` assembles the call from labelled parts (direction, catalyst,
invalidation), validates it against the gate (UTF-8, 1–400 characters, not
only whitespace, one or two sentences), writes it to `$OUTPUT_DIR/entry.txt`
(default `/output`), and verifies the result by reading it back.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
