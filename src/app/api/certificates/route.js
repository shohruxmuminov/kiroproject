import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { saveFormFile } from "@/lib/upload";

export async function GET(req) {
  const { session, error } = await requireRole(["STUDENT", "ADMIN", "TEACHER"]);
  if (error) return error;
  const where = session.user.role === "STUDENT" ? { userId: session.user.id } : {};
  const certificates = await prisma.certificate.findMany({
    where,
    orderBy: { issuedAt: "desc" },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  return NextResponse.json({ certificates });
}

export async function POST(req) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  const form = await req.formData();
  const userEmail = form.get("userEmail");
  const fullName = form.get("fullName");
  const examType = form.get("examType");
  const score = parseFloat(form.get("score"));
  const image = form.get("image");

  const user = await prisma.user.findUnique({ where: { email: (userEmail || "").toLowerCase() } });
  if (!user) return NextResponse.json({ error: "Student email not found" }, { status: 404 });

  if (examType === "IELTS" && (score < 0 || score > 9))
    return NextResponse.json({ error: "IELTS max is 9.0" }, { status: 400 });
  if (examType === "CEFR" && (score < 0 || score > 75))
    return NextResponse.json({ error: "CEFR max is 75" }, { status: 400 });

  const imageUrl = image && image.size ? await saveFormFile(image, "certs") : null;
  const cert = await prisma.certificate.create({
    data: { userId: user.id, fullName, examType, score, imageUrl },
  });
  return NextResponse.json({ certificate: cert });
}
