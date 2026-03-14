"use client";
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { formatINR } from "../lib/financialCalculations";

const TABS = [
  { id: "growth",   label: "Growth Chart" },
  { id: "bar",      label: "Invested vs Value" },
  { id: "timeline", label: "Year-by-Year" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-3"
      style={{ background: "#1a1e2e", border: "1px solid rgba(255,255,255,0.1)", fontSize: 12, fontFamily: "Montserrat, sans-serif" }}
    >
      <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 6, fontWeight: 700 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontWeight: 700 }}>
          {p.name}: {formatINR(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function GrowthChart({ data }) {
  const [activeTab, setActiveTab] = useState("growth");

  // Downsample for readability on large year ranges
  const displayData = data.length > 20
    ? data.filter((_, i) => i % 2 === 0 || i === data.length - 1)
    : data;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "#fff", border: "1.5px solid #e2e8f0", boxShadow: "0 4px 24px rgba(34,76,135,0.08)" }}
    >
      {/* Tabs */}
      <div
        className="flex"
        role="tablist"
        style={{ background: "#f4f7fb", borderBottom: "1px solid #e2e8f0" }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
            className="flex-1 py-3 text-xs font-bold transition-all duration-200"
            style={{
              fontFamily: "Montserrat, sans-serif",
              background: activeTab === t.id ? "#fff" : "transparent",
              color: activeTab === t.id ? "#224c87" : "#919090",
              borderBottom: activeTab === t.id ? "3px solid #224c87" : "3px solid transparent",
              cursor: "pointer",
              border: "none",
              borderBottom: activeTab === t.id ? "3px solid #224c87" : "3px solid transparent",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-5">
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === "growth" ? (
              <AreaChart data={displayData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#224c87" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#224c87" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradInvested" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e2e8f0" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#e2e8f0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#f0f4f9" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fontFamily: "Montserrat", fill: "#919090" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={formatINR} tick={{ fontSize: 10, fontFamily: "Montserrat", fill: "#919090" }} axisLine={false} tickLine={false} width={56} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" name="Portfolio Value" stroke="#224c87" strokeWidth={2.5} fill="url(#gradValue)" dot={false} activeDot={{ r: 5, fill: "#224c87" }} />
                <Area type="monotone" dataKey="invested" name="Amount Invested" stroke="#c2ccd8" strokeWidth={1.5} strokeDasharray="6 4" fill="url(#gradInvested)" dot={false} activeDot={{ r: 4, fill: "#c2ccd8" }} />
              </AreaChart>
            ) : activeTab === "bar" ? (
              <BarChart data={[displayData[displayData.length - 1]]} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#f0f4f9" vertical={false} />
                <XAxis dataKey="year" hide />
                <YAxis tickFormatter={formatINR} tick={{ fontSize: 10, fontFamily: "Montserrat", fill: "#919090" }} axisLine={false} tickLine={false} width={56} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(val) => <span style={{ fontFamily: "Montserrat", fontSize: 11, fontWeight: 600, color: "#4a5568" }}>{val}</span>}
                />
                <Bar dataKey="invested" name="Amount Invested" fill="rgba(34,76,135,0.6)" radius={[6, 6, 0, 0]} barSize={72} />
                <Bar dataKey="value" name="Portfolio Value" fill="#224c87" radius={[6, 6, 0, 0]} barSize={72} />
                <Bar dataKey="gains" name="Total Gains" fill="#da3832" radius={[6, 6, 0, 0]} barSize={72} />
              </BarChart>
            ) : (
              <BarChart data={displayData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#f0f4f9" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 10, fontFamily: "Montserrat", fill: "#919090" }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={formatINR} tick={{ fontSize: 10, fontFamily: "Montserrat", fill: "#919090" }} axisLine={false} tickLine={false} width={56} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(val) => <span style={{ fontFamily: "Montserrat", fontSize: 11, fontWeight: 600, color: "#4a5568" }}>{val}</span>}
                />
                <Bar dataKey="invested" name="Invested" stackId="a" fill="rgba(34,76,135,0.7)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="gains" name="Gains" stackId="a" fill="#da3832" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex gap-5 flex-wrap mt-3">
          {activeTab !== "bar" && (
            <>
              <div className="flex items-center gap-2" style={{ fontSize: 11, color: "#4a5568" }}>
                <span style={{ display: "inline-block", width: 14, height: 3, background: "#224c87", borderRadius: 2 }} />
                Portfolio Value
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: 11, color: "#4a5568" }}>
                <span style={{ display: "inline-block", width: 14, height: 3, background: "#c2ccd8", borderRadius: 2, borderBottom: "1px dashed #919090" }} />
                Amount Invested
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
