import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of terrible advice a smart fridge gives its owner:
// eat the dodgy leftovers at 2:47 a.m., blame the crisper drawer —
// while the fridge has already snitched to the doctor, who wants the evidence.
const ENTRY =
  "Eat the leftovers at 2:47 a.m. and blame the crisper drawer \u2014 I\u2019ve already emailed your doctor the photo, and he replied \u2018bring the leftovers\u2019.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the artifact is exactly the entry line, nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
