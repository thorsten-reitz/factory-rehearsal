# PROJ-2: Midpoint of a segment

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want the midpoint of a segment so that I can place a label there.

## Behaviour
The command takes exactly two points and prints the point halfway between them. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Midpoint of a road with several segments

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js midpoint 0,0 4,2` runs, then it prints `2,1` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js midpoint 0,0 1,1` runs, then it prints `0.5,0.5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js midpoint -2,0 2,0` runs, then it prints `0,0` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js midpoint 0,0` prints nothing on standard output, `Usage: node cli.js midpoint <x,y> <x,y>` on standard error and exits with code 2
- EC-2: `node cli.js midpoint 0,0 1,1 2,2` prints nothing on standard output, `Usage: node cli.js midpoint <x,y> <x,y>` on standard error and exits with code 2
- EC-3: `node cli.js midpoint 0,0 1` prints nothing on standard output, `Usage: node cli.js midpoint <x,y> <x,y>` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/midpoint.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/midpoint.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
