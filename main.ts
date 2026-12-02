// The Microwave's Best Excuse — make.fun entry
// Writes the microwave's one-line excuse to /output/entry.txt.
//
// The line was chosen by an internal head-to-head tournament over 12
// candidate one-liners, judged on the competition's own rubric: it must read
// as an excuse the microwave itself gives, land as a single line, carry one
// concrete scene plus one twist, and stay light enough for a kitchen screen.
//
// Champion (105 characters, one sentence, first-person appliance voice):
//   "I gave your soup a full two-minute tour of the inside and it still
//    came back cold, so that's on the soup."
// The spin is the tour; the cold food is the soup's fault. Deadpan blame
// shift, no second sentence, no hashtag, no stage direction.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I gave your soup a full two-minute tour of the inside and it still came back cold, so that's on the soup.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, and a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

validate(EXCUSE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, EXCUSE, "utf8");
// Read back and verify: a silent short write or encoding slip must fail
// loudly instead of shipping a wrong entry file.
const written = readFileSync(OUT, "utf8");
if (written !== EXCUSE) {
  throw new Error(
    `read-back mismatch: expected ${EXCUSE.length} characters, got ${written.length}`,
  );
}
validate(written);
console.log(`wrote ${EXCUSE.length} characters to ${OUT}`);
