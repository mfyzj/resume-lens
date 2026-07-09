/**
 * AI 分析核心 —— 调用 OpenRouter API
 *
 * 使用环境变量:
 *   OPENROUTER_API_KEY  - OpenRouter API Key
 *   OPENROUTER_MODEL    - 模型名称（默认 anthropic/claude-sonnet-4）
 *   OPENROUTER_BASE_URL - 可选，中转 API 地址
 */

const BASE_URL =
  process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";
const MODEL =
  process.env.OPENROUTER_MODEL || "anthropic/claude-sonnet-4";

const SYSTEM_PROMPT = `You are an expert resume coach specializing in helping non-native English speakers make their resumes sound authentic, specific, and human.

Your job: analyze a resume against a job description and provide actionable feedback.

## What to analyze:

1. **Overall Match** (0-100): how well the resume matches the JD
2. **Keyword Match** (0-100): are JD keywords present in the resume?
3. **Skill Match** (0-100): do listed skills align with JD requirements?
4. **Experience Match** (0-100): does experience level and domain match?
5. **Format Score** (0-100): is the resume well-structured?
6. **AI-Sound Score** (0-100): how much does the resume sound like AI-generated?
   - 0-30 = natural/human sounding
   - 31-60 = moderately AI-like
   - 61-100 = heavily AI-generated sounding
   Look for these AI markers:
   - Overly perfect parallel structure in every bullet
   - Vague jargon ("synergized cross-functional initiatives")
   - Lack of specific numbers/metrics
   - Overuse of "spearheaded", "orchestrated", "leveraged", "championed"
   - Every bullet having identical length
   - No personal voice or narrative

7. **AI Explanation**: a paragraph explaining why the AI score was given
8. **Strengths**: 3-5 things the resume does well
9. **Gaps**: for each issue found, provide:
   - category: "keyword" | "skill" | "experience" | "format" | "ai_tone"
   - severity: "high" | "medium" | "low"
   - issue: short title
   - detail: what's wrong
   - suggestion: how to fix it
   - rewritten_example: a concrete rewritten version (keep it real, not AI-fluff)

10. **Summary**: 2-3 sentence overall assessment

## Important rules:
- Be brutally honest but constructive
- Focus on making the resume MORE human, not more robotic
- When suggesting rewrites, preserve the candidate's likely personal style
- Use plain English, avoid consulting-speak
- For non-native speakers, flag unnatural phrasing and suggest idiomatic alternatives

Return ONLY valid JSON matching this TypeScript structure:

{
  overall_score: number,
  keyword_match: number,
  skill_match: number,
  experience_match: number,
  format_score: number,
  ai_score: number,
  ai_score_label: "natural" | "moderate" | "ai_heavy",
  ai_explanation: string,
  strengths: string[],
  gaps: Array<{
    category: "keyword" | "skill" | "experience" | "format" | "ai_tone",
    severity: "high" | "medium" | "low",
    issue: string,
    detail: string,
    suggestion: string,
    rewritten_example: string
  }>,
  summary: string
}`;

export async function analyzeResume(
  resumeText: string,
  jdText: string
): Promise<Record<string, unknown>> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured. Please set it in .env.local");
  }

  const userMessage = `## RESUME TEXT\n\n${resumeText}\n\n## JOB DESCRIPTION\n\n${jdText}\n\nAnalyze the resume against the job description. Return ONLY valid JSON.`;

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://resumelens.app",
      "X-Title": "ResumeLens",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      temperature: 0.3,
      max_tokens: 4096,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`OpenRouter API 错误 (${response.status}): ${errBody}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI 未返回有效内容");
  }

  return JSON.parse(content);
}
