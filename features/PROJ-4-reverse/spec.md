# PROJ-4: Reverse the direction of a road

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want to reverse a road so that its points run in the other direction.

## Behaviour
The command takes at least one point. It prints the points in reverse order, separated by one space. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Reversing several roads at once

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js reverse 0,0 1,2 3,4` runs, then it prints `3,4 1,2 0,0` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js reverse 5,6` runs, then it prints `5,6` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js reverse 1.50,0 2,2` runs, then it prints `2,2 1.5,0` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js reverse` prints nothing on standard output, `Usage: node cli.js reverse <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-2: `node cli.js reverse 0,0 1` prints nothing on standard output, `Usage: node cli.js reverse <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-3: `node cli.js reverse x,y` prints nothing on standard output, `Usage: node cli.js reverse <x,y> [<x,y> ...]` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/reverse.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/reverse.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
