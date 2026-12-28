Spec: features/PROJ-2-midpoint/spec.md

As a road planner I want the midpoint of a segment so that I can place a label there.

**Acceptance criteria (short):**
- AC-1: `node cli.js midpoint 0,0 4,2` prints `2,1`
- AC-2: `node cli.js midpoint 0,0 1,1` prints `0.5,0.5`
- AC-3: `node cli.js midpoint -2,0 2,0` prints `0,0`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
