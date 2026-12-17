# AI Mastery Revised Collection

A self-contained English course revision website based on
AI Updated Important Questions(2).docx.

## Included material

- 40 fill-in-the-blank questions
- 39 true/false questions (source #37 is absent)
- 44 multiple-choice questions (source #26 is absent)
- 44 matching items, with revised right-column labels
- 35 short-note topics, with 50–80-word model answers and key-point rubrics
- 15 short-answer prompts, with model answers and key-point rubrics
- 49 unique full-form cards, preserving all 51 source-entry references

There are 217 question prompts plus 49 cards. Every complete review round has
266 items, and the three rounds total 798 reviews. CPU and API duplicates are
consolidated without losing their original source references.

## Use and develop

Open dist/index.html directly, or serve dist on any static host. No runtime
libraries, external services or accounts are required. To rebuild and test,
use Node.js 18 or later; no dependency installation is needed:

    node scripts/build.mjs
    node tests/verify.cjs

Edit src/template.html for the interface and behavior, data/questions.json for
the bank, and data/migration.json for historical matching-label translations.
After rebuilding, dist/index.html contains the entire app and data.

Preview:

    python3 -m http.server 8000 --directory dist

## Review and grading

Round 1 uses source order and immediate feedback. Round 2 is shuffled. Round 3
saves answers until you choose Review saved answers. Objective and full-form
responses are auto-graded against normalized accepted strings. Written work
requires a self-assessment after comparing it with a model and key points.
Writing is excluded from automatic accuracy, but counts toward completion
once assessed. No remote AI evaluation is performed.

Full-form expansions are supplied by the source. Objective keys, writing
models and rubrics are inferred study aids, clearly labeled. The source has
no explicit objective key or model written responses. Ambiguities remain
flagged, and manual alternatives are available for flagged objective items.

## Progress and privacy

Each visitor has separate browser-local progress. No progress is uploaded.
The revised data uses ai-mastery-revised-v2 in localStorage. If absent, a
compatible original-bank backup is migrated from ai-mastery-303-v1. Retained
question identities, results, notes and drafts transfer; matching answer
labels are translated. Retired items are excluded, and old sessions are
restarted. The original stored backup is left intact and can be exported.

Import accepts compatible revised or original-bank JSON backups after
confirmation. Reset affects only revised progress. Export before changing
browser, deleting data, changing hosting origin or moving the HTML file.

## Co-building with a friend

See CONTRIBUTING.md. The public download contains source and a GitHub Pages
workflow. It does not itself create a GitHub repository or grant a friend
edit access to the existing ChatGPT Site.

## Source download

The hosted source.zip is a release snapshot. After local edits, regenerate
that ZIP before publishing a fresh source download. Avoid adding credentials,
local progress exports, original DOCX files, or hosting account identity to a
public release. The live quiz remains buildless and self-contained.

## License

The application code and original explanations are MIT licensed. Original
course questions and alternatives retain their respective authors' rights.
See LICENSE for scope. Original DOCX files are not distributed here.

## Validation

Automated checks cover all 798 round slots, source section counts, short-note
lengths, writing assessment, delayed grading, accuracy isolation, mistake
correction, backup validation, and legacy migration including matching-label
changes. Browser checks also exercised the revised dashboard and written
answer workflow. Automated tests use a DOM fixture, not visual snapshots.
