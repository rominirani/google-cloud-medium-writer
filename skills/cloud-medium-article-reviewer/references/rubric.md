# Google Cloud Medium Reviewer Reference

Use this reference alongside `SKILL.md` to evaluate any draft or companion repository.

---

## 1. Quick Spec Block Template

Every technical tutorial should place this block right after the opening 2-sentence introduction:

```markdown
> **Quick Spec**
> - **Problem Solved:** <1 clear sentence describing what the reader builds or fixes>
> - **Google Cloud Services:** <Comma-separated list of GCP/Firebase products used>
> - **SDKs & Versions:** <Language + pinned package names/versions + CLI version>
> - **Tested On:** <Month Year, e.g., December 2026>
> - **Prerequisites & IAM Roles:** <Billing, APIs enabled, least-privilege IAM roles>
> - **Companion Repo & Agent Handoff:** <Public GitHub URL + note if AGENTS.md / llms.txt is included>
```

---

## 2. The 5 Hard Gates

1. **G1 (No Secrets or Personal IDs):** Zero API keys, private keys, OAuth secrets, personal emails, or personal GCP project IDs. Use `$GOOGLE_CLOUD_PROJECT`, `$REGION`, and `.env.example`.
2. **G2 (Accessible to Agents):** Article is non-paywalled (free/public on Medium), OR a paywalled community post links prominently to a public GitHub `README.md` containing the complete runnable steps.
3. **G3 (Current SDKs, Models, CLI Flags & Auth):** Uses currently supported SDKs, APIs, model IDs, non-interactive CLI flags, and modern auth (such as ADC, attached service accounts, or Workload Identity Federation rather than downloading long-lived JSON keys). Always verify against current official docs (or mark offline checks `[VERIFY_AGAINST_DOCS]`) rather than relying on a fixed deprecation list.
4. **G4 (No Screenshot-Only Code):** Zero CLI commands, config files, SQL, or code trapped solely inside screenshots.
5. **G5 (Real Engineering Substance):** Hands-on implementation, verified debugging, or concrete architecture comparisons. Not thin marketing rewrites or generic AI summaries.

---

## 3. Illustrative Freshness Examples (Non-Exhaustive)

SDKs, model IDs, and CLI flags evolve continuously. Do not treat this table as a complete checklist. Always verify the specific packages, model IDs, APIs, and CLI commands used in the draft against current official documentation:

| Area | Stale / Deprecated Pattern | Preferred Current Pattern |
| :--- | :--- | :--- |
| **Gemini Python SDK** | `import google.generativeai as genai` (`google-generativeai` package) | `from google import genai` (`google-genai` package) |
| **Gemini JS/TS SDK** | `@google/generative-ai` | `@google/genai` |
| **Vertex Legacy SDK** | `vertexai.preview.generative_models` or `TextGenerationModel` (PaLM) | Unified `google-genai` SDK (`genai.Client(vertexai=True, ...)`) or Google ADK for multi-agent apps |
| **Model IDs** | `gemini-pro`, `gemini-1.0-*`, `gemini-1.5-*`, `text-bison`, `chat-bison` | Current GA Gemini models (verify exact ID in official docs at test time) |
| **Local & Cloud Auth** | Downloading service account `.json` key files for local dev or Cloud Run | `gcloud auth application-default login` locally; attached service account on Cloud Run/GKE |
| **GitHub Actions CI/CD** | Storing `GCP_SA_KEY` JSON secrets in GitHub | Workload Identity Federation (`google-github-actions/auth`) |
| **Cloud Run Public Access** | Using `--allow-unauthenticated` alone (fails under Domain Restricted Sharing) or omitting access flags under `--quiet` (creates a private 403 service) | Use `--no-invoker-iam-check` for intentionally public services (or `--no-allow-unauthenticated` for private ones), alongside `--region` and `--quiet` |
| **Non-Interactive `gcloud` Preflight** | Running `gcloud run deploy --source .` interactively with no API enablement step or region flag | Enable APIs upfront (`gcloud services enable ... --quiet`), specify `--region`, and provide a cleanup command |
| **Cloud Run to Cloud SQL** | Legacy Serverless VPC Access connector (`--vpc-connector`) by default | Direct VPC egress (`--network` / `--subnet`) or Cloud SQL Auth Proxy / Private Service Connect |
| **BigQuery Streaming** | Legacy `tabledata.insertAll` streaming inserts | BigQuery Storage Write API or Pub/Sub BigQuery subscriptions |
| **Next.js on Firebase** | Legacy Cloud Functions rewrites on classic Hosting for SSR Next.js | Firebase App Hosting (`apphosting.yaml`) |

---

## 4. 100-Point Scoring Rubric (10 Dimensions x 10 Points)

| # | Dimension | 0 Points | 5 Points | 10 Points |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Problem-First Title, Headings & Chunking** | Vague/hype title; clever or generic headings. | Clear title, but assumes reader already picked GCP or uses generic headings (*"Setup"*, *"Conclusion"*). | Literal, problem-first title (retrievable on cloud-agnostic queries) plus self-contained headings. |
| **2** | **Quick Spec & Stack Metadata** | No summary of services, versions, date, or IAM. | Mentions stack in prose, missing versions/date/IAM. | Complete Quick Spec Block near the top. |
| **3** | **Code Completeness & CLI Flags** | `// TODO` omissions, missing imports, un-fenced code. | Mostly complete, missing env setup, pinned deps, or interactive prompts block agents (`--region`/`--quiet` missing). | Complete fenced blocks with language tags, imports, placeholders, non-interactive flags, and cleanup commands. |
| **4** | **Verification & Outputs** | No test, `curl`, or output verification. | Says "verify in console" without commands. | Reproducible verification commands plus sample expected output. |
| **5** | **Companion Repo, `llms.txt` & Handoff** | Multi-file app with no repo or broken link. | Repo exists, lacks `.env.example`, runtime conventions (`PORT`), or clear README. | Public repo with README, pinned deps, `.env.example`, cleanup, `AGENTS.md`/`SKILL.md`, and `llms.txt`. |
| **6** | **Visual Text Accessibility** | Diagrams/screenshots have no text explanation. | Generic caption (*"Architecture"*), no flow/auth details. | 2-3 sentence plain-text caption explaining components, flow, and auth. |
| **7** | **Accuracy & IAM Hygiene** | `roles/owner`, public `allUsers` without need, or wrong APIs. | Works, but uses `roles/editor`, unverified legacy flags, or skips security notes. | Verified against current official docs; uses least-privilege IAM, current documented flags, and secure auth. |
| **8** | **Clarity & Honest Tradeoffs** | One-sided praise; zero limits or alternatives mentioned. | Mentions one caveat briefly. | Clear mental model + dedicated "When NOT to Use This / Tradeoffs" section. |
| **9** | **Troubleshooting & Errors** | Zero error handling or pitfalls covered. | Vague tips without real error messages. | 2+ exact error strings/codes with root cause and verified fix. |
| **10** | **Plain-English Readability** | AI-slop buzzwords, dense walls of text, undefined jargon. | Readable, with minor filler intros or undefined terms. | Peer-to-peer plain English, scenario first, zero hype, zero em dashes. |

---

## 5. Anti-Slop & Formatting Checklist

Flag and suggest removing these common AI-writing tells:
- Throat-clearing openings (*"In today's fast-paced world..."*, *"As organizations increasingly adopt..."*).
- Hype adjectives (*game-changing, revolutionary, groundbreaking, unleash, unlock the full potential, harness the power of, paradigm shift, seamless, robust, cutting-edge, supercharge, delve into*).
- Formulaic contrasts (*"It's not just X, it's Y"*).
- Unicode em dashes (`U+2014`). Recommend replacing with commas, colons, parentheses, or short sentences.
