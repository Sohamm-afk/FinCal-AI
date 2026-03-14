"use client";
import { useEffect, useRef } from "react";
import { formatINRFull } from "../lib/financialCalculations";

function ResultCard({ label, value, note, featured }) {
  return (
    <div
      className="rounded-xl p-4 transition-all duration-200 hover:-translate-y-1"
      style={{
        background: featured ? "#224c87" : "#f4f7fb",
        border: `1.5px solid ${featured ? "#224c87" : "#e2e8f0"}`,
        boxShadow: featured ? "0 4px 16px rgba(34,76,135,0.25)" : "none",
      }}
    >
      <p
        className="text-xs font-bold uppercase tracking-wide mb-1"
        style={{
          fontFamily: "Montserrat, sans-serif",
          color: featured ? "rgba(255,255,255,0.7)" : "#4a5568",
          letterSpacing: "0.5px",
        }}
      >
        {label}
      </p>
      <p
        className="font-black leading-tight"
        style={{
          fontFamily: "Montserrat, sans-serif",
          fontSize: featured ? 24 : 20,
          color: featured ? "#fff" : "#224c87",
        }}
      >
        {formatINRFull(value)}
      </p>
      {note && (
        <p style={{ fontSize: 11, color: featured ? "rgba(255,255,255,0.55)" : "#919090", marginTop: 4 }}>
          {note}
        </p>
      )}
    </div>
  );
}

export default function ResultsPanel({ results }) {
  const { futureGoalCost, monthlySIP, totalInvested, estimatedFutureValue, totalGains, years } = results;

  return (
    <div>
      {/* SIP Highlight */}
      <div
        className="rounded-2xl p-5 mb-5 flex items-center justify-between flex-wrap gap-4"
        style={{
          background: "linear-gradient(135deg, #224c87 0%, #2d63b0 100%)",
          boxShadow: "0 6px 24px rgba(34,76,135,0.3)",
        }}
      >
        <div>
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1"
            style={{ fontFamily: "Montserrat, sans-serif", color: "rgba(255,255,255,0.65)" }}
          >
            Required Monthly SIP
          </p>
          <p
            className="font-black"
            style={{ fontFamily: "Montserrat, sans-serif", fontSize: 38, color: "#fff", letterSpacing: "-1px", lineHeight: 1 }}
          >
            {formatINRFull(monthlySIP)}
          </p>
        </div>
        <div
          className="rounded-xl px-4 py-2 text-sm font-bold"
          style={{ fontFamily: "Montserrat, sans-serif", background: "rgba(255,255,255,0.18)", color: "#fff", backdropFilter: "blur(4px)" }}
        >
          {years} Year Plan
        </div>
      </div>

      {/* Result Cards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <ResultCard
          label="Future Goal Cost"
          value={futureGoalCost}
          note="After inflation adjustment"
          featured
        />
        <ResultCard
          label="Total Invested"
          value={totalInvested}
          note="Your actual outflow"
        />
        <ResultCard
          label="Estimated Corpus"
          value={estimatedFutureValue}
          note="SIP value at maturity"
        />
        <div
          className="rounded-xl p-4 transition-all duration-200 hover:-translate-y-1"
          style={{ background: "#fff8f8", border: "1.5px solid #fecaca" }}
        >
          <p
            className="text-xs font-bold uppercase tracking-wide mb-1"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#4a5568", letterSpacing: "0.5px" }}
          >
            Total Gains
          </p>
          <p
            className="font-black leading-tight"
            style={{ fontFamily: "Montserrat, sans-serif", fontSize: 20, color: "#da3832" }}
          >
            {formatINRFull(totalGains)}
          </p>
          <p style={{ fontSize: 11, color: "#919090", marginTop: 4 }}>Returns on investment</p>
        </div>
      </div>
    </div>
  );
}
