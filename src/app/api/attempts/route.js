import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";

export async function POST(req) {
  const { session, error } = await requireRole(["STUDENT", "ADMIN", "TEACHER"]);
  if (error) return error;
  const { testId } = await req.json();
  const attempt = await prisma.testAttempt.create({
    data: { userId: session.user.id, testId },
  });
  return NextResponse.json({ attempt });
}

export async function PATCH(req) {
  const { session, error } = await requireRole(["STUDENT", "ADMIN", "TEACHER"]);
  if (error) return error;
  const { id, answers, submit } = await req.json();
  const attempt = await prisma.testAttempt.update({
    where: { id },
    data: {
      answers: typeof answers === "string" ? answers : JSON.stringify(answers || {}),
      submittedAt: submit ? new Date() : undefined,
    },
  });
  return NextResponse.json({ attempt });
}
