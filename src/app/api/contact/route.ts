import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rateLimit";
import { buildInquiryEmailHtml, sendEmail } from "@/lib/mailer";

const stripHtml = (val: string) => val.replace(/<[^>]*>?/gm, "");

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100).transform(stripHtml),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .nullable()
    .transform((v) => (v ? v.replace(/[^\d+ ()-]/g, "") : null)),
  service: z.string().trim().max(120).optional().nullable().transform((v) => (v ? stripHtml(v) : null)),
  message: z.string().trim().min(5, "Please share a short note about your requirement.").max(4000).transform(stripHtml),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so we can contact you regarding your enquiry." }),
  }),
  website_hp: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const ipAddress =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1";

  const rate = await checkRateLimit(`contact_${ipAddress}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many requests. Please wait ${rate.retryAfter} seconds and try again.`,
      },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  try {
    const rawBody = await req.json().catch(() => ({}));

    // Honeypot bot trap
    if (rawBody.website_hp) {
      return NextResponse.json({
        success: true,
        message: "Thank you! Your enquiry has been received.",
      });
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstError =
        Object.values(parsed.error.flatten().fieldErrors)[0]?.[0] ||
        "Please check your form details and try again.";
      return NextResponse.json({ success: false, message: firstError }, { status: 400 });
    }

    const { name, email, phone, service, message } = parsed.data;

    // Single source of truth: Neon PostgreSQL via Prisma
    await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        serviceInterest: service || "General Inquiry",
        message,
        consentGiven: true,
        consentTimestamp: new Date(),
      },
    });

    // Non-blocking notification email
    void sendEmail({
      to: process.env.COMPANY_EMAIL || "sksoftech2026@gmail.com",
      subject: `New Enquiry: ${service || "General Inquiry"} — ${name}`,
      html: buildInquiryEmailHtml({ name, email, phone, service, message }),
    });

    return NextResponse.json({
      success: true,
      message:
        "Thank you! We received your enquiry and will send your Service Guide & proposal within 1 business day.",
    });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "We could not save your enquiry right now. Please call or WhatsApp +91 91681 26717.",
      },
      { status: 500 }
    );
  }
}
