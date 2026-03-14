"use client";
import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CalculatorForm from "../components/CalculatorForm";
import ResultsPanel from "../components/ResultsPanel";
import GrowthChart from "../components/GrowthChart";
import EducationCards from "../components/EducationCards";
import {
  calcFutureGoalValue,
  calcMonthlySIP,
  calcSIPFutureValue,
  generateProjectionData,
} from "../lib/financialCalculations";

const DEFAULT_VALUES = {
  goalType: "house",
  cost: 5000000,
  years: 10,
  inflation: 6,
  returns: 12,
};

export default function CalculatorPage() {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [results, setResults] = useState(null);
  const [chartData, setChartData] = useState([]);

  // Recalculate whenever inputs change (client-side; also calls API for server-side validation)
  const recalculate = useCallback((vals) => {
    const { cost, years, inflation, returns } = vals;
    const fv = calcFutureGoalValue(cost, inflation, years);
    const sip = calcMonthlySIP(fv, returns, years);
    const totalInvested = sip * years * 12;
    const estimatedFutureValue = calcSIPFutureValue(sip, returns, years);

    setResults({
      futureGoalCost: Math.round(fv),
      monthlySIP: Math.round(sip),
      totalInvested: Math.round(totalInvested),
      estimatedFutureValue: Math.round(estimatedFutureValue),
      totalGains: Math.round(estimatedFutureValue - totalInvested),
      years,
    });

    setChartData(generateProjectionData(cost, inflation, returns, years));
  }, []);

  useEffect(() => {
    recalculate(DEFAULT_VALUES);
  }, []);

  function handleChange(newVals) {
    setValues(newVals);
    recalculate(newVals);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Page Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-bold mb-3"
            style={{ fontFamily: "Montserrat, sans-serif", background: "#edf2fb", color: "#224c87", letterSpacing: "1px", textTransform: "uppercase" }}
          >
            Goal-Based Calculator
          </span>
          <h1
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontSize: "clamp(22px, 4vw, 36px)", color: "#1a1e2e", letterSpacing: "-0.5px" }}
          >
            Investment Goal Planner
          </h1>
          <p style={{ fontSize: 14, color: "#4a5568", marginTop: 6 }}>
            Fill in your goal details — results and charts update in real-time as you move the sliders.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1" style={{ background: "#f4f7fb", padding: "32px 0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">

            {/* Left: Form */}
            <div className="flex flex-col gap-6">
              <CalculatorForm values={values} onChange={handleChange} />
            </div>

            {/* Right: Results + Chart */}
            <div className="flex flex-col gap-6">
              {results && <ResultsPanel results={results} />}
              {chartData.length > 0 && <GrowthChart data={chartData} />}
            </div>

          </div>

          {/* Education Cards */}
          <div className="mt-12">
            <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "2px", textTransform: "uppercase", color: "#224c87", marginBottom: 8 }}>
              Learn More
            </p>
            <h2 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 24, color: "#1a1e2e", marginBottom: 28 }}>
              Understand the Concepts Behind the Numbers
            </h2>
            <EducationCards />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
