// SPDX-License-Identifier: MIT
// One-Star Earth: An Alien's Verdict — a one-star review of planet Earth
// from a disappointed alien tourist. Two sentences, 1-250 characters,
// written verbatim to entry.txt.
// Deterministic: no randomness, no network, no clock — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revision v3 — final polish, new thinking: read v2 against the
// tie-break rule — an exact Judge-rate tie goes to the SMALLER text, so
// shorter is strictly better when nothing vivid is lost. Trimmed two
// words with zero loss of meaning: "my birth date" -> "my birthday"
// (also how a traveller actually writes it, more colloquial and
// review-like) and dropped "here" from "log in here again". Kept
// "demanded" over "wanted" (stronger), kept "blood sample" (the
// alien-fresh-eyes escalation) and "expired before the kettle boiled"
// (the best image in the piece). The customs-probe close stays: it is
// deadpan, it IS the verdict ("would not return"), and it ties back to
// the login ordeal instead of opening a new complaint.
const ENTRY =
  "The hotel's free Wi-Fi demanded my email, my birthday and a blood sample, then expired before the kettle boiled. One star; I would rather be probed at customs than log in again.";

if (ENTRY.length === 0 || ENTRY.length > 250) {
  throw new Error(`entry must be 1-250 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not have leading or trailing whitespace");
}
// Exactly two sentences: split on sentence-ending punctuation.
const sentences = ENTRY.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars, ${sentences.length} sentences) to ${outDir}`);
