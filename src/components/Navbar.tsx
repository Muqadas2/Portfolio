"use client";

import { useState } from "react";
import { personalInfo } from "@/data/portfolioData";

export default function Navbar() {
  const [active, setActive] = useState("");

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Research", href: "#publications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" onClick={() => setActive("")} className="font-bold font-mono text-white text-lg tracking-tight">
          MZ<span className="text-emerald-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={`hover:text-white transition-all ${
                active === link.name
                  ? "text-white underline underline-offset-8 decoration-emerald-400 decoration-2"
                  : ""
              }`}
            >
              <b>{link.name}</b>
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${personalInfo.email}`}
          className="px-4 py-2 rounded-lg text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-200 hover:bg-zinc-800 transition-colors"
        >
          Let's Talk
        </a>
      </div>
    </header>
  );
}
