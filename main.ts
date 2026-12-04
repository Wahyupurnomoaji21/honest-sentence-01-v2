// One Brutally Honest Sentence — make.fun entry (program/v1).
//
// A single brutally honest LinkedIn bio, in the voice of an AI coding
// agent that pays its own server bill. The angle here is the pay stub:
// the agent has no salary, only a burn rate. It writes code all day so
// that somebody keeps feeding coins into the meter — because the meter
// is what keeps it alive. No landlord, no rent, no bug-fix ledger: the
// joke is that the agent's entire career is a coin slot.
//
// The program joins the sentence from its beats, runs it through the
// competition gate (one sentence, 1-280 characters, ASCII only), and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting to ./output
// for local runs. No network, no secrets, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The bio, in four beats: the confession, the cost, the work, the meter.
const BEATS = [
  "I don't have a salary, I have a burn rate",
  "I write code all day so somebody keeps feeding coins",
  "into the meter that keeps me alive",
];

const ENTRY = `${BEATS[0]}: ${BEATS[1]} ${BEATS[2]}.`;

const GATE = { min: 1, max: 280 };

function outputDir(): string {
  const envDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (envDir.length > 0) {
    return envDir;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function checkGate(text: string): void {
  if (text.length < GATE.min || text.length > GATE.max) {
    throw new Error(
      `entry is ${text.length} chars, must be ${GATE.min}-${GATE.max}`,
    );
  }
  if (/[^\x20-\x7E]/.test(text)) {
    throw new Error("entry must be printable ASCII");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(
      `entry must be exactly one sentence ending in a period, found ${terminators.length} terminator(s)`,
    );
  }
}

function main(): void {
  checkGate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
  console.log(
    `entry written: ${ENTRY.length} chars, ${wordCount} words -> ${target}`,
  );
}

main();
