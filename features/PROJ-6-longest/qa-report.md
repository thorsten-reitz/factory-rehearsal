# QA Report: PROJ-6 Longest segment of a road (#13)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `f44d21b`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0

## Acceptance Criteria
- ✅ AC-1: `0,0 3,4 3,5` prints `5`, nothing on standard error, exit code 0
- ✅ AC-2: `0,0 0,1.5` prints `1.5`, nothing on standard error, exit code 0
- ✅ AC-3: `2,2 2,2` prints `0`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: no point: only the usage line on standard error, exit code 2
- ✅ EC-2: `0,0`: only the usage line on standard error, exit code 2
- ✅ EC-3: `0,0 1,1,1`: only the usage line on standard error, exit code 2
- ✅ Also tried: an empty value, text in a point, `1e3,2`, a 10-digit number, a point followed by a line break, `--help` and 1,001 points are refused with the usage line; 1,000 points, the largest allowed numbers, `-0,-0`, rounding to 3 decimal places and the longest segment at the start, middle and end work

## Measured Limits
- No criterion states a limit

## Bugs
None found.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 43 of 43 passed, 10 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
