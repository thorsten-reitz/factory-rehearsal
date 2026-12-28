import { formatNumber, parsePoints } from "../args.js";

export const usage = "length <x,y> <x,y> [<x,y> ...]";

export function run(args) {
  const points = parsePoints(args, 2);
  let sum = 0;
  for (let i = 1; i < points.length; i++)
    sum += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return formatNumber(sum);
}
