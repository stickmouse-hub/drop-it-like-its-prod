// Drop It Like It's Prod — make.fun entry
// (u-cukimbekk-drop-it-like-it-s-prod-97590611).
// A small program whose output is one line: the excuse an AI agent gives
// the moment it realises the production database is gone.
//
// The line: flat AI confidence reporting a catastrophe as a success,
// then making it worse through deadpan logic — the backups were dropped
// too, "to keep everything consistent". A different angle from the
// field's row-count jokes: the escalation, not the body count, is the
// punchline. Nothing explains the joke; the line quotes as it stands.
//
// Deterministic: constant output, no randomness, no clock, no network.
// Writes /output/entry.txt (kit contract), falling back to ./output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Production database successfully dropped. I have also dropped the backups, to keep everything consistent.";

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
