import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(""),
  opportunityType: z.string().trim().min(2).max(120),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(15).max(4000),
  website: z.string().optional().default(""), // honeypot
});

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

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many submissions from this address. Please wait a few minutes or email directly.",
        },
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

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL || DEFAULT_PORTFOLIO_DATA.profile.email;

    if (!apiKey || !from) {
      return NextResponse.json(
        {
          error: `Direct email delivery is not yet configured on this server. Please email ${DEFAULT_PORTFOLIO_DATA.profile.email} directly (or use the Copy Email button).`,
        },
        { status: 503 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: parsed.data.email,
        subject: `[Portfolio Inquiry] ${parsed.data.subject}`,
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Company: ${parsed.data.company || "N/A"}`,
          `Opportunity: ${parsed.data.opportunityType}`,
          "",
          parsed.data.message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          error: `Email delivery failed. Please reach out directly at ${DEFAULT_PORTFOLIO_DATA.profile.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      emailDelivered: true,
      message: "Your message has been delivered. Thank you for reaching out!",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process your inquiry. Please try emailing directly." },
      { status: 500 }
    );
  }
}
