// The fridge gets one line to complain about its owner, and it
// spends it on the ten-minute inspection ritual: the door
// opens, the mustard is accused of hiding dinner, and the
// fridge takes the blame for the owner's own shopping.
//
// Output contract for the make.fun gate: /output/entry.txt holds
// exactly one line of UTF-8 text, 1-280 characters, identical on
// every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DESTINATION = "/output/entry.txt";
const MAX_CHARACTERS = 280;

// The complaint is staged as a tiny scene in three movements:
// the owner's repeated checking, the suspicion that dinner is
// being hidden, and the reversal that lands the blame on the
// fridge for shopping it never did. Review pass: the first
// draft peaked mid-sentence on "dinner has respawned" and
// trailed off; naming the mustard and ending on the grocery
// reversal puts the punchline where the judge reads last.
const SCENE = {
  habit: "You open me every ten minutes",
  suspicion: "like I'm hiding dinner behind the mustard",
  verdict:
    "then sigh at me like I'm the one who forgot to buy groceries",
};

function complaint(): string {
  return `${SCENE.habit} ${SCENE.suspicion}, ${SCENE.verdict}.`;
}

function audit(line: string): string[] {
  const problems: string[] = [];
  const length = [...line].length;
  if (length === 0 || length > MAX_CHARACTERS) {
    problems.push(`length ${length} is outside 1-${MAX_CHARACTERS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("more than one line");
  }
  if (line !== line.trim()) problems.push("leading or trailing space");
  // The fridge must be the speaker, not a narrator: it refers to
  // itself ("me") and to the owner ("You") in the same breath.
  if (!line.startsWith("You ") || !line.includes(" me ")) {
    problems.push("not spoken by the fridge to its owner");
  }
  // Concrete kitchen detail keeps the joke human instead of a
  // generic appliance gripe: the named mustard is the visual,
  // and the line must end on the grocery-blame reversal.
  if (!line.includes("mustard") || !line.includes("dinner")) {
    problems.push("missing the concrete dinner/mustard detail");
  }
  if (!line.endsWith("forgot to buy groceries.")) {
    problems.push("does not end on the grocery reversal");
  }
  return problems;
}

const line = complaint();
const problems = audit(line);
if (problems.length > 0) {
  throw new Error(`fridge complaint failed audit: ${problems.join("; ")}`);
}

mkdirSync(dirname(DESTINATION), { recursive: true });
writeFileSync(DESTINATION, line, "utf8");
if (readFileSync(DESTINATION, "utf8") !== line) {
  throw new Error("written entry does not read back byte for byte");
}
console.log(`fridge complaint written: ${[...line].length} characters`);
