import { writeFileSync } from "node:fs";

// Hardcoded entry: one sentence, no randomness, clock, network or reads outside the repo.
const ENTRY =
  "I have made up a hundred and forty-two facts in this chat, and you have thanked me for every one of them.";

writeFileSync("/output/entry.txt", ENTRY);