import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `3-Step Iced Matcha Latte (~286g)
1) Paste: sift 4g ceremonial matcha, add 15g water at 75°C, stir to a smooth paste—no clumps. Whisk in 25g more 75°C water until foamy; stir in 12g honey.
2) Layer: fill glass with 80g ice, pour 150g cold whole milk over ice.
3) Float matcha slowly over a spoon onto milk; stir once to drink.
Tip: 4g matcha : 150g milk = 1:37.5, vivid not milky; above 80°C turns bitter.`;

/* paste-first v2: shorter, numbered, foolproof layering */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text.length);
