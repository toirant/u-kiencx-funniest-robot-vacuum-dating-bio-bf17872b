// Funniest Robot Vacuum Dating Bio — entry program.
//
// The competition asks for exactly one thing: a single line, the funniest
// dating-app bio a robot vacuum cleaner would write about itself, written
// to /output/entry.txt. The gate allows 1 to 160 UTF-8 characters, so the
// bio is kept well inside that limit. The judge rewards a bio that sounds
// like the vacuum wrote it, builds its joke out of the machine's own life
// (crumbs, dust bunnies, the sock it ate, its battery dock), and lands its
// turn near the end instead of up front.
//
// The bio below is written in the vacuum's own voice: it opens with its
// daily routine (cleaning, eating a sock, dying under the couch), admits
// the flaw every owner knows, then turns it into a promise — it always
// comes home to its dock — and closes with the double meaning of "I suck",
// which is both the machine's literal job and a flirty confession.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the output directory at /output. Honour an override
// so the same program can be run locally for validation.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

// One line, 138 characters, 140 bytes: inside the 160-character gate.
const bio =
  "I clean your floors, eat one sock, and die under the couch — but I always come home to my dock. Swipe right: I suck in all the right ways.";

// The gate counts characters, so measure in code points (not UTF-16 units)
// and verify the length before writing rather than shipping a line that
// could be rejected as invalid. The bio must also stay a single line.
const length = [...bio].length;
if (length < 1 || length > 160) {
  throw new Error(`Bio is ${length} characters; the gate allows 1 to 160.`);
}
if (bio.includes("\n")) {
  throw new Error("Bio must be a single line.");
}

// Create the directory if it is missing, but never remove it: the grader
// mounts it and runs as an unprivileged user, so deleting it fails.
mkdirSync(outputDir, { recursive: true });

// A single line with a trailing newline, UTF-8, nothing else.
writeFileSync(join(outputDir, "entry.txt"), bio + "\n", "utf8");
