// The fridge gets one line to complain about its owner, and it
// spends it on the hourly inspection ritual: the door opens,
// hope rises, and the same condiments take the blame.
//
// Output contract for the make.fun gate: /output/entry.txt holds
// exactly one line of UTF-8 text, 1-280 characters, identical on
// every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DESTINATION = "/output/entry.txt";
const MAX_CHARACTERS = 280;

// The complaint is staged as a tiny scene in three movements:
// the owner's repeated checking, the magical thinking behind
// it, and the fridge's verdict on who gets blamed.
const SCENE = {
  habit: "You check me six times an hour",
  hope: "hoping dinner has respawned",
  verdict:
    "then close the door on the same three condiments like they were supposed to cook",
};

function complaint(): string {
  return `${SCENE.habit} ${SCENE.hope}, ${SCENE.verdict}.`;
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
  // generic appliance gripe.
  if (!line.includes("condiments") || !line.includes("dinner")) {
    problems.push("missing the concrete dinner/condiments detail");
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
