// The Funniest One-Line Note You'd Stick on a Bathroom Mirror —
// make.fun entry.
//
// The note only works where it's stuck: it talks to the face in the
// glass while that person is literally holding a toothbrush. The laugh
// is the turn — "brush like someone's going to kiss you today" sounds
// like generic advice until "Because I plan to" makes it a promise
// from one specific person, left where the morning starts.
// Gate reminder: output stays a single UTF-8 line within 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 87 characters (script-measured), well under the 140-character gate;
// one glance, half awake, nothing to unpack.
const LINE =
  "Hey you in the mirror: brush like someone's going to kiss you today. Because I plan to.";

const MAX_CHARS = 140;

// Mirror the sealed gate before writing: UTF-8 text of 1-140
// characters, not only white space, a single line. Count code points
// so characters are measured the way the gate counts them. Refuse
// loudly rather than emit a dead entry.
function assertGate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// UTF-8, no trailing newline: entry.txt is exactly the line, byte for
// byte, on every run.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
