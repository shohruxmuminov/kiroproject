import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { saveFormFile } from "@/lib/upload";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const tests = await prisma.test.findMany({
    where: { ...(type ? { type } : {}), published: true },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, type: true, durationMin: true, createdAt: true, audioUrl: true },
  });
  return NextResponse.json({ tests });
}

export async function POST(req) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  const form = await req.formData();
  const title = form.get("title");
  const type = form.get("type");
  const durationMin = parseInt(form.get("durationMin") || "60", 10);
  const htmlFile = form.get("htmlFile");
  const audioFile = form.get("audioFile");

  if (!title || !type || !htmlFile) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const htmlContent = await htmlFile.text();
  const audioUrl = audioFile && audioFile.size ? await saveFormFile(audioFile, "audio") : null;

  const test = await prisma.test.create({
    data: { title, type, htmlContent, audioUrl, durationMin },
  });
  return NextResponse.json({ test });
}
