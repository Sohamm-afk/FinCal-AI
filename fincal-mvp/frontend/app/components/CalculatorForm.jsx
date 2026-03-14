"use client";

const GOAL_PRESETS = {
  house:     { cost: 5000000,  label: "House" },
  car:       { cost: 1200000,  label: "Car" },
  education: { cost: 2500000,  label: "Education" },
  travel:    { cost: 500000,   label: "Travel" },
  custom:    { cost: 2000000,  label: "Custom" },
};

function formatINRFull(v) {
  return Math.round(v).toLocaleString("en-IN");
}

function SliderRow({ id, label, value, min, max, step, onChange, display, minLabel, maxLabel }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <label
          htmlFor={id}
          className="text-xs font-bold uppercase tracking-wide"
          style={{ fontFamily: "Montserrat, sans-serif", color: "#4a5568", letterSpacing: "0.5px" }}
        >
          {label}
        </label>
        <span
          className="text-sm font-extrabold px-3 py-1 rounded-md"
          style={{ fontFamily: "Montserrat, sans-serif", color: "#224c87", background: "#edf2fb" }}
        >
          {display}
        </span>
      </div>
      <input
        type="range"
        id={id}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <div className="flex justify-between mt-1" style={{ fontSize: 11, color: "#919090" }}>
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export default function CalculatorForm({ values, onChange }) {
  const { goalType, cost, years, inflation, returns } = values;

  function handleGoalChange(e) {
    const g = e.target.value;
    onChange({ ...values, goalType: g, cost: GOAL_PRESETS[g].cost });
  }

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: "#fff", border: "1.5px solid #e2e8f0", boxShadow: "0 4px 24px rgba(34,76,135,0.08)" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4" style={{ background: "#224c87" }}>
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(255,255,255,0.18)" }}>
          <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4z" />
          </svg>
        </div>
        <div>
          <p style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 15, color: "#fff" }}>Your Goal Details</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 2 }}>Sliders update results in real-time</p>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Goal Type */}
        <div className="mb-5">
          <label
            htmlFor="goal-type"
            className="block text-xs font-bold uppercase tracking-wide mb-2"
            style={{ fontFamily: "Montserrat, sans-serif", color: "#4a5568", letterSpacing: "0.5px" }}
          >
            Goal Type
          </label>
          <select
            id="goal-type"
            value={goalType}
            onChange={handleGoalChange}
            aria-label="Select your financial goal type"
            className="w-full px-4 py-3 rounded-xl text-sm"
            style={{
              border: "1.5px solid #e2e8f0",
              fontFamily: "Verdana, sans-serif",
              color: "#1a1e2e",
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#224c87")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          >
            {Object.entries(GOAL_PRESETS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>

        <div style={{ height: 1, background: "#e2e8f0", margin: "16px 0" }} />

        {/* Cost slider */}
        <SliderRow
          id="goal-cost"
          label="Current Goal Cost"
          value={cost}
          min={100000}
          max={10000000}
          step={50000}
          onChange={(v) => onChange({ ...values, cost: v })}
          display={formatINRFull(cost)}
          minLabel="1 Lakh"
          maxLabel="1 Crore"
        />

        {/* Years slider */}
        <SliderRow
          id="years"
          label="Years to Goal"
          value={years}
          min={1}
          max={30}
          step={1}
          onChange={(v) => onChange({ ...values, years: v })}
          display={`${years} ${years === 1 ? "Year" : "Years"}`}
          minLabel="1 Year"
          maxLabel="30 Years"
        />

        {/* Inflation slider */}
        <SliderRow
          id="inflation"
          label="Expected Inflation Rate"
          value={inflation}
          min={1}
          max={15}
          step={0.5}
          onChange={(v) => onChange({ ...values, inflation: v })}
          display={`${inflation}%`}
          minLabel="1%"
          maxLabel="15%"
        />

        {/* Returns slider */}
        <SliderRow
          id="returns"
          label="Expected Investment Return"
          value={returns}
          min={1}
          max={30}
          step={0.5}
          onChange={(v) => onChange({ ...values, returns: v })}
          display={`${returns}%`}
          minLabel="1%"
          maxLabel="30%"
        />
      </div>
    </div>
  );
}
