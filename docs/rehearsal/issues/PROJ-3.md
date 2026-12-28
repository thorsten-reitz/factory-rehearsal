Spec: features/PROJ-3-bounds/spec.md

As a road planner I want the bounding box of a road so that I can zoom to it.

**Acceptance criteria (short):**
- AC-1: `node cli.js bounds 0,5 3,1` prints `0,1 3,5`
- AC-2: `node cli.js bounds 2,2` prints `2,2 2,2`
- AC-3: `node cli.js bounds -1,0 4,-3 2,8` prints `-1,-3 4,8`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
