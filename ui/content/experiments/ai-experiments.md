---
title: "AI experience"
date: "2026-12-16"
excerpt: "AI projects I've built, the tools I reach for, and the skills behind them."
---

# AI experience

My work with AI spans production agent integrations, LLM applications, and ongoing experiments in game AI. Here’s what I’ve built, what I use, and what I’m exploring next.

---

## AI Projects

### 1. MCP server for ChatGPT: Megaship Labs

A **Model Context Protocol (MCP) server** that lets ChatGPT search cruise data through typed, read-only tools.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

**What I built**

- `search_cruises` and `get_cruise` tools with **Zod-validated input schemas**
- **Read-only safety annotations** (`readOnlyHint`, `idempotentHint`, no destructive actions)
- A **fresh server instance per request**, so clients never share state
- **Grounding instructions** that keep the model from inventing sailings, prices or booking links, and make it disclose sample data
- An **`llms.txt`** and machine-readable OpenAPI spec, so AI agents can learn the API on their own

**AI concepts:** MCP · tool/function calling · schema design · hallucination guardrails · AI-readable documentation

**Stack:** Next.js · TypeScript · `@modelcontextprotocol/sdk` · Zod · Playwright

> *Built a production MCP server exposing cruise-search tools to ChatGPT, with schema-validated tool inputs, read-only safety annotations and grounding instructions to prevent hallucinated results.*

🔒 [megaship-io/megaship-labs](https://github.com/megaship-io/megaship-labs)

</details>

### 2. Agentic development: Megaship Engine

I direct **AI coding agents** to build cruise-line pricing integrations in a production Rust codebase, running one agent per cruise line in parallel.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

**What I built**

- A reusable **agent prompt** (`checkout-pricer.md`) that sets the agent's reading order, investigation steps, **stop conditions** and a **report template**
- Project-level `CLAUDE.md` / `AGENTS.md` files, so every agent starts with the same context and rules
- A review loop: agents investigate, implement and report, and I review before merging

**AI concepts:** agent orchestration · prompt engineering for long-running tasks · parallel agents · human-in-the-loop review

**Stack:** Rust · MariaDB · Next.js admin desk · Docker · Playwright · Claude Code / Codex

> *Designed agent prompts and guardrails for AI coding agents to build per-line pricing integrations in a Rust data platform, running agents in parallel with defined stop conditions and review reports.*

🔒 [megaship-io/engine](https://github.com/megaship-io/engine)

</details>

### 3. Multi-agent game AI: Toontown AI <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span>

A Dockerized Open Toontown server designed for up to **~2,000 autonomous bots** that walk, fight, quest, shop and chat like real players.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

**What I built**

- **A\* pathfinding** over waypoint and street graphs
- A **trigger → action behavior engine**, modeled on AzerothCore's mod-playerbots
- **Personality profiles** (grinder, questor, socialite) with weighted traits such as retreat thresholds, chance to join a battle, and gag-track preferences
- **Scored decisions** for quest choice, plus restocking and battle-join logic
- A **social strategy** with emote triggers and a delayed reply queue
- A distributed design where one bot process hosts ~250 bots, avoiding per-bot network fan-out

**AI concepts:** autonomous agents · multi-agent simulation · A\* search · behavior/utility systems · distributed architecture

**Stack:** Python · Panda3D · Astron · Docker Compose · FastAPI admin console + web UI <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span>

> *Architected a multi-agent simulation of up to 2,000 autonomous bots in a distributed MMO server, with A\* navigation, profile-driven behavior strategies and utility-scored decisions.*

🔒 [george-garzon/toontown-ai](https://github.com/george-garzon/toontown-ai)

</details>

### 4. LLM engineering curriculum: AI Workshop <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span>

A 12-week, hands-on path from LLM API calls to production AI systems. Each week ships a working FastAPI app.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

| Week | Topic | Status |
|---|---|---|
| 1 | LLM APIs with Python (FastAPI + OpenAI) | ✅ Built |
| 2 | Structured output & **tool calling** (cruise/ship search tools) | ✅ Built |
| 3 | **Embeddings & vector search** (cosine-similarity retrieval) | ✅ Built |
| 4 | **Production RAG** chatbot (FastAPI + Next.js, conversation store, tests) | ✅ Built |
| 5 | **Agent fundamentals**: agent loop, tool validation, human approval | <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span> |
| 6–12 | LangGraph, MCP, evals & observability, production AI, AI security, portfolio | <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span> |

**AI concepts:** LLM APIs · structured outputs · function calling · embeddings · RAG · agent loops

**Stack:** Python · FastAPI · uv · Pydantic · OpenAI SDK · Next.js · pytest

[george-garzon/ai-workshop](https://github.com/george-garzon/ai-workshop)

</details>

### 5. "Ask Me Anything" AI chatbot

A chatbot that answers questions about my experience, grounded in my resume. **[View the repository →](https://github.com/george-garzon/george-garzon-ama)**

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

- GPT-4o through **OpenRouter** model routing
- A system prompt with resume context for grounded answers
- Separate client and server apps, Dockerized and self-hosted

**AI concepts:** prompt engineering · context grounding · model routing · LLM deployment

**Stack:** Vite · React · Node.js · OpenRouter · Docker · Coolify

[george-garzon/george-garzon-ama](https://github.com/george-garzon/george-garzon-ama)

</details>

### 6. Football win-probability game

A full-stack football simulation that recalculates win probability after every play.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

- A win-probability model that blends **live game state** (score, possession, field position, plays left) with **head-to-head history**, shifting weight from history to the live game as the clock runs down
- The model internals are shown on the scoreboard (field factor, weights, live score), so you can see how each number is calculated
- <span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span> Train the XGBoost pipeline on real play-by-play data to replace the hand-tuned weights

**AI concepts:** probabilistic modeling · feature engineering · model explainability

**Stack:** Django · React · Vite · XGBoost · pandas · Docker

🔒 [george-garzon/machine-learning-demo](https://github.com/george-garzon/machine-learning-demo)

</details>

---

## Tools I Like to Use

**Day to day:** Claude Code · Codex · Next.js · TypeScript · FastAPI · Docker · Playwright

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

### AI & agents
- **[Claude Code](https://docs.claude.com/en/docs/claude-code/overview)**: agentic coding in my repos, guided by `CLAUDE.md` / `AGENTS.md`
- **Codex**: focused, in-editor changes and checks
- **[OpenAI API](https://platform.openai.com/docs)**: chat, tool calling, embeddings
- **[OpenRouter](https://openrouter.ai/docs)**: one API for many models
- **[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)**: building MCP servers
- **[Zod](https://zod.dev)** & **[Pydantic](https://docs.pydantic.dev)**: schemas for tool inputs and structured output

### Front end & mobile
- **Next.js** (App Router) · **React** · **TypeScript** · **Tailwind CSS** · **Vite**
- **Flutter** and **Expo / React Native** for mobile apps

### Back end & data
- **FastAPI** with **[uv](https://docs.astral.sh/uv/)** for Python services
- **Rust** for high-throughput data collection
- **Django** · **Node.js** · **CodeIgniter 4**
- **MariaDB / MySQL** · **PostgreSQL** · **Redis**

### Testing & quality
- **Playwright** for end-to-end tests and reusable site-testing agents
- **pytest** · **cargo test / clippy** · **GitHub Actions** · **Dependabot**

### Infra & deployment
- **Docker / Docker Compose** · **Coolify** (self-hosted deploys) · **Linux**

### Product integrations
- **Stripe** (payments) · **Resend** (email) · **Twilio** (SMS)

</details>

---

## AI Skills & Links

Each skill links to where I've used it and to the reference I learned it from.

<details>
<summary><span class="show-more">Show more ▾</span><span class="show-less">Show less ▴</span></summary>

| Skill | Where I've used it | Learn more |
|---|---|---|
| **Model Context Protocol (MCP)** | Megaship Labs MCP server | [modelcontextprotocol.io](https://modelcontextprotocol.io) |
| **Tool / function calling** | Megaship Labs · AI Workshop week 2 | [OpenAI function calling](https://platform.openai.com/docs/guides/function-calling) |
| **Structured outputs** | AI Workshop week 2 | [OpenAI structured outputs](https://platform.openai.com/docs/guides/structured-outputs) |
| **Embeddings & vector search** | AI Workshop week 3 | [OpenAI embeddings](https://platform.openai.com/docs/guides/embeddings) |
| **RAG (retrieval-augmented generation)** | AI Workshop week 4 | [AI Workshop repo](https://github.com/george-garzon/ai-workshop) |
| **Prompt engineering & grounding** | AMA chatbot · MCP instructions · agent prompts | [Claude prompt engineering guide](https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview) |
| **AI coding agents** | Megaship Engine pricer agents | [Claude Code docs](https://docs.claude.com/en/docs/claude-code/overview) · [AGENTS.md](https://agents.md) |
| **Agent Skills** | Reusable instructions for AI agents | [anthropics/skills](https://github.com/anthropics/skills) |
| **AI-readable docs (`llms.txt`)** | Megaship Labs `/llms.txt` | [llmstxt.org](https://llmstxt.org) |
| **Model routing** | AMA chatbot | [OpenRouter docs](https://openrouter.ai/docs) |
| **A\* pathfinding** | Toontown AI bot navigation | [Red Blob Games: A\*](https://www.redblobgames.com/pathfinding/a-star/introduction.html) |
| **Behavior systems for game bots** | Toontown AI strategies & profiles | [mod-playerbots](https://github.com/liyunfan1223/mod-playerbots) |
| **Gradient-boosted models** | Football win-probability game | [XGBoost docs](https://xgboost.readthedocs.io) |

</details>

---

<span class="soon"><span class="soon-dot" aria-hidden="true"></span>Soon</span> *Currently working on: agent loops with human approval (AI Workshop week 5), then LangGraph, evals and AI security.*
