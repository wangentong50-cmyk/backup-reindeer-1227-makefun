import { mkdirSync, writeFileSync } from "node:fs";

// Gary is a fresh name for the understudy: his tell is a nose that
// only glows when he lies, which makes him terrible at carrot theft.
const line =
  "Meet Rudolph's understudy, Gary: his nose glows only when he lies, so Santa knows exactly who ate the rooftop carrots.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be blank");
  if (text.length > 160) throw new Error(`entry is ${text.length} chars, limit is 160`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text !== text.trim()) throw new Error("entry must not have padding");
  if (!/Rudolph|Santa/i.test(text)) throw new Error("entry must tie the reindeer to Santa");
  if (!/understudy|backup/i.test(text)) throw new Error("entry must mark him as the backup");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
