import prisma from "@/lib/prisma";

export async function logAuditEvent(params: {
  userName: string;
  userRole: string;
  action: string;
  resource: string;
  details?: string;
  ipAddress?: string;
}): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        userName: params.userName,
        userRole: params.userRole,
        action: params.action,
        resource: params.resource,
        details: params.details ?? null,
        ipAddress: params.ipAddress ?? null,
      },
    });
  } catch (err) {
    console.warn("Audit log write skipped:", err);
  }
}
