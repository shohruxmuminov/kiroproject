import { TestList } from "@/components/TestList";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <div className="badge mb-2">Section 03</div>
        <h1 className="text-3xl font-extrabold">Writing</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Task 1 &amp; Task 2 environment with auto-save.</p>
      </div>
      <TestList type="WRITING" accent="from-amber-500 to-orange-600" />
    </div>
  );
}
