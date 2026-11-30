# Status

| | |
| --- | --- |
| Project | davehannum.com |
| Repository | davehannum/dave-hannum-brand |
| Live at | davehannum.com |
| Deploys from | Vercel project dave-hannum-brand; main goes to production |
| Owning tool | Not decided |
| Next action | Review the shared-site deployment, then move the Hannum Strategy domains to this Vercel project. |

## Hannum Strategy cutover

- Before moving the domains, verify the preview artifacts for the company homepage, MindDocket privacy and support, and shared styles.
- After moving the domains, verify the Hannum Strategy homepage and both MindDocket URLs, including the `www` redirect. Keep the old Vercel project available for rollback until the cutover has been verified.
- The existing MindDocket page links to the Hannum Strategy policy. Draft PR #2 is superseded for website routing and remains open for disposition.

## Open items

- PR [#1](https://github.com/davehannum/dave-hannum-brand/pull/1), opened October 28, 2026 (ET), is a superseded draft redesign.
- PR [#2](https://github.com/davehannum/dave-hannum-brand/pull/2), opened November 9, 2026 (ET; November 10 UTC), contains an older draft policy. The existing Hannum Strategy policy is the URL linked from the current MindDocket page.
- GitHub reports that `main` is not protected and returned no active branch rules for it.
- Vercel runs builds for pull request branches; both existing draft branches have successful previews. No GitHub Actions workflows were found on `main`.

Last reviewed: 2026-11-30. Anything marked "not recorded" has not been confirmed and should be filled in by whoever knows.
