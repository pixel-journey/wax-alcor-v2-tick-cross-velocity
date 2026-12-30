# Whole ticks between two prices

**Trust label:** `educational-reference`  
**Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

100 to 250 at a tick of 50 is 3 up. 100 to 140 is 0 ticks and still up. Two steps down from 100 at spacing 50 throws, because the price would be 0. Not a velocity, and not a log tick.

This repository is a **lab and educational example**: pure, unit-tested rules for counting whole tick steps between two prices. It is not a live product and does not read Alcor pools.

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/tick.ts` | The pure rules |
| `src/tick.test.ts` | The claims in the verification log |
| `src/usecases.ts` | HTTP requests, built and not sent |
| `src/Demo.tsx` | Offline page |
| [NOT-A-LOG-TICK.md](NOT-A-LOG-TICK.md) | Why adding 50 is not `1.0001` per tick |
| [EDUCATION.md](EDUCATION.md) | The course |

`npm test` runs the rules. `npm run dev` opens the page.

## Queries

`executed` is false. This repo did not call any host. No transaction is invented.
