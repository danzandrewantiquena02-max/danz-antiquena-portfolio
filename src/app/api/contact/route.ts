import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { appendContactInquiry } from "@/lib/store";
import { ContactInquiry } from "@/types/portfolio";

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(""),
  opportunityType: z.string().trim().min(2).max(120),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(15).max(4000),
  website: z.string().optional().default(""), // honeypot
});

// Simple in-memory rate limit per IP (resets on restart)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

async function trySendResendEmail(inquiry: ContactInquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `[Portfolio Inquiry] ${inquiry.subject}`,
        text: [
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Company: ${inquiry.company || "N/A"}`,
          `Opportunity: ${inquiry.opportunityType}`,
          "",
          inquiry.message,
        ].join("\n"),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many submissions from this address. Please wait a few minutes or email directly." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your inputs and complete all required fields." },
        { status: 400 }
      );
    }

    // Silent drop if honeypot was filled by a bot
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for your inquiry.",
      });
    }

    const inquiry: ContactInquiry = {
      id: `inq_${crypto.randomUUID().slice(0, 8)}`,
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || "",
      opportunityType: parsed.data.opportunityType,
      subject: parsed.data.subject,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
      status: "new",
      emailDelivered: false,
    };

    const delivered = await trySendResendEmail(inquiry);
    inquiry.emailDelivered = delivered;

    await appendContactInquiry(inquiry);

    return NextResponse.json({
      ok: true,
      emailDelivered: delivered,
      message: delivered
        ? "Your message has been delivered via email and saved to the portfolio inbox."
        : "Your inquiry has been saved to the portfolio admin inbox.",
      deliveryNote: delivered
        ? undefined
        : "Note: External SMTP/Resend email forwarding is not yet configured in environment variables. For urgent matters, you may also email directly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process your inquiry. Please try again later." },
      { status: 500 }
    );
  }
}

