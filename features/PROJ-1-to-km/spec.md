# PROJ-1: Convert metres to kilometres

**Status:** Planned
**Created:** 2026-12-28

## Dependencies
- None

## User Stories
- As a road planner I want to convert metres to kilometres so that I can compare long distances.

## Behaviour
The command takes exactly one number, divides it by 1000 and prints the result. Input and output follow the rules in [docs/stack.md](../../docs/stack.md#input-and-output).

## Out of Scope
- Other units

## Acceptance Criteria
- [ ] AC-1: Given the repository after `npm ci`, when `node cli.js to-km 1500` runs, then it prints `1.5` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-2: Given the repository after `npm ci`, when `node cli.js to-km -250` runs, then it prints `-0.25` and a line break on standard output, nothing on standard error, and exits with code 0
- [ ] AC-3: Given the repository after `npm ci`, when `node cli.js to-km 0` runs, then it prints `0` and a line break on standard output, nothing on standard error, and exits with code 0

## Edge Cases
- EC-1: `node cli.js to-km` prints nothing on standard output, `Usage: node cli.js to-km <metres>` on standard error and exits with code 2
- EC-2: `node cli.js to-km 1 2` prints nothing on standard output, `Usage: node cli.js to-km <metres>` on standard error and exits with code 2
- EC-3: `node cli.js to-km 1.5km` prints nothing on standard output, `Usage: node cli.js to-km <metres>` on standard error and exits with code 2

## Load and limits
- Not relevant because the command reads at most 1,000 arguments and calls no other system.

## Technical Constraints
- The command is the new file `src/commands/to-km.js` and uses the helpers in `src/args.js` unchanged, because rehearsal features must not touch the same files.
- Tests go in the new file `test/to-km.test.js`.

## Open Questions
- None

## Product Decisions
- **No web interface** (2026-12-28): the repository only serves factory rehearsals, so a command is enough
