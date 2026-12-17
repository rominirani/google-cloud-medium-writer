"use strict";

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
    prompt: "Use cloud-medium-article-reviewer to review draft.md and this repository before I submit to Google Cloud Medium.",
    note: "Also works for a single test session from inside the cloned repo via: claude --plugin-dir .",
  },
  gemini: {
    title: "Gemini CLI",
    subtitle: "Install as a Gemini CLI extension directly from GitHub with full GEMINI.md context.",
    badge: "Extension + Skill",
    install: [
      "gemini extensions install https://github.com/rominirani/google-cloud-medium-writer",
      "",
      "# Or link a local clone:",
      "./install.sh --agent gemini",
    ].join("\n"),
    prompt: "Use cloud-medium-article-reviewer to score draft.md against the 5 Hard Gates and 100-point rubric.",
    note: "Restart your Gemini CLI session after installing or linking the extension.",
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
    prompt: "Use cloud-medium-article-reviewer to audit this draft and companion repo for Google Cloud Medium readiness.",
    note: "Follows the open Agent Skills directory standard (SKILL.md + references/rubric.md).",
  },
  web: {
    title: "Web Chat (ChatGPT, Gemini, Claude.ai)",
    subtitle: "No CLI, IDE, or plugin needed. Copy the prompt below and paste your article draft underneath it.",
    badge: "Zero Install",
    install: [
      "# No installation needed.",
      "# Open the full standalone prompt in GitHub:",
      "https://github.com/rominirani/google-cloud-medium-writer/blob/main/guides/STANDALONE_PROMPT.md",
    ].join("\n"),
    prompt: "Review my Google Cloud Medium draft against the 5 Hard Gates (secrets/project IDs, non-paywalled or public README, current google-genai SDK + non-interactive --no-invoker-iam-check --quiet flags, text-only code blocks, engineering substance) and score all 10 dimensions out of 100 in plain English with zero em dashes. Quote exact lines to fix.",
    note: "For the complete checklist inside web chat, copy the full prompt block from guides/STANDALONE_PROMPT.md.",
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
  const promptEl = document.getElementById("panel-prompt-code");
  const noteEl = document.getElementById("panel-note");

  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;
  if (badgeEl) badgeEl.textContent = data.badge;
  if (installEl) installEl.textContent = data.install;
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
  renderAgent("antigravity");
  setupTabs();
  setupCopyButtons();
});
