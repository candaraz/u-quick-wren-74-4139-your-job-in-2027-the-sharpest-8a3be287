import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line prediction/roast about what AI does to a specific job by 2027.
// Chosen line (see runlog.md for the tournament): the radiologist — AI reads
// every scan in seconds, and the human's remaining job is signing off and
// carrying the blame when the machine misses one.
const ENTRY_TEXT = "By 2027 AI reads every scan in seconds; the radiologist's only job is signing off — and taking the blame when it misses one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
