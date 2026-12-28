import { formatNumber, parsePoints } from "../args.js";

export const usage = "longest <x,y> <x,y> [<x,y> ...]";

export function run(args) {
  const points = parsePoints(args, 2);
  let longest = 0;
  for (let i = 1; i < points.length; i++)
    longest = Math.max(longest, Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return formatNumber(longest);
}
