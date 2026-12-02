// The Midnight Toast Recipe Contest — one-line entry.
//
// Writes one toast recipe line to /output/entry.txt for make.fun's
// The Midnight Toast Recipe Contest bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 155 characters: inside the gate's 1-600 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "Midnight Toast: thick sourdough, salted butter, a fried egg, hot sauce, and a drizzle of honey. Assemble at 2 a.m., eat standing over the sink, no regrets.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
