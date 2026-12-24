import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Santa's backup reindeer is Kevin: medically unfit for the sleigh, but the only one who picks up on Christmas Eve.
const line =
  "Kevin. One antler, vertigo, allergic to pine — but he answers his phone on Christmas Eve.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
