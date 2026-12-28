# Project map

A disposable project for rehearsing Software Factory releases. Attach it to the staging factory only.

## Where things are
- `docs/stack.md`: technical decisions and conventions (binding for the factory)
- `docs/PRD.md`: purpose and goals
- `features/`: feature overview and one `spec.md` per feature. The factory adds `design.md` and `qa-report.md`
- `docs/rehearsal/`: issue texts and the order in which to submit them
- `.factory/setup.json`: how the project is installed and checked

## Rules
- Spec first, then the implementation. No feature without a `spec.md`.
- Commits: `type(PROJ-X): description`

## Git workflow
- Every change goes through a pull request: create a branch, commit, push the branch, `gh pr create`. Never push to `main`, not even for docs, spec fixes or one-line changes, and not right after `/init`.
- Never rely on bypassing the branch rulesets. If push output shows "Bypassed rule violations", stop and tell the user. Don't trim push output.
- Ask before pushing a branch.
- The user merges pull requests. Never run `gh pr merge` and never use `--admin` or `--auto`.
- Rebase merges only. When a branch conflicts with `main`, rebase it onto current `main` and force-push the branch, after asking. Don't merge `main` into it.
- Branch names: `type/short-topic`.
- The factory reads specs from `main`. Merge a spec change before `/to-factory`.
