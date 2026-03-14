import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EducationCards from "./components/EducationCards";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden py-20 px-4"
        style={{ background: "linear-gradient(135deg, #224c87 0%, #2d63b0 60%, #3571c8 100%)", color: "#fff" }}>
        <div style={{ position:"absolute", top:-80, right:-100, width:480, height:480, background:"rgba(255,255,255,0.05)", borderRadius:"50%", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-100, left:-60, width:360, height:360, background:"rgba(255,255,255,0.04)", borderRadius:"50%", pointerEvents:"none" }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-bold tracking-widest uppercase"
            style={{ background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.25)", fontFamily:"Montserrat, sans-serif" }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:"#da3832", display:"inline-block" }} />
            FinCal Innovation Hackathon · Investor Education
          </div>
          <h1 className="mb-5"
            style={{ fontFamily:"Montserrat, sans-serif", fontWeight:900, fontSize:"clamp(32px, 5.5vw, 62px)", lineHeight:1.08, letterSpacing:"-1.5px" }}>
            Understand Your<br /><span style={{ color:"#ffd966" }}>Financial Future</span>
          </h1>
          <p className="mb-10 max-w-lg" style={{ fontSize:17, opacity:0.88, lineHeight:1.7 }}>
            Interactive tools to help you understand investing concepts, plan your goals, and decode market news — powered by Gemini AI.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/calculator" className="px-7 py-4 rounded-xl font-extrabold text-sm transition-all duration-200 hover:-translate-y-1"
              style={{ fontFamily:"Montserrat, sans-serif", background:"#fff", color:"#224c87", boxShadow:"0 6px 20px rgba(0,0,0,0.2)", textDecoration:"none", display:"inline-block" }}>
              Start Goal Calculator
            </Link>
            <Link href="/market-analyzer" className="px-7 py-4 rounded-xl font-bold text-sm transition-all duration-200"
              style={{ fontFamily:"Montserrat, sans-serif", background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,0.45)", textDecoration:"none", display:"inline-block" }}>
              Analyze Market News
            </Link>
          </div>
        </div>
      </section>

      <div style={{ background:"#1a3a6b", color:"#fff" }}>
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[{ num:"3", lbl:"Smart Tools" },{ num:"100%", lbl:"Free to Use" },{ num:"Gemini AI", lbl:"Powered Analysis" },{ num:"Real-time", lbl:"Calculations" }].map(s => (
            <div key={s.lbl}>
              <span style={{ fontFamily:"Montserrat, sans-serif", fontWeight:900, fontSize:28, display:"block" }}>{s.num}</span>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.55)", fontFamily:"Montserrat", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px" }}>{s.lbl}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="py-16 px-4" style={{ background:"#f4f7fb" }}>
        <div className="max-w-7xl mx-auto">
          <p style={{ fontFamily:"Montserrat, sans-serif", fontWeight:700, fontSize:11, letterSpacing:"2px", textTransform:"uppercase", color:"#224c87", marginBottom:8 }}>What We Offer</p>
          <h2 style={{ fontFamily:"Montserrat, sans-serif", fontWeight:800, fontSize:28, color:"#1a1e2e", marginBottom:40 }}>Tools Built for Every Investor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { href:"/calculator", accent:"#224c87", iconBg:"#edf2fb", title:"Goal-Based Investment Calculator",
                desc:"Estimate how much to invest monthly to reach your goal — house, car, education, travel, or custom. Full inflation-adjusted projections with interactive Recharts.", cta:"Start Calculating" },
              { href:"/market-analyzer", accent:"#da3832", iconBg:"#fef2f2", title:"Market Insight Analyzer",
                desc:"Paste any financial news. Our Gemini AI engine analyses it and gives you positive signals, risk factors, affected sectors, and investor education insights.", cta:"Analyze News" },
            ].map(card => (
              <Link key={card.href} href={card.href}
                className="block rounded-2xl p-8 transition-all duration-200 hover:-translate-y-1"
                style={{ background:"#fff", border:"1.5px solid #e2e8f0", boxShadow:"0 2px 12px rgba(34,76,135,0.06)", textDecoration:"none" }}>
                <h3 style={{ fontFamily:"Montserrat, sans-serif", fontWeight:800, fontSize:19, color:"#1a1e2e", marginBottom:12 }}>{card.title}</h3>
                <p style={{ fontSize:13, color:"#4a5568", lineHeight:1.75, marginBottom:20 }}>{card.desc}</p>
                <div className="flex items-center gap-2 font-bold text-sm" style={{ fontFamily:"Montserrat, sans-serif", color:card.accent }}>
                  {card.cta}
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4" style={{ background:"#fff" }}>
        <div className="max-w-7xl mx-auto">
          <p style={{ fontFamily:"Montserrat, sans-serif", fontWeight:700, fontSize:11, letterSpacing:"2px", textTransform:"uppercase", color:"#224c87", marginBottom:8 }}>Learn The Basics</p>
          <h2 style={{ fontFamily:"Montserrat, sans-serif", fontWeight:800, fontSize:28, color:"#1a1e2e", marginBottom:40 }}>Core Concepts Explained Simply</h2>
          <EducationCards />
        </div>
      </section>

      <Footer />
    </div>
  );
}
