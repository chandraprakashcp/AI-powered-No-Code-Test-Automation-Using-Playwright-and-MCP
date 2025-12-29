README.md
AI-powered No‑Code Test Automation (Playwright + MCP + LLM)
Overview

Purpose: No‑code platform to record, resolve, and execute UI test steps using accessibility snapshots and LLM-assisted locator resolution (single + batch), with Playwright-based agents and artifact capture.
Key value: Turn human step descriptions into robust element refs automatically; capture artifacts (screenshots/traces/videos) for debugging and replay.
Features

LLM locator resolution: single and batch resolution with prompt templates, JSON-only output expectation, robust parsing and fallbacks (LlmResolveLocatorUseCase).
Snapshot truncation: smart, context-aware truncation to fit LLM token limits while preserving relevant lines.
Retry & backoff: exponential backoff for rate-limits (429), request-too-large (413), and JSON validation errors.
Playwright agent (MCP): capture accessibility snapshot, record and run steps, store artifacts under artifacts/.
Artifact storage: screenshots, traces, videos, and scripts per run for inspection.
Pluggable LLM infra: abstract ILlmClient + LlmClientFactory to support OpenAI/Azure/other providers via env config.
Architecture & Components

Web UI: frontend app under web-app (Vite + TypeScript) for creating tests, viewing artifacts, and running agents.
Backend / Core: Node + TypeScript services in src/ — API, orchestration, LLM use cases and agent hooks.
MCP / Agent: Playwright-based capture/execution; artifacts stored under artifacts/.
LLM Layer: src/infrastructure/llm contains ILlmClient, LlmClientFactory and provider adapters.
Locator use case: llm-resolve-locator.usecase.ts — prompt builders, truncation, retry, parsing, batch support.
Config & env: config/ and src/core/env.ts centralize environment settings and logging.
Key files / places to review

Locator implementation: llm-resolve-locator.usecase.ts
LLM infra: llm
Core app/server: app.ts and server.ts
Web UI: web-app
Artifacts directory: artifacts
Configs: config
Agent Postman collection: no-code-playwright-agent.postman_collection.json
Tech stack & tools

Languages: TypeScript (backend + frontend)
Runtime/build: Node.js, npm
Frontend tooling: Vite
Agent/test runtime: Playwright (captures screenshots, traces, videos)
LLM providers: Abstracted; configurable via env (OpenAI, Azure, etc.)
Dev tools: Postman collection for agent endpoints; logging utilities in src/infrastructure/logging.
Environment & configuration (important)

Provide these env vars (examples):
LLM_API_KEY — API key for LLM provider
LLM_PROVIDER — provider name (openai|azure|custom)
LLM_MODEL — model identifier
LLM_BASE_URL — (optional) base url for provider
LLM_API_VERSION — (optional) provider API version
LLM_DEPLOYMENT_NAME — (Azure) deployment
LLM_MAX_TOKENS — default token limit
LLM_TEMPERATURE — default temperature
Keep secrets out of repo (.env, API keys, config/* with creds). Add .gitignore entries:
node_modules/, .env, artifacts/, .vscode/, *.log, dist/
Quick start (local)

Install deps (root + web UI):
npm install
cd web-app
npm install
cd ..

Inspect available scripts:
npm run
cd web-app && npm run

Typical start (adjust per package.json scripts):
# backend -trerminal 1
npm run dev

# web UI -terminal 2
cd web-app
npm run dev


Configure env (Linux/Windows PowerShell examples):
# Windows PowerShell
$env:LLM_API_KEY="your_key"
$env:LLM_PROVIDER="openai"

Using the LLM locator resolver :
const usecase = getLlmResolveLocatorUseCase();
const res = await usecase.execute({
  target: "Email",
  actionType: "fill",
  snapshot: accessibilitySnapshot,
  value: "user@example.com"
});

The primary class is LlmResolveLocatorUseCase (singleton via getLlmResolveLocatorUseCase()).
Example invocation (pseudocode):
Batch resolution

Use executeBatch() with BatchLocatorTarget[] to resolve multiple fields in one call (more efficient for forms).
Artifacts & debugging

Runs produce per-run folders under artifacts/<run-id>/ with screenshots/, traces/, videos/, scripts/.
Use these to replay failures and validate LLM decisions.
Limitations & recommendations



