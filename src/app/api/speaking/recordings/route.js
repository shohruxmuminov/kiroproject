import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { saveFormFile } from "@/lib/upload";

export async function GET(req) {
  const { session, error } = await requireRole(["STUDENT", "ADMIN", "TEACHER"]);
  if (error) return error;
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  const where =
    session.user.role === "STUDENT"
      ? { userId: session.user.id }
      : userId
      ? { userId }
      : {};
  const recordings = await prisma.speakingRecording.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { id: true, name: true, email: true } }, feedback: true },
  });
  return NextResponse.json({ recordings });
}

export async function POST(req) {
  const { session, error } = await requireRole(["STUDENT", "ADMIN", "TEACHER"]);
  if (error) return error;
  const form = await req.formData();
  const part = parseInt(form.get("part"), 10);
  const question = form.get("question");
  const durationSec = parseInt(form.get("durationSec") || "0", 10);
  const audio = form.get("audio");
  if (!audio || !question) {
    return NextResponse.json({ error: "Missing audio or question" }, { status: 400 });
  }
  const audioUrl = await saveFormFile(audio, "speaking");
  const rec = await prisma.speakingRecording.create({
    data: { userId: session.user.id, part, question, audioUrl, durationSec },
  });
  return NextResponse.json({ recording: rec });
}
