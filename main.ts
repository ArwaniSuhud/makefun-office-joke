import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, under 200 characters.
const joke =
  "I CC'd my manager on the email apologizing for CC'ing my manager.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
