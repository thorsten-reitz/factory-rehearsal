import { parsePoints } from "../args.js";

export const usage = "is-closed <x,y> <x,y> [<x,y> ...]";

export function run(args) {
  const points = parsePoints(args, 2);
  const [startX, startY] = points[0];
  const [endX, endY] = points.at(-1);
  return startX === endX && startY === endY ? "yes" : "no";
}
