# AgentleSpace101

> **A welcoming 101 space for Asexual, Aromantic, & AroAce identities.**

AgentleSpace101 is a beginner-friendly, calm, self-paced React web application with zero logins, zero backend databases, and zero timers or stressful gamification.

## Features

- **Home View**: Calm hero introduction, 3 equal pride-themed 101 module cards (with session-based `✓ Completed` badges), an invitation banner for **Explore Your Spectrum**, and links to community resources (**AVEN** & **Arocalypse**).
- **101 Module Views (`Asexual 101`, `Aromantic 101`, `AroAce 101`)**:
  - Segmented toggle between **101 Flashcards** and **101 Practice Quiz**.
  - Interactive **Myth vs. Truth** flip/reveal cards + keyboard Left/Right arrow navigation.
  - Untimed **101 Practice Quiz** with soft pastel A/B/C/D cards and warm, non-punitive explanations.
- **Explore Your Spectrum**: 6-question untimed dual-axis self-reflection (romantic & sexual attraction measured independently) mapping to 5 supportive, non-diagnostic outcome cards.
- **Curiosity Corner Chat Widget**: Floating session-persistent helper powered by **Gemini 4 Neon** (configurable via `.env`), with warm built-in fallback replies when no API key is configured.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Connecting Gemini 3.8 Flash (Optional)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

- **Local prototyping**: Set `VITE_GEMINI_API_KEY` (and optionally `VITE_GEMINI_MODEL=gemini-4-neon`).
- **Production**: Set `VITE_GEMINI_PROXY_URL=/api/chat` to forward requests through your own serverless backend proxy without exposing API keys in the browser.
- **Zero-config fallback**: Without either variable set, the chat widget automatically uses tailored built-in 101 responses.
