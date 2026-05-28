import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";

export async function DELETE(_req, { params }) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  await prisma.contentItem.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
