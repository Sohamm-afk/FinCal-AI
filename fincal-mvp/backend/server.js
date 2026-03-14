require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 4000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// ── Gemini Client ────────────────────────────────────────────────────────────
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// ── Health Check ─────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── POST /api/analyze ─────────────────────────────────────────────────────────
// Accepts: { newsText: string }
// Returns: { summary, positiveImpacts, negativeImpacts, educationInsight, confidence, sectors }
app.post("/api/analyze", async (req, res) => {
  const { newsText } = req.body;

  if (!newsText || newsText.trim().length < 10) {
    return res.status(400).json({ error: "Please provide meaningful news text (min 10 characters)." });
  }

  const prompt = `
You are a senior financial analyst and investor educator for the Indian stock market.

A user has pasted the following financial news:
"${newsText}"

Analyze this news and respond ONLY with a valid JSON object (no markdown, no backticks) in exactly this structure:

{
  "summary": "2-3 sentence plain-English summary of what this news means for markets",
  "positiveImpacts": [
    { "point": "short positive impact statement", "sector": "sector name" }
  ],
  "negativeImpacts": [
    { "point": "short negative impact / risk statement", "sector": "sector name" }
  ],
  "educationInsight": "2-3 sentence educational explanation of the underlying financial concept this news illustrates, written for a first-time investor",
  "confidence": <integer between 50 and 98 representing analysis confidence>,
  "sectors": [
    { "name": "sector name", "impact": "positive" | "negative" | "neutral", "magnitude": <1-10> }
  ],
  "sentiment": "bullish" | "bearish" | "neutral"
}

Rules:
- positiveImpacts: 2-4 items
- negativeImpacts: 2-4 items
- sectors: 3-5 most relevant sectors
- Keep all text concise and jargon-free
- Output ONLY the JSON. No preamble, no explanation.
`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    // Strip possible markdown fences
    const cleaned = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleaned);

    res.json({ success: true, data: parsed });
  } catch (err) {
    console.error("Gemini error:", err.message);

    // Graceful fallback if Gemini fails (demo mode)
    res.json({
      success: true,
      isFallback: true,
      data: {
        summary:
          "This news has significant implications for the Indian capital markets. The event signals a shift in macroeconomic conditions that could affect multiple sectors and investor sentiment in the near term.",
        positiveImpacts: [
          { point: "Improved investor sentiment may boost equity inflows", sector: "Equity Markets" },
          { point: "Stability in monetary policy supports credit growth", sector: "Banking" },
          { point: "Favorable conditions for long-duration bond holders", sector: "Debt Markets" },
        ],
        negativeImpacts: [
          { point: "Uncertainty may trigger short-term volatility", sector: "Mid & Small Cap" },
          { point: "Global headwinds could limit upside potential", sector: "Export Sectors" },
          { point: "Risk of imported inflation if rupee weakens", sector: "FMCG & Commodities" },
        ],
        educationInsight:
          "Market-moving news often creates short-term noise but long-term opportunities. As an investor, focusing on your financial goal and maintaining a systematic investment plan (SIP) is more effective than reacting to daily headlines. Time in the market beats timing the market.",
        confidence: 74,
        sectors: [
          { name: "Banking", impact: "positive", magnitude: 7 },
          { name: "IT", impact: "neutral", magnitude: 4 },
          { name: "FMCG", impact: "negative", magnitude: 5 },
          { name: "Real Estate", impact: "positive", magnitude: 6 },
          { name: "Pharma", impact: "neutral", magnitude: 3 },
        ],
        sentiment: "neutral",
      },
    });
  }
});

// ── POST /api/calculate ───────────────────────────────────────────────────────
// Accepts: { presentCost, inflationRate, annualReturn, years }
// Returns: full projection data
app.post("/api/calculate", (req, res) => {
  const { presentCost, inflationRate, annualReturn, years } = req.body;

  if (!presentCost || !years) {
    return res.status(400).json({ error: "presentCost and years are required." });
  }

  const fv = presentCost * Math.pow(1 + inflationRate / 100, years);
  const r = annualReturn / 100 / 12;
  const n = years * 12;
  const sip = r === 0 ? fv / n : (fv * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
  const totalInvested = sip * n;
  const sipFV = r === 0 ? totalInvested : sip * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));

  const yearlyProjection = [];
  for (let yr = 1; yr <= years; yr++) {
    const months = yr * 12;
    const invested = sip * months;
    const value = r === 0 ? invested : sip * (((Math.pow(1 + r, months) - 1) / r) * (1 + r));
    yearlyProjection.push({
      year: `Y${yr}`,
      invested: Math.round(invested),
      value: Math.round(value),
      gains: Math.round(value - invested),
    });
  }

  res.json({
    success: true,
    data: {
      futureGoalCost: Math.round(fv),
      monthlySIP: Math.round(sip),
      totalInvested: Math.round(totalInvested),
      estimatedFutureValue: Math.round(sipFV),
      totalGains: Math.round(sipFV - totalInvested),
      yearlyProjection,
    },
  });
});

app.listen(PORT, () => {
  console.log(`\n✅ FinCal API running at http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health\n`);
});
