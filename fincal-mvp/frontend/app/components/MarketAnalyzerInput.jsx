"use client";

const EXAMPLES = [
  "RBI holds repo rate steady at 6.5% citing inflation within the target band. Governor states monetary policy will remain accommodative while focusing on withdrawal of accommodation to ensure inflation aligns with target. GDP forecast maintained at 7%.",
  "IT major Infosys beats Q3 FY24 earnings estimates by 8%, reporting revenue of ₹38,821 crore, up 7.2% YoY. Operating margins improved to 20.5%. Company raises full-year guidance citing strong deal wins in AI and cloud services.",
  "Global crude oil prices surge 10% touching $92 per barrel, driven by geopolitical tensions in the Middle East and OPEC+ supply cuts. Analysts warn of widening current account deficit for India, which imports over 80% of crude requirements.",
];

export default function MarketAnalyzerInput({ value, onChange, onAnalyze, loading }) {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "#fff", border: "1.5px solid #e2e8f0", boxShadow: "0 4px 24px rgba(34,76,135,0.08)" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4" style={{ background: "#da3832" }}>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
          <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div>
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 15, color: "#fff" }}>Paste Financial News</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>Powered by Gemini AI</p>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Textarea */}
        <div className="mb-4">
          <label
            htmlFor="news-input"
            className="block text-xs font-bold uppercase tracking-wide mb-2"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#4a5568", letterSpacing: "0.5px" }}
          >
            News or Market Event
          </label>
          <textarea
            id="news-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={7}
            placeholder={"Paste financial news or events here...\n\nExamples:\n• RBI raises repo rate by 25 bps\n• Sensex falls 2% on recession fears\n• IT sector earnings beat estimates"}
            aria-label="Enter financial news for AI analysis"
            className="w-full rounded-xl p-4 text-sm resize-none"
            style={{
              border: "1.5px solid #e2e8f0",
              fontFamily: "Verdana, sans-serif",
              color: "#1a1e2e",
              lineHeight: 1.7,
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#da3832")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
        </div>

        {/* Analyze Button */}
        <button
          onClick={onAnalyze}
          disabled={loading}
          aria-label="Analyze market impact using AI"
          className="w-full rounded-xl py-4 font-extrabold text-white transition-all duration-200 flex items-center justify-center gap-3"
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontSize: 15,
            background: loading ? "#4a7bc4" : "#224c87",
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: loading ? "none" : "0 4px 16px rgba(34,76,135,0.3)",
            transform: loading ? "none" : undefined,
          }}
          onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "#1a3a6b"; }}
          onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "#224c87"; }}
        >
          {loading ? (
            <>
              <svg className="animate-spin" width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                <path d="M12 2a10 10 0 0110 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Analyzing with Gemini AI…
            </>
          ) : (
            <>
              <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Analyze Market Impact
            </>
          )}
        </button>

        {/* Example buttons */}
        <div className="mt-5">
          <p
            className="text-xs font-bold uppercase tracking-wide mb-3"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#919090", letterSpacing: "1px" }}
          >
            Try an Example
          </p>
          <div className="flex flex-col gap-2">
            {["RBI Rate Decision", "IT Sector Earnings", "Crude Oil Surge"].map((label, i) => (
              <button
                key={label}
                onClick={() => onChange(EXAMPLES[i])}
                className="text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  background: "#f4f7fb",
                  border: "1.5px solid #e2e8f0",
                  color: "#4a5568",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#224c87"; e.currentTarget.style.color = "#224c87"; e.currentTarget.style.background = "#edf2fb"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#4a5568"; e.currentTarget.style.background = "#f4f7fb"; }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
