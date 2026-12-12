// Phone Dies at 1%: One-Line Joke Contest
// Writes a single one-line joke about the moment a phone dies at 1% battery
// to /output/entry.txt. Deterministic: no imports beyond the Node standard
// library, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "At 1%, my phone died mid-text, so my last words to my mum are 'tell dad I' — the most dramatic cliffhanger I've ever written.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
