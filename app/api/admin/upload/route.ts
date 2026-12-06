import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listAvailableMedia, UPLOAD_DIR } from "@/lib/cms";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

function sanitizeBaseName(name: string): string {
  const base = path.basename(name, path.extname(name));
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return cleaned || "photo";
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 }
    );
  }
  const media = await listAvailableMedia();
  return NextResponse.json({ ok: true, media });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    const extFromMime = MIME_TO_EXT[file.type.toLowerCase()];
    const extFromName = path.extname(file.name).toLowerCase();
    const validExt =
      extFromMime ||
      ([".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extFromName)
        ? extFromName === ".jpeg"
          ? ".jpg"
          : extFromName
        : null);

    if (!validExt) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unsupported file type. Please upload a JPG, PNG, WebP, or GIF image.",
        },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          message: "Image must be between 1 byte and 10 MB.",
        },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const safeName = sanitizeBaseName(file.name);
    const uniqueId = crypto.randomBytes(4).toString("hex");
    const filename = `${Date.now()}-${safeName}-${uniqueId}${validExt}`;

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, filename), bytes);

    const url = `/api/media/${encodeURIComponent(filename)}`;
    return NextResponse.json({
      ok: true,
      url,
      filename,
      media: await listAvailableMedia(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Failed to process uploaded image." },
      { status: 500 }
    );
  }
}
