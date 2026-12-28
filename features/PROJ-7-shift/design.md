# Design: PROJ-7 Shift a road

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- shift (new command, an offset and one or more points in, the shifted points out)
    +-- shared input check and point format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads an offset and 1 to 999 points and prints the same number of points.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Check the offset together with the points:** the offset has the same form as a point, so the shared point check with a minimum of two arguments refuses a missing offset, a missing point and an incomplete offset (needed by EC-1 to EC-3).
- **Reuse the shared point format:** it rounds to 3 decimal places and drops trailing zeros, so adding decimals leaves no calculation residue in the output (needed by AC-3 and the output rules in `docs/stack.md`).

## D) Dependencies
- No new packages

## E) Backend Needed?
No, the command only calculates from its input.

## F) Operations
- **New dependencies → health check:** none
- **New state → `state`:** none
- **New secrets (names only):** none
- **Feature flag:** none
- **Changed limits:** none

## G) Cost drivers
None. No criterion makes the design noticeably more expensive.

## H) Consequences
At the load from the spec, at most 1,000 arguments per call:
- **Memory:** unchanged, one Node process per call
- **Response time:** unchanged, the start of Node dominates
- **Storage growth:** none
- **Running cost:** none

## Decision Log
- **Decision:** the limit of 1,000 arguments includes the offset, so one call accepts up to 999 points | **Alternative:** check the offset separately and accept 1,000 points besides it | **Why not:** the spec limits the command to 1,000 arguments, and one shared check covers all edge cases (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/shift.js` and its tests in `test/shift.test.js`. No deviations.
