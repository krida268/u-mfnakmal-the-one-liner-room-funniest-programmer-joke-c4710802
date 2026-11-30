// The One-Liner Room: Funniest Programmer Joke
// Writes a single-line programmer joke to /output/entry.txt (1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I fixed the bug by deleting the feature \u2014 the tests pass, the users are furious, and my manager calls it a refactor.";

// Gate: the entry must be a single line of 1-140 UTF-8 characters.
function validateJoke(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140 || text.includes("\n")) {
    throw new Error(`joke must be one line of 1-140 chars, got ${chars}`);
  }
}

validateJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
