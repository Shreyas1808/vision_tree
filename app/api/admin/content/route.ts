import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getSiteContent,
  listAvailableMedia,
  resetSiteContent,
  saveSiteContent,
  type SiteContent,
} from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  const [content, media] = await Promise.all([
    getSiteContent(),
    listAvailableMedia(),
  ]);
  return NextResponse.json({ ok: true, content, media });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<SiteContent>;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, message: "Invalid content payload." },
        { status: 400 }
      );
    }

    const content = await saveSiteContent(body);
    revalidatePath("/", "layout");
    return NextResponse.json({
      ok: true,
      message: "Website changes saved and published.",
      content,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        message:
          err instanceof Error ? err.message : "Failed to save website content.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, message: "Authentication required." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      action?: string;
      section?: keyof SiteContent;
    };
    if (body.action !== "reset") {
      return NextResponse.json(
        { ok: false, message: "Unsupported action." },
        { status: 400 }
      );
    }

    const content = await resetSiteContent(body.section);
    revalidatePath("/", "layout");
    return NextResponse.json({
      ok: true,
      message: body.section
        ? `Reset ${String(body.section)} to defaults.`
        : "Reset all content to defaults.",
      content,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Failed to reset content." },
      { status: 500 }
    );
  }
}
