import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "The electric kettle, a lidded jug that boiled tap water in under three minutes and switched itself off with a click, was kept beside the sink and descaled with vinegar whenever its element furred white with limescale.";

// Guard the gate: one line, 1–280 characters, ending with a period.
const line = SENTENCE.trim();
if (!line || line.length > 280 || line.includes("\n") || !line.endsWith(".")) {
  throw new Error(`entry sentence fails the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
