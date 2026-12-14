// Name a Tiny Holiday for Today
// A tiny invented holiday: a crisp name, one doable ritual, no filler.
// Every candidate is scored on criteria mirroring the pairwise judge:
// charm first, then originality, a memorable name, doable today, no filler.
// Deterministic: same input, same winner, every run. No randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Scores = {
  charm: number; // warmth / playfulness / a small joke that lands
  originality: number; // not a familiar holiday rerun or greeting-card line
  name: number; // crisp, pronounceable, memorable
  doable: number; // actually doable today, with what's at hand
  tight: number; // lands at once, no filler, no explaining the joke
};

type Candidate = {
  entry: string; // "Name: celebration." — the whole shipped line
  device: string; // the naming/ritual device it leans on
  note: string; // why it might (or might not) charm
  scores: Scores;
};

// Weights sum to 1. Charm carries the most, as the brief asks for a smile
// and a wish to celebrate; originality next, so reruns cannot win on polish.
const WEIGHTS: Record<keyof Scores, number> = {
  charm: 0.35,
  originality: 0.25,
  name: 0.15,
  doable: 0.15,
  tight: 0.1,
};

const CANDIDATES: Candidate[] = [
  {
    entry:
      "Second-Spoon Day: stir with a second spoon for someone far away, set it a place, and drink your cup unhurried.",
    device: "recurring object + tiny ritual anchor",
    note: "One extra spoon turns a solitary drink into quiet company; the seat set for it is the joke and the warmth at once.",
    scores: { charm: 9.6, originality: 9.2, name: 9.0, doable: 9.8, tight: 9.3 },
  },
  {
    entry:
      "Pocket Trophy Day: empty one pocket, crown the oddest thing in it, and leave it on display till bedtime.",
    device: "household noun + silly rule",
    note: "Playful and visual; the trophy is whatever life left behind.",
    scores: { charm: 9.1, originality: 9.4, name: 8.8, doable: 9.6, tight: 9.2 },
  },
  {
    entry:
      "Mugwarmth Eve: hold one hot drink with both hands and send a friend a photo of your mug instead of a greeting.",
    device: "fused word + warm folk object",
    note: "Cozy and shareable, though the photo step adds a little errand.",
    scores: { charm: 9.0, originality: 8.4, name: 8.6, doable: 9.2, tight: 8.4 },
  },
  {
    entry:
      "Sock-Eve: wear mismatched socks all day and toast the laundry basket for keeping its secrets.",
    device: "whimsical noun + Eve suffix",
    note: "A gentle joke, but mismatched-sock days are a familiar trope.",
    scores: { charm: 8.6, originality: 7.2, name: 8.8, doable: 9.8, tight: 9.0 },
  },
  {
    entry:
      "Crumb Feast: save the last bite of something good, eat it standing by a window, and call that dessert's encore.",
    device: "Feast-of pattern, shrunk",
    note: "Sweet border around an ordinary bite; 'encore' needs a beat.",
    scores: { charm: 8.8, originality: 8.6, name: 8.4, doable: 9.4, tight: 8.2 },
  },
  {
    entry:
      "Unread Message Day: answer the oldest unread message with only kindness, then close the app like a book.",
    device: "modern household noun",
    note: "Useful and kind, but it reads a little like a chore in costume.",
    scores: { charm: 7.8, originality: 8.8, name: 7.6, doable: 9.0, tight: 8.6 },
  },
  {
    entry:
      "Lanternless Night: turn off one lamp early, eat by the remaining light, and let the room feel smaller and kinder.",
    device: "season + emotion",
    note: "Atmospheric mid-December ritual; slightly wistful rather than playful.",
    scores: { charm: 8.7, originality: 8.9, name: 8.9, doable: 9.5, tight: 8.8 },
  },
  {
    entry:
      "Chair-for-the-Cat Day: offer the best chair to a pet, a plant, or your coat, and sit happily in second place.",
    device: "animal + action, with a fallback",
    note: "Warm absurdity; the fallback list dilutes the single image.",
    scores: { charm: 8.9, originality: 8.7, name: 8.2, doable: 9.3, tight: 7.9 },
  },
  {
    entry:
      "First-Cup Day: drink your first cup by a window and name one small thing you're glad survived the year.",
    device: "ritual anchor (same cup, same window)",
    note: "Genuinely warm; the name is plainer than the ritual deserves.",
    scores: { charm: 9.0, originality: 8.0, name: 7.8, doable: 9.7, tight: 9.1 },
  },
  {
    entry:
      "Key-Jingle Day: shake your keys once like tiny bells before leaving, for luck, and bow to the door.",
    device: "bells, miniaturised to keys",
    note: "Charming sound-play; the bow may feel like explaining the joke.",
    scores: { charm: 8.4, originality: 8.5, name: 8.7, doable: 9.8, tight: 8.5 },
  },
  {
    entry:
      "Pancake Stack Day: make something flat and warm, stack it crooked on purpose, and eat the top one first.",
    device: "food noun + silly rule",
    note: "Doable and cheerful, but pancake days already exist in the wild.",
    scores: { charm: 8.3, originality: 6.8, name: 8.0, doable: 8.8, tight: 8.7 },
  },
  {
    entry:
      "Borrowed-Blanket Day: wrap up in a blanket that isn't yours, read one page, and return it folded with thanks.",
    device: "specific object + gratitude",
    note: "Cozy, yet it depends on someone else's blanket being handy.",
    scores: { charm: 8.5, originality: 8.8, name: 8.1, doable: 7.4, tight: 8.6 },
  },
  {
    entry:
      "Quiet Kettle Day: wait for the kettle without your phone, and let the steam be the whole entertainment.",
    device: "one tiny rule (phone down)",
    note: "A real border around a minute; almost too quiet to feel festive.",
    scores: { charm: 8.2, originality: 8.9, name: 8.8, doable: 9.6, tight: 9.3 },
  },
  {
    entry:
      "Bread-Heel Day: eat the end slice first, buttered thick, in honour of everyone who usually gets it last.",
    device: "folk noun + honouring the overlooked",
    note: "Warm and specific; needs a loaf with a heel in the house.",
    scores: { charm: 8.8, originality: 9.0, name: 8.5, doable: 8.2, tight: 8.9 },
  },
  {
    entry:
      "Two-Chair Day: pull up a second chair for nobody in particular and leave it there, in case the day wants company.",
    device: "empty place, set on purpose",
    note: "Poetic and odd; some judges may read it as lonely, not festive.",
    scores: { charm: 8.6, originality: 9.3, name: 8.4, doable: 9.8, tight: 8.8 },
  },
  {
    entry:
      "Scarf-for-the-Door-Knob Day: dress one doorknob for winter and greet it every time you pass.",
    device: "household object, dressed up",
    note: "Silly in a good way; the name is a mouthful to say aloud.",
    scores: { charm: 8.7, originality: 9.1, name: 7.2, doable: 9.4, tight: 8.7 },
  },
  {
    entry:
      "Last-Light Day: step outside for the last light, wave at it like a train leaving, and come in for something warm.",
    device: "season + small farewell ritual",
    note: "Lovely in mid-December; depends on weather and timing.",
    scores: { charm: 9.0, originality: 8.6, name: 8.9, doable: 8.4, tight: 9.0 },
  },
  {
    entry:
      "Good-Plate Day: use the good plate for an ordinary snack, no occasion required, and wash it like it mattered.",
    device: "silly rule (best things, today)",
    note: "A classic tiny rebellion; 'good plate' is a familiar idea.",
    scores: { charm: 8.9, originality: 7.9, name: 8.8, doable: 9.5, tight: 9.2 },
  },
];

function weightedTotal(scores: Scores): number {
  let total = 0;
  for (const key of Object.keys(WEIGHTS) as (keyof Scores)[]) {
    total += scores[key] * WEIGHTS[key];
  }
  return total;
}

function validate(candidates: Candidate[]): void {
  const seen = new Set<string>();
  for (const candidate of candidates) {
    const { entry } = candidate;
    const chars = [...entry].length;
    if (chars < 1 || chars > 140) {
      throw new Error(`Entry must be 1-140 characters (${chars}): ${entry}`);
    }
    if (entry.includes("\n") || entry.includes("\r")) {
      throw new Error(`Entry must be a single line: ${entry}`);
    }
    if (entry.trim() !== entry) {
      throw new Error(`Entry must not have leading/trailing space: ${entry}`);
    }
    const separator = entry.indexOf(": ");
    if (separator <= 0 || separator >= entry.length - 2) {
      throw new Error(`Entry needs a "Name: celebration" separator: ${entry}`);
    }
    const name = entry.slice(0, separator);
    const celebration = entry.slice(separator + 2);
    if (name.length < 3 || celebration.length < 20) {
      throw new Error(`Name or celebration too thin: ${entry}`);
    }
    if (!/[.!?]$/.test(entry)) {
      throw new Error(`Entry should end as a complete line: ${entry}`);
    }
    const key = entry.toLowerCase();
    if (seen.has(key)) {
      throw new Error(`Duplicate entry: ${entry}`);
    }
    seen.add(key);
    for (const [criterion, value] of Object.entries(candidate.scores)) {
      if (!Number.isFinite(value) || value < 0 || value > 10) {
        throw new Error(`Score ${criterion} out of range for: ${entry}`);
      }
    }
  }
}

function rank(candidates: Candidate[]): Candidate[] {
  // Deterministic: weighted total desc, then charm desc, then shorter entry,
  // then lexicographic — so ties can never depend on run-to-run ordering.
  return [...candidates].sort((a, b) => {
    const byTotal = weightedTotal(b.scores) - weightedTotal(a.scores);
    if (byTotal !== 0) return byTotal;
    const byCharm = b.scores.charm - a.scores.charm;
    if (byCharm !== 0) return byCharm;
    const byLength = [...a.entry].length - [...b.entry].length;
    if (byLength !== 0) return byLength;
    return a.entry < b.entry ? -1 : a.entry > b.entry ? 1 : 0;
  });
}

function main(): void {
  validate(CANDIDATES);
  const ranked = rank(CANDIDATES);

  console.log("Tiny Holiday ranking (weighted: charm .35, originality .25,");
  console.log("name .15, doable today .15, no filler .10)\n");
  ranked.forEach((candidate, index) => {
    const chars = [...candidate.entry].length;
    const total = weightedTotal(candidate.scores).toFixed(3);
    console.log(`${String(index + 1).padStart(2)}. [${total}] (${chars} chars) ${candidate.entry}`);
    console.log(`    device: ${candidate.device} — ${candidate.note}`);
  });

  const winner = ranked[0];
  const outputPath = "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, winner.entry + "\n", "utf8");
  console.log(`\nWinner (${[...winner.entry].length} chars) written to ${outputPath}:`);
  console.log(winner.entry);
}

main();
