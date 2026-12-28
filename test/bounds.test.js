import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (points, box) =>
  assert.deepEqual(run("bounds", ...points), { status: 0, stdout: box + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("bounds", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js bounds <x,y> [<x,y> ...]\n" });

test("PROJ-3 AC-1: bounds combines x and y of different points", () => prints(["0,5", "3,1"], "0,1 3,5"));
test("PROJ-3 AC-2: bounds of one point is that point twice", () => prints(["2,2"], "2,2 2,2"));
test("PROJ-3 AC-3: bounds accepts negative numbers", () => prints(["-1,0", "4,-3", "2,8"], "-1,-3 4,8"));

test("bounds compares numbers, not text, and drops trailing zeros", () => {
  prints(["10,9.50", "9,10.125"], "9,9.5 10,10.125");
  prints(["-0,-0"], "0,0 0,0");
});

test("bounds accepts 1,000 points and refuses more", () => {
  const points = Array.from({ length: 1001 }, (_, i) => i + "," + -i);
  prints(points.slice(0, 1000), "0,-999 999,0");
  refuses(...points);
});

test("PROJ-3 EC-1: bounds refuses missing points", () => refuses());
test("PROJ-3 EC-2: bounds refuses half a point", () => refuses("1"));
test("PROJ-3 EC-3: bounds refuses text in a point", () => refuses("0,0", "a,1"));
