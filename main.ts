import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, funny sentence arguing an unpopular food opinion.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 180).
// The line is the entry: a real dinner-table argument starter.
const line = "Cold pizza beats hot pizza, and anyone who reheats it is just afraid of the fridge.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}
