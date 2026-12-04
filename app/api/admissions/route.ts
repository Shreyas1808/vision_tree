import { NextResponse } from "next/server";
import { admissionClassOptions } from "@/data/academics";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Spam honeypot check
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json(
        { ok: false, message: "Invalid submission." },
        { status: 400 }
      );
    }

    const parentName = String(body.parentName || "").trim();
    const studentName = String(body.studentName || "").trim();
    const applyingClass = String(body.applyingClass || "").trim();
    const phone = String(body.phone || "").replace(/[\s\-+()]/g, "");
    const normalizedPhone =
      phone.startsWith("91") && phone.length === 12 ? phone.slice(2) : phone;
    const email = String(body.email || "").trim();
    const boardingType = String(body.boardingType || "").trim();
    const message = String(body.message || "").trim();

    if (
      parentName.length < 2 ||
      studentName.length < 2 ||
      !admissionClassOptions.includes(
        applyingClass as (typeof admissionClassOptions)[number]
      ) ||
      !/^[6-9]\d{9}$/.test(normalizedPhone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !["Residential", "Day Scholar"].includes(boardingType) ||
      message.length < 10
    ) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please ensure all required fields are valid and complete.",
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
            "Your admission enquiry details passed validation, but online delivery is not active yet because ENQUIRY_WEBHOOK_URL (official school email/CRM destination) is not configured. Please visit the campus in Shikaripura or reach out once official phone/email details are published.",
        },
        { status: 503 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "admission_enquiry",
        receivedAt: new Date().toISOString(),
        parentName,
        studentName,
        applyingClass,
        phone: normalizedPhone,
        email,
        boardingType,
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          submitted: false,
          message:
            "The enquiry forwarding endpoint returned an error. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      submitted: true,
      message:
        "Thank you. Your admission enquiry has been received by Vision Tree Residential School & College.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Malformed request payload." },
      { status: 400 }
    );
  }
}
