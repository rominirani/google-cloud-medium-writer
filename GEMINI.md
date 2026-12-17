# Google Cloud Medium Writer Kit (Gemini CLI Context)

This extension bundles the `cloud-medium-article-reviewer` skill (`skills/cloud-medium-article-reviewer/SKILL.md` and `skills/cloud-medium-article-reviewer/references/rubric.md`) for reviewing technical blog drafts and companion GitHub repositories before submitting to Google Cloud Medium.

## How to Use

When the user asks to review, score, or improve an article draft, blog post, or companion repository for Google Cloud Medium:

1. Read `skills/cloud-medium-article-reviewer/SKILL.md` and `skills/cloud-medium-article-reviewer/references/rubric.md`.
2. Run the 5 Hard Gate checks (secrets/project IDs, non-paywalled access or full public README, current GCP SDKs/flags/auth, zero screenshot-only code, real engineering substance).
3. Score all 10 dimensions out of 100 using exact evidence from the draft and repo.
4. Offer Auto-Fix mode to add a Quick Spec Block, problem-first headings, non-interactive CLI flags, plain-text diagram captions, and companion `AGENTS.md` / `llms.txt`.

Keep all feedback and rewrites in plain English, free of hype buzzwords, and strictly without Unicode em dashes (`U+2014`).
