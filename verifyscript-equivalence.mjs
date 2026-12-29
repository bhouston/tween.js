import assert from "node:assert/strict";
import { resolve } from "node:path";

if (!process.argv[2]) throw new Error("Pass the path to an unmodified checkout of this study's base revision.");
let seed = 47231;
const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2 ** 32);
let comparisons = 0;
function compare(a, b, ...args) {
  assert.deepStrictEqual(a(...args), b(...args));
  comparisons++;
}

// Load TypeScript with type assertions and no module dependencies.
import { stripTypeScriptTypes } from "node:module";
import { readFileSync } from "node:fs";
async function load(file) {
  const source = stripTypeScriptTypes(readFileSync(file, "utf8").replaceAll("(<EasingFunctionGroup>{", "({"));
  return (await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"))).default;
}
const before = await load(resolve(process.argv[2], "src/Easing.ts"));
const after = await load(new URL("./src/Easing.ts", import.meta.url));
const linear = (await load(resolve(process.argv[2], "src/Interpolation.ts"))).Utils.Linear;
const next = (await load(new URL("./src/Interpolation.ts", import.meta.url))).Utils.Linear;
const times = [0, -0, 0.5, 1, 1 - Number.EPSILON, 1 + Number.EPSILON, NaN, Infinity, -Infinity, ...Array.from({length: 2048}, () => random() * 3 - 1)];
for (const t of times) {
  compare(linear, next, 2 ** 55, 1, t);
  for (const [family, functions] of Object.entries(before)) {
    for (const key of Object.keys(functions)) compare(functions[key], after[family][key], t);
  }
  for (const power of [-1, 0, 0.2, 1, 2.5, 20000]) {
    const a = before.generatePow(power);
    const b = after.generatePow(power);
    for (const key of Object.keys(a)) compare(a[key], b[key], t);
  }
}
console.log(comparisons, "matching results");
