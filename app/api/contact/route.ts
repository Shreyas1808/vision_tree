import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        { ok: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").replace(/[\s\-+()]/g, "");
    const normalizedPhone =
      phone.startsWith("91") && phone.length === 12 ? phone.slice(2) : phone;
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (
      fullName.length < 2 ||
      !/^[6-9]\d{9}$/.test(normalizedPhone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !subject ||
      message.length < 10
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please provide valid details in all required fields.",
        },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          submitted: false,
          message:
            "Your message passed validation, but online delivery is not yet connected because ENQUIRY_WEBHOOK_URL is not configured. Please visit the school campus in Shikaripura or check back once official phone and email details are updated.",
        },
        { status: 503 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "contact_enquiry",
        receivedAt: new Date().toISOString(),
        fullName,
        phone: normalizedPhone,
        email,
        subject,
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          submitted: false,
          message:
            "The message forwarding service returned an error. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      submitted: true,
      message:
        "Thank you. Your message has been forwarded to the Vision Tree Residential School & College office.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request payload." },
      { status: 400 }
    );
  }
}
