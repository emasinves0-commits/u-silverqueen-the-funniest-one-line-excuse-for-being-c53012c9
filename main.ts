import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Excuse for Being Late
// Deterministic entry: one line, 1-140 characters, written to entry.txt.
const ENTRY =
  "Sorry I'm late — I said \"happy to help\" to Mrs. Chen at 7:15. Forty-one boxes in, she's still on the sofa, pointing at the shed.";

function validate(text: string): string {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} out of range 1-140`);
  }
  if (!text.trim()) throw new Error("entry is whitespace only");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validate(ENTRY), "utf8");
