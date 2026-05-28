import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { prisma } from "@/lib/prisma";
import {
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Award,
  Mic2,
  GraduationCap,
  Languages,
  PlayCircle,
  Film,
} from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";

const sections = [
  { href: "/dashboard/listening", title: "Listening", desc: "Audio + HTML exams", icon: Headphones, accent: "from-sky-500 to-blue-600" },
  { href: "/dashboard/reading", title: "Reading", desc: "Authentic passages", icon: BookOpen, accent: "from-emerald-500 to-teal-600" },
  { href: "/dashboard/writing", title: "Writing", desc: "Task 1 & Task 2", icon: PenLine, accent: "from-amber-500 to-orange-600" },
  { href: "/dashboard/speaking", title: "Speaking", desc: "AI Simulator", icon: Mic, accent: "from-pink-500 to-rose-600" },
  { href: "/dashboard/results", title: "Results", desc: "Certificates & scores", icon: Award, accent: "from-violet-500 to-purple-600" },
  { href: "/dashboard/podcast", title: "Podcast", desc: "Curated listening", icon: Mic2, accent: "from-fuchsia-500 to-pink-600" },
  { href: "/dashboard/ielts", title: "IELTS", desc: "Premium library", icon: GraduationCap, accent: "from-indigo-500 to-blue-600" },
  { href: "/dashboard/cefr", title: "CEFR", desc: "Level mapped content", icon: Languages, accent: "from-cyan-500 to-sky-600" },
  { href: "/dashboard/shadowing", title: "Shadowing", desc: "Pronunciation drills", icon: PlayCircle, accent: "from-lime-500 to-emerald-600" },
  { href: "/dashboard/otabek", title: "Mr.Otabek's Media", desc: "Exclusive videos", icon: Film, accent: "from-red-500 to-rose-700" },
];

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  const [testCount, certCount, recordingCount] = await Promise.all([
    prisma.test.count({ where: { published: true } }),
    prisma.certificate.count({ where: { userId: session.user.id } }),
    prisma.speakingRecording.count({ where: { userId: session.user.id } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="badge mb-2">Hello{session?.user?.name ? `, ${session.user.name}` : ""}</div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Your IELTS dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5">Pick a module and start practicing right now.</p>
        </div>
        <div className="flex gap-3">
          <StatPill label="Available tests" value={testCount} />
          <StatPill label="Certificates" value={certCount} />
          <StatPill label="Recordings" value={recordingCount} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {sections.map((s) => (
          <DashboardCard key={s.href} {...s} />
        ))}
      </div>
    </div>
  );
}

function StatPill({ label, value }) {
  return (
    <div className="glass-card px-4 py-3 min-w-[120px]">
      <div className="text-xs uppercase tracking-widest text-slate-500">{label}</div>
      <div className="text-2xl font-extrabold">{value}</div>
    </div>
  );
}
