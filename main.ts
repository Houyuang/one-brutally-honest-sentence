// main.ts — prints this entry's sentence exactly as stored on disk.
//
// The whole job of this runner is fidelity: read entry.txt as raw
// bytes and hand those same bytes to stdout. No trimming, no extra
// newline, no reformatting — what is in the file is what you get.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor the lookup to this file's own location rather than the
// caller's working directory, so the runner works from anywhere.
const here = dirname(fileURLToPath(import.meta.url));
const entryFile = join(here, "entry.txt");

// Load the entry as a Buffer (not a decoded string) so encoding or
// newline handling can never alter a single byte on the way out.
let payload: Buffer;
try {
  payload = readFileSync(entryFile);
} catch (cause) {
  // Failure path: explain on stderr, keep stdout clean, exit nonzero.
  const reason = cause instanceof Error ? cause.message : String(cause);
  process.stderr.write(`main.ts: failed to read entry.txt — ${reason}\n`);
  process.exit(1);
}

// Emit the payload untouched: no trim, no appended newline.
process.stdout.write(payload);
