# QA Report: PROJ-2 Midpoint of a segment (#5)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `38d40ee`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 1

## Acceptance Criteria
- ✅ AC-1: `0,0 4,2` prints `2,1`, nothing on standard error, exit code 0
- ✅ AC-2: `0,0 1,1` prints `0.5,0.5`, nothing on standard error, exit code 0
- ✅ AC-3: `-2,0 2,0` prints `0,0`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: one point: only the usage line on standard error, exit code 2
- ✅ EC-2: three points: only the usage line on standard error, exit code 2
- ✅ EC-3: `0,0 1`: only the usage line on standard error, exit code 2
- ✅ Also tried: no points, an empty value, `1e3,2`, a 10-digit number, a space after the comma, a trailing line break and `--help` are refused with the usage line; the largest allowed coordinates are printed correctly

## Measured Limits
- No criterion states a limit

## Bugs
- **B-1 (Low, known from PROJ-1):** some midpoints that lie exactly between two thousandths are rounded down · Steps: run `node cli.js midpoint 0.123,0 0.124,0` · Expected by the usual rounding rule: `0.124,0` · Actual: `0.123,0` · Cause: `formatNumber` in `src/args.js` rounds the binary value, which can be slightly below the exact half. This can only happen when a coordinate sum is odd in thousandths. Not fixed, because the spec requires that file to stay unchanged. The error is at most half a thousandth, and no criterion covers it.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 17 of 17 passed, 7 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
