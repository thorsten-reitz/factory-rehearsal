Spec: features/PROJ-7-shift/spec.md

As a road planner I want to shift a road so that I can align it with another map.

**Acceptance criteria (short):**
- AC-1: `node cli.js shift 1,2 0,0 3,3` prints `1,2 4,5`
- AC-2: `node cli.js shift -1,0 1,1` prints `0,1`
- AC-3: `node cli.js shift 0.5,0.5 1,1` prints `1.5,1.5`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
