import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, exactly one sentence, under 200 characters.
const joke =
  "I CC'd my manager on the email apologizing for CC'ing my manager.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, { encoding: "utf8" });

// Validation guard: entry must be under 200 characters and exactly one sentence.
if (joke.length >= 200) {
  throw new Error(
    `Entry too long: ${joke.length} characters (must be < 200).`,
  );
}
const periodCount = (joke.match(/\./g) ?? []).length;
if (periodCount !== 1) {
  throw new Error(
    `Entry must be exactly one sentence (found ${periodCount} periods).`,
  );
}
chmodSync("/output/entry.txt", 0o644);
