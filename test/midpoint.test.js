import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

const prints = (from, to, middle) =>
  assert.deepEqual(run("midpoint", from, to), { status: 0, stdout: middle + "\n", stderr: "" });
const refuses = (...args) =>
  assert.deepEqual(run("midpoint", ...args),
    { status: 2, stdout: "", stderr: "Usage: node cli.js midpoint <x,y> <x,y>\n" });

test("PROJ-2 AC-1: midpoint prints the point halfway between two points", () => prints("0,0", "4,2", "2,1"));
test("PROJ-2 AC-2: midpoint prints decimals", () => prints("0,0", "1,1", "0.5,0.5"));
test("PROJ-2 AC-3: midpoint handles negative coordinates", () => prints("-2,0", "2,0", "0,0"));

test("midpoint rounds to 3 decimal places and never prints -0", () => {
  prints("0,0", "0.001,0.003", "0.001,0.002");
  prints("-0,-0", "-0,-0", "0,0");
  prints("999999999,-999999999", "999999999,-999999999", "999999999,-999999999");
});

test("PROJ-2 EC-1: midpoint refuses a single point", () => refuses("0,0"));
test("PROJ-2 EC-2: midpoint refuses a third point", () => refuses("0,0", "1,1", "2,2"));
test("PROJ-2 EC-3: midpoint refuses an incomplete point", () => refuses("0,0", "1"));
