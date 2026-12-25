# AgentleSpace101

> **A welcoming 101 space for Asexual, Aromantic, & AroAce identities.**

**Live Site:** [agentlespace101.vercel.app](https://agentlespace101.vercel.app/) · **Documentation:** [PRD.md](./PRD.md) | [PDF](./docs/AgentleSpace101_App_Specification_PRD.pdf)

AgentleSpace101 is a beginner-friendly, calm, self-paced React web application with zero logins, zero backend databases, and zero timers or stressful gamification.

## Features

- **Home View**: Calm hero introduction, 3 equal pride-themed 101 module cards (with session-based `✓ Completed` badges), an invitation banner for **Explore Your Spectrum**, and links to community resources (**AVEN** & **Arocalypse**).
- **101 Module Views (`Asexual 101`, `Aromantic 101`, `AroAce 101`)**:
  - Segmented toggle between **101 Flashcards** and **101 Practice Quiz**.
  - Interactive **Myth vs. Truth** flip/reveal cards + keyboard Left/Right arrow navigation.
  - Untimed **101 Practice Quiz** with soft pastel A/B/C/D cards and warm, non-punitive explanations.
- **Explore Your Spectrum**: 6-question untimed dual-axis self-reflection (romantic & sexual attraction measured independently) mapping to 5 supportive, non-diagnostic outcome cards.
- **Curiosity Corner Chat Widget**: Floating session-persistent helper powered by **Gemini** via a secure Vercel serverless proxy (`api/chat.js`), with warm built-in fallback replies when no API key is configured.

## Quick Start

Install dependencies and run the frontend locally:

```bash
npm install
npm run dev
```

To test locally **with** the `/api/chat` serverless proxy:

```bash
npx vercel dev
```

To build for production:

```bash
npm run build
```

## Connecting Gemini (Serverless Proxy)

Requests from Curiosity Corner are routed through `api/chat.js` so your API key stays server-side and is never exposed in the browser. The proxy is configured with `maxOutputTokens: 2048` and `thinkingLevel: 'LOW'` for complete, responsive replies.

### Local Setup

Copy `.env.example` to `.env` (already ignored by `.gitignore`):

```bash
cp .env.example .env
```

### Production Setup (Vercel)

Add the following variables under **Project Settings → Environment Variables** (Production):

- `GEMINI_API_KEY` — Your Google AI Studio API key (Secret)
- `GEMINI_MODEL` — Model name (e.g., `gemini-3.8-flash`)
- `VITE_GEMINI_PROXY_URL` — Proxy endpoint (`/api/chat`)

Without these variables configured, the chat widget automatically falls back to tailored built-in 101 responses.

## Documentation

- **[App Specification & PRD (Markdown)](./PRD.md)** — Product vision, user personas, functional requirements, URL routing, serverless architecture, and roadmap.
- **[App Specification & PRD (PDF)](./docs/AgentleSpace101_App_Specification_PRD.pdf)** — Formatted PDF version for offline reading and portfolio sharing.