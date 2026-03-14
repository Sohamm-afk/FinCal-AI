"use client";
const cards = [
  {
    accent: "#224c87",
    bg: "#edf2fb",
    iconColor: "#224c87",
    title: "What is SIP?",
    body: "A Systematic Investment Plan lets you invest a fixed amount every month into a mutual fund. Instead of timing the market, you invest consistently and benefit from rupee cost averaging — buying more units when prices are low, fewer when high.",
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    accent: "#da3832",
    bg: "#fef2f2",
    iconColor: "#da3832",
    title: "What is Inflation?",
    body: "Inflation is the rate at which prices rise over time, reducing the purchasing power of your money. If inflation is 6%, something costing ₹100 today will cost ₹106 next year. Your investments must grow faster than inflation to build real wealth.",
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 17H2a3 3 0 000 6h20" /><path d="M2 9l10-7 10 7" /><path d="M12 2v20" />
      </svg>
    ),
  },
  {
    accent: "#f59e0b",
    bg: "#fffbeb",
    iconColor: "#f59e0b",
    title: "Power of Compounding",
    body: "Compounding means earning returns on your returns. Starting just 5 years earlier can nearly double your final corpus. Even modest monthly amounts, given enough time, grow into significant wealth. Time is the most powerful force in investing.",
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
];

export default function EducationCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      {cards.map((c) => (
        <div
          key={c.title}
          className="rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1"
          style={{
            background: "#fff",
            border: "1.5px solid #e2e8f0",
            borderTop: `4px solid ${c.accent}`,
            boxShadow: "0 2px 8px rgba(34,76,135,0.06)",
            cursor: "default",
          }}
          tabIndex={0}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 24px rgba(34,76,135,0.12)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(34,76,135,0.06)")}
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
            style={{ background: c.bg, color: c.iconColor }}
          >
            {c.icon}
          </div>
          <h3
            className="font-extrabold mb-2"
            style={{ fontFamily: "Montserrat, sans-serif", fontSize: 15, color: "#1a1e2e" }}
          >
            {c.title}
          </h3>
          <p style={{ fontSize: 12, color: "#4a5568", lineHeight: 1.75 }}>{c.body}</p>
        </div>
      ))}
    </div>
  );
}
