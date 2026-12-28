Spec: features/PROJ-4-reverse/spec.md

As a road planner I want to reverse a road so that its points run in the other direction.

**Acceptance criteria (short):**
- AC-1: `node cli.js reverse 0,0 1,2 3,4` prints `3,4 1,2 0,0`
- AC-2: `node cli.js reverse 5,6` prints `5,6`
- AC-3: `node cli.js reverse 1.50,0 2,2` prints `2,2 1.5,0`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
