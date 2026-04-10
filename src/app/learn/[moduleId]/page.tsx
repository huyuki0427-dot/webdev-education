import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import { LessonList } from "./lesson-list";

interface PageProps {
  params: { moduleId: string };
}

export default async function ModulePage({ params }: PageProps) {
  const moduleId = parseInt(params.moduleId, 10);
  if (isNaN(moduleId)) notFound();

  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      lessons: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!mod) notFound();

  const session = await getServerSession(authOptions);
  let completedLessonIds: string[] = [];

  if (session?.user?.id) {
    const progress = await prisma.userProgress.findMany({
      where: {
        userId: session.user.id,
        isCompleted: true,
        lesson: { moduleId },
      },
      select: { lessonId: true },
    });
    completedLessonIds = progress.map((p) => p.lessonId);
  }

  const totalCompleted = completedLessonIds.length;
  const totalLessons = mod.lessons.length;
  const progressPercent =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <LessonList
        moduleTitle={mod.title}
        moduleDescription={mod.description}
        moduleIcon={mod.icon}
        moduleColor={mod.color}
        progressPercent={progressPercent}
        totalCompleted={totalCompleted}
        totalLessons={totalLessons}
        lessons={mod.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          subtitle: l.subtitle,
          description: l.description,
          sortOrder: l.sortOrder,
          hasMockup: l.hasMockup,
          estimatedMinutes: l.estimatedMinutes,
          isCompleted: completedLessonIds.includes(l.id),
        }))}
        moduleId={moduleId}
      />
    </div>
  );
}
