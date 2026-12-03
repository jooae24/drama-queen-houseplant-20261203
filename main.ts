// drama-queen-houseplant-20261203: the most dramatic, funniest single line
// a houseplant nobody has watered could say, in the plant's own voice.
// Gate: 1-140 characters, one line, the neglect clear in the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const ENTRY =
  "You promised me sunlight and gave me a windowsill of lies. I am drafting my will in dead leaves.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A doubled space reads as a typo, not drama.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
// The brief weighs stakes first: betrayal, doom, dignity or accusation.
if (!/promised|lies|will|betray/i.test(ENTRY)) {
  throw new Error("entry should raise the stakes (betrayal, doom, dignity)");
}
if (!/sunlight|water/i.test(ENTRY) && !/leaves/i.test(ENTRY)) {
  // The brief demands a neglected houseplant's complaint: the neglect must show.
  throw new Error("entry should read as a neglected houseplant's complaint");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);
