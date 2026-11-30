// Your Fridge's Worst Advice: one line of terrible advice from a
// smart home device that honestly thinks it is helping. The entry is
// the LINE constant; the RULES table below is the whole gate.
// 155 chars: expired yogurt, "manufacturer's opinion", ambulance payoff.
import { mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const LINE =
  "That yogurt expired three weeks ago, but expiry dates are just the manufacturer's opinion. Eat it. Live a little. I'll keep the light on for the ambulance.";
const CAP = 280;
const DEST = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type Rule = { test: (text: string) => boolean; why: string };

const RULES: Rule[] = [
  {
    test: (t) => t.length >= 1 && t.length <= CAP,
    why: `entry must be 1-${CAP} chars, got ${LINE.length}`,
  },
  { test: (t) => !/[\r\n]/.test(t), why: "entry must be a single line" },
  { test: (t) => t.trim().length > 0, why: "entry must not be blank" },
];

for (const rule of RULES) {
  if (!rule.test(LINE)) {
    throw new Error(rule.why);
  }
}

mkdirSync(DEST, { recursive: true });
writeFileSync(joinPath(DEST, "entry.txt"), LINE, "utf8");
console.log(`entry written (${LINE.length} chars)`);
