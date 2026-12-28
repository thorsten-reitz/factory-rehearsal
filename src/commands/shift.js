import { formatPoint, parsePoints } from "../args.js";

export const usage = "shift <dx,dy> <x,y> [<x,y> ...]";

export function run(args) {
  const [[dx, dy], ...points] = parsePoints(args, 2);
  return points.map(([x, y]) => formatPoint([x + dx, y + dy])).join(" ");
}
