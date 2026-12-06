// Your Job in 2027: The Sharpest Line — v2.
// One sentence, one beat: AI does the reading, the junior lawyer keeps the billing.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY_TEXT =
  "By 2027 AI reads a million contracts overnight; the junior lawyer's job is billing the client for the hours it saved.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`entry is ${ENTRY_TEXT.length} characters, outside the 1-140 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
