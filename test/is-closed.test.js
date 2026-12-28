import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (points, answer) =>
  assert.deepEqual(run("is-closed", ...points), { status: 0, stdout: answer + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("is-closed", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js is-closed <x,y> <x,y> [<x,y> ...]\n" });

test("PROJ-5 AC-1: a road that ends where it starts is closed", () => prints(["0,0", "1,1", "0,0"], "yes"));
test("PROJ-5 AC-2: a road that ends elsewhere is not closed", () => prints(["0,0", "1,1"], "no"));
test("PROJ-5 AC-3: is-closed ignores trailing zeros", () => prints(["1.0,2", "5,5", "1,2.00"], "yes"));

test("is-closed needs both coordinates to be equal", () => {
  prints(["0,0", "1,1", "0,1"], "no");
  prints(["0,0", "1,1", "1,0"], "no");
  prints(["1,2", "2,1"], "no");
});

test("is-closed has no tolerance", () => prints(["0,0", "1,1", "0,0.001"], "no"));
test("is-closed treats -0 as 0", () => prints(["-0,0", "1,1", "0,-0.0"], "yes"));
test("is-closed accepts two equal points", () => prints(["-1.5,2", "-1.5,2"], "yes"));

test("is-closed accepts 1,000 points and refuses more", () => {
  const points = Array.from({ length: 999 }, (_, i) => i + "," + i);
  prints([...points, "0,0"], "yes");
  refuses(...points, "0,0", "0,0");
});

test("PROJ-5 EC-1: is-closed refuses missing points", () => refuses());
test("PROJ-5 EC-2: is-closed refuses a single point", () => refuses("0,0"));
test("PROJ-5 EC-3: is-closed refuses a malformed point", () => refuses("0,0", "1;1"));
