import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Day 1: Neck release. Slow chin tucks x10, ear-to-shoulder hold 20s each side.",
  "Day 2: Eye reset. Look 20 feet away for 20s, blink slowly x10, palm your eyes 30s.",
  "Day 3: Shoulder rolls. 10 forward, 10 back, squeeze shoulder blades 5s x5.",
  "Day 4: Breathing reset. In 4s, hold 4s, out 6s, x6 rounds.",
  "Day 5: Hip opener. Seated figure-four stretch 30s each leg, stand and reach tall.",
  "Day 6: Wrist and fingers. Prayer stretch 20s, fist open-close x10, shake out.",
  "Day 7: Full reset. Walk 1 minute, chest opener in a doorway 30s, 5 slow breaths.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
