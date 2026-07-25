"use client";

import { personalInfo } from "@/data/portfolioData";
import { Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-zinc-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left Side: Info */}
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
              / Get In Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Let's build something together.
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Whether you want to discuss AI models, full-stack architectures, hardware deployments, or research opportunities—feel free to drop a message.
            </p>

            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Mail className="w-4 h-4 text-emerald-400" />
                <a href={`mailto:${personalInfo.email}`} className="hover:underline">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Form (Uses free Web3Forms API) */}
          <form 
            action="https://api.web3forms.com/submit" 
            method="POST" 
            className="space-y-4 p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80"
          >
            {/* Replace ACCESS_KEY with your free key from https://web3forms.com */}
            <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
            
            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-zinc-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase mb-2">Message</label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-sm focus:outline-none focus:border-zinc-600 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-lg bg-white text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
