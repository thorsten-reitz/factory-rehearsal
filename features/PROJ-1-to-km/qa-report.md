# QA Report: PROJ-1 Convert metres to kilometres (#2)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `a4485cd`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 1

## Acceptance Criteria
- ✅ AC-1: `1500` prints `1.5`, nothing on standard error, exit code 0
- ✅ AC-2: `-250` prints `-0.25`, nothing on standard error, exit code 0
- ✅ AC-3: `0` prints `0`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: no number: only the usage line on standard error, exit code 2
- ✅ EC-2: `1 2`: only the usage line on standard error, exit code 2
- ✅ EC-3: `1.5km`: only the usage line on standard error, exit code 2
- ✅ Also tried: an empty value, `5` followed by a line break, `1e3`, a 10-digit number and `--help` are refused with the usage line; `-0` prints `0`

## Measured Limits
- No criterion states a limit

## Bugs
- **B-1 (Low):** some results that lie exactly between two thousandths are rounded down · Steps: run `node cli.js to-km 1000.5` · Expected by the usual rounding rule: `1.001` · Actual: `1` · Cause: `formatNumber` in `src/args.js` rounds the binary value, which is slightly below 1.0005. Not fixed, because the spec requires that file to stay unchanged. The error is at most half a metre, and no criterion covers it.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 10 of 10 passed, 7 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
