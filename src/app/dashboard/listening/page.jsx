import { TestList } from "@/components/TestList";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <div className="badge mb-2">Section 01</div>
        <h1 className="text-3xl font-extrabold">Listening</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Auto-play audio · Fullscreen mode · Timer · Auto-save.</p>
      </div>
      <TestList type="LISTENING" accent="from-sky-500 to-blue-600" />
    </div>
  );
}
