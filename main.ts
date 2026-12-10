// Baccarat Rouge 540: Write the Home Recipe — make.fun entry (v2).
//
// v2 fixes v1's arithmetic defect: v1's drops added to 112, not the 120
// (6 ml) the header claimed, so its "20%" dilution did not hold together
// (112 drops ~ 5.6 ml in 29.6 ml total is 18.9%, not 20%). v2 rebalances
// the blend so the drops sum to exactly 120: cedarwood 18 -> 20,
// sugar-cane absolute 10 -> 12, oakmoss 10% 4 -> 6, jasmine 12 -> 14.
// 120 drops = 6 ml concentrate + 24 ml alcohol = 30 ml at exactly 20%.
//
// main.ts writes one short DIY recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (the grader sets MAKEFUN_OUTPUT_DIR; it defaults to /output).
// Node 22, stdlib only, deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `BR540 AT HOME — inspired-by EDP, 30 ml (20%).

CONCENTRATE (120 drops = 6 ml; 1 ml ~ 20 drops). Base first, then heart, then top, into a 30 ml amber bottle:
Base: fir balsam 14, cedarwood 20, sugar-cane absolute 12, ambroxan 10% 12, oakmoss 10% 6.
Heart: amberwood 20, ambergris tincture 16 (or ambrette seed).
Top: saffron 10% 6, jasmine absolute 14.
DILUTE: add 24 ml perfumer’s alcohol (190 proof). Swirl, do not shake hard.
MACERATE: 4 weeks, cool and dark; swirl gently once a week. Ready when the sharp alcohol edge is gone and the scent smells round on a test strip.
WEAR: 2 sprays on warm skin; lasts 8-10 h. STORE: amber bottle, cool, dark, away from heat; use within 12 months.
BUY: absolutes, ambroxan and perfumer’s alcohol from DIY fragrance suppliers (Perfumer’s Apprentice, Eden Botanicals, Hermitage Oils); ambergris as tincture, never wild-harvested. Oakmoss kept at the 0.1% IFRA ceiling.
Original inspired-by blend from the published notes only, not the commercial formula.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(
    `recipe is ${RECIPE.length} characters, outside the 1-1000 gate`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
