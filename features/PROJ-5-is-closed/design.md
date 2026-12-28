# Design: PROJ-5 Check whether a road is closed

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- is-closed (new command, two or more points in, yes or no out)
    +-- shared input check (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads up to 1,000 points and compares the first with the last.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared point check with a minimum of two points:** it refuses missing and malformed points (needed by EC-1 to EC-3).
- **Compare coordinates as numbers, exactly:** `1.0` and `1` are the same place (needed by AC-3). There is no tolerance, as the spec excludes it.

## D) Dependencies
- No new packages

## E) Backend Needed?
No, the command only compares its input.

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
- **Decision:** compare the coordinates as numbers | **Simpler alternative:** compare the first and last argument as typed | **Why not enough:** AC-3 expects `1.0,2` and `1,2.00` to be equal (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/is-closed.js` and its tests in `test/is-closed.test.js`. No deviations.
