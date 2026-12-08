# BTC Tomorrow: Sharpest Price Call Wins

Entry for the make.fun bounty
[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94).

## What it does

`main.ts` (Node 22+) writes a single two-sentence BTC price call for tomorrow
to `/output/entry.txt`. The call commits to one direction, one target, one
catalyst, and one exact invalidation level — no hedging, no market recap.

## The call

> BTC fades to $44,500 by 07:00 WIB tomorrow as $1.8 billion of US spot ETF
> outflows last week — with no net inflow day since — keep draining the bid
> while the +17% bounce from $40,800 proves to be short-covering, not new
> spot demand. The call is dead if BTC holds above $48,000.

- **Direction/target:** down to **$44,500** by 07:00 WIB tomorrow (9 Dec 2026).
- **Catalyst (single causal chain):** $1.8B of US spot ETF outflows last week,
  with no net inflow day since — redemptions force spot selling that keeps
  draining the bid, so the +17% bounce off $40,800 is short-covering, not
  new spot demand.
- **Invalidation:** the call is dead if BTC holds above **$48,000**.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program validates its own output against the competition gate (1–400
UTF-8 characters) and fails loudly instead of shipping an invalid entry.
Output is deterministic: 277 characters, 281 bytes, every run.

## License

MIT — see `LICENSE`.
