import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tuesday 29 February 2028, 9:40 a.m. — you open wide at the dentist's, the hygienist leans in, smells of mint, and says she's skipping the fluoride because the world ends at lunch.";

const byteLength = Buffer.byteLength(ENTRY, "utf8");
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1–200 characters, got ${ENTRY.length}`);
}
if (byteLength < 1 || byteLength > 200) {
  throw new Error(`entry must be 1–200 UTF-8 bytes, got ${byteLength}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars, ${byteLength} bytes)`);
