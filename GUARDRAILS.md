# Guardrails

These rules are the same in every one of Dave's project repositories. They apply to every AI coding tool (Claude Code, Codex, ChatGPT) and to every person working here. Where this repository has stricter rules of its own, the stricter rule wins.

## The rules

1. **GitHub is the source of truth.** Nothing is deployed to any environment unless that exact code is committed and pushed here first. No deploys from a local or tool-side copy. This includes server functions and database migrations.
2. **The default branch is the line of record.** Never push to it directly. Work on a branch and open a pull request. If this repository has its own promotion path, follow it.
3. **Branch names say who is working.** Start the name with `claude/`, `codex/` or `dave/`, unless this repository already has its own naming convention.
4. **One pull request per piece of work.** Keep it small and delete the branch after merge. If a branch is more than two weeks old, say so before building on it.
5. **Look before starting.** Check for open pull requests and recent branches from another tool. If another tool has unfinished work in the same area, stop and ask Dave.
6. **Dave decides the irreversible things.** Only Dave merges to the default branch, releases to production, changes domains or DNS, spends money, sends anything to customers, or deletes data. Ask first.
7. **No secrets in the repository.** No keys, tokens or passwords in source, logs, commits or pull requests. `.env.example` holds names only.
8. **Say what was proven.** Do not claim something works unless a build, test or check showed it. State what was verified and what was not.
9. **Keep `STATUS.md` true.** Update it in the same pull request whenever the project's state, owner or next step changes.
10. **Keep this project separate.** No accounts, names, repositories or backends shared with an employer, a client or another project unless Dave has said so for this repository.

## Before you finish any piece of work

- The work is on a branch and pushed.
- A pull request is open and says what changed, what was verified and what was not.
- `STATUS.md` matches reality.
- Nothing is deployed that is not in GitHub.

Version 1, 2026-11-29. This file is identical across repositories. Change it everywhere or nowhere.
