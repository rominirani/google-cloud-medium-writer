# Write for Google Cloud Medium: Human + Agent Ready Standards

Google Cloud Medium is read by two audiences today: engineers learning how to build on Google Cloud, and AI coding agents or search assistants helping developers pick tools, write code, and fix errors.

Great technical writing now serves both audiences at once. Humans still want a relatable scenario, clear reasoning, and honest tradeoffs. Agents need unambiguous stack metadata, copy-and-run code, plain-text architecture descriptions, and open access without paywalls.

When an article works well for both humans and agents, developers ship faster on Google Cloud, and AI assistants recommend Google Cloud accurately on the first try.

---

## 1. Why Our Standards Are Evolving

In the past, technical tutorials were written only for human readers arriving from search or social feeds. Today, developers frequently ask an AI assistant questions like:

* "How do I deploy a web application for others without managing servers?"
* "Which database should I pick for operational data plus vector search?"
* "How do I fix this BigQuery permission error in Cloud Run?"

Notice that developers often ask **problem-first** questions without naming a Google Cloud product yet. When an agent searches the web or inspects your companion repo to answer those questions, it looks for clear structure, current SDKs, exact non-interactive commands, and verifiable outputs. If a post hides code inside screenshots, uses retired libraries, sits behind a paywall, or assumes interactive prompts, the agent either skips the article or recommends another platform.

Our goal is straightforward: make Google Cloud Medium the most reliable, agent-friendly, plain-English source of working Google Cloud tutorials on the web.

---

## 2. The 7-Part Human + Agent Ready Article Structure

Every hands-on tutorial, architecture comparison, or troubleshooting guide submitted to Google Cloud Medium should follow this structure.

### Part 1: Literal, Problem-First Title and Subtitle

Write titles that match the real engineering problem a developer or coding agent searches for, even before they have settled on a cloud product. Avoid clever metaphors, hype adjectives, or vague phrases.

* **Weak:** *Unleashing the Power of Serverless AI: A Deep Dive*
* **Strong:** *Deploying a Python MCP Server on Cloud Run with IAM Authentication*

* **Weak:** *Down the Database Rabbit Hole*
* **Strong:** *Firestore vs. Cloud SQL pgvector vs. AlloyDB for AI Agent Memory*

* **Strong (Problem-First):** *Deploying a Node.js Web App in One Command with Google Cloud Run*

### Part 2: Standardized Quick Spec Block (Required Near the Top)

Place a short, copy-pasteable Quick Spec Block right after your 2-sentence introduction. Humans use it in 10 seconds to check if the guide fits their stack; agents use it to confirm package versions, freshness, and prerequisites before running commands.

```markdown
> **Quick Spec**
> - **Problem Solved:** Deploy a stateful Python AI agent on Cloud Run with persistent approval state.
> - **Google Cloud Services:** Cloud Run, Cloud Firestore, Secret Manager, Artifact Registry.
> - **SDKs & Versions:** Python 3.12, `google-genai` >= 1.x, `google-cloud-firestore` >= 2.x, `gcloud` CLI >= 500.x.
> - **Tested On:** December 2026.
> - **Prerequisites & IAM Roles:** GCP project with billing enabled; `roles/run.developer`, `roles/datastore.user`.
> - **Companion Repo & Agent Handoff:** `https://github.com/<org>/<repo>` (includes `AGENTS.md` and `llms.txt`).
```

### Part 3: Everyday Scenario and Plain-English Mental Model

Before showing any CLI command or code snippet, ground the article in a concrete scenario (an internal support bot, an e-commerce order pipeline, a multi-tenant PDF search tool) and explain how the pieces fit together in plain English. Define every acronym or product term once before relying on it.

### Part 4: Literal, Self-Contained Headings

AI retrieval systems split long articles into chunks by heading. Write headings that still make complete sense when read out of context.

* **Avoid:** *Step 2: Wiring It Up*, *The Secret Sauce*, *Gotchas*
* **Use:** *Step 2: Granting Cloud Run Access to Cloud SQL Without Public IPs*, *Configuring Workload Identity Federation for GitHub Actions*, *Fixing 504 Gateway Timeouts on Long-Running Cloud Run Requests*

### Part 5: Complete, Copy-Pasteable Code and Non-Interactive CLI Blocks

Treat every code block and command as something a reader or coding agent will execute directly:

* **Zero code or commands inside screenshots.** Always use fenced code blocks with an explicit language tag (`bash`, `python`, `sql`, `yaml`, `json`, `typescript`).
* **Use consistent placeholders.** Use `$GOOGLE_CLOUD_PROJECT`, `$REGION`, and `$SERVICE_ACCOUNT`, never your personal project ID, email address, or hardcoded secrets.
* **Include API preflight and non-interactive flags.** Show `gcloud services enable ... --quiet`, pass `--region "$REGION"` and `--quiet` so agents do not hang on interactive prompts, and include cleanup commands (`gcloud run services delete ... --quiet`). For public Cloud Run demos, prefer `--no-invoker-iam-check` instead of `--allow-unauthenticated` so the command still works under Domain Restricted Sharing org policies; for private services, pass `--no-allow-unauthenticated`.
* **Include imports and dependency files.** Never leave `// rest of code here` or `# add imports above` unless the block links directly to the exact file path in your public companion GitHub repository.
* **Show expected output or a verification check.** After major `gcloud` commands or API calls, include a short `curl`, CLI check, or truncated sample output so both humans and agents know the step succeeded.

Example:

```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com --quiet

gcloud run deploy mcp-server \
  --source . \
  --region "$REGION" \
  --no-allow-unauthenticated \
  --quiet
```

Expected verification check:

```bash
gcloud run services describe mcp-server \
  --region "$REGION" \
  --format="value(status.url)"
```

### Part 6: Plain-Text Descriptions for Every Visual

Many agents and crawlers fetch only text and HTML, or ignore embedded diagram text. Every architecture diagram, sequence diagram, or Google Cloud Console screenshot must include a 2 to 3 sentence text caption (or alt text plus summary paragraph) right below the image explaining the components, direction of requests, and auth boundaries.

Example:
*Architecture summary: A client sends an HTTPS request to Cloud Run with an OIDC identity token. Cloud Run authenticates to Cloud SQL over Private Service Connect using its attached service account via IAM authentication, with no public IP exposed on the database.*

### Part 7: Honest Tradeoffs ("When NOT to Use This") and Troubleshooting ("Error-to-Fix")

Two short closing sections dramatically increase trust with human readers and citation quality with AI assistants:

* **When NOT to Use This (Tradeoffs):** State 2 to 3 concrete constraints (cost floor, cold start behavior, latency limits, operational complexity, or when a simpler service is better). Balanced engineering advice gets cited far more often than one-sided marketing.
* **Common Errors and Fixes:** Include 2 to 4 exact error messages developers hit in real life (such as `PERMISSION_DENIED`, `invalid_grant`, `504 Gateway Timeout`, or `bigquery.jobs.create denied`) along with the exact command or config change that resolves each one.

---

## 3. Medium Platform, Paywall, and Companion Repo Rules

### Non-Paywalled Access Policy

Medium's Member-only paywall blocks AI crawlers, coding agents, and many public search indexers from reading the full article body.

* **Official Google Cloud and commissioned tutorials:** Must be published **non-paywalled (free/public)** so every developer and coding agent can read and verify the full guide.
* **Community contributors who choose Member-only:** Allowed only if your article links clearly near the top to a **public companion GitHub repository** whose `README.md` contains the complete setup instructions, dependencies, and runnable code. Submissions that paywall the only copy of the instructions will be asked to open access or add a complete public README before acceptance.

### Companion GitHub Repository Checklist

Any tutorial with more than ~50 lines of application code should link to a public GitHub repository containing:

1. A clear `README.md` with setup, environment variables, run, verification, and cleanup steps.
2. Pinned dependency files (`pyproject.toml` / `requirements.txt`, `package.json`, `go.mod`, or `Dockerfile`) and clean cloud-ready runtime defaults (reading `PORT` from the environment, binding `0.0.0.0` in production / `127.0.0.1` locally).
3. An `.env.example` file listing every required variable without real values.
4. Zero personal GCP project IDs, API keys, OAuth client secrets, or service account JSON files in git history.
5. **Recommended:** An `AGENTS.md` (or `SKILL.md`) plus an `llms.txt` index in the repo root so readers can point any coding agent straight at the repository.

### SDK, Auth, and Model Freshness Policy

Older snippets actively harm developer trust and cause coding agents to write broken code. Because Google Cloud SDKs, model IDs, and CLI flags change continuously, no fixed checklist can stay complete on its own. Always verify your imports, CLI commands, and model names against current official Google Cloud or Firebase documentation right before submitting. As common illustrative examples, watch out for patterns such as:

* **Gemini Python & JS SDKs:** Use the unified `google-genai` Python SDK (`from google import genai`) and `@google/genai` JS/TS SDK, not `google-generativeai` or `@google/generative-ai`.
* **Model IDs:** Use current GA Gemini models (verify exact model IDs in official docs before publishing). Do not use retired Gemini 1.0 or 1.5 model IDs or deprecated PaLM APIs.
* **Authentication:** Never instruct developers to download long-lived service account JSON key files for local dev, GitHub Actions, or Cloud Run. Use Application Default Credentials (`gcloud auth application-default login`) locally, attached service accounts on Cloud Run/GKE, and Workload Identity Federation for CI/CD.
* **Cloud Run Public Access & CLI Hygiene:** Prefer `--no-invoker-iam-check` alongside `--region` and `--quiet` for public demos (avoid `--allow-unauthenticated` alone where Domain Restricted Sharing blocks `allUsers`), and enable APIs upfront (`gcloud services enable ... --quiet`).
* **Private Cloud SQL from Cloud Run:** Prefer Direct VPC egress or Cloud SQL Auth Proxy / Private Service Connect over legacy Serverless VPC Access connectors unless specifically required.
* **BigQuery Streaming:** Use the BigQuery Storage Write API (or Pub/Sub BigQuery subscriptions) instead of legacy `tabledata.insertAll` unless explaining legacy migration.
* **Next.js / Angular on Firebase:** Use Firebase App Hosting (`apphosting.yaml`) instead of legacy Cloud Functions rewrites on classic Hosting.

---

## 4. What We Are Actively Looking For ("Wanted Topics")

To make Google Cloud Medium more useful for both humans and coding agents, we prioritize four high-impact article formats:

1. **Honest Decision Guides ("X vs. Y"):** Clear architectural comparisons with decision tables covering cost, cold starts, limits, and when to pick each option (for example, Cloud Run vs. GKE vs. Agent Engine; Firestore vs. Cloud SQL pgvector vs. AlloyDB; Vertex AI vs. Gemini Developer API).
2. **First-Try Working Golden Paths:** End-to-end guides for common agent and full-stack tasks (deploying a web app or MCP server in one command, Next.js on Firebase App Hosting, GitHub Actions with Workload Identity Federation, private Cloud SQL connectivity).
3. **Production Operations & Cost Control:** Real guides on BigQuery query cost guardrails, least-privilege IAM roles, Cloud Run timeout/concurrency tuning, and LLM evaluation/tracing.
4. **Error-to-Fix Field Notes:** Short, crisp posts built around exact error messages developers and agents hit daily, showing root cause, reproduction, and verified fix.

---

## 5. Run the Pre-Submission Agent Review Before You Submit

Do not guess whether your draft meets these standards. Run the portable **`cloud-medium-article-reviewer`** skill in Antigravity, Claude Code, Cursor, Codex, or web chat before submitting to the Google Cloud Medium queue.

See the root [README.md](../README.md) or [STANDALONE_PROMPT.md](STANDALONE_PROMPT.md) to get started in under a minute.
