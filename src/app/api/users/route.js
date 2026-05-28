import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";

export async function GET() {
  const { error } = await requireRole(["ADMIN", "TEACHER"]);
  if (error) return error;
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      lastActiveAt: true,
      _count: { select: { recordings: true, certificates: true, attempts: true } },
    },
  });
  return NextResponse.json({ users });
}

export async function PATCH(req) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  const { id, role } = await req.json();
  const user = await prisma.user.update({ where: { id }, data: { role } });
  return NextResponse.json({ user });
}
