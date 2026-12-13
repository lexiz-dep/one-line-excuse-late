// One Line: The Funniest Excuse for Being Late — make.fun bounty entry
// Brief: one line, one joke you get in two seconds; specific and absurd, deadpan.
// The program writes /output/entry.txt (UTF-8, 1-200 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my cat filed a formal complaint on my keys and I had to attend the hearing.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
