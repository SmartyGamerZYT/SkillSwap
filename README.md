# SkillSwap — Peer-to-Peer Campus Skill Exchange

SkillSwap is a peer-to-peer student learning and skill-exchange web application where students teach, learn, verify skills, track study focus, build resumes, and manage SkillPoints credits with escrow and withdrawals.

## Features

- **Peer Mentor Discovery**: Search and filter verified student mentors by discipline, skill level, and hourly credit rate.
- **1:1 Live Video & Workshops**: Interactive video call room with screen sharing, whiteboard notes, and group workshops.
- **Session Requests & Escrow**: Multi-round session booking with escrow credit locking and release upon completion.
- **Wallet & Credit Withdrawals**: Track available credits, escrow holds, transaction history, and withdraw credits via UPI, Bank Transfer, PayPal, or Campus Voucher.
- **Focus Monitor**: Pomodoro study tracker with optional webcam focus monitoring and credit rewards.
- **Skill Quizzes & Portfolio**: Verify skills via timed quizzes, upload certificates, and showcase a public student portfolio.
- **AI Recommendations & Resume Builder**: Personalized peer matching, study feedback, and resume generation powered by Groq AI via a secure server-side proxy (`/api/groq`).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite 5
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **Icons**: Lucide React
- **AI Integration**: Groq Cloud API (`llama-3.3-70b-versatile` with `llama-3.1-8b-instant` fallback)
- **Serverless Proxy**: Vercel Serverless Function (`api/groq.js`) so API keys remain server-side
- **State & Persistence**: React Context (`AppContext`) + browser `localStorage`

## Project Structure

```text
├── api/
│   └── groq.js                 # Serverless proxy for Groq API (keeps GROQ_API_KEY secret)
├── public/                     # Static public assets
├── src/
│   ├── components/             # Feature views (dashboard, wallet, sessions, study, resume, etc.)
│   ├── context/AppContext.tsx  # Global state, escrow, transactions, withdrawals, auth
│   ├── data/mockData.ts        # Initial curricula, quizzes, and seed structures
│   ├── services/groqService.ts # Frontend client calling /api/groq
│   ├── types/index.ts          # TypeScript interfaces
│   ├── App.tsx                 # Main application shell & tab router
│   └── main.tsx                # React entry point
├── .env.example                # Environment variable template
├── vercel.json                 # Vercel SPA + API routing configuration
└── vite.config.ts              # Vite config with local /api/groq dev middleware
```

## Prerequisites

- **Node.js** 18+ and **npm**
- A **Groq API Key** from [console.groq.com](https://console.groq.com)

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and add your Groq API key:
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local`:
   ```env
   GROQ_API_KEY=your_actual_groq_api_key
   ```
   > `.env.local` is listed in `.gitignore` and will not be committed to Git.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173).

4. **Build for production**:
   ```bash
   npm run build
   ```

## Deploying to Vercel

1. **Push your code to GitHub / GitLab / Bitbucket** (ensure `.env.local` is not tracked).
2. **Import the project in [Vercel](https://vercel.com/new)**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Add Environment Variables** in Vercel Project Settings → **Environment Variables**:
   - Name: `GROQ_API_KEY`
   - Value: your Groq API key
   - Environments: Production, Preview, Development
4. **Deploy**: Click **Deploy**. Vercel will build the Vite frontend and automatically deploy `api/groq.js` at `/api/groq`.
