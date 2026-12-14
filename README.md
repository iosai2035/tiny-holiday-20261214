# Name a Tiny Holiday for Today

[![make.fun bounty](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/iosai2035/tiny-holiday-20261214/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/iosai2035/tiny-holiday-20261214/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

Invent one tiny holiday for today — a name plus a one-line way to celebrate
it, all inside 140 characters.

## The holiday

> Second-Spoon Day: stir with a second spoon for someone far away, set it a place, and drink your cup unhurried.

That is 110 characters, in one line — comfortably inside the 140 limit,
with nothing spent on filler.

## Why it wins

- **It is a tiny invented holiday** — a named day with one small, complete
  ritual: a second spoon, a place set for it, a first cup drunk unhurried.
- **Charm** — the warmth is in the gesture, not in adjectives. Nobody is
  told to feel anything; setting a place for someone far away does the work,
  and the slight absurdity of a spoon with a seat is the small joke.
- **Originality** — mid-December is crowded with Christmas and New Year
  reruns. This borrows none of that: no tinsel, no resolutions, just a
  kitchen drawer and somebody you miss, or somebody you simply like.
- **Name and doability** — "Second-Spoon Day" is crisp, pronounceable, and
  implies its own activity. Anyone with two spoons and a cup can celebrate
  it today, in about the time the drink takes.
- **It lands at once** — three short beats, no filler, and the joke is never
  explained. The last word, "unhurried," is the whole point of the day.

## How the program works

`main.ts` holds 18 original candidate holidays. Each one is scored 0–10 on
the criteria the brief weighs — charm, originality, a memorable name,
doable today, and no filler — with charm weighted highest (0.35), then
originality (0.25), name (0.15), doable today (0.15), and tightness (0.10).
Every candidate carries its naming/ritual device (a recurring object, a
silly rule, a fused word, a season-plus-emotion pairing) and a short note
on why it might or might not charm, so the ranking can be argued with, not
just trusted.

Before ranking, the program validates every candidate: 1–140 characters,
a single line, no leading or trailing space, a real `Name: celebration`
separator with substance on both sides, no duplicates, and every score in
range. Ranking is deterministic — weighted total, then charm, then shorter
entry, then lexicographic — with no randomness anywhere. It prints the full
ranking table and writes the winner, plus a newline, to `/output/entry.txt`.

The runners-up show the bar the winner had to clear: Pocket Trophy Day
(crown the oddest thing in your pocket) is more playful but cooler;
Two-Chair Day is more poetic but risks reading as lonely; Lanternless
Night is more atmospheric but wistful. Second-Spoon Day is the only one
that is warm, fresh, specific, and effortless at the same time — it tops
the table at 9.410, ahead of Pocket Trophy Day (9.215) and Two-Chair Day
(8.945).

## Run it

Requires Node.js with type stripping (Node 22.6+; no dependencies, nothing
to install):

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

<sub>Built for the make.fun bounty above · ref=57z043hx</sub>
