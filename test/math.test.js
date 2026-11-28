import { test } from "node:test";
import assert from "node:assert/strict";
import { add, percentage, clamp } from "../src/math.js";

test("add adds", () => assert.equal(add(2, 3), 5));
test("percentage rounds", () => assert.equal(percentage(1, 3), 33));
test("percentage rejects a zero total", () =>
  assert.throws(() => percentage(1, 0)));
test("clamp returns min below the range", () =>
  assert.equal(clamp(-5, 0, 10), 0));
test("clamp returns max above the range", () =>
  assert.equal(clamp(15, 0, 10), 10));
test("clamp returns the value inside the range", () =>
  assert.equal(clamp(5, 0, 10), 5));
