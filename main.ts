// Last Words at One Percent — the final line a phone battery says at 1%.
// Writes exactly one line of plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I warned you at 20, begged at 10, whispered at 5 — and you opened one more video. Enjoy the dark.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
