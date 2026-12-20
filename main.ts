import { mkdirSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_LENGTH = 153;
const GATE = { min: 1, max: 200 } as const;

const lines: readonly string[] = [
  "I didn't forget your birthday, I remembered it so hard last month that my brain filed it under 'already celebrated' and bought you this cake as evidence.",
];

function validate(candidate: string): string {
  const checks: Array<[boolean, string]> = [
    [candidate === candidate.trim(), "entry must already be trimmed"],
    [candidate.length >= GATE.min, "entry is below the 1-character gate"],
    [candidate.length <= GATE.max, "entry exceeds the 200-character gate"],
    [
      candidate.length === EXPECTED_LENGTH,
      `entry must be ${EXPECTED_LENGTH} characters, got ${candidate.length}`,
    ],
    [!candidate.includes("\n"), "entry must be a single line"],
    [!candidate.includes("\r"), "entry must not contain carriage returns"],
  ];

  for (const [passed, message] of checks) {
    if (!passed) throw new Error(message);
  }
  return candidate;
}

function main(): void {
  const scriptName = basename(fileURLToPath(import.meta.url));
  if (scriptName.length === 0) throw new Error("cannot resolve script path");

  const entry = validate(lines.join(""));
  const directory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const destination = `${directory}/entry.txt`;

  mkdirSync(directory, { recursive: true });
  writeFileSync(destination, entry, { encoding: "utf8" });
}

main();
