import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (metres, kilometres) =>
  assert.deepEqual(run("to-km", metres), { status: 0, stdout: kilometres + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("to-km", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js to-km <metres>\n" });

test("PROJ-1 AC-1: to-km converts metres to kilometres", () => prints("1500", "1.5"));
test("PROJ-1 AC-2: to-km converts a negative number", () => prints("-250", "-0.25"));
test("PROJ-1 AC-3: to-km converts zero", () => prints("0", "0"));

test("to-km rounds to 3 decimal places and never prints -0", () => {
  prints("1234.567", "1.235");
  prints("999999999", "999999.999");
  prints("-0.1", "0");
});

test("PROJ-1 EC-1: to-km refuses a missing number", () => refuses());
test("PROJ-1 EC-2: to-km refuses a second number", () => refuses("1", "2"));
test("PROJ-1 EC-3: to-km refuses text after the number", () => refuses("1.5km"));
