"use client";

import Link from "next/link";
import useSWR from "swr";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, FileText, Headphones, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

const fetcher = (url) => fetch(url).then((r) => r.json());

export function TestList({ type, accent = "from-brand-500 to-brand-700" }) {
  const [tests, setTests] = useState(null);
  useEffect(() => {
    fetch(`/api/tests?type=${type}`)
      .then((r) => r.json())
      .then((d) => setTests(d.tests || []));
  }, [type]);

  if (tests === null) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="glass-card p-5 animate-pulse h-44" />
        ))}
      </div>
    );
  }

  if (tests.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <FileText className="mx-auto mb-3 text-slate-400" />
        <p className="text-slate-500">No tests available yet. Check back soon.</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tests.map((t, i) => (
        <motion.div
          key={t.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          whileHover={{ y: -4 }}
          className="glass-card p-5 group relative overflow-hidden"
        >
          <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${accent} opacity-15 blur-2xl`} />
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shadow-glow`}>
              {t.audioUrl ? <Headphones size={20} /> : <FileText size={20} />}
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-400">{t.type}</div>
          </div>
          <h3 className="mt-3 text-lg font-semibold line-clamp-2">{t.title}</h3>
          <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1"><Clock size={14} /> {t.durationMin}m</span>
            <span>·</span>
            <span>{formatDate(t.createdAt)}</span>
          </div>
          <Link href={`/dashboard/exam/${t.id}`} className="btn-primary w-full mt-4 group-hover:shadow-glow">
            Start <ArrowRight size={16} />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
