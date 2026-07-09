/** 分析结果中每条改进建议 */
export interface GapItem {
  category: "keyword" | "skill" | "experience" | "format" | "ai_tone";
  severity: "high" | "medium" | "low";
  issue: string;
  detail: string;
  suggestion: string;
  rewritten_example: string;
}

/** AI 分析完整返回 */
export interface AnalysisResult {
  overall_score: number;       // 0-100 综合匹配度
  keyword_match: number;       // 关键词匹配
  skill_match: number;         // 技能匹配
  experience_match: number;    // 经验匹配
  format_score: number;        // 格式评分
  ai_score: number;            // AI 感评分（越高越像 AI 写的）
  ai_score_label: "natural" | "moderate" | "ai_heavy";
  ai_explanation: string;
  strengths: string[];
  gaps: GapItem[];
  summary: string;
}

/** 工具页状态 */
export interface ToolState {
  // 简历
  resumeText: string;
  resumeFileName: string;
  resumeInputMode: "upload" | "paste";
  // JD
  jdText: string;
  // 分析状态
  isAnalyzing: boolean;
  error: string | null;
  result: AnalysisResult | null;
  // 动作
  setResumeText: (text: string) => void;
  setResumeFileName: (name: string) => void;
  setResumeInputMode: (mode: "upload" | "paste") => void;
  setJdText: (text: string) => void;
  setAnalyzing: (v: boolean) => void;
  setError: (e: string | null) => void;
  setResult: (r: AnalysisResult | null) => void;
  reset: () => void;
}
