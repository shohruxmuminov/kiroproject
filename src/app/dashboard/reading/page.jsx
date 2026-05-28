import { TestList } from "@/components/TestList";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <div className="badge mb-2">Section 02</div>
        <h1 className="text-3xl font-extrabold">Reading</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Authentic IELTS reading passages.</p>
      </div>
      <TestList type="READING" accent="from-emerald-500 to-teal-600" />
    </div>
  );
}
