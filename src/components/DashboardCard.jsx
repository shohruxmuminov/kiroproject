"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function DashboardCard({ href, title, desc, icon: Icon, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <Link href={href} className="glass-card p-5 block group relative overflow-hidden">
        <div
          className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${accent} opacity-20 blur-2xl group-hover:opacity-30 transition`}
        />
        <div className="flex items-start justify-between">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${accent} text-white flex items-center justify-center shadow-glow`}>
            <Icon size={22} />
          </div>
          <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition text-slate-400" size={18} />
        </div>
        <div className="mt-4 text-lg font-semibold">{title}</div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
      </Link>
    </motion.div>
  );
}
