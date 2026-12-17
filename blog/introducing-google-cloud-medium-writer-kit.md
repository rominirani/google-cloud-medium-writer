# Fighting AI Slop While Writing for Both Humans and AI Agents: The Google Cloud Medium Writer Kit

![Two software engineers collaborating at a desk with a laptop and a floating AI assistant transforming code into a verified cloud deployment](https://raw.githubusercontent.com/rominirani/google-cloud-medium-writer/main/docs/hero-illustration.jpg)

*Illustration: Two engineers reviewing a tutorial draft and working code together while an AI assistant helps verify the deployment path.*

Earlier in 2026, I wrote a candid reflection on [Managing a Tech Publication in the Age of AI](https://iromin.medium.com/managing-a-tech-publication-in-the-age-of-ai-a3bd73f52069) after watching the submission queue for Google Cloud Medium change dramatically. Smooth, grammatically clean drafts kept showing up in bulk, yet many of them had no working code, pasted screenshots instead of terminal commands, or repeated outdated setup advice from years ago.

At the same time, a second shift arrived in how developers actually read technical tutorials. Instead of only opening ten browser tabs themselves, engineers now ask coding agents to look up a deployment pattern, inspect a companion repository, and get them to a live URL on the first try.

To help contributors beat low-effort AI filler and write posts that work reliably for both human readers and AI coding agents, we packaged our editorial standards, 100-point rubric, and automated pre-submission skill into the open-source **Google Cloud Medium Writer Kit** (`v1.0.0`).

> **Quick Spec**
> - **Problem Solved:** Pre-check technical blog drafts and companion GitHub repositories before submission so they defeat AI slop, satisfy human readers, and work reliably for AI coding agents.
> - **Topics Covered by the Rubric:** Any Google Cloud or Firebase workflow (Cloud Run, Vertex AI, Gemini API, BigQuery, Cloud SQL, IAM, Artifact Registry, Firebase Hosting & App Hosting); no cloud account required to run the reviewer.
> - **Kit Version:** `v1.0.0` (Open Agent Skills `SKILL.md` format).
> - **Supported Agents & Tools:** Antigravity Plugin, Claude Code (`>= 2.1.275` for single-step `--marketplace` install; verified on `2.1.323`), Cursor, OpenAI Codex CLI, GitHub Copilot, `npx skills`, and any browser AI chat (`STANDALONE_PROMPT.md`).
> - **Tested On:** December 2026 (`claude plugin validate --profile directory .`, `bash -n install.sh`, `node --check docs/app.js`, and live dogfood runs on Claude Code).
> - **Interactive Site:** `https://rominirani.github.io/google-cloud-medium-writer/`
> - **Companion Repo & Installer:** `https://github.com/rominirani/google-cloud-medium-writer` (includes `AGENTS.md`, `llms.txt`, and `./install.sh`).

---

## What Medium's 2026 Commentary Got Right About AI Slop

If you have spent time editing or reading technical blogs in 2026, you did not imagine the flood of repetitive articles. Across Medium's 2026 reports and year-end discussions on writing and AI, a clear consensus emerged about what actually separates valuable work from noise.

In Medium's [State of Writing 2026](https://medium.com/state-of-writing-2026.pdf) report, created with The Harris Poll across more than 1,000 U.S. writers and summarized in [We Asked 1,000 Writers About the State of Writing in 2026](https://medium.com/blog/we-asked-1-000-writers-about-the-state-of-writing-in-2026-ai-writing-for-profit-and-more-8a1233819439), roughly 71% of respondents reported using AI somewhere in their writing workflow for brainstorming, outlining, or editing. Yet the same report highlighted deep skepticism toward one-click, fully automated prose, both from readers and from writers judging their own drafts.

Medium CEO Tony Stubblebine captured this split in two practical ideas across his [FAQ for a Complicated Love-Hate Relationship With AI](https://coachtony.medium.com/faq-for-a-complicated-love-hate-relationship-with-ai-7f9bd6b4fe1f) and community feedback threads like [How Can Writers Use AI to Tell Human Stories?](https://medium.com/blog/we-want-your-feedback-how-can-writers-use-ai-to-tell-human-stories-eb9dee926f2e):

1. **The Barbell Effect:** Content online is pulling toward two opposite ends. Automated, context-free AI slop pools at one end, while authentic, lived human expertise sits at the other, squeezing out generic middle-tier listicles.
2. **The Real Editorial Filter:** As Stubblebine put it, the operational challenge is not simply how much automated slop gets generated, but *"how much slop our readers are seeing."* Human editors and publication standards act as the firewall protecting reader trust.
3. **AI as Scaffolding, Not a Ghostwriter:** Medium's 2026 year-end retrospectives, including [Stories We Loved in 2026](https://medium.com/blog/stories-we-loved-in-2026-55b814df4c46) and [Why Writing Still Wins](https://medium.com/blog/why-writing-still-wins-e30464f2a650), pointed back to the same conclusion. Readers still show up for *"writing is thinking"*: honest mistakes, hard-won lessons, and a human voice anchored in real experience. AI helps best when it acts as scaffolding and a strict reviewer rather than writing the story for you.

On Google Cloud Medium, we saw the exact technical version of that barbell effect every week. Generic summaries of product announcements feel hollow in seconds, whereas a post by an engineer who deployed a real service, hit an IAM permission wall, fixed it, and shared the exact command gets read, bookmarked, and trusted.

---

## The Surprising Twist: Fighting AI Slop Also Wins With AI Coding Agents

Here is the part many technical writers miss. When people think about writing for AI agents, they sometimes picture stuffing keywords into a page to game a bot. In practice, the exact opposite is true.

Human engineers and AI coding agents reject the same shortcuts and reward the same craft. When a coding agent searches the web or inspects a companion GitHub repository to help a developer ship software, smooth fluff fails immediately, and real engineering proof stands out.

| AI Slop Pattern | Why Human Engineers Bounce | Why AI Coding Agents Fail or Skip It |
|---|---|---|
| **Hype openings and vague prose** | Three paragraphs of *"In today's fast-paced cloud landscape..."* waste time before answering the problem. | Vector chunking retrieves noise; the agent has no stack version, prerequisites, or clear decision boundary. |
| **Commands trapped inside screenshots** | Readers on phones or terminals cannot copy-paste a 5-line `gcloud` command cleanly. | Text-first fetchers and coding agents cannot reliably parse code from images and often hallucinate missing flags. |
| **Untested snippets and retired SDKs** | Following a tutorial that breaks on step 2 with a deprecated import destroys trust. | The agent hits a failing command in the terminal loop, burns retries, and switches to another platform or guide. |
| **Paywalled instructions with no public repo** | Non-member engineers hit a wall right before seeing the working implementation. | External crawlers and coding agents cannot read past paywalls, so they skip the post completely. |
| **Zero tradeoffs or error handling** | One-sided praise leaves teams blind to cold starts, billing rules, or org policy traps. | The agent cannot tell whether the pattern fits the user's stack or recover when a real error occurs. |

Notice what that table proves. The hardest things for one-click AI slop to fake, such as tested SDK versions, actual verification outputs, honest limits ("When NOT to Use This"), and real error messages you hit at 4 PM, are the exact signals that help both humans and AI agents succeed on the first try.

---

## Inside the Standards: The 5 Hard Gates and 100-Point Rubric

Rather than asking contributors to memorize a 15-page style manual, we structured our standards into two straightforward layers inside [EDITORIAL_GUIDELINES.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/EDITORIAL_GUIDELINES.md) and [REVIEW_RUBRIC.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/REVIEW_RUBRIC.md).

### Stage 1: The 5 Hard Gates (Pass or Fail Before Publishing)

Any tutorial must clear all five Hard Gates before publication, regardless of its numeric score:

1. **G1. No Leaked Secrets or Personal IDs:** Zero API keys (`AIza...`, `sk-...`), private key blocks, personal emails, or hardcoded personal GCP project IDs instead of `$GOOGLE_CLOUD_PROJECT`, `$REGION`, and `.env.example`.
2. **G2. Accessible to Agents:** Staff and funded posts are published non-paywalled. External Member-only community submissions must link near the top to a public GitHub `README.md` containing the complete runnable instructions.
3. **G3. Current SDKs, Models, CLI Flags, and Auth Patterns:** Uses currently supported SDKs, APIs, model IDs, non-interactive CLI flags, and modern auth (such as Application Default Credentials, attached service accounts, or Workload Identity Federation rather than downloading long-lived JSON keys). Instead of checking a frozen static list of deprecated versions, the reviewer verifies the draft's actual imports, models, and commands against current official Google Cloud and Firebase docs (or marks offline checks `[VERIFY_AGAINST_DOCS]`).
4. **G4. Zero Screenshot-Only Code:** Every CLI command, config file, SQL query, and code block sits inside fenced Markdown with language tags. Screenshots only supplement working text.
5. **G5. Real Engineering Substance:** The draft demonstrates genuine hands-on implementation, verified command outputs, or architectural tradeoffs rather than thin summary fluff. Gate G5 is our direct editorial firewall against automated AI slop.

### Stage 2: 100-Point Scorecard (10 Dimensions x 10 Points)

Once the gates pass, the reviewer scores ten practical dimensions (`0` to `10` each) and quotes exact lines wherever points are lost:

1. **Problem-first titles, headings, and chunking:** Title leads with the engineering problem (retrievable even when a developer has not picked a cloud product yet), and headings make sense on their own out of context.
2. **Quick Spec Block:** A compact summary near the top listing problem solved, cloud services, versions, tested date, IAM prerequisites, and companion repo link.
3. **Code completeness and CLI flags:** Full imports, pinned dependencies, placeholders, non-interactive flags (`--region`, `--quiet`), and cleanup commands.
4. **Verification steps and expected outputs:** Reproducible `curl`, CLI `describe`, or test checks showing what success actually looks like.
5. **Companion repo and agent handoff:** Public repository with `README.md`, pinned dependencies, `.env.example`, `AGENTS.md`, and `llms.txt`.
6. **Visual and diagram text accessibility:** Every diagram or screenshot includes a 2 to 3 sentence plain-text caption explaining components, flow, and auth boundaries.
7. **Technical accuracy and IAM hygiene:** Matches current official documentation, uses least-privilege IAM, and applies secure defaults.
8. **Architectural clarity and honest tradeoffs:** Plain-English mental model paired with a dedicated "When NOT to Use This (Tradeoffs)" section.
9. **Troubleshooting and error-to-fix coverage:** At least two real failure modes with exact error strings and verified fixes.
10. **Human readability and plain-English quality:** Relatable scenario first, acronyms defined on first use, zero hype superlatives, zero throat-clearing intros, and strictly zero Unicode em dashes (`U+2014`).

---

## Using AI as Scaffolding, Not a Ghostwriter: The Writer Kit

![Three-step pre-submission workflow from rough draft with warnings and padlock, through code and checklist scanning, to a verified document ready for humans and AI agents](https://raw.githubusercontent.com/rominirani/google-cloud-medium-writer/main/docs/workflow-illustration.jpg)

*Workflow summary: A contributor points the reviewer skill (or standalone web prompt) at a rough draft and optional companion repository. The reviewer checks five Pass/Fail Hard Gates first, scores ten dimensions out of 100 with exact line citations, and offers Auto-Fix mode to generate missing metadata blocks, plain-text captions, or companion handoff files.*

Think of the **Google Cloud Medium Writer Kit** as a practical safety harness you run *after* you have done the real engineering work and written your draft in your own voice. It never invents architecture stories for you. Instead, it acts like a careful peer editor who catches a leaked project ID, a missing Quick Spec Block, an interactive CLI flag that would hang a coding agent, or three stale AI-sounding filler sentences before you hit submit.

You can browse the interactive setup guide at [https://rominirani.github.io/google-cloud-medium-writer/](https://rominirani.github.io/google-cloud-medium-writer/) or grab the repository at [https://github.com/rominirani/google-cloud-medium-writer](https://github.com/rominirani/google-cloud-medium-writer). Pick whichever tool fits how you work.

### Option 1 (Fastest, Zero Install): Standalone Web Chat Prompt

If you prefer not to install plugins or CLI skills, open the yellow **Just Want the Prompt?** card on [https://rominirani.github.io/google-cloud-medium-writer/#quick-prompt](https://rominirani.github.io/google-cloud-medium-writer/#quick-prompt) (or view [guides/STANDALONE_PROMPT.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/STANDALONE_PROMPT.md)) and click **Copy Full Prompt**.

Paste that block into ChatGPT, Gemini, or Claude.ai on the web, paste your article draft underneath `[PASTE YOUR DRAFT HERE]`, and you get the exact same 5-Gate check and 100-point scorecard in one reply.

### Option 2: Antigravity Plugin

Clone the repository, preview what the installer copies without writing anything to disk, and install the Antigravity plugin bundle (`plugin.json`, logo, and `cloud-medium-article-reviewer` skill):

```bash
git clone https://github.com/rominirani/google-cloud-medium-writer.git
cd google-cloud-medium-writer

# Preview files without modifying disk
./install.sh --dry-run --agent antigravity

# Install the Antigravity plugin bundle
./install.sh --agent antigravity
```

Expected output from `--dry-run`:

```text
[dry-run] Would install Antigravity plugin bundle to: /Users/<you>/.gemini/config/plugins/google-cloud-medium-writer

Try this prompt in your agent once installed:
  "Use cloud-medium-article-reviewer to review draft.md and this repo before I submit to Google Cloud Medium."
```

`install.sh` copies only the plugin or skill files and never edits `config.json` or `settings.json`. Open a fresh Antigravity session (or pass `--project /path/to/your-article-repo` for a repo-local install) and ask it to review your draft.

### Option 3: Claude Code Plugin or Marketplace

Inside Claude Code (`>= 2.1.275`), install directly from the repository marketplace manifest:

```text
/plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer
```

You can also install from your terminal, or clone the repo first and test it for a single CLI session with `--plugin-dir .`:

```bash
# Terminal marketplace install (no clone required)
claude plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer

# Verify it is active
claude plugin list
```

### Option 4: Cursor, OpenAI Codex CLI, GitHub Copilot, and `npx skills`

Because `cloud-medium-article-reviewer` follows the open Agent Skills directory format (`SKILL.md` plus `references/rubric.md`), you can install it across other coding tools globally or inside a single tutorial repository:

```bash
# Universal open Agent Skills CLI
npx skills add rominirani/google-cloud-medium-writer
ls .agents/skills/cloud-medium-article-reviewer/SKILL.md

# Or install per agent with install.sh
./install.sh --agent cursor --project /path/to/your-article-repo
./install.sh --agent codex
./install.sh --agent copilot --project /path/to/your-article-repo
```

### Step 2: Run the Review and Optionally Apply Fixes

Once installed, open your article folder and run:

```text
Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.
```

If you want to remove the skill later, each target is easy to clean up:
- **Antigravity:** `rm -rf ~/.gemini/config/plugins/google-cloud-medium-writer` (or `<repo>/.agents/skills/cloud-medium-article-reviewer`)
- **Claude Code:** `/plugin uninstall google-cloud-medium-writer` (or `rm -rf ~/.claude/skills/cloud-medium-article-reviewer`)
- **Cursor / Codex / Copilot:** Delete the matching `cloud-medium-article-reviewer` folder in `~/.cursor/skills/`, `~/.codex/skills/`, `~/.copilot/skills/`, or your repository's `.cursor/skills/`, `.agents/skills/`, or `.github/skills/` directory.

---

## Eating Our Own Dogfood: What the Reviewer Caught on Our Own Draft

Before sharing this kit publicly, we ran the packaged plugin (`claude --plugin-dir .`) against our own announcement draft and repository files to see whether the reviewer actually found useful mistakes rather than nodding along politely.

On the very first pass, our own skill rejected premature approval and scored the draft **75 / 100 (`Revision Requested`)**, catching several genuine issues we had overlooked:
- `llms.txt` omitted `install.sh` and `docs/`, leaving remote agents without the main entry points.
- Our earlier draft did not show uninstall commands or exact terminal error strings in Troubleshooting.
- After fixing those, a second live review scored **84 / 100** and caught even subtler bugs: `install.sh --agent` with a missing value exited silently under `set -e` instead of printing an error message, `llms.txt` used relative links that break if an agent fetches `llms.txt` standalone, and our per-project uninstall instructions assumed `.agents/skills/` for Cursor and Copilot instead of `.cursor/skills/` and `.github/skills/`.

Here is an abridged slice of that real second-run scorecard:

```text
## 1. Verdict & Score
Revision Requested: 84 / 100 (5/5 Hard Gates pass)

## 2. Hard Gates
G1 No Leaked Secrets or Personal IDs: PASS
G2 Accessible to Agents: PASS
G3 Current SDKs, Models, CLI Flags & Auth: PASS
G4 Zero Screenshot-Only Code: PASS
G5 Real Engineering Substance: PASS

## 4. Top Fixes Flagged
- Fix ./install.sh --agent when called with a missing value under set -e.
- Make llms.txt links absolute GitHub URLs so remote agents can resolve them.
- Fix per-project uninstall folders (.cursor/skills/, .github/skills/, .agents/skills/).
```

Those catches turned an average README and draft into something genuinely reliable when someone copies a command into their terminal. That is the exact role AI should play for writers: catching blind spots while leaving the engineering judgment and voice to the author.

---

## When NOT to Use This Kit (Honest Tradeoffs)

1. **Personal essays and opinion pieces:** Career reflections, community event recaps, and leadership essays do not need Quick Spec Blocks, `curl` checks, or companion GitHub repos. Skip the 100-point tutorial rubric for non-code posts and focus only on plain-English readability.
2. **Scores come from an LLM:** Because an AI model scores qualitative dimensions like clarity and readability, totals can vary by a few points across models and runs. Use deterministic tools (`bash -n`, `node --check`, `markdownlint`, `vale`) for strict formatting rules, and test every command in your own terminal before publishing.
3. **Draft privacy for unreleased announcements:** Pasting a draft into a public web chat or running an external coding agent sends your text to that model provider. Do not paste embargoed or confidential posts into unapproved browser chats.
4. **Google Cloud scoped and docs-verified:** Gate G3 evaluates against current Google Cloud and Firebase documentation rather than AWS or Azure deprecation rules, and the skill assists human editorial judgment rather than replacing it.

---

## Common Errors and Fixes

### 1. Installer exits with `Error: skill source directory not found at .../skills/cloud-medium-article-reviewer` or `permission denied: ./install.sh`

- **Cause:** Copying `install.sh` by itself outside the cloned repository breaks its relative `skills/` lookup, and downloading a `.zip` archive can strip executable permissions. Omitting a value after `--agent` prints `Error: --agent requires a value` (while typos print `Unsupported --agent value: <name>` or `Unknown option: <flag>`).
- **Fix:** Run `chmod +x install.sh` (or `bash install.sh`) from inside the cloned `google-cloud-medium-writer` folder.

### 2. The agent does not trigger `cloud-medium-article-reviewer` right after install

- **Cause:** Antigravity plugins and global skill folders are typically indexed when a new chat or CLI session starts, so an already-open session may not see newly copied files.
- **Fix:** Start a fresh session, confirm `SKILL.md` is present in your target directory, or reference the skill explicitly by name (`Use cloud-medium-article-reviewer to review draft.md`).

### 3. Hard Gate G2 fails on a Member-only draft, or G3 flags outdated Google Cloud examples

- **Cause:** Medium's Member paywall prevents external coding agents and public crawlers from reading the article body. Separately, older tutorials often carry deprecated client libraries or interactive CLI snippets that fail in automated runs.
- **Fix:** Publish tutorials non-paywalled (or link near the top to a public GitHub `README.md` with full setup steps), and verify your imports, model IDs, auth flows (ADC or Workload Identity Federation), and non-interactive CLI flags against current official Google Cloud documentation before submitting.

---

## What to Read and Try Next

1. Try the 1-click prompt or pick your coding agent at [Google Cloud Medium Writer Kit](https://rominirani.github.io/google-cloud-medium-writer/) and [github.com/rominirani/google-cloud-medium-writer](https://github.com/rominirani/google-cloud-medium-writer).
2. Read the complete contributor checklist in [EDITORIAL_GUIDELINES.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/EDITORIAL_GUIDELINES.md).
3. Read Medium's broader 2026 perspectives on writing and AI: [Managing a Tech Publication in the Age of AI](https://iromin.medium.com/managing-a-tech-publication-in-the-age-of-ai-a3bd73f52069), [We Asked 1,000 Writers About the State of Writing in 2026](https://medium.com/blog/we-asked-1-000-writers-about-the-state-of-writing-in-2026-ai-writing-for-profit-and-more-8a1233819439), [FAQ for a Complicated Love-Hate Relationship With AI](https://coachtony.medium.com/faq-for-a-complicated-love-hate-relationship-with-ai-7f9bd6b4fe1f), and [Why Writing Still Wins](https://medium.com/blog/why-writing-still-wins-e30464f2a650).
