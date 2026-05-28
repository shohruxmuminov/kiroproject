import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { pickRandom } from "@/lib/utils";

// Returns one random question per part, with a single Part-2 cue card and 3 Part-3 follow-ups.
export async function GET() {
  const [p1, p2, p3] = await Promise.all([
    prisma.speakingQuestion.findMany({ where: { part: 1 } }),
    prisma.speakingQuestion.findMany({ where: { part: 2 } }),
    prisma.speakingQuestion.findMany({ where: { part: 3 } }),
  ]);
  const session = {
    part1: pickRandom(p1, 5).map((q) => ({ id: q.id, text: q.text })),
    part2: pickRandom(p2, 1).map((q) => ({ id: q.id, text: q.text }))[0] || null,
    part3: pickRandom(p3, 4).map((q) => ({ id: q.id, text: q.text })),
  };
  return NextResponse.json(session);
}
