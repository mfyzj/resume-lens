/**
 * POST /api/analyze — AI 分析简历 vs JD
 *
 * 接受 JSON body:
 *   { resumeText: string, jdText: string }
 *
 * 返回 AnalysisResult
 */

import { NextRequest, NextResponse } from "next/server";
import { analyzeResume } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeText, jdText } = body;

    // 输入校验
    if (!resumeText || typeof resumeText !== "string") {
      return NextResponse.json(
        { error: "Please provide resume text" },
        { status: 400 }
      );
    }

    if (!jdText || typeof jdText !== "string") {
      return NextResponse.json(
        { error: "Please provide job description (JD) text" },
        { status: 400 }
      );
    }

    if (resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: "Resume text is too short (minimum 50 characters)" },
        { status: 400 }
      );
    }

    if (jdText.trim().length < 30) {
      return NextResponse.json(
        { error: "JD text is too short (minimum 30 characters)" },
        { status: 400 }
      );
    }

    // 截断过长的文本（控制 token 消耗）
    const MAX_RESUME = 8000;
    const MAX_JD = 6000;
    const trimmedResume =
      resumeText.length > MAX_RESUME
        ? resumeText.slice(0, MAX_RESUME) + "\n\n[Text truncated due to length...]"
        : resumeText;
    const trimmedJD =
      jdText.length > MAX_JD
        ? jdText.slice(0, MAX_JD) + "\n\n[Text truncated due to length...]"
        : jdText;

    const result = await analyzeResume(trimmedResume, trimmedJD);
    return NextResponse.json(result);
  } catch (err) {
    console.error("AI analysis failed:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    const status = message.includes("API Key") ? 500 : 502;
    return NextResponse.json({ error: `Analysis failed: ${message}` }, { status });
  }
}
