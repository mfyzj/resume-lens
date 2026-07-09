"use client";

import { create } from "zustand";
import type { ToolState } from "./types";

export const useToolStore = create<ToolState>((set) => ({
  resumeText: "",
  resumeFileName: "",
  resumeInputMode: "upload",
  jdText: "",
  isAnalyzing: false,
  error: null,
  result: null,

  setResumeText: (text) => set({ resumeText: text }),
  setResumeFileName: (name) => set({ resumeFileName: name }),
  setResumeInputMode: (mode) => set({ resumeInputMode: mode }),
  setJdText: (text) => set({ jdText: text }),
  setAnalyzing: (v) => set({ isAnalyzing: v }),
  setError: (e) => set({ error: e }),
  setResult: (r) => set({ result: r }),

  reset: () =>
    set({
      resumeText: "",
      resumeFileName: "",
      resumeInputMode: "upload",
      jdText: "",
      isAnalyzing: false,
      error: null,
      result: null,
    }),
}));
