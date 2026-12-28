Spec: features/PROJ-6-longest/spec.md

As a road planner I want the length of the longest segment so that I can find gaps between points.

**Acceptance criteria (short):**
- AC-1: `node cli.js longest 0,0 3,4 3,5` prints `5`
- AC-2: `node cli.js longest 0,0 0,1.5` prints `1.5`
- AC-3: `node cli.js longest 2,2 2,2` prints `0`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
