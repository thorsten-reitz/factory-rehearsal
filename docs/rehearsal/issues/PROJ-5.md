Spec: features/PROJ-5-is-closed/spec.md

As a road planner I want to know whether a road ends where it starts so that I can find loops.

**Acceptance criteria (short):**
- AC-1: `node cli.js is-closed 0,0 1,1 0,0` prints `yes`
- AC-2: `node cli.js is-closed 0,0 1,1` prints `no`
- AC-3: `node cli.js is-closed 1.0,2 5,5 1,2.00` prints `yes`

_The spec is the contract. The factory builds against it and asks here if anything is unclear._
