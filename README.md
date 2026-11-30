# InteractUp 2.0 — The Light Passage

> **Where Nervous Talkers Become National Leaders.**
> A completely redesigned web platform for **[InteractUp](https://www.interactup.in/)** (`ACCELERATING POTENTIAL`) — a student-led, peer-supported public speaking, leadership, and non-transactional community ecosystem connecting **5,000+ members across 45+ colleges** in India.

![React](https://img.shields.io/badge/React-19.1.0-171513?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.3.5-171513?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.11-171513?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.13.0-171513?style=flat-square)
![Architecture](https://img.shields.io/badge/Runtime-Static_Client_SPA-1B5E4B?style=flat-square)
![Deployment](https://img.shields.io/badge/Deploy-Vercel_Ready-000000?style=flat-square&logo=vercel&logoColor=white)

---

## Table of Contents

- [Product Overview & Problem Statement](#product-overview--problem-statement)
- [Core Experience & Design Philosophy](#core-experience--design-philosophy)
- [Implemented Features & Platform Modules](#implemented-features--platform-modules)
  - [AutoTour: Narration-Synchronized Guided Walkthrough](#autotour-narration-synchronized-guided-walkthrough)
  - [All 11 Application Hubs](#all-11-application-hubs)
  - [Global Utilities (`Ctrl+K`, Application Portal, Audio & Themes)](#global-utilities-ctrlk-application-portal-audio--themes)
- [Technical Architecture](#technical-architecture)
  - [Technology Stack & Responsibilities](#technology-stack--responsibilities)
  - [System & AutoTour Flow Architecture](#system--autotour-flow-architecture)
  - [Project Structure](#project-structure)
  - [Browser Storage & External Integrations](#browser-storage--external-integrations)
- [Installation, Build & Deployment](#installation-build--deployment)
- [Visual Documentation & Walkthrough Media](#visual-documentation--walkthrough-media)
- [Development Workflow & AI Usage Disclosure](#development-workflow--ai-usage-disclosure)
- [Hackathon Submission Information](#hackathon-submission-information)
- [Implemented Scope & Known Limitations](#implemented-scope--known-limitations)

---

## Product Overview & Problem Statement

### The Problem
College undergraduates, MBA/CA candidates, and early-stage builders across India commonly encounter three barriers:
1. **Stage & Speaking Anxiety:** Traditional clubs emphasize rehearsed speeches or competitive elimination rather than low-pressure daily speaking reps.
2. **Transactional Networking Culture:** Professional events often prioritize business cards, hierarchy, and resume posturing over genuine peer friendships and mental wellness.
3. **Fragmented Community Entry:** Prospective students and faculty coordinators struggle to locate active coaching batches, circle groups, and university program details in a cluttered interface.

### The Solution — InteractUp 2.0
**InteractUp 2.0** preserves every verified program, initiative, statistic, committee record, and official registration channel from [interactup.in](https://www.interactup.in/) while re-architecting the user experience around an unhurried, editorial spatial journey:

| Dimension | Focus | Real-World Relevance |
|---|---|---|
| **Target Users** | Undergraduate students, MBA/CA aspirants, early student founders, working professionals, and university faculty / Deans | Serves both individual students seeking confidence and academic institutions planning experiential cohorts |
| **Access Model** | Core community programs & coaching batches are **100% free** (plus one invite-only peer teaching group & one lifetime LinkedIn mastermind) | Removes financial gatekeeping, including outreach cohorts for Tier-2 and Tier-3 college students |
| **Audited Organizational Footprint** *(per official InteractUp data)* | **5,000+** active members · **45+** colleges/chapters · **120+** speaking showcases · **15,000+** peer connections · **98%** reported anxiety reduction within 3 cohorts | Grounds the experience in authentic community activity rather than speculative claims |

---

## Core Experience & Design Philosophy

- **The Light Passage Entrance (`LightPassageIntro`):** Instead of an abrupt landing page or spinner, first-visit entry on Home opens in darkness with a solitary vertical shaft of white light (**01. The First Light**), widens horizontally into an architectural doorway casting a perspective floor-light spillway (**02. The Opening**), illuminates the preserved InteractUp mark and `ACCELERATING POTENTIAL` motto (**03. Brand Reveal**), and transitions smoothly into the pre-mounted Homepage (**04. Enter InteractUp**). Always skippable via `Skip Passage →` or `Esc`, played once per session (`sessionStorage`), and disabled cleanly under `prefers-reduced-motion`.
- **Dual Paper & Obsidian Palette:** Defaults to a warm mineral-grain **Archival Parchment** (`#F4EFE6` paper / `#FCF9F2` card surfaces / `#171513` archival ink) and toggles seamlessly to **Matte Obsidian** (`#131210` background / `#1D1B18` surfaces / `#FAF5EC` ivory text), unified across both themes with subtle static SVG paper/mineral grain overlays (`InteractiveCirclesBg.jsx`).
- **Editorial Typography System:** Combines `Playfair Display` for expressive serif headlines, `Inter` for body legibility, and `JetBrains Mono` for navigation indices, telemetry, and keyboard hints.
- **Calm Navigation & Spatial Rhythm:** A grouped collapsible left rail (`Main`, `Explore`, `Organization`) that expands smoothly on hover or pins open cleanly, paired with a mobile slide-out drawer, generous spacing, subtle card elevation hover styles, and synthesized Web Audio UI click feedback.

---

## Implemented Features & Platform Modules

### AutoTour: Narration-Synchronized Guided Walkthrough

**AutoTour** (`AutoTour.jsx`, `tourScript.js`, `speechEngine.js`) transforms passive browsing into an interactive, self-guided product tour spanning all **11 routes** across **25 targeted feature stops**:

- **Feature-Level Synchronization (Zero Blind Section Cutting):** Each tour stop targets an explicit `data-tour-stop` DOM element, waits via `MutationObserver` + animation-frame checks until lazy-loaded route chunks finish mounting, scrolls smoothly to center the UI widget cleanly above the dock, applies an active focus outline (`data-tour-active="true"`), and displays a tailored explanation + interactive `"Explore:"` prompt.
- **Narration-Completion Progression:** When **Voice On** is active, scripts are broken into natural sentence chunks (`speechEngine.js`) and processed via real `SpeechSynthesisUtterance` events (`onstart`, `onend`, `onboundary`, `onerror`). AutoTour waits strictly for every sentence chunk of the active explanation to finish before stepping forward—whether an explanation runs 5 seconds or 40 seconds.
- **Adaptive Reading Mode (Voice Off):** Calculates comfortable reading timing proportional to caption word count (`~4.8s` to `24s` bounded) rather than forcing a rigid fixed timer across every screen.
- **Human-First Controls & Race Safety:** Supports **Pause / Resume** (including word-offset resume fallback when browsers clear native pause state), **Prev**, **Next / Skip**, **Replay**, **Exit**, and keyboard shortcuts (`Space` to pause/resume outside interactive inputs/buttons, `←` / `→` to step, `Esc` to exit). Manual scroll wheel or touch input pauses Autopilot immediately, and monotonic session tokens prevent stale speech or timer callbacks after rapid skips.

---

### All 11 Application Hubs

| # | Page & Hash Route | What It Solves | Implemented Capabilities & Visitor Interactions |
|---|---|---|---|
| **01** | **Home Lounge** (`#/home`) | Introduces InteractUp's mission & starting paths cleanly | Interactive 4-goal starter carousel (`HERO_PATHS`), scale telemetry (`5,000+` members, `45+` colleges, `120+` showcases, `14+` active initiatives), 4-stage interactive `STUDENT_JOURNEY` tabs, active `NOW_SHOWING` cards, gallery preview, latest notices, `Quick Jump (Ctrl+K)` trigger, and `Auto Showcase Tour` launch. |
| **02** | **University Immersion** (`#/immersion`) | Helps faculty, Deans, and placement cells plan customizable New Delhi cohorts | 4-stage pedagogical cycle & 12 competencies, behavioral observation with **InteractUp Credits**, Real Delhi Market Challenge overview, filterable **10-Mind-Game split-pane explorer** (`All / Strategy / Leadership / Technical`), landmark showcase, 4-tab itinerary (`Day 1` to `Days 3–7+`), live **`students × days` INR calculator** (`₹3,000/student/day`), and WhatsApp proposal composer modal. |
| **03** | **30-Second Speak Booth** (`#/booth`) | Lets nervous speakers practice spontaneous 30s rounds without judgment | 12 impromptu prompts + shuffle/select dropdown, `en-IN` / `en-US` speech recognition switcher, live Web Audio `<canvas>` waveform visualizer, client-side diagnostics (Word Count, WPM, Filler word counts `"um"`, `"like"`, `"actually"`, etc., and rule-based Topic Coherence check), one-click **Judges Demo Take** (~2.6s muted simulation), WhatsApp score share, and client-side **`1200×630` PNG Score Card** export. *(Live transcription requires Chrome/Edge; unsupported browsers drop cleanly to audio-activity or timed-practice mode.)* |
| **04** | **Experience Gallery** (`#/gallery`) | Verifies community energy via real talks, battles & reels | 19 remote `interactup.in` items (`15` PNG photos + `4` playable MP4 reels) with 5 category tabs (`All`, `Leader Talks`, `Debates & Battles`, `Reels & Clips`, `Workshops & Meetups`), text search, masonry layout, and keyboard-accessible lightbox (`Esc` to close). |
| **05** | **Streak Arena** (`#/streak`) | Teaches consistent speaking reps without rank-wipe fear | Rules overview (`Pauses on Loss`, `Reclaim & Resume`, `Verified Achievements`), interactive **Win / Lose / Reset Rank Simulator** (`Newcomer` → `Bronze 2/1` → `Silver 2/1` → `Gold 1`), live **Rank Credential Card preview**, **`1200×630` PNG Certificate download**, and 5-template **LinkedIn Accomplishment Post Builder** with clipboard copy. *(Simulation preview only; does not issue official external certificate IDs.)* |
| **06** | **Circle Matches** (`#/circles`) | Helps visitors choose among 9 student initiatives quickly | 3-step interactive **`CircleQuiz`** (`profile`, `priority`, `commitment` → scored Top Match + 2 Runners-Up across 75 combinations), plus a searchable 9-initiative explorer with category pills, `Free / Invite Only / Paid` filter, expandable `View details`, and direct external application links. |
| **07** | **Announcements** (`#/announcements`) | Centralizes active batch slots, meetups & milestones | Category filter bar (`All`, `Active Slots`, `Community Update`, `Milestone`) rendering a vertical timeline with direct slot-booking links. |
| **08** | **Core Committee** (`#/committee`) | Presents transparent leadership & volunteer benefits | Tenure selector tabs (`Tenure 2026 - 2027` populated with President Megha, General Secretary Nayna, and 12 core members; historical tenures clearly marked *Under Curation*), idle background portrait prewarming (`App.jsx`), shimmer placeholders with initials fallback (`Ankur`, `Tauheed`, `Dhruv`), 7 documented Privilege Charter cards, and WhatsApp volunteering confirmation modal. |
| **09** | **Startup Launchpad** (`#/startup`) | Connects student founders for accountability & execution | Overview of weekly peer check-ins, 3 pillars (`MVP Testing`, `Co-Founder Matchmaking`, `Venture Pitching`), Blueprint Syndicate link, and direct WhatsApp Start-Up group outreach. |
| **10** | **Mind Nutrients** (`#/nutrients`) | Structures weekly 10-minute peer framework teaching | 4-step peer workflow (`Pick → Study → Teach → Absorb`) for 6–7 member invite-only circles plus invite-request action links. |
| **11** | **Impact & Partners** (`#/impact`) | Showcases measurable social impact & institutional partnerships | 100-seat animated amphitheatre visualizer (`HouseSeats.jsx`: 1 seat = 50 members), all 5 verifiable national metrics, 4 Goodwill Foundations, 3 Hall of Fame milestones, 3 student testimonials, interactive **Brand vs College partnership tabs**, and WhatsApp inquiry composer (`Partners.jsx`). |

---

### Global Utilities (`Ctrl+K`, Application Portal, Audio & Themes)

- **Quick Switcher Command Palette (`CommandPalette.jsx`):** Opened via `Ctrl+K` / `Cmd+K`, the Homepage Hero pill, or Sidebar (`Quick Jump`). Filters across all **11 routes**, **Quick Actions** (`Start Auto Showcase Tour`, `Switch Light/Dark Theme`, `Mute/Enable UI Click Sounds`, `Replay The Light Passage`), and all **9 official Application Portal forms**.
- **Filterable Centralized Application Portal (`#portal`):** Appears above the footer across every page, providing 1-click category filtering (`All (9)`, `Speaking (3)`, `Networking (2)`, `Careers (2)`, `Chapters (2)`) over all verified WhatsApp groups and Google Forms.
- **Legacy Route Aliases (`router.js`):** Hash routes `#/matchmaker`, `#/initiatives`, `#/events`, and `#/about` redirect cleanly to their canonical views (`circles`, `gallery`, `impact`).

---

## Technical Architecture

### Technology Stack & Responsibilities

| Technology / API | Verified Version / Source | Role in Application |
|---|---|---|
| **JavaScript / React (JSX)** | React `^19.1.0`, ReactDOM `^19.1.0` | Component UI rendering, state hooks (`useState`, `useReducer`, `useRef`, `useEffect`), `React.lazy` route code-splitting |
| **Vite** | `^6.3.5` + `@vitejs/plugin-react` `^4.5.2` | Development HMR server, ES module chunking, production bundle generation (`dist/`) |
| **Tailwind CSS** | `^4.1.11` + `@tailwindcss/vite` | Utility layout styling paired with CSS custom properties (`--th-paper`, `--th-surface`, `--th-ink`, `--th-vermilion`, etc.) in `src/index.css` |
| **GSAP** | `^3.13.0` | `gsap.context()` timeline choreography in `LightPassageIntro.jsx` and hero reveal sequencing in `HomeHero.jsx` |
| **Hash Routing** | Custom `src/router.js` (~54 lines) | Zero-dependency hash navigation (`#/home`..`#/impact`), document title/meta description sync, alias mapping, SSR window guards |
| **Web Audio API** | Browser Native | Synthesized UI click/toggle acoustics (`src/utils/sound.js`) and real-time 32-bar microphone visualizer in `Booth.jsx` |
| **Web Speech API (`SpeechRecognition` & `SpeechSynthesis`)** | Browser Native | Live transcription in Chrome/Edge (`Booth.jsx`) and optional sentence-chunked AutoTour voice narration (`src/utils/speechEngine.js`) |
| **HTML5 Canvas 2D** | Browser Native | Client-side `1200×630` PNG card generation (`src/utils/exportCard.js`) for Speak Booth scores and Streak Credentials |
| **Backend / Database / Auth** | **None present** | Intentionally static client SPA; official community submissions hand off to Google Forms and WhatsApp URLs |
| **Hosting** | **Vercel** (`vercel.json`) | Configured Vite build & output settings with SPA fallback rewrites and long-lived asset caching |

---

### System & AutoTour Flow Architecture

```mermaid
flowchart TD
    Visitor["Visitor Opens App"] --> Intro{"First Visit on #/home & Motion Allowed?"}
    Intro -- Yes --> LP["LightPassageIntro (GSAP 4 Scenes)"]
    Intro -- No / Skipped --> Shell["App Shell (Sidebar + Active Route + Portal + Footer)"]
    LP --> Shell

    Shell --> Nav["Navigation: Sidebar / Ctrl+K Palette / Links"]
    Nav --> Router["Hash Router (#/home .. #/impact) + React.lazy Page Chunks"]

    Shell --> Interactive["Interactive Tools"]
    Interactive --> Booth["30s Speak Booth (Web Audio + SpeechRecognition + Canvas PNG)"]
    Interactive --> Streak["Streak Simulator + Live Credential PNG + LinkedIn Builder"]
    Interactive --> Quiz["Circle Matchmaker Quiz + Filtered Initiatives"]
    Interactive --> Calc["University Immersion Budget Estimator + WhatsApp Brief"]

    Shell --> TourStart["Auto Showcase Tour (25 Stops across 11 Routes)"]
    TourStart --> RouteNav["Navigate to Stop Route & Wait via MutationObserver"]
    RouteNav --> Frame["Smooth Scroll Centering + data-tour-active Highlight"]
    Frame --> Mode{"Voice Narration Enabled?"}
    Mode -- Voice On --> TTS["speechEngine: Sentence Chunks + Voice Rank"]
    TTS -- Final chunk onend --> Next["900ms Pause -> Next Stop"]
    Mode -- Voice Off --> ReadTimer["Word-Scaled Reading Progress"]
    ReadTimer -- Elapsed --> Next
```

---

### Project Structure

Exact verified layout excluding generated dependencies (`node_modules/`) and build output (`dist/`):

```text
InteractUp/
├── index.html                        # Font preloads, interactup.in preconnect & pre-paint theme script
├── package.json                      # Dependencies & Vite scripts (dev, build, preview)
├── package-lock.json                 # Locked dependency graph
├── vite.config.js                    # Vite + React + Tailwind CSS v4 configuration
├── vercel.json                       # Vercel Vite preset, SPA fallback rewrites & immutable asset cache rules
├── .gitignore                        # Excludes node_modules, dist, logs & .vercel
├── README.md                         # Project documentation
├── public/
│   ├── favicon.svg                   # Fallback SVG favicon
│   └── robots.txt                    # Search crawler permissions
└── src/
    ├── main.jsx                      # StrictMode root mount
    ├── App.jsx                       # Global shell, theme/sound persistence, idle Committee prefetch, Ctrl+K & Tour wiring
    ├── index.css                     # Light Parchment & Dark Obsidian tokens, typography & tour highlight rules
    ├── router.js                     # Client-side hash router, document title sync & legacy route aliases
    ├── data/
    │   ├── content.js                # Verified content, initiatives, forms, gallery, committee, immersion & booth topics
    │   └── tourScript.js             # 25 manually authored AutoTour stops across all 11 routes
    ├── utils/
    │   ├── exportCard.js             # 1200×630 Canvas PNG generators (Speak Booth Score Card & Rank Credential)
    │   ├── sound.js                  # Synthesized Web Audio UI tactile click/toggle sound generator
    │   └── speechEngine.js           # Chunked Web Speech Synthesis controller with monotonic cancellation & smart resume
    ├── components/
    │   ├── intro/
    │   │   ├── LightPassage.css      # GPU-only beam, doorway opening, floor spillover & wash animations
    │   │   └── LightPassageIntro.jsx # 4-scene GSAP Light Passage controller
    │   ├── home/
    │   │   ├── HomeHero.jsx          # Hero mission, path carousel, scale stats, Quick Jump (Ctrl+K) & Auto Tour trigger
    │   │   └── HomeSections.jsx      # Growth pillars, 4-stage journey tabs, events carousel & immersion preview
    │   ├── ApplicationPortal.jsx     # Shared filterable 9-form registration portal above footer
    │   ├── AutoTour.jsx              # Narration-controlled AutoTour engine & bottom floating dock
    │   ├── CircleQuiz.jsx            # 3-question interactive Circle Matchmaker widget
    │   ├── CommandPalette.jsx        # Ctrl+K / Cmd+K quick navigation modal
    │   ├── Footer.jsx                # Community CTAs, footer links & intro replay action
    │   ├── HouseSeats.jsx            # 100-seat amphitheatre visualizer & core metrics
    │   ├── Icons.jsx                 # Inline UI & route icons
    │   ├── InteractiveCirclesBg.jsx  # Subtle dual-theme mineral/paper texture layer
    │   ├── PageHeader.jsx            # Shared editorial header for inner hubs
    │   ├── Partners.jsx              # Tabbed Brand/College partnership benefits & WhatsApp inquiry composer
    │   └── Sidebar.jsx               # Hover-to-expand / pinnable desktop rail & mobile slide-out drawer
    └── pages/
        ├── Home.jsx                  # Route 01 — Home Lounge
        ├── Immersion.jsx             # Route 02 — University Immersion Program
        ├── Booth.jsx                 # Route 03 — 30-Second Speak Booth
        ├── Gallery.jsx               # Route 04 — Live Experience Gallery
        ├── Streak.jsx                # Route 05 — Certificate Streak Arena
        ├── Circles.jsx               # Route 06 — Initiatives & Circle Matches
        ├── Announcements.jsx         # Route 07 — Announcements & Updates
        ├── Committee.jsx             # Route 08 — National Core Committee
        ├── Programs.jsx              # Routes 09 & 10 — Startup Launchpad & Mind Nutrients
        └── Impact.jsx                # Route 11 — Impact & Partnerships
```

---

### Browser Storage & External Integrations

- **Environment Variables:** None required. No API keys or server secrets are referenced anywhere in the codebase.
- **Browser Storage (`window.localStorage` & `window.sessionStorage`):**
  - `iu-theme-v2` (`localStorage`): Saves `'light'` (default) or `'dark'`.
  - `iu-sidebar-pinned` (`localStorage`): Remembers pinned desktop sidebar preference.
  - `iu-sound` (`localStorage`): Persists tactile UI click feedback (`'true'` / `'false'`).
  - `iu-intro-seen` (`sessionStorage`): Ensures **The Light Passage** runs automatically once per session on `#/home`.
- **External Integrations (Links & Hosted Media):**
  - Media assets load cleanly over HTTPS from `https://www.interactup.in/assets/...` (with preconnect optimization in `index.html`).
  - Official registration, coaching, and team contacts open verified external `https://forms.gle/...`, `https://chat.whatsapp.com/...`, `https://wa.me/918383848516`, and `https://lnkd.in/...` endpoints in new tabs.

---

## Installation, Build & Deployment

### Prerequisites
- **Node.js `>= 18`** (declared in `package.json` `engines`) and **`npm`**

### Local Development
```bash
# 1. Clone the repository
git clone https://github.com/varun-kumar-hub/InteractUp.git
cd InteractUp

# 2. Install dependencies
npm install

# 3. Start Vite development server (default http://localhost:5173)
npm run dev
```

### Production Build & Local Preview
Using exact scripts defined in `package.json`:
```bash
# Build optimized production bundle into dist/
npm run build

# Serve the production build locally for inspection
npm run preview
```

### Automated Tests Status
- No formal test runner (`vitest`, `jest`, or `playwright`) is bundled inside `package.json` (`npm test` is not configured). Build compilation (`vite build`), multi-route SSR smoke verification, data-to-DOM tour anchor matching, and preview HTTP checks were run via standalone Node verification scripts.

### Deploying to Vercel
`vercel.json` is already configured for Vite (`buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrites to `/index.html`, and immutable caching for `/assets/(.*)`):

1. Open the **Vercel Dashboard → Add New Project → Import `varun-kumar-hub/InteractUp`**.
2. Retain the detected **Vite** preset and click **Deploy**, **or** deploy directly via CLI:
   ```bash
   npx vercel --prod
   ```

---

## Visual Documentation & Walkthrough Media

No local screenshot files are currently committed in this repository (a `screenshots/` directory has not been added yet). Before final hackathon submission, capture and store screenshots at the paths below:

```markdown
<!-- Capture and save to d:\InteractUp\screenshots\ before enabling -->
- Homepage (Light Parchment & Hero): `screenshots/homepage.png` *(missing — capture pending)*
- Collapsible / Pinned Sidebar Navigation: `screenshots/sidebar.png` *(missing — capture pending)*
- AutoTour Guided Overlay & Spotlight: `screenshots/autotour.png` *(missing — capture pending)*
- 30-Second Speak Booth & PNG Score Card: `screenshots/speak-booth.png` *(missing — capture pending)*
- Mobile Experience (360px–412px Viewport): `screenshots/mobile.png` *(missing — capture pending)*
```

- **Demo Walkthrough Video:** `TO BE UPDATED`

---

## Development Workflow & AI Usage Disclosure

Transparent distinction between developer tooling, AI assistance during engineering, and runtime application logic:

- **Developer & Hosting Tooling:** Built using standard React/Vite tooling, Git for version control (`VarunKumar988`), GitHub (`varun-kumar-hub/InteractUp`), and Vercel configuration (`vercel.json`).
- **AI-Assisted Development:** Agentic AI coding assistance was used iteratively during the redesign to scaffold components, consolidate Tailwind v4 theme tokens (`Light` / `Dark`), refine GSAP entrance timelines, implement the refactored narration-driven `AutoTour` state machine, author `README.md`, and run Node/SSR verification scripts—under human prompt direction, UI screenshot critiques, and verification against official `interactup.in` content.
- **AI Inside Application Runtime:** **Zero external AI APIs, LLMs, or cloud inference calls exist at runtime.**
  - **Speak Booth (`Booth.jsx`)** evaluates pace (WPM), filler-word counts, and prompt coherence using deterministic JavaScript keyword matching (`TOPIC_KNOWLEDGE`, `COMMUNICATION_CONCEPTS`) alongside the browser's built-in `SpeechRecognition` engine where supported.
  - **Circle Matchmaker (`CircleQuiz.jsx`)** computes recommendations using deterministic weighted scoring (`matchInitiatives`).
  - **AutoTour (`speechEngine.js`)** renders pre-authored scripts (`tourScript.js`) via the browser's local `window.speechSynthesis` API when enabled.

---

## Hackathon Submission Information

| Submission Item | Link / Status |
|---|---|
| **GitHub Repository** | [`https://github.com/varun-kumar-hub/InteractUp`](https://github.com/varun-kumar-hub/InteractUp) |
| **Live Deployed Website (Vercel)** | `TO BE UPDATED` |
| **Google Drive Project Folder** | `TO BE UPDATED` |
| **Demo Walkthrough Video** | `TO BE UPDATED` |

---

## Implemented Scope & Known Limitations

- **Client-Only Static Persistence:** Because there is no backend database, Streak Simulator rank changes do not persist across page reloads and do not mint official verified database certificates on InteractUp servers (`Streak.jsx` notes this explicitly). Application submissions, partnership requests, and campus proposals route into InteractUp's official external Google Forms and WhatsApp numbers.
- **Browser Speech API Variance:**
  - In **Speak Booth**, live automatic speech transcription uses `window.SpeechRecognition` / `webkitSpeechRecognition`, which is supported primarily in Chromium-based browsers (Chrome/Edge) and requires microphone access. Non-Chrome browsers fall back cleanly to vocal-activity amplitude tracking or timed practice rounds, while muted demo visitors can use **Judges Demo Take**.
  - In **AutoTour**, **Voice On** playback depends on installed OS/browser voices (`speechSynthesis`). On platforms where `speechSynthesis` is unsupported or restricted without user interaction, AutoTour disables the Voice toggle gracefully and presents complete written captions with reading-time progression.
- **Remote Media Availability:** Page photos, MP4 video reels, logos, and committee portraits load from `https://www.interactup.in/assets/...`; rendering media images depends on connectivity to `www.interactup.in` (Committee portraits degrade gracefully to monogram initials badges if an image is unavailable or lacks a photo—note `Ankur`, `Tauheed`, and `Dhruv` currently render initials badges, and prior committee tenures before `2026 - 2027` display under-curation notices).
- **Live Browser Device Testing Scope:** Production compilation (`vite build`), 11-route SSR rendering checks, Circle Quiz deterministic testing (`75` combinations), and AutoTour unit/lifecycle verification ran in Node/Vite; interactive multi-viewport browser clicks and real microphone/TTS playback on physical Android hardware were not directly measured via automated browser tooling in this environment.

---

*Built to make discovering InteractUp clear, tactile, and welcoming—helping nervous talkers take their first 30 seconds on stage without ego or barriers.*
