# PROJ-7: Shift a road

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want to shift a road so that I can align it with another map.

## Behaviour
The first argument is the offset, followed by at least one point. The command adds the offset to every point and prints the points in the given order, separated by one space. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Rotation and scaling

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js shift 1,2 0,0 3,3` runs, then it prints `1,2 4,5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js shift -1,0 1,1` runs, then it prints `0,1` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js shift 0.5,0.5 1,1` runs, then it prints `1.5,1.5` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js shift` prints nothing on standard output, `Usage: node cli.js shift <dx,dy> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-2: `node cli.js shift 1,1` prints nothing on standard output, `Usage: node cli.js shift <dx,dy> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-3: `node cli.js shift 1 0,0` prints nothing on standard output, `Usage: node cli.js shift <dx,dy> <x,y> [<x,y> ...]` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/shift.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/shift.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
