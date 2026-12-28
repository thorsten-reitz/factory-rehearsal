import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (points, length) =>
  assert.deepEqual(run("longest", ...points), { status: 0, stdout: length + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("longest", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js longest <x,y> <x,y> [<x,y> ...]\n" });

test("PROJ-6 AC-1: longest prints the longest segment", () => prints(["0,0", "3,4", "3,5"], "5"));
test("PROJ-6 AC-2: longest prints decimals", () => prints(["0,0", "0,1.5"], "1.5"));
test("PROJ-6 AC-3: longest of two equal points is 0", () => prints(["2,2", "2,2"], "0"));

test("longest finds the segment at any position and in any direction", () => {
  prints(["0,0", "1,0", "-2,-4", "-2,-3"], "5");
  prints(["3,5", "3,4", "0,0"], "5");
});

test("longest compares neighbouring points only", () => prints(["0,0", "2,0", "4,0", "6,0"], "2"));

test("longest rounds to 3 decimal places", () => prints(["0,0", "1,1"], "1.414"));

test("longest accepts 1,000 points and refuses more", () => {
  const points = Array.from({ length: 1001 }, (_, i) => i + ",0");
  prints(points.slice(0, 1000), "1");
  refuses(...points);
});

test("PROJ-6 EC-1: longest refuses missing points", () => refuses());
test("PROJ-6 EC-2: longest refuses a single point", () => refuses("0,0"));
test("PROJ-6 EC-3: longest refuses a point with three numbers", () => refuses("0,0", "1,1,1"));
