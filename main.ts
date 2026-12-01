// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// No network, no dependencies. Deterministic: two runs write identical bytes.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SPICY LIME NOODLES — ONE 85g PACK TOM YUM

Broth boost: 500ml water, pack seasoning and oil, 1 tbsp fish sauce, 1 tsp sugar, juice of half a lime, 1 tsp chilli crisp, 1 tsp sesame oil. Protein: 80g sliced chicken thigh. Vegetables: 60g sliced mushrooms, 40g shredded carrot. Egg: 1 large egg. Toppings: 2 spring onions, sliced, 1 tbsp crushed peanuts.

1. Boil 500ml water on high. Add mushrooms, carrot and chicken; simmer 3 min on medium.
2. Add noodles and seasoning; cook 2 min, stirring once.
3. Crack in the egg, cover, 1 min on low — white set, yolk runny.
4. Off heat, stir in fish sauce, sugar, lime juice, chilli crisp, sesame oil. Rest 1 min; top with onions and peanuts.

Variations: swap chicken for 80g prawns in step 2; or go veggie with 80g firm tofu, 20g extra mushrooms.
Tips: (1) never boil noodles past 2 min; they finish in the broth; (2) add lime and chilli crisp off heat so acid stays bright; (3) serve at once in a wide bowl; steam escapes, noodles never sit and swell.`;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECIPE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
