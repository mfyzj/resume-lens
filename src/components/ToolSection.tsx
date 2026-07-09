"use client";

import { ResumeInput } from "@/components/ResumeInput";
import { JDInput } from "@/components/JDInput";
import { AnalyzeButton } from "@/components/AnalyzeButton";
import { ResultsPanel } from "@/components/ResultsPanel";
import { useToolStore } from "@/lib/store";

export function ToolSection() {
  const { result, isAnalyzing } = useToolStore();

  return (
    <section id="tool" className="max-w-5xl mx-auto px-4 pb-24">
      {!result && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="rounded-xl border border-border bg-card p-5">
              <ResumeInput />
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <JDInput />
            </div>
          </div>
          <AnalyzeButton />
        </>
      )}

      {isAnalyzing && (
        <div className="flex flex-col items-center gap-4 py-16">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-muted" />
            <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-t-primary animate-spin" />
          </div>
          <p className="text-sm text-muted-fg">Analyzing your resume…</p>
          <p className="text-xs text-muted-fg">This usually takes 10–30 seconds</p>
        </div>
      )}

      {result && !isAnalyzing && <ResultsPanel />}
    </section>
  );
}
