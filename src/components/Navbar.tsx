"use client";

import { personalInfo } from "@/data/portfolioData";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold font-mono text-white text-lg tracking-tight">
          MZ<span className="text-emerald-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-zinc-400">
          <a href="#services" className="hover:text-white transition-colors">/ Services</a>
          <a href="#projects" className="hover:text-white transition-colors">/ Projects</a>
          <a href="#publications" className="hover:text-white transition-colors">/ Research</a>
          <a href="#contact" className="hover:text-white transition-colors">/ Contact</a>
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
