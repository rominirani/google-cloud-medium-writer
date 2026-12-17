# Google Cloud Medium Editorial and Automated Triage Rubric

This rubric supports two workflows:
1. **Writer self-check:** Contributors run `cloud-medium-article-reviewer` in their preferred AI agent before submitting a draft.
2. **Editor triage:** Editors or triage agents run the 5 Hard Gates, score the 10 dimensions out of 100, and draft a clear response.

---

## Part 1: The 5 Hard Gates (Pass / Fail)

A submission **cannot be published** until all 5 Hard Gates pass, regardless of its numeric score.

| Gate | Requirement | How to Check | Failure Action |
| :--- | :--- | :--- | :--- |
| **G1. No Leaked Secrets or Personal IDs** | Zero API keys, OAuth secrets, service account JSON blocks, private emails, or personal GCP project IDs. | Scan code and config blocks for `AIza...`, `sk-...`, `BEGIN PRIVATE KEY`, hardcoded project IDs instead of `$GOOGLE_CLOUD_PROJECT`. | **Block immediately.** Request sanitization before review continues. |
| **G2. Accessible to Agents (Non-Paywalled)** | Official/commissioned posts are non-paywalled. External Member-only posts include a public companion GitHub README with complete runnable instructions. | Check Medium paywall status and verify public GitHub README completeness if paywalled. | **Hold for fix.** Ask author to remove paywall or publish full steps in public repo README. |
| **G3. Current SDKs, Models, CLI Flags & Auth Patterns** | Uses currently supported SDKs, APIs, model IDs, non-interactive CLI flags, and modern auth (ADC, attached service accounts, or Workload Identity Federation rather than downloaded JSON keys). | Verify imports, package names, model IDs, APIs, and CLI commands against current official Google Cloud / Firebase docs (mark `[VERIFY_AGAINST_DOCS]` if offline), rather than relying on a static list. | **Request revisions** with verified current SDK, flag, or auth pattern. |
| **G4. Zero Screenshot-Only Code** | All CLI commands, YAML/JSON configs, SQL, and code snippets appear in fenced text code blocks. Screenshots may illustrate UI or output only as a supplement. | Inspect images/screenshots or draft image references for code/terminal text missing from fenced text blocks. | **Request revisions** to convert code screenshots into fenced text blocks. |
| **G5. Real Engineering Substance** | Demonstrates genuine hands-on implementation, architectural reasoning, or verified debugging. Not generic AI-generated summaries, thin press-release rewrites, or promotional fluff. | Check for concrete setup details, real outputs, specific constraints, and absence of hollow buzzword filler. | **Decline** thin/AI-slop or promotional submissions politely. |

---

## Part 2: 100-Point Scoring Rubric (10 Dimensions x 10 Points)

Score each dimension at **0 (Missing/Broken)**, **5 (Partial)**, or **10 (Complete & Agent-Ready)**, using intermediate integers (such as 3 or 7) when helpful.

| # | Dimension | 0 Points (Missing / Broken) | 5 Points (Partial) | 10 Points (Complete & Agent-Ready) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Problem-First Title, Headings & Chunking** | Vague or hype-filled title; clever headings that make no sense out of context. | Clear title, but assumes reader already picked GCP or uses generic headings (*"Setup"*, *"Conclusion"*). | Literal, problem-first title (retrievable on cloud-agnostic queries) plus self-contained headings. |
| **2** | **Quick Spec Block & Stack Metadata** | No summary of services, versions, tested date, or IAM roles anywhere near the top. | Mentions services in prose, but lacks SDK versions, tested date, or IAM prerequisites. | Clean Quick Spec Block near the top with problem, GCP services, SDK/CLI versions, tested date, IAM roles, and repo link. |
| **3** | **Code Completeness & CLI Flags** | Major snippets omitted (`// TODO`), missing imports, or broken syntax. | Mostly runnable snippets, but misses dependency versions, env setup, or non-interactive flags (`--region`, `--quiet`). | Complete fenced blocks with language tags, `$GOOGLE_CLOUD_PROJECT` placeholders, imports, pinned deps, non-interactive flags, and cleanup commands. |
| **4** | **Verification Steps & Expected Outputs** | Runs commands or deploys services with zero test, `curl`, or output verification. | Mentions "check the console" without a reproducible command or expected output. | Includes explicit verification commands (`curl`, `gcloud ... describe`, test script) and sample expected output. |
| **5** | **Companion Repo, `llms.txt` & Handoff** | Multi-file app with no GitHub repo (or broken/404 link). | Public repo exists, but lacks `.env.example`, pinned deps, `PORT` conventions, or clear README. | Public repo with `README.md`, pinned deps, `.env.example`, cleanup steps, `AGENTS.md`/`SKILL.md`, and `llms.txt`. |
| **6** | **Visual & Diagram Text Accessibility** | Architecture diagram or console screenshot has no caption or text explanation. | Has a short generic label (*"Architecture diagram"*), without explaining flow or auth. | Every diagram/screenshot has a clear 2 to 3 sentence text caption explaining components, data flow, and trust boundaries. |
| **7** | **Technical Accuracy & Security/IAM Hygiene** | Uses overly broad IAM (`roles/owner`, `allUsers` without reason) or inaccurate product behavior. | Works technically, but relies on broad roles (`roles/editor`), unverified legacy flags, or skips security notes. | Verified against current official docs; uses least-privilege IAM, ADC/WIF, Secret Manager, current documented flags, and clear security boundaries. |
| **8** | **Architectural Clarity & Honest Tradeoffs** | Presents one tool as universally "best" with zero mention of limits or alternatives. | Mentions one caveat in passing, without helping readers decide when to use something else. | Includes a clear mental model plus a "When NOT to Use This / Tradeoffs" section (cost, latency, limits, alternatives). |
| **9** | **Troubleshooting & Error-to-Fix Coverage** | Zero troubleshooting guidance or common pitfalls documented. | Mentions vague tips (*"watch out for permissions"*) without exact error strings. | Documents 2+ concrete failure modes with exact error strings and verified fixes. |
| **10** | **Human Readability & Plain-English Quality** | Dense wall of text, AI-slop clichés, hype adjectives, heavy jargon, or em dashes. | Readable, with minor throat-clearing intros, buzzwords, or undefined acronyms. | Plain-English peer tone, everyday scenario first, acronyms defined on first use, zero hype, zero em dashes (`U+2014`). |

---

## Part 3: Triage Thresholds & Automated Actions

| Total Score | Hard Gates | Verdict | Automated Agent Action | Editor Effort |
| :--- | :--- | :--- | :--- | :--- |
| **85 - 100** | All 5 Pass | **Publish Ready (Accept)** | Queue for final editor sign-off; draft short accept note and suggest tags. | ~1 minute scan |
| **65 - 84** | All Pass (or 1 fixable Gate like G2/G3/G4) | **Revision Requested** | Draft specific, line-referenced revision checklist (and ready-to-paste Quick Spec Block or captions to make fixing easy). | ~2 minutes review |
| **< 65** | Any | **Major Rewrite / Not Ready (or Decline)** | If strong core engineering exists, send focused rewrite checklist. If thin AI fluff, product promo, or ungrounded, draft polite decline. | ~1 minute review |

---

## Part 4: Copy-Paste Author Feedback Templates

### Template A: Accept (Score >= 85, All Gates Pass)

> Hi `<Author Name>`,
>
> Thanks for submitting `<Article Title>` to Google Cloud Medium. We reviewed the draft and are happy to accept and publish it.
>
> What stood out: `<1-2 specific sentences naming what works well, such as clear runnable steps, current SDK usage, and helpful troubleshooting notes>`.
>
> Before or right after we hit publish, please make sure `<optional minor polish, or delete this line if none>`. Thanks again for sharing what you built with the community.
>
> Best,
> Google Cloud Medium Editorial Team

### Template B: Revision Requested (Fixable Hard Gate or Score 65-84)

> Hi `<Author Name>`,
>
> Thanks for submitting `<Article Title>` to Google Cloud Medium. The core walkthrough is promising, and we would love to publish it once a few items are updated so both human readers and AI coding agents can follow it reliably.
>
> Please update the following items:
> 1. **<Gate or Dimension Name>:** `<Exact issue observed and exact fix needed, e.g., Replace google-generativeai with the current google-genai SDK and update the code snippets.>`
> 2. **<Gate or Dimension Name>:** `<Exact fix needed, e.g., Add a short Quick Spec Block near the top with SDK versions, tested date, and required IAM roles.>`
> 3. **<Gate or Dimension Name>:** `<Exact fix needed, e.g., Add a 2-sentence text caption below your architecture diagram explaining the data flow and auth boundary.>`
>
> Tip: You can also run our open-source `cloud-medium-article-reviewer` skill in your AI agent to check and auto-format these items before resubmitting.
>
> Once updated, please reply or resubmit to the queue and we will take a fresh look right away.
>
> Best,
> Google Cloud Medium Editorial Team

### Template C: Polite Decline (Thin AI Fluff, Promotional, or Off-Scope)

> Hi `<Author Name>`,
>
> Thank you for submitting `<Article Title>` to Google Cloud Medium. After reviewing the draft against our current editorial standards, we are unable to accept it in its current form.
>
> Specifically, Google Cloud Medium prioritizes hands-on, verifiable engineering guides with working code, concrete architectural tradeoffs, and reproducible steps rather than `<high-level product overviews / generic summaries / promotional posts>`.
>
> If you put together a deeper walkthrough showing real implementation code, exact commands, and lessons learned from running it on Google Cloud, feel free to submit a new draft.
>
> Best,
> Google Cloud Medium Editorial Team
