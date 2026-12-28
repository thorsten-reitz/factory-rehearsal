# PROJ-6: Longest segment of a road

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want the length of the longest segment so that I can find gaps between points.

## Behaviour
The command takes at least two points. It prints the largest straight-line distance between two neighbouring points. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Printing which segment is the longest

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js longest 0,0 3,4 3,5` runs, then it prints `5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js longest 0,0 0,1.5` runs, then it prints `1.5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js longest 2,2 2,2` runs, then it prints `0` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js longest` prints nothing on standard output, `Usage: node cli.js longest <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-2: `node cli.js longest 0,0` prints nothing on standard output, `Usage: node cli.js longest <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-3: `node cli.js longest 0,0 1,1,1` prints nothing on standard output, `Usage: node cli.js longest <x,y> <x,y> [<x,y> ...]` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/longest.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/longest.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
