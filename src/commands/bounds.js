import { formatPoint, parsePoints } from "../args.js";

export const usage = "bounds <x,y> [<x,y> ...]";

export function run(args) {
  const points = parsePoints(args, 1);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const min = [Math.min(...xs), Math.min(...ys)];
  const max = [Math.max(...xs), Math.max(...ys)];
  return formatPoint(min) + " " + formatPoint(max);
}
