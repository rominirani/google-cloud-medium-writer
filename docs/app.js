"use strict";

const FULL_STANDALONE_PROMPT = [
  "You are a technical editor reviewing my draft for Google Cloud Medium so it works well for both human engineers and AI coding agents.",
  "",
  "Follow a warm, plain-English, peer-to-peer tone. Avoid marketing hype (words like \"game-changing\", \"revolutionary\", \"unleash\", \"seamless\", \"robust\", \"delve into\") and never use Unicode em dashes anywhere in your feedback or suggested rewrites. Never invent unverified version numbers or command outputs; mark anything I need to confirm locally with [VERIFY_LOCALLY].",
  "",
  "Evaluate my draft (and any companion repo link or README I share) in two steps:",
  "",
  "### Step 1: Check the 5 Hard Gates (PASS or FAIL with exact line/snippet evidence)",
  "1. **G1 (No Secrets or Personal IDs):** Zero API keys, OAuth secrets, service account JSON keys, personal emails, or hardcoded personal GCP project IDs (use `$GOOGLE_CLOUD_PROJECT`, `$REGION`, `.env.example`).",
  "2. **G2 (Accessible to Agents):** Non-paywalled on Medium, OR (if Member-only) links prominently near the top to a public GitHub `README.md` with the complete runnable instructions.",
  "3. **G3 (Current SDKs, Models, CLI Flags & Auth):** Flag deprecated patterns: `google-generativeai` (use `google-genai`), `@google/generative-ai` (use `@google/genai`), `vertexai.preview` / PaLM, Gemini 1.0/1.5, downloading JSON service account keys (use ADC / Workload Identity Federation), legacy `tabledata.insertAll` (use Storage Write API), Serverless VPC connectors instead of Direct VPC egress, or public Cloud Run snippets using `--allow-unauthenticated` alone / missing `--region`, `--quiet`, and upfront `gcloud services enable` commands (prefer `--no-invoker-iam-check` for public Cloud Run demos).",
  "4. **G4 (Zero Screenshot-Only Code):** Every CLI command, config file, SQL query, and code block is in fenced text with a language tag, never trapped solely inside an image.",
  "5. **G5 (Real Engineering Substance):** Hands-on implementation, real outputs, or concrete engineering tradeoffs rather than thin summary fluff.",
  "",
  "### Step 2: Score 10 Dimensions (0 to 10 each, Total /100)",
  "1. **Problem-First Title, Headings & Chunking (/10):** Retrievable even on cloud-agnostic queries; headings make sense out of context.",
  "2. **Quick Spec Block & Stack Metadata (/10):** Short block near top listing Problem Solved, GCP Services, SDKs & Versions, Tested On date, Prerequisites/IAM roles, and Companion Repo link.",
  "3. **Code Completeness & CLI Flags (/10):** Complete imports, pinned deps, non-interactive flags (`--region`, `--quiet`), cleanup commands.",
  "4. **Verification Steps & Expected Outputs (/10):** Reproducible `curl`, CLI describe, or test commands with expected output.",
  "5. **Companion Repo, `llms.txt` & Agent Handoff (/10):** Public repo with README, `.env.example`, pinned deps, `PORT`/`0.0.0.0` conventions, `AGENTS.md`/`SKILL.md`, and `llms.txt`.",
  "6. **Visual & Diagram Text Accessibility (/10):** 2-3 sentence plain-text caption under every diagram/screenshot explaining flow and auth.",
  "7. **Technical Accuracy & Security/IAM Hygiene (/10):** Least-privilege IAM, secure defaults, no broad `roles/owner` or `roles/editor`.",
  "8. **Architectural Clarity & Honest Tradeoffs (/10):** Plain-English mental model + a dedicated \"When NOT to Use This (Tradeoffs)\" section.",
  "9. **Troubleshooting & Error-to-Fix Coverage (/10):** At least 2 concrete error strings/codes with root cause and verified fix.",
  "10. **Human Readability & Plain-English Quality (/10):** Everyday scenario first, jargon defined cleanly, zero hype, zero em dashes.",
  "",
  "### Output Format",
  "1. **Verdict & Total Score:** Publish Ready (>= 85 and all 5 Gates Pass), Revision Requested (65-84 or fixable Gate failure), or Major Rewrite (< 65 or fails G5).",
  "2. **Hard Gates Table** (`Gate | Status | Exact Evidence & Fix`).",
  "3. **10-Dimension Scorecard Table** (`Dimension | Score (/10) | Concrete Evidence`).",
  "4. **Top 5 Highest-Impact Fixes** ordered by impact.",
  "5. Offer to draft any missing Quick Spec Block, problem-first headings, diagram captions, Tradeoffs/Troubleshooting sections, or `AGENTS.md` / `llms.txt`.",
  "",
  "Here is my draft:",
  "[PASTE YOUR DRAFT HERE]",
].join("\n");

const AGENT_DATA = {
  antigravity: {
    title: "Antigravity",
    subtitle: "Install as a native Antigravity plugin bundle with logo, suggested prompts, and reviewer skill.",
    badge: "Plugin + Skill",
    install: [
      "git clone https://github.com/rominirani/google-cloud-medium-writer.git",
      "cd google-cloud-medium-writer",
      "./install.sh --agent antigravity",
    ].join("\n"),
    promptLabel: "Starter Prompt",
    prompt: "Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.",
    note: "Target path: ~/.gemini/config/plugins/google-cloud-medium-writer/ (or pass --project /path/to/repo for project-local .agents/skills/).",
  },
  claude: {
    title: "Claude Code",
    subtitle: "Install straight from the built-in Claude Code plugin marketplace manifest or as a standalone skill.",
    badge: "Marketplace + Skill",
    install: [
      "# Inside Claude Code (v2.1.275+):",
      "/plugin install google-cloud-medium-writer --marketplace rominirani/google-cloud-medium-writer",
      "",
      "# Or via shell script (~/.claude/skills/):",
      "./install.sh --agent claude",
    ].join("\n"),
    promptLabel: "Starter Prompt",
    prompt: "Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.",
    note: "Also works for a single test session from inside the cloned repo via: claude --plugin-dir .",
  },
  cursor: {
    title: "Cursor",
    subtitle: "Add the portable Agent Skill globally or inside your tutorial companion repository.",
    badge: "Portable Skill",
    install: [
      "git clone https://github.com/rominirani/google-cloud-medium-writer.git",
      "cd google-cloud-medium-writer",
      "./install.sh --agent cursor",
      "",
      "# Or install only for one article repository:",
      "./install.sh --agent cursor --project /path/to/your-article-repo",
    ].join("\n"),
    promptLabel: "Starter Prompt",
    prompt: "Use cloud-medium-article-reviewer to review my draft and fix missing Quick Spec items, headings, and CLI flags.",
    note: "Installs cleanly into ~/.cursor/skills/cloud-medium-article-reviewer/ or <repo>/.cursor/skills/.",
  },
  codex: {
    title: "OpenAI Codex CLI & GitHub Copilot",
    subtitle: "Drop the standard SKILL.md folder into Codex, Copilot, or any universal .agents/skills/ tool.",
    badge: "Open Skill Standard",
    install: [
      "# Universal open skills installer:",
      "npx skills add rominirani/google-cloud-medium-writer",
      "",
      "# Or install explicitly with install.sh:",
      "./install.sh --agent codex",
      "./install.sh --agent copilot --project /path/to/your-article-repo",
    ].join("\n"),
    promptLabel: "Starter Prompt",
    prompt: "Use cloud-medium-article-reviewer to audit this draft and companion repo for Google Cloud Medium readiness.",
    note: "Follows the open Agent Skills directory standard (SKILL.md + references/rubric.md).",
  },
  web: {
    title: "Web Chat (ChatGPT, Gemini, Claude.ai)",
    subtitle: "Zero CLI, IDE, or plugin needed. Copy the full prompt below and paste your article draft underneath it.",
    badge: "Zero Install",
    install: [
      "# No installation needed.",
      "# Or copy straight from GitHub:",
      "https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/STANDALONE_PROMPT.md",
    ].join("\n"),
    promptLabel: "Full Web Chat Prompt (Ready to Paste)",
    prompt: FULL_STANDALONE_PROMPT,
    note: "You can also copy this exact prompt from the yellow Prompt Only spotlight section above.",
  },
};

function renderAgent(agentKey) {
  const data = AGENT_DATA[agentKey];
  if (!data) {
    return;
  }

  const titleEl = document.getElementById("panel-title");
  const subtitleEl = document.getElementById("panel-subtitle");
  const badgeEl = document.getElementById("panel-badge");
  const installEl = document.getElementById("panel-install-code");
  const promptLabelEl = document.getElementById("panel-prompt-label");
  const promptEl = document.getElementById("panel-prompt-code");
  const noteEl = document.getElementById("panel-note");

  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;
  if (badgeEl) badgeEl.textContent = data.badge;
  if (installEl) installEl.textContent = data.install;
  if (promptLabelEl) promptLabelEl.textContent = data.promptLabel || "Starter Prompt";
  if (promptEl) promptEl.textContent = data.prompt;
  if (noteEl) noteEl.textContent = data.note;

  const buttons = document.querySelectorAll(".tab-btn[data-agent]");
  buttons.forEach((btn) => {
    const selected = btn.getAttribute("data-agent") === agentKey;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  });
}

function setupTabs() {
  const buttons = Array.from(document.querySelectorAll(".tab-btn[data-agent]"));
  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-agent");
      if (key) {
        renderAgent(key);
      }
    });

    btn.addEventListener("keydown", (ev) => {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") {
        return;
      }
      ev.preventDefault();
      const nextIdx =
        ev.key === "ArrowRight"
          ? (idx + 1) % buttons.length
          : (idx - 1 + buttons.length) % buttons.length;
      const nextBtn = buttons[nextIdx];
      nextBtn.focus();
      const key = nextBtn.getAttribute("data-agent");
      if (key) {
        renderAgent(key);
      }
    });
  });
}

function setupCopyButtons() {
  const copyButtons = document.querySelectorAll(".copy-btn[data-copy-target]");
  copyButtons.forEach((btn) => {
    const defaultLabel = btn.textContent || "Copy";
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) {
        return;
      }
      const text = target.textContent || "";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "absolute";
          area.style.left = "-9999px";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1800);
      } catch (_err) {
        btn.textContent = "Copy failed";
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1800);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const standaloneEl = document.getElementById("standalone-prompt-code");
  if (standaloneEl) {
    standaloneEl.textContent = FULL_STANDALONE_PROMPT;
  }
  renderAgent("antigravity");
  setupTabs();
  setupCopyButtons();
});
