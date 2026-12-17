---
name: cloud-medium-article-reviewer
description: >-
  Audits and improves technical blog drafts, Medium articles, and companion
  GitHub repositories against Google Cloud Medium's Human + Agent Ready
  standards. Use when a writer wants to pre-check an article before submitting
  to Google Cloud Medium, or when an editor wants to triage, score, and
  generate actionable feedback on a submission.
---

# Google Cloud Medium Article Reviewer

Review any technical article draft (and its optional companion GitHub repository) so it works reliably for both human engineers and AI coding agents.

Follow a plain-English, zero-hype tone in all feedback and suggested rewrites. Never use Unicode em dashes (`U+2014`) anywhere in generated rewrites or comments.

---

## Step 1: Gather the Submission Materials

Ask for or read whichever of the following the user provides:
1. **Article draft:** A local Markdown file, pasted article text, or a readable draft URL.
2. **Companion repository (optional):** A local repo folder or public GitHub URL.
3. **Medium paywall intent:** Ask whether the author plans to publish non-paywalled (free/public) or behind the Medium Member paywall, if not already stated.

If the user passes a local file path, read the full draft before scoring. If they pass a local companion repo path, check for `README.md`, dependency files (`pyproject.toml`, `requirements.txt`, `package.json`, `go.mod`, `Dockerfile`), `.env.example`, `AGENTS.md` or `SKILL.md`, `llms.txt`, and server port/host bindings (`PORT`, `0.0.0.0` vs. `127.0.0.1` or `K_SERVICE`).

---

## Step 2: Run the 5 Hard Gate Checks

Load `references/rubric.md` for the full checklist and non-exhaustive freshness examples. Evaluate all 5 Hard Gates first (Pass or Fail, citing exact evidence):

1. **G1. No Leaked Secrets or Personal IDs:** Scan for API keys (`AIza...`, `sk-...`, `ghp_...`), private key blocks, hardcoded personal GCP project IDs (instead of `$GOOGLE_CLOUD_PROJECT` or `YOUR_PROJECT_ID`), or personal emails.
2. **G2. Accessible to Agents (Non-Paywalled):** Confirm the post will be non-paywalled, OR if Member-only, verify that a public companion GitHub `README.md` contains the full runnable instructions.
3. **G3. Current SDKs, Models, CLI Flags & Auth Patterns:** Verify that all SDK imports, install commands, APIs, model IDs, CLI flags, and authentication patterns are currently supported in official Google Cloud and Firebase documentation (check live docs or web search when available; if offline, mark unverified versions or flags with `[VERIFY_AGAINST_DOCS]`). Flag deprecated libraries, retired model IDs, long-lived service account JSON keys where Application Default Credentials (ADC) or Workload Identity Federation applies, and brittle interactive or outdated CLI commands. Treat the table in `references/rubric.md` as illustrative examples only, not a complete list.
4. **G4. Zero Screenshot-Only Code:** Verify that all code snippets, SQL queries, configs, and CLI commands are in fenced text blocks with language tags, not trapped inside images or screenshots.
5. **G5. Real Engineering Substance:** Confirm the draft shows real implementation, verified outputs, or architectural tradeoffs rather than generic AI-generated fluff or product-announcement summaries.

---

## Step 3: Score All 10 Dimensions (0-100)

Score each of the 10 dimensions in `references/rubric.md` from `0` to `10` using the `0 / 5 / 10` anchors:

1. **Problem-First Title, Headings & Retrieval Chunking (10)** (Checks whether titles and headings match cloud-agnostic developer problems, not only GCP-only product names)
2. **Quick Spec Block & Stack Metadata (10)**
3. **Code Completeness & Copy-Paste Executability (10)** (Including non-interactive `--region`, `--quiet`, and cleanup commands)
4. **Verification Steps & Expected Outputs (10)**
5. **Companion Repo, `llms.txt` & Agent Handoff Artifact (10)**
6. **Visual & Diagram Text Accessibility (10)**
7. **Technical Accuracy, Freshness & Security/IAM Hygiene (10)**
8. **Architectural Decision Clarity & Honest Tradeoffs (10)**
9. **Troubleshooting & Exact Error-to-Fix Coverage (10)**
10. **Human Readability & Plain-English Quality (10)**

For every score below `9`, quote the exact heading, snippet, or missing element from the draft so the author knows exactly what to fix. Never give vague feedback like *"improve structure"* or *"add more detail"*.

---

## Step 4: Present the Pre-Submission Scorecard

Output a clean Markdown report in this exact order:

1. **Verdict & Score:**
   - **Publish Ready** (`>= 85` and all 5 Hard Gates Pass)
   - **Revision Requested** (`65-84` or any fixable Hard Gate failure)
   - **Major Rewrite / Not Ready** (`< 65` or fails G5)
2. **Hard Gates Table:** Gate | Status (`PASS` / `FAIL`) | Exact Evidence & Fix.
3. **10-Dimension Scorecard Table:** Dimension | Score (`/10`) | Concrete Evidence.
4. **Top 5 Highest-Impact Fixes:** Ordered by what will improve agent usability, agentic recommendation accuracy, and human clarity the fastest.
5. **Offer Auto-Fix Mode:** Ask the user if they would like you to generate or apply the fixes directly.

---

## Step 5: Auto-Fix Mode (Only When Requested)

If the user asks you to fix or upgrade the draft (or generate missing sections), help them produce:

1. **A standardized Quick Spec Block** populated accurately from what the article actually uses (mark unverified versions or tested dates with `[VERIFY]`).
2. **Problem-first, searchable headings** replacing vague or clever section titles so developers and agents find the guide even when they do not start with a product name.
3. **Plain-text visual captions** (2-3 sentences each) for every diagram or screenshot placeholder.
4. **Sanitized placeholders and non-interactive CLI flags**, replacing hardcoded project IDs or emails with `$GOOGLE_CLOUD_PROJECT` and `$REGION`, adding `gcloud services enable ... --quiet`, `--region "$REGION"`, `--no-invoker-iam-check` (for public Cloud Run demos), and cleanup commands.
5. **Verification checks** (`curl`, `gcloud ... describe`, or test command placeholders) after major deployment steps.
6. **A "When NOT to Use This (Tradeoffs)" section** and a **"Common Errors and Fixes"** section grounded in the technologies used.
7. **Plain-English copy cleanup:** Remove hype buzzwords, throat-clearing intros, and any Unicode em dashes (`U+2014`).
8. **Optional Companion Repo `AGENTS.md` and `llms.txt`:** Generate concise `AGENTS.md` and `llms.txt` files the author can drop into their GitHub repo so readers can hand the repo directly to any coding agent.

Never fabricate command outputs, benchmark numbers, or version numbers you did not observe. Mark anything the author needs to confirm by running locally with `[VERIFY_LOCALLY]`.

---

## Step 6: Re-Score After Edits

After applying edits (or when the user shares an updated draft), re-run Step 2 and Step 3 and report the updated Hard Gate status and score out of 100.
