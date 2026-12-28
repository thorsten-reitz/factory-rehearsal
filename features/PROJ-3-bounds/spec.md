# PROJ-3: Bounding box of a road

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want the bounding box of a road so that I can zoom to it.

## Behaviour
The command takes at least one point. It prints the smallest x and y as a point, one space, then the largest x and y as a point. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Margins around the box

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js bounds 0,5 3,1` runs, then it prints `0,1 3,5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js bounds 2,2` runs, then it prints `2,2 2,2` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js bounds -1,0 4,-3 2,8` runs, then it prints `-1,-3 4,8` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js bounds` prints nothing on standard output, `Usage: node cli.js bounds <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-2: `node cli.js bounds 1` prints nothing on standard output, `Usage: node cli.js bounds <x,y> [<x,y> ...]` on standard error and exits with code 2
- EC-3: `node cli.js bounds 0,0 a,1` prints nothing on standard output, `Usage: node cli.js bounds <x,y> [<x,y> ...]` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/bounds.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/bounds.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
