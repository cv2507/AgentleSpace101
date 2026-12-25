# Product Requirements Document (PRD) & App Specification: AgentleSpace101

| Metadata | Details |
| :--- | :--- |
| **Product Name** | AgentleSpace101 |
| **Live URL** | [https://agentlespace101.vercel.app](https://agentlespace101.vercel.app) |
| **Repository** | [https://github.com/cv2507/AgentleSpace101](https://github.com/cv2507/AgentleSpace101) |
| **Status** | Live / Production (v1.0) |
| **Last Updated** | December 25, 2026 |

---

## 1. Executive Summary

**AgentleSpace101** is a welcoming, beginner-friendly educational web application dedicated to **Asexual**, **Aromantic**, and **AroAce** identities. Designed around the core principles of *zero jargon, zero logins, and zero judgment*, the platform provides self-paced flashcards, Myth vs. Truth cards, an interactive spectrum exploration tool, and an on-demand **Curiosity Corner** chat assistant.

---

## 2. Problem Statement & Goals

### Problem
Beginners questioning their own identity—or allies looking to support someone they care about—often encounter dense academic terminology, fragmented forum discussions, or intimidating spaces when trying to learn the basics of asexuality and aromanticism.

### Product Goals
1. **Approachable Education:** Present foundational 101 concepts in warm, everyday language.
2. **Privacy-First Access:** Require zero accounts, logins, or personal data collection so users can explore safely and anonymously.
3. **Interactive Self-Paced Learning:** Combine bite-sized flashcards, myth-busting cards, and a gentle self-reflection quiz.
4. **Discoverability:** Ensure clean URLs, dynamic page titles, and search engine indexing so learners can find each topic directly.

---

## 3. Target Audience & User Personas

* **The Questioning Beginner:** Someone newly wondering if they might be on the ace or aro spectrum who wants clear, non-clinical explanations and a low-pressure way to reflect on their feelings.
* **The Supportive Ally (Friend, Partner, or Family Member):** Someone who wants to understand a loved one's identity, unlearn common myths, and learn practical ways to be supportive.
* **The Curious Learner:** General visitors looking for an accessible, structured 101 overview of Asexual, Aromantic, and AroAce experiences.

---

## 4. Functional Requirements & Core Features

### 4.1 Navigation & Layout (`Navbar.jsx`)
* Floating, responsive navigation bar featuring the **AgentleSpace101** brand mark (4-color gradient arched "A" monogram) and tagline.
* Desktop horizontal navigation and accessible mobile slide-out drawer with keyboard (`Escape`) support and focus management.
* Direct navigation across all 5 core views.

### 4.2 Home Hub (`HomeView.jsx`)
* Hero section introducing the mission (*"Built for beginners • Learn at your own pace • Zero judgment"*).
* Three color-coded module entry cards (**Asexual 101**, **Aromantic 101**, **AroAce 101**), each highlighting included Myth vs. Truth cards.
* Callout banner guiding users to the **Explore Your Spectrum** interactive tool.

### 4.3 Educational Modules (`ModuleView.jsx`)
Each module provides structured, beginner-friendly content tailored to its topic:
* **Asexual 101 (`/asexual-101`):** Understanding sexual attraction, the ace spectrum, and unlearning common myths.
* **Aromantic 101 (`/aromantic-101`):** Exploring romantic attraction, deep platonic love, and aro experiences.
* **AroAce 101 (`/aroace-101`):** Where both identities meet, thriving without romance or sex, and how to be an ally.
* **Interactive Formats:** Toggleable **101 Flashcards** and **Myth vs. Truth** cards for active, self-paced learning.

### 4.4 Explore Your Spectrum (`SpectrumQuizView.jsx`)
* Accessible at `/explore`.
* Interactive, non-diagnostic self-reflection experience helping users explore where their feelings might resonate on the asexual and aromantic spectra.

### 4.5 Curiosity Corner (`ChatWidget.jsx`)
* Persistent floating chat widget anchored in the bottom-right corner.
* Allows users to ask follow-up questions in real time via a backend serverless endpoint (`/api`), maintaining a supportive, beginner-friendly tone.

---

## 5. Information Architecture & Routing

The application uses client-side URL routing with dynamic document `<title>` updates per route and Vercel SPA rewrites (`vercel.json`) so direct links and page refreshes resolve cleanly without 404 errors.

| Route | Component | Page Title | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `HomeView.jsx` | `AgentleSpace101: Asexual, Aromantic, & AroAce 101` | Landing page and module directory |
| `/asexual-101` | `ModuleView.jsx` | `Asexual 101 \| AgentleSpace101` | Asexual 101 flashcards & myths |
| `/aromantic-101` | `ModuleView.jsx` | `Aromantic 101 \| AgentleSpace101` | Aromantic 101 flashcards & myths |
| `/aroace-101` | `ModuleView.jsx` | `AroAce 101 \| AgentleSpace101` | AroAce 101 flashcards & allyship |
| `/explore` | `SpectrumQuizView.jsx` | `Explore Your Spectrum \| AgentleSpace101` | Interactive spectrum reflection tool |

---

## 6. Technical Specification

### 6.1 Tech Stack
* **Frontend Framework:** React (bundled with Vite)
* **Styling:** Custom CSS (`src/styles/`), Google Fonts (`Plus Jakarta Sans` & `Inter`)
* **Backend / API:** Vercel Serverless Functions (`api/`)
* **Hosting & CI/CD:** Vercel (connected to GitHub `main` branch for automatic deployments)
* **SEO & Indexing:** `public/sitemap.xml`, `public/robots.txt`, Google Search Console verification

### 6.2 Repository Structure
```text
AgentleSpace101/
├── api/                    # Serverless backend endpoints (Curiosity Corner)
├── public/                 # Static assets served from root
│   ├── favicon.svg         # Transparent 4-color gradient "A" brand icon
│   ├── robots.txt          # Search engine crawler directives
│   └── sitemap.xml         # XML sitemap listing all 5 core routes
├── src/
│   ├── components/         # UI views and reusable components
│   │   ├── ChatWidget.jsx
│   │   ├── HomeView.jsx
│   │   ├── ModuleView.jsx
│   │   ├── Navbar.jsx
│   │   └── SpectrumQuizView.jsx
│   ├── data/               # Structured educational content & quiz data
│   ├── services/           # API client helpers
│   ├── styles/             # Application stylesheets
│   ├── App.jsx             # Root component & client-side route handling
│   └── main.jsx            # React DOM entry point
├── index.html              # HTML shell, meta tags, fonts, and favicon link
├── vercel.json             # SPA fallback rewrite rules for direct URL access
├── vite.config.js          # Vite build configuration
└── package.json            # Dependencies and build scripts
```

### 6.3 Brand & Visual Identity
* **Brand Mark:** Geometric rounded "A" monogram with a gentle arched crossbar.
* **Primary Gradient:** `#7C3AED` (0%) → `#EC4899` (38%) → `#F97316` (70%) → `#2563EB` (100%).
* **Theme Palette:** Soft pastel gradient backgrounds (lavender, mint, peach) paired with crisp white elevated cards and high-contrast dark slate typography for readability.
* **Typography:** `Plus Jakarta Sans` for headings and brand title; `Inter` for body copy and UI controls.

---

## 7. Non-Functional Requirements

* **Privacy & Security:** Zero user authentication, zero cookies/tracking required for core learning, and API keys securely stored via environment variables (`.env` excluded from version control).
* **Accessibility (a11y):** Semantic HTML landmarks (`<header>`, `<nav>`, `<aside>`), ARIA attributes (`aria-label`, `aria-current`, `aria-expanded`, `aria-modal`), keyboard navigation, and focus management on mobile drawers.
* **Performance:** Lightweight Vite production bundle with inline SVG iconography and fast static asset delivery via Vercel Edge Network.
* **SEO Readiness:** Verified in Google Search Console with `/sitemap.xml` returning `Success` and all 5 primary routes discovered.

---

## 8. Future Roadmap (Post-v1.0 Ideas)

* **Expanded Resource Library:** Curated external reading lists, community glossaries, and ally conversation guides.
* **Accessibility Enhancements:** High-contrast / dark mode toggle and adjustable text sizing.
* **Shareable Cards:** Ability to export or share individual Myth vs. Truth cards for educational awareness on social media.
* **Localization:** Multi-language support to make 101 education accessible globally.