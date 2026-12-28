import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (points, reversed) =>
  assert.deepEqual(run("reverse", ...points), { status: 0, stdout: reversed + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("reverse", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js reverse <x,y> [<x,y> ...]\n" });

test("PROJ-4 AC-1: reverse prints the points in the opposite order", () =>
  prints(["0,0", "1,2", "3,4"], "3,4 1,2 0,0"));
test("PROJ-4 AC-2: reverse of one point is that point", () => prints(["5,6"], "5,6"));
test("PROJ-4 AC-3: reverse drops trailing zeros", () => prints(["1.50,0", "2,2"], "2,2 1.5,0"));

test("reverse keeps negative numbers and repeated points", () =>
  prints(["-1,0.125", "4,-3", "4,-3", "-0,-0"], "0,0 4,-3 4,-3 -1,0.125"));

test("reverse accepts 1,000 points and refuses more", () => {
  const points = Array.from({ length: 1001 }, (_, i) => i + "," + i);
  prints(points.slice(0, 1000), points.slice(0, 1000).reverse().join(" "));
  refuses(...points);
});

test("PROJ-4 EC-1: reverse refuses missing points", () => refuses());
test("PROJ-4 EC-2: reverse refuses half a point", () => refuses("0,0", "1"));
test("PROJ-4 EC-3: reverse refuses text in a point", () => refuses("x,y"));
