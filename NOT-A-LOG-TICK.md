# This is not a log tick

`ticksCrossed` adds and divides. It does not multiply.

## The sequence this file actually walks

Spacing `50`, start `100`, three steps up:

`100`, `150`, `200`, `250`.

`priceAfterTicks(100n, 50n, 3n, "up")` is `250n`. `ticksCrossed(100n, 250n, 50n)` counts `3` and says `up`. Walking the count lands back on `250`. That round trip is a test.

One step down from `100` is `50`. Two steps down would be `0`. This file throws `prices must be positive` rather than returning a zero price. A step count below zero throws `steps must be non-negative`. A step count of zero stays at `100`.

`140` back to `100` at the same spacing is remainder `40` and direction `down`, with zero whole ticks. The remainder does not flip when the move flips. Direction does.

## The sequence this file does not walk

A geometric step multiplies. Uniswap v3's tick index is defined so that the price changes by a factor of `1.0001` per tick. Three of those ticks are not `100, 150, 200, 250`.

This repository does not compute `1.0001^n`. It also does not say whether an Alcor pool uses that constant, a different base, or a different encoding. Read the pool contract before you name their tick. A live quote is a different surface from this integer gap.

A band around an entry price, which is not this loss and not this gap, is [wax-alcor-v2-range-optimizer](https://github.com/pixel-journey/wax-alcor-v2-range-optimizer).

Zero ticks does not mean the price was still. `100` to `140` at spacing `50` is zero ticks and still up. There is no time argument, so this is not ticks per second.
