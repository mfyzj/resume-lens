"use client";

import { Sparkles, Loader2 } from "lucide-react";
import { useToolStore } from "@/lib/store";

export function AnalyzeButton() {
  const { resumeText, jdText, isAnalyzing, setAnalyzing, setResult, setError } =
    useToolStore();

  const canAnalyze =
    resumeText.trim().length >= 50 && jdText.trim().length >= 30 && !isAnalyzing;

  const handleAnalyze = async () => {
    if (!canAnalyze) return;

    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jdText }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Analysis failed";
      setError(msg);
    } finally {
      setAnalyzing(false);
    }
  };

  if (!resumeText || !jdText) return null;

  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <button
        onClick={handleAnalyze}
        disabled={!canAnalyze}
        className={`flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold text-sm transition-all
          ${
            canAnalyze
              ? "bg-primary hover:bg-primary-hover shadow-lg shadow-primary/25 active:scale-95"
              : "bg-neutral-300 dark:bg-neutral-700 cursor-not-allowed"
          }`}
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Analyzing…
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Analyze My Resume
          </>
        )}
      </button>
      <p className="text-xs text-muted-fg">
        AI will analyze match quality and detect AI-generated phrasing
      </p>
    </div>
  );
}
