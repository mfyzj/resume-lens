"use client";

import { useToolStore } from "@/lib/store";

export function JDInput() {
  const { jdText, setJdText } = useToolStore();

  return (
    <div className="space-y-3">
      <span className="text-sm font-semibold text-muted-fg uppercase tracking-wider">
        Job Description
      </span>

      <textarea
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste the job description here…&#10;&#10;Copy from LinkedIn, Indeed, company career pages, etc."
        rows={8}
        className="w-full rounded-xl border border-border bg-card p-4 text-sm resize-y
          placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-primary/30"
      />

      {jdText && (
        <div className="text-xs text-muted-fg">
          {jdText.length.toLocaleString()} characters
        </div>
      )}
    </div>
  );
}
