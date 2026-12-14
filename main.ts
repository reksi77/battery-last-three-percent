// The battery gets one sentence. It spends it the way its owner spent it:
// on priorities. Seventeen words, no appeal process.
import { mkdirSync, writeFileSync } from "node:fs";

const verdict =
  "I'm at 3%, but sure—spend me protecting the Spanish streak you use to order tacos in English.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict + "\n", "utf8");
