import Hero from "@/components/Hero";
import Specializations from "@/components/Specializations";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-white font-sans antialiased">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <Hero />
      <Specializations />
      <Projects />
      <Publications />
      <Contact />

      {/* Footer */}
      <footer className="py-8 border-t border-zinc-900 text-center text-xs text-zinc-500 font-mono">
        <p>© {new Date().getFullYear()} Muqadas Zahra. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </main>
  );
}
