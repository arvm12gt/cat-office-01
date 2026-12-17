import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Out of office: Marcus left me, Biscuit, in charge; I've spent the quarterly budget on 300 feather wands, fired the vacuum, and declared the office sofa a sovereign nation.";

// The gate accepts 1-200 characters on one line; fail loudly rather than
// hand the judge an invalid entry if the line is ever edited past the cap.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be 1-200 chars, one line; got ${line.length}`);
}

const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
