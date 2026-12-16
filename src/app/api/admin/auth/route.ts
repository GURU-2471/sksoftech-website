import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rateLimit";
import { logAuditEvent } from "@/lib/auditLog";
import { SESSION_COOKIE_NAME, signAdminSession } from "@/lib/session";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid admin email.").max(120),
  password: z.string().min(6, "Password is required.").max(120),
});

export async function POST(req: NextRequest) {
  const ipAddress =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1";

  const rate = await checkRateLimit(`admin_login_${ipAddress}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many login attempts. Try again in ${rate.retryAfter} seconds.`,
      },
      { status: 429, headers: { "Retry-After": String(rate.retryAfter) } }
    );
  }

  try {
    const body = await req.json().catch(() => ({}));
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password format." },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const normalizedEmail = email.toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user || !user.isActive) {
      await logAuditEvent({
        userName: normalizedEmail.slice(0, 50),
        userRole: "UNKNOWN",
        action: "ADMIN_LOGIN_FAILED",
        resource: "AuthSystem",
        details: "Unknown or inactive admin account",
        ipAddress,
      });
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      await logAuditEvent({
        userName: user.email,
        userRole: user.role,
        action: "ADMIN_LOGIN_FAILED",
        resource: "AuthSystem",
        details: "Invalid password attempt",
        ipAddress,
      });
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    const token = await signAdminSession({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    await logAuditEvent({
      userName: user.name,
      userRole: user.role,
      action: "ADMIN_LOGIN_SUCCESS",
      resource: "AuthSystem",
      details: "Signed session issued",
      ipAddress,
    });

    const response = NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("Admin auth error:", err);
    return NextResponse.json(
      { success: false, message: "Authentication service error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete(SESSION_COOKIE_NAME);
  return response;
}
