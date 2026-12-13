import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BASE_SERVINGS, scaleAmount } from "../src/calc.js";
import { formatAmount, formatLine } from "../src/formatting.js";
import recipe from "../src/recipes.js";

test("Keep the base recipe and scale up or down", () => {
  assert.equal(BASE_SERVINGS, 4);
  assert.equal(scaleAmount(2, 4), 2);
  assert.equal(scaleAmount(2, 8), 4);
  assert.equal(scaleAmount(2, 1), 0.5);
  assert.equal(scaleAmount(0, 4), 0);
});

test("Reject invalid serving counts and ingredient amounts", () => {
  for (const servings of [0, -1, NaN, Infinity, "4"]) {
    assert.throws(() => scaleAmount(2, servings), /at least one serving/);
  }
  assert.throws(() => scaleAmount(-1, 4), /Ingredient amount/);
  assert.throws(() => scaleAmount(2, Number.MAX_VALUE), /smaller number/);
});

test("Format whole, decimal, and unitless quantities", () => {
  assert.equal(formatAmount(3), "3");
  assert.equal(formatAmount(0.75), "0.75");
  assert.equal(formatLine(recipe[0], 8), "4 cups flour");
  assert.equal(formatLine(recipe[3], 8), "6 eggs");
  assert.equal(formatLine(recipe[1], 1), "0.19 cups sugar");
  assert.equal(recipe[0].amount, 2);
});

test("Calculation and formatting modules have no page code", () => {
  for (const name of ["calc", "formatting"]) {
    const source = readFileSync(new URL(`../src/${name}.js`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /document|querySelector/);
  }
});
