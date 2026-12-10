import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My phone at 1% lasts longer than my motivation on Monday, but still dies right before the OTP arrives.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
