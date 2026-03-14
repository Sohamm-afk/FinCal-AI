"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/calculator", label: "Calculator" },
  { href: "/market-analyzer", label: "Market Analyzer" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b-4 shadow-md"
      style={{ borderBottomColor: "#224c87" }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="FinCal Smart Investor Home">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-black select-none flex-shrink-0"
              style={{ background: "#224c87", fontFamily: "Montserrat, sans-serif", letterSpacing: "-0.5px" }}
            >
              FC
            </div>
            <span style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 18, color: "#224c87", letterSpacing: "-0.3px" }}>
              FinCal{" "}
              <span style={{ color: "#da3832" }}>Smart</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-lg text-sm transition-all duration-200"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 600,
                  background: pathname === l.href ? "#224c87" : "transparent",
                  color: pathname === l.href ? "#fff" : "#4a5568",
                }}
                onMouseEnter={(e) => { if (pathname !== l.href) { e.target.style.background = "#edf2fb"; e.target.style.color = "#224c87"; } }}
                onMouseLeave={(e) => { if (pathname !== l.href) { e.target.style.background = "transparent"; e.target.style.color = "#4a5568"; } }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/calculator"
              className="ml-3 px-5 py-2.5 rounded-lg text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                background: "#da3832",
                boxShadow: "0 4px 12px rgba(218,56,50,0.25)",
              }}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-blue-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <div className="flex flex-col gap-1.5">
              <span className="block w-5 h-0.5 bg-brand-blue transition-all duration-200" style={{ background: "#224c87", transform: open ? "rotate(45deg) translate(3px, 5px)" : "" }} />
              <span className="block w-5 h-0.5 transition-all duration-200" style={{ background: "#224c87", opacity: open ? 0 : 1 }} />
              <span className="block w-5 h-0.5 bg-brand-blue transition-all duration-200" style={{ background: "#224c87", transform: open ? "rotate(-45deg) translate(3px, -5px)" : "" }} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 pb-4 pt-2 space-y-1" style={{ borderColor: "#e2e8f0" }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-lg text-sm"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                background: pathname === l.href ? "#224c87" : "transparent",
                color: pathname === l.href ? "#fff" : "#4a5568",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
