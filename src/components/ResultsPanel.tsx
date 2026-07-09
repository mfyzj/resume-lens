"use client";

import { useState } from "react";
import {
  Target,
  BrainCircuit,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Copy,
  ArrowLeft,
} from "lucide-react";
import { useToolStore } from "@/lib/store";
import type { AnalysisResult } from "@/lib/types";
import { cn } from "@/lib/utils";

/* ---------- Helpers ---------- */

function ScoreRing({ score, label, size = "lg" }: { score: number; label: string; size?: "lg" | "sm" }) {
  const radius = size === "lg" ? 54 : 28;
  const stroke = size === "lg" ? 8 : 5;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 70 ? "var(--color-success)" : score >= 40 ? "var(--color-warning)" : "var(--color-danger)";

  return (
    <div className="flex flex-col items-center">
      <svg width={size === "lg" ? 140 : 72} height={size === "lg" ? 140 : 72} className="-mb-3">
        <circle cx="50%" cy="50%" r={radius} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <circle
          cx="50%" cy="50%" r={radius} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 70 70)"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <span className={cn("font-bold", size === "lg" ? "text-3xl" : "text-lg")} style={{ color }}>
        {score}
      </span>
      <span className="text-xs text-muted-fg text-center mt-0.5">{label}</span>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: "high" | "medium" | "low" }) {
  const colors = {
    high: "bg-danger/10 text-danger border-danger/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    low: "bg-success/10 text-success border-success/20",
  };
  const labels = { high: "High", medium: "Medium", low: "Low" };
  return (
    <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", colors[severity])}>
      {labels[severity]}
    </span>
  );
}

function GapCard({ gap, index }: { gap: AnalysisResult["gaps"][number]; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(gap.rewritten_example);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-border rounded-xl p-4 space-y-3 bg-card hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs text-muted-fg font-mono shrink-0">#{index + 1}</span>
          <SeverityBadge severity={gap.severity} />
          <span className="text-xs text-muted-fg bg-muted px-2 py-0.5 rounded">{gap.category}</span>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0" />
          {gap.issue}
        </h4>
        <p className="text-sm text-muted-fg mt-1">{gap.detail}</p>
      </div>

      <div className="bg-muted rounded-lg p-3 space-y-2">
        <p className="text-xs text-muted-fg">
          💡 <span className="font-medium">Suggestion</span>: {gap.suggestion}
        </p>
        <div className="bg-success/5 border border-success/20 rounded-lg p-3">
          <div className="flex items-start justify-between gap-2 mb-1">
            <span className="text-xs font-semibold text-success">Rewritten example</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-muted-fg hover:text-success transition-colors"
            >
              <Copy className="w-3 h-3" />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-sm leading-relaxed">{gap.rewritten_example}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Component ---------- */

export function ResultsPanel() {
  const { result, error, reset } = useToolStore();

  if (error) {
    return (
      <div className="rounded-xl border border-danger/20 bg-danger/5 p-6 text-center">
        <AlertTriangle className="w-10 h-10 text-danger mx-auto mb-3" />
        <p className="font-semibold text-danger mb-1">Analysis Error</p>
        <p className="text-sm text-muted-fg">{error}</p>
      </div>
    );
  }

  if (!result) return null;

  const {
    overall_score,
    keyword_match,
    skill_match,
    experience_match,
    format_score,
    ai_score,
    ai_score_label,
    ai_explanation,
    strengths,
    gaps,
    summary,
  } = result;

  const aiLabelMap = {
    natural: { text: "Natural / Human", color: "text-success" },
    moderate: { text: "Some AI Traces", color: "text-warning" },
    ai_heavy: { text: "Heavy AI Sound", color: "text-danger" },
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Analysis Results
        </h2>
        <button
          onClick={reset}
          className="flex items-center gap-1 text-sm text-muted-fg hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Analyze another resume
        </button>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-6 flex flex-col items-center">
          <ScoreRing score={overall_score} label="Overall Match" />
          <p className="text-xs text-muted-fg mt-2">Resume vs JD</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 flex flex-col items-center">
          <ScoreRing score={ai_score} label="AI Sound Score" />
          <p className={cn("text-xs mt-2 font-medium", aiLabelMap[ai_score_label]?.color)}>
            {aiLabelMap[ai_score_label]?.text}
          </p>
          <p className="text-xs text-muted-fg mt-0.5">Lower = more human</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Target className="w-4 h-4 text-muted-fg" />
          Category Breakdown
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Keywords", score: keyword_match },
            { label: "Skills", score: skill_match },
            { label: "Experience", score: experience_match },
            { label: "Format", score: format_score },
          ].map((item) => (
            <ScoreRing key={item.label} score={item.score} label={item.label} size="sm" />
          ))}
        </div>
      </div>

      {/* AI Explanation */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-primary" />
          AI Sound Detection
        </h3>
        <p className="text-sm text-muted-fg leading-relaxed">{ai_explanation}</p>
      </div>

      {/* Strengths */}
      {strengths?.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success" />
            What You&apos;re Doing Well
          </h3>
          <ul className="space-y-2">
            {strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-success shrink-0 mt-0.5">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Gaps */}
      {gaps?.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Improvement Areas ({gaps.length})
          </h3>
          {gaps.map((gap, i) => (
            <GapCard key={i} gap={gap} index={i} />
          ))}
        </div>
      )}

      {/* Summary */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="text-sm font-semibold mb-2">Overall Assessment</h3>
        <p className="text-sm text-muted-fg leading-relaxed">{summary}</p>
      </div>
    </div>
  );
}
