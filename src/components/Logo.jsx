import { Sparkles } from "lucide-react";

export function Logo({ size = "md" }) {
  const sizes = {
    sm: { box: "w-8 h-8", icon: 16, text: "text-base" },
    md: { box: "w-10 h-10", icon: 20, text: "text-lg" },
    lg: { box: "w-14 h-14", icon: 28, text: "text-2xl" },
  }[size];
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${sizes.box} rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow flex items-center justify-center`}
      >
        <Sparkles className="text-white" size={sizes.icon} />
      </div>
      <div className="leading-tight">
        <div className={`font-extrabold tracking-tight ${sizes.text}`}>
          CDI Master <span className="text-brand-500">AI</span>
        </div>
        <div className="text-[10px] tracking-widest uppercase text-slate-500 dark:text-slate-400">
          IELTS · CEFR · SPEAKING
        </div>
      </div>
    </div>
  );
}
