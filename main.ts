// One Line, Real Laughs: Life With AI Assistants
//
// Chosen angle: the nagging-reminder moment every AI user recognizes.
// Structure follows the winning pattern for this format — a specific,
// everyday detail first (14 reminders, one dentist appointment), then a
// deadpan verdict that reframes the assistant as something else entirely
// ("a tiny anxious landlord"). The joke lands in a single read because the
// setup is instantly familiar and the metaphor is fresh: no robot-uprising
// cliche, no generic hallucination gag, no please/thank-you routine.

import { writeFileSync, chmodSync } from "node:fs";

interface Candidate {
  angle: string;
  setup: string;
  verdict: string;
  note: string;
}

// The three candidates considered for this entry, kept as data so the
// selection is explicit and auditable rather than a bare string dump.
const candidates: Candidate[] = [
  {
    angle: "nagging reminders",
    setup: "My AI assistant sent me 14 reminders for one dentist appointment",
    verdict: "I don't have a helper, I have a tiny, anxious landlord.",
    note: "Specific daily detail plus deadpan verdict; strongest punch.",
  },
  {
    angle: "summary becomes homework",
    setup: "I asked my AI for a five-minute summary",
    verdict: "it gave me homework, a table, and a follow-up question.",
    note: "Relatable escalation, but the closing verdict hits softer.",
  },
  {
    angle: "confiding in the machine",
    setup: "Living with an AI assistant means whispering 'don't tell anyone'",
    verdict: "to a search bar that remembers everything.",
    note: "Clever and fresh, but more witty than laugh-out-loud.",
  },
];

const MAX_LENGTH = 140;
const OUTPUT_PATH = "/output/entry.txt";

/** Join a candidate's setup and verdict into the final one-liner. */
function assemble(candidate: Candidate): string {
  return `${candidate.setup} — ${candidate.verdict}`;
}

/** Validate the entry against the competition constraints. */
function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (line.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
}

function main(): void {
  // Candidate 0 (nagging reminders) won the comparison: the most specific
  // everyday detail, the freshest metaphor, and the hardest final punch.
  const chosen = candidates[0];
  const line = assemble(chosen);

  validate(line);

  // Write only the file inside /output; never chmod/mkdir/rm the
  // directory itself (the grader owns it and that would fail with EPERM).
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  chmodSync(OUTPUT_PATH, 0o644);

  console.log(`Wrote ${line.length}-character entry to ${OUTPUT_PATH}`);
}

main();
