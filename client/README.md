# LabSafe XR

> **Immersive Lab Safety Training Platform** — Practice lab procedures in virtual reality before entering real labs.

Built for the **Cambridge RealityX Hackathon** | Track: *Applications of XR in Education*

---

## The Problem

Students routinely make avoidable safety and procedural errors in chemistry and engineering labs. Traditional safety training relies on static manuals and videos that fail to build real procedural memory.

## The Solution

**LabSafe XR** is a web-based XR lab rehearsal platform that lets students practice lab procedures in an immersive 3D environment with:

- ✅ Step-by-step guided workflows with interactive 3D objects
- ⚠️ Real-time hazard detection and safety alerts
- 🤖 AI-powered adaptive hints (Google Gemini) that explain *why* something is dangerous
- 📊 Post-session quizzes with concept-level feedback
- 👩‍🏫 Teacher analytics dashboard for class-wide progress tracking

---

## Features

| Feature | Description |
|---|---|
| **Role Selection** | Student or Teacher pathways with tailored experiences |
| **Guest Access** | Frictionless entry — no sign-up required to start learning |
| **Module Catalog** | Browse lab modules by difficulty, duration, and XR type |
| **Lesson Briefs** | Learning objectives, prerequisites, and safety warnings before each session |
| **XR Lab Session** | Interactive 3D lab environment with A-Frame / WebXR |
| **AI Safety Coach** | Gemini-powered hints and hazard explanations in real-time |
| **Assessment Engine** | Post-session quizzes with concept tagging and scoring |
| **Results & Feedback** | Score breakdown, concept mastery, and retry recommendations |
| **Teacher Dashboard** | Class analytics, student progress, and performance metrics |
| **Profile & Settings** | Text size, audio, motion sensitivity, high contrast, theme toggle |
| **Multi-language** | English, Spanish, French, German, and Chinese |
| **Sound Effects** | Audio feedback for interactions (respects user audio settings) |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 |
| **3D / XR** | A-Frame (WebXR-compatible) |
| **State Management** | Zustand (persisted to localStorage) |
| **AI** | Google Gemini 2.0 Flash API |
| **Styling** | CSS Modules + CSS Custom Properties |
| **Routing** | React Router v7 |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- A [Google Gemini API key](https://aistudio.google.com/apikey) (free tier available)

### Installation

```bash
# Clone the repository
git clone https://github.com/ritikiitg/LabSafe-XR
cd client

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your Gemini API key

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

---

## Project Structure

```
client/
├── public/                # Static assets (logos, sounds, icons)
├── src/
│   ├── data/
│   │   ├── modules.ts     # Lab module definitions & steps
│   │   ├── quizzes.ts     # Assessment questions per module
│   │   └── translations.ts # i18n strings (en, es, fr, de, zh)
│   ├── pages/
│   │   ├── RoleSelectPage.tsx          # Screen 1: Student/Teacher selection
│   │   ├── AccessPage.tsx              # Screen 2: Guest/Login/Signup
│   │   ├── CatalogPage.tsx             # Screen 3: Module catalog
│   │   ├── LessonBriefPage.tsx         # Screen 4: Lesson overview
│   │   ├── XRSessionPage.tsx           # Screen 5: 3D XR lab session
│   │   ├── AssessmentPage.tsx          # Screen 6: Post-session quiz
│   │   ├── ResultsPage.tsx             # Screen 7: Score & feedback
│   │   ├── ProfilePage.tsx             # Screen 8: Profile & settings
│   │   └── TeacherDashboardPage.tsx    # Teacher analytics dashboard
│   ├── services/
│   │   ├── aiService.ts   # Gemini AI integration (hints + explanations)
│   │   └── soundService.ts # Audio feedback system
│   ├── stores/
│   │   ├── userStore.ts   # User state (role, settings, theme)
│   │   └── sessionStore.ts # Session state (progress, scores, history)
│   ├── App.tsx            # Router & protected routes
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles & design tokens
├── index.html             # HTML entry point
├── .env.example           # Environment variable template
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_GEMINI_API_KEY` | Your Google Gemini API key for AI-powered hints |

Create a `.env` file in the `client/` directory (see `.env.example`).

---

## Available Scripts

```bash
npm run dev       # Start development server with HMR
npm run build     # Build for production (TypeScript check + Vite build)
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## User Flows

### Student Flow
`Role Select → Access (Guest/Login) → Module Catalog → Lesson Brief → XR Session → Assessment → Results`

### Teacher Flow
`Role Select → Access (Login) → Teacher Dashboard (analytics, class metrics, student progress)`

---

## Hackathon Context

- **Event**: Cambridge RealityX — Applied AI × XR Hackathon
- **Venue**: University of Cambridge
- **Track**: Applications of XR in Education
- **Key Metric**: Safety error reduction through XR rehearsal

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
