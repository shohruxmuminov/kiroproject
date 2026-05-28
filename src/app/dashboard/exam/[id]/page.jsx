import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { ExamRunner } from "@/components/ExamRunner";

export default async function ExamPage({ params }) {
  const test = await prisma.test.findUnique({ where: { id: params.id } });
  if (!test) return notFound();
  const session = await getServerSession(authOptions);
  const attempt = await prisma.testAttempt.create({
    data: { userId: session.user.id, testId: test.id },
  });
  return (
    <ExamRunner
      test={{
        id: test.id,
        title: test.title,
        type: test.type,
        durationMin: test.durationMin,
        audioUrl: test.audioUrl,
        htmlContent: test.htmlContent,
      }}
      attemptId={attempt.id}
    />
  );
}
