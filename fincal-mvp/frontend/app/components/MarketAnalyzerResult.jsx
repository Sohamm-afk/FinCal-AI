"use client";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
} from "recharts";

function Tag({ text, type }) {
  const styles = {
    positive: { background: "#ecfdf5", color: "#059669", border: "1px solid #a7f3d0" },
    negative: { background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" },
    neutral:  { background: "#edf2fb", color: "#224c87", border: "1px solid #bfdbfe" },
  };
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mr-2 mb-2"
      style={{ fontFamily: "Montserrat, sans-serif", ...styles[type] }}
    >
      {text}
    </span>
  );
}

function Section({ type, title, dot, children }) {
  const headers = {
    summary:  { bg: "#eef2f7", color: "#224c87", dotBg: "#224c87" },
    positive: { bg: "#ecfdf5", color: "#059669", dotBg: "#10b981" },
    negative: { bg: "#fef2f2", color: "#dc2626", dotBg: "#ef4444" },
    insight:  { bg: "#fffbeb", color: "#d97706", dotBg: "#f59e0b" },
  };
  const h = headers[type];
  return (
    <div className="rounded-xl overflow-hidden mb-4" style={{ border: "1.5px solid #e2e8f0" }}>
      <div className="flex items-center gap-2.5 px-4 py-3" style={{ background: h.bg }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: h.dotBg, flexShrink: 0, display: "inline-block" }} />
        <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 13, color: h.color }}>{title}</p>
      </div>
      <div className="px-4 py-4 text-sm" style={{ color: "#4a5568", lineHeight: 1.75, background: "#fff" }}>
        {children}
      </div>
    </div>
  );
}

const CustomRadarTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2" style={{ background: "#1a1e2e", fontSize: 11, fontFamily: "Montserrat" }}>
      <p style={{ color: "#fff", fontWeight: 700 }}>{payload[0]?.payload?.name}</p>
      <p style={{ color: "#93c5fd" }}>Impact: {payload[0]?.value}/10</p>
    </div>
  );
};

export default function MarketAnalyzerResult({ result }) {
  if (!result) return null;
  const { summary, positiveImpacts, negativeImpacts, educationInsight, confidence, sectors, sentiment, isFallback } = result;

  const sentimentStyle = {
    bullish: { bg: "#ecfdf5", color: "#059669", label: "Bullish" },
    bearish: { bg: "#fef2f2", color: "#dc2626", label: "Bearish" },
    neutral: { bg: "#edf2fb", color: "#224c87", label: "Neutral" },
  }[sentiment] || { bg: "#edf2fb", color: "#224c87", label: "Neutral" };

  const radarData = sectors?.map((s) => ({
    name: s.name,
    value: s.magnitude,
    impact: s.impact,
  })) || [];

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 17, color: "#1a1e2e" }}>
          AI Analysis Result
        </p>
        <div className="flex items-center gap-3">
          {isFallback && (
            <span className="text-xs px-3 py-1 rounded-full" style={{ background: "#fffbeb", color: "#d97706", fontFamily: "Montserrat", fontWeight: 700, border: "1px solid #fde68a" }}>
              Demo Mode
            </span>
          )}
          <span className="text-xs px-3 py-1 rounded-full font-bold" style={{ background: sentimentStyle.bg, color: sentimentStyle.color, fontFamily: "Montserrat", fontWeight: 700 }}>
            {sentimentStyle.label}
          </span>
        </div>
      </div>

      {/* Summary */}
      <Section type="summary" title="Executive Summary">
        <p>{summary}</p>
      </Section>

      {/* Positive */}
      <Section type="positive" title="Positive Market Signals">
        <div className="mb-3">
          {positiveImpacts?.map((item, i) => (
            <Tag key={i} text={item.sector} type="positive" />
          ))}
        </div>
        {positiveImpacts?.map((item, i) => (
          <p key={i} className="mb-1.5" style={{ fontSize: 13 }}>
            <span style={{ color: "#10b981", fontWeight: 700, marginRight: 6 }}>+</span>{item.point}
          </p>
        ))}
      </Section>

      {/* Negative */}
      <Section type="negative" title="Risk Factors & Concerns">
        <div className="mb-3">
          {negativeImpacts?.map((item, i) => (
            <Tag key={i} text={item.sector} type="negative" />
          ))}
        </div>
        {negativeImpacts?.map((item, i) => (
          <p key={i} className="mb-1.5" style={{ fontSize: 13 }}>
            <span style={{ color: "#ef4444", fontWeight: 700, marginRight: 6 }}>−</span>{item.point}
          </p>
        ))}
      </Section>

      {/* Sector Radar Chart */}
      {radarData.length > 0 && (
        <div className="rounded-xl mb-4 p-4" style={{ background: "#fff", border: "1.5px solid #e2e8f0" }}>
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 13, color: "#1a1e2e", marginBottom: 12 }}>
            Sector Impact Map
          </p>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fontFamily: "Montserrat", fill: "#4a5568", fontWeight: 600 }}
                />
                <Tooltip content={<CustomRadarTooltip />} />
                <Radar
                  name="Impact"
                  dataKey="value"
                  stroke="#224c87"
                  fill="#224c87"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Education Insight */}
      <Section type="insight" title="Investor Education Insight">
        <p>{educationInsight}</p>
      </Section>

      {/* Confidence */}
      <div className="rounded-xl p-4 mb-4" style={{ background: "#fff", border: "1.5px solid #e2e8f0" }}>
        <div className="flex justify-between items-center mb-2">
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 12, color: "#4a5568", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Analysis Confidence
          </p>
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontSize: 16, color: "#224c87" }}>
            {confidence}%
          </p>
        </div>
        <div style={{ height: 8, background: "#e2e8f0", borderRadius: 4, overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${confidence}%`,
              background: "linear-gradient(90deg, #224c87 0%, #2d63b0 100%)",
              borderRadius: 4,
              transition: "width 1s ease",
            }}
          />
        </div>
        <p style={{ fontSize: 11, color: "#919090", marginTop: 6 }}>Based on signal clarity and data volume in the news.</p>
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl p-4" style={{ background: "#edf2fb", borderLeft: "3px solid #224c87" }}>
        <p style={{ fontSize: 11, color: "#224c87", lineHeight: 1.7 }}>
          <strong>Note:</strong> This is an AI-generated analysis for educational purposes only. Always consult a certified financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  );
}
