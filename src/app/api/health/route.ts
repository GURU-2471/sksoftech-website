import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  let dbStatus = "ok";
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbStatus = "degraded";
  }

  return NextResponse.json({
    status: "ok",
    service: "sksoftech-v2",
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
}
