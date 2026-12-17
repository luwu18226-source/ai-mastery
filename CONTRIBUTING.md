# Co-building AI Mastery

## Recommended setup for two independent ChatGPT accounts

Use one GitHub repository as the shared source of truth. The repository owner
invites the other person as a collaborator. Each person opens their own local
checkout in Codex using their own account and describes the changes they want.
Never share ChatGPT login credentials.

1. Create a GitHub repository and upload this package's contents. Include the
   .github/workflows/pages.yml file. Invite your friend as a collaborator.
2. Each person clones the same repository and opens it in Codex.
3. Make a small branch for each change. Tell Codex what should change, ask it
   to run the build and tests, and review the result.
4. Open a pull request. The other person can review it before merging.
5. In repository Settings > Pages, choose GitHub Actions as the publishing
   source. After a change is merged to main, the included workflow builds,
   tests and publishes the dist directory to the same GitHub Pages site.

The included workflow needs no application secrets. It only runs after a push
to main or a manual workflow dispatch. A pull request runs checks without
publishing. Set main as the repository's default branch to use it unchanged.
The source download ZIP is a snapshot; update it for new public releases.

## Keeping the existing ChatGPT Sites address

GitHub collaboration does not automatically grant control of the existing
ChatGPT Site or connect it to GitHub deployment. If keeping that address,
use the shared repository for changes and have an authorized Site editor
publish the reviewed source through Sites. Current Sites editor grants are
workspace-based; a public visitor link does not grant editing permission.
GitHub Pages has a separate address and publishing setup.

## Suggested Codex request

Update this shared quiz project while preserving its question identities,
legacy progress migration, source numbering, answer provenance, and offline
behavior. Make the requested change on a branch. Run node scripts/build.mjs
and node tests/verify.cjs. Explain the change and open a pull request for review.

## Changing questions safely

- Keep each existing id stable. It is used to restore progress across versions.
- Display number follows the teacher's source, not the internal id.
- Preserve source_numbers for duplicate full-form entries.
- Keep teacher-supplied expansions distinct from inferred models and keys.
- Written models need rubrics; short-note models must stay within 50–80 words.
- Do not replace the legacy matching translations without testing old backups.

The app stores progress separately for each visitor; collaboration is about
the website source, not sharing personal study results.
