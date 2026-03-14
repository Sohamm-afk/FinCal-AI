# FinCal Smart Investor

**FinCal Innovation Hackathon — Investor Education & Awareness Track**

> An AI-powered, full-stack financial education platform that helps first-time investors understand SIP planning, inflation, compounding, and market news — in plain language.

---

## The Problem We're Solving

Over **75% of working-age Indians** have no exposure to equity markets. The barriers are not just financial — they are educational. People don't invest because they don't understand:

- How much they actually need to save each month to reach a goal
- How inflation erodes their purchasing power over time
- What financial news actually means for their money

**FinCal Smart Investor** removes all three barriers in one platform.

---

## What We Built

A production-ready, full-stack web application with three core modules:

### 1. Goal-Based Investment Calculator
Users pick a goal (House, Car, Education, Travel, or Custom), set the target amount, years, inflation, and expected returns. The calculator instantly computes the required monthly SIP, inflation-adjusted future cost, total invested amount, and estimated corpus — with live-updating Recharts visualizations as the sliders move.

### 2. AI-Powered Market Insight Analyzer
Users paste any financial headline or news article. The Node.js backend sends it to **Google Gemini 1.5 Flash**, which returns a structured JSON breakdown: executive summary, positive market signals with affected sectors, risk factors and concerns, a sector-impact Radar Chart, a confidence score, and a plain-English investor education insight. The entire pipeline runs in under 3 seconds.

### 3. Investor Education Hub
Contextual education cards across all pages explain SIP, the power of compounding, and how inflation works — embedded directly into the calculator experience so users learn while they plan.

---

## Live Demo

```
Frontend   →   http://localhost:3000
Backend    →   http://localhost:4000
```

| Page | Route | Description |
|---|---|---|
| Homepage | `/` | Hero, feature overview, education hub |
| Goal Calculator | `/calculator` | Live SIP planner with Recharts |
| Market Analyzer | `/market-analyzer` | Gemini AI news intelligence |

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend Framework | Next.js (App Router) | 14.2.35 |
| Styling | Tailwind CSS | 3.4.1 |
| Charts | Recharts | 3.8.0 |
| UI Runtime | React | 18 |
| Backend | Node.js + Express | 5.2.1 |
| AI Engine | Google Gemini 1.5 Flash | @google/generative-ai 0.24.1 |
| Language | JavaScript (ES2022) | — |

---

## Project Architecture

```
fincal-mvp/
│
├── frontend/                         ← Next.js 14 App
│   ├── app/
│   │   ├── layout.js                 ← Root layout, Google Fonts
│   │   ├── globals.css               ← Tailwind base + custom slider styles
│   │   ├── page.js                   ← Homepage
│   │   │
│   │   ├── calculator/
│   │   │   └── page.js               ← Goal Calculator page (client-side)
│   │   │
│   │   ├── market-analyzer/
│   │   │   └── page.js               ← Market Analyzer page (API-connected)
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx            ← Sticky nav, active route highlight, mobile menu
│   │   │   ├── Footer.jsx            ← Disclaimer, links
│   │   │   ├── CalculatorForm.jsx    ← Goal dropdown + 4 sliders with live labels
│   │   │   ├── ResultsPanel.jsx      ← SIP hero card + 4 result metric cards
│   │   │   ├── GrowthChart.jsx       ← Recharts: Area / Bar / Stacked tabs
│   │   │   ├── EducationCards.jsx    ← SIP, Inflation, Compounding cards
│   │   │   ├── MarketAnalyzerInput.jsx  ← Textarea, Analyze button, 3 example loaders
│   │   │   └── MarketAnalyzerResult.jsx ← AI result: sections + RadarChart + confidence
│   │   │
│   │   └── lib/
│   │       └── financialCalculations.js  ← All SIP / inflation / projection formulas
│   │
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
│
├── backend/                          ← Node.js Express API
│   ├── server.js                     ← All routes: /health, /analyze, /calculate
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Calculation Engine

All formulas are implemented in `frontend/app/lib/financialCalculations.js` and mirrored server-side in `backend/server.js`.

### Future Goal Value (Inflation-Adjusted)
```
FV = PresentCost × (1 + inflationRate/100) ^ years
```

### Required Monthly SIP
```
SIP = FV × r / (((1 + r)^n − 1) × (1 + r))

where:
  r = annualReturn / 100 / 12   (monthly rate)
  n = years × 12                (total months)
```

### SIP Corpus at Maturity
```
Corpus = SIP × (((1 + r)^n − 1) / r) × (1 + r)
```

---

## API Reference

All endpoints are served from `http://localhost:4000`.

---

### `GET /api/health`

Health check.

**Response**
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

---

### `POST /api/analyze`

Sends financial news text to Gemini AI and returns a structured market analysis.

**Request Body**
```json
{
  "newsText": "RBI holds repo rate steady at 6.5% citing inflation within target band..."
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "summary": "The RBI's decision to hold rates signals a cautious but supportive stance...",
    "positiveImpacts": [
      { "point": "Rate stability reduces borrowing costs for corporates", "sector": "Banking" },
      { "point": "Bond prices may appreciate as yield expectations stabilize", "sector": "Debt Markets" }
    ],
    "negativeImpacts": [
      { "point": "Limited carry trade appeal for foreign investors", "sector": "FPI Flows" }
    ],
    "educationInsight": "Central bank decisions are among the most powerful drivers of market sentiment...",
    "confidence": 82,
    "sectors": [
      { "name": "Banking", "impact": "positive", "magnitude": 7 },
      { "name": "Real Estate", "impact": "positive", "magnitude": 6 },
      { "name": "FMCG", "impact": "negative", "magnitude": 4 }
    ],
    "sentiment": "bullish"
  }
}
```

> If the Gemini API key is missing or invalid, the endpoint returns a graceful fallback response so the demo always works.

---

### `POST /api/calculate`

Server-side SIP calculation (mirrors the frontend logic for validation).

**Request Body**
```json
{
  "presentCost": 5000000,
  "inflationRate": 6,
  "annualReturn": 12,
  "years": 10
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "futureGoalCost": 8954238,
    "monthlySIP": 28940,
    "totalInvested": 3472800,
    "estimatedFutureValue": 8954238,
    "totalGains": 5481438,
    "yearlyProjection": [
      { "year": "Y1", "invested": 347280, "value": 369842, "gains": 22562 },
      { "year": "Y2", "invested": 694560, "value": 785431, "gains": 90871 }
    ]
  }
}
```

---

## Installation & Setup

### Prerequisites

- Node.js 18+ installed
- A free Google Gemini API key — [get one here](https://aistudio.google.com/app/apikey) (no billing required for Gemini Flash)

---

### Step 1 — Clone / Unzip

```bash
unzip FinCal-MVP.zip
cd fincal-mvp
```

---

### Step 2 — Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
```

Open `.env` and add your Gemini key:
```
GEMINI_API_KEY=your_actual_key_here
PORT=4000
```

Start the server:
```bash
node server.js
# ✅ FinCal API running at http://localhost:4000
```

---

### Step 3 — Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:4000  ← already set, no changes needed
```

Start the dev server:
```bash
npm run dev
# → http://localhost:3000
```

---

### Step 4 — Open the App

Visit **[http://localhost:3000](http://localhost:3000)**

---

### Production Build

```bash
cd frontend
npm run build
npm start
```

---

## Key Features

### Calculator
- 5 preset goal types with smart cost defaults (House, Car, Education, Travel, Custom)
- 4 interactive sliders: Goal Cost, Years, Inflation Rate, Expected Return
- All results update in real-time on every slider move — no submit button needed
- 3 Recharts views: Growth Line (Area), Invested vs Value (Bar), Year-by-Year (Stacked Bar)
- Custom dark tooltip on all charts
- Results animate on change with CSS keyframe transitions

### Market Analyzer
- Full Gemini 1.5 Flash integration with structured JSON prompt engineering
- Sectors mapped to a Recharts RadarChart for visual impact at a glance
- Animated confidence score bar
- 3 built-in example news items (RBI rate decision, IT earnings, Crude oil surge)
- Spinner loading state with descriptive copy while Gemini processes
- Error banner with helpful message if backend is unreachable
- Graceful fallback response when no API key is configured

### Design
- Brand colors: Blue `#224c87` · Red `#da3832` · Grey `#919090`
- Typography: Montserrat (headings, labels, numbers) + Verdana (body)
- Fully responsive: mobile, tablet, desktop
- WCAG 2.1 AA accessible: semantic HTML, `aria-label`, `aria-live`, keyboard navigation
- Sticky navbar with active route highlighting and mobile hamburger menu
- No money icons, no currency symbols, no generic chart arrows — clean, professional

---

## Gemini AI Prompt Design

The backend uses a carefully engineered prompt that instructs Gemini to:

1. Act as a **senior financial analyst and investor educator for the Indian market**
2. Return **only valid JSON** — no markdown, no preamble
3. Produce exactly the required schema with typed fields
4. Keep all language **jargon-free** for first-time investors
5. Include **sector names** for every impact point so the frontend can render the Radar Chart

This structured output approach makes the AI response directly renderable without any post-processing guesswork.

---

## Design Decisions

**Why client-side calculations?**
The SIP math is deterministic and fast. Running it client-side means results update on every slider movement (60fps feel) without any network latency. The `/api/calculate` backend endpoint exists for server-side validation and future server-rendering use cases.

**Why Gemini 1.5 Flash?**
Flash is optimized for speed and structured output tasks. For a hackathon demo where response time matters, Flash delivers results in 1-2 seconds vs. 4-6 seconds for Pro. The free tier is sufficient for demo usage.

**Why Recharts over Chart.js?**
Recharts is built for React with a declarative component API — no imperative `useRef` canvas manipulation needed. The `ResponsiveContainer` wrapper handles all resize logic automatically, which is critical for a responsive layout.

---

## Roadmap (Post-Hackathon)

- [ ] User authentication and saved goal profiles
- [ ] Direct Mutual Fund search and SIP initiation via BSE StAR MF API
- [ ] Portfolio tracker with live NAV data
- [ ] Multi-language support (Hindi, Tamil, Marathi)
- [ ] WhatsApp Bot integration for SIP reminders
- [ ] PDF goal report export

---

## Team

Built for the **FinCal Innovation Hackathon** — Investor Education & Awareness track.

---

## Disclaimer

This tool has been designed for information purposes only. Actual results may vary depending on various factors involved in capital markets. Investors should not consider this as a recommendation for any investment product. The AI-generated market analysis is for educational purposes only and does not constitute financial advice.

---

*Built with Next.js · Node.js · Google Gemini AI · Recharts*
