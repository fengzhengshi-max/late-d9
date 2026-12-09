// Late Again: The One-Line Excuse-Off
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Traffic was fine - my bed held me hostage and released me one snooze at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
