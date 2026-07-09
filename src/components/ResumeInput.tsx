"use client";

import { useCallback, useRef, useState } from "react";
import { Upload, FileText, Loader2, AlertCircle } from "lucide-react";
import { useToolStore } from "@/lib/store";

export function ResumeInput() {
  const {
    resumeText,
    resumeFileName,
    resumeInputMode,
    setResumeText,
    setResumeFileName,
    setResumeInputMode,
    setError,
  } = useToolStore();

  const [isParsing, setIsParsing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = useCallback(
    async (file: File) => {
      setIsParsing(true);
      setLocalError(null);
      setResumeFileName(file.name);

      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/parse", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to parse file");
        }

        setResumeText(data.text);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "File parsing failed";
        setLocalError(msg);
        setError(msg);
      } finally {
        setIsParsing(false);
      }
    },
    [setResumeText, setResumeFileName, setError]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFileUpload(file);
    },
    [handleFileUpload]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm font-semibold text-muted-fg uppercase tracking-wider">
          Resume
        </span>
        <div className="flex gap-1 bg-muted rounded-lg p-0.5">
          <button
            onClick={() => setResumeInputMode("upload")}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${
              resumeInputMode === "upload"
                ? "bg-white dark:bg-neutral-700 shadow-sm font-medium"
                : "text-muted-fg hover:text-foreground"
            }`}
          >
            Upload
          </button>
          <button
            onClick={() => setResumeInputMode("paste")}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${
              resumeInputMode === "paste"
                ? "bg-white dark:bg-neutral-700 shadow-sm font-medium"
                : "text-muted-fg hover:text-foreground"
            }`}
          >
            Paste
          </button>
        </div>
      </div>

      {resumeInputMode === "upload" ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors
            ${isParsing ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted"}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleFileChange}
            className="hidden"
          />

          {isParsing ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <p className="text-sm text-muted-fg">Parsing {resumeFileName}…</p>
            </div>
          ) : resumeText ? (
            <div className="flex flex-col items-center gap-2">
              <FileText className="w-8 h-8 text-success" />
              <p className="text-sm font-medium">{resumeFileName}</p>
              <p className="text-xs text-muted-fg">
                {resumeText.length.toLocaleString()} characters extracted
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setResumeText("");
                  setResumeFileName("");
                }}
                className="text-xs text-muted-fg underline hover:text-danger"
              >
                Remove & re-upload
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <Upload className="w-8 h-8 text-muted-fg" />
              <div>
                <p className="text-sm font-medium">
                  Drop your resume here, or click to browse
                </p>
                <p className="text-xs text-muted-fg mt-1">
                  PDF / DOCX / TXT — up to 10 MB
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste your resume text here…&#10;&#10;Include: work experience, education, skills, projects, etc."
          rows={10}
          className="w-full rounded-xl border border-border bg-card p-4 text-sm resize-y
            placeholder:text-muted-fg focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      )}

      {localError && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-danger/10 text-danger text-sm">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{localError}</span>
        </div>
      )}

      {resumeText && (
        <div className="text-xs text-muted-fg">
          {resumeText.length.toLocaleString()} characters extracted
          {resumeInputMode === "upload" && (
            <button
              onClick={() => setResumeInputMode("paste")}
              className="ml-2 underline hover:text-foreground"
            >
              View / edit text
            </button>
          )}
        </div>
      )}
    </div>
  );
}
