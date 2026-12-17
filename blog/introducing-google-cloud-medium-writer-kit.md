# Making Technical Articles Work for AI Agents: Google Cloud Medium Writer Kit

Picture a developer on a Friday afternoon asking their AI coding agent how to put a Node.js app online or fix an IAM permission error. The agent fetches a tutorial, only to find commands trapped inside screenshots, code hidden behind a paywall, or steps telling the developer to install a retired SDK.

To help contributors catch those issues before submitting, the Google Cloud Medium editorial team packaged its writing standards and rubric into an open-source skill, cross-agent plugin, and web prompt called the **Google Cloud Medium Writer Kit** (`v1.0.0`).

> **Quick Spec**
> - **Problem Solved:** Pre-check technical blog drafts and companion GitHub repositories so they work reliably for both human engineers and AI coding agents.
> - **Topics Covered by the Rubric:** Cloud Run, Vertex AI / Gemini API, BigQuery, Cloud SQL, Firebase Hosting & App Hosting, IAM, Artifact Registry (none required to run the reviewer itself).
> - **Kit Version:** `v1.0.0` (Open Agent Skills `SKILL.md` format).
> - **Supported Agents & CLI Tools:** Antigravity, Claude Code (`>= 2.1.275` for single-step `--marketplace` install; verified on `2.1.323`), Gemini CLI, Cursor, Codex, GitHub Copilot, Node.js (`npx skills`), Bash.
> - **Tested On:** December 2026 (`claude plugin validate --profile directory .`, `gemini extensions validate .`, `bash -n install.sh`, `node --check docs/app.js`).
> - **Prerequisites & Permissions:** Local Git and bash shell (or zero prerequisites when using the standalone web prompt); no Google Cloud billing or IAM permissions required.
> - **Companion Repo & Agent Handoff:** `https://github.com/rominirani/google-cloud-medium-writer` (includes `AGENTS.md`, `llms.txt`, and `./install.sh`).

---

## Why Writing for Humans and Coding Agents Now Go Together

Most technical writers already think about human clarity: start with a real scenario, explain why a tool matters, and show working code. Today, a second reader sits beside the developer: an AI assistant fetching web docs, inspecting GitHub READMEs, and executing commands on the developer's behalf.

The habits that help AI coding agents also make an article easier for humans to follow. Clear problem-first titles, explicit SDK versions, complete copy-pasteable commands, and honest troubleshooting notes save engineers time and help AI assistants recommend working Google Cloud patterns on the first try.

---

## How the Pre-Submission Reviewer Works

When you point `cloud-medium-article-reviewer` at your Markdown draft and companion repository, it runs a two-stage audit (`Step 1` Hard Gates + `Step 2` 100-Point Scorecard) using no Google Cloud APIs or GCP credentials:

1. **Stage 1 (The 5 Hard Gates):** Reads your draft and companion repo files (`README.md`, `package.json`, `AGENTS.md`, `llms.txt`) and checks five Pass/Fail blockers: leaked secrets, paywall access, SDK and CLI flag freshness, text-only code blocks, and engineering substance.
2. **Stage 2 (100-Point Scorecard & Auto-Fix):** Scores ten 10-point dimensions out of 100, quotes exact file lines wherever points are lost, and offers Auto-Fix mode to draft missing blocks before you submit.

### Stage 1: The 5 Hard Gates (Must Pass Before Publishing)

1. **G1. No Leaked Secrets or Personal IDs:** Catches API keys (`AIza...`, `sk-...`), private keys, personal emails, or hardcoded personal GCP project IDs instead of `$GOOGLE_CLOUD_PROJECT` and `.env.example`.
2. **G2. Accessible to Agents:** Staff and funded tutorials are published non-paywalled. Member-only community submissions must link near the top to a public GitHub `README.md` with the complete runnable instructions.
3. **G3. Current SDKs, Models, CLI Flags, and Auth Patterns:** Flags retired libraries (`google-generativeai`, `@google/generative-ai`), retired Gemini 1.0/1.5 or PaLM models, and downloading service account `.json` keys instead of Application Default Credentials (ADC) or Workload Identity Federation (WIF). It also flags legacy `tabledata.insertAll` and public Cloud Run deploys missing `--region`, `--quiet`, upfront `gcloud services enable`, or `--no-invoker-iam-check`.
4. **G4. Zero Screenshot-Only Code:** Confirms every CLI command, config file, SQL query, and source snippet sits inside fenced text blocks with language tags rather than images.
5. **G5. Real Engineering Substance:** Checks for genuine hands-on implementation, verified outputs, and concrete tradeoffs rather than generic summary filler.

### Stage 2: 100-Point Scorecard (10 Dimensions x 10 Points)

The reviewer scores ten dimensions (`0` to `10` each) and quotes the exact line or heading wherever points are deducted:

1. Problem-first title and self-contained headings
2. Quick Spec Block near the top of the article
3. Code completeness, placeholders, non-interactive CLI flags, and cleanup steps
4. Verification commands and expected sample outputs
5. Companion GitHub repo (`README.md`, `.env.example`, `AGENTS.md`, and `llms.txt`)
6. Plain-text descriptions for every diagram and screenshot
7. Technical accuracy and least-privilege IAM / security hygiene
8. Honest architectural tradeoffs ("When NOT to Use This")
9. Error-to-fix troubleshooting with real error messages
10. Plain-English readability with zero marketing buzzwords and zero Unicode em dashes

---

## Step 1: Install the Reviewer in Your Preferred AI Agent

Pick whichever coding agent or chat interface you already use. For skill-based tools, `./install.sh` copies only the skill or plugin bundle files and never edits `config.json` or `settings.json`. For Gemini CLI, it runs `gemini extensions link` so Gemini CLI registers the local extension in your Gemini CLI config.

### Option A: Antigravity, Cursor, Codex, or Copilot (`install.sh`)

Clone the repository and preview what will be copied before installing:

```bash
git clone https://github.com/rominirani/google-cloud-medium-writer.git
cd google-cloud-medium-writer

# Preview without writing files
./install.sh --dry-run --agent antigravity

# Install globally for your preferred tool (antigravity | claude | gemini | cursor | codex | copilot | all)
./install.sh --agent antigravity
```

Expected output from `./install.sh --dry-run --agent antigravity`:

```text
[dry-run] Would install Antigravity plugin bundle to: /Users/<you>/.gemini/config/plugins/google-cloud-medium-writer

Try this prompt in your agent once installed:
  "Use cloud-medium-article-reviewer to review draft.md and this repo before I submit to Google Cloud Medium."
```

When run without `--dry-run`, each copied skill prints `[installed] <target-path>` (or `[installed] Antigravity plugin bundle at ...` for Antigravity). To install only inside a single article repository instead of globally, pass `--project`:

```bash
./install.sh --agent cursor --project /path/to/your-article-repo
```

### Option B: Claude Code (Marketplace One-Liner or Local Test Flag)

Inside Claude Code (`>= 2.1.275`), install from the marketplace manifest in the repository:

```text
/plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer
```

You can also run the terminal CLI install, or clone the repo first to test it for a single session with `--plugin-dir .`:

```bash
# Terminal marketplace install (no clone needed)
claude plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer

# Or clone and test for one session without installing globally
git clone https://github.com/rominirani/google-cloud-medium-writer.git
cd google-cloud-medium-writer
claude --plugin-dir .
```

### Option C: Gemini CLI Extension

Install from GitHub with one command, then restart Gemini CLI:

```bash
gemini extensions install https://github.com/rominirani/google-cloud-medium-writer
```

### Option D: Universal Skills CLI (`npx skills`) or Browser Chat

For agents supporting the open `.agents/skills/` convention:

```bash
npx skills add rominirani/google-cloud-medium-writer
ls .agents/skills/cloud-medium-article-reviewer/SKILL.md
```

If you write in **ChatGPT, Gemini, or Claude.ai** on the web without a CLI or IDE, copy the single-block prompt in [guides/STANDALONE_PROMPT.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/STANDALONE_PROMPT.md) and paste your draft right below it.

### Uninstalling or Removing the Reviewer

When you want to remove the skill or plugin:

- **Antigravity:** `rm -rf ~/.gemini/config/plugins/google-cloud-medium-writer` (or `<repo>/.agents/skills/cloud-medium-article-reviewer` for project installs)
- **Claude Code:** Run `/plugin uninstall google-cloud-medium-writer` (or `rm -rf ~/.claude/skills/cloud-medium-article-reviewer`)
- **Gemini CLI:** `gemini extensions uninstall google-cloud-medium-writer` (and `rm -rf ~/.gemini/skills/cloud-medium-article-reviewer` if installed via the fallback skill copy)
- **Cursor:** `rm -rf ~/.cursor/skills/cloud-medium-article-reviewer` (or `<repo>/.cursor/skills/cloud-medium-article-reviewer`)
- **Codex:** `rm -rf ~/.codex/skills/cloud-medium-article-reviewer` (or `<repo>/.agents/skills/cloud-medium-article-reviewer`)
- **GitHub Copilot:** `rm -rf ~/.copilot/skills/cloud-medium-article-reviewer` (or `<repo>/.github/skills/cloud-medium-article-reviewer`)

---

## Step 2: Run a Pre-Submission Review and Verify Results

Open the folder containing your draft (`draft.md`) and companion repository in your AI agent, then run:

```text
Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.
```

To confirm the skill or plugin is active in your CLI before reviewing:

```bash
# Claude Code
claude plugin list

# Gemini CLI
gemini extensions list
```

When we ran `cloud-medium-article-reviewer` against an earlier draft of this very post inside Claude Code, it produced this abridged scorecard and caught real issues in our `llms.txt` and uninstall paths:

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
- Make llms.txt links absolute GitHub URLs so remote agents can resolve them.
- Fix per-project uninstall folders (.cursor/skills/, .github/skills/, .agents/skills/).
```

Reply *"Apply these fixes"* if you want Auto-Fix mode to draft missing blocks, plain-text diagram captions, or companion `AGENTS.md` and `llms.txt` files for you to verify locally.

*(Note for contributors maintaining the kit repo itself: after editing manifests, run `claude plugin validate --profile directory .` and `gemini extensions validate .` from the repo root as documented in `AGENTS.md`.)*

---

## When NOT to Use This Kit (Tradeoffs)

1. **Non-tutorial essays:** Opinion essays, community event recaps, certification reflections, and high-level announcements do not need Quick Spec Blocks, `curl` checks, or companion GitHub repos. Skip the 100-point rubric for essays and apply only the plain-English voice rules.
2. **Scores come from an LLM:** Because an AI model scores qualitative dimensions (like readability and clarity), results can vary by a few points across models and runs. Use deterministic linters (`bash -n`, `markdownlint`, `vale`) for strict mechanical checks, and run all code and CLI commands yourself before publishing.
3. **Draft privacy for unreleased posts:** Running a local agent skill or pasting into web chat sends your draft text to that model provider. Do not paste embargoed or confidential company announcements into unapproved public web chats.
4. **Google Cloud scoped and advisory:** The deprecation watchlist targets Google Cloud and Firebase APIs, so it will not catch stale AWS or Azure SDKs, and it complements rather than replaces human editorial review.
5. **Rule updates move with cloud releases:** Google Cloud SDKs, model IDs, and `gcloud` flags change regularly, so run `git pull` (or `gemini extensions update`) periodically to pull watchlist updates.

---

## Common Errors and Fixes

### 1. Installer exits with `Error: skill source directory not found at .../skills/cloud-medium-article-reviewer` or `permission denied: ./install.sh`

- **Cause:** Copying `install.sh` by itself out of the repo breaks its relative `skills/` lookup, and downloading a `.zip` archive can strip the executable permission bit. If you omit a value after `--agent` or pass a typo, the script prints `Error: --agent requires a value` or `Unsupported --agent value: <name>` (`Unknown option: <flag>` for invalid flags).
- **Fix:** Run `chmod +x install.sh` (or `bash install.sh`) from inside the cloned `google-cloud-medium-writer` repository directory.

### 2. Installed skill does not trigger on the first prompt

- **Cause:** Antigravity plugins, Gemini CLI extensions, and Claude Code global skill directories are loaded when a session starts. Asking an already-open session immediately after running `./install.sh` can miss the new files.
- **Fix:** Start a fresh chat or CLI session, or invoke the skill explicitly by name (`Use cloud-medium-article-reviewer to review draft.md`).

### 3. Hard Gate G2 fails (`Agent Accessibility`) on a Member-only draft, or G3 flags older GCP samples

- **Cause:** Medium's Member-only paywall blocks AI search crawlers from reading the article body. Meanwhile, AI models trained on older samples still suggest retired packages like `google-generativeai` or `gcloud run deploy --allow-unauthenticated`, which fails when an organization enforces Domain Restricted Sharing.
- **Fix:** Publish non-paywalled or link near the top to a public GitHub `README.md` with full steps, switch Python imports to `from google import genai` (`google-genai`), enable APIs upfront (`gcloud services enable ... --quiet`), and pass `--region "$REGION" --no-invoker-iam-check --quiet` on public Cloud Run quickstarts.

---

## Download the Kit, Guidelines, and Rubric

Browse the interactive setup guide at [https://rominirani.github.io/google-cloud-medium-writer/](https://rominirani.github.io/google-cloud-medium-writer/), read the full [Editorial Guidelines](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/EDITORIAL_GUIDELINES.md) and [Review Rubric](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/REVIEW_RUBRIC.md), or clone [rominirani/google-cloud-medium-writer](https://github.com/rominirani/google-cloud-medium-writer) and run `./install.sh` before your next Google Cloud Medium submission.
