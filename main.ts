// Phone Dies at 1%: One-Line Joke Contest
// Writes exactly one funny line about the moment a phone dies at 1% battery
// to /output/entry.txt. Deterministic, no network, exit 0.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My phone hit 1% and I typed my goodbye text one letter per second \u2014 it died on \u2018good\u2019, so now everyone thinks I\u2019m just rude.";

// Gate: the entry must be 1-140 characters, not only whitespace.
const body = LINE.trim();
if (body.length < 1 || body.length > 140) {
  throw new Error(`entry line is ${body.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
