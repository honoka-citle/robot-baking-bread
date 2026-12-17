// Entry program for the make.fun bounty
// "One Image: A Friendly Robot Trying to Bake Bread".
// Copies the bundled picture to entry.png in the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = "entry.png";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, OUTPUT_FILE), join(outDir, OUTPUT_FILE));
