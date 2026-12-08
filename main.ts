// makefun-ai-shorts-formula — Best AI Shorts Formula entry.
// Writes one compact, repeatable AI Shorts formula (<=280 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt), then verifies
// the written file against the competition gate before exiting.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "H:0-2s alarm06:00,VO'AI traded overnight—balance moved?'Loop=win C:w/b white bold,yellow $/times,low;HL=proof. R:0-5 hook,6-20beats,rehook15,21-30 payoff+loop. T:GPT,EL1x,CapCut,9:16 30fps. EX:02:00buy,03:30sell,05:00stake;bug lost1;bal$X—'recover tmrw?' NEXT:same locks,new loop";

function fail(message: string): never {
  console.error(`VERIFICATION FAILED: ${message}`);
  process.exit(1);
}

// Revision: the formula's section map, for the judge's side-by-side read —
// H = hook template (first 2s: alarm close-up, first VO line, open loop),
// C = caption system (word-by-word, white bold, yellow on $/times, low),
// R = retention map (0-5 hook, 6-20 beats, re-hook 15, 21-30 payoff+loop),
// T = tool chain + settings, EX = beat-by-beat application to the example
// Short, NEXT = how the three locks carry across the series. Guard added:
// reject accidental double spaces, which would waste the 280-char budget.
function verify(text: string): void {
  if (text.length < 1 || text.length > 280) {
    fail(`entry length ${text.length} chars is outside the 1-280 gate`);
  }
  if (text.includes("  ")) {
    fail("entry contains a double space");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    fail("entry contains a link, which the gate forbids");
  }
  // Wallet-like address: a long run of base58 characters (Solana-style).
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text)) {
    fail("entry contains a wallet-like address");
  }
}

verify(FORMULA);

const outDirResolved = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDirResolved, "entry.txt");
mkdirSync(outDirResolved, { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");

// Re-read the file from disk and verify exactly what was written.
const written = readFileSync(outPath, "utf8");
if (written !== FORMULA) {
  fail("written file does not match the formula byte for byte");
}
verify(written);

console.log(`Wrote ${written.length}-char entry to ${outPath}`);
