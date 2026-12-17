#!/usr/bin/env bash
set -euo pipefail

# Installer for the Google Cloud Medium Writer Kit across coding agents.
# Copies only the skill or plugin bundle files; never edits config.json or settings.json.

AGENT="all"
PROJECT_DIR=""
DRY_RUN=0

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_SRC="${SCRIPT_DIR}/skills/cloud-medium-article-reviewer"
PLUGIN_NAME="google-cloud-medium-writer"
SKILL_NAME="cloud-medium-article-reviewer"

usage() {
  cat <<'EOF'
Usage: ./install.sh [OPTIONS]

Install the Google Cloud Medium article reviewer skill or plugin for your AI agent.

Options:
  --agent <name>     One of: antigravity, claude, gemini, cursor, codex, copilot, all (default: all)
  --project <dir>    Install into a specific project directory instead of global user config
  --dry-run          Print planned file copies without writing anything
  -h, --help         Show this help text
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --agent)
      if [[ $# -lt 2 || -z "${2:-}" || "${2}" == --* ]]; then
        echo "Error: --agent requires a value (antigravity|claude|gemini|cursor|codex|copilot|all)" >&2
        exit 1
      fi
      AGENT="$2"
      shift 2
      ;;
    --project)
      if [[ $# -lt 2 || -z "${2:-}" || "${2}" == --* ]]; then
        echo "Error: --project requires a directory path" >&2
        exit 1
      fi
      PROJECT_DIR="$2"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ ! -d "${SKILL_SRC}" ]]; then
  echo "Error: skill source directory not found at ${SKILL_SRC}" >&2
  exit 1
fi

copy_dir() {
  local src="$1"
  local dst="$2"
  if [[ "${DRY_RUN}" -eq 1 ]]; then
    echo "[dry-run] Would copy: ${src} -> ${dst}"
    return 0
  fi
  mkdir -p "$(dirname "${dst}")"
  rm -rf "${dst}"
  cp -R "${src}" "${dst}"
  echo "[installed] ${dst}"
}

install_skill_to() {
  local dst="$1"
  copy_dir "${SKILL_SRC}" "${dst}"
}

install_antigravity() {
  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.agents/skills/${SKILL_NAME}"
  else
    # Install the full plugin bundle (skills, logo, plugin.json) without touching config.json
    local dst="${HOME}/.gemini/config/plugins/${PLUGIN_NAME}"
    if [[ "${DRY_RUN}" -eq 1 ]]; then
      echo "[dry-run] Would install Antigravity plugin bundle to: ${dst}"
    else
      mkdir -p "${dst}/skills"
      rm -rf "${dst}/skills/${SKILL_NAME}" "${dst}/assets"
      cp "${SCRIPT_DIR}/plugin.json" "${dst}/plugin.json"
      cp "${SCRIPT_DIR}/README.md" "${dst}/README.md"
      cp -R "${SCRIPT_DIR}/assets" "${dst}/assets"
      cp -R "${SKILL_SRC}" "${dst}/skills/${SKILL_NAME}"
      echo "[installed] Antigravity plugin bundle at ${dst}"
      echo "           Open Customizations -> Plugins in Antigravity to verify it is enabled."
    fi
  fi
}

install_claude() {
  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.claude/skills/${SKILL_NAME}"
  else
    install_skill_to "${HOME}/.claude/skills/${SKILL_NAME}"
  fi
}

install_gemini() {
  if command -v gemini >/dev/null 2>&1 && [[ -z "${PROJECT_DIR}" ]]; then
    if [[ "${DRY_RUN}" -eq 1 ]]; then
      echo "[dry-run] Would link Gemini CLI extension from ${SCRIPT_DIR} (gemini extensions link)"
    else
      if gemini extensions link "${SCRIPT_DIR}"; then
        echo "[installed] Linked Gemini CLI extension from ${SCRIPT_DIR}"
        return 0
      fi
    fi
  fi

  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.gemini/skills/${SKILL_NAME}"
  else
    install_skill_to "${HOME}/.gemini/skills/${SKILL_NAME}"
  fi
}

install_cursor() {
  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.cursor/skills/${SKILL_NAME}"
  else
    install_skill_to "${HOME}/.cursor/skills/${SKILL_NAME}"
  fi
}

install_codex() {
  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.agents/skills/${SKILL_NAME}"
  else
    install_skill_to "${HOME}/.codex/skills/${SKILL_NAME}"
  fi
}

install_copilot() {
  if [[ -n "${PROJECT_DIR}" ]]; then
    install_skill_to "${PROJECT_DIR}/.github/skills/${SKILL_NAME}"
  else
    install_skill_to "${HOME}/.copilot/skills/${SKILL_NAME}"
  fi
}

case "${AGENT}" in
  antigravity) install_antigravity ;;
  claude) install_claude ;;
  gemini) install_gemini ;;
  cursor) install_cursor ;;
  codex) install_codex ;;
  copilot) install_copilot ;;
  all)
    install_antigravity
    install_claude
    install_gemini
    install_cursor
    install_codex
    install_copilot
    ;;
  *)
    echo "Unsupported --agent value: ${AGENT}" >&2
    usage >&2
    exit 1
    ;;
esac

echo ""
echo "Try this prompt in your agent once installed:"
echo "  \"Use cloud-medium-article-reviewer to review draft.md and this repo before I submit to Google Cloud Medium.\""
