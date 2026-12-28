# Rehearsal issues

Submit one issue per stage. Every feature adds its own files, so the pull requests do not conflict.

| Spec | Feature | Submit it for |
| --- | --- | --- |
| PROJ-1 | Convert metres to kilometres | First check of the factory, before the upgrade |
| PROJ-2 | Midpoint of a segment | Running while you drain for the upgrade |
| PROJ-3 | Bounding box of a road | Queued across the upgrade |
| PROJ-4 | Reverse the direction of a road | The evidence issue, submitted during the live pilot |
| PROJ-5 | Check whether a road is closed | After the assistant is disabled |
| PROJ-6 | Longest segment of a road | After the downgrade |
| PROJ-7 | Shift a road | Spare, if one of the others needs rework |

Create an issue once and leave its title and text unchanged afterwards:

```sh
gh issue create -R thorsten-reitz/factory-rehearsal --label factory --title "PROJ-4: Reverse the direction of a road" --body-file docs/rehearsal/issues/PROJ-4.md
```

**For the evidence issue (PROJ-4):**
- Submit it at the first pause of the live pilot. Wait for `factory:new` and at least one more second before continuing.
- Leave its pull request open and unmerged until the verifier has passed.
- Merge nothing else in this repository until then. A change on `main` can rebase the pull request, and the verifier then rejects it.
- If it needs an answer, rework or a second attempt, it no longer counts as a first pass. Use PROJ-7 in a new rehearsal run.

`ruleset.json` requires a pull request and the CI job `test` on `main`.
