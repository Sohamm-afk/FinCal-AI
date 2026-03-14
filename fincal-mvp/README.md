# FinCal Smart Investor — Full-Stack MVP
### FinCal Innovation Hackathon · Investor Education & Awareness

**Stack:** Next.js 14 + Tailwind CSS · Node.js/Express · Google Gemini AI · Recharts

---

## Quick Start (2 terminals)

### Terminal 1 — Backend

```bash
cd backend
cp .env.example .env          # then paste your Gemini API key
npm install
npm start                     # http://localhost:4000
```

> No Gemini key? The backend auto-falls back to a demo response — app still works!

### Terminal 2 — Frontend

```bash
cd frontend
cp .env.example .env.local    # default points to localhost:4000
npm install
npm run dev                   # http://localhost:3000
```

### Get a Free Gemini API Key
https://aistudio.google.com/app/apikey  (free, no billing required for Flash model)

---

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | / | Hero, feature cards, education |
| Calculator | /calculator | Goal planner with live SIP + Recharts |
| Market Analyzer | /market-analyzer | Gemini AI news analysis + Radar chart |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Health check |
| POST | /api/analyze | Gemini AI analysis |
| POST | /api/calculate | Server-side SIP calc |

---

## Disclaimer
This tool is for information purposes only. Not a recommendation for any investment product.
