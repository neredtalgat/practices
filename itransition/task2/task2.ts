import * as fs from "fs";
import * as path from "path";
import pkg from "js-sha3";
const { sha3_256 } = pkg;

const [, , folder, email] = process.argv;

if (!folder || !email) {
  console.error(
    "Usage: npx ts-node solve_task2.ts <path_to_task2_folder> <your@email.com>"
  );
  process.exit(1);
}

const normalizedEmail = email.toLowerCase();

// Step 1: collect exactly 256 files
const files = fs
  .readdirSync(folder)
  .filter((f) => fs.statSync(path.join(folder, f)).isFile())
  .sort()
  .map((f) => path.join(folder, f));

console.log(`Found ${files.length} files`);
if (files.length !== 256) {
  console.warn("WARNING: expected exactly 256 files!");
}

// Step 2: compute SHA3-256 for each file individually (binary read)
const hashes: string[] = files.map((fp) => {
  const bytes = fs.readFileSync(fp); // Buffer — no encoding, purely binary
  const hash = sha3_256(bytes);
  console.log(`  ${path.basename(fp)} -> ${hash}`);
  return hash;
});

// Sort key: product of (hexDigitValue + 1) for all 64 hex chars
function sortKey(hex: string): bigint {
  return hex
    .split("")
    .reduce((acc, ch) => acc * BigInt(parseInt(ch, 16) + 1), 1n);
}

// Verify with example from task description
const example = "63a6ba9e5de66b11ad6c6d3d1b39a5456f65f918fde6250565e365d89a5196c6";
console.log(`\nExample key: ${sortKey(example)}`);
console.log(`Expected:    71365623100112242680609229940949951316513259520000000000`);

// Step 3: sort hashes by product key ascending
hashes.sort((a, b) => {
  const ka = sortKey(a);
  const kb = sortKey(b);
  return ka < kb ? -1 : ka > kb ? 1 : 0;
});

// Step 4: concatenate without separator
const concatenated = hashes.join(""); // join("") — no separator!

// Step 5: append email
const finalString = concatenated + normalizedEmail;
console.log(`\nLast 60 chars: ...${finalString.slice(-60)}`);

// Step 6: SHA3-256 of the final string
// js-sha3 accepts string as UTF-8 by default
const result = sha3_256(finalString);

console.log(`\n=== FINAL ANSWER ===`);
console.log(result);
console.log(`\nCommand to submit:`);
console.log(`!task2 ${normalizedEmail} ${result}`);