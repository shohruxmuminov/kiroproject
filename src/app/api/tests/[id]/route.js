import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";

export async function GET(_req, { params }) {
  const test = await prisma.test.findUnique({ where: { id: params.id } });
  if (!test) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ test });
}

export async function DELETE(_req, { params }) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  await prisma.test.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
