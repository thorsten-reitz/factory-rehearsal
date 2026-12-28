# Design: PROJ-3 Bounding box of a road

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- bounds (new command, one or more points in, two points out)
    +-- shared input check and point format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads up to 1,000 points and prints two: the smallest x and y, then the largest x and y.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared point check with a minimum of one point:** it refuses a missing point, half a point and text (needed by AC-2 and EC-1 to EC-3).
- **Look at x and y separately:** the corners of the box need not be points of the road (needed by AC-1 and AC-3).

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
At the load from the spec, at most 1,000 arguments per call:
- **Memory:** unchanged, one Node process per call
- **Response time:** unchanged, the start of Node dominates
- **Storage growth:** none
- **Running cost:** none

## Decision Log
- **Decision:** find the smallest and largest value of x and of y separately | **Simpler alternative:** print the first and last point after sorting the points | **Why not enough:** in AC-1 and AC-3 the corners combine the x of one point with the y of another (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/bounds.js` and its tests in `test/bounds.test.js`. No deviations.
