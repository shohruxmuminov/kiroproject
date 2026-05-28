"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Award,
  Mic2,
  GraduationCap,
  Languages,
  Film,
  PlayCircle,
  Shield,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const studentNav = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/listening", icon: Headphones, label: "Listening" },
  { href: "/dashboard/reading", icon: BookOpen, label: "Reading" },
  { href: "/dashboard/writing", icon: PenLine, label: "Writing" },
  { href: "/dashboard/speaking", icon: Mic, label: "Speaking" },
  { href: "/dashboard/results", icon: Award, label: "Results" },
  { href: "/dashboard/podcast", icon: Mic2, label: "Podcast" },
  { href: "/dashboard/ielts", icon: GraduationCap, label: "IELTS" },
  { href: "/dashboard/cefr", icon: Languages, label: "CEFR" },
  { href: "/dashboard/shadowing", icon: PlayCircle, label: "Shadowing" },
  { href: "/dashboard/otabek", icon: Film, label: "Mr.Otabek's Media" },
];

const adminNav = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/tests", icon: BookOpen, label: "Tests" },
  { href: "/admin/certificates", icon: Award, label: "Certificates" },
  { href: "/admin/content", icon: Film, label: "Content" },
  { href: "/admin/users", icon: Users, label: "Users" },
];

const teacherNav = [
  { href: "/teacher", icon: LayoutDashboard, label: "Overview" },
  { href: "/teacher/recordings", icon: Mic, label: "Recordings" },
  { href: "/teacher/students", icon: Users, label: "Students" },
  { href: "/teacher/feedbacks", icon: Award, label: "Feedback History" },
];

export function AppShell({ children, role = "STUDENT" }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav =
    role === "ADMIN" ? adminNav : role === "TEACHER" ? teacherNav : studentNav;

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_0%_0%,rgba(52,121,255,0.12),transparent)]" />
      <div className="absolute inset-0 -z-10 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] opacity-40" />

      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-screen w-72 flex-col p-5 border-r border-slate-200 dark:border-white/10 bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl z-30">
        <Logo size="md" />
        <nav className="mt-8 space-y-1.5 overflow-y-auto pr-1">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && item.href !== "/admin" && item.href !== "/teacher" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition",
                  active
                    ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow"
                    : "hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
          {role === "STUDENT" && (
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500"
            >
              <Shield size={18} /> Admin (code)
            </Link>
          )}
        </nav>
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-semibold">
              {(session?.user?.name || session?.user?.email || "?")[0]?.toUpperCase()}
            </div>
            <div className="text-sm">
              <div className="font-semibold truncate max-w-[150px]">{session?.user?.name || "Student"}</div>
              <div className="text-xs text-slate-500 truncate max-w-[150px]">{session?.user?.email}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => signOut({ callbackUrl: "/" })} className="btn-ghost flex-1">
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Top bar (mobile) */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl sticky top-0 z-30">
        <Logo size="sm" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(true)} className="w-10 h-10 rounded-xl glass flex items-center justify-center"><Menu size={18} /></button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 22 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[88%] bg-white dark:bg-slate-950 p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <Logo size="sm" />
                <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-xl glass flex items-center justify-center">
                  <X size={18} />
                </button>
              </div>
              <nav className="space-y-1.5">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <item.icon size={18} /> {item.label}
                  </Link>
                ))}
                <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm hover:bg-red-50 dark:hover:bg-red-500/10 text-red-600">
                  <LogOut size={18} /> Sign out
                </button>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="lg:pl-72">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-10">{children}</div>
      </main>
    </div>
  );
}
