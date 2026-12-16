import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "Sorry I'm late — I said \"happy to help\" to Mrs. Chen at 7:15. Forty-one boxes in, she's still on the sofa, pointing at the shed.";
const MIN_ENTRY_LENGTH = 1;
const MAX_ENTRY_LENGTH = 140;

function validateEntry(candidate: string): string {
  if (candidate.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (candidate.length < MIN_ENTRY_LENGTH || candidate.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_ENTRY_LENGTH}-${MAX_ENTRY_LENGTH} characters; got ${candidate.length}.`,
    );
  }
  return candidate;
}

const text = validateEntry(ENTRY_TEXT);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
