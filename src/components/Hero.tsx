"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiUpwork, SiGmail } from "react-icons/si";
import { personalInfo, stats } from "@/data/portfolioData";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 border-b border-zinc-800/60">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-emerald-500/10 blur-[120px] pointer-events-none -z-10 rounded-full" />
      <div className="max-w-5xl mx-auto px-6">

        {/* Top Tag & Status */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open for Engineering Roles & Research
          </span>
        </motion.div>

        {/* Main Name / Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-4">
            {personalInfo.name}
          </h1>
          <p className="text-xl sm:text-2xl font-mono text-zinc-400 mb-6">
            {personalInfo.title}
          </p>
        </motion.div>

        {/* Tagline / Bio Hook */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed mb-8"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* Action Buttons & Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-zinc-950 font-medium hover:bg-zinc-200 transition-colors"
          >
            View Projects <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-800 font-medium hover:bg-zinc-800 transition-colors"
          >
            Get In Touch
          </a>
          <div className="flex items-center gap-3 ml-0 sm:ml-4 border-l border-zinc-800 sm:pl-6 pt-2 sm:pt-0">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 transition-colors">
              <FaGithub className="w-5 h-5 text-white" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 transition-colors">
              <FaLinkedin className="w-5 h-5 text-[#0A66C2]" />
            </a>
            <a href={personalInfo.upwork} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 transition-colors">
              <SiUpwork className="w-5 h-5 text-[#14A800]" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="p-2.5 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 transition-colors">
              <SiGmail className="w-5 h-5 text-[#EA4335]" />
            </a>
          </div>
        </motion.div>

        {/* Quick Stats Grid (Majd-style proof points) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-zinc-800/40"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-800/50">
              <span className="block text-2xl md:text-3xl font-bold text-white mb-1 font-mono">
                {stat.value}
              </span>
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
