/**
 * POST /api/parse — 解析 PDF / DOCX / TXT 文件，提取纯文本
 *
 * 接受 multipart/form-data，字段名 "file"
 * 返回 { text: string, fileName: string, fileType: string, charCount: number }
 */

import { NextRequest, NextResponse } from "next/server";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

// 设置 worker（pdfjs-dist 4.x 需要）
pdfjsLib.GlobalWorkerOptions.workerSrc = "";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const mammoth = require("mammoth");

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

async function extractPdfText(buffer: Buffer): Promise<string> {
  const uint8Array = new Uint8Array(buffer);
  const loadingTask = pdfjsLib.getDocument({ data: uint8Array });
  const pdf = await loadingTask.promise;

  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    pages.push(pageText);
  }

  return pages.join("\n\n");
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "Please upload a file" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size must be under 10 MB" },
        { status: 400 }
      );
    }

    const fileName = file.name || "unknown";
    const ext = fileName.split(".").pop()?.toLowerCase();
    const buffer = Buffer.from(await file.arrayBuffer());

    let text = "";

    switch (ext) {
      case "pdf":
        text = await extractPdfText(buffer);
        break;
      case "docx": {
        const result = await mammoth.extractRawText({ buffer });
        text = result.value || "";
        if (result.messages?.length) {
          console.warn("DOCX parse warning:", result.messages);
        }
        break;
      }
      case "txt":
      case "text":
        text = buffer.toString("utf-8");
        break;
      default:
        return NextResponse.json(
          { error: `Unsupported file format: .${ext}. Please upload a PDF, DOCX, or TXT file.` },
          { status: 400 }
        );
    }

    // 清理文本：合并多余空白
    text = text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

    if (!text || text.length < 50) {
      return NextResponse.json(
        {
          error:
            "Could not extract enough text from the file (minimum 50 characters). The file may be image-based or empty.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      text,
      fileName,
      fileType: ext,
      charCount: text.length,
    });
  } catch (err) {
    console.error("文件解析失败:", err);
    const message = err instanceof Error ? err.message : "未知错误";
    return NextResponse.json(
      { error: `File parsing failed: ${message}` },
      { status: 500 }
    );
  }
}
