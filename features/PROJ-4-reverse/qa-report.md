# QA Report: PROJ-4 Reverse the direction of a road (#10)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `f013594`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0

## Acceptance Criteria
- ✅ AC-1: `0,0 1,2 3,4` prints `3,4 1,2 0,0`, nothing on standard error, exit code 0
- ✅ AC-2: `5,6` prints `5,6`, nothing on standard error, exit code 0
- ✅ AC-3: `1.50,0 2,2` prints `2,2 1.5,0`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: no point: only the usage line on standard error, exit code 2
- ✅ EC-2: `0,0 1`: only the usage line on standard error, exit code 2
- ✅ EC-3: `x,y`: only the usage line on standard error, exit code 2
- ✅ Also tried: an empty value, `1,2,3`, `1e3,2`, a 10-digit number, a point followed by a line break, `--help` and 1,001 points are refused with the usage line; 1,000 points, the largest allowed numbers, repeated points and `-0,-0` (prints `0,0`) work

## Measured Limits
- No criterion states a limit

## Bugs
None found.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 33 of 33 passed, 8 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
