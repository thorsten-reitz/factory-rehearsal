import { formatNumber, parseNumber, UsageError } from "../args.js";

export const usage = "to-km <metres>";

export function run(args) {
  if (args.length !== 1) throw new UsageError();
  return formatNumber(parseNumber(args[0]) / 1000);
}
