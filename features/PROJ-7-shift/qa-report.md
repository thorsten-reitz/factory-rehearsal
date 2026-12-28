# QA Report: PROJ-7 Shift a road (#17)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `5c8f1a1`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0

## Acceptance Criteria
- ✅ AC-1: `1,2 0,0 3,3` prints `1,2 4,5`, nothing on standard error, exit code 0
- ✅ AC-2: `-1,0 1,1` prints `0,1`, nothing on standard error, exit code 0
- ✅ AC-3: `0.5,0.5 1,1` prints `1.5,1.5`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: no arguments: only the usage line on standard error, exit code 2
- ✅ EC-2: `1,1`: only the usage line on standard error, exit code 2
- ✅ EC-3: `1 0,0`: only the usage line on standard error, exit code 2
- ✅ Also tried: an empty offset, text in a point, `1e3,2`, a 10-digit number, a point followed by a line break, a point with three numbers, `--help` and 1,001 arguments are refused with the usage line; 1,000 arguments, the largest allowed numbers, `-0,-0`, repeated points and sums such as 0.1 + 0.2 work

## Measured Limits
- No criterion states a limit

## Bugs
None found.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 63 of 63 passed, 9 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
