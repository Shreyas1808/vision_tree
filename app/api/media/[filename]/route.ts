import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isSafeMediaFilename, UPLOAD_DIR } from "@/lib/cms";

const EXT_TO_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename: rawName } = await context.params;
  const filename = decodeURIComponent(rawName || "");

  if (!isSafeMediaFilename(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = EXT_TO_MIME[ext];
  if (!contentType) {
    return new NextResponse("Unsupported media type", { status: 404 });
  }

  try {
    const filePath = path.join(UPLOAD_DIR, filename);
    const data = await fs.readFile(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(data.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
