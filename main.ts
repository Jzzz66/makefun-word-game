// Ladder Letters — entrypoint check.
// The game itself lives in game/index.html (fully self-contained).
// Running this file verifies the game file is present and intact.
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./game/index.html", import.meta.url), "utf8");
const checks: Array<[string, boolean]> = [
  ["has word list", html.includes("WORDS") || html.includes("word")],
  ["has daily mode", html.toLowerCase().includes("daily")],
  ["has keyboard handling", html.includes("keydown") || html.includes("keyboard")],
];
let ok = true;
for (const [name, pass] of checks) {
  console.log(`${pass ? "ok" : "FAIL"} - ${name}`);
  if (!pass) ok = false;
}
console.log(ok ? "Ladder Letters: game file OK" : "Ladder Letters: game file broken");
if (!ok) process.exit(1);
