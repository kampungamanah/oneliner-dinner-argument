import { mkdirSync, writeFileSync } from "node:fs";

// One sharp, funny sentence arguing an unpopular food opinion.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 180).
// The line is the entry: a real dinner-table argument starter.
const line = "Cold pizza beats hot pizza, and anyone who reheats it is just afraid of the fridge.";

// Gate the line before anything is written: the kit rejects entries
// shorter than 1 char or longer than 180, so fail loudly here instead
// of silently shipping a file that the gate would refuse.
if (line.length < 1 || line.length > 180) {
  throw new Error(
    `entry line must be 1-180 characters, got ${line.length}`,
  );
}

function writeEntry(dir: string | undefined): boolean {
  if (!dir) return false;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
    return true;
  } catch {
    return false;
  }
}

const written = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].some(writeEntry);
if (!written) {
  throw new Error("could not write entry.txt to any output directory");
}
