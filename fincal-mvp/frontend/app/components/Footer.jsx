export default function Footer() {
  return (
    <footer style={{ background: "#224c87", color: "#fff", marginTop: "auto" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 20, marginBottom: 10 }}>
              FinCal <span style={{ color: "#ffd966" }}>Smart</span> Investor
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
              Built for the FinCal Innovation Hackathon — Investor Education &amp; Awareness track.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "1.5px", color: "rgba(255,255,255,0.4)", marginBottom: 14 }}>Tools</h4>
            <ul className="space-y-2" style={{ fontSize: 12, color: "rgba(255,255,255,0.65)" }}>
              <li>Goal-Based Calculator</li>
              <li>Market Insight Analyzer (AI)</li>
              <li>SIP Projection Charts</li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "1.5px", color: "rgba(255,255,255,0.4)", marginBottom: 14 }}>Learn</h4>
            <ul className="space-y-2" style={{ fontSize: 12, color: "rgba(255,255,255,0.65)" }}>
              <li>What is SIP?</li>
              <li>Power of Compounding</li>
              <li>Understanding Inflation</li>
            </ul>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>
            <strong style={{ color: "rgba(255,255,255,0.6)" }}>Disclaimer:</strong> This tool has been designed for information purposes only.
            Actual results may vary depending on various factors involved in capital markets.
            Investors should not consider this as a recommendation for any investment product.
          </p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>
            © 2025 FinCal Smart Investor · FinCal Innovation Hackathon
          </p>
        </div>
      </div>
    </footer>
  );
}
