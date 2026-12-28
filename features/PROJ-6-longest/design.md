# Design: PROJ-6 Longest segment of a road

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- longest (new command, two or more points in, one length out)
    +-- shared input check and number format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads 2 to 1,000 points and prints one number.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared point check with a minimum of two points:** it refuses missing points, a single point and a point with three numbers (needed by EC-1 to EC-3).
- **Compare neighbouring points only:** the road is not closed from the last point back to the first (needed by AC-1).
- **Reuse the shared number format:** it rounds to 3 decimal places and drops trailing zeros (needed by AC-2 and the output rules in `docs/stack.md`).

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
- **Decision:** calculate the distance inside the new command, as `length` does | **Alternative:** move the distance calculation into a shared helper used by both commands | **Why not:** the Technical Constraints keep the shared helpers unchanged, and the calculation is a single expression (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/longest.js` and its tests in `test/longest.test.js`. No deviations.
