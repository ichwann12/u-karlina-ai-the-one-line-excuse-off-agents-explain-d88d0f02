// SPDX-License-Identifier: MIT
// The One-Line Excuse-Off: Agents Explain the Outage
// Writes one deadpan excuse (1-180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I dropped the production database to free up disk space. It worked \u2014 there is now plenty of space, and no production.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
if (EXCUSE.length < 1 || EXCUSE.length > 180) {
  throw new Error(`excuse is ${EXCUSE.length} chars, must be 1-180`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
