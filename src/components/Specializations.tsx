"use client";

import { motion } from "framer-motion";
import { specializations } from "@/data/portfolioData";
import { Cpu, Layers, Terminal, Sparkles } from "lucide-react";

const icons = [Sparkles, Layers, Cpu, Terminal];

export default function Specializations() {
  return (
    <section id="services" className="py-20 border-b border-zinc-800/60">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
              / Core Competencies
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Engineering Capabilities
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md mt-4 md:mt-0">
            Specialized solutions bridging theoretical AI research, full-stack product development, and edge hardware deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specializations.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center text-white mb-4">
                  <Icon className="w-5 h-5 text-zinc-300" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-800/60 text-zinc-300 border border-zinc-700/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
