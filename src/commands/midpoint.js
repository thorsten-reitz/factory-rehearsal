import { formatPoint, parsePoints, UsageError } from "../args.js";

export const usage = "midpoint <x,y> <x,y>";

export function run(args) {
  if (args.length !== 2) throw new UsageError();
  const [a, b] = parsePoints(args, 2);
  return formatPoint([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
}
