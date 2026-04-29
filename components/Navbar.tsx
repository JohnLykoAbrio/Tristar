"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About Us",      href: "#about"    },
  { label: "Services",      href: "#services" },
  { label: "Products",      href: "#products" },
  { label: "Plantations",   href: "#plantations"   },
  { label: "News",          href: "#news"     },
  { label: "Careers",       href: "#footer"   },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Desktop / sticky bar ── */}
      <nav
        aria-label="Main navigation"
        className={[
          "fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-green-100 transition-shadow duration-300",
          scrolled ? "shadow-[0_4px_24px_rgba(22,163,74,0.10)]" : "",
        ].join(" ")}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2.5 group" aria-label="TriStar Home">
            <div className="w-9 h-9 bg-green-700 rounded-lg flex items-center justify-center text-yellow-400 text-lg font-bold select-none">
              ★
            </div>
            <div>
              <span className="font-display font-black text-[22px] tracking-tight text-green-800 leading-none">
                Tri<span className="text-green-500">Star</span>
              </span>
              <span className="block text-[10px] text-slate-500 font-normal tracking-wide leading-tight">
                Group of Banana Companies
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13.5px] font-medium text-slate-700 px-3.5 py-2 rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#footer"
              className="ml-2 bg-green-600 hover:bg-green-700 text-white text-[13.5px] font-semibold px-5 py-2 rounded-full transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Hamburger */}
          <button
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex flex-col gap-[5px] p-1"
          >
            <span
              className={[
                "block w-[22px] h-0.5 bg-slate-700 rounded transition-transform duration-300",
                menuOpen ? "translate-y-[7px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-[22px] h-0.5 bg-slate-700 rounded transition-opacity duration-300",
                menuOpen ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-[22px] h-0.5 bg-slate-700 rounded transition-transform duration-300",
                menuOpen ? "-translate-y-[7px] -rotate-45" : "",
              ].join(" ")}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <div
        role="dialog"
        aria-label="Mobile navigation"
        className={[
          "fixed inset-x-0 top-[68px] z-40 bg-white border-b border-green-100 shadow-lg transition-all duration-300 md:hidden",
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none",
        ].join(" ")}
      >
        <div className="px-6 py-4 flex flex-col gap-0">
          {[...NAV_LINKS, { label: "Contact Us", href: "#footer" }].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[15px] text-slate-700 border-b border-slate-100 last:border-none hover:text-green-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
