import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../support/run.js";

test("length adds the segments of a road", () => {
  assert.deepEqual(run("length", "0,0", "3,4"), { status: 0, stdout: "5\n", stderr: "" });
  assert.equal(run("length", "0,0", "3,4", "3,10.5").stdout, "11.5\n");
  assert.equal(run("length", "-1,-1", "-1,-1").stdout, "0\n");
});

test("length explains invalid input", () => {
  for (const args of [[], ["0,0"], ["0,0", "3"], ["0,0", "3,x"], ["0,0", "1,2,3"], ["0,0", "1e3,2"]])
    assert.deepEqual(run("length", ...args),
      { status: 2, stdout: "", stderr: "Usage: node cli.js length <x,y> <x,y> [<x,y> ...]\n" });
});

test("an unknown command shows the general usage", () => {
  for (const args of [[], ["nothing"], ["../args"]])
    assert.deepEqual(run(...args),
      { status: 2, stdout: "", stderr: "Usage: node cli.js <command> [arguments]\n" });
});
