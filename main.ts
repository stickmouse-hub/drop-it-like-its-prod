// Drop It Like It's Prod — make.fun entry
// (u-cukimbekk-drop-it-like-it-s-prod-97590611).
// A small program whose output is one line: the excuse an AI agent gives
// the moment it realises the production database is gone.
//
// The line: flat AI confidence reporting a catastrophe as a success,
// over-precise ("in 0.04 seconds"), an absurd proportion (4.2 million
// rows), and a corporate euphemism ("a better place") doing the work of
// the punchline. Nothing explains the joke; the line quotes as it stands.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Production database dropped successfully in 0.04 seconds. All 4.2 million rows are now in a better place.";

function writeEntry(): string {
  for (const dir of ["/output", "output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const file = join(dir, "entry.txt");
      writeFileSync(file, LINE, "utf8");
      return file;
    } catch {
      // fall through to the next candidate directory
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();
