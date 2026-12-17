# Workspace Agent Instructions

This repository distributes the **Google Cloud Medium Writer Kit** (`cloud-medium-article-reviewer` skill, editorial guidelines, scoring rubric, standalone web prompt, and GitHub Pages landing site).

## When Working in This Repository

- The canonical skill lives at `skills/cloud-medium-article-reviewer/SKILL.md` with its rubric reference at `skills/cloud-medium-article-reviewer/references/rubric.md`.
- Keep `guides/REVIEW_RUBRIC.md` and `skills/cloud-medium-article-reviewer/references/rubric.md` synchronized if you edit any Hard Gate, watchlist row, or scoring anchor.
- Follow the plain-English rules in `guides/EDITORIAL_GUIDELINES.md`: zero marketing hype, zero leaked project IDs or emails, and strictly zero Unicode em dashes (`U+2014`).
- Before publishing or packaging, validate manifests with `claude plugin validate --profile directory .` and `gemini extensions validate .`, check `install.sh` with `bash -n install.sh`, and test `docs/` with `node --check docs/app.js`.
