import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hasAllowedRole, SESSION_COOKIE_NAME, verifyAdminSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  const session = await verifyAdminSession(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!session) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAllowedRole(session.role, ["SUPER_ADMIN", "MARKETING_SALES_HEAD", "PROJECT_MANAGER", "EDITOR"])) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }

  try {
    const [inquiryCount, blogCount, projectCount, recentInquiries, recentLogs] = await Promise.all([
      prisma.inquiry.count(),
      prisma.blogPost.count(),
      prisma.project.count(),
      prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 15 }),
      prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    ]);

    return NextResponse.json({
      success: true,
      session: { name: session.name, email: session.email, role: session.role },
      stats: { inquiryCount, blogCount, projectCount },
      recentInquiries,
      recentLogs,
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json({ success: false, error: "Failed to load admin overview" }, { status: 500 });
  }
}
