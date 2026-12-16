# Education — whole steps of a spacing

> **Rung:** `npm test` passes. `ticksCrossed` divides a price gap by a spacing. It is not a Uniswap log tick, not an Alcor tick, and not a velocity.  
> **The test is the rule.** A band around an entry is [wax-alcor-v2-range-optimizer](https://github.com/pixel-journey/wax-alcor-v2-range-optimizer). The contrast with a factor of `1.0001` is [NOT-A-LOG-TICK.md](NOT-A-LOG-TICK.md).

## Learning outcomes

| Level | After this file |
| --- | --- |
| Beginner | Count whole steps and name direction |
| Intermediate | Keep remainder dropped and flat when prices equal |
| Masterclass | Separate this integer gap from a logarithmic tick |

---

## Beginner — one scene

Integer division. The remainder is dropped.

| Call | Locked result |
| --- | --- |
| `ticksCrossed(100n, 250n, 50n)` | `{ ticks: 3n, direction: "up" }` |
| `ticksCrossed(100n, 140n, 50n)` | `{ ticks: 0n, direction: "up" }` |
| `ticksCrossed(250n, 100n, 50n)` | `{ ticks: 3n, direction: "down" }` |
| `ticksCrossed(100n, 100n, 50n)` | `{ ticks: 0n, direction: "flat" }` |
| `priceAfterTicks(100n, 50n, 0n, "up")` | `100n` |
| `priceAfterTicks(100n, 50n, 2n, "down")` | throws `prices must be positive` |

Direction is the **sign** of the move, even when zero whole steps fit.

```bash
npm test
```

---

## Intermediate

| Rule | Detail |
| --- | --- |
| Steps | `floor(|to - from| / spacing)` |
| Direction | up / down / flat from the price change sign |
| Zero ticks + up | price rose, but no whole step fits |
| Remainder | same magnitude when the move is reversed |
| Walk down through zero | throw, do not return `0` |

`140` to `100` at spacing `50` is remainder `40`, direction `down`, ticks `0`. The remainder does not change sign. Direction does.

### Attack → test

| Attack | Lab behavior |
| --- | --- |
| Round 40/50 up to 1 tick | stays 0 |
| Call direction only when ticks > 0 | direction is sign anyway |
| Cite as Uniswap tick | integer gap only |
| Return price 0 after two steps down from 100 at 50 | throws |

### Exercises

1. 100 → 140 at spacing 50 — ticks? (**0**.)  
2. Direction of that move? (**up**.)  
3. Equal prices — direction? (**flat**.)
4. Two steps down from 100 at spacing 50? (Throws. One step is `50`.)

---

## Masterclass

This lab only teaches how many whole spacing units fit in a gap. The sequence is `100, 150, 200, 250`. A logarithmic tick multiplies. Uniswap v3's published tick changes price by a factor of `1.0001` per index. This file does not compute that factor, and it does not say whether an Alcor pool uses it. Read the pool contract before you name their tick. A live quote is not this helper.

---

## What this course will not teach

- Live Alcor tick streams
- Velocity in ticks per second
- That zero ticks means the price did not move
- Alcor's tick constant
