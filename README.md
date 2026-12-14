# AI Interview Coach

AI Interview Coach is a full-stack SaaS application that helps students and job seekers prepare for real interviews. Users upload a resume, choose a target role, complete an adaptive AI-driven mock interview, and receive a detailed, scored performance report — with history tracked over time.

![Status](https://img.shields.io/badge/status-v1.0-6D5EF8) ![Node](https://img.shields.io/badge/node-%3E%3D18-22D3EE) ![License](https://img.shields.io/badge/license-MIT-8b93a7)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Backend](#running-the-backend)
- [Running the Frontend](#running-the-frontend)
- [MongoDB Atlas Setup](#mongodb-atlas-setup)
- [AI Provider Setup (Groq)](#ai-provider-setup-groq)
- [Switching AI Providers](#switching-ai-providers)
- [Running with Docker](#running-with-docker)
- [Deployment](#deployment)
- [API Overview](#api-overview)
- [Screenshots](#screenshots)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Overview

Traditional interview prep tools give you a static question bank. AI Interview Coach instead runs a **live, adaptive interview loop**: it reads your resume, asks one question at a time, evaluates each answer across four dimensions (technical depth, communication, problem solving, confidence), decides whether to probe with a follow-up, and finishes with a synthesized report and concrete next steps.

## Features

- 🎯 **Resume-aware interviews** — PDF resumes are parsed and structured (skills, projects, education, experience) and used to personalize every question
- 💬 **One question at a time** — a realistic, sequential interview flow instead of a quiz form
- 🔁 **Adaptive follow-ups** — the AI decides in real time whether an answer warrants a deeper probe
- 📊 **Four-dimension scoring** — technical, communication, problem solving, and confidence, scored independently
- 📈 **Progress tracking** — dashboard stats, history, and score trends across sessions
- 🔐 **JWT authentication** with hashed passwords and protected routes
- 🧩 **Modular AI layer** — swap between Groq, OpenAI, Claude, Gemini, or a local Ollama model via one environment variable
- 🖤 **Polished dark-theme SaaS UI** with glassmorphism, loading skeletons, empty states, and toast notifications

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, react-hot-toast, lucide-react
**Backend:** Node.js, Express.js
**Database:** MongoDB Atlas + Mongoose
**Auth:** JWT + bcrypt
**File upload:** Multer
**Resume parsing:** pdf-parse + AI structuring
**AI:** Modular provider layer — Groq (default), OpenAI, Claude, Gemini, Ollama
**Deployment:** Vercel (frontend) · Render (backend) · MongoDB Atlas (database)

## Folder Structure

```
ai-interview-coach/
├── backend/
│   ├── config/              # env loader, MongoDB connection
│   ├── controllers/         # route handler logic
│   ├── middleware/          # auth, error handling, validation, upload
│   ├── models/               # Mongoose schemas (User, Resume, InterviewSession, InterviewReport)
│   ├── routes/               # Express routers
│   ├── services/
│   │   ├── aiService/
│   │   │   ├── providers/    # groq, openai, claude, gemini, ollama
│   │   │   ├── prompts.js    # centralized prompt templates
│   │   │   └── index.js      # provider router
│   │   ├── interviewService.js
│   │   └── resumeParserService.js
│   ├── utils/                # ApiError, asyncHandler, tokens, scoring
│   ├── validators/           # express-validator chains
│   ├── app.js
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/            # route-level views
│   │   ├── components/
│   │   │   ├── landing/      # Hero, Features, HowItWorks, Testimonials, CTA
│   │   │   ├── dashboard/    # StatsCard, RecentInterviews
│   │   │   ├── interview/    # QuestionCard, AnswerFeedback, ProgressBar
│   │   │   ├── layout/       # Navbar, Footer, Sidebar, ProtectedRoute
│   │   │   └── ui/           # Button, Input, Card, Modal, Skeleton, ScoreRing...
│   │   ├── layouts/           # MainLayout, DashboardLayout
│   │   ├── contexts/          # AuthContext
│   │   ├── hooks/              # useAuth, useDocumentTitle
│   │   ├── services/           # axios API clients
│   │   └── utils/              # constants, formatters
│   ├── Dockerfile
│   ├── vercel.json
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- A MongoDB Atlas account (free tier is enough)
- A Groq API key (free tier available) — or an API key for another supported provider

### Clone and install

```bash
git clone <your-repo-url> ai-interview-coach
cd ai-interview-coach

cd backend && npm install
cd ../frontend && npm install
```

## Environment Variables

Copy the example env files and fill in your own values.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**backend/.env**

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string used to sign JWTs |
| `CLIENT_URL` | Frontend origin, for CORS (`http://localhost:5173` in dev) |
| `AI_PROVIDER` | `groq` \| `openai` \| `claude` \| `gemini` \| `ollama` |
| `GROQ_API_KEY` | Required if `AI_PROVIDER=groq` |
| `OPENAI_API_KEY` | Required if `AI_PROVIDER=openai` |
| `CLAUDE_API_KEY` | Required if `AI_PROVIDER=claude` |
| `GEMINI_API_KEY` | Required if `AI_PROVIDER=gemini` |
| `OLLAMA_BASE_URL` | Required if `AI_PROVIDER=ollama` (defaults to `http://localhost:11434`) |

See `backend/.env.example` for the full list, including file upload and rate-limit settings.

**frontend/.env**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL (`http://localhost:5000/api` in dev) |

## Running the Backend

```bash
cd backend
npm run dev      # starts on http://localhost:5000 with nodemon
```

Health check: `GET http://localhost:5000/api/health`

## Running the Frontend

```bash
cd frontend
npm run dev       # starts on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so both servers should be running together in development.

## MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, allow access from your current IP (or `0.0.0.0/0` for development).
4. Click **Connect → Drivers**, copy the connection string, and paste it into `backend/.env` as `MONGO_URI`, replacing `<username>`, `<password>`, and adding your database name.

## AI Provider Setup (Groq)

Groq is the default provider — it's fast and has a generous free tier.

1. Create an account at [console.groq.com](https://console.groq.com).
2. Generate an API key.
3. Set in `backend/.env`:
   ```
   AI_PROVIDER=groq
   GROQ_API_KEY=your_key_here
   GROQ_MODEL=llama-3.3-70b-versatile
   ```

## Switching AI Providers

The AI layer is fully modular (`backend/services/aiService/`). To switch providers, change **one line** in `backend/.env`:

```
AI_PROVIDER=openai   # or claude, gemini, ollama
```

...and set the corresponding API key. No other code changes are required — every feature (resume analysis, question generation, answer evaluation, follow-ups, final reports) runs through the same provider-agnostic interface.

To add a brand-new provider, drop a new file into `backend/services/aiService/providers/` matching the existing function signature and register it in `backend/services/aiService/index.js`.

## Running with Docker

A `docker-compose.yml` at the project root runs both services together:

```bash
# Make sure backend/.env is configured first
docker-compose up --build
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## Deployment

### Backend → Render

1. Push this repo to GitHub.
2. In Render, create a new **Web Service** pointing at the `backend/` directory (or use the included `backend/render.yaml` as a Blueprint).
3. Set the environment variables listed above in the Render dashboard.
4. Render will run `npm install` and `node server.js` automatically.

### Frontend → Vercel

1. Import the repo into Vercel, setting the root directory to `frontend/`.
2. Vercel auto-detects the Vite framework via `frontend/vercel.json`.
3. Set `VITE_API_URL` to your deployed Render backend URL (e.g. `https://your-api.onrender.com/api`).
4. Deploy.

### Database → MongoDB Atlas

Already covered above — use the same `MONGO_URI` in your Render environment variables.

## API Overview

All routes are prefixed with `/api`.

| Method | Route | Description |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in |
| POST | `/auth/logout` | Log out |
| GET | `/auth/me` | Get current user |
| GET | `/users/me/dashboard` | Dashboard stats + recent reports |
| PATCH | `/users/me` | Update profile |
| PATCH | `/users/me/password` | Change password |
| DELETE | `/users/me` | Delete account and all data |
| POST | `/resumes/upload` | Upload + parse a PDF resume |
| GET | `/resumes/active` | Get current active resume |
| DELETE | `/resumes/:id` | Delete a resume |
| POST | `/interviews/start` | Start a session, get first question |
| POST | `/interviews/:sessionId/answer` | Submit an answer, get evaluation + next question |
| POST | `/interviews/:sessionId/complete` | Finalize session, generate report |
| GET | `/interviews` | Full session + report history |
| GET | `/interviews/reports/:reportId` | Single report |

## Screenshots

> _Add screenshots of the landing page, dashboard, live interview, and report view here._

`docs/screenshot-landing.png` · `docs/screenshot-dashboard.png` · `docs/screenshot-interview.png` · `docs/screenshot-report.png`

## Future Improvements

- Voice-based interview mode with speech-to-text
- Video practice with basic body-language/eye-contact feedback
- Team/organization accounts for career centers and bootcamps
- Exportable PDF interview reports
- Question bank curation and community-submitted role templates
- Multi-language interview support

## License

MIT — free to use, modify, and build on.
