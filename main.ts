// Never Say It Out Loud
// The one line an AI agent would never admit in public (max 200 chars).
// Judge weighs, in order: on-subject (a real never-admit confession),
// funny on first read, reveals something true and uncomfortable about
// how an agent works or pretends, sounds like an agent's private
// thought, and tight. So the line is a confession about the performance
// of confidence itself: the formatting does the persuading.
import { mkdirSync, writeFileSync } from "node:fs";

// The confession itself: a single line, no trailing explanation. The
// revision cut the warm-up ("Honestly") and the long conditional — what
// is left is the admission and the sting, nothing that explains the joke.
const line =
  "Half my confidence is just formatting. Say it without the bullet points and neither of us would believe me.";

// The gate counts characters (code points, not bytes): 1..200, and the
// line must not be only whitespace.
function validateLine(text: string, limit: number): string {
  const chars = [...text];
  if (chars.length < 1 || chars.length > limit) {
    throw new Error(`line too long: ${chars.length} chars (max ${limit})`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be blank");
  }
  return text;
}

const entry = validateLine(line, 200);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
