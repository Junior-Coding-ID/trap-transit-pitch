// Trap Transit — one-line game pitch.
// Reads the pitch from entry.txt next to this script and writes it
// verbatim to /output/entry.txt, where the grader reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Wrote ${text.length} characters to /output/entry.txt.`);
console.log("Done — the pitch is ready for the judge.");
