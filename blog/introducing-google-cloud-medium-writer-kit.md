# Beyond AI Slop: Introducing the Google Cloud Medium Writer Kit for Humans and Coding Agents

![Two software engineers collaborating at a desk with a laptop and a floating AI assistant transforming code into a verified cloud deployment](https://raw.githubusercontent.com/rominirani/google-cloud-medium-writer/main/docs/hero-illustration.jpg)

*Illustration: Two engineers reviewing a tutorial draft and working code together while an AI assistant helps verify the deployment path.*

In our [Google Cloud Medium 2026 Year-End Review]([INSERT_2026_YEAR_IN_REVIEW_URL]), we celebrated crossing **2,015 articles** in a single calendar year for the first time, reaching **2.84 million views** and nearly **1 million reads (993K)** across **79,000 followers**. Even more encouraging, external contributors from around the world wrote **853 articles** (42.3% of the publication, up 29% year over year and more than 7x our 2022 volume), all 100% free and non-paywalled.

Alongside those milestones, reviewing more than 2,000 submissions forced an honest conversation from the editor's chair (continuing what I started in [Managing a Tech Publication in the Age of AI](https://medium.com/@iromin/managing-a-tech-publication-in-the-age-of-ai-a3bd73f52069)). **AI slop is genuinely hard to review**, right at the same moment developer reading habits are shifting toward AI coding agents working alongside engineers.

To give contributors a fast, practical way to beat low-effort filler and get their tutorials ready for both human engineers and coding agents in 2027, we built and open-sourced the **[Google Cloud Medium Writer Kit](https://github.com/rominirani/google-cloud-medium-writer)** (`v1.0.0`, with an interactive setup guide at [rominirani.github.io/google-cloud-medium-writer](https://rominirani.github.io/google-cloud-medium-writer/)).

> **Quick Spec**
> - **Problem Solved:** Pre-check technical blog drafts and companion GitHub repositories before submitting so they defeat AI slop, read clearly for humans, and run cleanly for AI coding agents.
> - **Topics Covered by the Rubric:** Any Google Cloud or Firebase workflow (Cloud Run, Vertex AI, Gemini API, BigQuery, Cloud SQL, IAM, Artifact Registry, Firebase Hosting & App Hosting); no Google Cloud account required to run the reviewer.
> - **Kit Version:** `v1.0.0` (Open Agent Skills `SKILL.md` format).
> - **Supported Agents & Tools:** Zero-install Standalone Web Prompt, Antigravity Plugin, Claude Code (`>= 2.1.275` for single-step `--marketplace` install; verified on `2.1.323`), Cursor, OpenAI Codex CLI, GitHub Copilot, and `npx skills`.
> - **Tested On:** December 2026 (`claude plugin validate --profile directory .`, `bash -n install.sh`, `node --check docs/app.js`, and live dogfood runs on Claude Code).
> - **Interactive Site & Repo:** `https://rominirani.github.io/google-cloud-medium-writer/` and `https://github.com/rominirani/google-cloud-medium-writer` (includes `AGENTS.md`, `llms.txt`, and `./install.sh`).

---

## Why Reviewing 2,015 Submissions Made AI Slop Impossible to Ignore

Looking back across 2,015 submissions from more than 495 unique authors in 2026, AI slop stood out as our biggest daily review bottleneck.

On a quick glance, an unedited AI-generated draft looks neat. The grammar is clean, the headings look well organized, and every bullet lines up nicely. Once you look closer, the same problems appear over and over: vague architectural claims with zero real outputs, retired SDK imports, invented CLI flags, unedited Markdown dumps, and long paragraphs that circle around a topic without showing anything the author actually ran.

Checking whether a slick AI draft reflects real hands-on work takes far more editorial time than reviewing a slightly rough draft written by a real engineer. Worse, unverified submissions crowd out the authentic builder stories that readers actually subscribe for.

That is why my message to contributors heading into 2027 is straightforward: **I am not asking you to stop using AI.** Use AI tools wherever they help you: outline a post, tighten a paragraph, check grammar, or clean up code comments. Just commit to two habits before hitting submit:

1. **Review your own material from top to bottom.** Run your commands, verify your flags and SDK versions against current docs, check your outputs, and cut generic filler you would never say out loud to a teammate.
2. **Keep your own style.** Readers show up for *your* perspective: what tripped you up, why you picked one design over another, and how you explain a tricky concept in plain words. A human voice with real debugging scars always beats generic polish.

---

## What Beat AI Slop in 2026 (And Why Coding Agents Want the Exact Same Craft)

In the second half of 2026, we also noticed something important in our monthly traffic patterns. As more developers began asking AI assistants quick syntax questions instead of opening ten browser tabs, generic "what is X" summaries started getting summarized away in two seconds.

Meanwhile, the external community posts that thrived on Google Cloud Medium in 2026 had one thing in common: nobody can summarize away real fieldwork. Look at the stories readers spent serious time with this year:

* **[I ran Gemma 4 as a local model in Codex CLI](https://medium.com/google-cloud/i-ran-gemma-4-as-a-local-model-in-codex-cli-7fda754dc0d4) by Daniel Vaughan:** Our **#1 most-read article of 2026** (50K views, **30K reads**, and a **60% read ratio**), testing Gemma 4 26B MoE vs. 31B Dense on real hardware and proving why reliable tool calls beat raw tokens per second.
* **[Ollama vs vLLM on Cloud Run with an NVIDIA L4](https://medium.com/google-cloud/ollama-vs-vllm-on-cloud-run-with-an-nvidia-l4-a-real-benchmark-from-1-to-48-concurrent-users-47d4a35bf980) by Vishal Bulbule:** Measured 1 to 48 concurrent users on identical GPUs, surfacing real autoscaling and readiness pitfalls.
* **[12 Cents a Code Review](https://medium.com/google-cloud/12-cents-a-code-review-d4cb8f8ece1a) by Sascha Heyer:** Built on fellow external contributor Darren Lester's `gemini-review-action`, ran 2,667 pull-request reviews for roughly $321, and sent 7 upstream fixes back to the repo.
* **[Testing Basics for Firestore APIs: Know the Emulator Gaps](https://medium.com/google-cloud/testing-basics-for-firestore-apis-know-the-emulator-gaps-44aac909e37c) by Sancharini Panda** and **[Your Agent's Context Window Is Not a Vault](https://medium.com/google-cloud/your-agents-context-window-is-not-a-vault-a30e70014708) by Aleksei Aleinikov:** Real emulator blind spots and real prompt-injection exploits, not abstract theory.

Here is the surprise most contributors miss. When you eliminate AI slop for human readers, you simultaneously make your post far more useful to AI coding agents working on a developer's machine:

| AI Slop Pattern | Why Human Engineers Bounce | Why AI Coding Agents Fail or Skip It |
|---|---|---|
| **Vague openings and buzzword filler** | Three paragraphs of generic framing waste time before showing what the build actually does. | Retrieval chunks miss the core problem and stack versions, so the agent cannot confirm fit. |
| **CLI commands trapped in screenshots** | Engineers on laptops or phones cannot copy a multi-line deployment command cleanly. | Text-first tools and agents cannot read commands inside images and often guess wrong flags. |
| **Untested snippets and stale SDKs** | Tutorials that crash on Step 2 with deprecated imports break trust fast. | The agent hits an error in the terminal loop, burns retries, and recommends a different tool or post. |
| **Missing verification and error fixes** | Readers are left guessing if their deploy succeeded or why an IAM error appeared. | Coding agents cannot verify success or recover from real permission errors without searching elsewhere. |
| **Paywalled instructions with no public repo** | Developers outside a membership hit a dead end before running the code. | External search indexers and coding agents cannot read behind paywalls, so they skip the post. |

Keeping Google Cloud Medium **100% free (non-paywalled)** in 2027, combined with authentic engineering detail, serves both developers and the agents they build with.

---

## Inside the Standards: The 5 Hard Gates and 100-Point Scorecard

Instead of asking authors to memorize a long editorial manual, our guidelines in [EDITORIAL_GUIDELINES.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/EDITORIAL_GUIDELINES.md) and [REVIEW_RUBRIC.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/REVIEW_RUBRIC.md) boil down to two checks.

### Stage 1: The 5 Hard Gates (Must Pass Before Publishing)

Any technical tutorial must clear all five Hard Gates before going live, regardless of its numeric score:

1. **G1. No Leaked Secrets or Personal IDs:** Zero API keys (`AIza...`, `sk-...`), private keys, personal emails, or hardcoded personal GCP project IDs instead of `$GOOGLE_CLOUD_PROJECT`, `$REGION`, and `.env.example`.
2. **G2. Accessible to Agents:** Posts on Google Cloud Medium stay 100% free and non-paywalled (and if an external author ever cross-posts a Member-only piece elsewhere, it needs a public GitHub `README.md` linked near the top with complete runnable steps).
3. **G3. Current SDKs, Models, CLI Flags, and Auth Patterns:** Uses currently supported SDKs, APIs, model IDs, non-interactive CLI flags, and modern auth (such as Application Default Credentials, attached service accounts, or Workload Identity Federation rather than downloading long-lived JSON keys). Because cloud packages and flags evolve constantly, the reviewer checks your actual imports and commands against current official Google Cloud and Firebase docs (or marks offline checks `[VERIFY_AGAINST_DOCS]`) rather than relying on a frozen version list.
4. **G4. Zero Screenshot-Only Code:** Every CLI command, config file, SQL query, and source snippet sits inside fenced Markdown with language tags. Screenshots only supplement working text.
5. **G5. Real Engineering Substance:** The draft demonstrates genuine hands-on implementation, verified command outputs, or architectural tradeoffs rather than thin summary filler. Gate G5 is our direct editorial firewall against AI slop.

### Stage 2: 100-Point Scorecard (10 Dimensions x 10 Points)

Next, the reviewer scores ten dimensions (`0` to `10` each) and quotes exact headings or lines wherever points are lost:

1. **Problem-first titles and chunked headings:** Title states the real developer problem (retrievable even before a developer chooses a product name), and headings make sense on their own out of context.
2. **Quick Spec Block:** A short metadata block right after the opening lines listing the problem solved, cloud services, SDK/tool versions, tested date, prerequisites/IAM roles, and companion repo link.
3. **Code completeness and CLI flags:** Full imports, pinned dependencies, placeholders, non-interactive flags (`--region`, `--quiet`), and cleanup commands.
4. **Verification steps and expected outputs:** Reproducible `curl`, CLI `describe`, or test checks showing expected output.
5. **Companion repo and agent handoff:** Public GitHub repo with `README.md`, pinned deps, `.env.example`, `AGENTS.md`, and `llms.txt`.
6. **Visual and diagram text accessibility:** Every diagram or console screenshot includes a 2 to 3 sentence plain-text caption explaining components, request flow, and auth boundaries.
7. **Technical accuracy and IAM hygiene:** Verified against current official documentation, applying least-privilege IAM and secure defaults.
8. **Architectural clarity and honest tradeoffs:** Plain-English mental model paired with a dedicated "When NOT to Use This (Tradeoffs)" section.
9. **Troubleshooting and error-to-fix coverage:** At least two concrete failure modes with exact error strings and verified fixes.
10. **Human readability and plain-English quality:** Everyday scenario first, acronyms defined on first use, zero hype superlatives, zero throat-clearing openings, and strictly zero Unicode em dashes (`U+2014`).

---

## How to Run the Google Cloud Medium Writer Kit in 60 Seconds

![Three-step pre-submission workflow from rough draft with warnings and padlock, through code and checklist scanning, to a verified document ready for humans and AI agents](https://raw.githubusercontent.com/rominirani/google-cloud-medium-writer/main/docs/workflow-illustration.jpg)

*Workflow summary: A contributor points the reviewer skill (or standalone web prompt) at a rough draft and optional companion repository. The reviewer checks five Pass/Fail Hard Gates first, scores ten dimensions out of 100 with exact line citations, and offers Auto-Fix mode to generate missing metadata blocks, plain-text captions, or companion handoff files.*

Think of the **Google Cloud Medium Writer Kit** as a pre-flight editor, not a ghostwriter. You write the article from your real build; the kit catches blind spots before you submit to the queue.

Visit the interactive home page at [https://rominirani.github.io/google-cloud-medium-writer/](https://rominirani.github.io/google-cloud-medium-writer/) or clone [https://github.com/rominirani/google-cloud-medium-writer](https://github.com/rominirani/google-cloud-medium-writer) and pick the workflow that matches your setup.

### Option 1: Just Want the Prompt? (Zero Install for Any Web Chat)

If you do not want to install a plugin or touch the terminal, go straight to the highlighted **No Install Needed? Just Copy the Full Reviewer Prompt** card on [rominirani.github.io/google-cloud-medium-writer/#quick-prompt](https://rominirani.github.io/google-cloud-medium-writer/#quick-prompt) (or open [guides/STANDALONE_PROMPT.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/STANDALONE_PROMPT.md)) and click **Copy Full Prompt**.

Paste that block into ChatGPT, Gemini, or Claude.ai, paste your article draft under `[PASTE YOUR DRAFT HERE]`, and you get the full 5-Gate check and 100-point scorecard immediately.

### Option 2: Antigravity Plugin

Clone the repo, preview what gets copied with `--dry-run`, and install the native Antigravity plugin bundle (`plugin.json`, logo, and `cloud-medium-article-reviewer` skill):

```bash
git clone https://github.com/rominirani/google-cloud-medium-writer.git
cd google-cloud-medium-writer

# Preview without writing files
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

`install.sh` copies only plugin or skill files and never edits `config.json` or `settings.json`. Start a fresh Antigravity session (or pass `--project /path/to/your-article-repo` to scope the skill to one repo) and run your review.

### Option 3: Claude Code Plugin or Marketplace

Inside Claude Code (`>= 2.1.275`), install directly from the marketplace manifest:

```text
/plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer
```

Or run the terminal CLI equivalent and verify it is active:

```bash
claude plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer
claude plugin list
```

### Option 4: Cursor, OpenAI Codex CLI, GitHub Copilot, and `npx skills`

The skill follows the open Agent Skills directory standard (`SKILL.md` plus `references/rubric.md`), so you can install it across other coding tools globally or inside your tutorial repo:

```bash
# Universal open skills installer
npx skills add rominirani/google-cloud-medium-writer
ls .agents/skills/cloud-medium-article-reviewer/SKILL.md

# Or install per tool with install.sh
./install.sh --agent cursor --project /path/to/your-article-repo
./install.sh --agent codex
./install.sh --agent copilot --project /path/to/your-article-repo
```

### Running the Review and Uninstalling

Once installed, open your article folder and run:

```text
Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.
```

To remove the kit cleanly later:
* **Antigravity:** `rm -rf ~/.gemini/config/plugins/google-cloud-medium-writer` (or `<repo>/.agents/skills/cloud-medium-article-reviewer`)
* **Claude Code:** `/plugin uninstall google-cloud-medium-writer` (or `rm -rf ~/.claude/skills/cloud-medium-article-reviewer`)
* **Cursor / Codex / Copilot:** Delete the `cloud-medium-article-reviewer` directory under `~/.cursor/skills/`, `~/.codex/skills/`, `~/.copilot/skills/`, or your repository's `.cursor/skills/`, `.agents/skills/`, or `.github/skills/` folder.

---

## Eating Our Own Dogfood: What the Reviewer Caught on Our Own Draft

Before pushing this kit to GitHub, we tested the packaged plugin (`claude --plugin-dir .`) against our own earlier announcement draft and repository files. Instead of rubber-stamping our post, the skill caught real defects across two consecutive runs:

* **Run 1 (`75 / 100`, Revision Requested):** Flagged missing uninstall steps, omitted `install.sh` and `docs/` entries in `llms.txt`, and troubleshooting bullets with no exact error strings.
* **Run 2 (`84 / 100`, Revision Requested):** Caught a real bash edge case where `./install.sh --agent` with no argument exited silently under `set -e` instead of printing an error, caught relative links in `llms.txt` that fail if fetched standalone, and spotted mismatched per-project uninstall paths for Cursor and Copilot.

Here is an abridged slice of that real second-run output:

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

Every one of those fixes improved the actual developer experience when someone tries the repository on their own laptop.

---

## When NOT to Use This Kit (Honest Tradeoffs)

1. **Personal reflections and community stories:** Not every great article is a CLI tutorial. Deeply personal posts like [Kanshi Tanaike's story using Gemini and Antigravity for medical literature research](https://medium.com/google-cloud/co-researching-chemo-neuropathy-for-my-family-with-gemini-and-antigravity-6da2b0a74e4c) succeed through lived humanity, not Quick Spec Blocks or `curl` verification commands. Skip the 100-point rubric for essays and reflections.
2. **LLM scoring varies slightly between runs:** Qualitative scores like clarity can shift by a few points depending on the model and run. Pair the skill with deterministic checks (`bash -n`, `node --check`, `markdownlint`, `vale`) and run your code locally before submitting.
3. **Draft privacy for unreleased announcements:** Running a web prompt or cloud-backed agent sends your draft to that model provider. Never paste embargoed or confidential posts into unapproved public browser chats.
4. **Google Cloud scoped and advisory:** Gate G3 verifies against current Google Cloud and Firebase docs rather than AWS or Azure rules, and the kit supports human editorial judgment rather than replacing it.

---

## Common Errors and Fixes

### 1. Installer exits with `Error: skill source directory not found at .../skills/cloud-medium-article-reviewer` or `permission denied: ./install.sh`

* **Cause:** Copying `install.sh` by itself outside the cloned repo breaks its relative `skills/` lookup, and downloading a `.zip` can drop the executable permission bit. Passing a missing flag value prints `Error: --agent requires a value` (typos print `Unsupported --agent value: <name>` or `Unknown option: <flag>`).
* **Fix:** Run `chmod +x install.sh` (or `bash install.sh`) from inside the cloned `google-cloud-medium-writer` folder.

### 2. Installed plugin or skill does not appear immediately in an open session

* **Cause:** Antigravity plugins and global skills are usually indexed when a fresh chat or CLI session starts.
* **Fix:** Open a new session, verify `SKILL.md` sits in the expected folder, or call it by name (`Use cloud-medium-article-reviewer to review draft.md`).

### 3. Hard Gate G2 or G3 fails on an older tutorial draft

* **Cause:** Paywalled instructions block external crawlers and coding agents (G2), and older samples often retain deprecated libraries or interactive CLI snippets (G3).
* **Fix:** Keep submissions free and non-paywalled (with a public companion GitHub repo for multi-file code), and check your imports, model IDs, auth flows (ADC or Workload Identity Federation), and non-interactive CLI flags against current official Google Cloud docs before resubmitting.

---

## Heading Into 2027 Together

As I noted in our [2026 Year-End Review]([INSERT_2026_YEAR_IN_REVIEW_URL]), roughly three out of five external authors who published on Google Cloud Medium in 2026 were brand new since 2025. You do not need a fancy title or a huge following to share something valuable.

If you build something real on Google Cloud in 2027, debug an unexpected failure, or run an honest benchmark on your own machine, write it down in your own voice, run it through the kit to polish the edges for humans and agents alike, and send it in.

* **Try the interactive guide or copy the prompt:** [rominirani.github.io/google-cloud-medium-writer](https://rominirani.github.io/google-cloud-medium-writer/)
* **Star or clone the repo:** [github.com/rominirani/google-cloud-medium-writer](https://github.com/rominirani/google-cloud-medium-writer)
* **Read the Editorial Guidelines:** [EDITORIAL_GUIDELINES.md](https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/EDITORIAL_GUIDELINES.md)
* **Sign up as a Google Cloud Medium contributor:** [Author Registration Form](https://forms.gle/HQ9SduQ6nETL1zBB9)
* **Read the earlier behind-the-scenes post:** [Managing a Tech Publication in the Age of AI](https://medium.com/@iromin/managing-a-tech-publication-in-the-age-of-ai-a3bd73f52069)
