"use client";

import { motion } from "framer-motion";
import { publication } from "@/data/portfolioData";
import { ExternalLink, BookOpen } from "lucide-react";

export default function Publications() {
  return (
    <section id="publications" className="py-20 border-b border-zinc-800/60 bg-zinc-950">
      <div className="max-w-5xl mx-auto px-6">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
          / Research & Academia
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Peer-Reviewed Publication
        </h2>

        <motion.div 
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className="p-8 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-zinc-800 relative overflow-hidden group"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-4">
                <BookOpen className="w-3.5 h-3.5" />
                {publication.publisher}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                {publication.title}
              </h3>
              <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
                Researched deep learning synthetic data generation models to optimize channel estimation algorithms in modern 5G wireless networks.
              </p>
            </div>
            <a
              href={publication.link}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-zinc-800 text-white hover:bg-zinc-700 transition-colors shrink-0"
              aria-label="View IEEE Publication"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
