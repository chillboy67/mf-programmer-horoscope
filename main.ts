import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Programmer Horoscope: a horoscope for a
// programmer, second person, forecast framing, under 159 characters.
// The sting is the reviewer with "one small nit" rewriting the
// whole function, and the stars still say deploy on Friday.
const entry =
  "Scorpio: the reviewer who 'just has one small nit' will rewrite your whole function this week. Deploy Friday anyway — the stars say your rollback is ready.";

// No trailing newline: the gate counts every character, and the
// horoscope has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
