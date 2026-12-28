# Design: PROJ-2 Midpoint of a segment

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- midpoint (new command, two points in, one point out)
    +-- shared point check and point format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads two points and prints one point.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared point check and format:** they refuse an incomplete point such as `1` and print results without trailing zeros or `-0` (needed by AC-1 to AC-3 and EC-3).
- **Refuse a third point in the command itself:** the shared check knows a minimum number of points, but no maximum of two (needed by EC-2).

## D) Dependencies
- No new packages

## E) Backend Needed?
No, the command only calculates.

## F) Operations
- **New dependencies → health check:** none
- **New state → `state`:** none
- **New secrets (names only):** none
- **Feature flag:** none
- **Changed limits:** none

## G) Cost drivers
None. No criterion makes the design noticeably more expensive.

## H) Consequences
The spec calls load not relevant. Assumed: one short call at a time.
- **Memory:** unchanged, one Node process per call
- **Response time:** unchanged, the start of Node dominates
- **Storage growth:** none
- **Running cost:** none

## Decision Log
- **Decision:** the command checks that it got exactly two points | **Simpler alternative:** use the first two points and ignore the rest | **Why not enough:** EC-2 requires the usage line for three points (2026-12-28)
- **Decision:** use the shared rounding to 3 decimal places as it is, although it can round an exact half down (known from PROJ-1, B-1) | **Simpler alternative:** none, this is the simplest; a rounding of its own for this command was rejected | **Why:** the spec requires the shared helpers unchanged, and commands should round alike (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/midpoint.js` and its tests in `test/midpoint.test.js`. No deviations. The shared rounding can round an exact half down, see bug B-1 in [qa-report.md](qa-report.md).
