import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const { name, email, password, accessCode } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const lower = email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email: lower } });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 400 });
    }

    let role = "STUDENT";
    if (accessCode && accessCode === process.env.ADMIN_ACCESS_CODE) role = "ADMIN";
    else if (accessCode && accessCode === process.env.TEACHER_ACCESS_CODE) role = "TEACHER";

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name: name || lower.split("@")[0], email: lower, password: hashed, role },
    });
    return NextResponse.json({ id: user.id, email: user.email, role: user.role });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Signup failed" }, { status: 500 });
  }
}
