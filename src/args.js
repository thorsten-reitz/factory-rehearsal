// Shared input and output rules for all commands, see docs/stack.md.
export class UsageError extends Error {}

const NUMBER = /^-?\d{1,9}(\.\d{1,3})?$/;

export function parseNumber(text) {
  if (!NUMBER.test(text ?? "")) throw new UsageError();
  return Number(text);
}

export function parsePoint(text) {
  const parts = (text ?? "").split(",");
  if (parts.length !== 2) throw new UsageError();
  return parts.map(parseNumber);
}

export function parsePoints(args, min) {
  if (args.length < min || args.length > 1000) throw new UsageError();
  return args.map(parsePoint);
}

// Adding 0 turns -0 into 0.
export const formatNumber = value => String(Number(value.toFixed(3)) + 0);
export const formatPoint = ([x, y]) => formatNumber(x) + "," + formatNumber(y);
