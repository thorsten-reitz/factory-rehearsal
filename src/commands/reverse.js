import { formatPoint, parsePoints } from "../args.js";

export const usage = "reverse <x,y> [<x,y> ...]";

export function run(args) {
  return parsePoints(args, 1).reverse().map(formatPoint).join(" ");
}
