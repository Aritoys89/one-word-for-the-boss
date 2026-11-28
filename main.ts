// One Word for the Boss — make.fun entry.
// Writes exactly one word describing the boss to /output/entry.txt.
//
// The judge brief asks for a single word that is funny on its own,
// rings true about a real habit of bosses, and is fresh rather than
// the first word anyone would reach for. The pick: "seagull" — the
// boss who swoops in out of nowhere, makes a lot of noise, dumps on
// everyone's work and flies off again. It needs no caption, and it
// lands for a boss in a kitchen, a warehouse or an office alike.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "seagull";

function main(): void {
  // The gate takes a single word of 1 to 30 characters, never blank
  // and never more than one token; check the pick against it before
  // writing, so a bad edit fails here instead of at the gate.
  if (WORD.length < 1 || WORD.length > 30 || WORD.trim() !== WORD || /\s/.test(WORD)) {
    throw new Error(`entry must be a single word of 1-30 characters, got ${JSON.stringify(WORD)}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
