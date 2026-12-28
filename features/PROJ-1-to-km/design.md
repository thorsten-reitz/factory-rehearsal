# Design: PROJ-1 Convert metres to kilometres

**Spec:** [spec.md](spec.md)

## A) Components
```
Command line
+-- to-km (new command, one number in, one number out)
    +-- shared input check and number format (existing, unchanged)
```

## B) Data Model
Nothing is stored. The command reads one number and prints one number.

## C) Technical Decisions
- **One new command file:** the command line finds a command by its file name, so nothing has to be registered (needed by AC-1 to AC-3 and the Technical Constraints).
- **Reuse the shared number check and format:** they refuse text such as `1.5km` and print results without trailing zeros (needed by AC-1 to AC-3, EC-1 and EC-3).
- **Count the values in the command itself:** the shared check looks at one number only, so a second value has to be refused here (needed by EC-2).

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
- **Decision:** the command checks that it got exactly one value | **Simpler alternative:** read the first value and ignore the rest | **Why not enough:** EC-2 requires the usage line for two values (2026-12-28)
- **Decision:** use the shared rounding to 3 decimal places as it is | **Simpler alternative:** print the unrounded quotient | **Why not enough:** `docs/stack.md` sets 3 decimal places for all output (2026-12-28)

## Implementation
Built as planned: the command in `src/commands/to-km.js` and its tests in `test/to-km.test.js`. No deviations. The shared rounding can round an exact half down, see bug B-1 in [qa-report.md](qa-report.md).
