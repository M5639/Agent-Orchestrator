# AgentOS AI

A production-ready no-code AI Agent SaaS platform. Users describe what they want in one sentence and the platform automatically creates, configures, and deploys a complete AI agent.

## Run & Operate

- `pnpm --filter @workspace/agentos run dev` — run the frontend (port auto-assigned)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, Recharts, Wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/db/src/schema/` — Drizzle DB schema (agents, conversations, workflows, knowledge, marketplace, activity)
- `artifacts/api-server/src/routes/` — Express route handlers (agents, conversations, workflows, knowledge, marketplace, analytics, models, integrations)
- `artifacts/agentos/src/` — React frontend (landing, dashboard, agents, workflow builder, marketplace, analytics, integrations, settings)
- `lib/api-client-react/src/generated/` — Generated React Query hooks (do not hand-edit)
- `lib/api-zod/src/generated/` — Generated Zod schemas (do not hand-edit)

## Architecture decisions

- OpenAPI-first: all API contracts defined in `openapi.yaml`, never hand-written types
- Dark mode by default with light mode toggle
- Agent generator uses rule-based NLP inference (no external AI API required for agent creation)
- Marketplace listings have nullable `agent_id` to support template listings not tied to a specific user agent
- Integrations connection state is in-memory (per-process); production would persist to DB per user

## Product

- **Landing page** — hero with animated dark background, pricing, testimonials, FAQ, CTA
- **Auth** — Email + Google + GitHub + Microsoft sign-in (simulated; wire to Clerk for production)
- **Dashboard** — agents grid, usage stats, cost tracker, activity timeline
- **AI Agent Generator** — one-sentence prompt → full agent config (name, avatar, personality, goals, rules, prompt, integrations)
- **Workflow Builder** — visual drag-and-drop canvas with 20 node types (AI, Condition, API, Email, SMS, WhatsApp, etc.)
- **Knowledge Base** — document upload with processing status (PDF, Word, Excel, PPT, TXT, MD, CSV, Website)
- **Marketplace** — 15 pre-seeded agent templates across 9 categories, one-click install
- **Analytics** — conversations, success rate, response speed, token usage, cost, Recharts area/bar charts
- **Integrations** — 20 integrations (Gmail, Slack, Discord, WhatsApp, Notion, Shopify, Stripe, HubSpot, etc.)
- **Settings** — profile, API keys, billing, model preferences tabs
- **AI Models** — 10 models across 7 providers (OpenAI, Anthropic, Google, DeepSeek, xAI, Mistral, Ollama)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After changing `openapi.yaml`, always run `pnpm --filter @workspace/api-spec run codegen` before touching backend or frontend
- `SiMicrosoft` does not exist in `react-icons/si` — use `Grid2X2` from lucide-react for Microsoft branding
- Marketplace `agent_id` is nullable (template listings have no parent agent)
- DB push needed after schema changes: `pnpm --filter @workspace/db run push`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
