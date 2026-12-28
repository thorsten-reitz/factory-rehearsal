# QA Report: PROJ-5 Check whether a road is closed (#12)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Tested on:** 2026-12-28 · **Commit:** `60c6cd3`

## Result
**Production-ready:** Yes
- Acceptance criteria: 3 of 3 passed
- Bugs: Critical 0 · High 0 · Medium 0 · Low 0

## Acceptance Criteria
- ✅ AC-1: `0,0 1,1 0,0` prints `yes`, nothing on standard error, exit code 0
- ✅ AC-2: `0,0 1,1` prints `no`, nothing on standard error, exit code 0
- ✅ AC-3: `1.0,2 5,5 1,2.00` prints `yes`, nothing on standard error, exit code 0

## Edge Cases
- ✅ EC-1: no point: only the usage line on standard error, exit code 2
- ✅ EC-2: `0,0`: only the usage line on standard error, exit code 2
- ✅ EC-3: `0,0 1;1`: only the usage line on standard error, exit code 2
- ✅ Also tried: an empty value, `1,2,3`, `1e3,2`, a 10-digit number, `--help`, a malformed point in the middle and 1,001 points are refused with the usage line; 1,000 points, two equal points, `-0` against `0` and ends that differ in one coordinate or by 0.001 give the right answer

## Measured Limits
- No criterion states a limit

## Bugs
None found.

## Security
- No findings. The input is checked against a strict number pattern and is not used in file names, commands or the usage line.

## Automated Tests
- `npm test`: 44 of 44 passed, 11 of them new · E2E: the tests start the real command line

## Screenshots
None, the project has no web interface.
