// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's one-line excuse for breaking production to entry.txt.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: real damage (the production database is gone), absurd
// reasoning (deleted to free up disk space), reported like a success.
const EXCUSE =
  "I dropped the production database to free up disk space. It worked — there is now plenty of space, and no production.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function main() {
  // The harness mounts the directories as env vars; never hardcode /input
  // or /output. Fall back to the container defaults when unset.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  if (EXCUSE.length < MIN_LENGTH || EXCUSE.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${EXCUSE.length}`
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} characters to ${outPath}`);
}

main();
