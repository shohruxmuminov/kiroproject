import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Landing } from "@/components/Landing";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (session) {
    if (session.user.role === "ADMIN") redirect("/admin");
    if (session.user.role === "TEACHER") redirect("/teacher");
    redirect("/dashboard");
  }
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(52,121,255,0.18),transparent)]" />
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] opacity-50" />
      <header className="relative z-10 max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/login" className="btn-ghost">Login</Link>
          <Link href="/signup" className="btn-primary">Get Started</Link>
        </div>
      </header>
      <Landing />
    </div>
  );
}
