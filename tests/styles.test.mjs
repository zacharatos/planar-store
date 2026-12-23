import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// The ps- prefix is Planar Soundboard's. The shop screen used it too, unscoped, and its rules restyled the
// Soundboard's panel (.ps-main, .ps-chip, .ps-tabs, .ps-grid …). The shop's own prefix is pshop-.
test("no ps- class, variable or animation in the module", () => {
  for (const file of ["styles/store.css", "scripts/shop.mjs", "scripts/console.mjs"])
    assert.deepEqual(read(file).match(/(?<![A-Za-z0-9_])ps-[A-Za-z$]\S*/g) ?? [], [], file);
});

test("every rule carries one of the module's own class prefixes", () => {
  const css = read("styles/store.css").replace(/\/\*[\s\S]*?\*\//g, "").replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");
  const loose = [...css.matchAll(/([^{}]+)\{[^{}]*\}/g)].flatMap(m => m[1].split(/,(?![^(]*\))/)).map(s => s.trim())
    .filter(s => s && !/\.(pshop-|pst-|planar-store)/.test(s));
  assert.deepEqual(loose, []);
});
