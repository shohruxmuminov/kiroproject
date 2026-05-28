import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";

export async function POST(req) {
  const { session, error } = await requireRole(["TEACHER", "ADMIN"]);
  if (error) return error;
  const { recordingId, band, comment, suggestions } = await req.json();
  const rec = await prisma.speakingRecording.findUnique({ where: { id: recordingId } });
  if (!rec) return NextResponse.json({ error: "Recording not found" }, { status: 404 });

  const fb = await prisma.feedback.upsert({
    where: { recordingId },
    create: {
      recordingId,
      studentId: rec.userId,
      teacherId: session.user.id,
      band: parseFloat(band),
      comment: comment || "",
      suggestions: suggestions || "",
    },
    update: {
      band: parseFloat(band),
      comment: comment || "",
      suggestions: suggestions || "",
      teacherId: session.user.id,
    },
  });
  await prisma.speakingRecording.update({
    where: { id: recordingId },
    data: { reviewed: true },
  });
  return NextResponse.json({ feedback: fb });
}
