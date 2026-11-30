import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Skipping the gym today — my dog hid my only pair of trainers and now he's guarding them like they're his pension plan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
