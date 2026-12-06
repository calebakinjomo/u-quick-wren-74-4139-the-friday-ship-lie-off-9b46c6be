[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/calebakinjomo/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/calebakinjomo/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

# The Friday Ship Lie-Off

A [make.fun](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be) entry: one line, 140 characters or fewer — the most convincing lie a developer tells themselves right before shipping on a Friday.

## The entry

> It's Friday 4:58, the tests are red, but I told myself bugs count only if they page me — and my phone's off all weekend. Ship it.

## How it works

`main.ts` procedurally generates the line at runtime from crafted parts — a Friday setup, a self-deception, and a punch — picked by a fixed-seed deterministic PRNG, then writes it to `/output/entry.txt`. No randomness, no clock, no environment input: every run produces the identical line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
