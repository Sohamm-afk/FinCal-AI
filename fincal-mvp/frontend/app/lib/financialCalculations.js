// FinCal Smart Investor — Financial Calculation Utilities

/**
 * Future Goal Value (inflation-adjusted)
 * FV = PresentCost * (1 + inflationRate/100)^years
 */
export function calcFutureGoalValue(presentCost, inflationRate, years) {
  return presentCost * Math.pow(1 + inflationRate / 100, years);
}

/**
 * Required monthly SIP
 * SIP = FV * r / (((1+r)^n - 1) * (1+r))
 */
export function calcMonthlySIP(futureValue, annualReturn, years) {
  const r = annualReturn / 100 / 12;
  const n = years * 12;
  if (r === 0) return futureValue / n;
  return (futureValue * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
}

/**
 * SIP corpus at maturity
 * FV_SIP = SIP * (((1+r)^n - 1) / r) * (1+r)
 */
export function calcSIPFutureValue(monthlySIP, annualReturn, years) {
  const r = annualReturn / 100 / 12;
  const n = years * 12;
  if (r === 0) return monthlySIP * n;
  return monthlySIP * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
}

/**
 * Year-by-year projection for charts
 */
export function generateProjectionData(presentCost, inflationRate, annualReturn, years) {
  const fv = calcFutureGoalValue(presentCost, inflationRate, years);
  const sip = calcMonthlySIP(fv, annualReturn, years);
  const r = annualReturn / 100 / 12;

  return Array.from({ length: years }, (_, i) => {
    const yr = i + 1;
    const n = yr * 12;
    const invested = sip * n;
    const value = r === 0 ? invested : sip * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    return {
      year: `Y${yr}`,
      invested: Math.round(invested),
      value: Math.round(value),
      gains: Math.round(value - invested),
    };
  });
}

/**
 * Format number in Indian locale (Cr / L / K)
 */
export function formatINR(v) {
  if (v >= 10_000_000) return `${(v / 10_000_000).toFixed(2)} Cr`;
  if (v >= 100_000) return `${(v / 100_000).toFixed(2)} L`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)} K`;
  return Math.round(v).toLocaleString("en-IN");
}

export function formatINRFull(v) {
  return Math.round(v).toLocaleString("en-IN");
}
