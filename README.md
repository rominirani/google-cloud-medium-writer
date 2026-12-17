# Google Cloud Medium Writer Kit

A pre-submission reviewer skill, cross-agent plugin, and rubric for writers submitting technical articles to Google Cloud Medium.

It checks your draft and companion GitHub repository against both **human clarity** (plain English, scenario first, honest tradeoffs) and **AI agent readiness** (no leaked secrets or paywalls, current Google Cloud SDKs and CLI flags, complete code blocks, verification commands, and clean companion repos).

Web site and interactive installer: [https://rominirani.github.io/google-cloud-medium-writer/](https://rominirani.github.io/google-cloud-medium-writer/)

---

## Choose Your AI Agent

This kit ships in the open Agent Skills format alongside native manifests for major coding agents. Pick whichever tool you already use.

| Agent / Tool | Install Method | What Gets Installed |
|---|---|---|
| **Antigravity** | `./install.sh --agent antigravity` (or clone into `~/.gemini/config/plugins/google-cloud-medium-writer`) | Full plugin (`plugin.json`, `assets/logo.svg`, `cloud-medium-article-reviewer` skill) |
| **Claude Code** | In Claude Code 2.1.275+:<br>`/plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer`<br>(Or run `./install.sh --agent claude`) | Plugin or `~/.claude/skills/cloud-medium-article-reviewer/` |
| **Gemini CLI** | `gemini extensions install https://github.com/rominirani/google-cloud-medium-writer`<br>Or run `./install.sh --agent gemini` | Extension (`gemini-extension.json`, `GEMINI.md`, skill) |
| **Cursor** | `./install.sh --agent cursor` (or `./install.sh --agent cursor --project /path/to/repo`) | `~/.cursor/skills/cloud-medium-article-reviewer/` (or `<repo>/.cursor/skills/`) |
| **OpenAI Codex CLI** | `./install.sh --agent codex` (or `--project /path/to/repo`) | `~/.codex/skills/cloud-medium-article-reviewer/` (or `<repo>/.agents/skills/`) |
| **GitHub Copilot** | `./install.sh --agent copilot --project /path/to/repo` | `<repo>/.github/skills/cloud-medium-article-reviewer/` |
| **Universal `npx skills`** | `npx skills add rominirani/google-cloud-medium-writer` | Standard `.agents/skills/cloud-medium-article-reviewer/` |
| **ChatGPT / Gemini / Claude Web** | Zero install required: copy [guides/STANDALONE_PROMPT.md](guides/STANDALONE_PROMPT.md) | Works inside any browser chat window |

To preview what the installer will copy without changing anything on disk:

```bash
git clone https://github.com/rominirani/google-cloud-medium-writer.git
cd google-cloud-medium-writer
./install.sh --dry-run --agent all
```

### How to Uninstall

Remove the skill directory or run the matching uninstall command for your tool:

- **Antigravity:** `rm -rf ~/.gemini/config/plugins/google-cloud-medium-writer` (or `<repo>/.agents/skills/cloud-medium-article-reviewer`)
- **Claude Code:** `/plugin uninstall google-cloud-medium-writer` (or `rm -rf ~/.claude/skills/cloud-medium-article-reviewer` / `<repo>/.claude/skills/cloud-medium-article-reviewer`)
- **Gemini CLI:** `gemini extensions uninstall google-cloud-medium-writer` (and `rm -rf ~/.gemini/skills/cloud-medium-article-reviewer` if installed via fallback)
- **Cursor / Codex / Copilot:** `rm -rf ~/.cursor/skills/cloud-medium-article-reviewer ~/.codex/skills/cloud-medium-article-reviewer ~/.copilot/skills/cloud-medium-article-reviewer` (or per-project: `<repo>/.cursor/skills/`, `<repo>/.agents/skills/`, `<repo>/.github/skills/`)

---

## Example Prompts to Run on Your Draft

Once installed, open your article folder or companion repository in your AI agent and run one of these prompts:

1. **Full pre-submission review:**
   > "Use `cloud-medium-article-reviewer` to review `draft.md` and this repository before I submit to Google Cloud Medium."
2. **Fix missing sections automatically:**
   > "Review `article.md` with `cloud-medium-article-reviewer`, then generate a Quick Spec Block, rewrite vague headings to be problem-first, and create `AGENTS.md` and `llms.txt` for my repo."
3. **Quick Hard Gate safety check:**
   > "Run the 5 Hard Gates from `cloud-medium-article-reviewer` on `draft.md` to catch deprecated SDKs, leaked project IDs, or outdated `gcloud` flags."

---

## What the Reviewer Checks

### 1. Five Hard Gates (Must Pass Before Publishing)

| Gate | Requirement |
|---|---|
| **G1. No Leaked Secrets or Personal IDs** | Zero API keys, JSON key blocks, personal emails, or personal GCP project IDs (use `$GOOGLE_CLOUD_PROJECT`, `$REGION`, `.env.example`). |
| **G2. Accessible to Agents** | Article is non-paywalled, OR a Member-only post links prominently to a public GitHub `README.md` with the complete runnable steps. |
| **G3. Current SDKs, Models, CLI Flags & Auth** | Flags retired libraries (`google-generativeai`, `@google/generative-ai`), Gemini 1.0/1.5, JSON key downloads (instead of ADC/WIF), legacy `tabledata.insertAll`, and public Cloud Run snippets missing `--region`, `--quiet`, API preflight, or `--no-invoker-iam-check`. |
| **G4. Zero Screenshot-Only Code** | All CLI commands, configs, SQL, and source snippets live in fenced text code blocks with language tags. |
| **G5. Real Engineering Substance** | Real code, reproducible outputs, or concrete engineering tradeoffs rather than generic summary filler. |

### 2. 100-Point Scorecard (10 Dimensions x 10 Points)

1. Problem-First Title, Headings & Retrieval Chunking
2. Quick Spec Block & Stack Metadata
3. Code Completeness & Non-Interactive CLI Flags
4. Verification Steps & Expected Outputs
5. Companion Repo, `llms.txt` & Agent Handoff Artifact
6. Visual & Diagram Text Accessibility
7. Technical Accuracy & Security/IAM Hygiene
8. Architectural Decision Clarity & Honest Tradeoffs
9. Troubleshooting & Exact Error-to-Fix Coverage
10. Human Readability & Plain-English Quality (zero hype, zero Unicode em dashes)

Verdicts: **85-100** (all Gates Pass) = **Publish Ready**; **65-84** = **Revision Requested**; **< 65** = **Major Rewrite / Not Ready**.

---

## Repository Layout

- [skills/cloud-medium-article-reviewer/](skills/cloud-medium-article-reviewer/SKILL.md): Portable Agent Skill (`SKILL.md` + `references/rubric.md`).
- [guides/EDITORIAL_GUIDELINES.md](guides/EDITORIAL_GUIDELINES.md): Complete contributor standards.
- [guides/REVIEW_RUBRIC.md](guides/REVIEW_RUBRIC.md): Detailed 5 Hard Gates, 100-point rubric, and editor response templates.
- [guides/STANDALONE_PROMPT.md](guides/STANDALONE_PROMPT.md): Single copy-paste prompt for web-based AI chat tools.
- [blog/introducing-google-cloud-medium-writer-kit.md](blog/introducing-google-cloud-medium-writer-kit.md): Walkthrough and announcement post.
- [docs/](docs/index.html): Static GitHub Pages landing site.
- `plugin.json`, `.claude-plugin/`, `gemini-extension.json`: Native agent manifests.
- [install.sh](install.sh): Cross-agent installer script.
- [LICENSE](LICENSE): Apache 2.0.
