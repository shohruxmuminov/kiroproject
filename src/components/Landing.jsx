"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Award,
  GraduationCap,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const features = [
  { icon: Headphones, title: "Listening", desc: "Audio + HTML exams with auto-play & fullscreen mode." },
  { icon: BookOpen, title: "Reading", desc: "Authentic IELTS reading passages with instant timer." },
  { icon: PenLine, title: "Writing", desc: "Task 1 & 2 environment with auto-save and submission." },
  { icon: Mic, title: "AI Speaking Simulator", desc: "180+ unique questions, recording, teacher review." },
  { icon: Award, title: "Certificates", desc: "Beautiful IELTS & CEFR certificates issued by your tutor." },
  { icon: GraduationCap, title: "Premium Library", desc: "Podcasts, shadowing, exclusive Otabek media." },
];

export function Landing() {
  return (
    <main className="relative z-10">
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 badge"
        >
          <Sparkles size={14} /> Premium IELTS preparation, reimagined
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-5xl md:text-7xl font-extrabold tracking-tight"
        >
          Master IELTS with{" "}
          <span className="bg-gradient-to-r from-brand-500 to-brand-300 bg-clip-text text-transparent">
            AI precision
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
        >
          A complete IELTS & CEFR prep platform — Listening, Reading, Writing, AI-powered Speaking
          simulator, premium content, and live teacher feedback.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-3 flex-wrap"
        >
          <Link href="/signup" className="btn-primary">
            Start free <ChevronRight size={16} />
          </Link>
          <Link href="/login" className="btn-ghost">I already have an account</Link>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center mb-4">
                <f.icon size={22} />
              </div>
              <div className="text-lg font-semibold">{f.title}</div>
              <p className="mt-1.5 text-slate-600 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="glass-card p-8 md:p-12 grid md:grid-cols-[280px_1fr] gap-8 items-center">
          <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 shadow-glow flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-6xl font-extrabold">8.5</div>
              <div className="opacity-80 tracking-widest text-sm">IELTS BAND</div>
            </div>
          </div>
          <div>
            <div className="badge">CEO &amp; Owner</div>
            <h3 className="text-3xl md:text-4xl font-extrabold mt-3">Barakayev Otabek</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              7+ years of teaching experience · 1000+ students mentored · Founder of Mr.Otabek's
              educational ecosystem. Crafting a generation of confident IELTS achievers.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="badge">7+ years experience</span>
              <span className="badge">1000+ students</span>
              <span className="badge">IELTS 8.5 owner</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} CDI Master AI · Built for serious learners.
      </footer>
    </main>
  );
}
