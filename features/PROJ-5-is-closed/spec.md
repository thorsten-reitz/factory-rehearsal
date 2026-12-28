# PROJ-5: Check whether a road is closed

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want to know whether a road ends where it starts so that I can find loops.

## Behaviour
The command takes at least two points. It prints `yes` if the first and the last point have equal coordinates, otherwise `no`. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- A tolerance for points that almost meet

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js is-closed 0,0 1,1 0,0` runs, then it prints `yes` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js is-closed 0,0 1,1` runs, then it prints `no` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js is-closed 1.0,2 5,5 1,2.00` runs, then it prints `yes` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js is-closed` prints nothing on standard output, `Usage: node cli.js is-closed <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-2: `node cli.js is-closed 0,0` prints nothing on standard output, `Usage: node cli.js is-closed <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-3: `node cli.js is-closed 0,0 1;1` prints nothing on standard output, `Usage: node cli.js is-closed <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/is-closed.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/is-closed.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
