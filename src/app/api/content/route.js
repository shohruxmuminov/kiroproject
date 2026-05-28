import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/rbac";
import { saveFormFile } from "@/lib/upload";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const items = await prisma.contentItem.findMany({
    where: category ? { category } : {},
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req) {
  const { error } = await requireRole(["ADMIN"]);
  if (error) return error;
  const form = await req.formData();
  const category = form.get("category");
  const title = form.get("title");
  const url = form.get("url") || null;
  const file = form.get("file");
  const thumbnail = form.get("thumbnail");

  if (!category || !title) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const fileUrl = file && file.size ? await saveFormFile(file, "videos") : null;
  const thumbUrl = thumbnail && thumbnail.size ? await saveFormFile(thumbnail, "thumbs") : null;

  const item = await prisma.contentItem.create({
    data: { category, title, url, fileUrl, thumbnail: thumbUrl },
  });
  return NextResponse.json({ item });
}
