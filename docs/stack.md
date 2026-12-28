# Stack

- **Language / runtime:** JavaScript (ES modules) on Node 24, no build step
- **Interface:** command line, no web interface
- **Dependencies:** none. Do not add any
- **Data, login, hosting:** none
- **Tests:** `node:test`, run with `npm test`
- **Package manager:** npm

## Conventions
- `cli.js` runs `src/commands/<name>.js`. A command exports `usage` (its own name and arguments) and `run(args)`, which returns the text to print.
- A new command adds its own file in `src/commands` and in `test`. It changes no shared file, so features can be built in parallel. Do not list commands in the README or elsewhere.
- Tests start the command with `run` from `support/run.js`. `test/length.test.js` is the pattern to follow.

## Input and output
- **Number:** an optional minus sign, 1 to 9 digits and optionally a point with 1 to 3 digits. `parseNumber` checks this.
- **Point:** two numbers separated by a comma, without spaces, such as `3,10.5`. `parsePoint` and `parsePoints` check this. A command accepts at most 1,000 points.
- **Numbers in the output** are rounded to 3 decimal places without trailing zeros. `formatNumber` and `formatPoint` do this.
- **Success:** the result and a line break on standard output, exit code 0.
- **Invalid input:** throw `UsageError`. `cli.js` prints `Usage: node cli.js` and the command's `usage` on standard error, nothing on standard output, and exits with code 2.

## Commands
See `.factory/setup.json`.
