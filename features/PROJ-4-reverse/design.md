# Design: PROJ-4 Reverse the direction of a road

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- reverse (new command, one or more points in, the same points out in reverse order)
    +-- shared input check and point format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads up to 1,000 points and prints the same points, last one first.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared point check with a minimum of one point:** it refuses a missing point, half a point and text (needed by AC-2 and EC-1 to EC-3).
- **Reuse the shared point format:** it drops trailing zeros (needed by AC-3).

## D) Dependencies
- No new packages

## E) Backend Needed?
No, the command only reorders its input.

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
- **Decision:** read every point as numbers and format it again | **Simpler alternative:** print the arguments as typed, in reverse order | **Why not enough:** AC-3 expects `1.50` to become `1.5`, and EC-2 and EC-3 need the input check (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/reverse.js` and its tests in `test/reverse.test.js`. No deviations.
