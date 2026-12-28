import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (args, points) =>
  assert.deepEqual(run("shift", ...args), { status: 0, stdout: points + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("shift", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js shift <dx,dy> <x,y> [<x,y> ...]\n" });

test("PROJ-7 AC-1: shift adds the offset to every point", () => prints(["1,2", "0,0", "3,3"], "1,2 4,5"));
test("PROJ-7 AC-2: shift accepts a negative offset", () => prints(["-1,0", "1,1"], "0,1"));
test("PROJ-7 AC-3: shift adds decimals", () => prints(["0.5,0.5", "1,1"], "1.5,1.5"));

test("shift keeps the order and repeated points", () => prints(["1,0", "5,5", "0,0", "5,5"], "6,5 1,0 6,5"));

test("shift prints no calculation residue and no negative zero", () => {
  prints(["0.1,-0.3", "0.2,0.1"], "0.3,-0.2");
  prints(["-0,-0", "-0,-0"], "0,0");
});

test("shift accepts 1,000 arguments including the offset and refuses more", () => {
  const points = Array.from({ length: 1000 }, (_, i) => i + ",0");
  prints(["0,1", ...points.slice(0, 999)], points.slice(0, 999).map(point => point.replace(",0", ",1")).join(" "));
  refuses("0,1", ...points);
});

test("PROJ-7 EC-1: shift refuses missing arguments", () => refuses());
test("PROJ-7 EC-2: shift refuses an offset without a point", () => refuses("1,1"));
test("PROJ-7 EC-3: shift refuses an offset with one number", () => refuses("1", "0,0"));
