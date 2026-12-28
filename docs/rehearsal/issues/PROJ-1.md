Spec: features/PROJ-1-to-km/spec.md

As a road planner I want to convert metres to kilometres so that I can compare long distances.

**Acceptance criteria (short):**
- AC-1: `node cli.js to-km 1500` prints `1.5`
- AC-2: `node cli.js to-km -250` prints `-0.25`
- AC-3: `node cli.js to-km 0` prints `0`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
