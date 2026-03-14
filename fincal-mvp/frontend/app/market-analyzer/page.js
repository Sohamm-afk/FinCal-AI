"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MarketAnalyzerInput from "../components/MarketAnalyzerInput";
import MarketAnalyzerResult from "../components/MarketAnalyzerResult";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function MarketAnalyzerPage() {
  const [newsText, setNewsText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!newsText.trim() || newsText.trim().length < 10) {
      setError("Please enter some financial news text before analyzing.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${API_BASE}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newsText }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }

      const json = await res.json();
      if (json.success) {
        setResult({ ...json.data, isFallback: !!json.isFallback });
      } else {
        throw new Error("Analysis failed. Please try again.");
      }
    } catch (err) {
      setError(err.message || "Could not connect to the analysis server. Make sure the backend is running on port 4000.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Page Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-bold mb-3"
            style={{ fontFamily: "Montserrat, sans-serif", background: "#fef2f2", color: "#da3832", letterSpacing: "1px", textTransform: "uppercase" }}
          >
            AI-Powered · Gemini
          </span>
          <h1
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 4vw, 36px)", color: "#1a1e2e", letterSpacing: "-0.5px" }}
          >
            Market Insight Analyzer
          </h1>
          <p style={{ fontSize: 14, color: "#4a5568", marginTop: 6 }}>
            Paste any financial headline or news article. Gemini AI will break down the market impact for you.
          </p>
        </div>
      </div>

      <div className="flex-1" style={{ background: "#f4f7fb", padding: "32px 0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Error banner */}
          {error && (
            <div
              className="rounded-xl px-5 py-4 mb-6 flex items-start gap-3"
              style={{ background: "#fef2f2", border: "1.5px solid #fecaca" }}
            >
              <svg width="18" height="18" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: 2 }}>
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p style={{ fontSize: 13, color: "#dc2626", lineHeight: 1.65 }}>{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
            {/* Left: Input */}
            <MarketAnalyzerInput
              value={newsText}
              onChange={setNewsText}
              onAnalyze={handleAnalyze}
              loading={loading}
            />

            {/* Right: Result or placeholder */}
            <div>
              {!result && !loading && (
                <div
                  className="rounded-2xl flex flex-col items-center justify-center py-20 px-8 text-center"
                  style={{ background: "#fff", border: "2px dashed #e2e8f0" }}
                >
                  <svg width="56" height="56" fill="none" stroke="#c2ccd8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ marginBottom: 16 }}>
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35M11 8v3M11 14h.01" />
                  </svg>
                  <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 16, color: "#919090", marginBottom: 6 }}>No Analysis Yet</p>
                  <p style={{ fontSize: 12, color: "#c2ccd8" }}>Paste a news headline or article and click Analyze to get AI-powered insights.</p>
                </div>
              )}

              {loading && (
                <div
                  className="rounded-2xl flex flex-col items-center justify-center py-20 px-8 text-center"
                  style={{ background: "#fff", border: "1.5px solid #e2e8f0" }}
                >
                  <div style={{ width: 48, height: 48, border: "3px solid #edf2fb", borderTopColor: "#224c87", borderRadius: "50%", animation: "spin 0.8s linear infinite", marginBottom: 20 }} />
                  <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 15, color: "#224c87", marginBottom: 6 }}>Analyzing with Gemini AI…</p>
                  <p style={{ fontSize: 12, color: "#919090" }}>Processing signals, sectors, and investor insights</p>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              )}

              {result && <MarketAnalyzerResult result={result} />}
            </div>
          </div>

          {/* How it works */}
          <div className="mt-14">
            <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#224c87", marginBottom: 8 }}>
              How It Works
            </p>
            <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 24, color: "#1a1e2e", marginBottom: 28 }}>
              AI-Powered News Intelligence
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { step: "01", title: "Paste the News", desc: "Copy any financial headline, article, or market event and paste it into the text box." },
                { step: "02", title: "Gemini Analyzes", desc: "Our Node.js backend sends the text to Google's Gemini AI, which identifies signals, risks, and affected sectors." },
                { step: "03", title: "Get Insights", desc: "Receive a structured breakdown with sector impact map, confidence score, and plain-English investor education." },
              ].map((s) => (
                <div key={s.step} className="rounded-2xl p-6" style={{ background: "#fff", border: "1.5px solid #e2e8f0" }}>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 font-black text-sm"
                    style={{ background: "#edf2fb", color: "#224c87", fontFamily: "Montserrat, sans-serif" }}
                  >
                    {s.step}
                  </div>
                  <h3 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 15, color: "#1a1e2e", marginBottom: 8 }}>{s.title}</h3>
                  <p style={{ fontSize: 12, color: "#4a5568", lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
